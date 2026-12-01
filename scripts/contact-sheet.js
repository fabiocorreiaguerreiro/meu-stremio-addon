// Renders a contact sheet of every animal illustration for visual QA.
const fs = require('fs');
const { Resvg } = require('@resvg/resvg-js');
const { ILLUSTRATIONS } = require('../data/illustrations');
const { ANIMALS } = require('../data/content');
const { FONT_FILES } = require('../lib/render');

const COLS = 5;
const CELL = 260;
const rows = Math.ceil(ANIMALS.length / COLS);
const W = COLS * CELL;
const H = rows * CELL;

const cells = ANIMALS.map((a, i) => {
  const x = (i % COLS) * CELL;
  const y = Math.floor(i / COLS) * CELL;
  return `
    <g transform="translate(${x} ${y})">
      <rect x="4" y="4" width="${CELL - 8}" height="${CELL - 8}" rx="18" fill="#FFFFFF" stroke="#E6E0F0" stroke-width="2"/>
      <g transform="translate(${CELL / 2 - 12} ${CELL / 2 - 26}) scale(0.52) translate(-200 -200)">${ILLUSTRATIONS.animals[a.id]()}</g>
      <text x="${CELL / 2}" y="${CELL - 18}" font-family="Inter-Bold" font-size="18" fill="#2E2A3B" text-anchor="middle">${a.id}</text>
    </g>`;
}).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#F6F3FD"/>${cells}</svg>`;
const r = new Resvg(svg, { fitTo: { mode: 'width', value: W }, font: { fontFiles: FONT_FILES, loadSystemFonts: false } });
fs.writeFileSync(process.argv[2] || '/tmp/kilo2/animals-sheet.png', r.render().asPng());
console.log('ok');
