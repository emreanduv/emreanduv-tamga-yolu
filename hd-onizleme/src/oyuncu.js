// Oyuncu (Temür ya da Aybike, klasik açılıştaki seçim), yoldaşı (takımın ilki) ve önizlemenin Dede Korkut'u.
// Yürüyüş, yoldaş takibi, uzun otta karşılaşma. Oyuncu ve yoldaş birer kap: içindeki model klasik duruma göre değişir.
import { SES } from '../../src/ses.js';
import * as THREE from 'three';
import { scene, yukseklik, UZUN } from './sahne.js';
import { otaglar } from './oba.js';
import { insan } from './karakterler.js';
import { yaratikModel } from './kit.js';
import { birak } from './bellek.js';
import { oyun } from './durum.js';
import { yonOku } from './giris.js';
import { vrde, vrYon, bakisAci } from './xr.js';
import { aktifHarita } from './harita3d.js';
import { D } from '../../src/durum.js';
import { dortAyak, insanZipla } from './yuruyus.js';

// Klasik oyuncu renkleri (src/grafik.js: TEMÜR paleti ve KISI_RENK.aybike)
const OYUNCU = {
  temur: { kaftan: 0xa8322a, kusak: 0xe0a83a, sapka: 0x2f5f8f },
  aybike: { kaftan: 0x2f6f6a, kusak: 0xe0a83a, yaka: 0x3f8f88, sac: 0x2a1a12, sapka: 0x3f8f88 },
};
export const temur = new THREE.Group(); temur.position.set(0, 0, 6); scene.add(temur);
let oyuncuTur = null;
export function oyuncuKur(tur = 'temur') {
  if (tur === oyuncuTur) return; oyuncuTur = tur;
  temur.clear(); const m = insan(OYUNCU[tur] || OYUNCU.temur);
  if (tur === 'aybike') m.scale.setScalar(0.95);
  temur.add(m); temur.userData = m.userData;
}
oyuncuKur('temur');

export const bozboru = new THREE.Group(); bozboru.position.set(-1.6, 0, 7); scene.add(bozboru);
let yoldasTur = null;
const seffaf = { r: 0.5, h: 1, o: 1 }, _c = new THREE.Vector3(), _d = new THREE.Vector3(), _y = new THREE.Vector3();
export function yoldasKur(id) {
  if (id === yoldasTur) return; yoldasTur = id;
  [...bozboru.children].forEach(birak); bozboru.userData = {};
  if (!id) { bozboru.visible = false; return; }
  const m = yaratikModel(id);
  // yoldaşın kendi malzemeleri (önbellektekiler ortak; saydamlık yalnız yoldaşa): Ulu Çınar, Tulpar gibi iri yoldaşlar
  // yokuşta/kuzeye yürürken oyuncuyla kamera arasında kalınca saydamlaşır (yoldasSeffaf)
  m.traverse((o) => { if (o.isMesh && o.material) o.material = Array.isArray(o.material) ? o.material.map((x) => x.clone()) : o.material.clone(); });
  bozboru.add(m); bozboru.userData = m.userData; bozboru.visible = !oyun.savas;
  const b = new THREE.Box3().setFromObject(m), sz = b.getSize(new THREE.Vector3());
  seffaf.r = Math.max(sz.x, sz.z) / 2; seffaf.h = sz.y; seffaf.o = 1;
}
// Kamera → oyuncu çizgisinde yoldaş varsa (önde ve yanal uzaklığı gövdesinden azsa) yumuşakça saydamlaşır.
export function yoldasSeffaf(kam, dt, acik) {
  let hedef = 1;
  if (acik && bozboru.visible) {
    _d.copy(temur.position).y += 1.1; _d.sub(kam); const L = _d.length(); _d.divideScalar(L);
    _y.copy(bozboru.position).y += seffaf.h * 0.5; _y.sub(kam);
    const t = _y.dot(_d);
    if (t > 0 && t < L - 0.4 && _c.copy(_y).addScaledVector(_d, -t).length() < seffaf.r + 0.45 + seffaf.h * 0.25) hedef = 0.32;
  }
  if (seffaf.o === hedef) return;
  const o = seffaf.o + (hedef - seffaf.o) * Math.min(1, dt * 8);
  seffaf.o = Math.abs(o - hedef) < 0.01 ? hedef : o;
  bozboru.traverse((m) => { if (!m.isMesh) return; for (const x of Array.isArray(m.material) ? m.material : [m.material]) { const s = seffaf.o < 1; if (x.transparent !== s) { x.transparent = s; x.needsUpdate = true; } x.opacity = seffaf.o; x.depthWrite = !s; } });
}
yoldasKur('bozboru');

export const korkut = insan({ kaftan: 0xefe9dc, kusak: 0x7a5230, sakal: true });
korkut.visible = false; scene.add(korkut); // önizleme obası kalktı; Dede Korkut artık klasik haritalarda

let adimFazi = 0;
const sonKonum = new THREE.Vector3();
// serbest: oyuncu kendi yürüyebilir mi (akis.js: konuşma/tetik/olay sırasında hayır)
let carpma = 0;
export function yuru(dt, karsilasma, serbest = true) {
  let { x, z } = yonOku();
  if (vrde()) ({ x, z } = vrYon(x, z));
  const l = Math.hypot(x, z);
  const hiz = (D().binekte ? 9 : 5.2) * (vrde() ? 0.62 : 1); // klasik: atla adım 14 yerine 6 kare; VR'da rahatlık için yavaş
  if (l > 0.12 && oyun.durum === 'dunya' && serbest) {
    x /= Math.max(1, l); z /= Math.max(1, l);
    const nx = temur.position.x + x * hiz * dt, nz = temur.position.z + z * hiz * dt;
    const H = aktifHarita();
    if (H) {
      const ox = temur.position.x, oz = temur.position.z;
      // klasik haritada karo karo engel (eksen eksen kayarak); önündeki karoya 0,45 birim payla bakılır
      // önü kapalıysa ve orada yenilmiş bir eğitici duruyorsa klasikteki gibi yol verir (akis.js yolVer)
      const bos = (px, pz, dy, ex, ey) => { const [tx, ty] = H.karoOf(px, pz); const g = H.gecilir(tx, ty, dy); if (!g && H.dis.yolVer) H.dis.yolVer(tx, ty, ex, ey); return g; };
      if (bos(nx + Math.sign(x) * 0.45, temur.position.z, 0, Math.sign(x), 0)) temur.position.x = nx;
      if (bos(temur.position.x, nz + Math.sign(z) * 0.45, z, 0, Math.sign(z))) temur.position.z = nz;
      // klasik: duvara yürüyünce boğuk çarpma sesi (16 karede bir)
      if (temur.position.x === ox && temur.position.z === oz && (carpma -= dt) <= 0) { SES.carpisma(); carpma = 16 / 60; }
    } else if (Math.hypot(nx, nz) < 85 && !otaglar.some(([ox, oz, r]) => Math.hypot(nx - ox, nz - oz) < r + 0.5)) { temur.position.x = nx; temur.position.z = nz; }
    temur.rotation.y = Math.atan2(x, z);
    adimFazi += dt * 10;
  } else { adimFazi *= 0.85; if (vrde() && oyun.durum === 'dunya' && !oyun.savas) temur.rotation.y = bakisAci(); } // VR: konuşma bakılan yöne
  bacak(adimFazi);

  // uzun otta karşılaşma (önizleme alanı; klasik haritalarda akis.js klasik kuralla yapar)
  if (!aktifHarita() && oyun.durum === 'dunya' && serbest && l > 0.12 && Math.hypot(temur.position.x - UZUN.x, temur.position.z - UZUN.z) < UZUN.r) {
    if (temur.position.distanceTo(sonKonum) > 1.2) {
      sonKonum.copy(temur.position);
      if (performance.now() - oyun.sonKarsilasma > 4000 && Math.random() < 0.22) karsilasma();
    }
  }
}
export function bacak(faz) {
  temur.position.y = yukseklik(temur.position.x, temur.position.z);
  const u = temur.userData, s = Math.sin(faz) * 0.6;
  if (!u.bacakS) return;
  u.bacakS.rotation.x = s; u.bacakD.rotation.x = -s; u.kolS.rotation.x = -s * 0.8; u.kolD.rotation.x = s * 0.8;
  if (!D().binekte) temur.position.y += insanZipla(faz); // adımda gövde iner kalkar
}

export function yoldas(dt, t) {
  if (oyun.savas || !bozboru.visible) return;
  const hedef = temur.position.clone().add(new THREE.Vector3(Math.sin(temur.rotation.y + 2.4) * 1.8, 0, Math.cos(temur.rotation.y + 2.4) * 1.8));
  const fark = hedef.sub(bozboru.position); fark.y = 0;
  const d = fark.length(), u = bozboru.userData;
  if (d > 12) bozboru.position.copy(temur.position); // ışınlanınca peşinden
  let adim = 0;
  if (d > 0.3) {
    adim = Math.min(d, dt * (d > 3 ? 7 : 4.5));
    bozboru.position.addScaledVector(fark.normalize(), adim);
    bozboru.rotation.y = Math.atan2(-fark.z, fark.x);
    u.yurus = d > 3 ? 'tiris' : d > 1.2 && u.yurus === 'tiris' ? 'tiris' : 'yuruyus'; // geride kalınca tırısa geçer
  }
  // adım boyu bacak uzunluğuyla orantılı: büyük yoldaş az, küçük yoldaş sık adım atar
  const boy = u.adimBoy || (u.adimBoy = Math.max(0.5, (u.ayak?.[0]?.position.y || 0.35) * 2.6));
  u.faz = ((u.faz || 0) + adim / boy) % 1;
  u.gen = THREE.MathUtils.lerp(u.gen || 0, adim > 0 ? 1 : 0, Math.min(1, dt * 8));
  bozboru.position.y = yukseklik(bozboru.position.x, bozboru.position.z) + dortAyak(bozboru, u.faz, u.yurus || 'yuruyus', u.gen);
  if (u.kuyruk) u.kuyruk.rotation.x = Math.sin(t * 6) * 0.25;
  if (u.anim) u.anim(t); // nefes, baş, kulak
}
