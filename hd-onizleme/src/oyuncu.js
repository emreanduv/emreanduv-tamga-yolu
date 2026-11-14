// Oyuncu (Temür), yoldaşı Bozbörü ve Dede Korkut; yürüyüş, yoldaş takibi, uzun otta karşılaşma.
import * as THREE from 'three';
import { scene, yukseklik, UZUN } from './sahne.js';
import { otaglar, etkilesim } from './oba.js';
import { insan } from './karakterler.js';
import { yaratikModel } from './kit.js';
import { T, M } from './dil.js';
import { takimIyilestir } from './takim.js';
import { oyun } from './durum.js';
import { yonOku } from './giris.js';
import { vrde, vrYon } from './xr.js';
import { aktifHarita } from './harita3d.js';

export const temur = insan({ kaftan: 0xa8322a, kusak: 0xe0a83a, sapka: 0x2f5f8f });
temur.position.set(0, 0, 6); scene.add(temur);
export const bozboru = yaratikModel('bozboru'); bozboru.position.set(-1.6, 0, 7); scene.add(bozboru);
export const korkut = insan({ kaftan: 0xefe9dc, kusak: 0x7a5230, sakal: true });
korkut.position.set(-9.5, yukseklik(-9.5, -2.8), -2.8); korkut.lookAt(0, korkut.position.y, 6); scene.add(korkut);
etkilesim.push({ nesne: korkut, yaricap: 2.4, soz: () => { takimIyilestir(); return [...T().korkut, M().korkutSifa]; } });

let adimFazi = 0;
const sonKonum = new THREE.Vector3();
export function yuru(dt, karsilasma) {
  let { x, z } = yonOku();
  if (vrde()) ({ x, z } = vrYon(x, z));
  const l = Math.hypot(x, z);
  const hiz = 5.2;
  if (l > 0.12 && oyun.durum === 'dunya') {
    x /= Math.max(1, l); z /= Math.max(1, l);
    const nx = temur.position.x + x * hiz * dt, nz = temur.position.z + z * hiz * dt;
    const H = aktifHarita();
    if (H) {
      // klasik haritada karo karo engel (eksen eksen kayarak); önündeki karoya 0,45 birim payla bakılır
      const bos = (px, pz, dy) => { const [tx, ty] = H.karoOf(px, pz); return H.gecilir(tx, ty, dy); };
      if (bos(nx + Math.sign(x) * 0.45, temur.position.z, 0)) temur.position.x = nx;
      if (bos(temur.position.x, nz + Math.sign(z) * 0.45, z)) temur.position.z = nz;
    } else if (Math.hypot(nx, nz) < 85 && !otaglar.some(([ox, oz, r]) => Math.hypot(nx - ox, nz - oz) < r + 0.5)) { temur.position.x = nx; temur.position.z = nz; }
    temur.rotation.y = Math.atan2(x, z);
    adimFazi += dt * 10;
  } else adimFazi *= 0.85;
  temur.position.y = yukseklik(temur.position.x, temur.position.z);
  const u = temur.userData, s = Math.sin(adimFazi) * 0.6;
  u.bacakS.rotation.x = s; u.bacakD.rotation.x = -s; u.kolS.rotation.x = -s * 0.8; u.kolD.rotation.x = s * 0.8;

  // uzun otta karşılaşma (klasik haritada '"' karosu ve haritanın yabani listesi)
  const H = aktifHarita();
  const otta = H ? (H.h.yabani && H.karo(...H.karoOf(temur.position.x, temur.position.z)) === '"') : Math.hypot(temur.position.x - UZUN.x, temur.position.z - UZUN.z) < UZUN.r;
  if (oyun.durum === 'dunya' && otta && l > 0.12) {
    if (temur.position.distanceTo(sonKonum) > 1.2) {
      sonKonum.copy(temur.position);
      if (performance.now() - oyun.sonKarsilasma > 4000 && Math.random() < 0.22) karsilasma();
    }
  }
}

export function yoldas(dt, t) {
  if (oyun.savas) return;
  const hedef = temur.position.clone().add(new THREE.Vector3(Math.sin(temur.rotation.y + 2.4) * 1.8, 0, Math.cos(temur.rotation.y + 2.4) * 1.8));
  const fark = hedef.sub(bozboru.position); fark.y = 0;
  const d = fark.length(), u = bozboru.userData;
  if (d > 0.3) {
    bozboru.position.addScaledVector(fark.normalize(), Math.min(d, dt * (d > 3 ? 7 : 4.5)));
    bozboru.rotation.y = Math.atan2(-fark.z, fark.x);
    u.ayak.forEach((a, i) => { a.rotation.z = Math.sin(t * 14 + (i % 2 ? Math.PI : 0) + (i > 1 ? 1 : 0)) * 0.5; });
  } else u.ayak.forEach((a) => { a.rotation.z *= 0.8; });
  bozboru.position.y = yukseklik(bozboru.position.x, bozboru.position.z);
  u.kuyruk.rotation.x = Math.sin(t * 6) * 0.25;
  if (u.anim) u.anim(t); // nefes, baş, kulak
}
