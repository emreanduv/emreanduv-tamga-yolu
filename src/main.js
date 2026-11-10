import '@fontsource/press-start-2p';
import { hazirla } from './grafik.js';
import { baslat, dokunmaBagla, G } from './motor.js';
import { DilSecimi } from './dilsecim.js';
import { bulutBaslat } from './bulut.js';
import { ANAHTAR } from './durum.js';
import { dilDegisince, dilAl } from './dil.js';
import { D, kaydet } from './durum.js';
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
import { YARATIK, yeniYoldas, hesapla } from './veri.js';
import { Dunya } from './dunya.js';
import { savas } from './savas.js';
import { muzik, muzikBilgi } from './ses.js';

async function ac() {
  try { await document.fonts.load('8px "Press Start 2P"', 'ĞŞİığşçöüÇÖÜ'); } catch (e) { /* yazı tipi yedeği */ }
  hazirla();
  dokunmaBagla();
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
  window.__G = G; window.__D = D; window.__T = { muzik, muzikBilgi, HARITA, YARATIK, Dunya, savas, yeniYoldas, hesapla, kaydet };
}
ac();
