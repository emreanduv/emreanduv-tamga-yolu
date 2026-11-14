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
import { temur, korkut, bozboru, yuru, yoldas } from './src/oyuncu.js';
import { karsilasma, savasAnim, savasA } from './src/savas.js';
import { kamera } from './src/kamera.js';
import { bitigAcik, bitigKapat, bitigKaydir, bitigGuncelle, bitigKisayol } from './src/bitig.js';
import { HARITA, haritaDegis, aktifHarita } from './src/harita3d.js';
import { obaNesneleri } from './src/sahne.js';
import { cevir } from './src/dil.js';

// ---------- klasik haritalar 3D (PLAN 4. adım) ----------
// Geçişler ve kapılar klasik oyundaki gibi: kapı karosuna basınca içeri, içerideki çıkış karosundan
// (e) geldiğin kapının önüne, harita kenarındaki geçiş karolarından komşu haritaya.
let donus = null, sonKaro = '';
const ROT = { asagi: 0, yukari: Math.PI, sol: -Math.PI / 2, sag: Math.PI / 2 };
function haritaGir(ad, tx, ty, yon = 'asagi') {
  const H = haritaDegis(ad, etkilesim); if (!H) return;
  obaNesneleri.forEach((o) => { o.visible = false; }); korkut.visible = false;
  const [wx, wz] = H.dunya(tx, ty);
  temur.position.set(wx, H.yer(wx, wz), wz); temur.rotation.y = ROT[yon] ?? 0;
  bozboru.position.set(wx - Math.sin(temur.rotation.y) * 1.6, 0, wz - Math.cos(temur.rotation.y) * 1.6);
  sonKaro = `${tx},${ty}`;
  const b = $('bolge'); b.textContent = cevir(H.h.ad || ''); b.style.opacity = H.h.ad ? 1 : 0; clearTimeout(b._z); b._z = setTimeout(() => { b.style.opacity = 0; }, 2200);
}
function haritaAdim() {
  const H = aktifHarita(); if (!H || oyun.durum !== 'dunya') return;
  const [x, y] = H.karoOf(temur.position.x, temur.position.z), k = `${x},${y}`;
  if (k === sonKaro) return; sonKaro = k;
  const kapi = H.kapilar[k];
  if (kapi && HARITA[kapi.hedef]) { donus = { ad: H.ad, x, y: y + 1 }; haritaGir(kapi.hedef, kapi.hx, kapi.hy, 'yukari'); return; }
  if (H.karo(x, y) === 'e' && donus) { const d = donus; donus = null; haritaGir(d.ad, d.x, d.y, 'asagi'); return; }
  const g = (H.h.gecis || []).find((g) => g.x === x && g.y === y);
  if (g && HARITA[g.hedef]) { if (g.donus) donus = { ad: g.donus.harita, x: g.donus.x, y: g.donus.y }; haritaGir(g.hedef, g.hx ?? x, g.hy, g.yon || 'asagi'); }
}

aBasinca(() => {
  if (bitigAcik()) { bitigKaydir(1); return; }
  if (menuAcik()) { menuA(); return; }
  if (savasA()) return;
  if (diyalogAcik()) { ilerle(); return; }
  if (oyun.durum !== 'dunya') return;
  for (const it of etkilesim) {
    if (!it.nesne.visible) continue; // gizli önizleme nesneleri (klasik haritadayken oba)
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
  obaGuncelle(t); haritaAdim(); aktifHarita()?.guncelle(t);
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
  // deneme kısayolu: #harita=akOba ya da #harita=kayinYolu,10,20 (klasik haritanın 3D hâli)
  const hm = location.hash.match(/^#harita=(\w+)(?:,(\d+),(\d+))?/);
  if (hm && HARITA[hm[1]]) {
    const h = HARITA[hm[1]];
    let tx = hm[2] != null ? +hm[2] : Math.floor(h.karo[0].length / 2), ty = hm[3] != null ? +hm[3] : Math.floor(h.karo.length / 2);
    haritaGir(hm[1], tx, ty, 'asagi');
  }
});
addEventListener('resize', () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });
