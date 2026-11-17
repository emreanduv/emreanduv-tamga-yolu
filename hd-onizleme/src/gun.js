// Günün saati (PLAN 7c): gök, güneş/ay ışığı, sis ve yıldızlar oyuncunun kendi saatine ve tarihine göre.
// Güneşin yeri gerçek hesapla bulunur (gün dönümüne göre sapma, saat açısı): Kasım'da öğle güneşi alçak,
// akşam 17'ye doğru batar; yazın uzun gün. Enlem/boylam: Türkiye saatindeyse Ankara, değilse saat diliminin ortası.
// Kuzey -z, doğu +x: öğle güneşi güneyden (+z, kameranın arkasından) gelir, kişilerin yüzü aydınlık olur.
// Gece oynanabilir kalır: ay ışığı ve mavi gök ışığı, ocaklar parlar. AYARLAR → IŞIK: GERÇEK SAAT / HEP GÜNDÜZ.
// Deneme: adres sonuna #saat=21 (ya da #saat=6:30).
import * as THREE from 'three';
import { scene, gok, hemi, gunes, ortam, renderer } from './sahne.js';

const ANAHTAR = 'tamgaHD.isik';
let kip = 'saat';
try { kip = localStorage.getItem(ANAHTAR) || 'saat'; } catch (e) { /* */ }
export const isikKipi = () => kip;
export function isikKipiDegis() {
  kip = kip === 'saat' ? 'gunduz' : 'saat';
  try { localStorage.setItem(ANAHTAR, kip); } catch (e) { /* */ }
  gunGuncelle();
}

const R = Math.PI / 180;
// Güneşin yükseliş açısı ve yönü (derece; yön kuzeyden saat yönünde).
export function gunesYeri(tarih) {
  const tz = -tarih.getTimezoneOffset() / 60;
  const enlem = tz === 3 ? 39.9 : 40, boylam = tz === 3 ? 32.9 : tz * 15;
  const yil0 = new Date(tarih.getFullYear(), 0, 0), n = Math.floor((tarih - yil0) / 864e5);
  const sapma = -23.44 * Math.cos(2 * Math.PI * (n + 10) / 365) * R;
  const B = 2 * Math.PI * (n - 81) / 364, zd = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B); // zaman denklemi (dk)
  const saat = tarih.getHours() + tarih.getMinutes() / 60 + (4 * (boylam - tz * 15) + zd) / 60;
  const H = (saat - 12) * 15 * R, f = enlem * R;
  const yuk = Math.asin(Math.sin(f) * Math.sin(sapma) + Math.cos(f) * Math.cos(sapma) * Math.cos(H));
  const az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(f) - Math.tan(sapma) * Math.cos(f)) + Math.PI;
  return { yuk: yuk / R, az: az / R };
}
const yon = (yuk, az, v = new THREE.Vector3()) => v.set(Math.sin(az * R) * Math.cos(yuk * R), Math.sin(yuk * R), -Math.cos(az * R) * Math.cos(yuk * R));

// Güneşin yüksekliğine göre renk durakları (gerçek gökte olduğu gibi: öğle, ikindi, gün batımı, alacakaranlık, gece).
const C = (h) => new THREE.Color(h);
const DURAK = [
  { e: -14, ust: C(0x0b1228), ufuk: C(0x26324e), isik: C(0xa8bce8), ig: 0.85, hg: C(0x8496c8), hy: C(0x34343e), hi: 0.75, sis: C(0x1e2638), poz: 1.3 },
  { e: -6, ust: C(0x1f2b52), ufuk: C(0x7a5a78), isik: C(0x9fb4e0), ig: 0.55, hg: C(0x8a92bc), hy: C(0x3a3238), hi: 0.55, sis: C(0x4a4660), poz: 1.2 },
  { e: 0, ust: C(0x3a5180), ufuk: C(0xf08a4b), isik: C(0xff8a4a), ig: 1.3, hg: C(0xb8aec8), hy: C(0x5a4636), hi: 0.65, sis: C(0xc98a64), poz: 1.1 },
  { e: 8, ust: C(0x45699a), ufuk: C(0xf4c98a), isik: C(0xffc98a), ig: 2.2, hg: C(0xcfe3ff), hy: C(0x6b5a3a), hi: 0.85, sis: C(0xe8c9a0), poz: 1.05 },
  { e: 25, ust: C(0x3f6fa8), ufuk: C(0xe2d6bc), isik: C(0xfff0d8), ig: 2.6, hg: C(0xcfe3ff), hy: C(0x6b5a3a), hi: 0.9, sis: C(0xdccfb4), poz: 1.0 },
];

// yıldızlar: gök küresinin içinde, yalnız açık havada ve gece
const yildiz = (() => {
  const n = 700, p = new Float32Array(n * 3), v = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    v.set(Math.random() * 2 - 1, Math.random() * 0.95 + 0.05, Math.random() * 2 - 1).normalize().multiplyScalar(380);
    p.set([v.x, v.y, v.z], i * 3);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const m = new THREE.PointsMaterial({ color: 0xeef2ff, size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, fog: false });
  const y = new THREE.Points(g, m); y.renderOrder = -1; y.frustumCulled = false; gok.add(y); return y;
})();

const isikYon = new THREE.Vector3(-0.56, 0.42, -0.7).normalize();
let sonDk = -1;
export function gunGuncelle() {
  const m = location.hash.match(/saat=(\d{1,2})(?::(\d{2}))?/);
  const t = new Date();
  if (m) t.setHours(+m[1], +(m[2] || 0), 0, 0);
  const g = kip === 'gunduz' && !m ? { yuk: 32, az: 200 } : gunesYeri(t);
  const e = THREE.MathUtils.clamp(g.yuk, DURAK[0].e, DURAK[DURAK.length - 1].e);
  let i = 0; while (i < DURAK.length - 2 && e > DURAK[i + 1].e) i++;
  const a = DURAK[i], b = DURAK[i + 1], k = THREE.MathUtils.smoothstep(e, a.e, b.e);
  const u = gok.material.uniforms;
  u.ust.value.copy(a.ust).lerp(b.ust, k); u.ufuk.value.copy(a.ufuk).lerp(b.ufuk, k);
  yon(g.yuk, g.az, u.gunes.value);
  const gece = 1 - THREE.MathUtils.smoothstep(g.yuk, -12, -2);
  u.gece.value = gece; yildiz.material.opacity = gece * 0.9;
  yon(42, (g.az + 180) % 360, u.ay.value); // ay: güneşin karşı yanında (ışık yönü olarak sade)
  // gölge veren ışık: gündüz güneş (gölgeler çok uzamasın diye en az 14°), gece ay
  if (g.yuk > -4) yon(Math.max(g.yuk, 14), g.az, isikYon); else isikYon.copy(u.ay.value);
  gunes.color.copy(a.isik).lerp(b.isik, k); gunes.intensity = THREE.MathUtils.lerp(a.ig, b.ig, k);
  hemi.color.copy(a.hg).lerp(b.hg, k); hemi.groundColor.copy(a.hy).lerp(b.hy, k); hemi.intensity = THREE.MathUtils.lerp(a.hi, b.hi, k);
  ortam.sisRenk.copy(a.sis).lerp(b.sis, k);
  if (!ortam.ic) scene.fog.color.copy(ortam.sisRenk);
  renderer.toneMappingExposure = 1.05 * THREE.MathUtils.lerp(a.poz, b.poz, k);
  sonDk = t.getHours() * 60 + t.getMinutes();
  return { ...g, gece };
}
// her karede çağrılır; saat yalnız dakika değişince yeniden hesaplanır
let say = 0;
export function gunKare(dt) {
  say += dt; if (say < 5) return; say = 0;
  const t = new Date(); if (t.getHours() * 60 + t.getMinutes() !== sonDk) gunGuncelle();
}
// gölge veren ışığı oyuncunun çevresine koyar (kamera.js)
export function gunesKonum(hedef) {
  gunes.position.copy(hedef).addScaledVector(isikYon, 70); gunes.target.position.copy(hedef);
}
gunGuncelle();
