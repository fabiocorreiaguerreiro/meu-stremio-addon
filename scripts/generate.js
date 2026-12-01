// Generates the full deck: individual print-ready card PNGs, an A4 sheet per
// deck, and a print PDF with cut marks.
// Portuguese is the primary card language; EN/ES/FR/DE are the learning set.
const fs = require('fs');
const path = require('path');
const PDFDocument = require('pdfkit');
const { Resvg } = require('@resvg/resvg-js');

const { ILLUSTRATIONS } = require('../data/illustrations');
const { LANGUAGES, COLORS, ANIMALS, NUMBER_WORDS } = require('../data/content');
const {
  frontCard, backCard, numberCard, renderSvgToPng,
  DECKS, CARD_MM, BLEED_MM, CANVAS_MM, SCALE, escapeXml, FONT_FILES, SYMBOL_FAMILY,
} = require('../lib/render');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'out');
const PNG = path.join(OUT, 'png');
const SVG = path.join(OUT, 'svg');
const PDF = path.join(OUT, 'pdf');
for (const d of [PNG, SVG, PDF]) fs.mkdirSync(d, { recursive: true });

const PRIMARY = 'pt';
const SECONDARY = LANGUAGES.filter((l) => l.code !== PRIMARY).map((l) => l.code);

const secondaryRows = (item) => SECONDARY.map((code) => ({
  code, name: item[code], color: DECKS[item.__deck]?.accent,
}));

const cards = [];

for (const [i, a] of ANIMALS.entries()) {
  cards.push({
    deck: 'animals',
    id: `animals-${String(i + 1).padStart(2, '0')}-${a.id}`,
    svg: frontCard({
      deck: 'animals',
      art: ILLUSTRATIONS.animals[a.id](),
      title: DECKS.animals.label,
      primary: a.pt,
      secondary: SECONDARY.map((code) => ({ code, name: a[code] })),
    }),
    label: a.pt,
  });
}

for (const [i, c] of COLORS.entries()) {
  cards.push({
    deck: 'colors',
    id: `colors-${String(i + 1).padStart(2, '0')}-${c.id}`,
    svg: frontCard({
      deck: 'colors',
      art: ILLUSTRATIONS.colorBlob(c),
      title: DECKS.colors.label,
      primary: c.pt,
      secondary: SECONDARY.map((code) => ({ code, name: c[code] })),
    }),
    label: c.pt,
  });
}

for (const n of NUMBER_WORDS) {
  cards.push({
    deck: 'numbers',
    id: `numbers-${String(n.n).padStart(2, '0')}`,
    svg: numberCard({
      deck: 'numbers',
      value: n.n,
      primary: n.pt,
      secondary: SECONDARY.map((code) => ({ code, name: n[code] })),
      dots: ILLUSTRATIONS.countDots(n.n),
    }),
    label: n.pt,
  });
}

// --- card backs (one per deck) ----------------------------------------------
const BACKS = {};
for (const deck of Object.keys(DECKS)) {
  const symbol = deck === 'animals' ? ILLUSTRATIONS.animals.butterfly()
    : deck === 'colors' ? ILLUSTRATIONS.colorBlob(COLORS.find((c) => c.id === 'blue'))
      : ILLUSTRATIONS.starBadge(DECKS.numbers.accent);
  BACKS[deck] = backCard({ deck, symbol });
}

// --- individual files -------------------------------------------------------
const SIZE_PX = Math.round(SCALE);
for (const card of cards) {
  fs.writeFileSync(path.join(SVG, card.id + '.svg'), card.svg);
  renderSvgToPng(card.svg, path.join(PNG, card.id + '.png'));
}
for (const [deck, svg] of Object.entries(BACKS)) {
  fs.writeFileSync(path.join(SVG, `back-${deck}.svg`), svg);
  renderSvgToPng(svg, path.join(PNG, `back-${deck}.png`));
}
console.log(`rendered ${cards.length} card fronts + ${Object.keys(BACKS).length} backs at ${SIZE_PX}px (${CARD_MM}mm + ${BLEED_MM}mm bleed)`);

// --- A4 sheets --------------------------------------------------------------
const A4 = { w: 2480, h: 3508 };
const MARGIN = 120;
const COLS = 4;
const TOP = 210;
const BOTTOM = 150;
const CAPTION = 28;
const GAP_X = 34;
const GAP_Y = 22;

// Size the tiles so every card of the deck fits one A4 page.
function layoutFor(count) {
  const rows = Math.ceil(count / COLS);
  const byWidth = (A4.w - 2 * MARGIN - (COLS - 1) * GAP_X) / COLS;
  const byHeight = (A4.h - TOP - BOTTOM - (rows - 1) * GAP_Y - rows * CAPTION) / rows;
  const art = Math.floor(Math.min(byWidth, byHeight));
  return {
    rows,
    art,
    stepX: art + GAP_X,
    stepY: art + CAPTION + GAP_Y,
    border: Math.max(2, Math.round((BLEED_MM / CANVAS_MM) * art)),
  };
}

const pngDataUri = (file) => 'data:image/png;base64,' + fs.readFileSync(file).toString('base64');

function sheetFor(deck) {
  const items = cards.filter((c) => c.deck === deck);
  const { art: ART_PX, stepX: STEP_X, stepY: STEP_Y, border: BORDER } = layoutFor(items.length);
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
        <text x="${ART_PX / 2}" y="${ART_PX + 20}" font-family="${SYMBOL_FAMILY}" font-size="16" fill="#9AA0AE" text-anchor="middle">${escapeXml(card.label)}</text>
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
      `${DECKS[deck].label} · português + 4 línguas · ${items.length} cartões · ${CARD_MM} × ${CARD_MM} mm`,
    )}</text>
    <text x="${A4.w - MARGIN}" y="104" font-family="${SYMBOL_FAMILY}" font-size="28" fill="#B9B2C9" text-anchor="end">pré-visualização</text>
    <text x="${A4.w - MARGIN}" y="150" font-family="Inter-Regular" font-size="24" fill="#B9B2C9" text-anchor="end">para imprimir use o PDF</text>
    ${cells}
    <g transform="translate(${bx} ${by})">
      <image width="${ART_PX}" height="${ART_PX}" href="${backPng}"/>
      <rect x="${BORDER}" y="${BORDER}" width="${ART_PX - 2 * BORDER}" height="${ART_PX - 2 * BORDER}"
        fill="none" stroke="#8C93A3" stroke-width="1.5" stroke-dasharray="10 8"/>
      <text x="${ART_PX / 2}" y="${ART_PX + 20}" font-family="${SYMBOL_FAMILY}" font-size="16" fill="#9AA0AE" text-anchor="middle">verso</text>
    </g>
    <line x1="${MARGIN}" y1="${A4.h - 104}" x2="${A4.w - MARGIN}" y2="${A4.h - 104}" stroke="#E5E1EE" stroke-width="3"/>
    <text x="${MARGIN}" y="${A4.h - 62}" font-family="Inter-Regular" font-size="23" fill="#9AA0AE">Esta folha é só para pré-visualizar. Para imprimir em tamanho real (65 mm) use o PDF: cartoes-para-imprimir.pdf</text>
  </svg>`;
}

for (const deck of Object.keys(DECKS)) {
  const sheet = sheetFor(deck);
  fs.writeFileSync(path.join(SVG, `sheet-${deck}.svg`), sheet);
  const r = new Resvg(sheet, { font: { fontFiles: FONT_FILES, loadSystemFonts: false, defaultFontFamily: 'Inter-Regular' } });
  fs.writeFileSync(path.join(OUT, `folha-${deck}-A4.png`), r.render().asPng());
}

// --- print PDF --------------------------------------------------------------
// Cards are printed at TRUE SIZE (100%): each cell is exactly 71 mm
// (65 mm card + 3 mm bleed on each side). That allows 2 columns x 4 rows
// per A4 page; 3 columns would need 221 mm and would run off a 210 mm page.
function makePdf(file, deckOrder) {
  const doc = new PDFDocument({ size: 'A4', margin: 0, autoFirstPage: false });
  doc.pipe(fs.createWriteStream(file));
  const mm = (v) => (v * 72) / 25.4;
  const PAGE_W = mm(210);
  const PAGE_H = mm(297);
  const CELL = mm(CANVAS_MM);          // 71 mm, exact printed size
  const COLS = 2;
  const ROWS = 3;
  const PER_PAGE = COLS * ROWS;
  const GAP_X = mm(8);
  const GAP_Y = mm(2);
  const MARGIN_X = (PAGE_W - (COLS * CELL + (COLS - 1) * GAP_X)) / 2;
  const TOP = mm(20);
  const BLEED = mm(BLEED_MM);

  for (const deck of deckOrder) {
    const items = cards.filter((c) => c.deck === deck);
    for (let p = 0; p * PER_PAGE < items.length; p++) {
      doc.addPage({ size: 'A4', margin: 0 });
      doc.fontSize(6.5).fillColor('#666')
        .text(
          `Little World Cards — ${DECKS[deck].label} — português + inglês, espanhol, francês, alemão — imprimir a 100% (tamanho real) — cortar na linha tracejada`,
          mm(8), mm(3), { width: PAGE_W - mm(16), align: 'center' },
        );

      items.slice(p * PER_PAGE, (p + 1) * PER_PAGE).forEach((card, i) => {
        const col = i % COLS;
        const row = Math.floor(i / COLS);
        const x = MARGIN_X + col * (CELL + GAP_X);
        const y = TOP + row * (CELL + GAP_Y);
        doc.image(path.join(PNG, card.id + '.png'), x, y, { width: CELL, height: CELL });
        // dashed trim line, exactly on the 65 mm card edge
        doc.rect(x + BLEED, y + BLEED, mm(CARD_MM), mm(CARD_MM))
          .dash(2, { space: 2 }).lineWidth(0.4).strokeColor('#9AA3B2').stroke().undash();
        // corner crop marks just outside the bleed
        const m = mm(2.6);
        doc.lineWidth(0.35).strokeColor('#7A8090');
        [[x, y], [x + CELL, y], [x, y + CELL], [x + CELL, y + CELL]].forEach(([cx, cy]) => {
          const sx = cx === x ? 1 : -1;
          const sy = cy === y ? 1 : -1;
          doc.moveTo(cx - sx * mm(0.8), cy).lineTo(cx + sx * m, cy).stroke();
          doc.moveTo(cx, cy - sy * mm(0.8)).lineTo(cx, cy + sy * m).stroke();
        });
      });
      const used = Math.min(PER_PAGE, items.length - p * PER_PAGE);
      doc.fontSize(6).fillColor('#9AA0AE').text(
        `${deck} · ${p + 1} / ${Math.ceil(items.length / PER_PAGE)} · ${used} cartões · ${CARD_MM} × ${CARD_MM} mm`,
        mm(8), PAGE_H - mm(7), { width: PAGE_W - mm(16), align: 'center' },
      );
    }

    // Card back, one per deck, centred at true size.
    doc.addPage({ size: 'A4', margin: 0 });
    doc.fontSize(6.5).fillColor('#666').text(
      `Little World Cards — ${DECKS[deck].label} — verso · imprimir no reverso · 100%`,
      mm(8), mm(3), { width: PAGE_W - mm(16), align: 'center' },
    );
    const bx = (PAGE_W - CELL) / 2;
    const by = (PAGE_H - CELL) / 2;
    doc.image(path.join(PNG, `back-${deck}.png`), bx, by, { width: CELL, height: CELL });
    doc.rect(bx + BLEED, by + BLEED, mm(CARD_MM), mm(CARD_MM))
      .dash(2, { space: 2 }).lineWidth(0.4).strokeColor('#9AA3B2').stroke().undash();
  }
  doc.end();
  return file;
}
const pdfPath = path.join(PDF, 'little-world-cards-print.pdf');
makePdf(pdfPath, Object.keys(DECKS));
console.log('wrote', pdfPath);

// --- deck previews ----------------------------------------------------------
for (const deck of Object.keys(DECKS)) {
  const items = cards.filter((c) => c.deck === deck);
  const PC = 4;
  const CELL = 520;
  const GP = 24;
  const MG = 40;
  const rows = Math.ceil(items.length / PC);
  const PW = MG * 2 + PC * CELL + (PC - 1) * GP;
  const PH = 170 + MG + rows * (CELL + 70) + (rows - 1) * GP + MG;
  const body = items.map((card, i) => {
    const c = i % PC;
    const r = Math.floor(i / PC);
    const x = MG + c * (CELL + GP);
    const y = 170 + MG + r * (CELL + 70 + GP);
    return `<g transform="translate(${x} ${y})"><image width="${CELL}" height="${CELL}" href="${pngDataUri(path.join(PNG, card.id + '.png'))}"/></g>`;
  }).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${PW}" height="${PH}"><rect width="${PW}" height="${PH}" fill="#F7F4FB"/>` +
    `<text x="${MG}" y="110" font-family="${SYMBOL_FAMILY}" font-size="72" fill="#2E2A3B">Little World Cards — ${escapeXml(DECKS[deck].label)}</text>` +
    `<text x="${MG}" y="162" font-family="Inter-Regular" font-size="34" fill="#7A7288">${items.length} cartões · ${CARD_MM}×${CARD_MM} mm · português + 4 línguas</text>${body}</svg>`;
  const r = new Resvg(svg, { font: { fontFiles: FONT_FILES, loadSystemFonts: false }, fitTo: { mode: 'width', value: Math.round(PW * 1.6) } });
  fs.writeFileSync(path.join(OUT, `preview-${deck}.png`), r.render().asPng());
}
console.log('wrote deck previews');
