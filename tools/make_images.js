// Generates the question / reveal illustrations in ../img as SVG.
// Run: node tools/make_images.js
'use strict';
const fs = require('fs');
const path = require('path');
const OUT = path.join(__dirname, '..', 'img');

const W = 1600, H = 900;
const FONT = "Kanit, 'Leelawadee UI', Tahoma, sans-serif";
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function frame(inner, { reveal = false } = {}) {
  const g1 = reveal ? '#063a2a' : '#0a1838', g2 = reveal ? '#0d6b4a' : '#123a7a';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs>
 <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${g1}"/><stop offset="1" stop-color="${g2}"/></linearGradient>
 <radialGradient id="glow" cx=".5" cy=".45" r=".55"><stop offset="0" stop-color="#ffffff" stop-opacity=".16"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>
</defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/>
<rect width="${W}" height="${H}" fill="url(#glow)"/>
<g opacity=".08" fill="none" stroke="#fff" stroke-width="3">
 <path d="M0 760 Q200 720 400 760 T800 760 T1200 760 T1600 760"/>
 <path d="M0 810 Q200 770 400 810 T800 810 T1200 810 T1600 810"/>
 <path d="M0 860 Q200 820 400 860 T800 860 T1200 860 T1600 860"/>
</g>
<g>${['#F5B700', '#1E9BE0', '#EC4899', '#1F9D55'].map((c, i) => `<rect x="${i * 400}" y="0" width="400" height="14" fill="${c}"/>`).join('')}</g>
${inner}
</svg>`;
}

// ---------- motifs (drawn around a centre point) ----------
const M = {
  calendar: (x, y) => `<g transform="translate(${x - 190} ${y - 190})">
    <rect x="0" y="30" width="380" height="350" rx="34" fill="#fff"/>
    <rect x="0" y="30" width="380" height="100" rx="34" fill="#e5484d"/><rect x="0" y="96" width="380" height="34" fill="#e5484d"/>
    <rect x="80" y="0" width="34" height="80" rx="17" fill="#cfd6e4"/><rect x="266" y="0" width="34" height="80" rx="17" fill="#cfd6e4"/>
    ${[0, 1, 2, 3].map(r => [0, 1, 2, 3, 4].map(c => `<rect x="${32 + c * 66}" y="${158 + r * 54}" width="46" height="36" rx="8" fill="#e3e8f2"/>`).join('')).join('')}
  </g>`,
  ship: (x, y) => `<g transform="translate(${x - 330} ${y - 120})">
    <path d="M0 150 L660 150 L600 250 L60 250 Z" fill="#e5484d"/>
    <rect x="20" y="120" width="620" height="40" fill="#f2f4f8"/>
    ${[0, 1, 2, 3].map(i => `<path d="M${90 + i * 120} 125 a55 55 0 0 1 110 0 Z" fill="#fff" stroke="#cfd6e4" stroke-width="4"/>`).join('')}
    <rect x="560" y="40" width="70" height="85" rx="6" fill="#f2f4f8"/><rect x="575" y="58" width="40" height="14" rx="3" fill="#1E9BE0"/>
    <rect x="590" y="10" width="14" height="34" fill="#cfd6e4"/>
    <path d="M-40 262 Q60 240 160 262 T360 262 T560 262 T760 262" stroke="#7fc8ff" stroke-width="10" fill="none" opacity=".7"/>
  </g>`,
  tank: (x, y) => `<g transform="translate(${x - 220} ${y - 200})">
    <ellipse cx="220" cy="80" rx="220" ry="60" fill="#f2f4f8"/>
    <rect x="0" y="80" width="440" height="270" fill="#e3e8f2"/>
    <ellipse cx="220" cy="350" rx="220" ry="60" fill="#cfd6e4"/>
    <rect x="0" y="80" width="440" height="270" fill="#fff" opacity=".35"/>
    <path d="M70 330 L70 110" stroke="#F5B700" stroke-width="10"/>
    ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M70 ${320 - i * 36} l34 -18" stroke="#F5B700" stroke-width="8"/>`).join('')}
    <rect x="200" y="190" width="160" height="60" rx="12" fill="#0B63CE"/><text x="280" y="232" font-family="${FONT}" font-size="34" font-weight="700" fill="#fff" text-anchor="middle">LNG</text>
  </g>`,
  thermo: (x, y) => `<g transform="translate(${x - 70} ${y - 230})">
    <rect x="35" y="0" width="70" height="360" rx="35" fill="#fff"/>
    <circle cx="70" cy="390" r="70" fill="#fff"/>
    <rect x="52" y="200" width="36" height="190" rx="18" fill="#1E9BE0"/><circle cx="70" cy="390" r="52" fill="#1E9BE0"/>
    ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="112" y="${30 + i * 50}" width="${i % 2 ? 28 : 44}" height="8" rx="4" fill="#fff" opacity=".8"/>`).join('')}
    <text x="-170" y="110" font-family="${FONT}" font-size="80" fill="#bfe6ff">❄</text>
  </g>`,
  shrink: (x, y) => `<g transform="translate(${x - 380} ${y - 170})">
    <rect x="0" y="0" width="340" height="340" rx="30" fill="#9fd4ff" opacity=".35" stroke="#bfe6ff" stroke-width="6" stroke-dasharray="18 12"/>
    <text x="170" y="195" font-family="${FONT}" font-size="54" font-weight="700" fill="#fff" text-anchor="middle">ก๊าซ</text>
    <path d="M390 170 L520 170" stroke="#fff" stroke-width="16" stroke-linecap="round"/><path d="M500 130 L550 170 L500 210" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="610" y="125" width="90" height="90" rx="12" fill="#1E9BE0"/>
    <text x="655" y="250" font-family="${FONT}" font-size="36" font-weight="700" fill="#fff" text-anchor="middle">LNG</text>
  </g>`,
  molecule: (x, y) => `<g transform="translate(${x} ${y})">
    ${[[-170, -120], [170, -120], [-150, 150], [160, 140]].map(([a, b]) => `<line x1="0" y1="0" x2="${a}" y2="${b}" stroke="#fff" stroke-width="18"/>`).join('')}
    <circle r="105" fill="#334155" stroke="#fff" stroke-width="8"/>
    <text y="30" font-family="${FONT}" font-size="90" font-weight="700" fill="#fff" text-anchor="middle">C</text>
    ${[[-170, -120], [170, -120], [-150, 150], [160, 140]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="62" fill="#fff"/><text x="${a}" y="${b + 24}" font-family="${FONT}" font-size="64" font-weight="700" fill="#0a1838" text-anchor="middle">H</text>`).join('')}
  </g>`,
  sign: (x, y) => `<g transform="translate(${x - 260} ${y - 220})">
    <rect x="245" y="40" width="30" height="420" rx="8" fill="#cfd6e4"/>
    <path d="M40 60 L470 60 L520 120 L470 180 L40 180 Z" fill="#1F9D55"/>
    <text x="270" y="142" font-family="${FONT}" font-size="64" font-weight="700" fill="#fff" text-anchor="middle">LMPT2</text>
    <path d="M480 230 L50 230 L0 290 L50 350 L480 350 Z" fill="#F5B700"/>
    <text x="250" y="312" font-family="${FONT}" font-size="64" font-weight="700" fill="#2a1f00" text-anchor="middle">? ? ?</text>
  </g>`,
  handshake: (x, y) => `<g transform="translate(${x} ${y})">
    <circle cx="-150" cy="0" r="190" fill="#1E9BE0" opacity=".85"/>
    <circle cx="150" cy="0" r="190" fill="#F5B700" opacity=".85"/>
    <text x="-200" y="20" font-family="${FONT}" font-size="58" font-weight="700" fill="#fff" text-anchor="middle">PTTLNG</text>
    <text x="210" y="40" font-family="${FONT}" font-size="120" font-weight="800" fill="#2a1f00" text-anchor="middle">?</text>
    <text x="0" y="16" font-family="${FONT}" font-size="64" font-weight="800" fill="#fff" text-anchor="middle">+</text>
  </g>`,
  gauge: (x, y) => `<g transform="translate(${x} ${y + 120})">
    <path d="M-300 0 A300 300 0 0 1 300 0" fill="none" stroke="#ffffff" stroke-opacity=".2" stroke-width="60"/>
    <path d="M-300 0 A300 300 0 0 1 212 -212" fill="none" stroke="#1E9BE0" stroke-width="60"/>
    <line x1="0" y1="0" x2="190" y2="-190" stroke="#fff" stroke-width="16" stroke-linecap="round"/>
    <circle r="30" fill="#fff"/>
    <text y="90" font-family="${FONT}" font-size="54" font-weight="700" fill="#fff" text-anchor="middle">MTPA</text>
  </g>`,
  pin: (x, y) => `<g transform="translate(${x - 110} ${y - 200})">
    <path d="M110 400 C40 280 0 210 0 120 A110 110 0 0 1 220 120 C220 210 180 280 110 400 Z" fill="#e5484d"/>
    <circle cx="110" cy="118" r="48" fill="#fff"/>
  </g>`,
};

function qImg(n, motif, topic) {
  return frame(`
<text x="80" y="110" font-family="${FONT}" font-size="44" font-weight="700" fill="#fff" opacity=".85">ข้อ ${n}</text>
<text x="${W - 80}" y="110" font-family="${FONT}" font-size="40" fill="#cfe3ff" text-anchor="end">${esc(topic)}</text>
${M[motif](W / 2, 470)}
<circle cx="${W - 220}" cy="700" r="110" fill="#fff"/><text x="${W - 220}" y="745" font-family="${FONT}" font-size="140" font-weight="800" fill="#0B63CE" text-anchor="middle">?</text>`);
}
function aImg(n, big, caption, motif) {
  const size = big.length > 14 ? 120 : big.length > 9 ? 150 : big.length > 6 ? 190 : 240;
  return frame(`
<text x="80" y="110" font-family="${FONT}" font-size="44" font-weight="700" fill="#fff" opacity=".85">เฉลยข้อ ${n}</text>
<g transform="translate(${W - 170} 95)"><circle r="56" fill="#22c55e"/><path d="M-26 2 L-6 24 L30 -20" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></g>
${motif ? `<g opacity=".18">${M[motif](W / 2, 470)}</g>` : ''}
<text x="${W / 2}" y="${470 + size * 0.35}" font-family="${FONT}" font-size="${size}" font-weight="800" fill="#fff" text-anchor="middle">${esc(big)}</text>
<text x="${W / 2}" y="740" font-family="${FONT}" font-size="54" fill="#d6ffe9" text-anchor="middle">${esc(caption)}</text>`, { reveal: true });
}

// n, question motif, topic label, reveal big text, reveal caption
const SET = [
  [1, 'calendar', 'จุดเริ่มต้น', '2547', 'ก่อตั้ง 30 ส.ค. 2547'],
  [2, null, '', '', ''], // uses photo img/terminal.jpg
  [3, 'ship', 'เรือลำแรก', '2011', 'LMPT1 รับ LNG ลำแรก มิ.ย. 2554'],
  [4, 'ship', 'มาจากไหน?', 'กาตาร์', 'Qatargas · เรือ Golar Viking'],
  [5, 'gauge', 'LMPT1', '11.5', 'ล้านตัน/ปี (5 → 10 → 11.5)'],
  [6, 'sign', 'ชื่อเดิม', 'หนองแฟบ', 'Nong Fab → Map Ta Phut Terminal 2'],
  [7, 'gauge', 'LMPT2', '7.5', 'ล้านตัน/ปี'],
  [8, 'tank', 'ถัง LNG ของ LMPT2', '250,000', 'ลูกบาศก์เมตร/ถัง · มี 2 ถัง'],
  [9, 'handshake', 'พันธมิตร LMPT2', 'กฟผ.', 'PTTLNG + กฟผ. = PE LNG'],
  [10, 'ship', 'LMPT2 เปิดรับเรือ', '2022', 'เรือลำแรก มิ.ย. 2565 จากกาตาร์'],
  [11, 'thermo', 'เย็นแค่ไหน?', '−162°C', 'จุดที่ก๊าซธรรมชาติกลายเป็นของเหลว'],
  [12, 'shrink', 'เล็กลงกี่เท่า?', '600×', 'ปริมาตรลดลง ~600 เท่า ขนส่งทางเรือได้'],
  [13, 'molecule', 'ส่วนประกอบหลัก', 'มีเทน', 'CH₄ · Methane'],
];

for (const [n, motif, topic, big, cap] of SET) {
  const id = String(n).padStart(2, '0');
  if (motif) fs.writeFileSync(path.join(OUT, `q${id}.svg`), qImg(n, motif, topic));
  if (big) fs.writeFileSync(path.join(OUT, `a${id}.svg`), aImg(n, big, cap, motif));
}
fs.writeFileSync(path.join(OUT, 'a02.svg'), aImg(2, 'มาบตาพุด', 'นิคมอุตสาหกรรมมาบตาพุด จ.ระยอง', 'pin'));

// ---------- practice question (game 1) ----------
fs.writeFileSync(path.join(OUT, 'q00.svg'), frame(`
<text x="80" y="110" font-family="${FONT}" font-size="44" font-weight="700" fill="#F5B700">ข้อซ้อม · ไม่คิดคะแนน</text>
<g transform="translate(800 440)">${['#F5B700', '#1E9BE0', '#EC4899', '#1F9D55'].map((c, i) => `<circle cx="${(i - 1.5) * 230}" cy="0" r="95" fill="${c}"/>`).join('')}</g>
<text x="800" y="680" font-family="${FONT}" font-size="64" font-weight="800" fill="#fff" text-anchor="middle">งานกีฬาสีครั้งนี้ชื่ออะไร?</text>`));
fs.writeFileSync(path.join(OUT, 'a00.svg'), aImg(0, 'LNG BURI GAME 2026', 'ข้อซ้อมไม่คิดคะแนน · ข้อต่อไปนับจริง!', null).replace('เฉลยข้อ 0', 'เฉลยข้อซ้อม'));

// ---------- practice faces (game 2): cartoon faces, no real people ----------
function face(color, label) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800" width="800" height="800">
<rect width="800" height="800" fill="#0c1c44"/>
<circle cx="400" cy="400" r="300" fill="${color}"/>
<ellipse cx="300" cy="340" rx="38" ry="52" fill="#1b1b1b"/><ellipse cx="500" cy="340" rx="38" ry="52" fill="#1b1b1b"/>
<circle cx="312" cy="322" r="12" fill="#fff"/><circle cx="512" cy="322" r="12" fill="#fff"/>
<path d="M270 480 Q400 590 530 480" fill="none" stroke="#1b1b1b" stroke-width="26" stroke-linecap="round"/>
<circle cx="230" cy="450" r="34" fill="#ff6b8a" opacity=".45"/><circle cx="570" cy="450" r="34" fill="#ff6b8a" opacity=".45"/>
<text x="400" y="770" font-family="${FONT}" font-size="54" font-weight="700" fill="#fff" text-anchor="middle">${esc(label)}</text>
</svg>`;
}
fs.writeFileSync(path.join(OUT, 'f-yellow.svg'), face('#F5B700', 'น้องเหลือง'));
fs.writeFileSync(path.join(OUT, 'f-blue.svg'), face('#1E9BE0', 'น้องฟ้า'));
fs.writeFileSync(path.join(OUT, 'f-mix.svg'), face('#1F9D55', '?'));
console.log('ok', fs.readdirSync(OUT).length, 'files');
