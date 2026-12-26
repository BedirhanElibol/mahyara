import { APP_STORE, PLAY_STORE } from './ayar.js';

// Mağaza düğmeleri
for (const [ad, u] of [['ios', APP_STORE], ['android', PLAY_STORE]]) for (const a of document.querySelectorAll(`[data-magaza=${ad}]`)) if (u) { a.href = u; a.hidden = false; }
if (APP_STORE || PLAY_STORE) document.querySelectorAll('[data-yakinda]').forEach((e) => e.remove());

// Diyanet takvimine göre sıradaki büyük güne kalan gün (src/core/hicri.ts ile aynı tarihler)
const GUNLER = [['2027-02-08', 'Ramazan', 'Ramadan'], ['2027-03-09', 'Ramazan Bayramı', 'Eid al-Fitr'], ['2027-05-16', 'Kurban Bayramı', 'Eid al-Adha']];
const sayac = document.querySelector('.sayac');
if (sayac) {
  const tr = document.documentElement.lang === 'tr', s = new Date(), bugun = Date.UTC(s.getFullYear(), s.getMonth(), s.getDate());
  const g = GUNLER.map(([t, ...ad]) => ({ t: new Date(t + 'T00:00:00Z'), ad: ad[tr ? 0 : 1] })).find((x) => +x.t > bugun);
  if (g) {
    const n = Math.round((g.t - bugun) / 864e5), tarih = new Intl.DateTimeFormat(tr ? 'tr' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(g.t);
    sayac.textContent = tr ? `${n} gün sonra ${g.ad}. ${tarih}, Diyanet takvimi.` : `${g.ad} in ${n} ${n === 1 ? 'day' : 'days'}. ${tarih}, Diyanet calendar.`; sayac.hidden = false;
  }
}

// Açılış videosu: hareket azaltılmışsa ya da veri tasarrufu açıksa fotoğraf kalır; ekrandan çıkınca durur
const video = document.querySelector('.cami video');
if (video && !navigator.connection?.saveData && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  video.addEventListener('playing', () => video.classList.add('oynuyor'), { once: true });
  new IntersectionObserver(([x]) => { if (x.isIntersecting) video.play().catch(() => {}); else video.pause(); }).observe(video);
}
