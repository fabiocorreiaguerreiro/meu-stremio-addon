// Multilingual content for the children's learning cards.
// The five "main languages" of the world: English, Portuguese, Spanish, French, German
// (Portuguese listed once — it is the user's language).

const LANGUAGES = [
  { code: 'en', flag: '🇬🇧', name: { en: 'English', pt: 'Inglês', es: 'Inglés', fr: 'Anglais', de: 'Englisch' } },
  { code: 'pt', flag: '🇵🇹', name: { en: 'Portuguese', pt: 'Português', es: 'Portugués', fr: 'Portugais', de: 'Portugiesisch' } },
  { code: 'es', flag: '🇪🇸', name: { en: 'Spanish', pt: 'Espanhol', es: 'Español', fr: 'Espagnol', de: 'Spanisch' } },
  { code: 'fr', flag: '🇫🇷', name: { en: 'French', pt: 'Francês', es: 'Francés', fr: 'Français', de: 'Französisch' } },
  { code: 'de', flag: '🇩🇪', name: { en: 'German', pt: 'Alemão', es: 'Alemán', fr: 'Allemand', de: 'Deutsch' } },
];

// Each entry: id (used by the illustration library), hex fill, pattern, and the five names.
const COLORS = [
  {
    id: 'red', hex: '#E8402A',
    en: 'Red', pt: 'Vermelho', es: 'Rojo', fr: 'Rouge', de: 'Rot',
  },
  {
    id: 'orange', hex: '#F5883A',
    en: 'Orange', pt: 'Laranja', es: 'Naranja', fr: 'Orange', de: 'Orange',
  },
  {
    id: 'yellow', hex: '#F7C331',
    en: 'Yellow', pt: 'Amarelo', es: 'Amarillo', fr: 'Jaune', de: 'Gelb',
  },
  {
    id: 'green', hex: '#5FB65B',
    en: 'Green', pt: 'Verde', es: 'Verde', fr: 'Vert', de: 'Grün',
  },
  {
    id: 'blue', hex: '#3D8EDB',
    en: 'Blue', pt: 'Azul', es: 'Azul', fr: 'Bleu', de: 'Blau',
  },
  {
    id: 'purple', hex: '#8E6BC4',
    en: 'Purple', pt: 'Roxo', es: 'Morado', fr: 'Violet', de: 'Lila',
  },
  {
    id: 'pink', hex: '#F2739F',
    en: 'Pink', pt: 'Rosa', es: 'Rosa', fr: 'Rose', de: 'Rosa',
  },
  {
    id: 'brown', hex: '#96precisa', // fixed below
    en: 'Brown', pt: 'Castanho', es: 'Marrón', fr: 'Marron', de: 'Braun',
  },
  {
    id: 'black', hex: '#3B3A3E',
    en: 'Black', pt: 'Preto', es: 'Negro', fr: 'Noir', de: 'Schwarz',
  },
  {
    id: 'white', hex: '#FFFFFF',
    en: 'White', pt: 'Branco', es: 'Blanco', fr: 'Blanc', de: 'Weiß',
  },
];
COLORS.find((c) => c.id === 'brown').hex = '#9B6A45';

// Animals: children's favourite set, with simple onomatopoeia games.
const ANIMALS = [
  { id: 'dog', en: 'Dog', pt: 'Cão', es: 'Perro', fr: 'Chien', de: 'Hund', sound: { en: 'Woof woof', pt: 'Au au', es: 'Guau guau', fr: 'Ouaf ouaf', de: 'Wau wau' }, group: 'farm' },
  { id: 'cat', en: 'Cat', pt: 'Gato', es: 'Gato', fr: 'Chat', de: 'Katze', sound: { en: 'Meow', pt: 'Miau', es: 'Miau', fr: 'Miaou', de: 'Miau' }, group: 'farm' },
  { id: 'cow', en: 'Cow', pt: 'Vaca', es: 'Vaca', fr: 'Vache', de: 'Kuh', sound: { en: 'Moo', pt: 'Muu', es: 'Muu', fr: 'Meuh', de: 'Muh' }, group: 'farm' },
  { id: 'pig', en: 'Pig', pt: 'Porco', es: 'Cerdo', fr: 'Cochon', de: 'Schwein', sound: { en: 'Oink', pt: 'Óinc', es: 'Oink', fr: 'Groin', de: 'Oink' }, group: 'farm' },
  { id: 'sheep', en: 'Sheep', pt: 'Ovelha', es: 'Oveja', fr: 'Mouton', de: 'Schaf', sound: { en: 'Baa', pt: 'Méé', es: 'Beee', fr: 'Bêê', de: 'Mäh' }, group: 'farm' },
  { id: 'horse', en: 'Horse', pt: 'Cavalo', es: 'Caballo', fr: 'Cheval', de: 'Pferd', sound: { en: 'Neigh', pt: 'Hiin', es: 'Iiiih', fr: 'Hiiii', de: 'Wieher' }, group: 'farm' },
  { id: 'duck', en: 'Duck', pt: 'Pato', es: 'Pato', fr: 'Canard', de: 'Ente', sound: { en: 'Quack', pt: 'Quá quá', es: 'Cuac cuac', fr: 'Coin coin', de: 'Quak' }, group: 'farm' },
  { id: 'rabbit', en: 'Rabbit', pt: 'Coelho', es: 'Conejo', fr: 'Lapin', de: 'Kaninchen', sound: { en: 'Squeak', pt: 'Guincho', es: 'Chillido', fr: 'Couic', de: 'Quiek' }, group: 'farm' },
  { id: 'lion', en: 'Lion', pt: 'Leão', es: 'León', fr: 'Lion', de: 'Löwe', sound: { en: 'Roar', pt: 'Grrr', es: 'Grrr', fr: 'Roooar', de: 'Brüll' }, group: 'wild' },
  { id: 'elephant', en: 'Elephant', pt: 'Elefante', es: 'Elefante', fr: 'Éléphant', de: 'Elefant', sound: { en: 'Trumpet', pt: 'Prruu', es: 'Prrrr', fr: 'Brrrr', de: 'Töröö' }, group: 'wild' },
  { id: 'monkey', en: 'Monkey', pt: 'Macaco', es: 'Mono', fr: 'Singe', de: 'Affe', sound: { en: 'Ooh ooh', pt: 'Uuh uuh', es: 'Uuh uuh', fr: 'Hou hou', de: 'Uh uh' }, group: 'wild' },
  { id: 'giraffe', en: 'Giraffe', pt: 'Girafa', es: 'Jirafa', fr: 'Girafe', de: 'Giraffe', sound: { en: 'Hum', pt: 'Hum', es: 'Hum', fr: 'Hum', de: 'Summ' }, group: 'wild' },
  { id: 'zebra', en: 'Zebra', pt: 'Zebra', es: 'Cebra', fr: 'Zèbre', de: 'Zebra', sound: { en: 'Bark', pt: 'Relincho', es: 'Relincho', fr: 'Hennissement', de: 'Wiehern' }, group: 'wild' },
  { id: 'bear', en: 'Bear', pt: 'Urso', es: 'Oso', fr: 'Ours', de: 'Bär', sound: { en: 'Growl', pt: 'Grrr', es: 'Grrr', fr: 'Groarr', de: 'Brumm' }, group: 'wild' },
  { id: 'penguin', en: 'Penguin', pt: 'Pinguim', es: 'Pingüino', fr: 'Pingouin', de: 'Pinguin', sound: { en: 'Squawk', pt: 'Piu', es: 'Pío', fr: 'Piou', de: 'Quiek' }, group: 'wild' },
  { id: 'fish', en: 'Fish', pt: 'Peixe', es: 'Pez', fr: 'Poisson', de: 'Fisch', sound: { en: 'Blub blub', pt: 'Glub glub', es: 'Glu glu', fr: 'Bloup', de: 'Blubber' }, group: 'wild' },
  { id: 'owl', en: 'Owl', pt: 'Coruja', es: 'Búho', fr: 'Hibou', de: 'Eule', sound: { en: 'Hoot', pt: 'Uh uh', es: 'Uuh uu', fr: 'Hou hou', de: 'Huhu' }, group: 'wild' },
  { id: 'frog', en: 'Frog', pt: 'Sapo', es: 'Rana', fr: 'Grenouille', de: 'Frosch', sound: { en: 'Ribbit', pt: 'Croac', es: 'Crash', fr: 'Coâ', de: 'Quak' }, group: 'wild' },
  { id: 'turtle', en: 'Turtle', pt: 'Tartaruga', es: 'Tortuga', fr: 'Tortue', de: 'Schildkröte', sound: { en: 'Hiss', pt: 'Ssss', es: 'Ssss', fr: 'Ssss', de: 'Zisch' }, group: 'wild' },
  { id: 'butterfly', en: 'Butterfly', pt: 'Borboleta', es: 'Mariposa', fr: 'Papillon', de: 'Schmetterling', sound: { en: 'Flutter', pt: 'Flap flap', es: 'Flap flap', fr: 'Vroum', de: 'Flatter' }, group: 'wild' },
];

const NUMBER_WORDS = [
  { n: 0, en: 'Zero', pt: 'Zero', es: 'Cero', fr: 'Zéro', de: 'Null' },
  { n: 1, en: 'One', pt: 'Um', es: 'Uno', fr: 'Un', de: 'Eins' },
  { n: 2, en: 'Two', pt: 'Dois', es: 'Dos', fr: 'Deux', de: 'Zwei' },
  { n: 3, en: 'Three', pt: 'Três', es: 'Tres', fr: 'Trois', de: 'Drei' },
  { n: 4, en: 'Four', pt: 'Quatro', es: 'Cuatro', fr: 'Quatre', de: 'Vier' },
  { n: 5, en: 'Five', pt: 'Cinco', es: 'Cinco', fr: 'Cinq', de: 'Fünf' },
  { n: 6, en: 'Six', pt: 'Seis', es: 'Seis', fr: 'Six', de: 'Sechs' },
  { n: 7, en: 'Seven', pt: 'Sete', es: 'Siete', fr: 'Sept', de: 'Sieben' },
  { n: 8, en: 'Eight', pt: 'Oito', es: 'Ocho', fr: 'Huit', de: 'Acht' },
  { n: 9, en: 'Nine', pt: 'Nove', es: 'Nueve', fr: 'Neuf', de: 'Neun' },
  { n: 10, en: 'Ten', pt: 'Dez', es: 'Diez', fr: 'Dix', de: 'Zehn' },
];

// Localised UI strings used on card backs and covers.
const STRINGS = {
  en: { deck: 'Learning Cards', animals: 'Animals', colors: 'Colors', numbers: 'Numbers', say: 'Say it out loud', sound: 'The animal says', count: 'Count with me', name: 'My name', back: 'Card back', instructions: 'How to play', play: 'Find the fun games inside' },
  pt: { deck: 'Cartões de Aprender', animals: 'Animais', colors: 'Cores', numbers: 'Números', say: 'Diz em voz alta', sound: 'O animal faz', count: 'Conta comigo', name: 'O meu nome', back: 'Verso do cartão', instructions: 'Como jogar', play: 'Os jogos estão dentro' },
  es: { deck: 'Tarjetas de Aprender', animals: 'Animales', colors: 'Colores', numbers: 'Números', say: 'Dilo en voz alta', sound: 'El animal hace', count: 'Cuenta conmigo', name: 'Mi nombre', back: 'Dorso de la tarjeta', instructions: 'Cómo jugar', play: 'Los juegos están dentro' },
  fr: { deck: 'Cartes d’Apprentissage', animals: 'Animaux', colors: 'Couleurs', numbers: 'Nombres', say: 'Dis-le à voix haute', sound: 'L’animal fait', count: 'Compte avec moi', name: 'Mon nom', back: 'Dos de la carte', instructions: 'Comment jouer', play: 'Les jeux sont à l’intérieur' },
  de: { deck: 'Lernkarten', animals: 'Tiere', colors: 'Farben', numbers: 'Zahlen', say: 'Sag es laut', sound: 'Das Tier macht', count: 'Zähl mit mir', name: 'Mein Name', back: 'Kartenrückseite', instructions: 'So wird gespielt', play: 'Die Spiele sind drinnen' },
};

module.exports = { LANGUAGES, COLORS, ANIMALS, NUMBER_WORDS, STRINGS };
