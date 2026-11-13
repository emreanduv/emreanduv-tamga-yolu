// Dövüş menüleri: dokunmatik (dokun), klavye (oklar + Boşluk/Enter, Esc geri),
// oyun kolu (yön tuşları/çubuk + A, B geri) ve VR kumandası (çubuk + tetik) aynı menüyü gezer.
import { $ } from './durum.js';
import { kolVeCubuk } from './giris.js';

let acik = null; // { ogeler, sutun, secili, r }
export const menuAcik = () => !!acik;

// ogeler: [{ html, renk?, pasif?, genis? }]; geri=true ise sonda GERİ düğmesi (-1 döner)
export function menuAc(baslik, ogeler, { sutun = 2, geri = null } = {}) {
  return new Promise((r) => {
    const tum = geri ? [...ogeler, { html: geri, geri: true, genis: true }] : ogeler;
    acik = { ogeler: tum, sutun, secili: 0, r };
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
  acik = null; $('menu').style.display = 'none';
  r(o.geri ? -1 : i);
}
export function menuA() { if (acik) sec(acik.secili); }
export function menuB() { if (!acik) return; if (acik.ogeler.some((o) => o.geri)) { const r = acik.r; acik = null; $('menu').style.display = 'none'; r(-1); } }

function kaydir(dx, dy) {
  if (!acik) return;
  const n = acik.ogeler.length, s = acik.sutun;
  // geniş (tam satır) son öğe: aşağı inince ona, yukarı çıkınca ızgaraya
  let i = acik.secili;
  if (dy) i = Math.max(0, Math.min(n - 1, i + dy * s));
  if (dy > 0 && i === acik.secili && i < n - 1) i = n - 1;
  if (dx) { const yeni = i + dx; if (Math.floor(yeni / s) === Math.floor(i / s) && yeni >= 0 && yeni < n) i = yeni; }
  acik.secili = i; isaretle();
}

// Klavye okları ve WASD: her basış bir adım.
addEventListener('keydown', (e) => {
  if (!acik) return;
  const k = e.key.toLowerCase();
  const y = { arrowleft: [-1, 0], a: [-1, 0], arrowright: [1, 0], d: [1, 0], arrowup: [0, -1], w: [0, -1], arrowdown: [0, 1], s: [0, 1] }[k];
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
