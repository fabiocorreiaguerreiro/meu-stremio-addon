// Uma única folha para repetir no verso de cada página do baralho.
const fs = require('fs');
const path = require('path');
const { crc32 } = require('node:zlib');
const { Resvg } = require('@resvg/resvg-js');
const PDFDocument = require('pdfkit');
const { A4_W, A4_H, CARD_W, CARD_H, positions } = require('../lib/animal-layout');

const root = path.join(__dirname, '..');
const name = 'cartas-animais-verso-A4';
const art = fs.readFileSync(path.join(root, 'data', 'verso-animais.svg'));
const dpi = 300;
const pixels = pt => Math.round(pt * dpi / 72);
const card = new Resvg(art, { fitTo: { mode: 'width', value: 2 * pixels(CARD_W) } }).render().asPng();

const doc = new PDFDocument({ size: 'A4', margin: 0, info: { Title: 'Animais — Versos das cartas' } });
doc.pipe(fs.createWriteStream(path.join(root, `${name}.pdf`)));
const image = doc.openImage(card);
for (const { x, y } of positions) {
  doc.image(image, x, y, { width: CARD_W, height: CARD_H });
}
doc.end();

const sheet = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
  width="${pixels(A4_W)}" height="${pixels(A4_H)}" viewBox="0 0 ${A4_W} ${A4_H}" preserveAspectRatio="none">
  <defs><image id="back" width="${CARD_W}" height="${CARD_H}" preserveAspectRatio="none"
    xlink:href="data:image/png;base64,${card.toString('base64')}"/></defs>
  ${positions.map(({ x, y }) => `<use xlink:href="#back" x="${x}" y="${y}"/>`).join('')}
</svg>`;
const png = new Resvg(sheet, { background: 'white' }).render().asPng();

// O bloco pHYs a seguir a IHDR indica o tamanho de impressão do PNG.
const phys = Buffer.alloc(21);
phys.writeUInt32BE(9, 0);
phys.write('pHYs', 4);
phys.writeUInt32BE(Math.round(dpi / 0.0254), 8);
phys.writeUInt32BE(Math.round(dpi / 0.0254), 12);
phys[16] = 1;
phys.writeUInt32BE(crc32(phys.subarray(4, 17)), 17);
fs.mkdirSync(path.join(root, 'out'), { recursive: true });
fs.writeFileSync(path.join(root, 'out', `${name}.png`), Buffer.concat([png.subarray(0, 33), phys, png.subarray(33)]));
