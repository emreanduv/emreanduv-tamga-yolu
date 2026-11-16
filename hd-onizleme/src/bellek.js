// Bellek ve ışık düzeni (PLAN 7b, telefon performansı).
// - birak(o): sahneden çıkan bir nesnenin geometri/malzeme/dokularını GPU'dan bırakır. Önbellekteki ortak
//   malzemeler (kit.js, harita3d.js) `kalici` ile işaretlidir, bırakılmaz. Harita değiştikçe ve her dövüşten
//   sonra bellek artık şişmez (eskiden her geçişte yüz binlerce köşe GPU'da kalıyordu).
// - Işık havuzu: sahnede her zaman aynı sayıda nokta ışık durur (kullanılmayanın gücü 0). Işık sayısı
//   değişince three.js bütün gölgelendiricileri yeniden derler; telefonda her ocakta/vuruşta takılma olurdu.
import * as THREE from 'three';

export const kalici = (x) => { x.userData.kalici = true; return x; };
const bosalt = (x) => {
  if (!x || x.userData?.kalici) return;
  for (const k of ['map', 'emissiveMap', 'alphaMap']) if (x[k] && !x[k].userData?.kalici) x[k].dispose();
  x.dispose();
};
export function birak(o) {
  if (!o) return;
  o.parent?.remove(o);
  o.traverse((m) => {
    if (m.isPointLight && m.userData.havuz) return;
    if (m.geometry && !m.geometry.userData.kalici) m.geometry.dispose();
    if (m.material) (Array.isArray(m.material) ? m.material : [m.material]).forEach(bosalt);
    if (m.isInstancedMesh) m.dispose();
  });
}

let havuz = [];
export function isikHavuzu(scene, n = 4) {
  havuz = Array.from({ length: n }, () => {
    const l = new THREE.PointLight(0xffffff, 0, 6, 1.6); l.userData.havuz = true; l.userData.bos = true;
    scene.add(l); return l;
  });
}
// boşta bir ışık (yoksa null: ışıksız da olur, takılmasın)
export function isikAl(renk, guc, menzil, pos, sonum = 2) {
  const l = havuz.find((x) => x.userData.bos); if (!l) return null;
  l.userData.bos = false; l.color.set(renk); l.intensity = guc; l.distance = menzil; l.decay = sonum;
  if (pos) l.position.copy(pos);
  return l;
}
export function isikBirak(l) { if (l) { l.intensity = 0; l.userData.bos = true; } }
