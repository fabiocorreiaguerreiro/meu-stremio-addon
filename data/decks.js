// Deck registry. A new category is just one more entry here plus a draw
// function in data/illustrations*.js — layout, sheets, previews and the print
// PDF are generated automatically from this list.
const { ANIMALS, COLORS, NUMBER_WORDS } = require('./content');

const PALETTES = {
  animals:  { bg1: '#FFF6E0', bg2: '#FFE3B8', accent: '#F79B3A', accentDark: '#B96A11' },
  colors:   { bg1: '#EDF7FF', bg2: '#D2EAFF', accent: '#3D8EDB', accentDark: '#1F5E9E' },
  numbers:  { bg1: '#F5EDFC', bg2: '#E4D6F8', accent: '#8E6BC4', accentDark: '#5C3E90' },
  shapes:   { bg1: '#ECF9F1', bg2: '#D2EFDF', accent: '#3FA96B', accentDark: '#1F7346' },
  fruits:   { bg1: '#FFF0F4', bg2: '#FFD9E3', accent: '#E8557A', accentDark: '#A62B4C' },
  vehicles: { bg1: '#EEF1FF', bg2: '#D9E0FF', accent: '#5B6BD6', accentDark: '#2F3C99' },
};

const item = (id, pt, en, es, fr, de, extra = {}) => ({ id, pt, en, es, fr, de, ...extra });

const SHAPES = [
  item('circle', 'Círculo', 'Circle', 'Círculo', 'Cercle', 'Kreis', { fill: '#E8402A' }),
  item('square', 'Quadrado', 'Square', 'Cuadrado', 'Carré', 'Quadrat', { fill: '#3D8EDB' }),
  item('triangle', 'Triângulo', 'Triangle', 'Triángulo', 'Triangle', 'Dreieck', { fill: '#F7C331' }),
  item('rectangle', 'Retângulo', 'Rectangle', 'Rectángulo', 'Rectangle', 'Rechteck', { fill: '#5FB65B' }),
  item('star', 'Estrela', 'Star', 'Estrella', 'Étoile', 'Stern', { fill: '#F5883A' }),
  item('heart', 'Coração', 'Heart', 'Corazón', 'Cœur', 'Herz', { fill: '#E8557A' }),
  item('diamond', 'Losango', 'Diamond', 'Rombo', 'Losange', 'Raute', { fill: '#8E6BC4' }),
  item('oval', 'Oval', 'Oval', 'Óvalo', 'Ovale', 'Oval', { fill: '#46B3C9' }),
  item('pentagon', 'Pentágono', 'Pentagon', 'Pentágono', 'Pentagone', 'Fünfeck', { fill: '#9B6A45' }),
  item('hexagon', 'Hexágono', 'Hexagon', 'Hexágono', 'Hexagone', 'Sechseck', { fill: '#6B7A8F' }),
];

const FRUITS = [
  item('apple', 'Maçã', 'Apple', 'Manzana', 'Pomme', 'Apfel'),
  item('banana', 'Banana', 'Banana', 'Plátano', 'Banane', 'Banane'),
  item('orange', 'Laranja', 'Orange', 'Naranja', 'Orange', 'Orange'),
  item('grapes', 'Uvas', 'Grapes', 'Uvas', 'Raisin', 'Weintrauben'),
  item('strawberry', 'Morango', 'Strawberry', 'Fresa', 'Fraise', 'Erdbeere'),
  item('watermelon', 'Melancia', 'Watermelon', 'Sandía', 'Pastèque', 'Wassermelone'),
  item('pear', 'Pera', 'Pear', 'Pera', 'Poire', 'Birne'),
  item('pineapple', 'Ananás', 'Pineapple', 'Piña', 'Ananas', 'Ananas'),
  item('cherry', 'Cereja', 'Cherry', 'Cereza', 'Cerise', 'Kirsche'),
  item('lemon', 'Limão', 'Lemon', 'Limón', 'Citron', 'Zitrone'),
];

const VEHICLES = [
  item('car', 'Carro', 'Car', 'Coche', 'Voiture', 'Auto'),
  item('bus', 'Autocarro', 'Bus', 'Autobús', 'Bus', 'Bus'),
  item('plane', 'Avião', 'Plane', 'Avión', 'Avion', 'Flugzeug'),
  item('boat', 'Barco', 'Boat', 'Barco', 'Bateau', 'Boot'),
  item('bicycle', 'Bicicleta', 'Bicycle', 'Bicicleta', 'Vélo', 'Fahrrad'),
  item('train', 'Comboio', 'Train', 'Tren', 'Train', 'Zug'),
  item('motorcycle', 'Mota', 'Motorcycle', 'Moto', 'Moto', 'Motorrad'),
  item('truck', 'Camião', 'Truck', 'Camión', 'Camion', 'Lastwagen'),
  item('helicopter', 'Helicóptero', 'Helicopter', 'Helicóptero', 'Hélicoptère', 'Hubschrauber'),
  item('tractor', 'Trator', 'Tractor', 'Tractor', 'Tracteur', 'Traktor'),
];

const DECKS = [
  {
    id: 'animals', label: 'Animais', kind: 'animals', art: 'animals',
    palette: PALETTES.animals, items: ANIMALS,
    back: { type: 'animal', id: 'butterfly', scale: 0.9 },
  },
  {
    id: 'colors', label: 'Cores', kind: 'colors',
    palette: PALETTES.colors, items: COLORS,
    back: { type: 'color', id: 'blue', scale: 1.22 },
  },
  {
    id: 'numbers', label: 'Números', kind: 'numbers',
    palette: PALETTES.numbers, items: NUMBER_WORDS,
    back: { type: 'star', scale: 1.02 },
  },
  {
    id: 'shapes', label: 'Formas', kind: 'items', art: 'shapes',
    palette: PALETTES.shapes, items: SHAPES,
    back: { type: 'shape', id: 'star', fill: '#F5883A', scale: 1.0 },
  },
  {
    id: 'fruits', label: 'Frutas', kind: 'items', art: 'fruits',
    palette: PALETTES.fruits, items: FRUITS,
    back: { type: 'fruit', id: 'apple', scale: 0.92 },
  },
  {
    id: 'vehicles', label: 'Veículos', kind: 'items', art: 'vehicles',
    palette: PALETTES.vehicles, items: VEHICLES,
    back: { type: 'vehicle', id: 'car', scale: 0.9 },
  },
];

module.exports = { DECKS, PALETTES };
