// Cartas de animais com fotografias reais — A4, 9 cartas por folha (3x3).
// A foto funde-se na cor da moldura e o nome fica escrito dentro da imagem.
//
// Uso: npm run animais
const fs = require('fs');
const path = require('path');
const PDFDocument = require('pdfkit');
const jpeg = require('jpeg-js');

const ROOT = path.join(__dirname, '..');
const PDF_DIR = path.join(ROOT, 'out', 'pdf');
const PHOTO_DIR = path.join(ROOT, 'data', 'animal-photos');
const FONT = path.join(ROOT, 'fonts', 'Fredoka-Bold.ttf');

// crop: canto superior esquerdo e altura do recorte, em píxeis da foto original.
// A largura resulta da proporção da área da foto.
const ANIMALS = [
  { pt: 'Leão', file: 'leao.jpg', color: '#B8650B', crop: { x: 270, y: 0, h: 960 } },
  { pt: 'Elefante', file: 'elefante.jpg', color: '#3F7D3A', crop: { x: 286, y: 0, h: 853 } },
  { pt: 'Girafa', file: 'girafa.jpg', color: '#1F6FB5', crop: { x: 75, y: 150, h: 1549 } },
  { pt: 'Zebra', file: 'zebra.jpg', color: '#7A4FA8', crop: { x: 405, y: 190, h: 900 } },
  { pt: 'Tigre', file: 'tigre.jpg', color: '#C2410C', crop: { x: 140, y: 0, h: 860 } },
  { pt: 'Macaco', file: 'macacoB.jpg', color: '#0F766E', crop: { x: 380, y: 50, h: 780 } },
  { pt: 'Cavalo', file: 'cavalo.jpg', color: '#34589C', crop: { x: 385, y: 0, h: 902 } },
  { pt: 'Gato', file: 'gato.jpg', color: '#B83268', crop: { x: 90, y: 0, h: 1538 } },
  { pt: 'Coelho', file: 'coelho.jpg', color: '#4D7C0F', crop: { x: 20, y: 120, h: 1330 } },
];

// --- layout (pt) --------------------------------------------------------------
const A4_W = 595.28;
const A4_H = 841.89;
const M = 30;
const GAP = 14;
const COLS = 3;
const ROWS = 3;
const CARD_W = (A4_W - 2 * M - (COLS - 1) * GAP) / COLS;
const CARD_H = (A4_H - 2 * M - (ROWS - 1) * GAP) / ROWS;
const RADIUS = 16;
const FRAME = 4;
const INNER_W = CARD_W - 2 * FRAME;
const INNER_H = CARD_H - 2 * FRAME;
const PHOTO_H = INNER_H * 0.9;
const FADE_H = PHOTO_H * 0.12;

function cropPhoto({ file, crop }) {
  const img = jpeg.decode(fs.readFileSync(path.join(PHOTO_DIR, file)), { maxMemoryUsageInMB: 256 });
  const h = Math.min(crop.h, img.height - crop.y);
  const w = Math.min(Math.round((h * INNER_W) / PHOTO_H), img.width - crop.x);
  const out = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++) {
    const start = ((y + crop.y) * img.width + crop.x) * 4;
    img.data.copy(out, y * w * 4, start, start + w * 4);
  }
  return jpeg.encode({ data: out, width: w, height: h }, 92).data;
}

// Tamanho único para todos os nomes: o maior que serve ao nome mais largo.
function nameFontSize(doc) {
  doc.fontSize(100);
  const widest = Math.max(...ANIMALS.map((a) => doc.widthOfString(a.pt)));
  return Math.min(23, (100 * (INNER_W - 14)) / widest);
}

function drawCard(doc, animal, x, y, size) {
  const ix = x + FRAME;
  const iy = y + FRAME;

  doc.roundedRect(x, y, CARD_W, CARD_H, RADIUS).fill(animal.color);

  doc.save();
  doc.roundedRect(ix, iy, INNER_W, INNER_H, RADIUS - FRAME / 2).clip();
  doc.image(cropPhoto(animal), ix, iy, { cover: [INNER_W, PHOTO_H] });
  const fadeY = iy + PHOTO_H - FADE_H;
  const fade = doc.linearGradient(0, fadeY, 0, iy + PHOTO_H);
  fade.stop(0, animal.color, 0).stop(0.55, animal.color, 0.65).stop(1, animal.color, 1);
  doc.rect(ix, fadeY, INNER_W, FADE_H + 1).fill(fade);
  doc.restore();

  doc.fontSize(size).fillColor('#FFFFFF');
  doc.text(animal.pt, ix, iy + INNER_H - 9, {
    width: INNER_W, align: 'center', baseline: 'alphabetic', lineBreak: false,
  });
}

// --- PDF ----------------------------------------------------------------------
fs.mkdirSync(PDF_DIR, { recursive: true });
const pdfPath = path.join(PDF_DIR, 'cartas-animais-A4-aprovacao.pdf');
const doc = new PDFDocument({ size: 'A4', margin: 0 });
const stream = fs.createWriteStream(pdfPath);
doc.pipe(stream);
doc.font(FONT);

const size = nameFontSize(doc);
ANIMALS.forEach((animal, i) => {
  const x = M + (i % COLS) * (CARD_W + GAP);
  const y = M + Math.floor(i / COLS) * (CARD_H + GAP);
  drawCard(doc, animal, x, y, size);
});
doc.end();

stream.on('finish', () => {
  fs.copyFileSync(pdfPath, path.join(ROOT, path.basename(pdfPath)));
  console.log('cartas animais:', pdfPath);
});
