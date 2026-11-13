// VR paneli: gözlükte HTML görünmez; diyalog, can kutuları ve dövüş menüsü bakışın önündeki
// bir tuval levhasına yansıtılır. Çubukla gezilir, tetikle seçilir, kavramayla geri.
import * as THREE from 'three';
import { camera } from './sahne.js';
import { $ } from './durum.js';
import { vrde } from './xr.js';

const tuval = document.createElement('canvas'); tuval.width = 1024; tuval.height = 640;
const ctx = tuval.getContext('2d');
const doku = new THREE.CanvasTexture(tuval); doku.colorSpace = THREE.SRGBColorSpace;
const levha = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.625), new THREE.MeshBasicMaterial({ map: doku, transparent: true, depthTest: false }));
levha.position.set(0, -0.28, -1.1); levha.rotation.x = -0.25; levha.renderOrder = 999; levha.visible = false;
camera.add(levha);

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
  levha.visible = !!(savas || dy || mn);
  if (imza === son) return; son = imza;
  ctx.clearRect(0, 0, 1024, 640);
  const kutu = (x, y, w, h) => { ctx.fillStyle = 'rgba(18,13,8,.9)'; ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.fill(); ctx.stroke(); };
  ctx.textBaseline = 'top';
  if (savas) {
    [['D', 10], ['B', 522]].forEach(([k, x]) => {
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
      ctx.beginPath(); ctx.roundRect(x, y, bw, 70, 14); ctx.fill(); ctx.stroke();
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
