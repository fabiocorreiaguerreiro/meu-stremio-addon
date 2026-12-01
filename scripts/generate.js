// Generates every deck listed in data/decks.js: individual print-ready PNGs,
// an A4 preview sheet per deck, deck previews, and the print PDF with a back
// page behind every front page.
//
// To add a category: add its items to data/decks.js and a draw function in
// data/illustrations*.js. Nothing here needs to change.
const fs = require('fs');
const path = require('path');
const PDFDocument = require('pdfkit');
const { Resvg } = require('@resvg/resvg-js');

const { ILLUSTRATIONS } = require('../data/illustrations');
const { LANGUAGES, COLORS } = require('../data/content');
const { DECKS } = require('../data/decks');
const {
  frontCard, backCard, numberCard, renderSvgToPng,
  CARD_MM, BLEED_MM, CANVAS_MM, SCALE, escapeXml, FONT_FILES, SYMBOL_FAMILY,
} = require('../lib/render');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'out');
const PNG = path.join(OUT, 'png');
const SVG = path.join(OUT, 'svg');
const PDF = path.join(OUT, 'pdf');
for (const d of [PNG, SVG, PDF]) fs.mkdirSync(d, { recursive: true });

const PRIMARY = 'pt';
const SECONDARY = LANGUAGES.filter((l) => l.code !== PRIMARY).map((l) => l.code);
const secondaryOf = (item) => SECONDARY.map((code) => ({ code, name: item[code] }));

// ---------------------------------------------------------------------------
// Build one card per item, using only the deck configuration.
// ---------------------------------------------------------------------------
function artFor(deck, item) {
  switch (deck.kind) {
    case 'colors':
      return ILLUSTRATIONS.colorBlob(item);
    case 'animals':
      return ILLUSTRATIONS.animals[item.id]();
    case 'items':
      if (deck.art === 'shapes') return ILLUSTRATIONS.shapes(item);
      return ILLUSTRATIONS[deck.art][item.id]();
    default:
      return ILLUSTRATIONS.starBadge(deck.palette.accent);
  }
}

const cards = [];
for (const deck of DECKS) {
  deck.items.forEach((item, i) => {
    const slug = deck.kind === 'numbers' ? String(item.n).padStart(2, '0') : `${String(i + 1).padStart(2, '0')}-${item.id}`;
    const id = `${deck.id}-${slug}`;
    let svg;
    if (deck.kind === 'numbers') {
      svg = numberCard({
        deck,
        value: item.n,
        primary: item.pt,
        secondary: secondaryOf(item),
        dots: ILLUSTRATIONS.countDots(item.n),
      });
    } else {
      svg = frontCard({
        deck,
        art: artFor(deck, item),
        title: deck.label,
        primary: item.pt,
        secondary: secondaryOf(item),
      });
    }
    cards.push({ deck: deck.id, deckRef: deck, id, svg, label: item.pt });
  });
}

// ---------------------------------------------------------------------------
// Card backs, one design per deck.
// ---------------------------------------------------------------------------
function backSymbol(deck) {
  const b = deck.back || { type: 'star' };
  switch (b.type) {
    case 'animal': return ILLUSTRATIONS.animals[b.id]();
    case 'color': return ILLUSTRATIONS.colorBlob(COLORS.find((c) => c.id === b.id) || COLORS[0]);
    case 'shape': return ILLUSTRATIONS.shapes({ id: b.id, fill: b.fill });
    case 'fruit': return ILLUSTRATIONS.fruits[b.id]();
    case 'vehicle': return ILLUSTRATIONS.vehicles[b.id]();
    default: {
      const group = ILLUSTRATIONS[b.type];
      if (group && typeof group[b.id] === 'function') return group[b.id]();
      return ILLUSTRATIONS.starBadge(deck.palette.accent);
    }
  }
}

const BACKS = {};
for (const deck of DECKS) {
  BACKS[deck.id] = backCard({
    deck,
    symbol: backSymbol(deck),
    symbolScale: (deck.back && deck.back.scale) || 0.92,
  });
}

// ---------------------------------------------------------------------------
// Individual files
// ---------------------------------------------------------------------------
const SIZE_PX = Math.round(SCALE);
for (const card of cards) {
  fs.writeFileSync(path.join(SVG, card.id + '.svg'), card.svg);
  renderSvgToPng(card.svg, path.join(PNG, card.id + '.png'));
}
for (const [deckId, svg] of Object.entries(BACKS)) {
  fs.writeFileSync(path.join(SVG, `back-${deckId}.svg`), svg);
  renderSvgToPng(svg, path.join(PNG, `back-${deckId}.png`));
}
console.log(`rendered ${cards.length} fronts + ${Object.keys(BACKS).length} backs at ${SIZE_PX}px`);

// ---------------------------------------------------------------------------
// A4 preview sheets (scaled, for looking at — the PDF is for printing)
// ---------------------------------------------------------------------------
const A4 = { w: 2480, h: 3508 };
const MARGIN = 120;
const COLS = 4;
const TOP = 210;
const BOTTOM = 150;
const CAPTION = 28;
const GAP_X = 34;
const GAP_Y = 22;

function layoutFor(count) {
  const rows = Math.ceil(count / COLS);
  const byWidth = (A4.w - 2 * MARGIN - (COLS - 1) * GAP_X) / COLS;
  const byHeight = (A4.h - TOP - BOTTOM - (rows - 1) * GAP_Y - rows * CAPTION) / rows;
  const art = Math.floor(Math.min(byWidth, byHeight));
  return {
    art,
    stepX: art + GAP_X,
    stepY: art + CAPTION + GAP_Y,
    border: Math.max(2, Math.round((BLEED_MM / CANVAS_MM) * art)),
  };
}

const pngDataUri = (file) => 'data:image/png;base64,' + fs.readFileSync(file).toString('base64');

function sheetFor(deck) {
  const items = cards.filter((c) => c.deck === deck.id);
  const { art: ART_PX, stepX: STEP_X, stepY: STEP_Y, border: BORDER } = layoutFor(items.length);
  const backPng = pngDataUri(path.join(PNG, `back-${deck.id}.png`));
  const cells = items.map((card, i) => {
    const x = MARGIN + (i % COLS) * STEP_X;
    const y = TOP + Math.floor(i / COLS) * STEP_Y;
    return `
      <g transform="translate(${x} ${y})">
        <image width="${ART_PX}" height="${ART_PX}" href="${pngDataUri(path.join(PNG, card.id + '.png'))}"/>
        <rect x="${BORDER}" y="${BORDER}" width="${ART_PX - 2 * BORDER}" height="${ART_PX - 2 * BORDER}"
          fill="none" stroke="#8C93A3" stroke-width="1.5" stroke-dasharray="10 8"/>
        <text x="${ART_PX / 2}" y="${ART_PX + 20}" font-family="${SYMBOL_FAMILY}" font-size="16" fill="#9AA0AE" text-anchor="middle">${escapeXml(card.label)}</text>
      </g>`;
  }).join('');

  const bx = MARGIN + (items.length % COLS) * STEP_X;
  const by = TOP + Math.floor((items.length - 1) / COLS) * STEP_Y;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${A4.w}" height="${A4.h}">
    <rect width="${A4.w}" height="${A4.h}" fill="#FFFFFF"/>
    <text x="${MARGIN}" y="104" font-family="${SYMBOL_FAMILY}" font-size="52" fill="#2E2A3B">${escapeXml(deck.label)}</text>
    <text x="${MARGIN}" y="154" font-family="Inter-Regular" font-size="28" fill="#6B7280">${escapeXml(
      `português + 4 línguas · ${items.length} cartões · ${CARD_MM} × ${CARD_MM} mm`,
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

for (const deck of DECKS) {
  const sheet = sheetFor(deck);
  fs.writeFileSync(path.join(SVG, `sheet-${deck.id}.svg`), sheet);
  const r = new Resvg(sheet, { font: { fontFiles: FONT_FILES, loadSystemFonts: false, defaultFontFamily: 'Inter-Regular' } });
  fs.writeFileSync(path.join(OUT, `folha-${deck.id}-A4.png`), r.render().asPng());
}

// ---------------------------------------------------------------------------
// Deck previews (all cards of a deck at a glance)
// ---------------------------------------------------------------------------
for (const deck of DECKS) {
  const items = cards.filter((c) => c.deck === deck.id);
  const PC = 4;
  const CELL = 520;
  const GP = 24;
  const MG = 40;
  const rows = Math.ceil(items.length / PC);
  const PW = MG * 2 + PC * CELL + (PC - 1) * GP;
  const PH = 170 + MG + rows * (CELL + 70) + (rows - 1) * GP + MG;
  const body = items.map((card, i) => {
    const x = MG + (i % PC) * (CELL + GP);
    const y = 170 + MG + Math.floor(i / PC) * (CELL + 70 + GP);
    return `<g transform="translate(${x} ${y})"><image width="${CELL}" height="${CELL}" href="${pngDataUri(path.join(PNG, card.id + '.png'))}"/></g>`;
  }).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${PW}" height="${PH}"><rect width="${PW}" height="${PH}" fill="#F7F4FB"/>` +
    `<text x="${MG}" y="110" font-family="${SYMBOL_FAMILY}" font-size="72" fill="#2E2A3B">${escapeXml(deck.label)}</text>` +
    `<text x="${MG}" y="162" font-family="Inter-Regular" font-size="34" fill="#7A7288">${items.length} cartões · ${CARD_MM}×${CARD_MM} mm · português + 4 línguas</text>${body}</svg>`;
  const r = new Resvg(svg, { font: { fontFiles: FONT_FILES, loadSystemFonts: false }, fitTo: { mode: 'width', value: Math.round(PW * 1.6) } });
  fs.writeFileSync(path.join(OUT, `preview-${deck.id}.png`), r.render().asPng());
}
console.log('previews written');

// ---------------------------------------------------------------------------
// Print PDF: true size, 2 x 3 per A4 page, a back page behind every front page
// ---------------------------------------------------------------------------
function makePdf(file) {
  const doc = new PDFDocument({ size: 'A4', margin: 0, autoFirstPage: false });
  doc.pipe(fs.createWriteStream(file));
  const mm = (v) => (v * 72) / 25.4;
  const PAGE_W = mm(210);
  const CELL = mm(CANVAS_MM);
  const COLS = 2;
  const PER_PAGE = COLS * 3;
  const GAP_X = mm(8);
  const GAP_Y = mm(2);
  const MARGIN_X = (PAGE_W - (COLS * CELL + (COLS - 1) * GAP_X)) / 2;
  const TOP = mm(20);
  const BLEED = mm(BLEED_MM);

  const cellPos = (col, row) => ({
    x: MARGIN_X + col * (CELL + GAP_X),
    y: TOP + row * (CELL + GAP_Y),
  });

  const marks = (x, y) => {
    doc.rect(x + BLEED, y + BLEED, mm(CARD_MM), mm(CARD_MM))
      .dash(2, { space: 2 }).lineWidth(0.4).strokeColor('#9AA3B2').stroke().undash();
    const m = mm(2.6);
    doc.lineWidth(0.35).strokeColor('#7A8090');
    [[x, y], [x + CELL, y], [x, y + CELL], [x + CELL, y + CELL]].forEach(([cx, cy]) => {
      const sx = cx === x ? 1 : -1;
      const sy = cy === y ? 1 : -1;
      doc.moveTo(cx - sx * mm(0.8), cy).lineTo(cx + sx * m, cy).stroke();
      doc.moveTo(cx, cy - sy * mm(0.8)).lineTo(cx, cy + sy * m).stroke();
    });
  };

  for (const deck of DECKS) {
    const items = cards.filter((c) => c.deck === deck.id);
    const pages = Math.ceil(items.length / PER_PAGE);
    const backPng = path.join(PNG, `back-${deck.id}.png`);

    for (let p = 0; p < pages; p++) {
      const slice = items.slice(p * PER_PAGE, (p + 1) * PER_PAGE);

      doc.addPage({ size: 'A4', margin: 0 });
      doc.fontSize(6.5).fillColor('#666').text(
        `${deck.label} — frente ${p + 1}/${pages} — imprimir a 100% (tamanho real) — cortar na linha tracejada`,
        mm(8), mm(3), { width: PAGE_W - mm(16), align: 'center' },
      );
      slice.forEach((card, i) => {
        const { x, y } = cellPos(i % COLS, Math.floor(i / COLS));
        doc.image(path.join(PNG, card.id + '.png'), x, y, { width: CELL, height: CELL });
        marks(x, y);
      });

      doc.addPage({ size: 'A4', margin: 0 });
      doc.fontSize(6.5).fillColor('#666').text(
        `${deck.label} — verso ${p + 1}/${pages} — imprimir no reverso (virar pela borda longa) — ${slice.length} cartões`,
        mm(8), mm(3), { width: PAGE_W - mm(16), align: 'center' },
      );
      slice.forEach((_, i) => {
        const col = COLS - 1 - (i % COLS); // mirrored for duplex
        const { x, y } = cellPos(col, Math.floor(i / COLS));
        doc.image(backPng, x, y, { width: CELL, height: CELL });
        marks(x, y);
      });
    }
  }
  doc.end();
  return file;
}

const pdfPath = path.join(PDF, 'cartoes-para-imprimir.pdf');
makePdf(pdfPath);
console.log('wrote', pdfPath);
