// Dövüş menüleri: dokunmatik (dokun), klavye (oklar + Boşluk/Enter, Esc geri),
// oyun kolu (yön tuşları/çubuk + A, B geri) ve VR kumandası (çubuk + tetik) aynı menüyü gezer.
import { $ } from './durum.js';
import { kolVeCubuk } from './giris.js';
import { SES } from '../../src/ses.js'; // klasik çip sesi: her seçim ve adımda tık

let acik = null; // { ogeler, sutun, secili, r }
export const menuAcik = () => !!acik;

// ogeler: [{ html, renk?, pasif?, genis? }]; geri=true ise sonda GERİ düğmesi (-1 döner);
// iptal=true ise düğme eklenmeden B/Esc -1 döndürür (klasik Secim: B son seçenek, ör. VAZGEÇ/ÇIK)
export function menuAc(baslik, ogeler, { sutun = 2, geri = null, iptal = false } = {}) {
  return new Promise((r) => {
    const tum = geri ? [...ogeler, { html: geri, geri: true, genis: true }] : ogeler;
    acik = { ogeler: tum, sutun, iptal, secili: Math.max(0, tum.findIndex((o) => !o.pasif)), r }; // ilk seçilebilir (ör. bayılan yoldaş değil)
    const m = $('menu');
    m.innerHTML = (baslik ? `<div class="mbaslik">${baslik}</div>` : '') + '<div class="mizgara"></div>';
    const izgara = m.querySelector('.mizgara');
    izgara.style.gridTemplateColumns = `repeat(${sutun}, 1fr)`;
    tum.forEach((o, i) => {
      const b = document.createElement('button');
      b.innerHTML = o.html; if (o.renk) b.style.borderColor = o.renk;
      if (o.pasif) b.classList.add('pasif'); if (o.genis) b.style.gridColumn = '1 / -1'; if (o.geri) b.classList.add('geri');
      b.addEventListener('click', (e) => { e.stopPropagation(); sec(i); });
      izgara.appendChild(b);
    });
    m.style.display = 'block'; isaretle();
  });
}

function isaretle() {
  if (!acik) return;
  $('menu').querySelectorAll('.mizgara button').forEach((b, i) => b.classList.toggle('secili', i === acik.secili));
}
function sec(i) {
  if (!acik) return;
  const o = acik.ogeler[i], r = acik.r;
  acik = null; $('menu').style.display = 'none'; SES.tik();
  r(o.geri ? -1 : i);
}
// VR ışını: düğmenin üstüne gelince işaretle, tetikle seç
export function menuIsaretle(i) { if (acik && i >= 0 && i < acik.ogeler.length && !acik.ogeler[i].pasif && acik.secili !== i) { acik.secili = i; isaretle(); } }
export function menuSecIndex(i) { if (!acik || i < 0 || i >= acik.ogeler.length || acik.ogeler[i].pasif) return false; sec(i); return true; }
export function menuA() { if (acik) sec(acik.secili); }
export function menuB() { if (!acik) return; if (acik.iptal || acik.ogeler.some((o) => o.geri)) { SES.tik(); const r = acik.r; acik = null; $('menu').style.display = 'none'; r(-1); } }

function kaydir(dx, dy) {
  if (!acik) return;
  const n = acik.ogeler.length, s = acik.sutun;
  // geniş (tam satır) son öğe: aşağı inince ona, yukarı çıkınca ızgaraya
  let i = acik.secili;
  if (dy) i = Math.max(0, Math.min(n - 1, i + dy * s));
  if (dy > 0 && i === acik.secili && i < n - 1) i = n - 1;
  if (dx) { const yeni = i + dx; if (Math.floor(yeni / s) === Math.floor(i / s) && yeni >= 0 && yeni < n) i = yeni; }
  if (i !== acik.secili) SES.tik();
  acik.secili = i; isaretle();
}

// Klavye okları ve WASD: her basış bir adım.
addEventListener('keydown', (e) => {
  if (!acik) return;
  const y = { ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0], ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1] }[e.code];
  if (y) { kaydir(y[0], y[1]); e.preventDefault(); }
});

// Her karede: yön girişinin kenarını yakala (tutunca 0,35 sn'de bir tekrar).
let onceki = '', tekrar = 0;
export function menuGuncelle(dt, ekX = 0, ekZ = 0) {
  if (!acik) { onceki = ''; return; }
  let { x, z } = kolVeCubuk(); x += ekX; z += ekZ;
  const yon = Math.abs(x) > 0.5 && Math.abs(x) >= Math.abs(z) ? (x > 0 ? 'R' : 'L') : Math.abs(z) > 0.5 ? (z > 0 ? 'D' : 'U') : '';
  if (yon && (yon !== onceki || (tekrar -= dt) <= 0)) {
    tekrar = yon !== onceki ? 0.35 : 0.18;
    kaydir(yon === 'R' ? 1 : yon === 'L' ? -1 : 0, yon === 'D' ? 1 : yon === 'U' ? -1 : 0);
  }
  onceki = yon;
}
