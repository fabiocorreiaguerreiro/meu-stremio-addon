// Card renderer: print-ready SVG for fronts, backs, covers and A4 sheets.
// Physical size: 65 x 65 mm card + 3 mm bleed.
//
// Layout rule: Portuguese is the PRIMARY language of the card (big word),
// English / Spanish / French / German are the learning languages (2x2 grid).
//
// Canvas is 1000 units across 71 mm. The cut line sits 42 units in, and content
// must stay inside the 5 mm safety margin: 113 .. 887 on every axis.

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

const FONT_FAMILY = {
  400: 'Inter-Regular', 500: 'Inter-Medium', 600: 'Inter-SemiBold',
  700: 'Inter-Bold', 800: 'Inter-ExtraBold', 900: 'Inter-Black',
};
const CJK_FAMILY = { 400: 'NotoSansJP-Regular', 700: 'NotoSansJP-Bold', 900: 'NotoSansJP-Bold' };
const DEVA_FAMILY = 'NotoSansDevanagari-Bold';
const ARABIC_FAMILY = 'NotoSansArabic-Bold';
const SYMBOL_FAMILY = 'NotoSans-Black';

function familyFor(weight = 700, extra = '') {
  const w = Math.min(900, Math.max(400, Number(weight)));
  const latin = FONT_FAMILY[w] || FONT_FAMILY[700];
  const list = [latin, ...(extra ? [extra] : []), CJK_FAMILY[700], DEVA_FAMILY, ARABIC_FAMILY, 'NotoSans-Regular'];
  return [...new Set(list)].join(', ');
}

// --- geometry ---------------------------------------------------------------
const CARD_MM = 65;
const BLEED_MM = 3;
const CANVAS_MM = CARD_MM + BLEED_MM * 2; // 71 mm
const W = 1000;                            // logical units across the canvas
const SAFE = 113;                          // 5 mm inside the cut line
const DPI = 300;
const SCALE = (DPI / 25.4) * CANVAS_MM;    // ~839 px

const INK = '#2E2A3B';
const PAPER = '#FFFDF7';
const MUTED = '#8A8195';

const DECKS = {
  animals: { bg1: '#FFF6E0', bg2: '#FFE3B8', accent: '#F79B3A', accentDark: '#B96A11', label: 'Animais' },
  colors:  { bg1: '#EDF7FF', bg2: '#D2EAFF', accent: '#3D8EDB', accentDark: '#1F5E9E', label: 'Cores' },
  numbers: { bg1: '#F5EDFC', bg2: '#E4D6F8', accent: '#8E6BC4', accentDark: '#5C3E90', label: 'Números' },
};

function escapeXml(s) {
  return String(s).replace(/[<>&"']/g, (c) => (
    { '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' }[c]
  ));
}

// Shrink a font size until the estimated text width fits maxWidth.
function fitSize(text, maxWidth, startSize, weight = 700) {
  const factor = weight >= 800 ? 0.55 : 0.5;
  const est = String(text).length * startSize * factor;
  if (est <= maxWidth) return startSize;
  return Math.max(startSize * 0.5, maxWidth / (String(text).length * factor));
}

function textEl(x, y, str, opts = {}) {
  const {
    size = 40, weight = 700, fill = INK, anchor = 'middle',
    family = null, letter = 0, italic = false, opacity = null,
  } = opts;
  const attrs = [
    `x="${x.toFixed(2)}"`, `y="${y.toFixed(2)}"`,
    `font-family="${family || familyFor(weight)}"`, `font-size="${size}"`,
    `fill="${fill}"`, `text-anchor="${anchor}"`,
  ];
  if (letter) attrs.push(`letter-spacing="${letter}"`);
  if (italic) attrs.push('font-style="italic"');
  if (opacity !== null) attrs.push(`fill-opacity="${opacity}"`);
  return `<text ${attrs.join(' ')}>${escapeXml(str)}</text>`;
}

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
    <linearGradient id="band-${id}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${p.accent}"/>
      <stop offset="1" stop-color="${p.accentDark}"/>
    </linearGradient>
    <radialGradient id="glow-${id}" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity="0.96"/>
      <stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>
    </radialGradient>
  </defs>`;
}

function confetti(deck, seed = 0) {
  const p = DECKS[deck];
  const dots = [
    [86, 322, 7], [130, 520, 5], [74, 640, 6], [912, 336, 6],
    [956, 520, 7], [886, 636, 5], [140, 420, 4], [920, 420, 4],
  ];
  return dots.map(([x, y, r], i) => {
    const c = [p.accent, '#FFFFFF', p.accentDark][(i + seed) % 3];
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="0.35"/>`;
  }).join('');
}

// The white window that holds the illustration.
function artWindow(deck, id, { top = 158, bottom = 596 } = {}) {
  const h = bottom - top;
  return `
    <circle cx="500" cy="${(top + bottom) / 2}" r="${(bottom - top) / 2}" fill="url(#glow-${id})"/>
    ${roundRect(152, top - 14, 696, h + 28, 108, '#FFFFFF', 'opacity="0.55"')}
    ${roundRect(164, top - 2, 672, h + 4, 98, '#FFFFFF', 'opacity="0.94"')}`;
}

// Deck name in Portuguese, small caps across the top.
function deckHeader(deck, text) {
  const p = DECKS[deck];
  return `
    ${textEl(500, 122, text.toUpperCase(), { size: 27, weight: 900, fill: p.accentDark, letter: 6 })}
    <path d="M420 140 L 580 140" ${'stroke="' + p.accent + '" stroke-width="4" stroke-linecap="round" opacity="0.55"'}/>`;
}

// The primary word (Portuguese) with a small "PORTUGUÊS" kicker above it.
function primaryWord(deck, word, { labelY = 620, baseline = 694, size = 76 } = {}) {
  const p = DECKS[deck];
  return `
    ${textEl(500, labelY, 'PORTUGUÊS', { size: 19, weight: 900, fill: p.accentDark, letter: 5, opacity: 0.75 })}
    ${textEl(500, baseline, word, { size: fitSize(word, 640, size, 900), weight: 900, fill: INK })}`;
}

// The four learning languages, 2 x 2, chips + words.
function secondaryGrid(deck, entries, { rows = [754, 818], cols = [204, 546], size = 34 } = {}) {
  const p = DECKS[deck];
  return entries.map((e, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = cols[col];
    const y = rows[row];
    return `
      ${roundRect(x - 74, y - 25, 46, 29, 14, p.accent)}
      ${textEl(x - 51, y - 4, e.code.toUpperCase(), { size: 16, weight: 900, fill: '#FFFFFF' })}
      ${textEl(x - 12, y, e.name, { size: fitSize(e.name, 300, size, 800), weight: 800, anchor: 'start', fill: INK })}`;
  }).join('');
}

function divider(y, deck) {
  return `<path d="M${SAFE + 40} ${y} L ${W - SAFE - 40} ${y}" stroke="${DECKS[deck].accent}" stroke-width="3" stroke-linecap="round" opacity="0.28"/>`;
}

// --- FRONT of a content card -------------------------------------------------
function frontCard({ deck, art, title, primary, secondary }) {
  const id = 'f';
  return `
  <svg xmlns="http://www.w3.org/2000/svg" width="${SCALE.toFixed(2)}" height="${SCALE.toFixed(2)}" viewBox="0 0 1000 1000">
    ${defs(deck, id)}
    <rect width="1000" height="1000" fill="url(#bg-${id})"/>
    ${confetti(deck, primary.length)}
    ${deckHeader(deck, title)}
    ${artWindow(deck, id)}
    <g transform="translate(500 376) scale(0.95) translate(-200 -200)">${art}</g>
    ${primaryWord(deck, primary)}
    ${secondaryGrid(deck, secondary)}
  </svg>`;
}

// --- NUMBER front ------------------------------------------------------------
function numberCard({ deck, value, primary, secondary, dots }) {
  const id = 'n';
  const p = DECKS[deck];
  return `
  <svg xmlns="http://www.w3.org/2000/svg" width="${SCALE.toFixed(2)}" height="${SCALE.toFixed(2)}" viewBox="0 0 1000 1000">
    ${defs(deck, id)}
    <rect width="1000" height="1000" fill="url(#bg-${id})"/>
    ${confetti(deck, value)}
    ${deckHeader(deck, 'Números')}
    ${artWindow(deck, id, { top: 158, bottom: 556 })}
    ${textEl(500, 336, String(value), { size: value > 9 ? 158 : 190, weight: 900, fill: p.accentDark })}
    <g transform="translate(0 0)">${dots}</g>
    ${primaryWord(deck, primary, { labelY: 600, baseline: 672, size: 68 })}
    ${secondaryGrid(deck, secondary, { rows: [740, 802], size: 31 })}
  </svg>`;
}

// --- BACK of the cards -------------------------------------------------------
function backCard({ deck, symbol, symbolScale = 0.92 }) {
  const id = 'b';
  return `
  <svg xmlns="http://www.w3.org/2000/svg" width="${SCALE.toFixed(2)}" height="${SCALE.toFixed(2)}" viewBox="0 0 1000 1000">
    ${defs(deck, id)}
    <rect width="1000" height="1000" fill="url(#band-${id})"/>
    <g opacity="0.14">
      ${Array.from({ length: 6 }, (_, r) => Array.from({ length: 6 }, (_, c) =>
        `<circle cx="${60 + c * 180}" cy="${60 + r * 180}" r="40" fill="#FFFFFF"/>`).join('')).join('')}
    </g>
    ${roundRect(96, 96, 808, 808, 160, '#FFFFFF', 'opacity="0.16"')}
    <circle cx="500" cy="500" r="296" fill="#FFFFFF" opacity="0.95"/>
    <g transform="translate(500 486) scale(${symbolScale}) translate(-200 -200)">${symbol}</g>
    ${textEl(500, 872, DECKS[deck].label.toUpperCase(), { size: 40, weight: 900, fill: '#FFFFFF', letter: 8, opacity: 0.95 })}
  </svg>`;
}

function renderSvgToPng(svg, outPath) {
  const r = new Resvg(svg, {
    fitTo: { mode: 'width', value: Math.round(SCALE) },
    font: { fontFiles: FONT_FILES, loadSystemFonts: false, defaultFontFamily: 'Inter-Regular' },
    background: 'white',
  });
  fs.writeFileSync(outPath, r.render().asPng());
  return outPath;
}

module.exports = {
  frontCard, backCard, numberCard, renderSvgToPng, familyFor,
  DECKS, CARD_MM, BLEED_MM, CANVAS_MM, SAFE, SCALE, INK, PAPER, MUTED,
  escapeXml, textEl, FONT_FILES, SYMBOL_FAMILY,
};
