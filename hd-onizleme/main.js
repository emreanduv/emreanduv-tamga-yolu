// Tamga Yolu · HD önizleme (three.js). Bir Mr. Anduv! yapımıdır.
// Giriş noktası: modülleri bağlar, döngüyü ve açılış ekranını kurar.
import * as THREE from 'three';
import { renderer, scene, camera, zaman } from './src/sahne.js';
import { etkilesim, obaGuncelle } from './src/oba.js';
import { T, dilAyarla } from './src/dil.js';
import { oyun, $ } from './src/durum.js';
import { aBasinca } from './src/giris.js';
import { soyle, ilerle, diyalogAcik } from './src/diyalog.js';
import { temur, korkut, yuru, yoldas } from './src/oyuncu.js';
import { karsilasma, savasAnim } from './src/savas.js';
import { kamera } from './src/kamera.js';
import './src/xr.js';

aBasinca(() => {
  if (diyalogAcik()) { ilerle(); return; }
  if (oyun.durum !== 'dunya') return;
  for (const it of etkilesim) {
    if (it.nesne.position.distanceTo(temur.position) < it.yaricap + 0.8) { oyun.durum = 'konusma'; soyle(it.soz()).then(() => { oyun.durum = 'dunya'; }); return; }
  }
});

const saat = new THREE.Clock();
renderer.setAnimationLoop(() => {
  const dt = Math.min(saat.getDelta(), 0.05), t = saat.elapsedTime;
  zaman.value = t;
  yuru(dt, karsilasma); yoldas(dt, t); savasAnim(dt, t); kamera(dt);
  obaGuncelle(t);
  korkut.rotation.z = Math.sin(t * 1.3) * 0.02; // Dede Korkut hafifçe sallanır
  renderer.render(scene, camera);
});

// ---------- açılış ----------
function baslikGoster() {
  $('dilSec').style.display = 'none'; $('baslik').style.display = 'block';
  $('altYazi').textContent = T().alt; $('basla').textContent = T().basla; $('ipucu').textContent = T().ipucu;
}
document.querySelectorAll('[data-dil]').forEach((b) => b.addEventListener('click', () => { dilAyarla(b.dataset.dil); baslikGoster(); }));
$('basla').addEventListener('click', () => { $('perde').style.display = 'none'; oyun.durum = 'dunya'; });
addEventListener('resize', () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });
