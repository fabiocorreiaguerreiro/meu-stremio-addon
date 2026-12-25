// Jogo do Galo (tic-tac-toe) for children — printable A4, laminate-ready.
// Two pages:
//   1. The game board (big, friendly, 4 games side by side: o, x, o, x to win).
//   2. A sheet of 10 game boards for dry-erase pens (10 tabuleiros) + a score card.
// Written with vector output: 100% A4, crisp at any print resolution.
const fs = require('fs');
const path = require('path');
const PDFDocument = require('pdfkit');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'out');
const PDF_DIR = path.join(OUT, 'pdf');

const MM = 72 / 25.4;           // points per mm
const A4_W = 595.28;            // A4 width in points
const A4_H = 841.89;            // A4 height in points

function roundRect(doc, x, y, w, h, r, color, extra = {}) {
  doc.save();
  doc.roundedRect(x, y, w, h, r);
  if (color && color.stroke) doc.stroke(color.stroke);
  if (color && color.fill) {
    if (extra.fillOpacity != null) doc.fillOpacity(extra.fillOpacity);
    doc.fill(color.fill);
  }
  doc.restore();
}

function text(doc, str, x, y, opts = {}) {
  const {
    size = 20, color = '#2E2A3B', align = 'left', bold = false,
    width = null, italic = false,
  } = opts;
  doc.font(bold ? 'Helvetica-Bold' : italic ? 'Helvetica-Oblique' : 'Helvetica');
  doc.fontSize(size);
  doc.fillColor(color);
  if (width != null) {
    doc.text(str, x, y, { width, align });
  } else {
    doc.text(str, x, y, { align });
  }
}

// Draw a big friendly mark: O (circle) or X (kisses-like cross). Center (cx, cy), radius r.
function drawMark(doc, mark, cx, cy, r, color) {
  doc.save();
  if (mark === 'O') {
    doc.circle(cx, cy, r).lineWidth(r * 0.3).stroke(color);
  } else if (mark === 'X') {
    doc.lineWidth(r * 0.3);
    doc.lineCap('round');
    const d = r * 0.72;
    doc.moveTo(cx - d, cy - d).lineTo(cx + d, cy + d).stroke(color);
    doc.moveTo(cx + d, cy - d).lineTo(cx - d, cy + d).stroke(color);
  }
  doc.restore();
}

// A single 3x3 tic-tac-toe board inside a square. (x, y, size)
// Optional occupied cells to show a finished example, and label.
function drawBoard(doc, x, y, size, { example = null, stroke = '#3D8EDB', fill = '#FFFFFF', thickness = 0.045 } = {}) {
  const pad = size * 0.06;
  const gap = size * 0.035;
  const inner = size - 2 * pad;
  const cell = (inner - 2 * gap) / 3;

  // Board card
  roundRect(doc, x, y, size, size, size * 0.07, { fill, stroke: '#EADFF4' }, { fillOpacity: 1 });
  doc.save();
  doc.roundedRect(x, y, size, size, size * 0.07).lineWidth(2).stroke('#EADFF4');
  doc.restore();

  // 3x3 cells
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const cx = x + pad + c * (cell + gap);
      const cy = y + pad + r * (cell + gap);
      doc.save();
      doc.roundedRect(cx, cy, cell, cell, cell * 0.18).lineWidth(thickness * size).stroke('#DCE8F8');
      doc.restore();
      // Small aim dot in the centre so kids know where to write
      doc.save();
      doc.circle(cx + cell / 2, cy + cell / 2, Math.max(1.2, size * 0.012)).fill('#C9D7EC');
      doc.restore();
      // Example marks
      if (example) {
        const m = example[r * 3 + c];
        if (m) {
          const color = m === 'O' ? '#E08A22' : '#8E6BC4';
          drawMark(doc, m, cx + cell / 2, cy + cell / 2, cell * 0.27, color);
        }
      }
      // Cell labels for the big board (idle) — very light numbers for reference
    }
  }
}

// The big playable board: 3x3 with giant cells, easy to write with a marker.
function drawBigBoard(doc, x, y, size) {
  const pad = size * 0.04;
  const gap = size * 0.03;
  const inner = size - 2 * pad;
  const cell = (inner - 2 * gap) / 3;

  roundRect(doc, x, y, size, size, size * 0.05, { fill: '#FFFFFF' });
  doc.save();
  doc.roundedRect(x, y, size, size, size * 0.05).lineWidth(2.5).stroke('#F7C46C');
  doc.restore();

  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const cx = x + pad + c * (cell + gap);
      const cy = y + pad + r * (cell + gap);
      doc.save();
      doc.roundedRect(cx, cy, cell, cell, cell * 0.16).lineWidth(size * 0.018).stroke('#9CC4EE');
      doc.restore();
      // faint centre guide dot
      doc.save();
      doc.circle(cx + cell / 2, cy + cell / 2, size * 0.009).fill('#D9E6F6');
      doc.restore();
    }
  }
}

// Draw a header band used on both pages.
function header(doc, title, subtitle) {
  doc.save();
  doc.rect(0, 0, A4_W, 18).fill('#F79B3A');
  doc.restore();

  text(doc, 'JOGO DO GALO', 46, 40, { size: 11, color: '#A79FC0' });
  text(doc, title, 44, 54, { size: 46, color: '#2E2A3B', bold: true });
  text(doc, subtitle, 46, 108, { size: 13, color: '#8A8195' });
  // separator
  doc.save();
  doc.moveTo(46, 130).lineTo(A4_W - 46, 130).lineWidth(1).stroke('#EADFF4');
  doc.restore();
}

// --- PAGE 1: the big playable board -----------------------------------------
function pagePlay(doc) {
  header(doc, 'Jogo do Galo', 'Para 2 jogadores · 3 aos 7 anos · escrever com caneta apagável');

  // Big board centred
  const boardSize = 400;
  const bx = (A4_W - boardSize) / 2;
  const by = 150;
  drawBigBoard(doc, bx, by, boardSize);

  // Legend under the board
  const ly = by + boardSize + 20;
  roundRect(doc, 46, ly, A4_W - 92, 76, 16, { fill: '#FFF7E8' });

  const markY = ly + 38;
  // O
  drawMark(doc, 'O', 92, markY, 17, '#E08A22');
  text(doc, 'Jogador 1', 122, markY - 16, { size: 17, color: '#2E2A3B', bold: true });
  text(doc, 'faz o círculo (O)', 122, markY + 6, { size: 11, color: '#8A8195' });
  // X
  drawMark(doc, 'X', A4_W / 2 + 20, markY, 17, '#8E6BC4');
  text(doc, 'Jogador 2', A4_W / 2 + 50, markY - 16, { size: 17, color: '#2E2A3B', bold: true });
  text(doc, 'faz o X (xis)', A4_W / 2 + 50, markY + 6, { size: 11, color: '#8A8195' });

  // How to play — 3 short steps
  const hy = ly + 98;
  text(doc, 'Como jogar', 46, hy, { size: 22, color: '#2E2A3B', bold: true });
  const steps = [
    ['1', 'Alterna: um jogo faz O, o outro faz X.'],
    ['2', 'Faz uma linha de 3 iguais: na horizontal, vertical ou diagonal.'],
    ['3', 'Quem fizer 3 seguidos primeiro grita: GALO! E ganha.'],
  ];
  let sy = hy + 34;
  for (const [n, s] of steps) {
    doc.save();
    doc.circle(62, sy + 9, 11).fill('#3D8EDB');
    doc.restore();
    text(doc, n, 55, sy + 2, { size: 13, color: '#FFFFFF', bold: true });
    text(doc, s, 84, sy + 1, { size: 13.5, color: '#5B5568' });
    sy += 30;
  }

  // Footer note for dry-erase use
  const fy = 792;
  roundRect(doc, 46, fy, A4_W - 92, 36, 10, { fill: '#EEF5FF' });
  text(doc, 'Plastifica esta folha · escreve com caneta apagável · limpa com pano para jogar outra vez.',
    58, fy + 11, { size: 10.5, color: '#2F6EA8' });
}

// --- PAGE 2: ten mini boards to play or as a score sheet ----------------------
function pageSheets(doc) {
  header(doc, 'Tabuleiros para jogar', 'Usa esta folha como placar · 10 jogos · caneta apagável');

  // 10 boards: 2 columns x 5 rows filling the page above the score strip
  const cols = 2;
  const rows = 5;
  const gridX = 46;
  const gridY = 138;
  const gridW = A4_W - 92;
  const gridH = 570; // boards section height (score strip sits below)
  const labelH = 13;

  // Fit square boards with room for a label above each.
  const cellW = gridW / cols;
  const cellH = gridH / rows;
  const boardSize = Math.min(cellW * 0.8, cellH - labelH - 8);
  const gapX = (gridW - cols * boardSize) / (cols + 1);
  const gapY = (gridH - rows * (boardSize + labelH)) / (rows + 1);

  let k = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = gridX + gapX + c * (boardSize + gapX);
      const y = gridY + gapY + r * (boardSize + labelH + gapY);
      text(doc, `Jogo ${++k}`, x, y, { size: 9, color: '#A79FC0', bold: true, width: boardSize, align: 'center' });
      drawBoard(doc, x, y + labelH, boardSize, { thickness: 0.045 });
    }
  }

  // Score strip at the bottom: Jogador 1 ___ x ___ Jogador 2
  const sy = gridY + gridH + 18;
  roundRect(doc, 46, sy, A4_W - 92, 78, 16, { fill: '#FFF7E8' });

  text(doc, 'Placar', 70, sy + 12, { size: 18, color: '#2E2A3B', bold: true });

  // O side
  drawMark(doc, 'O', 100, sy + 51, 15, '#E08A22');
  text(doc, 'Jogador 1', 128, sy + 35, { size: 14, color: '#2E2A3B', bold: true });
  doc.save();
  doc.moveTo(226, sy + 61).lineTo(286, sy + 61).lineWidth(1.2).stroke('#D8CBB4');
  doc.restore();

  // X side
  drawMark(doc, 'X', 330, sy + 51, 15, '#8E6BC4');
  text(doc, 'Jogador 2', 358, sy + 35, { size: 14, color: '#2E2A3B', bold: true });
  doc.save();
  doc.moveTo(456, sy + 61).lineTo(516, sy + 61).lineWidth(1.2).stroke('#D8CBB4');
  doc.restore();

  text(doc, 'Quem ganhar mais jogos ganha!', 46, sy + 92, { size: 11, color: '#8A8195', width: A4_W - 92, align: 'center' });
}

// --- build the PDF -----------------------------------------------------------
fs.mkdirSync(PDF_DIR, { recursive: true });
const doc = new PDFDocument({ size: 'A4', margin: 0, autoFirstPage: false, bufferPages: true });
const pdfPath = path.join(PDF_DIR, 'jogo-do-galo-A4.pdf');
const rootPdfPath = path.join(ROOT, 'jogo-do-galo-A4.pdf');
const stream = fs.createWriteStream(pdfPath);
doc.pipe(stream);

doc.addPage({ size: 'A4', margin: 0 });
pagePlay(doc);
doc.addPage({ size: 'A4', margin: 0 });
pageSheets(doc);
doc.end();

// Also keep a copy at the repo root, next to the other print-ready PDFs.
stream.on('finish', () => {
  fs.copyFileSync(pdfPath, rootPdfPath);
  console.log('jogo do galo:', pdfPath);
});
