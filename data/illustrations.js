// Vector illustration library. Every function returns SVG markup drawn inside a
// 400 x 400 box (origin top-left). The card renderer places and scales them.

const INK = '#2E2A3B';

const ink = (w = 9, color = INK) =>
  `fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;

/* ------------------------------------------------------------------ helpers */
function eyes(cx, cy, gap, r = 10, color = '#FFFFFF') {
  return `
    <circle cx="${cx - gap / 2}" cy="${cy}" r="${r}" fill="${INK}"/>
    <circle cx="${cx + gap / 2}" cy="${cy}" r="${r}" fill="${INK}"/>
    <circle cx="${cx - gap / 2 + r * 0.32}" cy="${cy - r * 0.34}" r="${r * 0.36}" fill="${color}"/>
    <circle cx="${cx + gap / 2 + r * 0.32}" cy="${cy - r * 0.34}" r="${r * 0.36}" fill="${color}"/>`;
}

function cheeks(cx, cy, gap, color = '#F58CA8') {
  return `
    <circle cx="${cx - gap}" cy="${cy}" r="15" fill="${color}" opacity="0.55"/>
    <circle cx="${cx + gap}" cy="${cy}" r="15" fill="${color}" opacity="0.55"/>`;
}

function smile(cx, cy, w = 26, color = INK) {
  return `<path d="M ${cx - w} ${cy} Q ${cx} ${cy + w * 0.85} ${cx + w} ${cy}" ${ink(7, color)}/>`;
}

function muzzle(cx, cy, rx, ry, color) {
  return `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${color}"/>`;
}

/* ------------------------------------------------------------------ animals */

function dog() {
  return `
  <ellipse cx="200" cy="368" rx="132" ry="16" fill="#000" opacity="0.08"/>
  <path d="M104 186 Q 54 118 92 82 Q 132 58 152 104 Q 166 146 158 176 Z" fill="#7A4E30"/>
  <path d="M296 186 Q 346 118 308 82 Q 268 58 248 104 Q 234 146 242 176 Z" fill="#7A4E30"/>
  <path d="M200 92 Q 300 98 314 214 Q 320 318 200 348 Q 80 318 86 214 Q 100 98 200 92 Z" fill="#DE9E5F"/>
  <path d="M200 96 L 200 232" fill="none" stroke="#C9854A" stroke-width="0"/>
  <ellipse cx="200" cy="286" rx="92" ry="66" fill="#FBE3C6"/>
  <path d="M200 100 Q 160 156 176 214 Q 200 196 224 214 Q 240 156 200 100 Z" fill="#F4C48C"/>
  ${eyes(200, 206, 84, 15)}
  ${cheeks(200, 250, 112)}
  <ellipse cx="200" cy="250" rx="27" ry="20" fill="${INK}"/>
  <path d="M200 270 L 200 290" ${ink(7)}/>
  <path d="M200 290 Q 182 312 164 298" ${ink(7)}/>
  <path d="M200 290 Q 218 312 236 298" ${ink(7)}/>
  <path d="M186 312 Q 200 334 214 312 Z" fill="#F27A9A"/>
  <path d="M168 252 Q 200 268 232 252" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" opacity="0.4"/>
  <ellipse cx="130" cy="176" rx="16" ry="10" fill="#F4C48C" opacity="0.6" transform="rotate(28 130 176)"/>`;
}

function cat() {
  return `
  <ellipse cx="200" cy="372" rx="124" ry="16" fill="#000" opacity="0.08"/>
  <path d="M112 150 L 100 58 L 176 116 Z" fill="#F2A65A"/>
  <path d="M288 150 L 300 58 L 224 116 Z" fill="#F2A65A"/>
  <path d="M124 140 L 118 86 L 160 120 Z" fill="#F7C9B0"/>
  <path d="M276 140 L 282 86 L 240 120 Z" fill="#F7C9B0"/>
  <ellipse cx="200" cy="232" rx="124" ry="116" fill="#F2A65A"/>
  <path d="M176 122 Q 186 158 200 176 Q 214 158 224 122" fill="#E18B45" opacity="0.5"/>
  ${eyes(200, 218, 66, 15)}
  ${cheeks(200, 268, 94, '#F58CA8')}
  <path d="M200 260 L 188 250 Q 200 240 212 250 Z" fill="#E86A8A"/>
  <path d="M200 260 L 200 274" ${ink(6)}/>
  <path d="M200 274 Q 184 288 170 276" ${ink(6)}/>
  <path d="M200 274 Q 216 288 230 276" ${ink(6)}/>
  <path d="M112 246 L 44 226 M112 268 L 40 268 M116 290 L 48 312" ${ink(5)}/>
  <path d="M288 246 L 356 226 M288 268 L 360 268 M284 290 L 352 312" ${ink(5)}/>`;
}

function cow() {
  return `
  <ellipse cx="200" cy="372" rx="124" ry="16" fill="#000" opacity="0.08"/>
  <path d="M96 152 Q 60 92 104 76 Q 146 66 146 122 Z" fill="#EDE6DC"/>
  <path d="M304 152 Q 340 92 296 76 Q 254 66 254 122 Z" fill="#EDE6DC"/>
  <path d="M104 134 Q 84 96 108 88" ${ink(6, '#C9BBA9')}/>
  <path d="M296 134 Q 316 96 292 88" ${ink(6, '#C9BBA9')}/>
  <ellipse cx="200" cy="240" rx="128" ry="120" fill="#FFFFFF" stroke="#E4DAD0" stroke-width="5"/>
  <path d="M128 168 Q 158 138 196 158 Q 176 196 138 190 Z" fill="${INK}" opacity="0.85"/>
  <path d="M268 292 Q 300 262 318 282 Q 302 320 264 314 Z" fill="${INK}" opacity="0.85"/>
  <ellipse cx="200" cy="288" rx="76" ry="56" fill="#F9B7C1" stroke="#E38F9D" stroke-width="4"/>
  <circle cx="176" cy="284" r="12" fill="#E38F9D"/>
  <circle cx="224" cy="284" r="12" fill="#E38F9D"/>
  ${eyes(200, 212, 72, 14)}
  <path d="M188 322 Q 200 336 212 322" ${ink(6)}/>
  <rect x="246" y="126" width="42" height="26" rx="10" fill="#F7C331" transform="rotate(12 267 139)"/>
  <circle cx="267" cy="139" r="5" fill="#B98A12"/>`;
}

function pig() {
  return `
  <ellipse cx="200" cy="372" rx="120" ry="16" fill="#000" opacity="0.08"/>
  <path d="M118 138 L 96 74 Q 130 82 150 116 Z" fill="#F4A0B0"/>
  <path d="M282 138 L 304 74 Q 270 82 250 116 Z" fill="#F4A0B0"/>
  <ellipse cx="200" cy="238" rx="126" ry="120" fill="#F9C3CE"/>
  <ellipse cx="200" cy="140" rx="90" ry="30" fill="#F4A0B0" opacity="0.35"/>
  ${eyes(200, 206, 68, 13)}
  ${cheeks(200, 252, 96, '#EF8FA4')}
  <ellipse cx="200" cy="290" rx="62" ry="46" fill="#F4A0B0" stroke="#E4869B" stroke-width="4"/>
  <ellipse cx="180" cy="288" rx="11" ry="17" fill="#D96A83"/>
  <ellipse cx="220" cy="288" rx="11" ry="17" fill="#D96A83"/>
  <path d="M188 344 Q 200 356 212 344" ${ink(6)}/>`;
}

function sheep() {
  const puff = (cx, cy, r) =>
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFFFFF" stroke="#E4E0DA" stroke-width="4"/>`;
  return `
  <ellipse cx="200" cy="372" rx="126" ry="16" fill="#000" opacity="0.08"/>
  ${puff(126, 196, 46)} ${puff(274, 196, 46)} ${puff(150, 132, 46)} ${puff(250, 132, 46)}
  ${puff(200, 118, 50)} ${puff(200, 250, 62)} ${puff(128, 260, 44)} ${puff(272, 260, 44)}
  ${puff(164, 300, 44)} ${puff(236, 300, 44)}
  <ellipse cx="200" cy="292" rx="66" ry="58" fill="#5B4A5E"/>
  <ellipse cx="200" cy="300" rx="40" ry="30" fill="#7A6780"/>
  ${eyes(200, 272, 44, 11)}
  ${cheeks(200, 306, 56, '#E58BA3')}
  <path d="M196 316 Q 200 324 204 316" ${ink(5, '#F0E9F2')}/>
  <path d="M120 196 Q 92 184 88 206 Q 96 224 122 214" fill="#E7DED4"/>
  <path d="M280 196 Q 308 184 312 206 Q 304 224 278 214" fill="#E7DED4"/>`;
}

function horse() {
  return `
  <ellipse cx="200" cy="368" rx="120" ry="16" fill="#000" opacity="0.08"/>
  <path d="M120 214 Q 86 150 122 118 Q 150 98 168 132 Q 176 168 168 200 Z" fill="#6B4630"/>
  <path d="M280 214 Q 314 150 278 118 Q 250 98 232 132 Q 224 168 232 200 Z" fill="#6B4630"/>
  <ellipse cx="200" cy="248" rx="118" ry="124" fill="#B97E4E"/>
  <path d="M200 132 Q 240 156 248 214 Q 236 178 200 174 Q 164 178 152 214 Q 160 156 200 132 Z" fill="#D9A374" opacity="0.85"/>
  <path d="M170 140 Q 180 112 200 110 Q 220 112 230 140 Q 214 128 200 128 Q 186 128 170 140 Z" fill="#F2E4D6"/>
  <ellipse cx="200" cy="302" rx="78" ry="72" fill="#DFB08A"/>
  ${eyes(200, 228, 74, 13)}
  <ellipse cx="180" cy="306" rx="9" ry="14" fill="${INK}"/>
  <ellipse cx="220" cy="306" rx="9" ry="14" fill="${INK}"/>
  <path d="M180 338 Q 200 354 220 338" ${ink(7)}/>
  ${cheeks(200, 274, 104, '#E8836A')}
  <circle cx="200" cy="158" r="10" fill="#F7C331"/>
  <path d="M200 158 Q 188 154 180 162 M 200 158 Q 212 154 220 162" ${ink(4, '#B98A12')}/>`;
}

function duck() {
  return `
  <ellipse cx="200" cy="366" rx="126" ry="18" fill="#000" opacity="0.08"/>
  <path d="M96 314 Q 70 292 92 272 Q 118 268 132 288" fill="#F7D046"/>
  <ellipse cx="200" cy="292" rx="128" ry="76" fill="#F9D64B"/>
  <ellipse cx="200" cy="296" rx="104" ry="56" fill="#FFE680" opacity="0.7"/>
  <path d="M226 254 Q 216 196 246 172 Q 286 160 296 196 L 292 250 Z" fill="#F9D64B"/>
  <circle cx="258" cy="196" r="66" fill="#F9D64B"/>
  <path d="M262 140 Q 276 126 290 140 Q 296 152 282 158 Q 268 158 262 148 Z" fill="#F0A73E"/>
  <circle cx="286" cy="172" r="13" fill="${INK}"/>
  <circle cx="290" cy="168" r="5" fill="#FFFFFF"/>
  ${cheeks(258, 200, 0, '#F58CA8')}
  <path d="M316 196 Q 358 190 360 210 Q 356 228 314 222 Z" fill="#F2A03D"/>
  <path d="M318 208 Q 344 210 356 210" ${ink(4, '#D4862A')}/>
  <path d="M146 296 Q 176 272 212 282 Q 186 314 152 314" fill="#FFFFFF" opacity="0.9"/>
  <path d="M140 286 Q 132 302 140 314" ${ink(5, '#E0BE2E')}/>`;
}

function rabbit() {
  return `
  <ellipse cx="200" cy="372" rx="116" ry="16" fill="#000" opacity="0.08"/>
  <ellipse cx="152" cy="112" rx="30" ry="82" fill="#FAFAFA" stroke="#E3DCD6" stroke-width="4" transform="rotate(-12 152 112)"/>
  <ellipse cx="248" cy="112" rx="30" ry="82" fill="#FAFAFA" stroke="#E3DCD6" stroke-width="4" transform="rotate(12 248 112)"/>
  <ellipse cx="152" cy="116" rx="15" ry="58" fill="#F8C2CE" transform="rotate(-12 152 116)"/>
  <ellipse cx="248" cy="116" rx="15" ry="58" fill="#F8C2CE" transform="rotate(12 248 116)"/>
  <ellipse cx="200" cy="268" rx="118" ry="102" fill="#FFFFFF" stroke="#E3DCD6" stroke-width="5"/>
  ${eyes(200, 254, 66, 14)}
  ${cheeks(200, 294, 88, '#F58CA8')}
  <path d="M200 288 L 190 279 Q 200 270 210 279 Z" fill="#E86A8A"/>
  <path d="M200 290 L 200 302" ${ink(5)}/>
  <path d="M200 302 Q 184 316 172 304" ${ink(5)}/>
  <path d="M200 302 Q 216 316 228 304" ${ink(5)}/>
  <path d="M188 318 L 176 326 M212 318 L 224 326" ${ink(4, '#C9C0BA')}/>
  <path d="M110 282 L 56 266 M108 300 L 50 300" ${ink(4, '#C9C0BA')}/>
  <path d="M290 282 L 344 266 M292 300 L 350 300" ${ink(4, '#C9C0BA')}/>`;
}

function lion() {
  const petals = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    const x = 200 + Math.cos(a) * 108;
    const y = 232 + Math.sin(a) * 102;
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="52" fill="#E8933C"/>`;
  }).join('');
  return `
  <ellipse cx="200" cy="372" rx="126" ry="16" fill="#000" opacity="0.08"/>
  ${petals}
  <circle cx="200" cy="232" r="106" fill="#F0AE52"/>
  <ellipse cx="200" cy="252" rx="86" ry="80" fill="#F9C879"/>
  ${eyes(200, 226, 58, 13)}
  ${cheeks(200, 272, 82, '#E8836A')}
  <path d="M200 268 L 214 256 L 218 272 Z" fill="#C96A3C"/>
  <path d="M186 254 L 200 268 L 194 250 Z" fill="#C96A3C"/>
  <path d="M200 272 L 200 284" ${ink(6)}/>
  <path d="M200 284 Q 184 300 170 288" ${ink(6)}/>
  <path d="M200 284 Q 216 300 230 288" ${ink(6)}/>
  <path d="M168 240 L 118 228 M168 262 L 114 264" ${ink(4, '#C98A46')}/>
  <path d="M232 240 L 282 228 M232 262 L 286 264" ${ink(4, '#C98A46')}/>`;
}

function elephant() {
  return `
  <ellipse cx="200" cy="372" rx="130" ry="16" fill="#000" opacity="0.08"/>
  <ellipse cx="106" cy="228" rx="62" ry="86" fill="#A9BCCF" transform="rotate(-14 106 228)"/>
  <ellipse cx="294" cy="228" rx="62" ry="86" fill="#A9BCCF" transform="rotate(14 294 228)"/>
  <ellipse cx="106" cy="230" rx="38" ry="60" fill="#C3D2E1" transform="rotate(-14 106 230)"/>
  <ellipse cx="294" cy="230" rx="38" ry="60" fill="#C3D2E1" transform="rotate(14 294 230)"/>
  <ellipse cx="200" cy="222" rx="116" ry="112" fill="#A9BCCF"/>
  <path d="M200 320 Q 196 360 216 374 Q 236 380 240 366 Q 232 360 226 344" fill="#A9BCCF" stroke="#8FA6BC" stroke-width="4"/>
  ${eyes(200, 204, 58, 13)}
  ${cheeks(200, 256, 74, '#E38FA3')}
  <path d="M160 262 Q 176 278 196 276" ${ink(6, '#8FA6BC')}/>
  <path d="M240 262 Q 224 278 204 276" ${ink(6, '#8FA6BC')}/>
  <path d="M180 314 Q 200 330 220 314" fill="none" stroke="#E86A8A" stroke-width="9" stroke-linecap="round"/>`;
}

function monkey() {
  return `
  <ellipse cx="200" cy="372" rx="116" ry="16" fill="#000" opacity="0.08"/>
  <circle cx="104" cy="230" r="46" fill="#8A5A3B"/>
  <circle cx="296" cy="230" r="46" fill="#8A5A3B"/>
  <circle cx="104" cy="230" r="26" fill="#E8B98E"/>
  <circle cx="296" cy="230" r="26" fill="#E8B98E"/>
  <ellipse cx="200" cy="228" rx="116" ry="112" fill="#8A5A3B"/>
  <path d="M200 132 Q 250 138 264 186 Q 258 224 232 240 Q 200 250 168 240 Q 142 224 136 186 Q 150 138 200 132 Z" fill="#E8B98E"/>
  ${eyes(200, 206, 60, 13)}
  ${cheeks(200, 250, 78, '#E8836A')}
  <ellipse cx="182" cy="246" rx="7" ry="9" fill="${INK}"/>
  <ellipse cx="218" cy="246" rx="7" ry="9" fill="${INK}"/>
  <path d="M180 272 Q 200 292 220 272" ${ink(7)}/>
  <path d="M200 96 Q 212 70 236 82" ${ink(8, '#6E452B')}/>`;
}

function giraffe() {
  return `
  <ellipse cx="200" cy="368" rx="112" ry="16" fill="#000" opacity="0.08"/>
  <ellipse cx="160" cy="112" rx="20" ry="34" fill="#F2B45C" transform="rotate(-16 160 112)"/>
  <ellipse cx="240" cy="112" rx="20" ry="34" fill="#F2B45C" transform="rotate(16 240 112)"/>
  <ellipse cx="160" cy="116" rx="9" ry="20" fill="#E8A05A" transform="rotate(-16 160 116)"/>
  <ellipse cx="240" cy="116" rx="9" ry="20" fill="#E8A05A" transform="rotate(16 240 116)"/>
  <path d="M182 92 L 178 52 M 218 92 L 222 52" ${ink(9, '#B4762F')}/>
  <circle cx="177" cy="46" r="14" fill="#B4762F"/>
  <circle cx="223" cy="46" r="14" fill="#B4762F"/>
  <path d="M200 96 Q 270 104 286 188 Q 294 266 258 306 Q 200 330 142 306 Q 106 266 114 188 Q 130 104 200 96 Z" fill="#F2B45C"/>
  <ellipse cx="200" cy="252" rx="60" ry="50" fill="#FCD9A6"/>
  <ellipse cx="132" cy="176" rx="26" ry="34" fill="#D9873A"/>
  <ellipse cx="268" cy="172" rx="25" ry="33" fill="#D9873A"/>
  <ellipse cx="104" cy="252" rx="22" ry="30" fill="#D9873A"/>
  <ellipse cx="296" cy="250" rx="22" ry="30" fill="#D9873A"/>
  <ellipse cx="136" cy="326" rx="22" ry="22" fill="#D9873A"/>
  <ellipse cx="264" cy="324" rx="21" ry="21" fill="#D9873A"/>
  ${eyes(200, 210, 64, 13)}
  <ellipse cx="181" cy="250" rx="8" ry="11" fill="${INK}"/>
  <ellipse cx="219" cy="250" rx="8" ry="11" fill="${INK}"/>
  <path d="M182 276 Q 200 294 218 276" ${ink(7)}/>`;
}

function zebra() {
  return `
  <ellipse cx="200" cy="368" rx="114" ry="16" fill="#000" opacity="0.08"/>
  <path d="M150 112 L 130 50 L 180 90 Z" fill="#FFFFFF" stroke="#4A4458" stroke-width="5"/>
  <path d="M250 112 L 270 50 L 220 90 Z" fill="#FFFFFF" stroke="#4A4458" stroke-width="5"/>
  <defs><clipPath id="zbface"><ellipse cx="200" cy="238" rx="120" ry="118"/></clipPath></defs>
  <ellipse cx="200" cy="238" rx="120" ry="118" fill="#FFFFFF"/>
  <g clip-path="url(#zbface)">
    ${Array.from({ length: 8 }, (_, i) => {
      const y = 132 + i * 28;
      const w = 118 - Math.abs(i - 3.5) * 7;
      return `<path d="M ${200 - w} ${y} Q 200 ${y + 24} ${200 + w} ${y}" fill="none" stroke="#4A4458" stroke-width="12" stroke-linecap="round"/>`;
    }).join('')}
  </g>
  <ellipse cx="200" cy="238" rx="120" ry="118" fill="none" stroke="#4A4458" stroke-width="5"/>
  <path d="M160 92 Q 176 54 200 52 Q 224 54 240 92 Q 220 116 200 116 Q 180 116 160 92 Z" fill="#FFFFFF" stroke="#4A4458" stroke-width="5"/>
  <path d="M186 58 Q 194 46 200 60 M 214 58 Q 206 46 200 60" fill="none" stroke="#4A4458" stroke-width="7" stroke-linecap="round"/>
  <ellipse cx="200" cy="300" rx="76" ry="66" fill="#FFFFFF" stroke="#4A4458" stroke-width="5"/>
  ${eyes(200, 222, 68, 14)}
  <ellipse cx="178" cy="304" rx="9" ry="12" fill="${INK}"/>
  <ellipse cx="222" cy="304" rx="9" ry="12" fill="${INK}"/>
  <path d="M178 334 Q 200 350 222 334" ${ink(6)}/>
  <path d="M200 290 L 200 302" ${ink(4, '#B9B3C6')}/>`;
}

function bear() {
  return `
  <ellipse cx="200" cy="372" rx="122" ry="16" fill="#000" opacity="0.08"/>
  <circle cx="112" cy="132" r="52" fill="#9B6B4E"/>
  <circle cx="288" cy="132" r="52" fill="#9B6B4E"/>
  <circle cx="112" cy="134" r="28" fill="#D9A98A"/>
  <circle cx="288" cy="134" r="28" fill="#D9A98A"/>
  <ellipse cx="200" cy="236" rx="126" ry="122" fill="#9B6B4E"/>
  <ellipse cx="200" cy="286" rx="68" ry="54" fill="#E2BC9E"/>
  ${eyes(200, 210, 66, 14)}
  ${cheeks(200, 264, 94, '#E8836A')}
  <ellipse cx="200" cy="264" rx="24" ry="18" fill="${INK}"/>
  <path d="M200 282 L 200 296" ${ink(7)}/>
  <path d="M200 296 Q 186 310 174 298" ${ink(7)}/>
  <path d="M200 296 Q 214 310 226 298" ${ink(7)}/>`;
}

function penguin() {
  return `
  <ellipse cx="200" cy="372" rx="108" ry="16" fill="#000" opacity="0.08"/>
  <ellipse cx="200" cy="232" rx="118" ry="136" fill="#3F4A63"/>
  <ellipse cx="200" cy="256" rx="80" ry="104" fill="#FFFFFF"/>
  ${eyes(200, 190, 44, 13)}
  <path d="M200 214 L 182 204 Q 200 192 218 204 Z" fill="#F2A03D"/>
  ${cheeks(200, 224, 62, '#F58CA8')}
  <ellipse cx="86" cy="240" rx="30" ry="60" fill="#3F4A63" transform="rotate(-18 86 240)"/>
  <ellipse cx="314" cy="240" rx="30" ry="60" fill="#3F4A63" transform="rotate(18 314 240)"/>
  <ellipse cx="164" cy="356" rx="36" ry="20" fill="#F2A03D"/>
  <ellipse cx="236" cy="356" rx="36" ry="20" fill="#F2A03D"/>`;
}

function fish() {
  return `
  <ellipse cx="200" cy="366" rx="120" ry="16" fill="#000" opacity="0.08"/>
  <path d="M292 220 L 366 168 L 352 220 L 366 272 Z" fill="#F2903E"/>
  <ellipse cx="200" cy="220" rx="130" ry="94" fill="#F2903E"/>
  <path d="M200 130 Q 236 90 272 130 Q 240 138 200 146 Q 160 138 128 130 Q 164 90 200 130 Z" fill="#F2903E"/>
  <ellipse cx="206" cy="252" rx="96" ry="50" fill="#FCC180" opacity="0.85"/>
  <path d="M150 158 Q 176 196 166 240" ${ink(6, '#D2732A')}/>
  <path d="M204 150 Q 230 196 216 244" ${ink(8, '#D2732A')}/>
  <circle cx="134" cy="204" r="22" fill="#FFFFFF"/>
  <circle cx="128" cy="204" r="11" fill="${INK}"/>
  <circle cx="124" cy="200" r="4" fill="#FFFFFF"/>
  <path d="M96 250 Q 118 264 142 252" ${ink(5, '#D2732A')}/>
  ${cheeks(0, 0, 0, '#FFFFFF')}
  <circle cx="230" cy="300" r="13" fill="#9AD7F2" opacity="0.8"/>
  <circle cx="272" cy="268" r="9" fill="#9AD7F2" opacity="0.8"/>`;
}

function owl() {
  return `
  <ellipse cx="200" cy="372" rx="112" ry="16" fill="#000" opacity="0.08"/>
  <path d="M126 140 L 122 76 L 172 112 Z" fill="#A8836A"/>
  <path d="M274 140 L 278 76 L 228 112 Z" fill="#A8836A"/>
  <ellipse cx="200" cy="238" rx="118" ry="124" fill="#B8926F"/>
  <ellipse cx="200" cy="272" rx="86" ry="84" fill="#E7CDB2"/>
  <path d="M150 184 Q 168 160 186 184 Q 168 200 150 184 Z" fill="#FFFFFF"/>
  <path d="M250 184 Q 232 160 214 184 Q 232 200 250 184 Z" fill="#FFFFFF"/>
  <circle cx="168" cy="184" r="15" fill="${INK}"/>
  <circle cx="232" cy="184" r="15" fill="${INK}"/>
  <circle cx="172" cy="179" r="5" fill="#FFFFFF"/>
  <circle cx="236" cy="179" r="5" fill="#FFFFFF"/>
  <path d="M200 200 L 186 218 L 200 230 L 214 218 Z" fill="#F2A03D"/>
  <path d="M150 300 l 12 12 l 12 -12 M 200 316 l 12 12 l 12 -12 M 250 300 l 12 12 l 12 -12" ${ink(5, '#9C7A5B')}/>
  <path d="M102 250 Q 66 264 74 300 Q 88 286 104 282" fill="#A8836A"/>
  <path d="M298 250 Q 334 264 326 300 Q 312 286 296 282" fill="#A8836A"/>`;
}

function frog() {
  return `
  <ellipse cx="200" cy="366" rx="126" ry="16" fill="#000" opacity="0.08"/>
  <circle cx="140" cy="150" r="46" fill="#6CBF5F"/>
  <circle cx="260" cy="150" r="46" fill="#6CBF5F"/>
  <circle cx="140" cy="150" r="30" fill="#FFFFFF"/>
  <circle cx="260" cy="150" r="30" fill="#FFFFFF"/>
  <circle cx="140" cy="152" r="15" fill="${INK}"/>
  <circle cx="260" cy="152" r="15" fill="${INK}"/>
  <circle cx="146" cy="146" r="5" fill="#FFFFFF"/>
  <circle cx="266" cy="146" r="5" fill="#FFFFFF"/>
  <ellipse cx="200" cy="262" rx="132" ry="102" fill="#6CBF5F"/>
  <ellipse cx="200" cy="272" rx="96" ry="64" fill="#A8E29B"/>
  <path d="M142 282 Q 200 330 258 282" ${ink(9, '#3F8A36')}/>
  <path d="M86 292 Q 56 302 62 330 Q 82 330 98 312" fill="#6CBF5F"/>
  <path d="M314 292 Q 344 302 338 330 Q 318 330 302 312" fill="#6CBF5F"/>
  ${cheeks(200, 250, 100, '#F58CA8')}
  <circle cx="196" cy="216" r="6" fill="#4E9A45"/>
  <circle cx="216" cy="212" r="6" fill="#4E9A45"/>`;
}

function turtle() {
  return `
  <ellipse cx="200" cy="368" rx="128" ry="16" fill="#000" opacity="0.08"/>
  <path d="M96 250 L 62 226 L 60 248 L 40 236 L 44 268 Z" fill="#8CCB7A"/>
  <path d="M300 130 L 350 108 L 344 130 L 368 132 L 338 152 L 312 160 Z" fill="#8CCB7A"/>
  <circle cx="306" cy="136" r="40" fill="#8CCB7A"/>
  <circle cx="318" cy="128" r="11" fill="${INK}"/>
  <circle cx="322" cy="125" r="4" fill="#FFFFFF"/>
  ${cheeks(0, 0, 0, '#F58CA8')}
  <path d="M284 156 Q 300 168 314 158" ${ink(5, '#4E8A44')}/>
  <circle cx="316" cy="152" r="7" fill="#E8836A" opacity="0.5"/>
  <ellipse cx="186" cy="248" rx="118" ry="102" fill="#8CCB7A"/>
  <ellipse cx="186" cy="248" rx="88" ry="76" fill="#A8DB92"/>
  <path d="M186 172 L 186 324 M 118 214 L 254 282 M 254 214 L 118 282 M 128 248 L 244 248" ${ink(7, '#5FA04E')}/>
  <ellipse cx="186" cy="248" rx="118" ry="102" fill="none" stroke="#5FA04E" stroke-width="8"/>
  <ellipse cx="120" cy="342" rx="34" ry="20" fill="#8CCB7A"/>
  <ellipse cx="256" cy="342" rx="34" ry="20" fill="#8CCB7A"/>`;
}

function butterfly() {
  return `
  <ellipse cx="200" cy="368" rx="120" ry="16" fill="#000" opacity="0.08"/>
  <ellipse cx="200" cy="236" rx="20" ry="98" fill="#4A4458"/>
  <circle cx="200" cy="132" r="26" fill="#4A4458"/>
  <path d="M188 112 Q 168 74 148 66 M 212 112 Q 232 74 252 66" ${ink(7)}/>
  <circle cx="146" cy="64" r="9" fill="#F2739F"/>
  <circle cx="254" cy="64" r="9" fill="#F2739F"/>
  <path d="M182 168 Q 116 92 74 148 Q 52 224 176 244 Z" fill="#8E6BC4"/>
  <path d="M218 168 Q 284 92 326 148 Q 348 224 224 244 Z" fill="#8E6BC4"/>
  <path d="M180 250 Q 120 258 96 314 Q 148 344 186 292 Z" fill="#3D8EDB"/>
  <path d="M220 250 Q 280 258 304 314 Q 252 344 214 292 Z" fill="#3D8EDB"/>
  <circle cx="122" cy="176" r="18" fill="#F7C331"/>
  <circle cx="278" cy="176" r="18" fill="#F7C331"/>
  <circle cx="140" cy="300" r="14" fill="#F2739F"/>
  <circle cx="260" cy="300" r="14" fill="#F2739F"/>
  ${eyes(200, 128, 0, 0)}`;
}

const ANIMAL_DRAWINGS = {
  dog, cat, cow, pig, sheep, horse, duck, rabbit,
  lion, elephant, monkey, giraffe, zebra, bear, penguin, fish, owl, frog, turtle, butterfly,
};

/* ------------------------------------------------------------------- colors */

// A friendly paint blob with a smile (colour cards) plus a pattern overlay id.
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

function colorBlob(color) {
  const wantsBorder = color.id === 'white';
  const dark = ['black', 'brown', 'purple', 'blue', 'red'].includes(color.id);
  return `
  <defs>
    <clipPath id="blobClip"><path d="M200 66 C 292 62 338 128 334 212 C 330 304 276 348 200 348 C 122 348 70 306 66 214 C 62 130 110 70 200 66 Z"/></clipPath>
    ${PATTERNS[color.id]}
  </defs>
  <path d="M200 66 C 292 62 338 128 334 212 C 330 304 276 348 200 348 C 122 348 70 306 66 214 C 62 130 110 70 200 66 Z" fill="${color.hex}" ${wantsBorder ? 'stroke="#D6D1E2" stroke-width="8"' : ''}/>
  <g clip-path="url(#blobClip)"><rect x="50" y="50" width="300" height="310" fill="url(#pat)"/></g>
  <path d="M200 66 C 292 62 338 128 334 212 C 330 304 276 348 200 348 C 122 348 70 306 66 214 C 62 130 110 70 200 66 Z" fill="none" stroke="${INK}" stroke-width="6" opacity="0.85"/>
  <g ${dark ? 'stroke="#FFFFFF" stroke-opacity="0.9"' : `stroke="${INK}"`} stroke-width="10" stroke-linecap="round">
    <circle cx="166" cy="196" r="3" fill="${dark ? '#FFFFFF' : INK}"/>
    <circle cx="234" cy="196" r="3" fill="${dark ? '#FFFFFF' : INK}"/>
  </g>
  ${cheeks(200, 240, 84, dark ? '#FFFFFF' : '#F58CA8')}
  <path d="M174 258 Q 200 292 226 258" fill="none" stroke="${dark ? '#FFFFFF' : INK}" stroke-width="9" stroke-linecap="round" ${
    dark ? 'stroke-opacity="0.92"' : ''
  }/>
  <path d="M116 128 Q 150 96 194 104" fill="none" stroke="#FFFFFF" stroke-width="13" stroke-linecap="round" opacity="0.55"/>`;
}

/* ------------------------------------------------------------------ numbers */

const COUNT_COLORS = ['#E8402A', '#F5883A', '#F7C331', '#5FB65B', '#3D8EDB', '#8E6BC4', '#F2739F', '#9B6A45', '#3B3A3E', '#F2A03D'];

// A friendly fruit dot to count: one per number.
function countDots(n) {
  const perRow = Math.min(4, Math.max(1, Math.ceil(n / 2)));
  const rows = Math.ceil(n / perRow);
  const spots = [];
  for (let i = 0; i < n; i++) {
    const row = Math.floor(i / perRow);
    const inRow = Math.min(perRow, n - row * perRow);
    const col = i - row * perRow;
    const x = 500 + (col - (inRow - 1) / 2) * 108;
    const y = 700 + (row - (rows - 1) / 2) * 106;
    spots.push(
      `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">
        <circle r="30" fill="${COUNT_COLORS[i % COUNT_COLORS.length]}"/>
        <circle r="30" fill="none" stroke="${INK}" stroke-width="5" opacity="0.8"/>
        <path d="M-9 30 Q 0 46 9 30" fill="none" stroke="#5FB65B" stroke-width="7" stroke-linecap="round"/>
      </g>`,
    );
  }
  return spots.join('');
}

/* -------------------------------------------------------------- deck extras */

// Centered star for the card back (fits the 400x400 box around 200,200).
function starBadge(color = '#F7C331') {
  return `<path d="M200 46 L 231 128 L 320 132 L 253 188 L 274 274 L 200 228 L 126 274 L 147 188 L 80 132 L 169 128 Z" fill="${color}" stroke="#FFFFFF" stroke-width="14" stroke-linejoin="round"/>
  <circle cx="172" cy="150" r="9" fill="#2E2A3B"/>
  <circle cx="228" cy="150" r="9" fill="#2E2A3B"/>
  <path d="M180 178 Q 200 196 220 178" fill="none" stroke="#2E2A3B" stroke-width="7" stroke-linecap="round"/>`;
}

const ILLUSTRATIONS = {
  animals: ANIMAL_DRAWINGS,
  colorBlob,
  countDots,
  starBadge,
};

module.exports = { ILLUSTRATIONS, INK, ink };
