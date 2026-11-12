// Savaş: uzun otta yabani karşılaşması. Ad, seviye, hamle adları ve tip etkinliği klasik oyunun verisinden.
import * as THREE from 'three';
import { scene, yukseklik } from './sahne.js';
import { kazcik } from './karakterler.js';
import { T, dil } from './dil.js';
import { oyun, $, bekle } from './durum.js';
import { soyle } from './diyalog.js';
import { temur, bozboru } from './oyuncu.js';
import { HAMLE, YARATIK, etki, yeniYoldas, yaratikAdi, hamleAdi } from './klasik.js';

// Önizlemede Bozbörü'nün iki hamlesi (gerçek hamle menüsü 2. adımda).
const HAMLELER = ['isirik', 'gokpence'];

export async function karsilasma() {
  oyun.durum = 'savas';
  const dusman = yeniYoldas('kazcik', 5), biz = yeniYoldas('bozboru', 7);
  const yabani = kazcik();
  const merkez = temur.position.clone();
  const yon = new THREE.Vector3(1, 0, 0);
  yabani.position.copy(merkez).addScaledVector(yon, 4.5); yabani.position.y = yukseklik(yabani.position.x, yabani.position.z);
  yabani.rotation.y = Math.PI; yabani.scale.setScalar(0.01);
  scene.add(yabani);
  bozboru.position.copy(merkez).addScaledVector(yon, 0.5); bozboru.position.z += 0.4; bozboru.rotation.y = 0;
  oyun.savas = { yabani, merkez, can: 1, t: 0, dusman, biz };
  $('adD').innerHTML = `${yaratikAdi('kazcik')} · ${T().sv} ${dusman.lv}`; $('adB').innerHTML = `${yaratikAdi('bozboru')} · ${T().sv} ${biz.lv}`;
  $('barD').style.width = '100%'; $('barB').style.width = '100%';
  $('savas').style.display = 'block'; $('ipucu').style.display = 'none';
  await soyle([T().yabani(yaratikAdi('kazcik')), T().git(yaratikAdi('bozboru'))]);
  hamleGoster(true);
}

function hamleGoster(ac) {
  const h = $('hamleler'); h.style.display = ac ? 'flex' : 'none';
  h.querySelectorAll('button').forEach((b, i) => { b.textContent = hamleAdi(HAMLELER[i]); });
}

$('hamleler').addEventListener('click', async (e) => {
  const b = e.target.closest('button'); const savas = oyun.savas; if (!b || !savas) return;
  hamleGoster(false);
  const i = +b.dataset.h, hid = HAMLELER[i], h = HAMLE[hid];
  const carpan = etki(h.tip, YARATIK.kazcik.t);
  await soyle([T().kullandi(yaratikAdi('bozboru'), hamleAdi(hid))]);
  savas.saldiri = 1; await bekle(600);
  if (h.tip === 'gok') { simsek(); await bekle(200); }
  savas.vurus = 1;
  savas.can -= (i === 1 ? 0.65 : 0.45) * carpan; $('barD').style.width = Math.max(0, savas.can * 100) + '%';
  await bekle(500);
  if (carpan > 1) await soyle([T().etkili]); else if (carpan < 1) await soyle([T().azEtkili]);
  if (savas.can <= 0) {
    savas.bayil = 1; await bekle(700);
    const xp = Math.floor(YARATIK.kazcik.xp * savas.dusman.lv / 7);
    await soyle([T().bayildi(yaratikAdi('kazcik'), yaratikAdi('bozboru'), xp), T().son]);
    scene.remove(savas.yabani); oyun.savas = null;
    $('savas').style.display = 'none'; $('ipucu').style.display = 'block';
    oyun.sonKarsilasma = performance.now(); oyun.durum = 'dunya';
    return;
  }
  const kh = YARATIK.kazcik.h[0][1];
  await soyle([T().kullandi(yaratikAdi('kazcik'), hamleAdi(kh))]); savas.karsi = 1; await bekle(500);
  $('barB').style.width = '82%';
  hamleGoster(true);
});

function simsek() {
  const savas = oyun.savas;
  const pts = []; const a = savas.yabani.position.clone().add(new THREE.Vector3(0, 6, 0));
  for (let i = 0; i <= 8; i++) pts.push(new THREE.Vector3(a.x + (Math.random() - 0.5) * 0.8, a.y - i * 0.7, a.z + (Math.random() - 0.5) * 0.8));
  const obj = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, 0.06, 5), new THREE.MeshBasicMaterial({ color: 0xfff3b0 }));
  scene.add(obj); const l = new THREE.PointLight(0xfff3b0, 30, 12); l.position.copy(savas.yabani.position).y += 2; scene.add(l);
  setTimeout(() => { scene.remove(obj); scene.remove(l); }, 260);
}

export function savasAnim(dt, t) {
  const savas = oyun.savas; if (!savas) return;
  savas.t += dt;
  const y = savas.yabani;
  const s = Math.min(1, savas.t * 2.5); if (!savas.bayil) y.scale.setScalar(s);
  y.userData.kanat.rotation.x = Math.sin(t * 10) * 0.2; y.userData.kanat2.rotation.x = -Math.sin(t * 10) * 0.2;
  const taban = savas.merkez.clone().add(new THREE.Vector3(0.5, 0, 0.4)); taban.y = yukseklik(taban.x, taban.z);
  if (savas.saldiri) { savas.saldiri += dt * 3; const k = Math.sin(Math.min(1, savas.saldiri - 1) * Math.PI); bozboru.position.copy(taban).add(new THREE.Vector3(k * 2.6, Math.abs(k) * 0.6, -0.4 * k)); if (savas.saldiri > 2) savas.saldiri = 0; }
  else bozboru.position.copy(taban);
  bozboru.rotation.y = 0;
  if (savas.vurus) { savas.vurus += dt * 4; y.position.x = savas.merkez.x + 4.5 + Math.sin(savas.vurus * 20) * 0.12 * Math.max(0, 2 - savas.vurus); y.traverse((m) => { if (m.isMesh) m.material.emissive?.setHex(Math.floor(savas.vurus * 8) % 2 ? 0x662222 : 0); }); if (savas.vurus > 2) { savas.vurus = 0; y.traverse((m) => m.isMesh && m.material.emissive?.setHex(0)); } }
  if (savas.karsi) { savas.karsi += dt * 3; const k = Math.sin(Math.min(1, savas.karsi - 1) * Math.PI); y.position.x = savas.merkez.x + 4.5 - k * 2.4; if (savas.karsi > 2) savas.karsi = 0; }
  if (savas.bayil) { savas.bayil += dt; y.scale.setScalar(Math.max(0.01, 1 - savas.bayil)); y.rotation.z = savas.bayil * 1.5; }
}
