// Shapes, fruits and vehicles. Same 400 x 400 box and the same flat style as
// the animals, so new categories can be added by writing one draw function.
const INK = '#2E2A3B';

const ink = (w = 8, color = INK) =>
  `fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;

// Shared friendly face. `light` draws it in white for dark shapes.
function face(cx, cy, gap = 58, r = 12, light = false) {
  const c = light ? '#FFFFFF' : INK;
  return `
    <circle cx="${cx - gap / 2}" cy="${cy}" r="${r}" fill="${c}"/>
    <circle cx="${cx + gap / 2}" cy="${cy}" r="${r}" fill="${c}"/>
    <circle cx="${cx - gap / 2 + r * 0.3}" cy="${cy - r * 0.32}" r="${r * 0.32}" fill="${light ? '#2E2A3B' : '#FFFFFF'}"/>
    <circle cx="${cx + gap / 2 + r * 0.3}" cy="${cy - r * 0.32}" r="${r * 0.32}" fill="${light ? '#2E2A3B' : '#FFFFFF'}"/>
    <path d="M${cx - 26} ${cy + 40} Q ${cx} ${cy + 62} ${cx + 26} ${cy + 40}" ${ink(8, c)}/>`;
}

const shadow = (rx = 122, cy = 372) =>
  `<ellipse cx="200" cy="${cy}" rx="${rx}" ry="14" fill="#000" opacity="0.07"/>`;

/* ------------------------------------------------------------------ shapes */

function shapeBody(id, fill) {
  switch (id) {
    case 'circle':
      return `<circle cx="200" cy="196" r="140" fill="${fill}"/>`;
    case 'square':
      return `<rect x="62" y="58" width="276" height="276" rx="26" fill="${fill}"/>`;
    case 'triangle':
      return `<path d="M200 52 L350 336 L50 336 Z" fill="${fill}" stroke="${fill}" stroke-width="10" stroke-linejoin="round"/>`;
    case 'rectangle':
      return `<rect x="42" y="112" width="316" height="168" rx="26" fill="${fill}"/>`;
    case 'star':
      return `<path d="M200 44 L242 156 L360 158 L266 228 L300 342 L200 274 L100 342 L134 228 L40 158 L158 156 Z" fill="${fill}" stroke="${fill}" stroke-width="12" stroke-linejoin="round"/>`;
    case 'heart':
      return `<path d="M200 348 C 96 280 40 214 40 152 C 40 92 86 58 134 58 C 168 58 190 78 200 100 C 210 78 232 58 266 58 C 314 58 360 92 360 152 C 360 214 304 280 200 348 Z" fill="${fill}"/>`;
    case 'diamond':
      return `<path d="M200 48 L352 196 L200 344 L48 196 Z" fill="${fill}" stroke="${fill}" stroke-width="10" stroke-linejoin="round"/>`;
    case 'oval':
      return `<ellipse cx="200" cy="196" rx="156" ry="104" fill="${fill}"/>`;
    case 'pentagon': {
      const pts = Array.from({ length: 5 }, (_, i) => {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
        return `${(200 + Math.cos(a) * 158).toFixed(1)},${(200 + Math.sin(a) * 158).toFixed(1)}`;
      }).join(' ');
      return `<polygon points="${pts}" fill="${fill}" stroke="${fill}" stroke-width="10" stroke-linejoin="round"/>`;
    }
    case 'hexagon': {
      const pts = Array.from({ length: 6 }, (_, i) => {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / 6;
        return `${(200 + Math.cos(a) * 152).toFixed(1)},${(200 + Math.sin(a) * 152).toFixed(1)}`;
      }).join(' ');
      return `<polygon points="${pts}" fill="${fill}" stroke="${fill}" stroke-width="10" stroke-linejoin="round"/>`;
    }
    default:
      return `<circle cx="200" cy="196" r="140" fill="${fill}"/>`;
  }
}

const SHAPE_FACE = {
  circle: [200, 178], square: [200, 176], triangle: [200, 268], rectangle: [200, 190],
  star: [200, 178], heart: [200, 148], diamond: [200, 186], oval: [200, 186],
  pentagon: [200, 186], hexagon: [200, 186],
};

// Contrast is derived from the fill, so any new shape colour works.
function isDark(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) < 150;
}

function shape(id, fill) {
  const [fx, fy] = SHAPE_FACE[id] || [200, 180];
  const light = isDark(fill);
  const shine = `
    <path d="M${fx - 118} ${fy - 62} Q ${fx - 88} ${fy - 104} ${fx - 34} ${fy - 108}"
      ${ink(14, '#FFFFFF')} opacity="0.35"/>`;
  return `${shadow(120, 368)}${shapeBody(id, fill)}${shine}${face(fx, fy, 54, 11, light)}`;
}

/* ------------------------------------------------------------------ fruits */

function apple() {
  return `
  ${shadow(112)}
  <path d="M200 348 C 92 306 52 240 60 178 C 68 118 128 96 200 128 C 272 96 332 118 340 178 C 348 240 308 306 200 348 Z" fill="#E8402A"/>
  <path d="M168 122 Q 132 150 130 196" ${ink(14, '#FFFFFF')} opacity="0.35"/>
  <path d="M200 132 Q 198 88 214 62" ${ink(13, '#7A4A2B')}/>
  <path d="M212 86 Q 244 60 276 74 Q 258 106 216 96 Z" fill="#5FB65B"/>
  ${face(200, 214, 60, 12)}`;
}

function banana() {
  return `
  ${shadow(112)}
  <path d="M92 132 Q 96 268 216 306 Q 306 330 344 268 Q 300 296 232 274 Q 138 244 130 130 Q 112 118 92 132 Z" fill="#F7C331" stroke="#D9A21A" stroke-width="5" stroke-linejoin="round"/>
  <path d="M108 148 Q 118 250 216 288" ${ink(12, '#FFF1B8')} opacity="0.85"/>
  <path d="M126 122 Q 108 106 88 112" ${ink(12, '#8B6A1E')}/>
  <path d="M344 268 Q 356 254 350 238" ${ink(11, '#8B6A1E')}/>
  ${face(232, 214, 52, 11)}`;
}

function orange() {
  return `
  ${shadow(112)}
  <circle cx="200" cy="208" r="132" fill="#F5883A"/>
  <circle cx="200" cy="208" r="132" fill="none" stroke="#D96A22" stroke-width="5"/>
  <path d="M120 150 Q 150 110 200 106" ${ink(16, '#FFC08A')} opacity="0.75"/>
  <path d="M200 76 Q 202 56 216 46" ${ink(12, '#7A4A2B')}/>
  <path d="M206 66 Q 240 44 268 60 Q 246 90 208 78 Z" fill="#5FB65B"/>
  ${face(200, 206, 62, 12)}`;
}

function grapes() {
  const berry = (x, y) => `<circle cx="${x}" cy="${y}" r="34" fill="#8E6BC4"/>
    <circle cx="${x - 10}" cy="${y - 12}" r="9" fill="#FFFFFF" opacity="0.35"/>`;
  return `
  ${shadow(104)}
  <path d="M200 96 Q 200 62 216 48" ${ink(12, '#7A4A2B')}/>
  <path d="M208 74 Q 244 50 272 66 Q 250 96 210 86 Z" fill="#5FB65B"/>
  ${berry(200, 138)}${berry(162, 168)}${berry(238, 168)}
  ${berry(126, 208)}${berry(200, 208)}${berry(274, 208)}
  ${berry(160, 248)}${berry(240, 248)}
  ${berry(200, 288)}
  ${face(200, 212, 50, 10)}`;
}

function strawberry() {
  return `
  ${shadow(104)}
  <path d="M200 352 C 118 320 74 250 86 190 C 98 132 150 112 200 132 C 250 112 302 132 314 190 C 326 250 282 320 200 352 Z" fill="#E8557A"/>
  <path d="M200 356 C 168 344 142 320 128 292" ${ink(0, '#E8557A')}/>
  ${Array.from({ length: 9 }, (_, i) => {
    const a = (i / 9) * Math.PI * 2;
    return `<circle cx="${(200 + Math.cos(a) * 66).toFixed(1)}" cy="${(232 + Math.sin(a) * 62).toFixed(1)}" r="4.5" fill="#FFE3A8"/>`;
  }).join('')}
  <path d="M200 132 Q 148 128 130 96 Q 176 78 200 106 Q 224 78 270 96 Q 252 128 200 132 Z" fill="#5FB65B"/>
  ${face(200, 214, 56, 11)}`;
}

function watermelon() {
  const seeds = [[118, 260], [282, 260], [148, 208], [252, 208]]
    .map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="8.5" fill="#2E2A3B"/>`).join('');
  return `
  ${shadow(130, 366)}
  <path d="M44 300 A 156 156 0 0 1 356 300 Z" fill="#5FB65B"/>
  <path d="M62 300 A 138 138 0 0 1 338 300 Z" fill="#F2F7E6"/>
  <path d="M78 300 A 122 122 0 0 1 322 300 Z" fill="#E8405A"/>
  ${seeds}
  ${face(200, 236, 52, 10)}`;
}

function pear() {
  return `
  ${shadow(106)}
  <path d="M200 344 C 120 316 84 258 106 208 C 122 172 156 160 168 130 C 176 108 190 92 200 92 C 210 92 224 108 232 130 C 244 160 278 172 294 208 C 316 258 280 316 200 344 Z" fill="#A8C94A"/>
  <path d="M200 92 Q 200 62 214 48" ${ink(12, '#7A4A2B')}/>
  <path d="M208 74 Q 240 50 268 66 Q 246 96 210 84 Z" fill="#5FB65B"/>
  <path d="M156 168 Q 132 210 140 250" ${ink(14, '#FFFFFF')} opacity="0.35"/>
  ${face(200, 226, 56, 11)}`;
}

function pineapple() {
  return `
  ${shadow(104)}
  ${Array.from({ length: 7 }, (_, i) => {
    const a = -Math.PI / 2 + (i - 3) * 0.34;
    const x = 200 + Math.cos(a) * 74;
    const y = 128 + Math.sin(a) * 74;
    return `<path d="M200 140 Q ${x} ${y - 20} ${x} ${y}" ${ink(14, '#4E9A45')}/>`;
  }).join('')}
  <ellipse cx="200" cy="252" rx="98" ry="112" fill="#E9B23C"/>
  <ellipse cx="200" cy="252" rx="98" ry="112" fill="none" stroke="#C48C22" stroke-width="5"/>
  ${Array.from({ length: 4 }, (_, r) => Array.from({ length: 4 }, (_, c) =>
    `<circle cx="${140 + c * 40 + (r % 2) * 20}" cy="${186 + r * 42}" r="7" fill="#C48C22" opacity="0.55"/>`).join('')).join('')}
  ${face(200, 248, 54, 11)}`;
}

function cherry() {
  return `
  ${shadow(120)}
  <path d="M196 172 Q 214 96 262 62" ${ink(12, '#4E7A2B')}/>
  <path d="M212 186 Q 246 120 296 108" ${ink(12, '#4E7A2B')}/>
  <path d="M258 62 Q 296 40 318 60 Q 292 92 262 78 Z" fill="#5FB65B"/>
  <circle cx="176" cy="268" r="76" fill="#C0392B"/>
  <circle cx="286" cy="286" r="66" fill="#C0392B"/>
  <circle cx="152" cy="240" r="18" fill="#FFFFFF" opacity="0.3"/>
  <circle cx="266" cy="260" r="14" fill="#FFFFFF" opacity="0.3"/>
  ${face(176, 264, 46, 9)}${face(286, 282, 40, 8)}`;
}

function lemon() {
  return `
  ${shadow(122)}
  <ellipse cx="204" cy="204" rx="140" ry="104" fill="#F2D33C" transform="rotate(-12 204 204)"/>
  <ellipse cx="204" cy="204" rx="140" ry="104" fill="none" stroke="#D6B222" stroke-width="5" transform="rotate(-12 204 204)"/>
  <path d="M76 158 Q 56 148 46 158 Q 60 176 78 172" fill="#F2D33C"/>
  <path d="M330 250 Q 350 260 356 248 Q 344 232 326 238" fill="#F2D33C"/>
  <path d="M132 158 Q 168 128 216 126" ${ink(16, '#FFF3A8')} opacity="0.8"/>
  ${face(204, 200, 58, 11)}`;
}

/* ---------------------------------------------------------------- vehicles */

const wheel = (cx, cy, r = 34, hub = '#DDE3EA') => `
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="#2E2A3B"/>
  <circle cx="${cx}" cy="${cy}" r="${r * 0.48}" fill="${hub}"/>`;

const headlights = (x, y, gap = 26) => `
  <circle cx="${x}" cy="${y}" r="9" fill="#FFFFFF"/>
  <circle cx="${x - gap}" cy="${y}" r="9" fill="#FFFFFF"/>
  <path d="M${x - gap - 12} ${y + 26} Q ${x - gap / 2 - 6} ${y + 40} ${x - 6} ${y + 26}" ${ink(6, INK)}/>`;

function car() {
  return `
  ${shadow(130, 366)}
  <path d="M56 296 L56 246 Q56 228 78 224 L124 218 L168 152 Q180 136 202 136 L258 136 Q280 136 292 152 L330 216 L352 222 Q372 228 372 248 L372 296 Z" fill="#E8402A"/>
  <path d="M186 158 L216 158 L216 214 L152 214 Z" fill="#CFE7F7"/>
  <path d="M234 158 L262 158 Q272 158 278 168 L296 212 L234 212 Z" fill="#CFE7F7"/>
  <path d="M56 246 L372 246" ${ink(5, '#B3281A')}/>
  ${wheel(126, 300)}${wheel(302, 300)}
  ${headlights(340, 268)}
  <rect x="348" y="252" width="18" height="12" rx="5" fill="#F7C331"/>`;
}

function bus() {
  return `
  ${shadow(132, 366)}
  <rect x="46" y="126" width="308" height="176" rx="26" fill="#F7C331"/>
  <rect x="66" y="150" width="76" height="60" rx="12" fill="#CFE7F7"/>
  <rect x="158" y="150" width="76" height="60" rx="12" fill="#CFE7F7"/>
  <rect x="250" y="150" width="76" height="60" rx="12" fill="#CFE7F7"/>
  <rect x="46" y="228" width="308" height="16" fill="#D9A21A"/>
  ${wheel(122, 310, 36)}${wheel(288, 310, 36)}
  <rect x="330" y="246" width="24" height="16" rx="7" fill="#FFFFFF"/>
  ${face(200, 272, 46, 9)}`;
}

function plane() {
  return `
  ${shadow(140, 372)}
  <path d="M48 250 Q 40 216 76 210 L268 176 Q 322 168 350 190 Q 374 208 348 228 L96 264 Q 58 268 48 250 Z" fill="#3D8EDB"/>
  <path d="M116 206 L152 132 L188 142 L182 198 Z" fill="#2F74B8"/>
  <path d="M192 200 L300 124 L334 136 L230 206 Z" fill="#2F74B8"/>
  <path d="M78 226 L300 190" ${ink(5, '#2F74B8')} opacity="0.5"/>
  <circle cx="150" cy="220" r="11" fill="#CFE7F7"/>
  <circle cx="196" cy="212" r="11" fill="#CFE7F7"/>
  <circle cx="242" cy="204" r="11" fill="#CFE7F7"/>
  <circle cx="288" cy="196" r="11" fill="#CFE7F7"/>
  <path d="M330 196 Q 348 198 352 210 Q 344 224 326 220 Z" fill="#CFE7F7"/>
  ${face(196, 244, 44, 9)}`;
}

function boat() {
  return `
  ${shadow(134, 366)}
  <path d="M232 78 L232 240 L360 240 Z" fill="#FFFFFF" stroke="#DCE6F0" stroke-width="5"/>
  <path d="M212 96 L212 240 L104 240 Z" fill="#F5F9FD" stroke="#DCE6F0" stroke-width="5"/>
  <path d="M212 60 L212 240" ${ink(10, '#8B6A4A')}/>
  <path d="M56 262 L360 262 L326 340 Q320 352 304 352 L112 352 Q96 352 88 340 Z" fill="#8E6BC4"/>
  <path d="M56 262 L360 262" ${ink(6, '#6B4B9E')}/>
  ${Array.from({ length: 4 }, (_, i) => `<circle cx="${132 + i * 46}" cy="300" r="9" fill="#FFFFFF" opacity="0.55"/>`).join('')}
  ${face(206, 296, 48, 10, false)}`;
}

function bicycle() {
  return `
  ${shadow(140, 372)}
  <circle cx="116" cy="272" r="62" fill="none" stroke="#2E2A3B" stroke-width="10"/>
  <circle cx="292" cy="272" r="62" fill="none" stroke="#2E2A3B" stroke-width="10"/>
  <circle cx="116" cy="272" r="8" fill="#2E2A3B"/>
  <circle cx="292" cy="272" r="8" fill="#2E2A3B"/>
  <path d="M116 272 L176 176 L262 176 L292 272 M176 176 L212 272 L116 272 M212 272 L262 176" ${ink(10, '#46B3C9')}/>
  <path d="M176 176 L160 146 M262 176 L272 150" ${ink(10, '#46B3C9')}/>
  <path d="M146 142 L182 142" ${ink(12, '#2E2A3B')}/>
  <path d="M258 146 L290 146" ${ink(12, '#2E2A3B')}/>
  ${face(214, 210, 44, 9)}`;
}

function train() {
  return `
  ${shadow(140, 370)}
  <rect x="44" y="188" width="170" height="104" rx="18" fill="#5FB65B"/>
  <rect x="64" y="206" width="58" height="44" rx="10" fill="#CFE7F7"/>
  <rect x="138" y="206" width="58" height="44" rx="10" fill="#CFE7F7"/>
  <rect x="232" y="150" width="120" height="142" rx="18" fill="#3FA96B"/>
  <rect x="252" y="174" width="80" height="50" rx="10" fill="#CFE7F7"/>
  <rect x="244" y="132" width="96" height="20" rx="10" fill="#2E2A3B"/>
  <rect x="286" y="96" width="18" height="38" rx="6" fill="#2E2A3B"/>
  <rect x="272" y="88" width="46" height="14" rx="7" fill="#2E2A3B"/>
  <path d="M318 74 Q 344 52 366 66" ${ink(8, '#E6EEF6')} opacity="0.9"/>
  <rect x="44" y="288" width="308" height="12" rx="6" fill="#2E2A3B"/>
  ${wheel(94, 314, 28, '#E6EEF6')}${wheel(172, 314, 28, '#E6EEF6')}${wheel(296, 314, 28, '#E6EEF6')}
  ${face(129, 272, 42, 9)}`;
}

function motorcycle() {
  return `
  ${shadow(130, 372)}
  <circle cx="120" cy="288" r="56" fill="none" stroke="#2E2A3B" stroke-width="12"/>
  <circle cx="288" cy="288" r="56" fill="none" stroke="#2E2A3B" stroke-width="12"/>
  <path d="M120 288 L164 208 L240 208 L288 288" ${ink(12, '#E8557A')}/>
  <path d="M164 208 L214 168 L262 176" ${ink(12, '#E8557A')}/>
  <rect x="196" y="146" width="94" height="42" rx="20" fill="#E8557A"/>
  <path d="M120 288 L96 246 L140 236" ${ink(10, '#2E2A3B')}/>
  <circle cx="200" cy="190" r="12" fill="#F7C331"/>
  ${face(236, 168, 40, 8)}`;
}

function truck() {
  return `
  ${shadow(136, 370)}
  <rect x="42" y="152" width="196" height="140" rx="16" fill="#F5883A"/>
  <path d="M238 200 L306 200 Q322 200 330 214 L352 244 Q360 256 360 268 L360 292 L238 292 Z" fill="#D96A22"/>
  <rect x="252" y="212" width="60" height="42" rx="10" fill="#CFE7F7"/>
  <path d="M42 262 L360 262" ${ink(5, '#C25A18')}/>
  ${wheel(112, 306, 34)}${wheel(300, 306, 34)}
  <rect x="342" y="268" width="18" height="14" rx="6" fill="#FFFFFF"/>
  ${face(120, 220, 44, 9)}`;
}

function helicopter() {
  return `
  ${shadow(120, 372)}
  <path d="M40 118 L360 118" ${ink(12, '#2E2A3B')}/>
  <path d="M200 118 L200 146" ${ink(10, '#2E2A3B')}/>
  <ellipse cx="200" cy="228" rx="104" ry="76" fill="#6B7A8F"/>
  <path d="M296 208 L360 200 Q376 198 376 214 L376 226 Q376 240 358 238 L296 236 Z" fill="#5A6879"/>
  <path d="M132 150 Q 200 118 268 150" ${ink(8, '#8C9AAD')}/>
  <circle cx="176" cy="214" r="30" fill="#CFE7F7"/>
  <circle cx="176" cy="214" r="14" fill="#2E2A3B"/>
  <path d="M96 268 L96 320 M288 268 L288 320 M60 322 L348 322" ${ink(9, '#2E2A3B')}/>
  ${face(236, 224, 40, 8)}`;
}

function tractor() {
  return `
  ${shadow(134, 370)}
  <rect x="148" y="196" width="150" height="86" rx="16" fill="#A8C94A"/>
  <rect x="196" y="126" width="96" height="86" rx="14" fill="#8CB02F"/>
  <rect x="212" y="142" width="64" height="48" rx="8" fill="#CFE7F7"/>
  <rect x="96" y="214" width="60" height="46" rx="10" fill="#8CB02F"/>
  <rect x="108" y="176" width="16" height="44" rx="6" fill="#6B7A8F"/>
  <rect x="102" y="168" width="28" height="12" rx="6" fill="#6B7A8F"/>
  <circle cx="146" cy="298" r="66" fill="#2E2A3B"/>
  <circle cx="146" cy="298" r="28" fill="#DDE3EA"/>
  <circle cx="146" cy="298" r="12" fill="#9AA3B2"/>
  <circle cx="310" cy="322" r="40" fill="#2E2A3B"/>
  <circle cx="310" cy="322" r="16" fill="#DDE3EA"/>
  ${face(222, 232, 44, 9)}`;
}

/* -------------------------------------------------------------- registries */

const SHAPES = { shape };
for (const id of ['circle', 'square', 'triangle', 'rectangle', 'star', 'heart', 'diamond', 'oval', 'pentagon', 'hexagon']) {
  SHAPES[id] = null; // filled by the caller with a colour
}

const FRUITS = { apple, banana, orange, grapes, strawberry, watermelon, pear, pineapple, cherry, lemon };
const VEHICLES = { car, bus, plane, boat, bicycle, train, motorcycle, truck, helicopter, tractor };

module.exports = { SHAPE_DRAWINGS: { shape, SHAPE_FACE }, FRUITS, VEHICLES, face, wheel };
