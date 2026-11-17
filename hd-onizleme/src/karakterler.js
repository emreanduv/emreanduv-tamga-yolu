// Karakterler: insan (Temür, Dede Korkut). Yaratıklar kit.js'te.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

function mat(c, opt = {}) { return new THREE.MeshStandardMaterial({ color: c, roughness: 0.8, ...opt }); }
function golgeli(g) { g.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } }); return g; }

// İnsan yapım kiti (14 Kasım, Emre: "tahta kol tahta bacaktan daha iyi bir yere"):
// eklemli kol/bacak (omuz-dirsek, kalça-diz), kaftan eteği, yüz (göz akı, bebek, kaş, burun, ağız, kulak),
// börk, sakal/bıyık, çizme. +Z yönüne bakar, ayaklar y=0. Renkler klasik TEMUR paletinden (P).
// userData: bacakS/bacakD/kolS/kolD (yürüyüşte döndürülen eklemler), anim(t) (nefes, göz kırpma, baş).
const yuvarla = (r, w = 12, h = 8) => new THREE.SphereGeometry(r, w, h);
function kapsul(r, boy, m) { const o = new THREE.Mesh(new THREE.CapsuleGeometry(r, boy, 4, 10), m); o.position.y = -boy / 2 - r * 0.3; return o; }
function torna(noktalar, m, seg = 18) { return new THREE.Mesh(new THREE.LatheGeometry(noktalar.map(([x, y]) => new THREE.Vector2(x, y)), seg), m); }

function insan({ kaftan, kusak, sapka, sakal, yaka = 0xe0a83a, salvar = 0x3a2a1c, cizme = 0x5a4030, kurk = 0x6b4423, sac = 0x2a1a10, ten: tenRenk = 0xe8b98a }) {
  const g = new THREE.Group();
  const ten = mat(tenRenk), km = mat(kaftan, { roughness: 0.9 }), ym = mat(yaka, { metalness: 0.3, roughness: 0.5 });
  const sm = mat(salvar), cm = mat(cizme, { roughness: 0.6 }), kara = mat(0x1a120a);
  const KALCA = 0.82, OMUZ = 1.5;
  // --- bacaklar: kalçada dönen grup, dizde ikinci eklem ---
  const bacak = (x) => {
    const kalca = new THREE.Group(); kalca.position.set(x, KALCA, 0);
    kalca.add(kapsul(0.1, 0.3, sm));
    const diz = new THREE.Group(); diz.position.y = -0.42; kalca.add(diz);
    diz.add(kapsul(0.085, 0.22, cm)); // çizme konçu
    const ayak = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.09, 0.3), cm); ayak.position.set(0, -0.37, 0.06); diz.add(ayak);
    const uc = new THREE.Mesh(yuvarla(0.085, 8, 6), cm); uc.scale.set(1, 0.6, 1); uc.position.set(0, -0.38, 0.2); diz.add(uc);
    kalca.userData.diz = diz; g.add(kalca); return kalca;
  };
  const bacakS = bacak(0.13), bacakD = bacak(-0.13);
  // --- gövde: kaftan (torna), etek dizlere iner, önde yaka şeridi ---
  const govde = new THREE.Group(); g.add(govde);
  govde.add(torna([[0.0, 0.5], [0.4, 0.52], [0.43, 0.62], [0.36, 0.9], [0.31, 1.05], [0.36, 1.32], [0.33, 1.5], [0.17, 1.6], [0.0, 1.6]], km));
  const etek = torna([[0.44, 0.5], [0.36, 0.62], [0.0, 0.62]], km); govde.add(etek);
  // yaka: önde iki çapraz şerit ve etek kenarı
  [1, -1].forEach((y) => { const s1 = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.62, 0.04), ym); s1.position.set(y * 0.07, 1.27, 0.31); s1.rotation.z = y * 0.28; s1.rotation.x = -0.12; govde.add(s1); });
  const kenar = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.025, 4, 24), ym); kenar.rotation.x = Math.PI / 2; kenar.position.y = 0.52; govde.add(kenar);
  // kuşak ve tokası
  const kus = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.34, 0.1, 18), mat(kusak)); kus.position.y = 0.98; govde.add(kus);
  const toka = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 0.03), mat(0xe0a83a, { metalness: 0.7, roughness: 0.3 })); toka.position.set(0, 0.98, 0.33); govde.add(toka);
  // --- kollar: omuzda dönen grup, dirsekte hafif bükük, el ---
  const kol = (x) => {
    const omuz = new THREE.Group(); omuz.position.set(x, OMUZ, 0); omuz.rotation.z = x > 0 ? 0.12 : -0.12;
    omuz.add(new THREE.Mesh(yuvarla(0.12, 10, 8), km));
    omuz.add(kapsul(0.09, 0.26, km));
    const dirsek = new THREE.Group(); dirsek.position.y = -0.38; dirsek.rotation.x = -0.25; omuz.add(dirsek);
    dirsek.add(kapsul(0.08, 0.22, km));
    const manset = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.06, 10), ym); manset.position.y = -0.33; dirsek.add(manset);
    const el = new THREE.Mesh(yuvarla(0.075, 10, 8), ten); el.scale.set(0.9, 1.15, 0.8); el.position.y = -0.42; dirsek.add(el);
    omuz.userData.dirsek = dirsek; omuz.userData.el = el; g.add(omuz); return omuz;
  };
  const kolS = kol(0.42), kolD = kol(-0.42);
  // --- baş ---
  const bas = new THREE.Group(); bas.position.y = 1.62; g.add(bas);
  bas.add(new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.12, 10), ten)); // boyun
  const kafa = new THREE.Mesh(yuvarla(0.27, 18, 14), ten); kafa.scale.set(0.95, 1.05, 0.95); kafa.position.y = 0.3; bas.add(kafa);
  [1, -1].forEach((y) => { const k = new THREE.Mesh(yuvarla(0.06, 8, 6), ten); k.scale.set(0.5, 1, 0.8); k.position.set(y * 0.26, 0.29, 0); bas.add(k); });
  const burun = new THREE.Mesh(yuvarla(0.045, 8, 6), ten); burun.scale.set(0.9, 1, 1.1); burun.position.set(0, 0.26, 0.26); bas.add(burun);
  // gözler kendi grubunda (göz kırpınca grup dikeyde ezilir; birleştirilince tek çizim kalır)
  const gozG = new THREE.Group(); gozG.position.y = 0.33; bas.add(gozG);
  [1, -1].forEach((y) => {
    const ak = new THREE.Mesh(yuvarla(0.05, 10, 8), mat(0xf6f2ea)); ak.scale.set(1, 1.15, 0.5); ak.position.set(y * 0.095, 0, 0.235); gozG.add(ak);
    const bebek = new THREE.Mesh(yuvarla(0.03, 8, 6), kara); bebek.position.set(y * 0.095, -0.005, 0.255); gozG.add(bebek);
    const isil = new THREE.Mesh(yuvarla(0.009, 4, 3), mat(0xffffff)); isil.position.set(y * 0.085, 0.01, 0.284); gozG.add(isil);
    const kas = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.022, 0.03), mat(sakal ? 0xf4f2ec : sac)); kas.position.set(y * 0.1, 0.4, 0.24); kas.rotation.z = y * -0.12; bas.add(kas);
  });
  const agiz = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.009, 4, 10, Math.PI), mat(0x7a2a20)); agiz.rotation.z = Math.PI; agiz.position.set(0, 0.2, 0.25); bas.add(agiz);
  // saç (arkada ve yanlarda)
  const sacM = mat(sakal ? 0xf4f2ec : sac, { roughness: 1 });
  const sacK = new THREE.Mesh(new THREE.SphereGeometry(0.285, 18, 12, Math.PI * 0.78, Math.PI * 1.44, 0, Math.PI * 0.6), sacM); sacK.position.y = 0.31; bas.add(sacK); // önde yüz açık kalır (eskiden yorumun içinde kalmış, saç hiç eklenmiyordu)
  if (sapka) { // börk: kürk kenar + sivri tepe + püskül
    const kenarB = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.075, 8, 20), mat(kurk, { roughness: 1 })); kenarB.rotation.x = Math.PI / 2; kenarB.position.y = 0.5; bas.add(kenarB);
    const tepe = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.42, 16), mat(sapka)); tepe.position.y = 0.74; tepe.rotation.z = -0.08; bas.add(tepe);
    const puskul = new THREE.Mesh(yuvarla(0.045, 8, 6), mat(kusak)); puskul.position.set(-0.03, 0.96, 0); bas.add(puskul);
  }
  if (sakal) { // ak sakal, bıyık, takke
    const sk = torna([[0.0, -0.33], [0.06, -0.3], [0.17, -0.05], [0.22, 0.12], [0.0, 0.14]], mat(0xf4f2ec, { roughness: 1 }), 12);
    sk.scale.set(1, 1, 0.7); sk.position.set(0, 0.17, 0.12); bas.add(sk);
    [1, -1].forEach((y) => { const b = new THREE.Mesh(new THREE.CapsuleGeometry(0.025, 0.1, 3, 6), mat(0xf4f2ec)); b.rotation.z = y * 1.1; b.position.set(y * 0.06, 0.215, 0.255); bas.add(b); });
    const takke = new THREE.Mesh(new THREE.SphereGeometry(0.29, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.42), mat(kusak)); takke.position.y = 0.33; bas.add(takke);
    // kopuz sol elde
    const kopuz = new THREE.Group();
    const k1 = new THREE.Mesh(yuvarla(0.17, 12, 8), mat(0x8a5a2e)); k1.scale.set(1, 1.3, 0.45);
    const k2 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.6, 0.04), mat(0x6b4423)); k2.position.y = 0.4;
    const k3 = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.12, 0.05), mat(0x6b4423)); k3.position.y = 0.72;
    kopuz.add(k1, k2, k3); kopuz.position.set(0, -0.45, 0.12); kopuz.rotation.set(-0.9, 0, 0.3);
    kolS.userData.dirsek.add(kopuz); kolS.rotation.x = -0.5; kolS.userData.dirsek.rotation.x = -1.0;
  }
  const kirp = { son: 0 };
  g.userData = {
    bacakS, bacakD, kolS, kolD, bas,
    anim: (t) => {
      govde.scale.set(1 + Math.sin(t * 2) * 0.008, 1, 1 + Math.sin(t * 2) * 0.012);
      bas.rotation.y = Math.sin(t * 0.6) * 0.15; bas.rotation.x = Math.sin(t * 0.9) * 0.03;
      // dizler: bacak öne atıldıkça bükülür; dirsekler kolla birlikte
      [bacakS, bacakD].forEach((b) => { b.userData.diz.rotation.x = Math.max(0, b.rotation.x) * 0.9 + 0.05; });
      if (!sakal) [kolS, kolD].forEach((k) => { k.userData.dirsek.rotation.x = -0.25 - Math.max(0, -k.rotation.x) * 0.6; });
      // göz kırpma
      gozG.scale.y = (t % 3.7) < 0.12 ? 0.15 : 1;
    },
  };
  birlestir(g);
  return golgeli(g);
}

// Cila (a), 17 Kasım: kişi başına ~40 parça ~40 çizim demekti (gölgeyle iki katı; iç mekânda ~300).
// Aynı eklemde duran (birlikte dönen) parçalar renkleri köşelere yazılarak tek geometride birleştirilir;
// malzeme kişi başına bir mat (+ maden parlaklığı olan toka için bir tane). Eklemler (kalça/diz, omuz/dirsek,
// gövde, baş, gözler, kopuz) ayrı kalır; yürüyüş/dövüş canlandırmaları aynen çalışır. ~40 → ~13 çizim.
function birlestir(kok) {
  const malz = {};
  const al = (anah, m) => malz[anah] || (malz[anah] = new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: anah === 'maden' ? 0.3 : 0.85, metalness: anah === 'maden' ? 0.7 : 0,
  }));
  const gruplar = []; kok.traverse((o) => { if (!o.isMesh) gruplar.push(o); });
  for (const grup of gruplar) {
    const kume = {};
    for (const c of grup.children) {
      if (!c.isMesh || c.children.length || !c.material?.isMeshStandardMaterial) continue;
      const anah = c.material.metalness > 0.5 ? 'maden' : 'mat';
      (kume[anah] ||= []).push(c);
    }
    for (const [anah, parcalar] of Object.entries(kume)) {
      if (parcalar.length < 2) continue;
      const geos = parcalar.map((c) => {
        c.updateMatrix();
        const geo = c.geometry.clone();
        geo.applyMatrix4(c.matrix);
        for (const ad of Object.keys(geo.attributes)) if (ad !== 'position' && ad !== 'normal') geo.deleteAttribute(ad);
        const n = geo.attributes.position.count, renk = c.material.color, dizi = new Float32Array(n * 3);
        for (let i = 0; i < n; i++) { dizi[i * 3] = renk.r; dizi[i * 3 + 1] = renk.g; dizi[i * 3 + 2] = renk.b; }
        geo.setAttribute('color', new THREE.BufferAttribute(dizi, 3));
        return geo;
      });
      const hepsiIndeksli = geos.every((x) => x.index);
      const birlesik = mergeGeometries(hepsiIndeksli ? geos : geos.map((x) => (x.index ? x.toNonIndexed() : x)));
      geos.forEach((x) => x.dispose());
      if (!birlesik) continue;
      const tek = new THREE.Mesh(birlesik, al(anah));
      parcalar.forEach((c) => { grup.remove(c); c.geometry.dispose(); });
      grup.add(tek);
    }
  }
}

export { mat, golgeli, insan };
