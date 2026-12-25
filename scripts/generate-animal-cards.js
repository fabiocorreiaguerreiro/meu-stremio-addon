// Cartas de animais com fotografias reais — A4, para plastificar.
// 9 cartas por folha (3x3), cada uma com foto real recortada em quadrado e
// o nome do animal em português na parte inferior.
//
// Uso: node scripts/generate-animal-cards.js  (gera folha A4 + PNG de pré-visualização)
const fs = require('fs');
const path = require('path');
const PDFDocument = require('pdfkit');
const jpeg = require('jpeg-js');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'out');
const PDF_DIR = path.join(OUT, 'pdf');
const PHOTO_DIR = path.join(ROOT, 'data', 'animal-photos');
const PREVIEW_DIR = path.join(OUT, 'animal-cards');

const A4_W = 595.28;
const A4_H = 841.89;

// Animais da folha de aprovação. (Ordem = ordem de leitura na folha.)
const ANIMALS = [
  { pt: 'Leão', file: 'leao.jpg' },
  { pt: 'Elefante', file: 'elefante.jpg' },
  { pt: 'Girafa', file: 'girafa.jpg' },
  { pt: 'Zebra', file: 'zebra.jpg' },
  { pt: 'Tigre', file: 'tigre.jpg' },
  { pt: 'Macaco', file: 'macacoB.jpg' },
  { pt: 'Cavalo', file: 'cavalo.jpg' },
  { pt: 'Gato', file: 'gato.jpg' },
  { pt: 'Coelho', file: 'coelho.jpg' },
];

// --- crop helpers -------------------------------------------------------------
// Recorta uma imagem JPEG para um quadrado, com foco opcional (0..1 em x/y).
function cropSquareJpeg(file, { focusX = 0.5, focusY = 0.5 } = {}) {
  const src = fs.readFileSync(file);
  const img = jpeg.decode(src, { useTArray: true, formatAsRGBA: true, maxMemoryUsageInMB: 256 });
  const { width: w, height: h, data } = img;
  const size = Math.min(w, h);
  const x0 = Math.max(0, Math.min(w - size, Math.round(w * focusX - size / 2)));
  const y0 = Math.max(0, Math.min(h - size, Math.round(h * focusY - size / 2)));
  const out = Buffer.alloc(size * size * 4);
  const srcBuf = Buffer.from(data.buffer, data.byteOffset, data.byteLength);
  for (let y = 0; y < size; y++) {
    srcBuf.copy(out, y * size * 4, ((y + y0) * w + x0) * 4, ((y + y0) * w + x0 + size) * 4);
  }
  return jpeg.encode({ data: out, width: size, height: size }, 92).data;
}

// --- layout -------------------------------------------------------------------
const M = 30;                 // margem da folha (pt)
const COLS = 3;
const ROWS = 3;
const GAP = 14;               // espaçamento entre cartas (pt)
const CARD_W = (A4_W - 2 * M - (COLS - 1) * GAP) / COLS;
// A carta ocupa toda a altura disponível da folha (3 linhas), mantendo proporção
// retrato confortável para a foto + nome.
const CARD_H = (A4_H - 2 * M - (ROWS - 1) * GAP) / ROWS;
const PHOTO_H = CARD_W * 0.82; // área da foto (largura total da carta)
const RADIUS = 14;

// Tamanho único para todos os nomes: cabe o animal mais comprido.
function nameFontSize(doc) {
  doc.font('Helvetica-Bold');
  const longest = ANIMALS.map((a) => a.pt).sort((a, b) => b.length - a.length)[0];
  const maxW = CARD_W - 18;
  let size = CARD_H * 0.17;
  while (doc.fontSize(size).widthOfString(longest) > maxW && size > 8) size -= 0.5;
  return size;
}

function drawCard(doc, animal, x, y, size) {
  const photo = cropSquareJpeg(path.join(PHOTO_DIR, animal.file));
  const cardX = x;
  const cardY = y;
  // A foto preenche a largura da carta numa proporção quadrada-agradável;
  // o nome ocupa a faixa inferior, sempre centrado na altura disponível.
  const photoH = CARD_W;

  // Sombra suave (para dar relevo sem ficar pesado)
  doc.save();
  doc.roundedRect(cardX + 1.5, cardY + 2.5, CARD_W, CARD_H, RADIUS).fillOpacity(0.08).fill('#2E2A3B');
  doc.restore();

  // Fundo branco da carta
  doc.save();
  doc.roundedRect(cardX, cardY, CARD_W, CARD_H, RADIUS).fill('#FFFFFF');
  doc.restore();

  // Foto: recortada ao topo arredondado da carta (clip)
  doc.save();
  doc.roundedRect(cardX, cardY, CARD_W, CARD_H, RADIUS).clip();
  doc.image(photo, cardX, cardY, { width: CARD_W, height: photoH });
  // linha fina sob a foto
  doc.rect(cardX, cardY + photoH - 1, CARD_W, 2).fill('#F0E9F7');
  doc.restore();

  // Contorno da carta
  doc.save();
  doc.roundedRect(cardX, cardY, CARD_W, CARD_H, RADIUS).lineWidth(1.4).stroke('#E7DEEF');
  doc.restore();

  // Nome em português, grande, na parte inferior
  const nameY = cardY + photoH;
  const nameH = CARD_H - photoH;
  doc.save();
  doc.font('Helvetica-Bold').fontSize(size).fillColor('#2E2A3B');
  // centra o bloco de texto (ascendente + descendente) na faixa do nome
  const textH = doc.heightOfString(animal.pt, { width: CARD_W });
  doc.text(animal.pt, cardX, nameY + (nameH - textH) / 2, {
    width: CARD_W,
    align: 'center',
  });
  doc.restore();
}

function drawPage(doc) {
  // Cabeçalho discreto
  doc.save();
  doc.rect(0, 0, A4_W, 8).fill('#F79B3A');
  doc.restore();

  const size = nameFontSize(doc);
  let i = 0;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const animal = ANIMALS[i++];
      if (!animal) continue;
      const x = M + c * (CARD_W + GAP);
      const y = M + r * (CARD_H + GAP);
      drawCard(doc, animal, x, y, size);
    }
  }
}

// --- build PDF ----------------------------------------------------------------
fs.mkdirSync(PDF_DIR, { recursive: true });
fs.mkdirSync(PREVIEW_DIR, { recursive: true });

const pdfPath = path.join(PDF_DIR, 'cartas-animais-A4-aprovacao.pdf');
const rootCopy = path.join(ROOT, 'cartas-animais-A4-aprovacao.pdf');
const doc = new PDFDocument({ size: 'A4', margin: 0, autoFirstPage: false, bufferPages: true });
const stream = fs.createWriteStream(pdfPath);
doc.pipe(stream);
doc.addPage({ size: 'A4', margin: 0 });
drawPage(doc);
doc.end();

stream.on('finish', () => {
  fs.copyFileSync(pdfPath, rootCopy);
  console.log('cartas animais:', pdfPath);
  console.log('tamanho carta:', CARD_W.toFixed(1), 'x', CARD_H.toFixed(1), 'pt');
});
