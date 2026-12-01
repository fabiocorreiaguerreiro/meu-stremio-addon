// Generates the full deck: individual print-ready card PNGs, an A4 sheet per
// deck, and a print PDF with cut marks. Run: node scripts/generate.js
const fs = require('fs');
const path = require('path');
const PDFDocument = require('pdfkit');
const { Resvg } = require('@resvg/resvg-js');

const { ILLUSTRATIONS } = require('../data/illustrations');
const { LANGUAGES, COLORS, ANIMALS, NUMBER_WORDS, STRINGS } = require('../data/content');
const {
  frontCard, backCard, numberCard, renderSvgToPng,
  DECKS, CARD_MM, BLEED_MM, SCALE, CANVAS_MM, textEl, escapeXml, FONT_FILES, SYMBOL_FAMILY,
} = require('../lib/render');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'out');
const PNG = path.join(OUT, 'png');
const SVG = path.join(OUT, 'svg');
const PDF = path.join(OUT, 'pdf');

for (const d of [PNG, SVG, PDF]) fs.mkdirSync(d, { recursive: true });

const LANGS = LANGUAGES.map((l) => ({ code: l.code, name: null }));
const NAME_KEY = { en: 'en', pt: 'pt', es: 'es', fr: 'fr', de: 'de' };

function langRows(item, deck) {
  const accent = DECKS[deck].accent;
  return LANGUAGES.map((l) => ({ code: l.code, name: item[NAME_KEY[l.code]], color: accent }));
}

// --- build the card list ----------------------------------------------------
const cards = [];

for (const [i, a] of ANIMALS.entries()) {
  cards.push({
    deck: 'animals',
    id: `animals-${String(i + 1).padStart(2, '0')}-${a.id}`,
    svg: frontCard({
      deck: 'animals',
      art: ILLUSTRATIONS.animals[a.id](),
      title: STRINGS.en.animals,
      langRows: langRows(a, 'animals'),
      footer: `${a.sound.en} · ${a.sound.pt} · ${a.sound.es} · ${a.sound.fr} · ${a.sound.de}`,
    }),
    label: a.en,
  });
}

for (const [i, c] of COLORS.entries()) {
  cards.push({
    deck: 'colors',
    id: `colors-${String(i + 1).padStart(2, '0')}-${c.id}`,
    svg: frontCard({
      deck: 'colors',
      art: ILLUSTRATIONS.colorBlob(c),
      title: STRINGS.en.colors,
      langRows: langRows(c, 'colors'),
    }),
    label: c.en,
  });
}

for (const n of NUMBER_WORDS) {
  cards.push({
    deck: 'numbers',
    id: `numbers-${String(n.n).padStart(2, '0')}`,
    svg: numberCard({
      deck: 'numbers',
      value: n.n,
      title: STRINGS.en.numbers,
      words: LANGUAGES.map((l) => ({ code: l.code, name: n[l.code], color: DECKS.numbers.accent })),
      dots: ILLUSTRATIONS.countDots(n.n),
    }),
    label: n.en,
  });
}

// --- card back (shared across all decks) ------------------------------------
const BACKS = {};
for (const deck of Object.keys(DECKS)) {
  const symbol = deck === 'animals' ? ILLUSTRATIONS.animals.butterfly()
    : deck === 'colors' ? ILLUSTRATIONS.colorBlob(COLORS.find((c) => c.id === 'blue'))
      : ILLUSTRATIONS.starBadge(DECKS.numbers.accent);
  BACKS[deck] = backCard({ deck, symbol });
}

// --- write individual files -------------------------------------------------
const SIZE_PX = Math.round(SCALE);
let count = 0;
for (const card of cards) {
  fs.writeFileSync(path.join(SVG, card.id + '.svg'), card.svg);
  renderSvgToPng(card.svg, path.join(PNG, card.id + '.png'));
  count++;
}
for (const [deck, svg] of Object.entries(BACKS)) {
  fs.writeFileSync(path.join(SVG, `back-${deck}.svg`), svg);
  renderSvgToPng(svg, path.join(PNG, `back-${deck}.png`));
}

console.log(`rendered ${count} card fronts + ${Object.keys(BACKS).length} backs at ${SIZE_PX}px (${CARD_MM}mm + ${BLEED_MM}mm bleed)`);

// --- A4 sheet preview -------------------------------------------------------
const A4 = { w: 2480, h: 3508 };           // A4 at 300 dpi
const MARGIN = 120;
const COLS = 3;
const TOP = 210;
const BOTTOM = 140;
const CAPTION = 30;
const GAP_X = 40;
const GAP_Y = 26;
const ART_PX = Math.min(
  Math.floor((A4.w - 2 * MARGIN - (COLS - 1) * GAP_X) / COLS),
  Math.floor((A4.h - TOP - BOTTOM - 3 * CAPTION - 3 * GAP_Y) / 4),
);
const STEP_X = ART_PX + GAP_X;
const STEP_Y = ART_PX + CAPTION + GAP_Y;
const BORDER = Math.max(2, Math.round((BLEED_MM / CANVAS_MM) * ART_PX));

function pngDataUri(file) {
  return 'data:image/png;base64,' + fs.readFileSync(file).toString('base64');
}

function sheetFor(deck) {
  const items = cards.filter((c) => c.deck === deck);
  const backPng = pngDataUri(path.join(PNG, `back-${deck}.png`));
  const cells = items.map((card, i) => {
    const col = i % COLS;
    const row = Math.floor(i / COLS);
    const x = MARGIN + col * STEP_X;
    const y = TOP + row * STEP_Y;
    return `
      <g transform="translate(${x} ${y})">
        <image width="${ART_PX}" height="${ART_PX}" href="${pngDataUri(path.join(PNG, card.id + '.png'))}"/>
        <rect x="${BORDER}" y="${BORDER}" width="${ART_PX - 2 * BORDER}" height="${ART_PX - 2 * BORDER}"
          fill="none" stroke="#8C93A3" stroke-width="1.5" stroke-dasharray="10 8"/>
        <text x="${ART_PX / 2}" y="${ART_PX + 21}" font-family="${SYMBOL_FAMILY}" font-size="17" fill="#9AA0AE" text-anchor="middle">${escapeXml(card.label)}</text>
      </g>`;
  }).join('');

  const lastRow = Math.floor((items.length - 1) / COLS);
  const freeCol = items.length % COLS;
  const bx = MARGIN + freeCol * STEP_X;
  const by = TOP + lastRow * STEP_Y;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${A4.w}" height="${A4.h}">
    <rect width="${A4.w}" height="${A4.h}" fill="#FFFFFF"/>
    <text x="${MARGIN}" y="104" font-family="${SYMBOL_FAMILY}" font-size="48" fill="#2E2A3B">Little World Cards</text>
    <text x="${MARGIN}" y="154" font-family="Inter-Regular" font-size="28" fill="#6B7280">${escapeXml(
      `${STRINGS.en[deck]} · 5 languages · ${items.length} cards · card ${CARD_MM} × ${CARD_MM} mm`,
    )}</text>
    <text x="${A4.w - MARGIN}" y="104" font-family="${SYMBOL_FAMILY}" font-size="28" fill="#B9B2C9" text-anchor="end">print at 100%</text>
    <text x="${A4.w - MARGIN}" y="150" font-family="Inter-Regular" font-size="24" fill="#B9B2C9" text-anchor="end">cut on the dashed line</text>
    ${cells}
    <g transform="translate(${bx} ${by})">
      <image width="${ART_PX}" height="${ART_PX}" href="${backPng}"/>
      <rect x="${BORDER}" y="${BORDER}" width="${ART_PX - 2 * BORDER}" height="${ART_PX - 2 * BORDER}"
        fill="none" stroke="#8C93A3" stroke-width="1.5" stroke-dasharray="10 8"/>
      <text x="${ART_PX / 2}" y="${ART_PX + 21}" font-family="${SYMBOL_FAMILY}" font-size="17" fill="#9AA0AE" text-anchor="middle">card back</text>
    </g>
    <line x1="${MARGIN}" y1="${A4.h - 104}" x2="${A4.w - MARGIN}" y2="${A4.h - 104}" stroke="#E5E1EE" stroke-width="3"/>
    <text x="${MARGIN}" y="${A4.h - 62}" font-family="Inter-Regular" font-size="23" fill="#9AA0AE">Cut on the dashed line, round the corners, then print the back once per deck.</text>
  </svg>`;
}
const MM3 = (mm) => (mm / 25.4) * 300;

for (const deck of Object.keys(DECKS)) {
  const sheet = sheetFor(deck);
  fs.writeFileSync(path.join(SVG, `sheet-${deck}.svg`), sheet);
  const r = new Resvg(sheet, { font: { fontFiles: FONT_FILES, loadSystemFonts: false, defaultFontFamily: 'Inter-Regular' } });
  fs.writeFileSync(path.join(OUT, `folha-${deck}-A4.png`), r.render().asPng());
}

// --- print PDF --------------------------------------------------------------
function makePdf(file, deckOrder) {
  const doc = new PDFDocument({ size: 'A4', margin: 0, autoFirstPage: false });
  doc.pipe(fs.createWriteStream(file));
  const mm = (v) => (v * 72) / 25.4;
  const PAGE_W = mm(210);
  const PAGE_H = mm(297);
  const M = mm(10);
  const CELL = mm(CARD_MM + BLEED_MM);
  const GAP = mm(4);

  for (const deck of deckOrder) {
    const items = cards.filter((c) => c.deck === deck);
    const perRow = 3;
    const perPage = 9;
    for (let p = 0; p * perPage < items.length; p++) {
      doc.addPage({ size: 'A4', margin: 0 });
      doc.fontSize(9).fillColor('#555').text(
        `Little World Cards — ${deck} — cut on the dashed line — cards ${CARD_MM} x ${CARD_MM} mm`,
        M, M - mm(5) > 0 ? mm(4) : mm(4), { width: PAGE_W - 2 * M },
      );
      items.slice(p * perPage, (p + 1) * perPage).forEach((card, i) => {
        const col = i % perRow;
        const row = Math.floor(i / perRow);
        const x = M + col * (CELL + GAP);
        const y = mm(12) + row * (CELL + GAP);
        doc.image(path.join(PNG, card.id + '.png'), x, y, { width: CELL, height: CELL });
        doc.rect(x + mm(BLEED_MM), y + mm(BLEED_MM), mm(CARD_MM), mm(CARD_MM))
          .dash(2, { space: 2 }).lineWidth(0.4).strokeColor('#9AA3B2').stroke().undash();
        doc.moveTo(x + mm(BLEED_MM), y).lineTo(x + mm(BLEED_MM), y + mm(BLEED_MM)).lineWidth(0.3).strokeColor('#333').stroke();
        doc.moveTo(x, y + mm(BLEED_MM)).lineTo(x + mm(BLEED_MM), y + mm(BLEED_MM)).stroke();
      });
    }
    // Add the card back once per deck.
    doc.addPage({ size: 'A4', margin: 0 });
    doc.fontSize(9).fillColor('#555').text(`Little World Cards — ${deck} — card back (print on the reverse side)`, M, mm(4), { width: PAGE_W - 2 * M });
    doc.image(path.join(PNG, `back-${deck}.png`), M, mm(12), { width: CELL, height: CELL });
  }
  doc.end();
  return file;
}
const pdfPath = path.join(PDF, 'little-world-cards-print.pdf');
makePdf(pdfPath, Object.keys(DECKS));
console.log('wrote', pdfPath);
