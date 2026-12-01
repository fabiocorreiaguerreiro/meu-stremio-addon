// Quick preview: renders one sample card per deck at moderate size.
const path = require('path');
const { ILLUSTRATIONS } = require('../data/illustrations');
const { ANIMALS, COLORS, NUMBER_WORDS } = require('../data/content');
const { frontCard, numberCard, renderSvgToPng, SCALE } = require('../lib/render');
const { Resvg } = require('@resvg/resvg-js');
const fs = require('fs');

const out = '/tmp/kilo2/prev';
fs.mkdirSync(out, { recursive: true });

const langRows = (obj, langs) => langs.map((l) => ({
  code: l.code, name: obj[l.code], color: '#F79B3A',
}));
const LANGS = [
  { code: 'en' }, { code: 'pt' }, { code: 'es' }, { code: 'fr' }, { code: 'de' },
];

const dog = ANIMALS.find((a) => a.id === 'dog');
const red = COLORS.find((c) => c.id === 'red');
const n3 = NUMBER_WORDS.find((w) => w.n === 3);

const cards = [
  ['animal', frontCard({
    deck: 'animals',
    art: ILLUSTRATIONS.animals.dog(),
    title: 'Animals',
    langRows: langRows(dog, LANGS),
    badge: '',
  })],
  ['color', frontCard({
    deck: 'colors',
    art: ILLUSTRATIONS.colorBlob(red),
    title: 'Colors',
    langRows: langRows(red, LANGS),
  })],
  ['number', numberCard({
    deck: 'numbers',
    value: 3,
    words: langRows(n3, LANGS),
    dots: ILLUSTRATIONS.countDots(3),
  })],
];

cards.forEach(([name, svg]) => {
  const r = new Resvg(svg, {
    fitTo: { mode: 'width', value: 900 },
    font: { fontFiles: require('../lib/render').FONT_FILES || [], loadSystemFonts: false },
  });
  fs.writeFileSync(path.join(out, name + '.png'), r.render().asPng());
  fs.writeFileSync(path.join(out, name + '.svg'), svg);
});
console.log('done', out);
