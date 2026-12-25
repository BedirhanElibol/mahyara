import { APP_STORE, PLAY_STORE } from './ayar.js';
import { mahya } from './mahya.js';

// Mağaza düğmeleri
for (const [ad, u] of [['ios', APP_STORE], ['android', PLAY_STORE]]) for (const a of document.querySelectorAll(`[data-magaza=${ad}]`)) if (u) { a.href = u; a.hidden = false; }
if (APP_STORE || PLAY_STORE) document.querySelectorAll('[data-yakinda]').forEach((e) => e.remove());

// Açılıştaki kandiller: Diyanet takvimine göre sıradaki büyük güne kalan gün (src/core/hicri.ts ile aynı tarihler)
const GUNLER = [['2027-02-08', 'Ramazan', 'Ramadan'], ['2027-03-09', 'Ramazan Bayramı', 'Eid al-Fitr'], ['2027-05-16', 'Kurban Bayramı', 'Eid al-Adha']];
const sahne = document.querySelector('#kandiller');
if (sahne) {
  const tr = document.documentElement.lang === 'tr', s = new Date(), bugun = Date.UTC(s.getFullYear(), s.getMonth(), s.getDate());
  const g = GUNLER.map(([t, ...ad]) => ({ t: new Date(t + 'T00:00:00Z'), ad: ad[tr ? 0 : 1] })).find((x) => +x.t > bugun);
  if (g) {
    const n = Math.round((g.t - bugun) / 864e5);
    sahne.innerHTML = mahya({ metin: String(n), x0: 27, x1: 363, y: 62, sarkma: 8, tepe: 84, adim: 13 });
    const tarih = new Intl.DateTimeFormat(tr ? 'tr' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(g.t);
    document.querySelector('#kandil-yazi').textContent = tr ? `${n} gün sonra ${g.ad}. ${tarih}, Diyanet takvimi.` : `${g.ad} in ${n} ${n === 1 ? 'day' : 'days'}. ${tarih}, Diyanet calendar.`;
  }
  // İmleç ya da parmak ipin yanından geçince kandiller sallanır
  const svg = sahne.ownerSVGElement, gok = svg.closest('.gok');
  if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    let a = 0, h = 0, son = null, calis = false;
    const kare = () => { h += -0.05 * a - 0.045 * h; a += h; svg.style.setProperty('--a', `${a.toFixed(2)}deg`); if (Math.abs(a) + Math.abs(h) > 0.02) requestAnimationFrame(kare); else { calis = false; svg.style.setProperty('--a', '0deg'); } };
    gok.addEventListener('pointermove', (e) => { if (son !== null) h = Math.max(-1.6, Math.min(1.6, h - (e.clientX - son) * 0.02)); son = e.clientX; if (!calis) { calis = true; requestAnimationFrame(kare); } });
    gok.addEventListener('pointerleave', () => { son = null; });
  }
}
