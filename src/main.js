import '@fontsource/press-start-2p';
import { hazirla } from './grafik.js';
import { baslat, dokunmaBagla, G } from './motor.js';
import { Baslik } from './baslik.js';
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
  G.degistir(new Baslik());
  // Uygulama arka plana atılınca kaydet (telefonda oyun kapanabilir)
  document.addEventListener('visibilitychange', () => { if (document.hidden && D().takim.length) kaydet(); });
  window.__G = G; window.__D = D; window.__T = { muzik, muzikBilgi, HARITA, YARATIK, Dunya, savas, yeniYoldas, hesapla };
}
ac();
