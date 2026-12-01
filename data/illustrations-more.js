// Clothes, food and sea animals. Same 400 x 400 box and flat style as the rest.
// Each export is a map id -> () => svg, so a new item is one function.
const { face } = require('./illustrations-extra');

const INK = '#2E2A3B';
const ink = (w = 8, color = INK) =>
  `fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;

const shadow = (rx = 118, cy = 368) =>
  `<ellipse cx="200" cy="${cy}" rx="${rx}" ry="14" fill="#000" opacity="0.07"/>`;

/* ----------------------------------------------------------------- clothes */

function tshirt() {
  return `
  ${shadow(120, 372)}
  <path d="M176 88 L134 102 L82 168 L124 206 L132 188 L132 318 Q200 334 268 318 L268 188 L276 206 L318 168 L266 102 L224 88 Q200 116 176 88 Z"
    fill="#E8557A" stroke="#C93F62" stroke-width="5" stroke-linejoin="round"/>
  <path d="M176 88 Q200 116 224 88" ${ink(7, '#C93F62')}/>
  ${face(200, 220, 50, 10)}`;
}

function pants() {
  return `
  ${shadow(114, 372)}
  <path d="M124 84 L276 84 L290 330 L214 330 L200 208 L186 330 L110 330 Z" fill="#3D6FB4" stroke="#2C5691" stroke-width="5" stroke-linejoin="round"/>
  <rect x="118" y="72" width="164" height="26" rx="10" fill="#2C5691"/>
  <path d="M200 208 L200 330" ${ink(4, '#2C5691')}/>
  ${face(200, 160, 46, 10)}`;
}

function dress() {
  return `
  ${shadow(128, 372)}
  <path d="M168 84 L232 84 L250 152 L318 318 Q200 350 82 318 L150 152 Z" fill="#E8557A" stroke="#C93F62" stroke-width="5" stroke-linejoin="round"/>
  <path d="M150 152 Q200 176 250 152" ${ink(6, '#FFFFFF')} opacity="0.6"/>
  <circle cx="176" cy="230" r="7" fill="#FFFFFF" opacity="0.65"/>
  <circle cx="224" cy="230" r="7" fill="#FFFFFF" opacity="0.65"/>
  ${face(200, 262, 48, 10)}`;
}

function skirt() {
  return `
  ${shadow(122, 372)}
  <path d="M142 116 L258 116 L324 306 Q200 340 76 306 Z" fill="#8E6BC4" stroke="#6B4B9E" stroke-width="5" stroke-linejoin="round"/>
  <rect x="134" y="100" width="132" height="26" rx="10" fill="#6B4B9E"/>
  <path d="M166 142 L150 300 M200 142 L200 312 M234 142 L250 300" ${ink(4, '#FFFFFF')} opacity="0.45"/>
  ${face(200, 226, 44, 9)}`;
}

function shoes() {
  const shoe = (x, y, main, dark, sc) => `
    <g transform="translate(${x} ${y}) scale(${sc})">
      <path d="M0 98 L0 52 Q0 24 30 24 L58 24 Q76 24 86 42 L108 76 Q118 92 118 98 Z" fill="${main}" stroke="${dark}" stroke-width="5" stroke-linejoin="round"/>
      <rect x="-6" y="92" width="130" height="24" rx="10" fill="#2E2A3B"/>
      <path d="M30 46 L58 46 M36 64 L64 64" ${ink(5, '#FFFFFF')} opacity="0.85"/>
    </g>`;
  return `${shadow(128, 366)}${shoe(34, 176, '#3D6FB4', '#2C5691', 0.8)}${shoe(168, 210, '#E8557A', '#C93F62', 0.95)}${face(226, 258, 40, 8)}`;
}

function socks() {
  const sock = (x, y, main, dark, rot) => `
    <g transform="translate(${x} ${y}) rotate(${rot})">
      <path d="M0 0 H50 V104 Q50 124 70 132 Q94 142 88 162 Q82 180 56 172 Q0 156 0 104 Z" fill="${main}" stroke="${dark}" stroke-width="5" stroke-linejoin="round"/>
      <rect x="-7" y="-9" width="64" height="25" rx="9" fill="${dark}"/>
      <path d="M6 128 Q 34 142 62 142" ${ink(4, dark)} opacity="0.45"/>
    </g>`;
  return `${shadow(122, 366)}${sock(108, 150, '#3D8EDB', '#1F5E9E', -6)}${sock(214, 142, '#F7C331', '#D9A21A', 6)}${face(133, 208, 38, 8)}`;
}

function hat() {
  return `
  ${shadow(126, 366)}
  <path d="M96 226 Q96 106 200 106 Q304 106 304 226 Z" fill="#3D8EDB" stroke="#1F5E9E" stroke-width="5" stroke-linejoin="round"/>
  <path d="M298 210 Q 362 210 372 232 Q 378 252 350 254 L296 248 Z" fill="#2F74B8" stroke="#1F5E9E" stroke-width="5" stroke-linejoin="round"/>
  <circle cx="200" cy="106" r="13" fill="#2F74B8" stroke="#1F5E9E" stroke-width="4"/>
  <path d="M200 106 V226" ${ink(4, '#1F5E9E')} opacity="0.45"/>
  ${face(190, 180, 48, 9)}`;
}

function coat() {
  return `
  ${shadow(122, 372)}
  <path d="M132 92 L176 78 L200 108 L224 78 L268 92 L302 158 L276 180 L276 330 Q200 344 124 330 L124 180 L98 158 Z"
    fill="#2F6B4F" stroke="#1F4C38" stroke-width="5" stroke-linejoin="round"/>
  <path d="M200 108 L200 336" ${ink(4, '#1F4C38')}/>
  <circle cx="200" cy="170" r="8" fill="#F7C331"/>
  <circle cx="200" cy="220" r="8" fill="#F7C331"/>
  <circle cx="200" cy="270" r="8" fill="#F7C331"/>
  <path d="M176 78 L200 108 L224 78" ${ink(5, '#1F4C38')}/>
  ${face(160, 150, 36, 8, true)}`;
}

function gloves() {
  const glove = (x, y, main, dark, rot) => `
    <g transform="translate(${x} ${y}) rotate(${rot})">
      <path d="M0 148 V48 Q0 10 34 10 Q60 10 66 40 Q90 34 94 60 Q98 84 72 90 V148 Z" fill="${main}" stroke="${dark}" stroke-width="5" stroke-linejoin="round"/>
      <rect x="-9" y="138" width="90" height="30" rx="12" fill="${dark}"/>
      <path d="M14 36 Q 34 26 54 40" ${ink(4, '#FFFFFF')} opacity="0.6"/>
    </g>`;
  return `${shadow(120, 366)}${glove(96, 140, '#3D8EDB', '#1F5E9E', -8)}${glove(196, 152, '#E8557A', '#C93F62', 8)}${face(150, 232, 40, 8)}`;
}

function scarf() {
  const fringe = (y) => Array.from({ length: 4 }, (_, i) =>
    `<path d="M${238 + i * 14} ${y} L${238 + i * 14} ${y + 26}" ${ink(6, '#B4441A')}/>`).join('');
  return `
  ${shadow(118, 366)}
  <path d="M52 132 Q 180 196 320 132 L320 186 Q 180 250 52 186 Z" fill="#F2703D" stroke="#B4441A" stroke-width="5" stroke-linejoin="round"/>
  <path d="M232 172 L296 172 L296 292 Q 264 306 232 292 Z" fill="#F2703D" stroke="#B4441A" stroke-width="5" stroke-linejoin="round"/>
  <ellipse cx="264" cy="176" rx="40" ry="26" fill="#E85E28" stroke="#B4441A" stroke-width="5"/>
  ${fringe(292)}
  <path d="M96 156 Q 180 200 268 176" ${ink(4, '#FFFFFF')} opacity="0.4"/>
  ${face(142, 160, 42, 9, true)}`;
}

/* -------------------------------------------------------------------- food */

function bread() {
  return `
  ${shadow(124, 366)}
  <path d="M70 300 L70 202 Q70 116 200 116 Q330 116 330 202 L330 300 Z" fill="#C98A4B" stroke="#A06830" stroke-width="5" stroke-linejoin="round"/>
  <path d="M70 202 Q70 116 200 116 Q330 116 330 202 Q200 240 70 202 Z" fill="#DBA268"/>
  <path d="M132 168 Q146 148 166 144 M196 156 Q210 136 230 132 M258 168 Q272 148 292 144" ${ink(7, '#A06830')}/>
  ${face(200, 254, 54, 11)}`;
}

function cheese() {
  return `
  ${shadow(126, 368)}
  <path d="M62 320 L338 320 L338 196 Z" fill="#F9D24B" stroke="#D9A21A" stroke-width="5" stroke-linejoin="round"/>
  <circle cx="150" cy="288" r="18" fill="#E0B22E"/>
  <circle cx="236" cy="300" r="13" fill="#E0B22E"/>
  <circle cx="288" cy="272" r="10" fill="#E0B22E"/>
  ${face(214, 258, 50, 10)}`;
}

function egg() {
  return `
  ${shadow(130, 366)}
  <path d="M108 218 Q86 158 142 136 Q176 96 228 116 Q288 100 306 156 Q334 200 296 244 Q312 296 248 308 Q196 330 158 296 Q106 292 104 250 Q92 236 108 218 Z"
    fill="#FFFFFF" stroke="#E4E0DA" stroke-width="5"/>
  <circle cx="204" cy="204" r="60" fill="#F7C331" stroke="#D9A21A" stroke-width="4"/>
  ${face(204, 196, 44, 10)}`;
}

function cake() {
  return `
  ${shadow(120, 366)}
  <rect x="86" y="196" width="228" height="128" rx="20" fill="#F2A3C0"/>
  <path d="M86 216 Q 114 186 142 216 Q 170 186 198 216 Q 226 186 254 216 Q 282 186 314 216 L314 196 L86 196 Z" fill="#FFFFFF"/>
  <rect x="86" y="286" width="228" height="38" rx="18" fill="#E58BA9"/>
  <rect x="190" y="118" width="20" height="66" rx="8" fill="#3D8EDB"/>
  <path d="M200 84 Q 216 104 200 118 Q 184 104 200 84 Z" fill="#F7C331"/>
  ${face(200, 262, 50, 10)}`;
}

function icecream() {
  return `
  ${shadow(112, 366)}
  <path d="M148 214 L252 214 L200 350 Z" fill="#D9A374" stroke="#B5804E" stroke-width="5" stroke-linejoin="round"/>
  <path d="M162 236 L238 236 M172 266 L228 266 M182 296 L218 296" ${ink(4, '#B5804E')} opacity="0.8"/>
  <circle cx="200" cy="176" r="56" fill="#F2A3C0"/>
  <circle cx="164" cy="122" r="44" fill="#FFF3B0"/>
  <circle cx="238" cy="126" r="40" fill="#A8DB92"/>
  <path d="M200 60 Q 216 34 240 44" ${ink(5, '#C93F62')}/>
  ${face(200, 176, 42, 9)}`;
}

function pizza() {
  return `
  ${shadow(122, 366)}
  <path d="M200 70 L336 320 Q200 356 64 320 Z" fill="#F7C331" stroke="#D9A21A" stroke-width="5" stroke-linejoin="round"/>
  <path d="M200 70 L96 264 Q200 292 304 264 Z" fill="#E8402A" opacity="0.9"/>
  <circle cx="160" cy="250" r="15" fill="#B3281A"/>
  <circle cx="244" cy="252" r="15" fill="#B3281A"/>
  <circle cx="200" cy="310" r="14" fill="#B3281A"/>
  <circle cx="168" cy="152" r="12" fill="#5FB65B"/>
  ${face(200, 196, 46, 10, true)}`;
}

function soup() {
  return `
  ${shadow(128, 366)}
  <path d="M56 212 Q200 236 344 212 Q334 344 200 344 Q66 344 56 212 Z" fill="#FFFFFF" stroke="#DCD6E4" stroke-width="5"/>
  <ellipse cx="200" cy="214" rx="140" ry="30" fill="#F2703D"/>
  <ellipse cx="200" cy="214" rx="140" ry="30" fill="none" stroke="#D14E1E" stroke-width="4"/>
  <path d="M132 150 Q 120 118 138 96 M200 142 Q 188 110 206 88 M268 150 Q 256 118 274 96" ${ink(7, '#B9B2C9')}/>
  <rect x="336" y="196" width="14" height="120" rx="7" fill="#C3BBD0" transform="rotate(14 343 256)"/>
  <ellipse cx="352" cy="190" rx="18" ry="12" fill="#C3BBD0" transform="rotate(14 352 190)"/>
  ${face(200, 208, 50, 10, true)}`;
}

function cookie() {
  return `
  ${shadow(120, 366)}
  <circle cx="200" cy="212" r="134" fill="#D9A06A" stroke="#B5804E" stroke-width="5"/>
  <circle cx="146" cy="160" r="15" fill="#6B4A2E"/>
  <circle cx="256" cy="170" r="13" fill="#6B4A2E"/>
  <circle cx="232" cy="272" r="16" fill="#6B4A2E"/>
  <circle cx="150" cy="272" r="12" fill="#6B4A2E"/>
  <circle cx="200" cy="118" r="10" fill="#6B4A2E"/>
  ${face(200, 216, 56, 11)}`;
}

function chocolate() {
  return `
  ${shadow(126, 366)}
  <rect x="80" y="106" width="240" height="212" rx="16" fill="#6B4A2E"/>
  ${Array.from({ length: 3 }, (_, r) => Array.from({ length: 3 }, (_, c) => {
    const x = 104 + c * 74;
    const y = 130 + r * 62;
    return `<rect x="${x}" y="${y}" width="62" height="50" rx="8" fill="#8B5E3C"/>
      <path d="M${x + 6} ${y + 8} L${x + 46} ${y + 8}" ${ink(4, '#A97550')} opacity="0.7"/>`;
  }).join('')).join('')}
  ${face(200, 212, 48, 10)}`;
}

function milk() {
  return `
  ${shadow(114, 366)}
  <path d="M136 350 L136 158 L176 106 L236 106 L268 158 L268 350 Z" fill="#FFFFFF" stroke="#DCD6E4" stroke-width="5" stroke-linejoin="round"/>
  <path d="M176 106 L200 148 L236 106 Z" fill="#3D8EDB"/>
  <rect x="136" y="214" width="132" height="80" fill="#3D8EDB"/>
  <path d="M160 254 Q200 272 244 254" ${ink(6, '#FFFFFF')}/>
  ${face(200, 200, 44, 9)}`;
}

/* -------------------------------------------------------------- sea animals */

const water = (cx = 200, cy = 340) =>
  `<path d="M40 ${cy} Q 80 ${cy - 16} 120 ${cy} T 200 ${cy} T 280 ${cy} T 360 ${cy}" ${ink(6, '#9AD7F2')} opacity="0.75"/>`;

function octopus() {
  return `
  ${shadow(120, 366)}
  ${water(200, 348)}
  <path d="M200 96 Q 300 96 306 200 Q 308 250 288 262 Q 268 272 262 250 Q 256 226 240 240 Q 232 268 214 258 Q 208 236 200 250 Q 192 236 186 258 Q 168 268 160 240 Q 144 226 138 250 Q 132 272 112 262 Q 92 250 94 200 Q 100 96 200 96 Z" fill="#E8557A"/>
  ${face(200, 176, 60, 12)}`;
}

function dolphin() {
  return `
  ${shadow(130, 366)}
  ${water(200, 344)}
  <path d="M58 244 Q 118 168 208 172 Q 300 176 344 224 Q 306 254 220 258 Q 130 262 58 244 Z" fill="#4FA3D6"/>
  <path d="M188 176 L214 122 L242 176 Z" fill="#3E8CBE"/>
  <path d="M78 214 L34 176 L52 236 Z" fill="#3E8CBE"/>
  <path d="M120 230 Q 200 250 268 232" ${ink(5, '#2F74A0')} opacity="0.6"/>
  <circle cx="290" cy="212" r="12" fill="${INK}"/>
  <circle cx="294" cy="208" r="4" fill="#FFFFFF"/>
  <path d="M304 234 Q 322 240 334 230" ${ink(6, '#2F74A0')}/>`;
}

function whale() {
  return `
  ${shadow(134, 366)}
  ${water(200, 348)}
  <path d="M56 236 Q 116 168 216 172 Q 316 176 352 220 Q 320 252 224 256 Q 128 260 56 236 Z" fill="#3D7FB8"/>
  <path d="M104 226 Q 200 244 288 226" ${ink(5, '#2C5E8A')} opacity="0.6"/>
  <path d="M340 214 L382 184 L372 244 Z" fill="#2C5E8A"/>
  <path d="M232 176 Q 244 128 268 118 Q 250 152 258 178 Z" fill="#C3D2E1"/>
  <circle cx="120" cy="212" r="11" fill="${INK}"/>
  <circle cx="124" cy="208" r="4" fill="#FFFFFF"/>
  <path d="M86 232 Q 108 244 132 232" ${ink(6, '#2C5E8A')}/>
  <path d="M244 128 Q 262 90 282 84 M256 128 Q 278 98 300 96" ${ink(6, '#9AD7F2')}/>`;
}

function shark() {
  return `
  ${shadow(130, 366)}
  ${water(200, 350)}
  <path d="M44 242 Q 110 176 206 178 Q 300 182 350 222 Q 300 254 200 258 Q 108 262 44 242 Z" fill="#7A8FA6"/>
  <path d="M104 250 Q 200 262 300 246 Q 240 258 200 258 Q 150 258 104 250 Z" fill="#E8EEF4"/>
  <path d="M188 180 L206 118 L238 176 Z" fill="#5E7288"/>
  <path d="M330 214 L386 178 L370 250 Z" fill="#5E7288"/>
  <circle cx="116" cy="216" r="10" fill="${INK}"/>
  <path d="M70 232 L300 240" ${ink(5, '#3C4C5C')}/>
  ${Array.from({ length: 8 }, (_, i) => `<path d="M${86 + i * 26} ${234} l 8 12 l 8 -12 Z" fill="#FFFFFF"/>`).join('')}
  <path d="M60 214 Q 74 200 92 208" ${ink(5, '#3C4C5C')}/>`;
}

function crab() {
  return `
  ${shadow(124, 366)}
  ${water(200, 350)}
  <path d="M120 196 Q 60 168 62 128 Q 64 104 88 104 Q 112 104 112 128 Q 112 152 138 168 Z" fill="#E8402A"/>
  <path d="M280 196 Q 340 168 338 128 Q 336 104 312 104 Q 288 104 288 128 Q 288 152 262 168 Z" fill="#E8402A"/>
  <ellipse cx="200" cy="238" rx="104" ry="74" fill="#F2553F"/>
  ${Array.from({ length: 3 }, (_, i) => `
    <path d="M120 ${268 + i * 18} Q 78 ${276 + i * 18} 62 ${300 + i * 18}" ${ink(11, '#C9301E')}/>
    <path d="M280 ${268 + i * 18} Q 322 ${276 + i * 18} 338 ${300 + i * 18}" ${ink(11, '#C9301E')}/>`).join('')}
  <circle cx="166" cy="206" r="13" fill="#FFFFFF"/><circle cx="166" cy="208" r="7" fill="${INK}"/>
  <circle cx="234" cy="206" r="13" fill="#FFFFFF"/><circle cx="234" cy="208" r="7" fill="${INK}"/>
  <path d="M164 254 Q 200 280 236 254" ${ink(7, '#C9301E')}/>`;
}

function starfish() {
  return `
  ${shadow(120, 366)}
  ${water(200, 352)}
  <path d="M200 72 L238 172 L344 178 L260 242 L286 344 L200 286 L114 344 L140 242 L56 178 L162 172 Z"
    fill="#F5883A" stroke="#D96A22" stroke-width="6" stroke-linejoin="round"/>
  ${Array.from({ length: 5 }, (_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    return `<circle cx="${(200 + Math.cos(a) * 78).toFixed(1)}" cy="${(196 + Math.sin(a) * 74).toFixed(1)}" r="6" fill="#FFB877"/>`;
  }).join('')}
  ${face(200, 208, 48, 10)}`;
}

function seahorse() {
  return `
  ${shadow(104, 366)}
  ${water(200, 350)}
  <path d="M196 112 Q 158 116 152 156 Q 146 196 172 218 Q 196 238 188 268 Q 178 304 200 330 Q 226 350 244 320 Q 258 292 236 276 Q 216 262 224 236 Q 244 208 244 172 Q 244 128 220 114 Z"
    fill="#F7C331" stroke="#D9A21A" stroke-width="5" stroke-linejoin="round"/>
  <path d="M196 112 Q 176 96 186 74 Q 202 88 200 108" fill="#F7C331" stroke="#D9A21A" stroke-width="5"/>
  <path d="M244 172 Q 276 168 286 148" ${ink(5, '#D9A21A')}/>
  <circle cx="212" cy="140" r="9" fill="${INK}"/>
  <circle cx="215" cy="137" r="3" fill="#FFFFFF"/>
  <path d="M226 156 Q 240 162 242 152" ${ink(5, '#D9A21A')}/>
  ${Array.from({ length: 4 }, (_, i) => `<circle cx="${208 + i * 6}" cy="${210 + i * 20}" r="4.5" fill="#D9A21A"/>`).join('')}`;
}

function jellyfish() {
  return `
  ${shadow(112, 366)}
  ${water(200, 350)}
  <path d="M96 232 Q 96 112 200 112 Q 304 112 304 232 Q 200 258 96 232 Z" fill="#C08BE8" stroke="#9A63C9" stroke-width="5"/>
  ${Array.from({ length: 5 }, (_, i) => {
    const x = 128 + i * 36;
    return `<path d="M${x} 240 Q ${x - 14} 280 ${x + 2} 316 Q ${x + 12} 336 ${x - 2} 352" ${ink(8, '#B07AD9')}/>`;
  }).join('')}
  ${face(200, 186, 54, 12, true)}`;
}

function shrimp() {
  return `
  ${shadow(118, 366)}
  ${water(200, 348)}
  <path d="M244 114 Q 168 118 146 186 Q 122 262 186 306 Q 232 338 276 316 Q 256 300 236 302 Q 186 300 178 250 Q 172 206 214 176 Q 246 154 244 114 Z"
    fill="#F58C6B" stroke="#D96A48" stroke-width="5" stroke-linejoin="round"/>
  ${Array.from({ length: 4 }, (_, i) => `<path d="M156 ${186 + i * 30} Q 178 ${196 + i * 30} 196 ${184 + i * 30}" ${ink(5, '#D96A48')}/>`).join('')}
  <path d="M244 114 Q 276 88 302 96 M244 114 Q 272 108 292 128" ${ink(5, '#D96A48')}/>
  <circle cx="238" cy="140" r="10" fill="${INK}"/>
  <circle cx="241" cy="137" r="3.5" fill="#FFFFFF"/>
  ${face(206, 232, 0, 0)}`;
}

function seal() {
  return `
  ${shadow(128, 366)}
  ${water(200, 350)}
  <path d="M332 232 Q 300 176 214 174 Q 118 172 92 224 Q 78 250 98 268 Q 146 296 230 292 Q 306 288 332 232 Z" fill="#8C9AAD"/>
  <ellipse cx="132" cy="220" rx="66" ry="58" fill="#8C9AAD"/>
  <ellipse cx="96" cy="238" rx="38" ry="30" fill="#DDE3EA"/>
  <ellipse cx="62" cy="230" rx="14" ry="10" fill="#2E2A3B"/>
  <circle cx="124" cy="200" r="15" fill="#FFFFFF"/>
  <circle cx="124" cy="202" r="8" fill="${INK}"/>
  <path d="M60 252 L20 244 M60 264 L22 268" ${ink(4, '#5E6A7A')}/>
  <path d="M332 232 L378 200 L370 262 Z" fill="#7A8798"/>
  <path d="M196 286 Q 222 322 258 300 Q 236 278 210 276 Z" fill="#7A8798"/>
  <path d="M150 118 Q 158 88 174 82" ${ink(5, '#9AD7F2')}/>
  <path d="M186 116 Q 198 90 216 88" ${ink(5, '#9AD7F2')}/>
  <path d="M60 214 Q 78 202 96 210" ${ink(4, '#5E6A7A')}/>`;
}

/* -------------------------------------------------------------- registries */

const CLOTHES = { tshirt, pants, dress, skirt, shoes, socks, hat, coat, gloves, scarf };
const FOOD = { bread, cheese, egg, cake, icecream, pizza, soup, cookie, chocolate, milk };
const SEA = { octopus, dolphin, whale, shark, crab, starfish, seahorse, jellyfish, shrimp, seal };

module.exports = { CLOTHES, FOOD, SEA };
