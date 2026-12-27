import { t } from './dil.js';
// Oyun motoru: döngü, giriş (dokunma / klavye / oyun kolu), sahne yığını, diyalog ve seçim kutuları
import { GW, GH, kutu, yaz, ok, sar, GH0, GHR, ghAyarla } from './grafik.js';
import { SES } from './ses.js';
import { NET, tuvalBoyutla, netlikKur } from './netlik.js';

// Eski sabit ölçek (720 px tuval) yerine gerçek piksel ölçeği: NET.S (netlik.js)
export const OLCEK = 3;
let tuvalEl0 = null;
export function tuvaliYenile() { if (tuvalEl0) tuvalBoyutla(tuvalEl0, GW, GHR); }

// ---- GİRİŞ ----
const TUSLAR = ['yukari', 'asagi', 'sol', 'sag', 'a', 'b', 'start'];
const basili = {}, onceki = {};
export const GIRIS = { basildi: {}, tutuluyor: {} };
const KLAVYE = {
  ArrowUp: 'yukari', KeyW: 'yukari', ArrowDown: 'asagi', KeyS: 'asagi', ArrowLeft: 'sol', KeyA: 'sol', ArrowRight: 'sag', KeyD: 'sag',
  KeyZ: 'a', Space: 'a', KeyJ: 'a', KeyX: 'b', Backspace: 'b', KeyK: 'b', Escape: 'b', Enter: 'start', ShiftRight: 'start',
};
const klavye = {}, tik = {};
// Android geri tuşu gibi yerel kaynaklardan gelen tek seferlik basış (G158)
export function sanalBas(t) { tik[t] = true; }
// Çok kısa basışlar iki kare arasında kaybolmasın diye en az bir kare boyunca basılı sayılır
addEventListener('keydown', (e) => { const t = KLAVYE[e.code]; if (t) { klavye[t] = true; if (!e.repeat) tik[t] = true; e.preventDefault(); } });
addEventListener('keyup', (e) => { const t = KLAVYE[e.code]; if (t) { klavye[t] = false; e.preventDefault(); } });
addEventListener('blur', () => { for (const k in klavye) klavye[k] = false; });

const dokunma = {};
export function dokunmaBagla() {
  for (const el of document.querySelectorAll('[data-tus]')) {
    const t = el.dataset.tus;
    const bas = (e) => { e.preventDefault(); dokunma[t] = (dokunma[t] || 0) + 1; tik[t] = true; el.classList.add('basili'); SES.uyandir(); };
    const birak = (e) => { e.preventDefault(); dokunma[t] = 0; el.classList.remove('basili'); };
    el.addEventListener('pointerdown', bas); el.addEventListener('pointerup', birak);
    el.addEventListener('pointercancel', birak); el.addEventListener('pointerleave', birak);
  }
  // Yön haçında parmağı kaydırınca yön değişsin
  const hac = document.getElementById('hac');
  if (hac) {
    const yonBul = (e) => {
      const r = hac.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      if (Math.hypot(dx, dy) < r.width * 0.12) return null;
      return Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'sag' : 'sol') : (dy > 0 ? 'asagi' : 'yukari');
    };
    const temizle = () => { for (const y of ['yukari', 'asagi', 'sol', 'sag']) dokunma['h_' + y] = 0; };
    hac.addEventListener('pointerdown', (e) => { e.preventDefault(); hac.setPointerCapture(e.pointerId); temizle(); const y = yonBul(e); if (y) { dokunma['h_' + y] = 1; tik[y] = true; } SES.uyandir(); });
    hac.addEventListener('pointermove', (e) => { if (!e.buttons && e.pointerType === 'mouse') return; const y = yonBul(e); temizle(); if (y) dokunma['h_' + y] = 1; });
    const bit = (e) => { e.preventDefault(); temizle(); };
    hac.addEventListener('pointerup', bit); hac.addEventListener('pointercancel', bit);
  }
}

// Kopan kol dönünce onu uyandıran basış menüde seçim yapmasın: bütün düğmeler bırakılana kadar kol okunmaz (kopmayı oyun-kolu.js bildirir)
let kolBekle = false;
export function kolBeklet() { kolBekle = true; }

function kolOku() {
  const k = {};
  const pads = navigator.getGamepads ? navigator.getGamepads() : [];
  for (const p of pads) {
    if (!p) continue;
    const b = (i) => p.buttons[i] && p.buttons[i].pressed;
    const ax = p.axes[0] || 0, ay = p.axes[1] || 0;
    if (b(12) || ay < -0.5) k.yukari = true;
    if (b(13) || ay > 0.5) k.asagi = true;
    if (b(14) || ax < -0.5) k.sol = true;
    if (b(15) || ax > 0.5) k.sag = true;
    if (b(0)) k.a = true;
    if (b(1)) k.b = true;
    if (b(9) || b(3)) k.start = true;
  }
  if (kolBekle) { if (Object.keys(k).length) return {}; if ([...pads].some(Boolean)) kolBekle = false; }
  return k;
}

function girisGuncelle() {
  const kol = kolOku();
  for (const t of TUSLAR) {
    basili[t] = !!(klavye[t] || tik[t] || dokunma[t] || dokunma['h_' + t] || kol[t]);
    tik[t] = false;
    GIRIS.basildi[t] = basili[t] && !onceki[t];
    GIRIS.tutuluyor[t] = basili[t];
    onceki[t] = basili[t];
  }
  GIRIS.kolMenu = GIRIS.basildi.start && !!kol.start;   // koldaki Start açtığı menüyü kapatır da; Enter ve ekrandaki MENÜ değişmedi
}

// ---- SAHNE YIĞINI ----
export const G = {
  sahneler: [],
  kare: 0,
  karanlik: 0,
  ekle(s) { this.sahneler.push(s); s.gir && s.gir(); return s; },
  cikar(s) { const i = this.sahneler.indexOf(s); if (i >= 0) this.sahneler.splice(i, 1); },
  ust() { return this.sahneler[this.sahneler.length - 1]; },
  degistir(s) { this.sahneler = []; this.ekle(s); },
  bekle(kare) { return new Promise((r) => { const s = { opak: false, n: kare, guncelle() { if (--this.n <= 0) { G.cikar(this); r(); } }, ciz() {} }; G.ekle(s); }); },
  async karart(hiz = 0.1) { while (this.karanlik < 1) { this.karanlik = Math.min(1, this.karanlik + hiz); await this.bekle(1); } },
  async ac(hiz = 0.1) { while (this.karanlik > 0) { this.karanlik = Math.max(0, this.karanlik - hiz); await this.bekle(1); } },
  // Metin gösterir, A ile sayfa sayfa ilerler
  soyle(metin, ayar = {}) { return new Promise((r) => this.ekle(new Diyalog(metin, r, ayar))); },
  // Metin + seçenek kutusu; seçilen sırayı döndürür (B ve Android geri tuşuyla vazgeçince son seçenek; ayar.vazgec ile başka bir sıra)
  async sor(metin, secenekler, ayar = {}) {
    const d = new Diyalog(metin, () => {}, { tut: true, ...ayar });
    this.ekle(d);
    await d.yazildi;
    const i = await new Promise((r) => this.ekle(new Secim(secenekler, r, ayar.secimX, ayar.secimY, true, ayar.vazgec, ayar.bas)));
    this.cikar(d);
    return i;
  },
  secim(secenekler, x, y, iptal = true, kolKapat = false) { return new Promise((r) => this.ekle(new Secim(secenekler, r, x, y, iptal, undefined, undefined, kolKapat))); },
};

// ---- DİYALOG ----
const HARF = 26;
export class Diyalog {
  constructor(metin, bitti, ayar = {}) {
    this.opak = false;
    this.satirlar = sar(t(metin), HARF);
    this.bitti = bitti; this.ayar = ayar;
    this.sayfa = 0; this.harf = 0;
    this.yazildi = new Promise((r) => (this.yazildiR = r));
  }
  sayfaSatir() { return this.satirlar.slice(this.sayfa * 2, this.sayfa * 2 + 2); }
  guncelle() {
    const toplam = this.sayfaSatir().join('').length;
    const sonSayfa = (this.sayfa + 1) * 2 >= this.satirlar.length;
    if (this.harf < toplam) {
      this.harf += GIRIS.tutuluyor.a || GIRIS.tutuluyor.b ? 4 : 1.5;
      if (this.harf >= toplam && sonSayfa) this.yazildiR();
      return;
    }
    if (this.ayar.tut && sonSayfa) { this.yazildiR(); return; }
    if (this.ayar.otomatik && sonSayfa) { if (++this.sayac > this.ayar.otomatik) this.kapat(); return; }
    if (GIRIS.basildi.a || GIRIS.basildi.b) {
      SES.tik();
      if (sonSayfa) this.kapat();
      else { this.sayfa++; this.harf = 0; }
    }
  }
  kapat() { G.cikar(this); this.bitti(); }
  ciz(ctx) {
    const y = GH - 50;
    kutu(ctx, 0, y, GW, 50);
    let kalan = this.harf;
    this.sayfaSatir().forEach((s, i) => { const p = s.slice(0, Math.max(0, Math.floor(kalan))); kalan -= s.length; yaz(ctx, p, 10, y + 12 + i * 16); });
    const toplam = this.sayfaSatir().join('').length;
    if (this.harf >= toplam && !this.ayar.tut && !this.ayar.otomatik && (G.kare >> 4) % 2) { ctx.save(); ctx.translate(GW - 14, y + 38); ctx.rotate(Math.PI / 2); ok(ctx, -3, -3); ctx.restore(); }
  }
}
Diyalog.prototype.sayac = 0;

// ---- SEÇİM KUTUSU ----
export class Secim {
  constructor(secenekler, bitti, x, y, iptal = true, vazgec = secenekler.length - 1, bas = 0, kolKapat = false) {
    secenekler = secenekler.map(t);
    this.opak = false; this.s = secenekler; this.bitti = bitti; this.i = bas; this.iptal = iptal; this.vazgec = vazgec; this.kolKapat = kolKapat;
    this.w = Math.max(...secenekler.map((s) => s.length)) * 8 + 24;
    // Uzun liste ekrandan taşmasın: biraz uzunsa (mağaza sürümünde Ayarlar) aralık daralır, çok uzunsa (dolu heybeyi satmak) heybe gibi kayar
    const yer = GH0 - 12, n = secenekler.length, dar = Math.floor(yer / n);
    this.ara = dar >= 13 ? Math.min(16, dar) : 16; this.satir = Math.min(n, Math.floor(yer / this.ara)); this.ust = 0;
    this.h = this.satir * this.ara + 12;
    this.x = x ?? GW - this.w; this.y = y ?? GH - 50 - this.h;
  }
  guncelle() {
    if (GIRIS.basildi.yukari) { this.i = (this.i + this.s.length - 1) % this.s.length; SES.tik(); }
    if (GIRIS.basildi.asagi) { this.i = (this.i + 1) % this.s.length; SES.tik(); }
    if (this.i < this.ust) this.ust = this.i; if (this.i >= this.ust + this.satir) this.ust = this.i - this.satir + 1;
    if (GIRIS.basildi.a) { SES.tik(); G.cikar(this); this.bitti(this.i); }
    else if ((GIRIS.basildi.b || (this.kolKapat && GIRIS.kolMenu)) && this.iptal) { SES.tik(); G.cikar(this); this.bitti(this.vazgec); }
  }
  ciz(ctx) {
    kutu(ctx, this.x, this.y, this.w, this.h);
    this.s.slice(this.ust, this.ust + this.satir).forEach((s, i) => yaz(ctx, s, this.x + 16, this.y + 8 + i * this.ara));
    ok(ctx, this.x + 6, this.y + 8 + (this.i - this.ust) * this.ara);
    // yukarıda / aşağıda daha var
    for (const [var_, y, yon] of [[this.ust > 0, this.y + 9, -1], [this.ust + this.satir < this.s.length, this.y + this.h - 9, 1]])
      if (var_) { ctx.save(); ctx.translate(this.x + this.w - 8, y); ctx.rotate(yon * Math.PI / 2); ok(ctx, -2.2, -3.5); ctx.restore(); }
  }
}

// Tek bir çizim/güncelleme hatası oyunu dondurmasın: hata yazılır, döngü sürer
let sonHata = '';
function hataBildir(e) { const m = String(e && e.stack || e); if (m !== sonHata) { sonHata = m; console.error('Tamga Yolu hata:', e); } }

// ---- ANA DÖNGÜ ----
export function baslat(tuvalEl) {
  const ctx = tuvalEl.getContext('2d');
  netlikKur();
  tuvalEl0 = tuvalEl; tuvalBoyutla(tuvalEl, GW, GHR);
  addEventListener('resize', () => { tuvaliYenile(); setTimeout(tuvaliYenile, 250); setTimeout(tuvaliYenile, 900); });
  let son = performance.now(), birikim = 0;
  const ADIM = 1000 / 60;
  function dongu(t) {
    birikim += Math.min(100, t - son); son = t;
    while (birikim >= ADIM) {
      birikim -= ADIM;
      girisGuncelle();
      G.kare++;
      const ust = G.ust();
      if (ust && ust.guncelle) { try { ust.guncelle(); } catch (e) { hataBildir(e); } }
      // Arka planda çalışan sahneler (ör. dünya animasyonu)
      for (const s of G.sahneler) if (s !== ust && s.arkaGuncelle) s.arkaGuncelle();
    }
    const S = NET.S;
    if (Math.abs(tuvalEl.height - GHR * S) > 1.5) tuvalBoyutla(tuvalEl, GW, GHR);   // görüş yüksekliği değiştiyse
    const _his = window.His ? window.His.ofset(4) : { x: 0, y: 0 };   // ortak oyun hissi (G117): savaş vuruşunda yumuşak sarsıntı
    ctx.setTransform(S, 0, 0, S, Math.round(_his.x * S), Math.round(_his.y * S));
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, GW, GHR);
    let bas = 0;
    for (let i = G.sahneler.length - 1; i >= 0; i--) if (G.sahneler[i].opak) { bas = i; break; }
    const ofs = GHR - GH0;
    for (let i = bas; i < G.sahneler.length; i++) {
      const s = G.sahneler[i]; if (!s.ciz) continue;
      try {
      if (ofs <= 0) { s.ciz(ctx); continue; }
      if (s.tamEkran) { ghAyarla(GHR); s.ciz(ctx); ghAyarla(GH0); continue; }   // dünya: uzayan görüşün tamamı
      // 224'e göre dizili ekran: alta hizalı çiz; opaksa üstteki şeridi ekranın kendi zemin rengiyle doldur
      ctx.save(); ctx.translate(0, ofs); s.ciz(ctx); ctx.restore();
      if (s.opak && !s.ustDoldurur) {
        const p = ctx.getImageData(Math.round(2 * S), Math.round((ofs + 2) * S), 1, 1).data;
        ctx.fillStyle = `rgb(${p[0]},${p[1]},${p[2]})`; ctx.fillRect(0, 0, GW, ofs);
      }
      } catch (e) { ctx.restore(); ghAyarla(GH0); hataBildir(e); }
    }
    if (G.karanlik > 0) { ctx.fillStyle = `rgba(0,0,0,${G.karanlik})`; ctx.fillRect(0, 0, GW, GHR); }
    requestAnimationFrame(dongu);
  }
  requestAnimationFrame(dongu);
}
