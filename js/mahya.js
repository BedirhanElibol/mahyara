// Kandille yazı: src/ui/Mahya.tsx ve src/ui/Gok.tsx çizimlerinin düz JavaScript karşılığı.
// Hem site açılışı hem magaza/gorsel betiği bunu kullanır.
const TEMEL = {
  A: '01110 10001 10001 11111 10001 10001 10001', B: '11110 10001 10001 11110 10001 10001 11110', D: '11110 10001 10001 10001 10001 10001 11110', E: '11111 10000 10000 11110 10000 10000 11111',
  G: '01110 10001 10000 10111 10001 10001 01110', H: '10001 10001 10001 11111 10001 10001 10001', I: '1 1 1 1 1 1 1', L: '1000 1000 1000 1000 1000 1000 1111', M: '10001 11011 10101 10101 10001 10001 10001',
  N: '10001 11001 10101 10101 10011 10001 10001', O: '01110 10001 10001 10001 10001 10001 01110', R: '11110 10001 10001 11110 10100 10010 10001', S: '01111 10000 10000 01110 00001 00001 11110',
  T: '11111 00100 00100 00100 00100 00100 00100', U: '10001 10001 10001 10001 10001 10001 01110', Y: '10001 10001 01010 00100 00100 00100 00100', Z: '11111 00001 00010 00100 01000 10000 11111',
  0: '01110 10001 10001 10001 10001 10001 01110', 1: '010 110 010 010 010 010 111', 2: '01110 10001 00001 00110 01000 10000 11111', 3: '11110 00001 00001 01110 00001 00001 11110', 4: '00010 00110 01010 10010 11111 00010 00010',
  5: '11111 10000 11110 00001 00001 10001 01110', 6: '01110 10000 10000 11110 10001 10001 01110', 7: '11111 00001 00010 00100 01000 01000 01000', 8: '01110 10001 10001 01110 10001 10001 01110', 9: '01110 10001 10001 01111 00001 00001 01110',
  ':': '0 0 1 0 1 0 0',
};
/** Yazının sütunları; her sütun yanan satırların listesi */
export function sutunlar(metin) {
  const o = [];
  for (const c of metin) {
    if (c === ' ') { o.push([], [], []); continue; }
    const g = TEMEL[c]?.split(' '); if (!g) continue;
    for (let k = 0; k < g[0].length; k++) o.push(g.flatMap((r, i) => (r[k] === '1' ? [i] : [])));
    o.push([]);
  }
  o.pop(); return o;
}
const y1 = (n) => Math.round(n * 10) / 10;
/** x0-x1 arasına gerili ipten sarkan kandiller. Her sütun ayrı <g>: sallanabilir ve sırayla yanabilir. */
export function mahya({ metin, x0, x1, y, sarkma = 8, tepe, adim = 12, yanik = true, tane = '#FFC861', ip = '#D9C6A0', kalin = 1.6 }) {
  const s = sutunlar(metin), p = Math.min(adim, (x1 - x0 - 50 * (adim / 12)) / Math.max(1, s.length - 1)), bas = (x0 + x1) / 2 - ((s.length - 1) * p) / 2;
  let o = `<path d="M${x0} ${y}Q${(x0 + x1) / 2} ${y + 2 * sarkma} ${x1} ${y}" fill="none" stroke="${ip}" stroke-width="${kalin}"/>`;
  s.forEach((st, i) => {
    if (!st.length) return;
    const x = y1(bas + i * p), u = (x - x0) / (x1 - x0), a = y1(y + 4 * sarkma * u * (1 - u)), d = st.map((r) => `M${x} ${y1(tepe + r * p)}h.01`).join('');
    o += `<g class="sutun" style="--i:${i};--k:${y1(0.72 + 0.28 * Math.sin(i * 1.7))};transform-origin:${x}px ${a}px"><path d="M${x} ${a}V${y1(tepe + st.at(-1) * p)}" stroke="${ip}" stroke-width="${kalin / 2}" opacity=".6"/><g class="isik" stroke="${tane}" stroke-linecap="round">${yanik ? `<path d="${d}" stroke-width="${y1(p * 1.3)}" opacity=".15"/>` : ''}<path d="${d}" stroke-width="${y1(p * 0.72)}"/></g></g>`;
  });
  return o;
}
export const minare = (x, b, t) => { const H = b - t; return `M${x - 6} ${b}V${t + 48}h12V${b}zM${x - 5} ${t + 48}L${x} ${t + 12}l5 36zM${x - 1} ${t + 14}V${t}h2v14zM${x - 10} ${t + 66}h20l-3 8h-14zM${x - 10} ${y1(t + H * 0.52)}h20l-3 8h-14zM${x - 9} ${b}v${y1(-H * 0.24)}l3 -9h6l3 9v${y1(H * 0.24)}z`; };
export const KUBBE = 'M0 0V-8H52V-16H86V-22A24 20 0 0 1 134 -22V-30H140A55 52 0 0 1 250 -30H256V-22A24 20 0 0 1 304 -22V-16H338V-8H390V0ZM193 -80V-96h4v16z';
