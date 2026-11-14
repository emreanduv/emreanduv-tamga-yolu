// Oba: otağlar, tuğ, ocak, kıvılcımlar ve konuşulabilen nesneler.
import * as THREE from 'three';
import { scene, yukseklik, obaNesneleri } from './sahne.js';
import { T } from './dil.js';

const keceMat = new THREE.MeshStandardMaterial({ color: 0xf1e8d6, roughness: 0.95 });
const kirmizi = new THREE.MeshStandardMaterial({ color: 0xa8322a, roughness: 0.8 });
const ahsap = new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.9 });
const altin = new THREE.MeshStandardMaterial({ color: 0xe0a83a, metalness: 0.6, roughness: 0.35 });
const etkilesim = [];
function otag(x, z, r, buyuk) {
  const g = new THREE.Group(); const y = yukseklik(x, z);
  const h = r * 0.75;
  const govde = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 24, 1, true), keceMat); govde.position.y = h / 2;
  const cati = new THREE.Mesh(new THREE.ConeGeometry(r * 1.05, r * 0.7, 24), keceMat); cati.position.y = h + r * 0.35;
  const serit = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.01, r * 1.01, h * 0.12, 24, 1, true), kirmizi); serit.position.y = h * 0.62;
  const serit2 = serit.clone(); serit2.position.y = h * 0.2;
  const tunduk = new THREE.Mesh(new THREE.TorusGeometry(r * 0.18, r * 0.04, 8, 16), ahsap); tunduk.rotation.x = Math.PI / 2; tunduk.position.y = h + r * 0.62;
  const kapi = new THREE.Mesh(new THREE.BoxGeometry(r * 0.45, h * 0.75, 0.15), kirmizi); kapi.position.set(0, h * 0.37, r);
  const kapiCerceve = new THREE.Mesh(new THREE.BoxGeometry(r * 0.55, h * 0.85, 0.1), altin); kapiCerceve.position.set(0, h * 0.42, r - 0.04);
  [govde, cati, serit, serit2, tunduk, kapi, kapiCerceve].forEach((m) => { m.castShadow = true; m.receiveShadow = true; g.add(m); });
  if (buyuk) {
    const sanc = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3, 6), ahsap); sanc.position.y = h + r * 0.7 + 1.2; g.add(sanc);
    const bayrak = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1, 8, 4), new THREE.MeshStandardMaterial({ color: 0x3f7fb5, side: THREE.DoubleSide })); bayrak.position.set(0.8, h + r * 0.7 + 2.2, 0); g.add(bayrak); bayraklar.push(bayrak);
  }
  g.position.set(x, y - 0.05, z);
  g.lookAt(0, y, 0);
  scene.add(g); obaNesneleri.push(g);
  return g;
}
const bayraklar = [];
const otaglar = [[-14, -6, 4.2, true], [-6, -15, 3.2], [8, -14, 3.4], [15, -3, 3], [-15, 8, 3.3], [5, 15, 3.1]];
otaglar.forEach(([x, z, r, b]) => otag(x, z, r, b));

// tuğ: direk, at kılı püskül ve tamga
const tug = new THREE.Group();
{
  const direk = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 7, 8), ahsap); direk.position.y = 3.5;
  const tepe = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 8), altin); tepe.position.y = 7.1;
  const puskul = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.6, 12, 1, true), new THREE.MeshStandardMaterial({ color: 0xece6da, roughness: 1, side: THREE.DoubleSide })); puskul.position.y = 6.1; puskul.rotation.x = Math.PI;
  const bay = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.2, 10, 4), new THREE.MeshStandardMaterial({ color: 0xa8322a, side: THREE.DoubleSide })); bay.position.set(0.95, 5, 0); bayraklar.push(bay);
  [direk, tepe, puskul, bay].forEach((m) => { m.castShadow = true; tug.add(m); });
  tug.position.set(3, yukseklik(3, -4), -4); scene.add(tug); obaNesneleri.push(tug);
  etkilesim.push({ nesne: tug, yaricap: 2.4, soz: () => [T().tug] });
}
// ocak ve ateş
const ocak = new THREE.Group();
const atesIsik = new THREE.PointLight(0xff8a3a, 6, 14, 1.6);
{
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * 6.283; const t = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28), new THREE.MeshStandardMaterial({ color: 0x77736a, flatShading: true }));
    t.position.set(Math.cos(a) * 0.9, 0.12, Math.sin(a) * 0.9); t.castShadow = true; ocak.add(t);
  }
  for (let i = 0; i < 4; i++) { const o = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.3, 6), ahsap); o.rotation.z = Math.PI / 2; o.rotation.y = i * 0.8; o.position.y = 0.15; ocak.add(o); }
  atesIsik.position.y = 1; ocak.add(atesIsik);
  ocak.position.set(-2, yukseklik(-2, 3), 3); scene.add(ocak); obaNesneleri.push(ocak);
  etkilesim.push({ nesne: ocak, yaricap: 2.2, soz: () => [T().ates] });
}
const kivilcim = [];
for (let i = 0; i < 26; i++) {
  const k = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 4), new THREE.MeshBasicMaterial({ color: i % 2 ? 0xffb347 : 0xff6a2a, transparent: true }));
  k.userData = { ofs: Math.random() * 3, hiz: 0.6 + Math.random() * 0.8, x: (Math.random() - 0.5) * 0.6, z: (Math.random() - 0.5) * 0.6 };
  ocak.add(k); kivilcim.push(k);
}

export function obaGuncelle(t) {
  // bayraklar dalgalansın
  for (const b of bayraklar) { const p = b.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) + 0.9; p.setZ(i, Math.sin(t * 4 + x * 3) * 0.12 * x); } p.needsUpdate = true; }
  // ateş
  atesIsik.intensity = 5 + Math.sin(t * 13) * 1.2 + Math.sin(t * 7.3) * 0.8;
  kivilcim.forEach((k) => { const u = k.userData, f = (t * u.hiz + u.ofs) % 2; k.position.set(u.x * (1 + f), 0.3 + f * 1.4, u.z * (1 + f)); k.material.opacity = 1 - f / 2; k.scale.setScalar(1 - f * 0.4); });
}
export { otaglar, etkilesim, bayraklar };
