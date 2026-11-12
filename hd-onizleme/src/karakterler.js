// Karakterler: insan (Temür, Dede Korkut), kurt (Bozbörü), kazcık.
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

function kurt() {
  const g = new THREE.Group();
  const kurk = mat(0x8d97a6, { roughness: 1 }), acik = mat(0xd8dde4, { roughness: 1 }), koyu = mat(0x3b4250);
  const govde = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.9, 6, 12), kurk); govde.rotation.z = Math.PI / 2; govde.position.y = 0.75;
  const gogus = new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 8), acik); gogus.position.set(0.55, 0.72, 0); gogus.scale.set(0.8, 1, 0.9);
  const bas = new THREE.Group(); bas.position.set(0.85, 1.05, 0);
  const kafa = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.36, 0.38), kurk);
  const burun = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.18, 0.22), acik); burun.position.set(0.3, -0.07, 0);
  const uc = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 4), koyu); uc.position.set(0.46, -0.03, 0);
  const kulakS = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.22, 4), kurk); kulakS.position.set(-0.05, 0.27, -0.12);
  const kulakD = kulakS.clone(); kulakD.position.z = 0.12;
  const gozS = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 4), mat(0xf6d37a, { emissive: 0x6a4a10 })); gozS.position.set(0.18, 0.06, -0.12);
  const gozD = gozS.clone(); gozD.position.z = 0.12;
  bas.add(kafa, burun, uc, kulakS, kulakD, gozS, gozD);
  const kuyruk = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.7, 8), kurk); kuyruk.position.set(-0.82, 0.8, 0); kuyruk.rotation.z = -2.0;
  const ayak = [];
  [[0.42, -0.16], [0.42, 0.16], [-0.42, -0.16], [-0.42, 0.16]].forEach(([x, z]) => {
    const a = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.6, 6), kurk); a.position.set(x, 0.3, z); g.add(a); ayak.push(a);
  });
  g.add(govde, gogus, bas, kuyruk);
  g.userData = { ayak, kuyruk, bas };
  return golgeli(g);
}

function kazcik() {
  const g = new THREE.Group();
  const ak = mat(0xf6f2ea), turuncu = mat(0xf09a3a);
  const govde = new THREE.Mesh(new THREE.SphereGeometry(0.4, 16, 12), ak); govde.scale.set(1.3, 0.9, 1); govde.position.y = 0.6;
  const boyun = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 0.5, 8), ak); boyun.position.set(0.38, 0.95, 0); boyun.rotation.z = -0.3;
  const bas = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), ak); bas.position.set(0.5, 1.22, 0);
  const gaga = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.22, 6), turuncu); gaga.rotation.z = -Math.PI / 2; gaga.position.set(0.7, 1.2, 0);
  const goz = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 4), mat(0x1a120a)); goz.position.set(0.58, 1.27, 0.1);
  const goz2 = goz.clone(); goz2.position.z = -0.1;
  const kanat = new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 8), mat(0xe2ddd2)); kanat.scale.set(1.1, 0.6, 0.4); kanat.position.set(-0.05, 0.7, 0.32);
  const kanat2 = kanat.clone(); kanat2.position.z = -0.32;
  const b1 = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.3, 6), turuncu); b1.position.set(0, 0.15, 0.12);
  const b2 = b1.clone(); b2.position.z = -0.12;
  g.add(govde, boyun, bas, gaga, goz, goz2, kanat, kanat2, b1, b2);
  g.userData = { kanat, kanat2 };
  return golgeli(g);
}

export { mat, golgeli, insan, kurt, kazcik };
