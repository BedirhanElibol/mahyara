// Hesap src/core/hesap.ts, sayı okuma src/ui/bicim.ts ile birebir aynıdır. Biri değişirse öbürü de değişmeli.
export const NISAP_GRAM = 80.18;
export const AYAR = { 24: 1, 22: 22 / 24, 18: 18 / 24, 14: 14 / 24 };
const poz = (n) => (Number.isFinite(n) && n > 0 ? n : 0);
export function zekat(z) {
  const f = poz(z.gramFiyat);
  if (!f) return { durum: 'fiyatYok', toplam: 0, nisap: 0, zekat: 0 };
  const has = Object.keys(AYAR).reduce((t, a) => t + poz(z.altin[a]) * AYAR[a], 0);
  const toplam = has * f + poz(z.gumusDeger) + poz(z.nakit) + poz(z.alacak) + poz(z.ticaret) - poz(z.borc), nisap = Math.round(NISAP_GRAM * f * 100) / 100;
  return toplam >= nisap ? { durum: 'nisapUstu', toplam, nisap, zekat: toplam / 40 } : { durum: 'nisapAlti', toplam: Math.max(0, toplam), nisap, zekat: 0 };
}
export function sayiOku(s) {
  let t = s.replace(/[٠-٩۰-۹০-৯]/g, (c) => String(c.charCodeAt(0) - (c <= '٩' ? 0x660 : c <= '۹' ? 0x6f0 : 0x9e6))).replace(/٫/g, '.').replace(/[٬\s'’]/g, '');
  const a = Math.max(t.lastIndexOf('.'), t.lastIndexOf(','));
  if (a >= 0) {
    const ayrac = t[a], ikisi = t.includes('.') && t.includes(','), tek = t.split(ayrac).length === 2, son = t.length - a - 1;
    t = (ikisi && tek) || (tek && son !== 3) || (tek && /^0?[.,]/.test(t)) ? t.slice(0, a).replace(/[.,]/g, '') + '.' + t.slice(a + 1) : t.replace(/[.,]/g, '');
  }
  return /^\d*\.?\d*$/.test(t) && /\d/.test(t) ? Number(t) : NaN;
}

const f = globalThis.document?.querySelector('#zekat');
if (f) {
  const tr = document.documentElement.lang === 'tr', yaz = (n) => new Intl.NumberFormat(tr ? 'tr' : 'en-GB', { maximumFractionDigits: 2 }).format(n), al = (id) => document.getElementById(id);
  const hesapla = () => {
    const n = (k) => sayiOku(f.elements[k].value) || 0;
    for (const e of f.querySelectorAll('input')) { const h = !!e.value && !Number.isFinite(sayiOku(e.value)); e.setAttribute('aria-invalid', h); al(`h-${e.name}`).hidden = !h; }
    const s = zekat({ altin: { 24: n('a24'), 22: n('a22'), 18: n('a18'), 14: n('a14') }, gumusDeger: n('gumus'), nakit: n('nakit'), alacak: n('alacak'), ticaret: n('ticaret'), borc: n('borc'), gramFiyat: n('fiyat') });
    for (const e of f.querySelectorAll('[data-durum]')) e.hidden = e.dataset.durum !== s.durum;
    al('tutar').textContent = yaz(s.zekat); al('nisap').hidden = s.durum === 'fiyatYok'; al('nisap-tutar').textContent = yaz(s.nisap);
  };
  f.addEventListener('input', hesapla); f.addEventListener('submit', (e) => e.preventDefault()); hesapla();
}
