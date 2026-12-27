import '@fontsource/press-start-2p';
import { hazirla, ekranAyarla, GHR, GW } from './grafik.js';
import { baslat, dokunmaBagla, G, tuvaliYenile, sanalBas, kolBeklet } from './motor.js';
import { DilSecimi } from './dilsecim.js';
import { Baslik } from './baslik.js';
import { bulutBaslat } from './bulut.js';
import { ANAHTAR } from './durum.js';
import { dilDegisince, dilAl } from './dil.js';
import { D, kaydet, kaydiKapat, kayitOzeti } from './durum.js';
import { HARITA } from './haritalar.js';
import './acilis.js';
import './bolum2.js';
import './bolum3.js';
import './bolum4.js';
import './bolum5.js';
import './bolum6.js';
import './bolum7.js';
import './bolum8.js';
import './bolum9.js';
import './bolum10.js';
import './cizim/kadro2d.js';
import './cizim/yoldas2d.js';
import './cizim/karo2d.js';
import './cizim/bina2d.js';
import './cizim/karo2d_ek.js';
import './cizim/bina2d_ek.js';
import './cizim/dusman2d.js';
import './cizim/yaban2d.js';
import './cizim/orman2d.js';
import './cizim/kizilkaya2d.js';
import './cizim/bolum2_2d.js';
import './cizim/bolum3_2d.js';
import './cizim/sugok2d.js';
import './cizim/otuken2d.js';
import './cizim/son2d.js';
import { YARATIK, ESYA, yeniYoldas, hesapla } from './veri.js';
import { Dunya } from './dunya.js';
import { savas } from './savas.js';
import { muzik, muzikBilgi } from './ses.js';

// iCloud ile çakışınca açılan pencerede her kaydın yanında ne olduğu yazar, ilerideki seçili gelir (ortak/esitle.js)
window.ESITLE_OZET = kayitOzeti; window.ESITLE_DIL = dilAl;

// Onaylı klasik kumanda ölçüsü (Kurt Yolu 1.3.5): telefonda dik tutulunca ekran, kumandanın (≈236 px) üstünde kalan
// kutuyu boşluksuz doldurur; görüş yüksekliği 224'ten uzar. Ölçü yerleşim oturunca alınır, cihazda saklanır.
const KG = 236;
function guvenli() {
  const p = document.createElement('div');
  p.style.cssText = 'position:fixed;visibility:hidden;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom) 0';
  document.body.appendChild(p); const c = getComputedStyle(p); const g = { u: parseFloat(c.paddingTop) || 0, a: parseFloat(c.paddingBottom) || 0 }; p.remove();
    // iPhone açılışta güvenli alanı 0 bildirebilir (Legend Heads TestFlight, 21 Kas 2026: çerçeve saatin altına kaydı): gerçek değer saklanır, 0 gelirse saklanan ya da tahmin
    try { const dik = innerHeight > innerWidth, ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || window.Capacitor?.getPlatform?.() === 'ios';
      if (dik && g.u > 0) localStorage.setItem('mranduv-guvenli-ust', String(g.u));
      if (dik && g.u === 0 && ios) { const k = parseFloat(localStorage.getItem('mranduv-guvenli-ust')); g.u = k > 0 ? k : (screen.height >= 812 ? 60 : 20); } } catch (e) { /* */ }
  return g;
}
const telefonDik = () => matchMedia('(pointer: coarse)').matches && innerHeight > innerWidth;
function hesapla_gh() {
  const g = guvenli(), bw = Math.min(innerWidth, 720) - 12 - 18, bh = innerHeight - Math.max(8, g.u + 6) - Math.max(8, g.a) - 18 - KG;
  return Math.round(Math.min(380, Math.max(224, 240 * bh / Math.max(1, bw))));
}
// Tablette (iPad dik) en çok 380 görüş yüksekliği bile ekranı taşırır: çerçeve, kumandanın üstündeki yüksekliğe sığacak kadar daraltılır
function cerceveSigdir() {
  const c = document.getElementById('cerceve'); if (!c) return;
  if (!document.body.classList.contains('dik-telefon')) { c.style.maxWidth = ''; return; }
  const g = guvenli(), h = innerHeight - Math.max(8, g.u + 6) - Math.max(8, g.a) - KG - 18;
  const w = Math.floor(h * GW / GHR) + 14;
  c.style.maxWidth = w < innerWidth - 12 ? w + 'px' : '';
}
// telefon döndürülünce: dikte uzun görüş, yatayda 224 (tuval yeniden boyutlanır, oyun kaldığı yerden sürer)
let sonDik = null;
function yonDegisti() {
  const dik = telefonDik(); if (dik === sonDik) return; sonDik = dik;
  let gh = 224;
  if (dik) { gh = hesapla_gh(); try { const k = +localStorage.getItem('tamga.GH'); if (k >= 224 && k <= 380) gh = k; } catch (e) { /* */ } }
  ekranAyarla(gh);
  document.body.classList.toggle('dik-telefon', dik);
  const e = document.getElementById('ekran'); e.style.aspectRatio = GW + ' / ' + GHR; cerceveSigdir(); tuvaliYenile();
}
addEventListener('resize', () => setTimeout(yonDegisti, 120));
function ekranOlc() {
  sonDik = telefonDik();
  if (!sonDik) return;
  let gh = hesapla_gh();
  try { const k = +localStorage.getItem('tamga.GH'); if (k >= 224 && k <= 380) gh = k; } catch (e) { /* */ }
  ekranAyarla(gh);
  document.body.classList.add('dik-telefon');
  document.getElementById('ekran').style.aspectRatio = GW + ' / ' + GHR;
  cerceveSigdir();
  // yerleşim oturunca gerçek ölçüyle karşılaştır; farklıysa sakla ve (ilk seferde) bir kez yeniden aç
  setTimeout(() => {
    const k = document.getElementById('kontrol'), e = document.getElementById('ekran');
    if (!k || !e) return;
    const fark = k.getBoundingClientRect().height - (KG - 30);
    const r = e.getBoundingClientRect(), yeni = Math.round(Math.min(380, Math.max(224, GW * (r.height + fark) / Math.max(1, r.width))));
    if (Math.abs(yeni - GHR) > 3) {
      try { localStorage.setItem('tamga.GH', String(yeni)); if (!sessionStorage.getItem('tamga.GHy')) { sessionStorage.setItem('tamga.GHy', '1'); location.reload(); } } catch (x) { /* */ }
    }
  }, 900);
}

async function ac() {
  try { await document.fonts.load('8px "Press Start 2P"', 'ĞŞİığşçöüÇÖÜ'); } catch (e) { /* yazı tipi yedeği */ }
  hazirla();
  dokunmaBagla();
  ekranOlc();
  baslat(document.getElementById('ekran'));
  // Telefondaki dokunmatik tuşların ve masaüstü ipucunun dili
  const domDil = (d) => {
    const en = d === 'en';
    const ip = document.getElementById('ipucu');
    if (ip) ip.innerHTML = en ? 'MOVE: ARROWS / WASD · A: Z / SPACE · B: X (HOLD: RUN) · MENU: ENTER<br>GAMEPADS WORK TOO' : 'YÖN: OKLAR / WASD · A: Z / BOŞLUK · B: X (BASILI: KOŞ) · MENÜ: ENTER<br>OYUN KOLU DA ÇALIŞIR';
    const m = document.querySelector('[data-tus="start"]'); if (m) m.textContent = en ? 'MENU' : 'MENÜ';
  };
  dilDegisince(domDil); domDil(dilAl());
  G.degistir(new DilSecimi());
  bulutBaslat(ANAHTAR);
  // Uygulama arka plana atılınca kaydet (telefonda oyun kapanabilir)
  document.addEventListener('visibilitychange', () => { if (document.hidden && D().takim.length) kaydet(); });
  // Tarayıcıda ikinci sekme: ötekinde veriler silinince bu sekme eski yolculuğu geri yazmasın, başlık ekranında DEVAM kalmasın
  addEventListener('storage', (e) => { if ((e.key === ANAHTAR || e.key === null) && e.newValue === null) { kaydiKapat(); location.reload(); } });
  // Android geri tuşu (G158, Testers Community Ara 2026): ana ekranda çıkış onayı, oyunda MENÜ, menüde GERİ.
  // MainActivity geri tuşunda window.mrGeri() çağırır; 'cik' dönerse uygulama kapanır.
  let cikisSoruluyor = false;
  window.mrGeri = () => {
    const u = G.ust();
    if (u instanceof Baslik || u instanceof DilSecimi) {
      if (cikisSoruluyor || (u && u.mesgul)) return 'tamam';
      cikisSoruluyor = true; if (u) u.mesgul = true;
      G.sor('Oyundan çıkılsın mı?', ['HAYIR', 'EVET'], { vazgec: 0 }).then((c) => {
        cikisSoruluyor = false; if (u) u.mesgul = false;
        if (c === 1) { try { if (D().takim.length) kaydet(); } catch (e) { /* */ } if (window.MrAndroid) window.MrAndroid.cik(); }
      });
      return 'tamam';
    }
    if (u instanceof Dunya) { if (!u.kilit) sanalBas('start'); return 'tamam'; }
    sanalBas('b');
    return 'tamam';
  };
  // Oynarken oyun kolu koparsa yolculukta MENÜ açılır (yarım adım bitince, en geç 1 sn içinde); savaş, konuşma ve menü zaten oyuncuyu bekler
  window.kolKoptu = () => { kolBeklet(); const u = G.ust(); if (u instanceof Dunya && !u.kilit) u.kolKoptu = G.kare + 60; };
  window.__G = G; window.__D = D; window.__T = { muzik, muzikBilgi, HARITA, YARATIK, ESYA, Dunya, savas, yeniYoldas, hesapla, kaydet };
}
ac();
