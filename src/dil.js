/* Dil: oyun Türkçe yazılır; İngilizce seçilince ekrana çıkan her metin burada çevrilir.
   Sözlük (dil-en.json) kaynaktaki metinlerden çıkarılır: düz metinler birebir,
   ${...} içeren şablonlar {0}, {1} yer tutucularıyla desen olarak eşlenir; yer tutucuya düşen parça da çevrilir. */
import EN from './dil-en.json';

const ANAHTAR = 'tamga-yolu-dil';
let dil = 'tr';
try { dil = localStorage.getItem(ANAHTAR) || ((navigator.language || '').toLowerCase().startsWith('tr') ? 'tr' : 'en'); } catch { /* */ }

export const dilAl = () => dil;
export function dilAyarla(d) {
  dil = d; onbellek.clear();
  try { localStorage.setItem(ANAHTAR, d); } catch { /* */ }
  try { document.documentElement.lang = d; } catch { /* */ }
  for (const f of dinleyici) f(d);
}
const dinleyici = [];
export const dilDegisince = (f) => dinleyici.push(f);

const kesin = new Map();
const desen = [];
const kac = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
for (const [k, v] of Object.entries(EN)) {
  if (!/\{\d\}/.test(k)) { kesin.set(k, v); continue; }
  const sabit = k.replace(/\{\d\}/g, '');
  if (!sabit.trim()) continue;
  const parca = k.split(/(\{\d\})/);
  let re = '^', sira = [];
  parca.forEach((p, i) => {
    const m = /^\{(\d)\}$/.exec(p);
    if (!m) { re += kac(p); return; }
    sira.push(+m[1]);
    re += /^\{\d\}$/.test(parca[i + 2] || '') && parca[i + 1] === '' ? '([\\s\\S]*?)' : '([\\s\\S]*)';
  });
  desen.push({ re: new RegExp(re + '$'), en: v, sira, uzun: sabit.length });
}
desen.sort((a, b) => b.uzun - a.uzun);

const onbellek = new Map();
function cevir(s) {
  if (kesin.has(s)) return kesin.get(s);
  const sayi = /^(\d+ ×? ?)(.+)$/.exec(s);
  if (sayi && kesin.has(sayi[2])) return sayi[1] + kesin.get(sayi[2]);
  // Listelerde adın yanına eklenenler: "•DÖVÜŞ" (okunmamış), "KEMENT 200" / "KEMENT ×3" (dükkân), "KARSAK :S12" (ağıl)
  if (s[0] === '•') return '•' + t(s.slice(1));
  const ek = /^(.+?)( ×?\d+| :S\d+)$/.exec(s);
  if (ek && (ek[2][1] === ':' || kesin.has(ek[1]))) return t(ek[1]) + ek[2].replace(':S', ':L');
  for (const d of desen) {
    const x = d.re.exec(s);
    if (!x) continue;
    const deger = {};
    d.sira.forEach((n, i) => { deger[n] = x[i + 1]; });
    return d.en.replace(/\{(\d)\}/g, (_, n) => t(deger[n] ?? ''));
  }
  // Birden çok satırlı metin (ör. rehber kartı "BAŞLIK\ngövde") sözlükte bütün olarak yoksa satır satır çevrilir
  if (s.includes('\n')) return s.split('\n').map((x) => t(x)).join('\n');
  return s;
}
export function t(s) {
  if (dil === 'tr' || typeof s !== 'string' || !s) return s;
  let r = onbellek.get(s);
  if (r === undefined) { r = cevir(s); if (typeof r === 'string') r = r.replace(/İ/g, 'I');   // piksel yazıda İ küçük i gibi görünür; İngilizcede İ yok (İtil → Itil)
    if (onbellek.size > 4000) onbellek.clear(); onbellek.set(s, r); }
  return r;
}
