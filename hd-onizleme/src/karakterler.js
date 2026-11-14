// Karakterler: insan (Temür, Dede Korkut). Yaratıklar kit.js'te.
import * as THREE from 'three';

function mat(c, opt = {}) { return new THREE.MeshStandardMaterial({ color: c, roughness: 0.8, ...opt }); }
function golgeli(g) { g.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g; }

function insan({ kaftan, kusak, sapka, sakal }) {
  const g = new THREE.Group();
  const ten = mat(0xe8b98a);
  const bacakS = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.75, 0.24), mat(0x3a2a1c)); bacakS.position.set(-0.14, 0.38, 0);
  const bacakD = bacakS.clone(); bacakD.position.x = 0.14;
  const govde = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.42, 0.95, 12), mat(kaftan)); govde.position.y = 1.2;
  const etek = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.5, 0.4, 12), mat(kaftan)); etek.position.y = 0.72;
  const kus = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.1, 12), mat(kusak)); kus.position.y = 0.95;
  const kolS = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.6, 4, 8), mat(kaftan)); kolS.position.set(-0.4, 1.25, 0); kolS.rotation.z = 0.15;
  const kolD = kolS.clone(); kolD.position.x = 0.4; kolD.rotation.z = -0.15;
  const bas = new THREE.Mesh(new THREE.SphereGeometry(0.26, 16, 12), ten); bas.position.y = 1.92;
  const gozS = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 4), mat(0x1a120a)); gozS.position.set(-0.09, 1.95, 0.23);
  const gozD = gozS.clone(); gozD.position.x = 0.09;
  g.add(bacakS, bacakD, govde, etek, kus, kolS, kolD, bas, gozS, gozD);
  if (sapka) {
    const kurk = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.08, 8, 16), mat(0x5a4030, { roughness: 1 })); kurk.rotation.x = Math.PI / 2; kurk.position.y = 2.08;
    const tepe = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.4, 12), mat(sapka)); tepe.position.y = 2.3;
    g.add(kurk, tepe);
  }
  if (sakal) {
    const s = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.75, 10), mat(0xf4f2ec)); s.rotation.x = Math.PI; s.position.set(0, 1.55, 0.16);
    const sac = new THREE.Mesh(new THREE.SphereGeometry(0.27, 16, 12, 0, 6.283, 0, 1.4), mat(0xf4f2ec)); sac.position.y = 1.95;
    const kopuz = new THREE.Group();
    const k1 = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 8), mat(0x8a5a2e)); k1.scale.set(1, 1.3, 0.5);
    const k2 = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.7, 0.05), mat(0x6b4423)); k2.position.y = 0.45;
    kopuz.add(k1, k2); kopuz.position.set(0.32, 1.1, 0.3); kopuz.rotation.z = -0.5;
    g.add(s, sac, kopuz);
  }
  g.userData = { bacakS, bacakD, kolS, kolD };
  return golgeli(g);
}

export { mat, golgeli, insan };
