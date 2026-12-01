// Game guides in the five languages, rendered as an A4 PDF + cover PNG.
// Text wraps manually because resvg has no text layout engine.
const fs = require('fs');
const path = require('path');
const PDFDocument = require('pdfkit');
const { Resvg } = require('@resvg/resvg-js');
const { FONT_FILES, SYMBOL_FAMILY, escapeXml } = require('../lib/render');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'out');
const W = 2480;
const H = 3508;
const M = 170;

const ACCENTS = { animals: '#E08A22', colors: '#3D8EDB', numbers: '#8E6BC4' };

// --- content ----------------------------------------------------------------
const GUIDES = {
  en: {
    title: 'How to play',
    subtitle: 'Games for 2–6 players, ages 3 to 7. Two minutes to set up, hours of fun.',
    sections: [
      ['1. Name it', 'Show a card. Name the picture in one language, then in all five: Dog, Cão, Perro, Chien, Hund. One point per language.'],
      ['2. Colour hunt', 'Spread the colour cards. Call out a colour. The first child who touches the right card keeps it.'],
      ['3. Counting race', 'Lay the number cards 0–10 in order. Shuffle and let each child place one card back in the right spot.'],
      ['4. Sound game', 'Hold an animal card so only one child sees it. They make the sound and the group guesses the animal.'],
      ['5. Memory pairs', 'Print two copies, place them face down and find the matching pairs. Say the word when you turn a card.'],
      ['6. My first words', 'Pick five cards. Place the deck near the table and repeat the five words at dinner every evening.'],
      ['Care of the cards', 'Cards are designed for lamination. Trim on the dashed line, leave a 2 mm border, then round the corners so they cannot cut small fingers.'],
    ],
  },
  pt: {
    title: 'Como jogar',
    subtitle: 'Jogos para 2 a 6 jogadores, dos 3 aos 7 anos. O português é a língua principal do cartão; as outras quatro são para aprender.',
    sections: [
      ['1. Diz o nome', 'Mostra um cartão. Diz o nome em português e depois nas cinco línguas: Cão, Dog, Perro, Chien, Hund. Um ponto por cada língua.'],
      ['2. Caça às cores', 'Espalha os cartões das cores. Diz uma cor e a primeira criança que tocar no cartão certo fica com ele.'],
      ['3. Corrida dos números', 'Põe os cartões de 0 a 10 por ordem. Baralha e pede a cada criança que devolva um cartão ao lugar certo.'],
      ['4. Jogo dos sons', 'Mostra um animal só a uma criança. Ela faz o som e o grupo adivinha o animal.'],
      ['5. Pares iguais', 'Imprime dois exemplares, vira os cartões para baixo e procura os pares. Diz a palavra sempre que viras um cartão.'],
      ['6. As primeiras palavras', 'Escolhe cinco cartões e repete as cinco palavras ao jantar, todas as noites, durante uma semana.'],
      ['Cuidar dos cartões', 'Os cartões foram feitos para plastificar. Corta na linha tracejada, deixa 2 mm de margem e arredonda os cantos.'],
    ],
  },
  es: {
    title: 'Cómo jugar',
    subtitle: 'Juegos para 2 a 6 jugadores, de 3 a 7 años. Dos minutos para preparar, horas de diversión.',
    sections: [
      ['1. Dilo tú', 'Muestra una tarjeta. Di el nombre en español y luego en los cinco idiomas: Perro, Dog, Cão, Chien, Hund. Un punto por idioma.'],
      ['2. Caza de colores', 'Reparte las tarjetas de colores. Di un color y quien toque primero la tarjeta correcta se la queda.'],
      ['3. Carrera de números', 'Ordena las tarjetas del 0 al 10. Baraja y pide a cada niño que devuelva una tarjeta a su sitio.'],
      ['4. Juego de sonidos', 'Enseña una tarjeta de animal a un solo niño. Hace el sonido y el grupo adivina el animal.'],
      ['5. Parejas', 'Imprime dos copias, ponlas boca abajo y busca las parejas. Di la palabra al girar cada tarjeta.'],
      ['6. Mis primeras palabras', 'Elige cinco tarjetas y repite las palabras cada noche en la cena durante una semana.'],
      ['Cuidado de las tarjetas', 'Las tarjetas están hechas para plastificar. Corta por la línea de puntos, deja 2 mm de margen y redondea las esquinas.'],
    ],
  },
  fr: {
    title: 'Comment jouer',
    subtitle: 'Jeux pour 2 à 6 joueurs, de 3 à 7 ans. Deux minutes de préparation, des heures de plaisir.',
    sections: [
      ['1. Nomme-le', 'Montre une carte. Nomme le dessin en français puis dans les cinq langues : Chien, Dog, Cão, Perro, Hund. Un point par langue.'],
      ['2. Chasse aux couleurs', 'Étale les cartes de couleur. Annonce une couleur. Le premier enfant qui touche la bonne carte la garde.'],
      ['3. Course aux nombres', 'Range les cartes de 0 à 10. Mélange et demande à chaque enfant de replacer une carte au bon endroit.'],
      ['4. Jeu des sons', 'Montre un animal à un seul enfant. Il fait le bruit et le groupe devine l’animal.'],
      ['5. Les paires', 'Imprime deux exemplaires, pose-les face cachée et retrouve les paires. Dis le mot quand tu retournes une carte.'],
      ['6. Mes premiers mots', 'Choisis cinq cartes et répète les cinq mots au dîner chaque soir pendant une semaine.'],
      ['Entretien', 'Les cartes sont prévues pour être plastifiées. Coupe sur les pointillés, garde 2 mm de marge et arrondis les coins.'],
    ],
  },
  de: {
    title: 'So wird gespielt',
    subtitle: 'Spiele für 2 bis 6 Spieler, ab 3 Jahren. Zwei Minuten Aufbau, stundenlanger Spaß.',
    sections: [
      ['1. Sag es', 'Zeige eine Karte. Benenne das Bild auf Deutsch und dann in allen fünf Sprachen: Hund, Dog, Cão, Perro, Chien. Ein Punkt pro Sprache.'],
      ['2. Farbjagd', 'Lege die Farbkarten aus. Rufe eine Farbe. Wer zuerst die richtige Karte berührt, darf sie behalten.'],
      ['3. Zahlenrennen', 'Sortiere die Karten von 0 bis 10. Mische sie und jedes Kind legt eine Karte an die richtige Stelle zurück.'],
      ['4. Tierstimmen', 'Zeige einem Kind ein Tier. Es macht das Geräusch, die Gruppe rät das Tier.'],
      ['5. Paare finden', 'Zwei Kopien drucken, verdeckt auslegen und Paare finden. Sage das Wort, wenn du eine Karte umdrehst.'],
      ['6. Meine ersten Wörter', 'Wähle fünf Karten und wiederhole die fünf Wörter eine Woche lang jeden Abend beim Essen.'],
      ['Pflege der Karten', 'Die Karten sind zum Laminieren gedacht. Schneide auf der Strichlinie, lass 2 mm Rand und runde die Ecken ab.'],
    ],
  },
};

// Portuguese page first: it is the primary language of the deck.
const ORDERED = { pt: GUIDES.pt, ...GUIDES };

// --- text wrapping ----------------------------------------------------------
// Width estimate for resvg text: average glyph advance ~0.52em for Inter.
function wrap(text, fontPx, maxWidth) {
  const perChar = fontPx * 0.515;
  const maxChars = Math.floor(maxWidth / perChar);
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    const next = line ? line + ' ' + w : w;
    if (next.length > maxChars && line) { lines.push(line); line = w; } else { line = next; }
  }
  if (line) lines.push(line);
  return lines;
}

function renderGuide(lang, data) {
  const colW = W - 2 * M;
  let y = 430;
  const parts = [];

  const line = (x1, x2, yy, color) => `<line x1="${x1}" y1="${yy}" x2="${x2}" y2="${yy}" stroke="${color}" stroke-width="3"/>`;

  data.sections.forEach(([title, body], i) => {
    if (i >= 6) {
      // care note uses a tinted panel
      const lines = wrap(body, 36, colW - 110);
      const panelH = 90 + lines.length * 52 + 46;
      parts.push(`<rect x="${M}" y="${y + 20}" width="${colW}" height="${panelH}" rx="32" fill="#FFF2D9"/>`);
      parts.push(`<text x="${M + 50}" y="${y + 20 + 76}" font-family="${SYMBOL_FAMILY}" font-size="46" fill="#B4721A">${escapeXml(title)}</text>`);
      lines.forEach((l, k) => parts.push(`<text x="${M + 50}" y="${y + 20 + 76 + 52 * (k + 1)}" font-family="Inter-Regular" font-size="34" fill="#6B5738">${escapeXml(l)}</text>`));
      y += panelH + 70;
      return;
    }
    const lines = wrap(body, 36, colW);
    parts.push(`<text x="${M}" y="${y}" font-family="${SYMBOL_FAMILY}" font-size="56" fill="#2E2A3B">${escapeXml(title)}</text>`);
    y += 70;
    lines.forEach((l) => {
      parts.push(`<text x="${M}" y="${y}" font-family="Inter-Regular" font-size="36" fill="#5B5568">${escapeXml(l)}</text>`);
      y += 52;
    });
    y += 62;
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <rect width="${W}" height="${H}" fill="#FFFDF7"/>
    <rect x="0" y="0" width="${W}" height="26" fill="#F79B3A"/>
    <text x="${M}" y="132" font-family="${SYMBOL_FAMILY}" font-size="30" fill="#A79FC0">CARTÕES PARA APRENDER</text>
    <text x="${M}" y="252" font-family="${SYMBOL_FAMILY}" font-size="100" fill="#2E2A3B">${escapeXml(data.title)}</text>
    <text x="${M}" y="326" font-family="Inter-Regular" font-size="32" fill="#8A8195">${escapeXml(data.subtitle)}</text>
    ${line(M, W - M, 366, '#EADFF4')}
    ${parts.join('')}
    <text x="${M}" y="${H - 70}" font-family="Inter-Regular" font-size="26" fill="#B9B2C9">Animais · Cores · Números · Formas · Frutas · Veículos · Roupas · Comida · Animais do mar — 5 línguas: Português · English · Español · Français · Deutsch</text>
  </svg>`;
}

// --- write files ------------------------------------------------------------
const svgs = {};
for (const [lang, data] of Object.entries(ORDERED)) {
  const svg = renderGuide(lang, data);
  svgs[lang] = svg;
  fs.writeFileSync(path.join(OUT, 'svg', `guia-${lang}.svg`), svg);
  const r = new Resvg(svg, { font: { fontFiles: FONT_FILES, loadSystemFonts: false, defaultFontFamily: 'Inter-Regular' }, fitTo: { mode: 'width', value: 1240 } });
  fs.writeFileSync(path.join(OUT, `guia-${lang}.png`), r.render().asPng());
}

// Combined PDF: one page per language.
const doc = new PDFDocument({ size: 'A4', margin: 0, autoFirstPage: false });
doc.pipe(fs.createWriteStream(path.join(OUT, 'pdf', 'how-to-play-5-languages.pdf')));
for (const lang of Object.keys(ORDERED)) {
  const png = path.join(OUT, `guia-${lang}.png`);
  doc.addPage({ size: 'A4', margin: 0 });
  doc.image(png, 0, 0, { width: 595.28, height: 841.89 });
}
doc.end();
console.log('guides:', Object.keys(ORDERED).join(', '));
