// Köprü: klasik motor.js'in yerine (yalnız klasik hikâye dosyaları için; bkz. araclar/klasik-kopru.js).
// G.soyle → HD diyalog kutusu, G.sor / G.secim → HD menüsü, G.karart / G.ac → perde, G.bekle → kare (60/sn).
// Klasik dosyaların kendi sahneleri (bölüm sonu ekranı gibi) G.ekle ile gelir: guncelle() her karede çağrılır,
// tam ekran (opak) olanlar klasik piksel çizimiyle (grafik.js) üstteki tuvale çizilir.
import { t } from '../../../src/dil.js';
import { soyle } from '../diyalog.js';
import { menuAc } from '../menu.js';
import { $ } from '../durum.js';

export const OLCEK = 3;
export const GIRIS = { basildi: {}, tutuluyor: {} };
export function dokunmaBagla() {}
export function baslat() {}

// Klasik metni HD kutusuna: önce çeviri (klasik sözlük), konuşanın adı kalın, satır sonları korunur.
export function html(metin) {
  const s = t(String(metin)).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const a = s.match(/^([^:\n]{2,28}):\s([\s\S]*)$/);
  const g = (x) => x.replace(/\n/g, '<br>');
  return a && a[1] === a[1].toUpperCase() ? `<b>${g(a[1])}:</b> ${g(a[2])}` : g(s);
}

let karanlik = 0, gecis = 0;
function perde(v) { karanlik = Math.max(0, Math.min(1, v)); const p = $('karart'); if (p) p.style.opacity = karanlik; }
const kare = (n) => new Promise((r) => setTimeout(r, Math.max(0, n) * 1000 / 60));

export const G = {
  sahneler: [],
  kare: 0,
  get karanlik() { return karanlik; },
  set karanlik(v) { perde(v); },
  ekle(s) { this.sahneler.push(s); s.gir && s.gir(); return s; },
  cikar(s) { const i = this.sahneler.indexOf(s); if (i >= 0) this.sahneler.splice(i, 1); },
  ust() { return this.sahneler[this.sahneler.length - 1]; },
  degistir(s) { this.sahneler = []; this.ekle(s); },
  bekle: kare,
  // Perde geçişleri: yenisi başlayınca eskisi bırakır (iki geçiş birbirini sonsuza dek itmesin).
  // Geçiş sürerken oyuncu yürümez (klasikte de perde sahnesi dünyanın üstündedir).
  soluyor: false,
  async karart(hiz = 0.1) { const n = ++gecis; this.soluyor = true; while (karanlik < 1 && n === gecis) { perde(karanlik + hiz); await kare(1); } if (n === gecis) this.soluyor = false; },
  async ac(hiz = 0.1) { const n = ++gecis; this.soluyor = true; while (karanlik > 0 && n === gecis) { perde(karanlik - hiz); await kare(1); } if (n === gecis) this.soluyor = false; },
  soyle(metin) { return soyle([html(metin)]); },
  async sor(metin, secenekler) {
    const d = $('diyalog'); d.innerHTML = html(metin); d.style.display = 'block';
    const i = await menuAc(null, secenekler.map((s) => ({ html: t(s) })), { sutun: secenekler.length > 3 ? 1 : secenekler.length, iptal: true });
    d.style.display = 'none';
    return i < 0 ? secenekler.length - 1 : i;
  },
  async secim(secenekler, x, y, iptal = true) {
    const i = await menuAc(null, secenekler.map((s) => ({ html: t(s) })), { sutun: 1, iptal });
    return i < 0 && iptal ? secenekler.length - 1 : i;
  },
};

// Klasik sahneleri işlet (ana döngüden her karede). A basılınca bir karelik GIRIS.basildi.a.
let birikim = 0, tuval = null;
export const klasikSahneVar = () => G.sahneler.some((s) => s.guncelle && !s.hdCizme);
export function klasikA() { if (!klasikSahneVar()) return false; GIRIS.basildi.a = true; return true; }
export function klasikTick(dt, ciz) {
  birikim += dt;
  while (birikim > 1 / 60) {
    birikim -= 1 / 60; G.kare++;
    for (const s of [...G.sahneler]) { try { s.guncelle && s.guncelle(); } catch (e) { console.error(e); G.cikar(s); } }
    GIRIS.basildi = {};
  }
  // tam ekran klasik sahne: piksel çizim (ölçek 1, CSS ile büyütülür)
  const ust = [...G.sahneler].reverse().find((s) => s.opak && s.ciz && !s.hdCizme);
  const el = $('klasikEkran');
  if (!ust) { if (el && el.style.display !== 'none') { el.style.display = 'none'; document.body.classList.remove('klasikTam'); } return; }
  if (el.style.display !== 'block') { el.style.display = 'block'; document.body.classList.add('klasikTam'); el.onclick = () => { GIRIS.basildi.a = true; }; } // dokununca A
  tuval ??= el.getContext('2d');
  try { ciz(ust, tuval); } catch (e) { console.error(e); }
}
