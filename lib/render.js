// Card renderer: produces print-ready SVG for fronts, backs, covers and an A4 sheet.
// Physical size: 65 x 65 mm card + 3 mm bleed + 6 mm safe margin.

const { Resvg } = require('@resvg/resvg-js');
const path = require('path');
const fs = require('fs');

const FONT_DIR = path.join(__dirname, '..', 'fonts');
const FONT_FILES = [
  'Inter-Regular.ttf', 'Inter-Medium.ttf', 'Inter-SemiBold.ttf', 'Inter-Bold.ttf',
  'Inter-ExtraBold.ttf', 'Inter-Black.ttf',
  'NotoSansJP-Regular.otf', 'NotoSansJP-Bold.otf',
  'NotoStatic-NotoSansDevanagari-Bold.ttf', 'NotoStatic-NotoSansArabic-Bold.ttf',
  'NotoStatic-NotoSans-Regular.ttf', 'NotoStatic-NotoSans-Bold.ttf', 'NotoStatic-NotoSans-Black.ttf',
].map((f) => path.join(FONT_DIR, f)).filter((f) => fs.existsSync(f));

// Map a numeric weight to the right static font family (resvg does not
// interpolate font-weight inside one family, so each cut is its own family).
const FONT_FAMILY = {
  400: 'Inter-Regular', 500: 'Inter-Medium', 600: 'Inter-SemiBold',
  700: 'Inter-Bold', 800: 'Inter-ExtraBold', 900: 'Inter-Black',
};
const CJK_FAMILY = { 400: 'NotoSansJP-Regular', 700: 'NotoSansJP-Bold', 900: 'NotoSansJP-Bold' };
const DEVA_FAMILY = 'NotoSansDevanagari-Bold';
const ARABIC_FAMILY = 'NotoSansArabic-Bold';
const SYMBOL_FAMILY = 'NotoSans-Black';

// Runs the font-family list so glyphs fall back to the script that has them.
function familyFor(weight = 700, extra = '') {
  const w = Math.min(900, Math.max(400, Number(weight)));
  const latin = FONT_FAMILY[w] || FONT_FAMILY[700];
  const list = [latin, ...(extra ? [extra] : []), CJK_FAMILY[700], DEVA_FAMILY, ARABIC_FAMILY, 'NotoSans-Regular'];
  return [...new Set(list)].join(', ');
}

// --- geometry ---------------------------------------------------------------
const MM = 3.7795275591; // CSS px per mm at 96 dpi (SVG user units)
const CARD_MM = 65;      // finished card edge
const BLEED_MM = 3;      // artwork that runs past the cut line
const SAFE_MM = 5;       // keep text and faces inside this margin

const W = 1000;                          // logical drawing width in user units
const CANVAS_MM = CARD_MM + BLEED_MM * 2; // 71 mm
const MM_TO_U = W / CANVAS_MM;            // ~14.08 units per mm
const MMU = (mm) => mm * MM_TO_U;

const DPI = 300;
const SCALE = (DPI / 25.4) * CANVAS_MM;   // pixels across the whole canvas
const INK = '#2E2A3B';
const PAPER = '#FFFDF7';

// --- palette per deck -------------------------------------------------------
const DECKS = {
  animals: { bg1: '#FFF3D6', bg2: '#FFE1B0', accent: '#F79B3A', accentDark: '#C46A14' },
  colors:  { bg1: '#EAF6FF', bg2: '#CFE9FF', accent: '#3D8EDB', accentDark: '#1F5E9E' },
  numbers: { bg1: '#F2EAFB', bg2: '#E2D3F7', accent: '#8E6BC4', accentDark: '#5C3E90' },
};

function escapeXml(s) {
  return String(s).replace(/[<>&"']/g, (c) => (
    { '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' }[c]
  ));
}

// Rough fit: shrink font until text fits maxWidth (Latin heuristic, good enough).
function fitSize(text, maxWidth, startSize, weight = 700) {
  const factor = weight >= 800 ? 0.56 : 0.52;
  const est = text.length * startSize * factor;
  if (est <= maxWidth) return startSize;
  return Math.max(startSize * 0.55, (maxWidth / (text.length * factor)));
}

function textEl(x, y, str, opts = {}) {
  const {
    size = 40, weight = 700, fill = INK, anchor = 'middle',
    family = null, letter = 0, italic = false,
  } = opts;
  const attrs = [
    `x="${x.toFixed(2)}"`, `y="${y.toFixed(2)}"`,
    `font-family="${family || familyFor(weight)}"`, `font-size="${size}"`,
    `fill="${fill}"`, `text-anchor="${anchor}"`,
  ];
  if (letter) attrs.push(`letter-spacing="${letter}"`);
  if (italic) attrs.push('font-style="italic"');
  return `<text ${attrs.join(' ')}>${escapeXml(str)}</text>`;
}

// --- shared chrome ----------------------------------------------------------
function roundRect(x, y, w, h, r, fill, extra = '') {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
}

function defs(deck, id) {
  const p = DECKS[deck];
  return `
  <defs>
    <linearGradient id="bg-${id}" x1="0" y1="0" x2="0.3" y2="1">
      <stop offset="0" stop-color="${p.bg1}"/>
      <stop offset="1" stop-color="${p.bg2}"/>
    </linearGradient>
    <linearGradient id="band-${id}" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${p.accent}"/>
      <stop offset="1" stop-color="${p.accentDark}"/>
    </linearGradient>
    <radialGradient id="glow-${id}" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>
    </radialGradient>
  </defs>`;
}

// Decorative confetti behind the art area.
function confetti(deck, seed = 0) {
  const p = DECKS[deck];
  const dots = [
    [90, 300, 7], [140, 520, 5], [78, 640, 6], [905, 330, 6],
    [950, 470, 7], [880, 600, 5], [120, 400, 4], [915, 380, 4],
  ];
  return dots.map(([x, y, r], i) => {
    const c = [p.accent, '#FFFFFF', p.accentDark][(i + seed) % 3];
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="0.35"/>`;
  }).join('');
}

// The rounded colour band that holds the artwork.
function artWindow(deck, id) {
  return `
    <circle cx="500" cy="450" r="270" fill="url(#glow-${id})"/>
    ${roundRect(150, 206, 700, 540, 116, '#FFFFFF', 'opacity="0.55"')}
    ${roundRect(162, 218, 676, 516, 106, '#FFFFFF', 'opacity="0.92"')}`;
}
// Language label rows: five languages, one per line, inside the card safe area.
function languageBlock(entries, deck, opts = {}) {
  const p = DECKS[deck];
  const startY = opts.startY ?? 0;
  const rowH = opts.rowH ?? 39;
  const nameSize = opts.size ?? 27;
  const chipX = 142;
  const nameX = 226;
  const rows = entries.map((e, i) => {
    const y = startY + i * rowH;
    return `
      ${roundRect(chipX - 28, y - 25, 56, 31, 15, e.color || p.accent)}
      ${textEl(chipX, y - 2, e.code.toUpperCase(), { size: 18, weight: 900, fill: '#FFFFFF' })}
      ${textEl(nameX, y, e.name, { size: fitSize(e.name, 400, nameSize, 800), weight: 800, anchor: 'start', fill: INK })}`;
  });
  return rows.join('');
}

// --- FRONT of a content card -------------------------------------------------
function frontCard({ deck, art, title, subtitle, langRows, badge, footer }) {
  const id = 'f';
  const p = DECKS[deck];
  return `
  <svg xmlns="http://www.w3.org/2000/svg" width="${SCALE.toFixed(2)}" height="${SCALE.toFixed(2)}" viewBox="0 0 1000 1000">
    ${defs(deck, id)}
    <rect width="1000" height="1000" fill="url(#bg-${id})"/>
    ${confetti(deck, title?.length || 0)}
    <!-- title chip -->
    ${roundRect(500 - (title.length > 9 ? 250 : 200), 44, title.length > 9 ? 500 : 400, 86, 43, '#FFFFFF', 'opacity="0.95"')}
    ${textEl(500, 102, title, { size: fitSize(title, 400, 50, 900), weight: 900, fill: p.accentDark })}
    ${badge || ''}
    ${artWindow(deck, id)}
    <g transform="translate(500 470) scale(0.80) translate(-200 -200)">${art}</g>
    <g transform="translate(0 800)">${languageBlock(langRows, deck)}</g>
    ${footer ? textEl(500, 992, footer, { size: 16, weight: 700, fill: '#8A8195' }) : ''}
  </svg>`;
}

// --- BACK of the cards (same for every deck) ---------------------------------
function backCard({ deck, symbol }) {
  const id = 'b';
  const p = DECKS[deck];
  return `
  <svg xmlns="http://www.w3.org/2000/svg" width="${SCALE.toFixed(2)}" height="${SCALE.toFixed(2)}" viewBox="0 0 1000 1000">
    ${defs(deck, id)}
    <rect width="1000" height="1000" fill="url(#band-${id})"/>
    <g opacity="0.14">
      ${Array.from({ length: 6 }, (_, r) => Array.from({ length: 6 }, (_, c) =>
        `<circle cx="${60 + c * 180}" cy="${60 + r * 180}" r="40" fill="#FFFFFF"/>`).join('')).join('')}
    </g>
    ${roundRect(96, 96, 808, 808, 160, '#FFFFFF', 'opacity="0.16"')}
    <circle cx="500" cy="500" r="300" fill="#FFFFFF" opacity="0.94"/>
    <g transform="translate(500 478) scale(0.95) translate(-200 -200)">${symbol}</g>
    <text x="500" y="912" font-family="Inter-Black" font-size="30" fill="#FFFFFF" fill-opacity="0.9" text-anchor="middle" letter-spacing="7">LITTLE WORLD CARDS</text>
  </svg>`;
}

// --- NUMBER front ------------------------------------------------------------
function numberCard({ deck, value, words, dots, title }) {
  const id = 'n';
  const p = DECKS[deck];
  const big = String(value);
  const rows = words.map((w, i) => {
    const y = 836 + i * 28;
    return `
      ${roundRect(126, y - 18, 46, 24, 12, p.accent)}
      ${textEl(149, y - 2, w.code.toUpperCase(), { size: 14, weight: 900, fill: '#FFFFFF' })}
      ${textEl(184, y, w.name, { size: fitSize(w.name, 260, 24, 800), weight: 800, anchor: 'start' })}`;
  }).join('');
  return `
  <svg xmlns="http://www.w3.org/2000/svg" width="${SCALE.toFixed(2)}" height="${SCALE.toFixed(2)}" viewBox="0 0 1000 1000">
    ${defs(deck, id)}
    <rect width="1000" height="1000" fill="url(#bg-${id})"/>
    ${confetti(deck, value)}
    ${roundRect(300, 44, 400, 84, 42, '#FFFFFF', 'opacity="0.95"')}
    ${textEl(500, 100, '1 · 2 · 3', { size: 40, weight: 900, fill: p.accentDark })}
    ${roundRect(150, 208, 700, 520, 110, '#FFFFFF', 'opacity="0.55"')}
    ${roundRect(162, 220, 676, 496, 100, '#FFFFFF', 'opacity="0.94"')}
    ${textEl(500, 396, big, { size: value > 9 ? 210 : 230, weight: 900, fill: p.accentDark })}
    <g transform="translate(0 -48) scale(0.86) translate(81 0)">${dots}</g>
    ${rows}
    ${textEl(500, 994, (title || '').slice(0, 42), { size: 15, weight: 700, fill: '#8A82A0' })}
  </svg>`;
}

// --- SVG -> PNG -------------------------------------------------------------
function renderSvgToPng(svg, outPath) {
  const r = new Resvg(svg, {
    fitTo: { mode: 'width', value: Math.round(SCALE) },
    font: { fontFiles: FONT_FILES, loadSystemFonts: false, defaultFontFamily: 'Inter-Regular' },
    background: 'white',
  });
  const png = r.render().asPng();
  fs.writeFileSync(outPath, png);
  return outPath;
}

module.exports = {
  frontCard, backCard, numberCard, renderSvgToPng, familyFor,
  DECKS, MM, CARD_MM, BLEED_MM, SAFE_MM, CANVAS_MM, SCALE, INK, PAPER, escapeXml, textEl,
  FONT_FILES, SYMBOL_FAMILY,
};
