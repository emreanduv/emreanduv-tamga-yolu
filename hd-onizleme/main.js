// Tamga Yolu · HD önizleme (three.js). Bir Mr. Anduv! yapımıdır.
// Giriş noktası: modülleri bağlar, döngüyü ve açılış ekranını kurar.
import * as THREE from 'three';
import { renderer, scene, camera, zaman, UZUN } from './src/sahne.js';
import { etkilesim, obaGuncelle } from './src/oba.js';
import { T, dilAyarla } from './src/dil.js';
import { oyun, $ } from './src/durum.js';
import { aBasinca, bBasinca } from './src/giris.js';
import { menuAcik, menuA, menuB, menuGuncelle } from './src/menu.js';
import { vrde, vrCubuk } from './src/xr.js';
import './src/vrpanel.js';
import { soyle, ilerle, diyalogAcik } from './src/diyalog.js';
import { temur, korkut, yuru, yoldas } from './src/oyuncu.js';
import { karsilasma, savasAnim, savasA } from './src/savas.js';
import { kamera } from './src/kamera.js';
import { bitigAcik, bitigKapat, bitigKaydir, bitigGuncelle, bitigKisayol } from './src/bitig.js';

aBasinca(() => {
  if (bitigAcik()) { bitigKaydir(1); return; }
  if (menuAcik()) { menuA(); return; }
  if (savasA()) return;
  if (diyalogAcik()) { ilerle(); return; }
  if (oyun.durum !== 'dunya') return;
  for (const it of etkilesim) {
    if (it.nesne.position.distanceTo(temur.position) < it.yaricap + 0.8) { oyun.durum = 'konusma'; soyle(it.soz()).then(() => { oyun.durum = 'dunya'; }); return; }
  }
});

bBasinca(() => { if (bitigAcik()) { bitigKapat(); return; } if (menuAcik()) menuB(); });

const saat = new THREE.Clock();
renderer.setAnimationLoop(() => {
  const dt = Math.min(saat.getDelta(), 0.05), t = saat.elapsedTime;
  zaman.value = t;
  const vc = vrde() ? vrCubuk() : { x: 0, z: 0 };
  menuGuncelle(dt, vc.x, vc.z);
  yuru(dt, karsilasma); yoldas(dt, t); savasAnim(dt, t); kamera(dt);
  obaGuncelle(t);
  bitigGuncelle(dt, t);
  korkut.rotation.z = Math.sin(t * 1.3) * 0.02; // Dede Korkut hafifçe sallanır
  temur.userData.anim(t); korkut.userData.anim(t + 2.1); // nefes, göz kırpma, diz/dirsek
  renderer.render(scene, camera);
});

// ---------- açılış ----------
function baslikGoster() {
  $('dilSec').style.display = 'none'; $('baslik').style.display = 'block';
  $('altYazi').textContent = T().alt; $('basla').textContent = T().basla; $('ipucu').textContent = T().ipucu;
}
document.querySelectorAll('[data-dil]').forEach((b) => b.addEventListener('click', () => { dilAyarla(b.dataset.dil); baslikGoster(); }));
$('basla').addEventListener('click', () => {
  $('perde').style.display = 'none'; oyun.durum = 'dunya';
  if (location.hash.startsWith('#savas')) { temur.position.set(UZUN.x - 4, 0, UZUN.z); setTimeout(karsilasma, 400); } // deneme kısayolu: doğrudan dövüş
  bitigKisayol();
});
addEventListener('resize', () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });
