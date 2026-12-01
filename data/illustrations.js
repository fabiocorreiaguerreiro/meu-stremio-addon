// Vector illustration library. Every function returns SVG markup drawn inside a
// 400 x 400 box (origin top-left). Animals are full "bust" characters with a
// body, paws and species-specific features so they read at a glance.

const { FRUITS, VEHICLES, SHAPE_DRAWINGS } = require('./illustrations-extra');
const { CLOTHES, FOOD, SEA } = require('./illustrations-more');
const shape = SHAPE_DRAWINGS.shape;

const INK = '#2E2A3B';

const ink = (w = 9, color = INK) =>
  `fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;

/* ------------------------------------------------------------------ helpers */
function eyes(cx, cy, gap, r = 12) {
  return `
    <circle cx="${cx - gap / 2}" cy="${cy}" r="${r}" fill="${INK}"/>
    <circle cx="${cx + gap / 2}" cy="${cy}" r="${r}" fill="${INK}"/>
    <circle cx="${cx - gap / 2 + r * 0.3}" cy="${cy - r * 0.34}" r="${r * 0.34}" fill="#FFFFFF"/>
    <circle cx="${cx + gap / 2 + r * 0.3}" cy="${cy - r * 0.34}" r="${r * 0.34}" fill="#FFFFFF"/>`;
}

// Sclera + pupil, for dark faces where a plain dot disappears.
function eyesWhite(cx, cy, gap, r = 13) {
  return `
    <circle cx="${cx - gap / 2}" cy="${cy}" r="${r}" fill="#FFFFFF"/>
    <circle cx="${cx + gap / 2}" cy="${cy}" r="${r}" fill="#FFFFFF"/>
    <circle cx="${cx - gap / 2}" cy="${cy + 1}" r="${r * 0.56}" fill="${INK}"/>
    <circle cx="${cx + gap / 2}" cy="${cy + 1}" r="${r * 0.56}" fill="${INK}"/>
    <circle cx="${cx - gap / 2 + 3}" cy="${cy - 4}" r="${r * 0.2}" fill="#FFFFFF"/>
    <circle cx="${cx + gap / 2 + 3}" cy="${cy - 4}" r="${r * 0.2}" fill="#FFFFFF"/>`;
}

function cheeks(cx, cy, gap, color = '#F58CA8') {
  return `
    <circle cx="${cx - gap}" cy="${cy}" r="14" fill="${color}" opacity="0.5"/>
    <circle cx="${cx + gap}" cy="${cy}" r="14" fill="${color}" opacity="0.5"/>`;
}

const shadow = (rx = 116, ry = 13, cy = 392) =>
  `<ellipse cx="200" cy="${cy}" rx="${rx}" ry="${ry}" fill="#000" opacity="0.07"/>`;

const paw = (cx, cy, w = 33, h = 17, fill = '#E3A566') =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${w}" ry="${h}" fill="${fill}"/>`;

/* ------------------------------------------------------------------ animals */

function dog() {
  return `
  ${shadow()}
  <ellipse cx="200" cy="350" rx="104" ry="72" fill="#E3A566"/>
  <ellipse cx="200" cy="338" rx="54" ry="50" fill="#FBE3C6"/>
  ${paw(142, 394)}${paw(258, 394)}
  <path d="M124 302 Q 200 334 276 302" ${ink(14, '#E8402A')}/>
  <circle cx="200" cy="332" r="13" fill="#F7C331" stroke="#D9A21A" stroke-width="3"/>
  <path d="M126 138 Q 60 182 74 264 Q 90 300 128 282 Q 144 220 140 150 Z" fill="#8B5E3C"/>
  <path d="M274 138 Q 340 182 326 264 Q 310 300 272 282 Q 256 220 260 150 Z" fill="#8B5E3C"/>
  <circle cx="200" cy="194" r="98" fill="#E3A566"/>
  <path d="M200 100 Q 158 158 176 212 Q 200 192 224 212 Q 242 158 200 100 Z" fill="#F0BE82"/>
  <ellipse cx="200" cy="244" rx="56" ry="44" fill="#FBE3C6"/>
  <ellipse cx="200" cy="220" rx="21" ry="16" fill="${INK}"/>
  <path d="M200 236 L 200 256" ${ink(7)}/>
  <path d="M200 256 Q 182 276 168 262" ${ink(7)}/>
  <path d="M200 256 Q 218 276 232 262" ${ink(7)}/>
  <path d="M186 276 Q 200 296 214 276 Z" fill="#F27A9A"/>
  ${eyes(200, 176, 68, 13)}
  ${cheeks(200, 214, 104)}`;
}

function cat() {
  return `
  ${shadow()}
  <path d="M296 372 Q 348 344 340 300 Q 332 268 306 274" ${ink(20, '#F2A65A')}/>
  <ellipse cx="200" cy="350" rx="100" ry="70" fill="#F2A65A"/>
  <ellipse cx="200" cy="340" rx="50" ry="46" fill="#FFF3E2"/>
  ${paw(144, 394, 32, 16, '#F2A65A')}${paw(256, 394, 32, 16, '#F2A65A')}
  <path d="M128 152 L 112 66 L 182 112 Z" fill="#F2A65A"/>
  <path d="M272 152 L 288 66 L 218 112 Z" fill="#F2A65A"/>
  <path d="M138 142 L 128 90 L 172 118 Z" fill="#F7C9B0"/>
  <path d="M262 142 L 272 90 L 228 118 Z" fill="#F7C9B0"/>
  <circle cx="200" cy="196" r="98" fill="#F2A65A"/>
  <path d="M178 104 Q 188 148 200 168 Q 212 148 222 104" fill="#E18B45" opacity="0.45"/>
  ${eyes(200, 186, 66, 14)}
  <path d="M200 228 L 188 218 Q 200 208 212 218 Z" fill="#E86A8A"/>
  <path d="M200 228 L 200 242" ${ink(6)}/>
  <path d="M200 242 Q 184 258 170 246" ${ink(6)}/>
  <path d="M200 242 Q 216 258 230 246" ${ink(6)}/>
  <path d="M116 214 L 46 196 M116 238 L 42 238 M120 260 L 52 282" ${ink(5)}/>
  <path d="M284 214 L 354 196 M284 238 L 358 238 M280 260 L 348 282" ${ink(5)}/>
  ${cheeks(200, 224, 96)}`;
}

function cow() {
  return `
  ${shadow()}
  <ellipse cx="200" cy="352" rx="108" ry="72" fill="#FFFFFF" stroke="#E8DED2" stroke-width="4"/>
  <path d="M128 320 Q 158 292 194 310 Q 172 350 134 344 Z" fill="${INK}" opacity="0.82"/>
  <path d="M250 344 Q 282 320 300 338 Q 284 372 248 366 Z" fill="${INK}" opacity="0.82"/>
  ${paw(146, 394, 32, 16, '#FFFFFF')}${paw(254, 394, 32, 16, '#FFFFFF')}
  <path d="M126 154 Q 92 140 78 162 Q 96 186 128 176" fill="#EDE6DC" stroke="#D9CFC0" stroke-width="4"/>
  <path d="M274 154 Q 308 140 322 162 Q 304 186 272 176" fill="#EDE6DC" stroke="#D9CFC0" stroke-width="4"/>
  <path d="M158 106 Q 150 74 172 62 Q 188 76 182 104" fill="#E9DCC4" stroke="#C9B998" stroke-width="4"/>
  <path d="M242 106 Q 250 74 228 62 Q 212 76 218 104" fill="#E9DCC4" stroke="#C9B998" stroke-width="4"/>
  <ellipse cx="200" cy="198" rx="96" ry="92" fill="#FFFFFF" stroke="#E8DED2" stroke-width="4"/>
  <path d="M136 152 Q 164 124 196 144 Q 176 178 144 172 Z" fill="${INK}" opacity="0.82"/>
  <ellipse cx="200" cy="254" rx="62" ry="46" fill="#F9B7C1" stroke="#E38F9D" stroke-width="4"/>
  <ellipse cx="180" cy="252" rx="9" ry="13" fill="#E38F9D"/>
  <ellipse cx="220" cy="252" rx="9" ry="13" fill="#E38F9D"/>
  ${eyes(200, 186, 74, 14)}
  <path d="M188 288 Q 200 302 212 288" ${ink(6)}/>`;
}

function pig() {
  return `
  ${shadow()}
  <path d="M298 350 Q 336 336 330 306 Q 324 288 306 296" ${ink(16, '#F4A0B0')}/>
  <ellipse cx="200" cy="352" rx="102" ry="70" fill="#F9C3CE"/>
  <ellipse cx="200" cy="342" rx="48" ry="44" fill="#FCD8DF"/>
  ${paw(146, 394, 31, 16, '#F9C3CE')}${paw(254, 394, 31, 16, '#F9C3CE')}
  <path d="M132 148 Q 108 176 118 216 Q 140 224 154 200 Q 158 168 152 146 Z" fill="#F4A0B0"/>
  <path d="M268 148 Q 292 176 282 216 Q 260 224 246 200 Q 242 168 248 146 Z" fill="#F4A0B0"/>
  <circle cx="200" cy="196" r="98" fill="#F9C3CE"/>
  <ellipse cx="200" cy="200" rx="80" ry="72" fill="#FCD8DF" opacity="0.6"/>
  ${eyes(200, 180, 68, 13)}
  <ellipse cx="200" cy="250" rx="56" ry="40" fill="#F4A0B0" stroke="#E4869B" stroke-width="4"/>
  <ellipse cx="181" cy="248" rx="10" ry="15" fill="#D96A83"/>
  <ellipse cx="219" cy="248" rx="10" ry="15" fill="#D96A83"/>
  ${cheeks(200, 216, 106, '#EF8FA4')}
  <path d="M186 292 Q 200 304 214 292" ${ink(6)}/>`;
}

function sheep() {
  const cream = '#FBF7F0';
  const edge = '#E4DCD0';
  const wool = [[200, 336, 60], [148, 342, 44], [252, 342, 44], [126, 296, 38], [274, 296, 38],
    [172, 366, 40], [228, 366, 40]];
  const fleece = [[200, 126, 27], [174, 136, 21], [226, 136, 21]];
  return `
  ${shadow()}
  ${wool.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${cream}" stroke="${edge}" stroke-width="4"/>`).join('')}
  ${paw(164, 388, 28, 14, '#5B4A5E')}${paw(236, 388, 28, 14, '#5B4A5E')}
  <ellipse cx="120" cy="182" rx="38" ry="22" fill="${cream}" stroke="${edge}" stroke-width="4" transform="rotate(-18 120 182)"/>
  <ellipse cx="280" cy="182" rx="38" ry="22" fill="${cream}" stroke="${edge}" stroke-width="4" transform="rotate(18 280 182)"/>
  <ellipse cx="200" cy="200" rx="66" ry="76" fill="#6B5A6E"/>
  ${fleece.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${cream}" stroke="${edge}" stroke-width="4"/>`).join('')}
  ${eyesWhite(200, 192, 50, 12)}
  <ellipse cx="200" cy="240" rx="28" ry="22" fill="#8A7890"/>
  <ellipse cx="192" cy="234" rx="5" ry="7" fill="#4A3B4E"/>
  <ellipse cx="208" cy="234" rx="5" ry="7" fill="#4A3B4E"/>
  <path d="M190 252 Q 200 261 210 252" ${ink(5, '#3B2E3E')}/>`;
}

function horse() {
  return `
  ${shadow()}
  <ellipse cx="200" cy="344" rx="98" ry="54" fill="#B97E4E"/>
  <ellipse cx="200" cy="336" rx="46" ry="34" fill="#D9A374"/>
  ${paw(150, 392, 28, 13, '#8B5E3C')}${paw(250, 392, 28, 13, '#8B5E3C')}
  <path d="M176 248 L 168 300 Q 200 318 232 300 L 224 248 Z" fill="#B97E4E"/>
  <path d="M176 156 Q 158 216 166 300 L 188 292 Q 176 220 186 160 Z" fill="#6B4630"/>
  <path d="M224 156 Q 242 216 234 300 L 212 292 Q 224 220 214 160 Z" fill="#6B4630"/>
  <path d="M162 130 L 150 94 Q 150 84 162 86 Q 174 90 180 110 Z" fill="#6B4630"/>
  <path d="M238 130 L 250 94 Q 250 84 238 86 Q 226 90 220 110 Z" fill="#6B4630"/>
  <circle cx="200" cy="190" r="86" fill="#B97E4E"/>
  <path d="M200 108 Q 176 122 178 156 Q 188 132 200 130 Q 212 132 222 156 Q 224 122 200 108 Z" fill="#6B4630"/>
  <ellipse cx="200" cy="240" rx="46" ry="36" fill="#DFB08A"/>
  <ellipse cx="183" cy="238" rx="7" ry="10" fill="${INK}"/>
  <ellipse cx="217" cy="238" rx="7" ry="10" fill="${INK}"/>
  ${eyes(200, 186, 64, 13)}
  <path d="M184 262 Q 200 276 216 262" ${ink(6)}/>
  ${cheeks(200, 214, 92, '#E8836A')}`;
}

function duck() {
  return `
  ${shadow()}
  <path d="M104 356 Q 62 340 74 310 Q 96 296 118 318 Z" fill="#F7D046"/>
  <ellipse cx="200" cy="322" rx="120" ry="70" fill="#F9D64B"/>
  <path d="M186 300 Q 224 268 264 288 Q 250 330 196 338 Z" fill="#FFE680" opacity="0.9"/>
  <ellipse cx="166" cy="258" rx="34" ry="52" fill="#F9D64B" transform="rotate(18 166 258)"/>
  <circle cx="212" cy="196" r="74" fill="#F9D64B"/>
  <path d="M244 132 Q 256 112 274 124 Q 286 138 272 150 Q 254 156 244 144 Z" fill="#F7C331"/>
  ${eyes(214, 184, 46, 12)}
  <path d="M276 200 Q 322 194 324 214 Q 320 234 274 226 Z" fill="#F2A03D"/>
  <path d="M278 212 Q 304 214 318 214" ${ink(4, '#D4862A')}/>
  ${cheeks(214, 214, 44, '#F58CA8')}
  <ellipse cx="176" cy="386" rx="34" ry="14" fill="#F2A03D"/>
  <ellipse cx="248" cy="386" rx="34" ry="14" fill="#F2A03D"/>`;
}

function rabbit() {
  return `
  ${shadow()}
  <ellipse cx="200" cy="352" rx="98" ry="70" fill="#FFFFFF" stroke="#E7E0D9" stroke-width="4"/>
  <ellipse cx="200" cy="344" rx="46" ry="42" fill="#FBF4EE"/>
  ${paw(148, 394, 31, 16, '#FFFFFF')}${paw(252, 394, 31, 16, '#FFFFFF')}
  <circle cx="292" cy="344" r="34" fill="#FFFFFF" stroke="#E7E0D9" stroke-width="4"/>
  <ellipse cx="158" cy="112" rx="28" ry="80" fill="#FFFFFF" stroke="#E7E0D9" stroke-width="4" transform="rotate(-10 158 112)"/>
  <ellipse cx="242" cy="112" rx="28" ry="80" fill="#FFFFFF" stroke="#E7E0D9" stroke-width="4" transform="rotate(10 242 112)"/>
  <ellipse cx="158" cy="116" rx="14" ry="56" fill="#F8C2CE" transform="rotate(-10 158 116)"/>
  <ellipse cx="242" cy="116" rx="14" ry="56" fill="#F8C2CE" transform="rotate(10 242 116)"/>
  <circle cx="200" cy="204" r="94" fill="#FFFFFF" stroke="#E7E0D9" stroke-width="4"/>
  ${eyes(200, 194, 62, 13)}
  <path d="M200 226 L 190 218 Q 200 208 210 218 Z" fill="#E86A8A"/>
  <path d="M200 226 L 200 240" ${ink(5)}/>
  <path d="M200 240 Q 184 256 172 244" ${ink(5)}/>
  <path d="M200 240 Q 216 256 228 244" ${ink(5)}/>
  <path d="M188 246 L 176 254 M212 246 L 224 254" ${ink(4, '#C9C0BA')}/>
  <path d="M112 218 L 60 204 M112 236 L 56 238" ${ink(4, '#C9C0BA')}/>
  <path d="M288 218 L 340 204 M288 236 L 344 238" ${ink(4, '#C9C0BA')}/>
  ${cheeks(200, 232, 88)}`;
}

function lion() {
  const mane = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    const x = 200 + Math.cos(a) * 100;
    const y = 196 + Math.sin(a) * 96;
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="48" fill="#E8933C"/>`;
  }).join('');
  return `
  ${shadow()}
  <ellipse cx="200" cy="352" rx="100" ry="68" fill="#F0AE52"/>
  <ellipse cx="200" cy="342" rx="48" ry="42" fill="#FCD9A6"/>
  ${paw(150, 394, 30, 15, '#F0AE52')}${paw(250, 394, 30, 15, '#F0AE52')}
  ${mane}
  <circle cx="200" cy="196" r="100" fill="#F0AE52"/>
  <ellipse cx="200" cy="212" rx="78" ry="72" fill="#F9C879"/>
  ${eyes(200, 188, 60, 13)}
  <path d="M200 226 L 214 214 L 218 230 Z" fill="#C96A3C"/>
  <path d="M186 214 L 200 226 L 194 210 Z" fill="#C96A3C"/>
  <path d="M200 230 L 200 242" ${ink(6)}/>
  <path d="M200 242 Q 184 258 170 246" ${ink(6)}/>
  <path d="M200 242 Q 216 258 230 246" ${ink(6)}/>
  <path d="M168 198 L 120 186 M168 218 L 116 220" ${ink(4, '#C98A46')}/>
  <path d="M232 198 L 280 186 M232 218 L 284 220" ${ink(4, '#C98A46')}/>`;
}

function elephant() {
  return `
  ${shadow()}
  <ellipse cx="200" cy="352" rx="110" ry="70" fill="#A9BCCF"/>
  <ellipse cx="200" cy="344" rx="54" ry="44" fill="#C3D2E1"/>
  ${paw(148, 394, 32, 16, '#A9BCCF')}${paw(252, 394, 32, 16, '#A9BCCF')}
  <ellipse cx="98" cy="196" rx="52" ry="68" fill="#A9BCCF" transform="rotate(-12 98 196)"/>
  <ellipse cx="302" cy="196" rx="52" ry="68" fill="#A9BCCF" transform="rotate(12 302 196)"/>
  <ellipse cx="104" cy="198" rx="30" ry="44" fill="#C3D2E1" transform="rotate(-12 104 198)"/>
  <ellipse cx="296" cy="198" rx="30" ry="44" fill="#C3D2E1" transform="rotate(12 296 198)"/>
  <circle cx="200" cy="192" r="94" fill="#A9BCCF"/>
  <ellipse cx="200" cy="212" rx="62" ry="52" fill="#BCCCDD"/>
  <path d="M200 222 Q 178 248 178 292 Q 178 344 200 356 Q 222 344 222 292 Q 222 248 200 222 Z" fill="#A9BCCF" stroke="#8FA6BC" stroke-width="4"/>
  <path d="M184 300 Q 200 312 216 300" ${ink(5, '#8FA6BC')}/>
  <path d="M170 250 Q 152 268 138 262" ${ink(6, '#E9DCC4')}/>
  <path d="M230 250 Q 248 268 262 262" ${ink(6, '#E9DCC4')}/>
  ${eyes(200, 176, 60, 12)}
  ${cheeks(200, 214, 92, '#E38FA3')}`;
}

function monkey() {
  return `
  ${shadow()}
  <ellipse cx="200" cy="352" rx="98" ry="66" fill="#8A5A3B"/>
  <ellipse cx="200" cy="344" rx="44" ry="40" fill="#B07C54"/>
  ${paw(152, 394, 30, 15, '#8A5A3B')}${paw(248, 394, 30, 15, '#8A5A3B')}
  <circle cx="106" cy="200" r="38" fill="#8A5A3B"/>
  <circle cx="294" cy="200" r="38" fill="#8A5A3B"/>
  <circle cx="106" cy="200" r="22" fill="#E8B98E"/>
  <circle cx="294" cy="200" r="22" fill="#E8B98E"/>
  <circle cx="200" cy="196" r="96" fill="#8A5A3B"/>
  <path d="M200 110 Q 252 116 266 176 Q 268 236 232 258 Q 200 268 168 258 Q 132 236 134 176 Q 148 116 200 110 Z" fill="#E8B98E"/>
  ${eyes(200, 182, 62, 13)}
  <ellipse cx="182" cy="226" rx="7" ry="9" fill="${INK}"/>
  <ellipse cx="218" cy="226" rx="7" ry="9" fill="${INK}"/>
  <path d="M178 248 Q 200 268 222 248" ${ink(7)}/>
  <path d="M200 96 Q 212 70 236 82" ${ink(8, '#6E452B')}/>`;
}

function giraffe() {
  return `
  ${shadow(104)}
  <ellipse cx="200" cy="352" rx="98" ry="62" fill="#F2B45C"/>
  ${paw(156, 392, 28, 14, '#F2B45C')}${paw(244, 392, 28, 14, '#F2B45C')}
  <ellipse cx="164" cy="336" rx="16" ry="20" fill="#D9873A"/>
  <ellipse cx="238" cy="330" rx="15" ry="19" fill="#D9873A"/>
  <ellipse cx="200" cy="356" rx="34" ry="24" fill="#D9873A" opacity="0.9"/>
  <path d="M174 178 L 186 322 Q 200 332 214 322 L 226 178 Z" fill="#F2B45C"/>
  <ellipse cx="180" cy="212" rx="14" ry="18" fill="#D9873A"/>
  <ellipse cx="220" cy="252" rx="13" ry="17" fill="#D9873A"/>
  <ellipse cx="182" cy="286" rx="12" ry="15" fill="#D9873A"/>
  <path d="M178 142 L 174 100 M222 142 L 226 100" ${ink(9, '#B4762F')}/>
  <circle cx="174" cy="94" r="13" fill="#B4762F"/>
  <circle cx="226" cy="94" r="13" fill="#B4762F"/>
  <ellipse cx="144" cy="156" rx="26" ry="15" fill="#F2B45C" transform="rotate(-24 144 156)"/>
  <ellipse cx="256" cy="156" rx="26" ry="15" fill="#F2B45C" transform="rotate(24 256 156)"/>
  <ellipse cx="200" cy="148" rx="58" ry="48" fill="#F2B45C"/>
  <ellipse cx="200" cy="176" rx="38" ry="26" fill="#FCD9A6"/>
  <ellipse cx="186" cy="174" rx="6" ry="8" fill="${INK}"/>
  <ellipse cx="214" cy="174" rx="6" ry="8" fill="${INK}"/>
  <path d="M186 190 Q 200 202 214 190" ${ink(6)}/>
  ${eyes(200, 138, 60, 12)}`;
}

function zebra() {
  const bodyStripes = Array.from({ length: 4 }, (_, i) =>
    `<path d="M96 ${300 + i * 24} Q 200 ${318 + i * 24} 304 ${300 + i * 24}" ${ink(12, '#4A4458')}/>`).join('');
  const neckStripes = Array.from({ length: 3 }, (_, i) =>
    `<path d="M170 ${252 + i * 22} Q 200 ${262 + i * 22} 230 ${252 + i * 22}" ${ink(11, '#4A4458')}/>`).join('');
  const headStripes = Array.from({ length: 4 }, (_, i) =>
    `<path d="M140 ${150 + i * 26} Q 200 ${170 + i * 26} 260 ${150 + i * 26}" ${ink(11, '#4A4458')}/>`).join('');
  return `
  ${shadow()}
  <ellipse cx="200" cy="344" rx="98" ry="54" fill="#FFFFFF"/>
  <defs>
    <clipPath id="zbBody"><ellipse cx="200" cy="344" rx="98" ry="54"/></clipPath>
    <clipPath id="zbNeck"><path d="M176 248 L 168 300 Q 200 318 232 300 L 224 248 Z"/></clipPath>
    <clipPath id="zbHead"><circle cx="200" cy="190" r="86"/></clipPath>
  </defs>
  <g clip-path="url(#zbBody)">${bodyStripes}</g>
  <ellipse cx="200" cy="344" rx="98" ry="54" fill="none" stroke="#4A4458" stroke-width="4"/>
  ${paw(150, 392, 28, 13, '#4A4458')}${paw(250, 392, 28, 13, '#4A4458')}
  <path d="M176 248 L 168 300 Q 200 318 232 300 L 224 248 Z" fill="#FFFFFF"/>
  <g clip-path="url(#zbNeck)">${neckStripes}</g>
  <path d="M162 130 L 150 94 Q 150 84 162 86 Q 174 90 180 110 Z" fill="#FFFFFF" stroke="#4A4458" stroke-width="4"/>
  <path d="M238 130 L 250 94 Q 250 84 238 86 Q 226 90 220 110 Z" fill="#FFFFFF" stroke="#4A4458" stroke-width="4"/>
  <circle cx="200" cy="190" r="86" fill="#FFFFFF"/>
  <g clip-path="url(#zbHead)">${headStripes}</g>
  <path d="M176 156 Q 158 216 166 300 L 188 292 Q 176 220 186 160 Z" fill="#4A4458"/>
  <path d="M224 156 Q 242 216 234 300 L 212 292 Q 224 220 214 160 Z" fill="#4A4458"/>
  <circle cx="200" cy="190" r="86" fill="none" stroke="#4A4458" stroke-width="4"/>
  <path d="M200 108 Q 178 122 180 152 Q 190 130 200 128 Q 210 130 220 152 Q 222 122 200 108 Z" fill="#4A4458"/>
  <ellipse cx="200" cy="242" rx="40" ry="32" fill="#EDEAF2"/>
  <ellipse cx="186" cy="238" rx="6" ry="8" fill="#4A4458"/>
  <ellipse cx="214" cy="238" rx="6" ry="8" fill="#4A4458"/>
  ${eyesWhite(200, 190, 62, 13)}
  <path d="M184 262 Q 200 274 216 262" ${ink(5, '#4A4458')}/>`;
}

function bear() {
  return `
  ${shadow()}
  <ellipse cx="200" cy="352" rx="106" ry="70" fill="#9B6B4E"/>
  <ellipse cx="200" cy="342" rx="54" ry="46" fill="#C49A79"/>
  ${paw(148, 394, 32, 16, '#9B6B4E')}${paw(252, 394, 32, 16, '#9B6B4E')}
  <circle cx="116" cy="128" r="42" fill="#9B6B4E"/>
  <circle cx="284" cy="128" r="42" fill="#9B6B4E"/>
  <circle cx="116" cy="130" r="22" fill="#D9A98A"/>
  <circle cx="284" cy="130" r="22" fill="#D9A98A"/>
  <circle cx="200" cy="196" r="98" fill="#9B6B4E"/>
  <ellipse cx="200" cy="244" rx="60" ry="48" fill="#E2BC9E"/>
  <ellipse cx="200" cy="220" rx="22" ry="16" fill="${INK}"/>
  <path d="M200 236 L 200 250" ${ink(7)}/>
  <path d="M200 250 Q 186 266 174 254" ${ink(7)}/>
  <path d="M200 250 Q 214 266 226 254" ${ink(7)}/>
  ${eyes(200, 180, 66, 13)}
  ${cheeks(200, 214, 100, '#E8836A')}`;
}

function penguin() {
  return `
  ${shadow(100)}
  <ellipse cx="200" cy="248" rx="104" ry="132" fill="#3F4A63"/>
  <ellipse cx="200" cy="272" rx="66" ry="96" fill="#FFFFFF"/>
  <ellipse cx="94" cy="248" rx="26" ry="58" fill="#3F4A63" transform="rotate(-16 94 248)"/>
  <ellipse cx="306" cy="248" rx="26" ry="58" fill="#3F4A63" transform="rotate(16 306 248)"/>
  ${eyes(200, 168, 44, 12)}
  <path d="M200 190 L 182 180 Q 200 168 218 180 Z" fill="#F2A03D"/>
  ${cheeks(200, 196, 58, '#F58CA8')}
  <ellipse cx="158" cy="386" rx="32" ry="14" fill="#F2A03D"/>
  <ellipse cx="242" cy="386" rx="32" ry="14" fill="#F2A03D"/>`;
}

function fish() {
  return `
  <ellipse cx="200" cy="386" rx="112" ry="12" fill="#000" opacity="0.07"/>
  <path d="M300 200 L 372 148 L 358 200 L 372 252 Z" fill="#F2903E"/>
  <path d="M200 96 Q 238 56 274 96 Q 242 106 200 112 Q 158 106 126 96 Q 162 56 200 96 Z" fill="#F2903E"/>
  <ellipse cx="196" cy="196" rx="132" ry="100" fill="#F2903E"/>
  <ellipse cx="204" cy="240" rx="94" ry="48" fill="#FCC180" opacity="0.85"/>
  <path d="M148 118 Q 174 158 164 210" ${ink(6, '#D2732A')}/>
  <path d="M206 106 Q 232 158 218 216" ${ink(8, '#D2732A')}/>
  <path d="M262 118 Q 276 156 266 196" ${ink(6, '#D2732A')}/>
  <circle cx="126" cy="170" r="24" fill="#FFFFFF"/>
  <circle cx="120" cy="170" r="12" fill="${INK}"/>
  <circle cx="115" cy="165" r="4" fill="#FFFFFF"/>
  <path d="M88 216 Q 112 230 136 218" ${ink(5, '#D2732A')}/>
  <circle cx="214" cy="298" r="14" fill="#9AD7F2" opacity="0.85"/>
  <circle cx="258" cy="270" r="9" fill="#9AD7F2" opacity="0.85"/>`;
}

function owl() {
  return `
  ${shadow(102)}
  <path d="M132 128 L 126 62 L 180 106 Z" fill="#A8836A"/>
  <path d="M268 128 L 274 62 L 220 106 Z" fill="#A8836A"/>
  <ellipse cx="200" cy="250" rx="110" ry="132" fill="#B8926F"/>
  <ellipse cx="200" cy="282" rx="80" ry="94" fill="#E7CDB2"/>
  <path d="M96 232 Q 58 258 70 312 Q 92 292 110 288" fill="#A8836A"/>
  <path d="M304 232 Q 342 258 330 312 Q 308 292 290 288" fill="#A8836A"/>
  <circle cx="166" cy="176" r="40" fill="#FFFFFF"/>
  <circle cx="234" cy="176" r="40" fill="#FFFFFF"/>
  <circle cx="166" cy="178" r="18" fill="${INK}"/>
  <circle cx="234" cy="178" r="18" fill="${INK}"/>
  <circle cx="172" cy="172" r="6" fill="#FFFFFF"/>
  <circle cx="240" cy="172" r="6" fill="#FFFFFF"/>
  <path d="M200 196 L 186 218 L 200 232 L 214 218 Z" fill="#F2A03D"/>
  <path d="M158 330 l 12 14 l 12 -14 M 218 330 l 12 14 l 12 -14" ${ink(5, '#9C7A5B')}/>`;
}

function frog() {
  return `
  ${shadow(112)}
  <ellipse cx="200" cy="310" rx="126" ry="92" fill="#6CBF5F"/>
  <ellipse cx="200" cy="316" rx="86" ry="60" fill="#A8E29B"/>
  <path d="M74 330 Q 42 344 50 380 Q 76 376 92 356" fill="#6CBF5F"/>
  <path d="M326 330 Q 358 344 350 380 Q 324 376 308 356" fill="#6CBF5F"/>
  <circle cx="146" cy="176" r="50" fill="#6CBF5F"/>
  <circle cx="254" cy="176" r="50" fill="#6CBF5F"/>
  <circle cx="146" cy="176" r="32" fill="#FFFFFF"/>
  <circle cx="254" cy="176" r="32" fill="#FFFFFF"/>
  <circle cx="146" cy="180" r="16" fill="${INK}"/>
  <circle cx="254" cy="180" r="16" fill="${INK}"/>
  <circle cx="152" cy="174" r="5" fill="#FFFFFF"/>
  <circle cx="260" cy="174" r="5" fill="#FFFFFF"/>
  <path d="M124 290 Q 200 344 276 290" ${ink(10, '#3F8A36')}/>
  ${cheeks(200, 276, 106, '#F58CA8')}
  <circle cx="196" cy="242" r="6" fill="#4E9A45"/>
  <circle cx="216" cy="238" r="6" fill="#4E9A45"/>`;
}

function turtle() {
  return `
  ${shadow(116)}
  <path d="M118 300 L 74 286 L 78 308 L 56 302 L 66 326 Z" fill="#8CCB7A"/>
  <ellipse cx="180" cy="300" rx="112" ry="86" fill="#8CCB7A"/>
  <ellipse cx="180" cy="300" rx="84" ry="62" fill="#A8DB92"/>
  <path d="M180 238 L 180 362 M 120 268 L 240 332 M 240 268 L 120 332" ${ink(7, '#5FA04E')}/>
  <ellipse cx="180" cy="300" rx="112" ry="86" fill="none" stroke="#5FA04E" stroke-width="8"/>
  <path d="M300 300 L 336 274 L 332 300 L 350 306 L 328 326 Z" fill="#8CCB7A"/>
  <circle cx="308" cy="252" r="44" fill="#8CCB7A"/>
  <circle cx="316" cy="238" r="11" fill="${INK}"/>
  <circle cx="320" cy="234" r="4" fill="#FFFFFF"/>
  <path d="M290 278 Q 308 290 324 278" ${ink(5, '#4E8A44')}/>
  <ellipse cx="118" cy="386" rx="34" ry="16" fill="#8CCB7A"/>
  <ellipse cx="238" cy="386" rx="34" ry="16" fill="#8CCB7A"/>`;
}

function butterfly() {
  return `
  ${shadow(112)}
  <path d="M188 120 Q 154 62 118 70 M 212 120 Q 246 62 282 70" ${ink(7)}/>
  <circle cx="114" cy="66" r="11" fill="#F2739F"/>
  <circle cx="286" cy="66" r="11" fill="#F2739F"/>
  <ellipse cx="200" cy="238" rx="20" ry="98" fill="#4A4458"/>
  <circle cx="200" cy="132" r="28" fill="#4A4458"/>
  <path d="M182 168 Q 112 88 68 148 Q 44 228 176 248 Z" fill="#8E6BC4"/>
  <path d="M218 168 Q 288 88 332 148 Q 356 228 224 248 Z" fill="#8E6BC4"/>
  <path d="M180 254 Q 116 264 92 322 Q 146 354 186 296 Z" fill="#3D8EDB"/>
  <path d="M220 254 Q 284 264 308 322 Q 254 354 214 296 Z" fill="#3D8EDB"/>
  <circle cx="122" cy="180" r="20" fill="#F7C331"/>
  <circle cx="278" cy="180" r="20" fill="#F7C331"/>
  <circle cx="140" cy="306" r="15" fill="#F2739F"/>
  <circle cx="260" cy="306" r="15" fill="#F2739F"/>`;
}

const ANIMAL_DRAWINGS = {
  dog, cat, cow, pig, sheep, horse, duck, rabbit,
  lion, elephant, monkey, giraffe, zebra, bear, penguin, fish, owl, frog, turtle, butterfly,
};

/* ------------------------------------------------------------------- colors */

const PATTERNS = {
  red: `<pattern id="pat" width="34" height="34" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r="4" fill="#FFFFFF" opacity="0.45"/></pattern>`,
  orange: `<pattern id="pat" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M0 20 H40 M20 0 V40" stroke="#FFFFFF" stroke-width="5" opacity="0.35"/></pattern>`,
  yellow: `<pattern id="pat" width="36" height="36" patternUnits="userSpaceOnUse"><circle cx="18" cy="18" r="7" fill="#FFFFFF" opacity="0.55"/></pattern>`,
  green: `<pattern id="pat" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M0 0 Q 22 22 44 0" stroke="#FFFFFF" stroke-width="6" fill="none" opacity="0.4"/></pattern>`,
  blue: `<pattern id="pat" width="38" height="38" patternUnits="userSpaceOnUse"><path d="M2 30 Q 10 20 18 30 T 34 30" stroke="#FFFFFF" stroke-width="6" fill="none" opacity="0.45"/></pattern>`,
  purple: `<pattern id="pat" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M18 4 L21 14 L31 17 L21 20 L18 30 L15 20 L5 17 L15 14 Z" fill="#FFFFFF" opacity="0.5"/></pattern>`,
  pink: `<pattern id="pat" width="34" height="34" patternUnits="userSpaceOnUse"><path d="M17 26 C 6 18 6 8 12 6 C 15 5 17 9 17 9 C 17 9 19 5 22 6 C 28 8 28 18 17 26 Z" fill="#FFFFFF" opacity="0.5"/></pattern>`,
  brown: `<pattern id="pat" width="40" height="40" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="6" fill="#FFFFFF" opacity="0.3"/><circle cx="30" cy="30" r="6" fill="#FFFFFF" opacity="0.3"/></pattern>`,
  black: `<pattern id="pat" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r="3" fill="#FFFFFF" opacity="0.75"/><circle cx="24" cy="24" r="3" fill="#FFFFFF" opacity="0.75"/></pattern>`,
  white: `<pattern id="pat" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M0 30 L30 0" stroke="#C9C4D6" stroke-width="5" opacity="0.8"/></pattern>`,
};

const BLOB_PATH = 'M200 44 C 300 40 350 116 346 210 C 342 312 284 360 200 360 C 114 360 58 314 54 212 C 50 118 102 48 200 44 Z';

function colorBlob(color) {
  const isWhite = color.id === 'white';
  const dark = ['black', 'brown', 'purple', 'blue', 'red'].includes(color.id);
  const stroke = dark ? '#FFFFFF' : INK;
  return `
  <defs>
    <clipPath id="blobClip"><path d="${BLOB_PATH}"/></clipPath>
    ${PATTERNS[color.id]}
  </defs>
  <path d="${BLOB_PATH}" fill="${color.hex}" ${isWhite ? 'stroke="#D6D1E2" stroke-width="8"' : ''}/>
  <g clip-path="url(#blobClip)"><rect x="40" y="40" width="320" height="330" fill="url(#pat)"/></g>
  <path d="${BLOB_PATH}" fill="none" stroke="${INK}" stroke-width="6" opacity="0.85"/>
  <circle cx="168" cy="200" r="13" fill="${stroke}"/>
  <circle cx="232" cy="200" r="13" fill="${stroke}"/>
  <circle cx="172" cy="195" r="4.5" fill="#FFFFFF" opacity="${dark ? 1 : 0}"/>
  <circle cx="236" cy="195" r="4.5" fill="#FFFFFF" opacity="${dark ? 1 : 0}"/>
  ${cheeks(200, 244, 82, dark ? '#FFFFFF' : '#F58CA8')}
  <path d="M172 258 Q 200 296 228 258" fill="none" stroke="${stroke}" stroke-width="10" stroke-linecap="round"/>
  <path d="M116 118 Q 152 82 200 92" fill="none" stroke="#FFFFFF" stroke-width="15" stroke-linecap="round" opacity="0.5"/>`;
}

/* ------------------------------------------------------------------ numbers */

const COUNT_COLORS = ['#E8402A', '#F5883A', '#F7C331', '#5FB65B', '#3D8EDB', '#8E6BC4', '#F2739F', '#9B6A45', '#3B3A3E', '#F2A03D'];

// Friendly countable dots laid out inside an explicit box, in card units.
function countDots(n, { cx = 500, cy = 476, w = 336, h = 148 } = {}) {
  if (!n) {
    return `<circle cx="${cx}" cy="${cy}" r="44" fill="none" stroke="#B9AEDB" stroke-width="5" stroke-dasharray="12 10" opacity="0.85"/>`;
  }
  const cols = n <= 5 ? n : (n <= 8 ? 4 : 5);
  const rows = Math.ceil(n / cols);
  const cell = Math.min(w / cols, h / rows);
  const r = cell * 0.4;
  const spots = [];
  for (let i = 0; i < n; i++) {
    const row = Math.floor(i / cols);
    const inRow = Math.min(cols, n - row * cols);
    const col = i - row * cols;
    const x = cx + (col - (inRow - 1) / 2) * cell;
    const y = cy + (row - (rows - 1) / 2) * cell;
    const c = COUNT_COLORS[i % COUNT_COLORS.length];
    spots.push(
      `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">
        <circle r="${r.toFixed(1)}" fill="${c}"/>
        <circle r="${r.toFixed(1)}" fill="none" stroke="${INK}" stroke-width="${Math.max(3, r * 0.16).toFixed(1)}" opacity="0.8"/>
        <path d="M${(-r * 0.52).toFixed(1)} ${(-r * 0.44).toFixed(1)} A ${(r * 0.52).toFixed(1)} ${(r * 0.52).toFixed(1)} 0 0 1 ${(-r * 0.1).toFixed(1)} ${(-r * 0.62).toFixed(1)}" fill="none" stroke="#FFFFFF" stroke-width="${Math.max(4, r * 0.26).toFixed(1)}" stroke-linecap="round" opacity="0.6"/>
      </g>`,
    );
  }
  return spots.join('');
}

/* -------------------------------------------------------------- deck extras */

function starBadge(color = '#F7C331') {
  return `<path d="M200 46 L 231 128 L 320 132 L 253 188 L 274 274 L 200 228 L 126 274 L 147 188 L 80 132 L 169 128 Z" fill="${color}" stroke="#FFFFFF" stroke-width="14" stroke-linejoin="round"/>
  <circle cx="172" cy="150" r="9" fill="#2E2A3B"/>
  <circle cx="228" cy="150" r="9" fill="#2E2A3B"/>
  <path d="M180 178 Q 200 196 220 178" fill="none" stroke="#2E2A3B" stroke-width="7" stroke-linecap="round"/>`;
}

const ILLUSTRATIONS = {
  animals: ANIMAL_DRAWINGS,
  shapes: (it) => shape(it.id, it.fill),
  fruits: FRUITS,
  clothes: CLOTHES,
  food: FOOD,
  sea: SEA,
  vehicles: VEHICLES,
  colorBlob,
  countDots,
  starBadge,
};

module.exports = { ILLUSTRATIONS, INK, ink };
