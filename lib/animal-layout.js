// Medidas em pontos PDF. A grelha é simétrica para impressão frente e verso.
const A4_W = 595.28;
const A4_H = 841.89;
const M = 30;
const GAP = 14;
const COLS = 3;
const ROWS = 3;
const CARD_W = (A4_W - 2 * M - (COLS - 1) * GAP) / COLS;
const CARD_H = (A4_H - 2 * M - (ROWS - 1) * GAP) / ROWS;
const positions = Array.from({ length: COLS * ROWS }, (_, i) => ({
  x: M + (i % COLS) * (CARD_W + GAP),
  y: M + Math.floor(i / COLS) * (CARD_H + GAP),
}));

module.exports = { A4_W, A4_H, CARD_W, CARD_H, positions };
