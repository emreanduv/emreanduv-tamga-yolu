// VR paneli: gözlükte HTML görünmez; diyalog, can kutuları ve dövüş menüsü bakışın önündeki
// bir tuval levhasına yansıtılır. Levha açılınca başın önüne kurulur ve yerinde durur (başla dönmez; rahatlık);
// baş çok dönerse önüne gelir. Kumanda ışınıyla düğme seçilir (yeni düğmeye geçince kumanda hafifçe titrer), ya da çubukla gezilir; tetikle seçilir, kavramayla geri.
import * as THREE from 'three';
import { camera, dolly } from './sahne.js';
import { $, oyun } from './durum.js';
import { vrde, levhaBagla } from './xr.js';
import { menuIsaretle, menuSecIndex } from './menu.js';

const tuval = document.createElement('canvas'); tuval.width = 1024; tuval.height = 640;
const ctx = tuval.getContext('2d');
const doku = new THREE.CanvasTexture(tuval); doku.colorSpace = THREE.SRGBColorSpace;
const levha = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.625), new THREE.MeshBasicMaterial({ map: doku, transparent: true, depthTest: false }));
levha.rotation.order = 'YXZ'; levha.renderOrder = 999; levha.visible = false;
dolly.add(levha);
let alanlar = []; // çizilen düğmeler: [x, y, w, h] tuval pikseli, sırası menüdeki sırası

// başın önüne kur (dolly içinde): 1,1 m ileride, biraz aşağıda, yüze dönük
function onuneKur() {
  const yon = new THREE.Euler().setFromQuaternion(camera.quaternion, 'YXZ').y;
  // dövüşte daha aşağıda (yoldaşlar ufkun hemen altında, levha onları örtmesin)
  const sv = !!oyun.savas, uzak = sv ? 0.95 : 1.1;
  levha.position.set(camera.position.x - Math.sin(yon) * uzak, camera.position.y - (sv ? 0.62 : 0.3), camera.position.z - Math.cos(yon) * uzak);
  levha.rotation.set(sv ? -0.6 : -0.22, yon, 0);
}
function bakisFarki() {
  const yon = new THREE.Euler().setFromQuaternion(camera.quaternion, 'YXZ').y;
  let f = yon - levha.rotation.y; f = Math.atan2(Math.sin(f), Math.cos(f)); return Math.abs(f);
}

// Kumanda ışını → düğme (xr.js her karede sorar)
levhaBagla((isinci) => {
  if (!levha.visible) return null;
  const v = isinci.intersectObject(levha)[0]; if (!v) return null;
  const px = v.uv.x * 1024, py = (1 - v.uv.y) * 640;
  const i = alanlar.findIndex(([x, y, w, h]) => px >= x && px <= x + w && py >= y && py <= y + h);
  return { i, uzak: v.distance, nokta: v.point };
}, (i) => menuSecIndex(i), (i) => menuIsaretle(i));

const gorunur = (id) => { const e = $(id); return e && e.style.display !== 'none' && e.style.display !== ''; };
function satirlar(metin, en) {
  const k = metin.split(' '), s = []; let a = '';
  for (const w of k) { if (ctx.measureText(a + w).width > en) { s.push(a); a = ''; } a += w + ' '; }
  if (a.trim()) s.push(a); return s;
}
let son = '', sayac = 0;
function ciz() {
  const savas = gorunur('savas'), dy = gorunur('diyalog'), mn = gorunur('menu');
  const dugmeler = mn ? [...$('menu').querySelectorAll('.mizgara button')] : [];
  const imza = [savas && $('adD').innerText, savas && $('adB').innerText, savas && $('barD').style.width, savas && $('barB').style.width,
    dy && $('diyalog').innerText, mn && $('menu').querySelector('.mbaslik')?.innerText, ...dugmeler.map((b) => b.innerText + b.className)].join('|');
  const acil = !!(savas || dy || mn);
  if (acil && (!levha.visible || bakisFarki() > 1.0)) onuneKur();
  levha.visible = acil;
  if (imza === son) return; son = imza;
  ctx.clearRect(0, 0, 1024, 640); alanlar = [];
  const kutu = (x, y, w, h) => { ctx.fillStyle = 'rgba(18,13,8,.9)'; ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.fill(); ctx.stroke(); };
  ctx.textBaseline = 'top';
  if (savas) {
    [['B', 10], ['D', 522]].forEach(([k, x]) => {
      kutu(x, 10, 492, 100); ctx.fillStyle = '#f3e6c8'; ctx.font = 'bold 30px Georgia';
      ctx.fillText($('ad' + k).innerText.split('\n')[0], x + 18, 22);
      ctx.fillStyle = '#3a2a1c'; ctx.fillRect(x + 18, 70, 456, 18);
      ctx.fillStyle = $('bar' + k).style.background || '#7cc05a'; ctx.fillRect(x + 18, 70, 456 * parseFloat($('bar' + k).style.width || '100') / 100, 18);
    });
  }
  let y = 130;
  if (dy) {
    ctx.font = '34px Georgia'; const s = satirlar($('diyalog').innerText, 950);
    kutu(10, y, 1004, 30 + s.length * 44); ctx.fillStyle = '#f3e6c8'; s.forEach((l, i) => ctx.fillText(l, 34, y + 18 + i * 44)); y += 50 + s.length * 44;
  }
  if (mn) {
    const bas = $('menu').querySelector('.mbaslik'); const izg = $('menu').querySelector('.mizgara');
    const sutun = (izg.style.gridTemplateColumns.match(/repeat\((\d+)/) || [0, 1])[1] | 0;
    if (bas) { ctx.font = 'bold 32px Georgia'; ctx.fillStyle = '#f6d37a'; ctx.fillText(bas.innerText, 24, y); y += 46; }
    const w = (1004 - (sutun - 1) * 12) / sutun;
    let col = 0;
    dugmeler.forEach((b) => {
      const genis = b.style.gridColumn; const bw = genis ? 1004 : w; if (genis && col) { col = 0; y += 82; }
      const x = 10 + col * (w + 12);
      ctx.fillStyle = b.classList.contains('secili') ? '#e0a83a' : 'rgba(40,28,16,.95)'; ctx.strokeStyle = b.style.borderColor || '#c9a24a'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.roundRect(x, y, bw, 70, 14); ctx.fill(); ctx.stroke(); alanlar.push([x, y, bw, 70]);
      ctx.globalAlpha = b.classList.contains('pasif') ? 0.45 : 1;
      ctx.fillStyle = b.classList.contains('secili') ? '#1a120a' : '#f3e6c8'; ctx.font = 'bold 30px Georgia';
      ctx.fillText(b.innerText.replace(/\n/g, '  '), x + 16, y + 20, bw - 30); ctx.globalAlpha = 1;
      if (genis) { y += 82; col = 0; } else if (++col >= sutun) { col = 0; y += 82; }
    });
  }
  doku.needsUpdate = true;
}

// Döngü main.js'teki render'dan bağımsız: VR'dayken 10 kez/sn yeniler.
setInterval(() => { if (vrde()) ciz(); else if (levha.visible) levha.visible = false; void sayac; }, 100);
