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

// Sides connected (folds). The other sides get a glue tab.
const SIDES = {
  F0: { left: 'F1', right: 'F3', top: 'F2', bottom: 'F5' },
  F1: { left: null, right: 'F0', top: null, bottom: null },
  F2: { left: null, right: null, top: null, bottom: 'F0' },
  F3: { left: 'F0', right: 'F4', top: null, bottom: null },
  F4: { left: 'F3', right: null, top: null, bottom: null },
  F5: { left: null, right: null, top: 'F0', bottom: null },
};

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

// Tab polygon (mm), clockwise.
function tabPoints(r, side) {
  if (side === 'left') {
    return [[r.x, r.y + SLOPE], [r.x - TAB, r.y], [r.x - TAB, r.y + r.h], [r.x, r.y + r.h - SLOPE]];
  }
  if (side === 'right') {
    const tx = r.x + r.w + TAB;
    return [[r.x + r.w, r.y + SLOPE], [tx, r.y], [tx, r.y + r.h], [r.x + r.w, r.y + r.h - SLOPE]];
  }
  if (side === 'top') {
    const ty = r.y - TAB;
    return [[r.x + SLOPE, r.y], [r.x, ty], [r.x + r.w, ty], [r.x + r.w - SLOPE, r.y]];
  }
  const ty = r.y + r.h + TAB;
  return [[r.x + SLOPE, r.y + r.h], [r.x, ty], [r.x + r.w, ty], [r.x + r.w - SLOPE, r.y + r.h]];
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
  '2. Cortar toda a linha tracejada (perímetro, abas e entre faces).',
  '3. Dobrar para dentro (em vale) nas linhas cinzentas.',
  '4. Colar as abas por dentro; a face da mensagem fecha o cubo em baixo.',
  `As 6 faces são todas iguais: quadrados de ${FACE} mm de lado.`,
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

  // Glue tabs
  for (const f of FACES) {
    const r = rectOf(f);
    for (const [side, nb] of Object.entries(SIDES[f.id])) {
      if (nb) continue;
      const pts = tabPoints(r, side);
      doc.save();
      doc.lineWidth(0.5).strokeColor('#8A90A0');
      doc.moveTo(pt(pts[0][0]), pt(pts[0][1]));
      for (let i = 1; i < pts.length; i++) doc.lineTo(pt(pts[i][0]), pt(pts[i][1]));
      doc.closePath().fillAndStroke('#F4F2F8', '#8A90A0');
      doc.restore();
    }
  }

  // Cut lines: dashed around every face (drawn on top of the tabs)
  for (const f of FACES) {
    const r = rectOf(f);
    doc.save();
    doc.lineWidth(0.5).strokeColor('#8A90A0').dash(2.2, { space: 1.6 });
    doc.rect(pt(r.x), pt(r.y), pt(r.w), pt(r.h)).stroke();
    doc.restore();
  }

  // Fold lines: solid light grey across every shared (non-cut) edge
  for (const f of FACES) {
    const r = rectOf(f);
    for (const [side, nb] of Object.entries(SIDES[f.id])) {
      if (!nb || side === 'left' || side === 'top') continue;
      doc.save();
      doc.lineWidth(0.45).strokeColor('#A2A8B5');
      const i = 1.2; // inset so the fold line stays visible beside the dashed cut
      if (side === 'right') {
        doc.moveTo(pt(r.x + r.w - i), pt(r.y + i)).lineTo(pt(r.x + r.w - i), pt(r.y + r.h - i)).stroke();
      } else {
        doc.moveTo(pt(r.x + i), pt(r.y + r.h - i)).lineTo(pt(r.x + r.w - i), pt(r.y + r.h - i)).stroke();
      }
      doc.restore();
    }
  }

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
  for (const f of FACES) {
    const r = rectOf(f);
    for (const [side, nb] of Object.entries(SIDES[f.id])) {
      if (nb) continue;
      p.push(`<polygon points="${poly(tabPoints(r, side))}" fill="#F4F2F8" stroke="#8A90A0" stroke-width="${q(0.5)}"/>`);
    }
  }
  for (const f of FACES) {
    const r = rectOf(f);
    p.push(`<rect x="${q(r.x)}" y="${q(r.y)}" width="${q(r.w)}" height="${q(r.h)}" fill="none" stroke="#8A90A0" stroke-width="${q(0.5)}" stroke-dasharray="${q(2.2)} ${q(1.6)}"/>`);
  }
  for (const f of FACES) {
    const r = rectOf(f);
    for (const [side, nb] of Object.entries(SIDES[f.id])) {
      if (!nb || side === 'left' || side === 'top') continue;
      const inset = 1.2;
      if (side === 'right') {
        p.push(`<line x1="${q(r.x + r.w - inset)}" y1="${q(r.y + inset)}" x2="${q(r.x + r.w - inset)}" y2="${q(r.y + r.h - inset)}" stroke="#A2A8B5" stroke-width="${q(0.45)}"/>`);
      } else {
        p.push(`<line x1="${q(r.x + inset)}" y1="${q(r.y + r.h - inset)}" x2="${q(r.x + r.w - inset)}" y2="${q(r.y + r.h - inset)}" stroke="#A2A8B5" stroke-width="${q(0.45)}"/>`);
      }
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

buildPdf(outPdf);
buildPreview();
console.log('wrote', outPdf);
