// Builds the "Cubo das Nossas Fotos" net: a single A4 page (true size, 100%)
// with 6 equal square faces (5 photos + 1 romantic message), glue tabs and fold lines.
//
// Usage:
//   node scripts/build-cube.js p_frente p_esquerda p_topo p_direita p_tras [out.pdf]
//
// Writes the print PDF (default /artifacts/cubo-das-nossas-fotos.pdf) and a PNG preview
// rendered from the exact same geometry (out/cubo-preview.png).
const fs = require('fs');
const path = require('path');
const PDFDocument = require('pdfkit');
const { Resvg } = require('@resvg/resvg-js');

const ROOT = path.join(__dirname, '..');
const FONTS = path.join(ROOT, 'fonts');
const OUT = path.join(ROOT, 'out');
const ARTIFACTS = '/artifacts';
for (const d of [OUT, ARTIFACTS]) fs.mkdirSync(d, { recursive: true });

// ---------- geometry (mm) ----------
const PAGE_W = 210;
const PAGE_H = 297;
const FACE = 45;                       // side of each face (cube closes at 45 x 45 x 45 mm)
const TAB = 8;                         // glue tab depth
const SLOPE = 5;                       // tab taper
const NET_X = (PAGE_W - 4 * FACE) / 2; // 15 -> net spans x 15..195
const NET_Y = 27;                      // net spans y 27..162
const NET_W = 4 * FACE;
const NET_H = 3 * FACE;
const PTPERMM = 72 / 25.4;             // pdf points per mm
const pt = (v) => v * PTPERMM;         // mm -> points

// Cross net on a 4 x 3 grid:         [ F2 ]
//                               [F1] [ F0 ] [F3] [F4]
//                                    [ F5 ]
const FACES = [
  { id: 'F0', col: 1, row: 1, photo: 0 },      // frente
  { id: 'F1', col: 0, row: 1, photo: 1 },      // esquerda
  { id: 'F2', col: 1, row: 0, photo: 2 },      // topo
  { id: 'F3', col: 2, row: 1, photo: 3 },      // direita
  { id: 'F4', col: 3, row: 1, photo: 4 },      // trás
  { id: 'F5', col: 1, row: 2, message: true }, // base: mensagem romântica
];

// Sides connected to a neighbour (folds) — the cube has 12 edges: 5 are folds
// here, the other 7 are free edges and each gets exactly ONE glue tab:
//   F1 top    <-> F2 left      F2 right  <-> F3 top
//   F1 bottom <-> F5 left      F3 bottom <-> F5 right
//   F1 left   <-> F4 right     F4 top    <-> F2 top
//   F4 bottom <-> F5 bottom
// No two tabs share an edge (no double tabs) and no two tabs collide in the flat net.
const SIDES = {
  F0: { left: 'F1', right: 'F3', top: 'F2', bottom: 'F5' },
  F1: { left: null, right: 'F0', top: null, bottom: null },
  F2: { left: null, right: null, top: null, bottom: 'F0' },
  F3: { left: 'F0', right: 'F4', top: null, bottom: null },
  F4: { left: 'F3', right: null, top: null, bottom: null },
  F5: { left: null, right: null, top: 'F0', bottom: null },
};
// The 7 free edges (pairs of coincident sides once folded). Each edge gets ONE
// tab, on the side named in `tab` (no double tabs, no tab clashes in the flat net).
const FREE_EDGES = [
  { a: ['F1', 'top'], b: ['F2', 'left'], tab: ['F1', 'top'] },
  { a: ['F2', 'right'], b: ['F3', 'top'], tab: ['F2', 'right'] },
  { a: ['F1', 'bottom'], b: ['F5', 'left'], tab: ['F1', 'bottom'] },
  { a: ['F3', 'bottom'], b: ['F5', 'right'], tab: ['F3', 'bottom'] },
  { a: ['F1', 'left'], b: ['F4', 'right'], tab: ['F4', 'right'] },
  { a: ['F4', 'top'], b: ['F2', 'top'], tab: ['F4', 'top'] },
  { a: ['F5', 'bottom'], b: ['F4', 'bottom'], tab: ['F5', 'bottom'] },
];
const TABS = {};
for (const e of FREE_EDGES) {
  const [fid, side] = e.tab;
  (TABS[fid] = TABS[fid] || []).push(side);
}

// Sanity: every non-fold side is covered by exactly one free edge and exactly
// one tab sits on each edge; tabs never overlap in the flat net.
function validateTabs() {
  const sideKey = (fid, side) => `${fid}.${side}`;
  const covered = new Set();
  const tabSides = new Set();
  for (const e of FREE_EDGES) {
    for (const [fid, side] of [e.a, e.b]) {
      if (SIDES[fid][side] !== null) throw new Error(`edge side ${sideKey(fid, side)} is a fold, not free`);
      const k = sideKey(fid, side);
      if (covered.has(k)) throw new Error(`free side ${k} covered twice`);
      covered.add(k);
    }
    const tk = sideKey(e.tab[0], e.tab[1]);
    if (tabSides.has(tk)) throw new Error(`two tabs on ${tk}`);
    const onEdge = (e.tab[0] === e.a[0] && e.tab[1] === e.a[1]) || (e.tab[0] === e.b[0] && e.tab[1] === e.b[1]);
    if (!onEdge) throw new Error(`tab ${tk} does not belong to its edge`);
    tabSides.add(tk);
  }
  for (const f of FACES) {
    for (const [side, nb] of Object.entries(SIDES[f.id])) {
      if (nb === null && !covered.has(sideKey(f.id, side))) throw new Error(`free side ${sideKey(f.id, side)} has no edge`);
    }
  }
  // Flat-net overlap check between tab bounding boxes and faces/tabs.
  const boxes = [];
  for (const f of FACES) {
    const r = rectOf(f);
    boxes.push({ name: f.id, x0: r.x, y0: r.y, x1: r.x + r.w, y1: r.y + r.h });
    for (const side of TABS[f.id] || []) {
      const pts = tabPoints(r, side);
      const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
      const box = { name: `${f.id}.${side}`, x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) };
      boxes.push(box);
    }
  }
  const hit = (a, b) => a.x0 < b.x1 - 0.01 && b.x0 < a.x1 - 0.01 && a.y0 < b.y1 - 0.01 && b.y0 < a.y1 - 0.01;
  for (let i = 0; i < boxes.length; i++) {
    for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i], b = boxes[j];
      // face/face sharing an edge are fine; only test tabs against everything else
      if (!a.name.includes('.') && !b.name.includes('.')) continue;
      if (hit(a, b)) throw new Error(`flat-net overlap: ${a.name} x ${b.name}`);
    }
    if (boxes[i].x0 < 0 || boxes[i].y0 < 0 || boxes[i].x1 > PAGE_W || boxes[i].y1 > PAGE_H) {
      throw new Error(`${boxes[i].name} leaves the A4 page`);
    }
  }
  if (FREE_EDGES.length !== 7) throw new Error('a cube has 7 free edges besides 5 folds');
  return true;
}

// Message on the 6th face (base of the cube).
const MESSAGE = ['Se esta vida', 'fosse um cubo,', 'todas as faces', 'seriam tu.'];
const MSG_SIZE = 11.5;
const MSG_LEAD = 14.5;    // line-to-line distance, in pdf points
const MSG_BASE0 = 19.5;   // baseline of line 1, mm from the face's top
const SIGN_SIZE = 6.5;
const SIGN_BASE = 8;      // baseline of the signature, mm from the face's bottom
const SIGN_TEXT = 'o nosso cubo';
const msgBase = (r, i) => r.y + MSG_BASE0 + (i * MSG_LEAD) / PTPERMM;
const signBase = (r) => r.y + r.h - SIGN_BASE;
// PDFKit puts the top of the text box at `y` and draws the glyph baseline at
// y + ascender * size (Inter's ascender is 0.96875 em). To get the baseline at
// msgBase/signBase we pass the text-box top = baseline - ascender * size.
const asc = (sizePt) => (0.96875 * sizePt) / PTPERMM; // mm
const msgTop = (r, i) => msgBase(r, i) - asc(MSG_SIZE);
const signTop = (r) => signBase(r) - asc(SIGN_SIZE);

const rectOf = (f) => ({ x: NET_X + f.col * FACE, y: NET_Y + f.row * FACE, w: FACE, h: FACE });

const photos = process.argv.slice(2, 7);
if (photos.length !== 5) {
  console.error('usage: node scripts/build-cube.js p_frente p_esquerda p_topo p_direita p_tras [out.pdf]');
  process.exit(1);
}
const outPdf = process.argv[7] || path.join(ARTIFACTS, 'cubo-das-nossas-fotos.pdf');

// Tab polygon (mm): [baseStart, outer1, outer2, baseEnd].
// The base (pts[0]->pts[3]) is a fold along the face edge; the other three
// sides (pts[0]->pts[1]->pts[2]->pts[3]) are cut. Full width at the fold,
// tapered at the free edge so the glued tab tucks inside the neighbouring face.
function tabPoints(r, side) {
  if (side === 'left') {
    return [[r.x, r.y], [r.x - TAB, r.y + SLOPE], [r.x - TAB, r.y + r.h - SLOPE], [r.x, r.y + r.h]];
  }
  if (side === 'right') {
    const tx = r.x + r.w + TAB;
    return [[r.x + r.w, r.y], [tx, r.y + SLOPE], [tx, r.y + r.h - SLOPE], [r.x + r.w, r.y + r.h]];
  }
  if (side === 'top') {
    const ty = r.y - TAB;
    return [[r.x, r.y], [r.x + SLOPE, ty], [r.x + r.w - SLOPE, ty], [r.x + r.w, r.y]];
  }
  const ty = r.y + r.h + TAB;
  return [[r.x, r.y + r.h], [r.x + SLOPE, ty], [r.x + r.w - SLOPE, ty], [r.x + r.w, r.y + r.h]];
}

// Endpoints (mm) of a face side.
function sidePoints(r, side) {
  if (side === 'left') return [[r.x, r.y], [r.x, r.y + r.h]];
  if (side === 'right') return [[r.x + r.w, r.y], [r.x + r.w, r.y + r.h]];
  if (side === 'top') return [[r.x, r.y], [r.x + r.w, r.y]];
  return [[r.x, r.y + r.h], [r.x + r.w, r.y + r.h]];
}

// Heart centered at (cx, cy) mm; half-width ~13.5 mm.
function heartPath(doc, cx, cy) {
  doc.moveTo(pt(cx), pt(cy + 6.4));
  doc.bezierCurveTo(pt(cx - 13.5), pt(cy - 2.2), pt(cx - 8.8), pt(cy - 12.2), pt(cx), pt(cy - 3.6));
  doc.bezierCurveTo(pt(cx + 8.8), pt(cy - 12.2), pt(cx + 13.5), pt(cy - 2.2), pt(cx), pt(cy + 6.4));
  doc.closePath();
}

const FOOTER_Y = NET_Y + NET_H + TAB + 9; // 179 mm
const STEPS = [
  `1. Imprimir a 100% (tamanho real). Cubo montado: ${FACE} × ${FACE} × ${FACE} mm.`,
  '2. Cortar a linha tracejada (contorno e abas). As linhas cinzentas não se cortam: dobram-se.',
  '3. Dobrar nas linhas cinzentas, todas no mesmo sentido (fotos por fora).',
  '4. Dobrar cada aba para dentro e colar por dentro da face vizinha.',
  '7 abas, uma por aresta livre (sem abas duplas). A face da mensagem fecha em baixo.',
];

// ===========================================================================
// PDF
// ===========================================================================
function buildPdf(file) {
  const doc = new PDFDocument({ size: 'A4', margin: 0, autoFirstPage: true });
  doc.pipe(fs.createWriteStream(file));
  doc.registerFont('reg', path.join(FONTS, 'Inter-Regular.ttf'));
  doc.registerFont('semi', path.join(FONTS, 'Inter-SemiBold.ttf'));
  doc.registerFont('bold', path.join(FONTS, 'Inter-Bold.ttf'));
  doc.registerFont('black', path.join(FONTS, 'Inter-Black.ttf'));

  // Faces (photos + message)
  for (const f of FACES) {
    const r = rectOf(f);
    if (f.message) {
      doc.save();
      doc.rect(pt(r.x), pt(r.y), pt(r.w), pt(r.h)).fill('#FCE9E4');
      const cx = r.x + r.w / 2, cy = r.y + 9.5;
      heartPath(doc, cx, cy);
      doc.fill('#E85D75');
      doc.restore();

      // Centered single lines: compute x ourselves and pass the baseline as top
      // with `baseline: 'alphabetic'` (PDFKit then emits Tm at exactly that y).
      doc.save();
      doc.font('black').fontSize(MSG_SIZE).fillColor('#5A2A38');
      MESSAGE.forEach((line, i) => {
        const w = doc.widthOfString(line);
        doc.text(line, pt(r.x + r.w / 2) - w / 2, pt(msgTop(r, i)), { lineBreak: false });
      });
      // Signature, centered, with a small heart before and after.
      doc.font('semi').fontSize(SIGN_SIZE).fillColor('#B07A86');
      {
        const sig = SIGN_TEXT;
        const sw = doc.widthOfString(sig);
        const hw = doc.widthOfString('♥ ');
        const total = sw + hw * 2;
        const sx = pt(r.x + r.w / 2) - total / 2;
        doc.text('♥ ', sx, pt(signTop(r)), { lineBreak: false });
        doc.text(sig, sx + hw, pt(signTop(r)), { lineBreak: false });
        doc.text(' ♥', sx + hw + sw, pt(signTop(r)), { lineBreak: false });
      }
      doc.restore();
    } else {
      doc.save();
      doc.rect(pt(r.x), pt(r.y), pt(r.w), pt(r.h)).clip();
      doc.image(photos[f.photo], pt(r.x), pt(r.y), {
        cover: [pt(r.w), pt(r.h)],
        align: 'center',
        valign: 'center',
      });
      doc.restore();
    }
  }

  // Glue tabs (one per free edge), filled only; their outlines are drawn below.
  for (const f of FACES) {
    const r = rectOf(f);
    for (const side of TABS[f.id] || []) {
      const pts = tabPoints(r, side);
      doc.save();
      doc.moveTo(pt(pts[0][0]), pt(pts[0][1]));
      for (let i = 1; i < pts.length; i++) doc.lineTo(pt(pts[i][0]), pt(pts[i][1]));
      doc.closePath().fill('#F4F2F8');
      doc.restore();
    }
  }

  // Fold lines: solid grey on shared face-face edges (once each) and on tab bases.
  doc.save();
  doc.lineWidth(0.5).strokeColor('#A2A8B5');
  for (const f of FACES) {
    const r = rectOf(f);
    for (const [side, nb] of Object.entries(SIDES[f.id])) {
      if (!nb || f.id > nb) continue; // draw each shared edge once
      const [[x1, y1], [x2, y2]] = sidePoints(r, side);
      doc.moveTo(pt(x1), pt(y1)).lineTo(pt(x2), pt(y2)).stroke();
    }
    for (const side of TABS[f.id] || []) {
      const pts = tabPoints(r, side);
      doc.moveTo(pt(pts[0][0]), pt(pts[0][1])).lineTo(pt(pts[3][0]), pt(pts[3][1])).stroke();
    }
  }
  doc.restore();

  // Cut lines: dashed ONLY on the outer silhouette — free face sides without a
  // tab, plus the three outer sides of every tab. Never on folds.
  doc.save();
  doc.lineWidth(0.5).strokeColor('#8A90A0').dash(2.2, { space: 1.6 });
  for (const f of FACES) {
    const r = rectOf(f);
    for (const [side, nb] of Object.entries(SIDES[f.id])) {
      const hasTab = (TABS[f.id] || []).includes(side);
      if (nb !== null || hasTab) continue;
      const [[x1, y1], [x2, y2]] = sidePoints(r, side);
      doc.moveTo(pt(x1), pt(y1)).lineTo(pt(x2), pt(y2)).stroke();
    }
    for (const side of TABS[f.id] || []) {
      const pts = tabPoints(r, side);
      doc.moveTo(pt(pts[0][0]), pt(pts[0][1]))
        .lineTo(pt(pts[1][0]), pt(pts[1][1]))
        .lineTo(pt(pts[2][0]), pt(pts[2][1]))
        .lineTo(pt(pts[3][0]), pt(pts[3][1]))
        .stroke();
    }
  }
  doc.restore();

  // Header
  doc.save();
  doc.font('bold').fontSize(11).fillColor('#2E2A3B');
  doc.text('Cubo das Nossas Fotos', pt(NET_X), pt(8), { lineBreak: false });
  doc.font('reg').fontSize(6.4).fillColor('#6B7280');
  doc.text('Imprimir a 100% (tamanho real) · cortar na linha tracejada · dobrar nas linhas cinzentas · colar as abas',
    pt(NET_X), pt(14.4), { width: pt(NET_W), lineBreak: false });
  doc.restore();

  // Footer instructions
  doc.save();
  doc.font('bold').fontSize(7.6).fillColor('#2E2A3B');
  doc.text('Como montar', pt(NET_X), pt(FOOTER_Y), { lineBreak: false });
  doc.font('reg').fontSize(6.2).fillColor('#4B5563');
  STEPS.forEach((s, i) => doc.text(s, pt(NET_X), pt(FOOTER_Y + 5 + i * 4.1), { lineBreak: false }));
  doc.restore();

  // Label under the net
  doc.save();
  doc.font('reg').fontSize(5.6).fillColor('#9AA0AE');
  doc.text('Face da mensagem (em baixo)', pt(NET_X), pt(NET_Y + NET_H + TAB + 1.2), {
    width: pt(NET_W), align: 'center', lineBreak: false,
  });
  doc.restore();

  // 50 mm scale bar
  const sx = NET_X, sy = 272;
  doc.save();
  doc.lineWidth(0.5).strokeColor('#2E2A3B');
  doc.moveTo(pt(sx), pt(sy)).lineTo(pt(sx + 50), pt(sy)).stroke();
  doc.moveTo(pt(sx), pt(sy - 1.6)).lineTo(pt(sx), pt(sy + 1.6)).stroke();
  doc.moveTo(pt(sx + 50), pt(sy - 1.6)).lineTo(pt(sx + 50), pt(sy + 1.6)).stroke();
  doc.font('semi').fontSize(5.4).fillColor('#2E2A3B').text('50 mm', pt(sx), pt(sy - 5), {
    width: pt(50), align: 'center', lineBreak: false,
  });
  doc.restore();

  doc.end();
}

// ===========================================================================
// PNG preview (same geometry, 150 dpi; text baselines match the PDF exactly)
// ===========================================================================
const K = 150 / 25.4; // px per mm at 150 dpi
const q = (v) => (v * K).toFixed(2);
const poly = (pts) => pts.map(([x, y]) => `${q(x)},${q(y)}`).join(' ');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const font = (name) => `Inter-${name}`;

// Measure a single-line string in mm using the fonts PDFKit embeds; resvg's
// text-anchor is unreliable with font files, so the preview centres text by
// these widths instead.
let _measureDoc = null;
function measureText(text, sizePt, weight = 'Regular') {
  if (!_measureDoc) {
    _measureDoc = new PDFDocument({ size: 'A4', margin: 0, autoFirstPage: true });
    for (const [n, w] of [['Regular', 'Regular'], ['SemiBold', 'SemiBold'], ['Bold', 'Bold'], ['Black', 'Black']]) {
      _measureDoc.registerFont(n, path.join(FONTS, `Inter-${w}.ttf`));
    }
  }
  _measureDoc.font(weight).fontSize(sizePt);
  return _measureDoc.widthOfString(text) / PTPERMM;
}

function buildPreview() {
  const p = [];
  p.push(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${q(PAGE_W)}" height="${q(PAGE_H)}" viewBox="0 0 ${q(PAGE_W)} ${q(PAGE_H)}">`);
  p.push(`<rect width="${q(PAGE_W)}" height="${q(PAGE_H)}" fill="#FFFFFF"/>`);

  for (const f of FACES) {
    const r = rectOf(f);
    if (f.message) {
      p.push(`<rect x="${q(r.x)}" y="${q(r.y)}" width="${q(r.w)}" height="${q(r.h)}" fill="#FCE9E4"/>`);
      const cx = r.x + r.w / 2, cy = r.y + 9.5;
      p.push(`<path transform="translate(${q(cx)} ${q(cy)}) scale(${K.toFixed(4)})" d="M0 6.4 C-13.5 -2.2 -8.8 -12.2 0 -3.6 C8.8 -12.2 13.5 -2.2 0 6.4 Z" fill="#E85D75"/>`);
      // SVG <text y> is the alphabetic baseline. resvg ignores text-anchor when
      // the font is loaded from a file, so centre each line by measuring with
      // resvg's fontkit-equivalent metrics: use a proportional estimate from
      // the PDFKit measurement (same Inter fonts) passed in below.
      const centre = (text, sizePt, weight, fill, baselineMm) => {
        const wMm = measureText(text, sizePt, weight); // mm
        p.push(`<text x="${q(r.x + r.w / 2 - wMm / 2)}" y="${q(baselineMm)}" font-family="${font(weight)}" font-size="${q(sizePt / PTPERMM)}" fill="${fill}">${esc(text)}</text>`);
      };
      MESSAGE.forEach((line, i) => centre(line, MSG_SIZE, 'Black', '#5A2A38', msgBase(r, i)));
      centre(`♥ ${SIGN_TEXT} ♥`, SIGN_SIZE, 'SemiBold', '#B07A86', signBase(r));
    } else {
      const b64 = fs.readFileSync(photos[f.photo]).toString('base64');
      p.push(`<image x="${q(r.x)}" y="${q(r.y)}" width="${q(r.w)}" height="${q(r.h)}" preserveAspectRatio="xMidYMid slice" xlink:href="data:image/jpeg;base64,${b64}"/>`);
    }
  }
  // Tabs fill
  for (const f of FACES) {
    const r = rectOf(f);
    for (const side of TABS[f.id] || []) {
      p.push(`<polygon points="${poly(tabPoints(r, side))}" fill="#F4F2F8"/>`);
    }
  }
  // Fold lines: solid grey on shared face-face edges (once each) and tab bases
  const line = (x1, y1, x2, y2, stroke, dash = '') =>
    p.push(`<line x1="${q(x1)}" y1="${q(y1)}" x2="${q(x2)}" y2="${q(y2)}" stroke="${stroke}" stroke-width="${q(0.5)}"${dash}/>`);
  for (const f of FACES) {
    const r = rectOf(f);
    for (const [side, nb] of Object.entries(SIDES[f.id])) {
      if (!nb || f.id > nb) continue;
      const [[x1, y1], [x2, y2]] = sidePoints(r, side);
      line(x1, y1, x2, y2, '#A2A8B5');
    }
    for (const side of TABS[f.id] || []) {
      const pts = tabPoints(r, side);
      line(pts[0][0], pts[0][1], pts[3][0], pts[3][1], '#A2A8B5');
    }
  }
  // Cut lines: dashed only on the outer silhouette (free sides + tab outer edges)
  const dash = ` stroke-dasharray="${q(2.2)} ${q(1.6)}"`;
  for (const f of FACES) {
    const r = rectOf(f);
    for (const [side, nb] of Object.entries(SIDES[f.id])) {
      const hasTab = (TABS[f.id] || []).includes(side);
      if (nb !== null || hasTab) continue;
      const [[x1, y1], [x2, y2]] = sidePoints(r, side);
      line(x1, y1, x2, y2, '#8A90A0', dash);
    }
    for (const side of TABS[f.id] || []) {
      const pts = tabPoints(r, side);
      p.push(`<polyline points="${poly(pts)}" fill="none" stroke="#8A90A0" stroke-width="${q(0.5)}"${dash}/>`);
    }
  }
  // PDFKit draws the baseline at top + ascender*size; SVG text sits on the
  // baseline it is given, so pass the baseline we want.
  const svgTextY = (topMm, sizePt) => topMm + asc(sizePt);
  p.push(`<text x="${q(NET_X)}" y="${q(svgTextY(8, 11))}" font-family="${font('Bold')}" font-size="${q(11 / PTPERMM)}" fill="#2E2A3B">Cubo das Nossas Fotos</text>`);
  p.push(`<text x="${q(NET_X)}" y="${q(svgTextY(14.4, 6.4))}" font-family="${font('Regular')}" font-size="${q(6.4 / PTPERMM)}" fill="#6B7280">Imprimir a 100% (tamanho real) · cortar na linha tracejada · dobrar nas linhas cinzentas · colar as abas</text>`);
  const centred = (text, centreXmm, topMm, sizePt, weight, fill) => {
    const wMm = measureText(text, sizePt, weight);
    p.push(`<text x="${q(centreXmm - wMm / 2)}" y="${q(svgTextY(topMm, sizePt))}" font-family="${font(weight)}" font-size="${q(sizePt / PTPERMM)}" fill="${fill}">${esc(text)}</text>`);
  };
  centred('Face da mensagem (em baixo)', NET_X + NET_W / 2, NET_Y + NET_H + TAB + 1.2, 5.6, 'Regular', '#9AA0AE');
  p.push(`<text x="${q(NET_X)}" y="${q(svgTextY(FOOTER_Y, 7.6))}" font-family="${font('Bold')}" font-size="${q(7.6 / PTPERMM)}" fill="#2E2A3B">Como montar</text>`);
  STEPS.forEach((s, i) => p.push(`<text x="${q(NET_X)}" y="${q(svgTextY(FOOTER_Y + 5 + i * 4.1, 6.2))}" font-family="${font('Regular')}" font-size="${q(6.2 / PTPERMM)}" fill="#4B5563">${esc(s)}</text>`));
  centred('50 mm', NET_X + 25, 267, 5.4, 'SemiBold', '#2E2A3B');
  p.push(`<line x1="${q(NET_X)}" y1="${q(272)}" x2="${q(NET_X + 50)}" y2="${q(272)}" stroke="#2E2A3B" stroke-width="${q(0.5)}"/>`);
  p.push(`<line x1="${q(NET_X)}" y1="${q(270.4)}" x2="${q(NET_X)}" y2="${q(273.6)}" stroke="#2E2A3B" stroke-width="${q(0.5)}"/>`);
  p.push(`<line x1="${q(NET_X + 50)}" y1="${q(270.4)}" x2="${q(NET_X + 50)}" y2="${q(273.6)}" stroke="#2E2A3B" stroke-width="${q(0.5)}"/>`);
  p.push('</svg>');

  const svg = p.join('\n');
  fs.writeFileSync(path.join(OUT, 'cubo-preview.svg'), svg);
  const r = new Resvg(svg, {
    font: {
      fontFiles: ['Regular', 'SemiBold', 'Bold', 'Black'].map((w) => path.join(FONTS, `Inter-${w}.ttf`)),
      loadSystemFonts: false,
      defaultFontFamily: 'Inter-Regular',
    },
  });
  fs.writeFileSync(path.join(OUT, 'cubo-preview.png'), r.render().asPng());
}

validateTabs();
buildPdf(outPdf);
buildPreview();
console.log('wrote', outPdf);
