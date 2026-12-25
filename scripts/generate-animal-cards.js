// Cartas de animais com fotografias reais — folhas A4, 9 cartas por folha (3x3).
// A foto funde-se na cor da moldura e o nome fica escrito dentro da imagem.
//
// Dados: data/animais.json (nome em português, ficheiro em data/animal-photos/
// e, opcionalmente, crop { x, y, h } em píxeis da foto original).
// Sem crop, a foto é centrada e ajustada à área da carta.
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
const ANIMALS = require(path.join(ROOT, 'data', 'animais.json'));

// Cor da moldura por posição: cada folha tem as 9 cores, na mesma ordem.
const PALETTE = [
  '#B8650B', '#3F7D3A', '#1F6FB5', '#7A4FA8', '#C2410C',
  '#0F766E', '#34589C', '#B83268', '#4D7C0F',
];

// --- layout (pt) --------------------------------------------------------------
const A4_W = 595.28;
const A4_H = 841.89;
const M = 30;
const GAP = 14;
const COLS = 3;
const ROWS = 3;
const PER_SHEET = COLS * ROWS;
const CARD_W = (A4_W - 2 * M - (COLS - 1) * GAP) / COLS;
const CARD_H = (A4_H - 2 * M - (ROWS - 1) * GAP) / ROWS;
const RADIUS = 16;
const FRAME = 4;
const INNER_W = CARD_W - 2 * FRAME;
const INNER_H = CARD_H - 2 * FRAME;
const PHOTO_H = INNER_H * 0.9;
const FADE_H = PHOTO_H * 0.12;

// Recorte das cartas já aprovadas: x/y/h explícitos em píxeis da foto original.
function cropPhoto(file, crop) {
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

// Recorte centrado num ponto (focusX/focusY, 0..1) da foto original, com a
// proporção da área da fotografia na carta.
function focusCropPhoto(file, fx, fy) {
  const img = jpeg.decode(fs.readFileSync(path.join(PHOTO_DIR, file)), { maxMemoryUsageInMB: 256 });
  const ratio = INNER_W / PHOTO_H;
  let w;
  let h;
  if (img.width / img.height > ratio) {
    h = img.height;
    w = Math.round(h * ratio);
  } else {
    w = img.width;
    h = Math.round(w / ratio);
  }
  const x0 = Math.max(0, Math.min(img.width - w, Math.round(img.width * fx - w / 2)));
  const y0 = Math.max(0, Math.min(img.height - h, Math.round(img.height * fy - h / 2)));
  const out = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++) {
    const start = ((y + y0) * img.width + x0) * 4;
    img.data.copy(out, y * w * 4, start, start + w * 4);
  }
  return jpeg.encode({ data: out, width: w, height: h }, 92).data;
}

function photoSource(animal) {
  if (animal.crop) return cropPhoto(animal.file, animal.crop);
  if (animal.focusX !== undefined || animal.focusY !== undefined) {
    return focusCropPhoto(animal.file, animal.focusX ?? 0.5, animal.focusY ?? 0.5);
  }
  return path.join(PHOTO_DIR, animal.file);
}

// Tamanho único para todos os nomes: o maior que serve ao nome mais largo.
function nameFontSize(doc) {
  doc.font(FONT).fontSize(100);
  const widest = Math.max(...ANIMALS.map((a) => doc.widthOfString(a.pt)));
  return Math.min(23, (100 * (INNER_W - 14)) / widest);
}

function drawCard(doc, animal, color, x, y, size) {
  const ix = x + FRAME;
  const iy = y + FRAME;

  doc.roundedRect(x, y, CARD_W, CARD_H, RADIUS).fill(color);

  doc.save();
  doc.roundedRect(ix, iy, INNER_W, INNER_H, RADIUS - FRAME / 2).clip();
  doc.image(photoSource(animal), ix, iy, { cover: [INNER_W, PHOTO_H] });
  const fadeY = iy + PHOTO_H - FADE_H;
  const fade = doc.linearGradient(0, fadeY, 0, iy + PHOTO_H);
  fade.stop(0, color, 0).stop(0.55, color, 0.65).stop(1, color, 1);
  doc.rect(ix, fadeY, INNER_W, FADE_H + 1).fill(fade);
  doc.restore();

  doc.font(FONT).fontSize(size).fillColor('#FFFFFF');
  doc.text(animal.pt, ix, iy + INNER_H - 9, {
    width: INNER_W, align: 'center', baseline: 'alphabetic', lineBreak: false,
  });
}

// --- PDF ----------------------------------------------------------------------
fs.mkdirSync(PDF_DIR, { recursive: true });
const pdfPath = path.join(PDF_DIR, 'cartas-animais-A4.pdf');
const rootPath = path.join(ROOT, 'cartas-animais-A4.pdf');
const doc = new PDFDocument({ size: 'A4', margin: 0, autoFirstPage: false });
const stream = fs.createWriteStream(pdfPath);
doc.pipe(stream);
doc.font(FONT);

const size = nameFontSize(doc);
for (let s = 0; s * PER_SHEET < ANIMALS.length; s++) {
  doc.addPage({ size: 'A4', margin: 0 });
  const sheet = ANIMALS.slice(s * PER_SHEET, (s + 1) * PER_SHEET);
  sheet.forEach((animal, i) => {
    const index = s * PER_SHEET + i;
    const x = M + (i % COLS) * (CARD_W + GAP);
    const y = M + Math.floor(i / COLS) * (CARD_H + GAP);
    drawCard(doc, animal, PALETTE[index % PALETTE.length], x, y, size);
  });
}
doc.end();

stream.on('finish', () => {
  fs.copyFileSync(pdfPath, rootPath);
  console.log('cartas animais:', pdfPath, '-', ANIMALS.length, 'cartas,', Math.ceil(ANIMALS.length / PER_SHEET), 'folhas');
});
