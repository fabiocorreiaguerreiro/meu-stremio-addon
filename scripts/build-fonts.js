// Build static, single-weight instances from variable Google fonts.
// fonteditor-core drops fvar/gvar but keeps glyph outlines; we relabel the
// name table so family = "<Family> <Weight>" and the file renders standalone.
const fs = require('fs');
const path = require('path');
const { Font } = require('fonteditor-core');

const IN = path.join(__dirname, '..', 'fonts-src');
const OUT = path.join(__dirname, '..', 'fonts');
fs.mkdirSync(OUT, { recursive: true });

const JOBS = [
  { src: 'Nunito.ttf',                    family: 'Nunito',   weights: [400, 600, 700, 800, 900] },
  { src: 'Fredoka.ttf',                   family: 'Fredoka',  weights: [500, 600, 700] },
  { src: 'Baloo2.ttf',                    family: 'Baloo',    weights: [400, 600, 700, 800] },
  { src: 'NotoSans.ttf',                  family: 'Noto',     weights: [400, 700, 900] },
  { src: 'NotoSansJP.ttf',                family: 'NotoJP',   weights: [400, 700] },
  { src: 'NotoSansDevanagari.ttf',        family: 'NotoDeva', weights: [400, 700] },
  { src: 'NotoNaskhArabic.ttf',           family: 'NotoAr',   weights: [400, 700] },
];

const WEIGHT_NAME = { 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold', 800: 'ExtraBold', 900: 'Black' };

function build({ src, family, weights }) {
  const buf = fs.readFileSync(path.join(IN, src));
  for (const w of weights) {
    const font = Font.create(buf, { type: 'ttf', variationAxes: { wght: w, wdth: 100 } });
    const psName = `${family}-${WEIGHT_NAME[w]}`;
    const names = {
      fontFamily: psName,
      fontSubFamily: 'Regular',
      uniqueSubFamily: psName,
      fullName: psName,
      postScriptName: psName,
      preferredFamily: psName,
      preferredSubFamily: 'Regular',
    };
    const out = font.write({ type: 'ttf', toBuffer: true, hinting: false, names });
    const file = path.join(OUT, `${psName}.ttf`);
    fs.writeFileSync(file, Buffer.from(out));
    console.log(path.basename(file), (out.length || out.byteLength), 'bytes');
  }
}

for (const job of JOBS) build(job);
