// Yaratık yapım kiti, ikinci kitap (HD 3c): balık, yılan/ejder, dev, hayalet, ağaç, tırtıl/koza/kelebek,
// gök ruhları, ocak takımı, sarmal kabuk. Yardımcılar ve renk kuralı kit.js ile aynı (klasik palet).
// Bütün modeller +X yönüne bakar, ayakları (ya da gölgesi) y=0'dadır.
import * as THREE from 'three';
import { renk, mat, koyult, parlak, top, parca, eksen, goz, gozCifti } from './kit.js';

const kara = () => mat('#1a120a');

// =========================================================================
// BALIK: Balıkçık, Hamsi, İnci Kefali, Alabalık, Mersin, Yunus
// =========================================================================
export function balik(id, o) {
  const g = new THREE.Group(), s = o.olcek || 1;
  const ana = renk(id, o.ana), acik = renk(id, o.acik || o.ana), koyu = o.koyu ? renk(id, o.koyu) : koyult(ana);
  const L = (o.uzun || 0.9) * s, R = (o.kalin || 0.24) * s, Y = 0.65 * s;
  const govde = new THREE.Group(); govde.position.y = Y; g.add(govde);
  const pul = mat(ana, { roughness: 0.35, metalness: 0.2 });
  govde.add(parca(top(R, 1), pul, 0, 0, 0, L / R * 0.55, 1, 0.68));
  govde.add(parca(top(R * 0.85, 1), mat(acik, { roughness: 0.4 }), L * 0.04, -R * 0.32, 0, L / R * 0.46, 0.6, 0.6));
  if (o.benek) for (let i = 0; i < 14; i++) {
    const x = (Math.random() - 0.5) * L * 0.7, y = Math.random() * R * 0.6, side = i % 2 ? 1 : -1;
    govde.add(parca(top(R * 0.07, 0), mat(renk(id, o.benek)), x, y, side * R * 0.66 * Math.sqrt(1 - (2 * x / L) ** 2), 1, 1, 0.4));
  }
  const yz = mat(koyu, { side: THREE.DoubleSide });
  // kuyruk yüzgeci (Yunus'ta yatay)
  const kuyruk = new THREE.Group(); kuyruk.position.x = -L * 0.5; govde.add(kuyruk);
  kuyruk.add(parca(top(R * 0.32, 0), pul, -R * 0.05, 0, 0, 1.3, 0.75, 0.6));
  [1, -1].forEach((y) => kuyruk.add(eksen(parca(new THREE.ConeGeometry(R * 0.38, R * 1.3, 4), yz, -R * 0.6, y * R * 0.32, 0, 1, 1, 0.22), 0, 0, Math.PI / 2 - y * 0.55)));
  if (o.yatayKuyruk) kuyruk.rotation.x = Math.PI / 2;
  // sırt ve yan yüzgeçler
  govde.add(eksen(parca(new THREE.ConeGeometry(R * 0.42, R * (o.sirtBoy || 0.8), 4), yz, -L * 0.05, R * 0.85, 0, 1, 1, 0.2), 0, 0, 0.45));
  const yan = [];
  [1, -1].forEach((y) => { const f = parca(top(R * 0.3, 0), yz, L * 0.15, -R * 0.35, y * R * 0.62, 1.3, 0.25, 0.8); f.rotation.x = y * 0.6; govde.add(f); yan.push(f); });
  // ağız ucu: Yunus'ta gaga, Mersin'de uzun burun ve bıyık
  if (o.gaga) govde.add(eksen(parca(new THREE.ConeGeometry(R * 0.28, R * 1.0, 6), mat(acik), L * 0.58, -R * 0.15, 0, 1, 1, 0.8), 0, 0, -Math.PI / 2));
  if (o.mersin) {
    govde.add(eksen(parca(new THREE.ConeGeometry(R * 0.3, R * 1.4, 5), pul, L * 0.62, -R * 0.1, 0), 0, 0, -Math.PI / 2));
    for (let i = 0; i < 4; i++) govde.add(eksen(parca(new THREE.CylinderGeometry(0.008, 0.008, R * 0.5, 3), kara(), L * 0.55, -R * 0.45, (i - 1.5) * R * 0.12), 0, 0, 0.2));
    for (let i = 0; i < 7; i++) govde.add(parca(new THREE.ConeGeometry(R * 0.08, R * 0.22, 4), mat(acik), L * (0.35 - i * 0.1), R * 0.95 - Math.abs(i - 3) * R * 0.04, 0));
  }
  gozCifti(govde, R * 0.2, L * 0.36, R * 0.2, R * 0.4);
  g.userData = {
    anim: (t) => {
      const h = o.cirpin ? 16 : 6;
      kuyruk.rotation[o.yatayKuyruk ? 'z' : 'y'] = Math.sin(t * h) * (o.cirpin ? 0.7 : 0.35);
      govde.position.y = Y + Math.sin(t * (o.cirpin ? 9 : 1.8)) * (o.cirpin ? 0.05 : 0.08);
      govde.rotation.y = Math.sin(t * 1.2) * 0.12 + (o.cirpin ? Math.sin(t * 16) * 0.12 : 0);
      if (o.yatayKuyruk) govde.rotation.z = Math.sin(t * 1.5) * 0.18; // yunus dalgada süzülür
      yan.forEach((f, i) => { f.rotation.y = Math.sin(t * 5 + i) * 0.3; });
    },
  };
  return g;
}

// =========================================================================
// YILAN / EJDER: Şahmeran, Kum Ejderi, Evren, İdil Ejderi, Van Gölü Canavarı
// Gövde halkalardan; ön kısım dik kalkar (H), arkası yerde dalgalanır.
// =========================================================================
export function yilan(id, o) {
  const g = new THREE.Group(), s = o.olcek || 1;
  const ana = renk(id, o.ana), acik = renk(id, o.acik || o.ana), koyu = o.koyu ? renk(id, o.koyu) : koyult(ana);
  const N = o.halka || 16, R = (o.kalin || 0.15) * s, L = (o.uzun || 1.6) * s, H = (o.dik ?? 0.7) * s;
  const pul = mat(ana, { roughness: 0.55 }), karin = mat(acik), sm = mat(koyu);
  const halka = [];
  for (let i = 0; i < N; i++) {
    const f = i / (N - 1), r = R * (1 - f * 0.7) * (i === 0 ? 0.9 : 1);
    const h = new THREE.Group(); g.add(h);
    h.add(parca(top(r, 1), i % 3 === 1 ? sm : pul));
    h.add(parca(top(r * 0.8, 0), karin, r * 0.15, -r * 0.35, 0, 1, 0.6, 0.9));
    if (o.yele && i < N - 2) h.add(eksen(parca(new THREE.ConeGeometry(r * 0.35, r * 1.1, 4), mat(renk(id, o.yele)), 0, r * 0.95, 0), 0, 0, 0.4));
    halka.push({ h, f, r });
  }
  const yol = (f, t) => {
    const kalk = Math.max(0, 1 - f / 0.32) ** 1.4;
    let y = R + H * kalk;
    if (o.tumsek) y += Math.max(0, Math.sin(f * Math.PI * 3.2 + t * 0.8)) * R * 2.2 * (f > 0.3 ? 1 : 0); // göl canavarının sırt tümsekleri
    return new THREE.Vector3(L * (0.3 - f), y, Math.sin(f * 7 - t * 2.2) * L * 0.12 * Math.min(1, f / 0.3));
  };
  // baş
  const bas = new THREE.Group(); g.add(bas);
  const B = R * (o.basOlcek || 1.45);
  if (o.insanBas) { // Şahmeran: bilge yüz, altın taç, uzun saç (klasik çizimdeki gibi)
    const ten = mat(renk(id, o.insanBas));
    bas.add(parca(top(B, 2), ten, 0, 0, 0, 0.9, 1.05, 0.9));
    gozCifti(bas, B * 0.17, B * 0.75, B * 0.15, B * 0.32);
    bas.add(eksen(parca(new THREE.TorusGeometry(B * 0.16, B * 0.04, 4, 8, Math.PI), mat('#7a2a20'), B * 0.85, -B * 0.35, 0), Math.PI / 2, 0, Math.PI / 2));
    const sac = mat(renk(id, o.sac || 'k'), { roughness: 1 });
    bas.add(parca(new THREE.SphereGeometry(B * 1.03, 14, 10, Math.PI * 0.75, Math.PI * 1.5, 0, Math.PI * 0.7), sac, -B * 0.05, B * 0.05, 0).rotateY(Math.PI / 2));
    for (let i = 0; i < 5; i++) bas.add(parca(top(B * 0.28, 0), sac, -B * 0.55 - i * B * 0.12, -B * 0.4 - i * B * 0.3, (i % 2 ? 1 : -1) * B * 0.35, 0.8, 1.6, 0.8));
    const tac = mat(renk(id, o.tac || 'z'), { metalness: 0.7, roughness: 0.3, ...parlak(renk(id, o.tac || 'z'), 0.15) });
    bas.add(parca(new THREE.CylinderGeometry(B * 0.62, B * 0.68, B * 0.25, 10, 1, true), tac, 0, B * 0.9, 0));
    for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; bas.add(parca(new THREE.ConeGeometry(B * 0.12, B * 0.35, 4), tac, Math.cos(a) * B * 0.62, B * 1.15, Math.sin(a) * B * 0.62)); }
  } else {
    bas.add(parca(top(B, 1), pul, 0, 0, 0, 1.35, 0.8, 0.95));
    bas.add(parca(top(B * 0.7, 1), karin, B * 0.6, -B * 0.25, 0, 1.3, 0.55, 0.85)); // çene
    gozCifti(bas, B * 0.24, B * 0.55, B * 0.3, B * 0.45, '#1a120a', o.isikGoz ? renk(id, o.isikGoz) : null);
    bas.add(parca(top(B * 0.06, 0), kara(), B * 1.32, B * 0.05, B * 0.2)); bas.add(parca(top(B * 0.06, 0), kara(), B * 1.32, B * 0.05, -B * 0.2)); // burun delikleri
    if (o.boynuz) [1, -1].forEach((y) => bas.add(eksen(parca(new THREE.ConeGeometry(B * 0.16, B * 1.1, 5), mat(renk(id, o.boynuz)), -B * 0.45, B * 0.75, y * B * 0.4), y * 0.35, 0, 0.9)));
    if (o.biyik) [1, -1].forEach((y) => { const b = parca(new THREE.CylinderGeometry(B * 0.03, B * 0.015, B * 1.6, 4), mat(renk(id, o.biyik)), B * 0.9, -B * 0.25, y * B * 0.6); b.rotation.set(y * 1.1, 0, 0.6); bas.add(b); });
    if (o.dil) bas.add(eksen(parca(new THREE.CylinderGeometry(B * 0.03, B * 0.03, B * 0.6, 3), mat('#c94a35'), B * 1.55, -B * 0.25, 0), 0, 0, Math.PI / 2));
  }
  // kanat (Evren): sırtta zar kanat
  const kanat = [];
  if (o.kanat) [1, -1].forEach((yon) => {
    const k = new THREE.Group(); g.add(k); kanat.push(k);
    const sek = new THREE.Shape(); sek.moveTo(0, 0); sek.lineTo(-0.25, 1.1); sek.quadraticCurveTo(-0.4, 0.85, -0.55, 1.0); sek.quadraticCurveTo(-0.65, 0.6, -0.9, 0.75); sek.quadraticCurveTo(-0.85, 0.3, -1.1, 0.35); sek.lineTo(-0.35, 0);
    const z = new THREE.Mesh(new THREE.ShapeGeometry(sek), mat(renk(id, o.kanat), { side: THREE.DoubleSide, transparent: true, opacity: 0.92 }));
    z.scale.setScalar(s * 1.1); z.rotation.x = yon * Math.PI / 2; z.userData.golgeAlmaz = true; k.add(z);
    const kemik = parca(new THREE.CylinderGeometry(0.025 * s, 0.025 * s, 1.15 * s, 4), sm, -0.12 * s, 0, yon * 0.55 * s); kemik.rotation.x = Math.PI / 2; k.add(kemik);
  });
  // sırt yüzgeci (İdil Ejderi)
  const isik = o.isik ? new THREE.PointLight(new THREE.Color(renk(id, o.isik)), 2.5, 3) : null;
  if (isik) g.add(isik);
  g.userData = {
    bas,
    anim: (t) => {
      halka.forEach(({ h, f }) => h.position.copy(yol(f, t)));
      const p0 = yol(0, t), p1 = yol(0.06, t);
      bas.position.copy(p0).add(new THREE.Vector3(B * 0.7, B * 0.15, 0));
      bas.rotation.y = Math.atan2(-(p0.z - p1.z), p0.x - p1.x) * 0.6 + Math.sin(t * 0.8) * 0.15;
      bas.rotation.z = Math.sin(t * 1.1) * 0.08;
      kanat.forEach((k, i) => { const p = yol(0.3, t); k.position.set(p.x, p.y + R * 0.6, p.z); k.rotation.x = (i ? 1 : -1) * (0.45 + Math.sin(t * 2.4) * 0.45); });
      if (isik) isik.position.copy(p0).add(new THREE.Vector3(0.3, 0.3, 0));
    },
  };
  g.userData.anim(0);
  return g;
}

// =========================================================================
// DEV: Tepegöz (tek göz), Yelbegen (yedi baş), Karakoncolos ve Gulyabani (kıllı)
// İki ayak üstünde, uzun kollu, iri gövdeli.
// =========================================================================
export function dev(id, o) {
  const g = new THREE.Group(), s = o.olcek || 1;
  const ten = renk(id, o.ten), giysi = o.giysi ? renk(id, o.giysi) : null, koyu = o.koyu ? renk(id, o.koyu) : koyult(ten);
  const tm = mat(ten, { roughness: o.tuy ? 1 : 0.8 }), H = 0.42 * s, R = 0.42 * s;
  const govde = new THREE.Group(); govde.position.y = H + R * 0.9; g.add(govde);
  govde.add(parca(top(R, 1), tm, 0, 0, 0, 0.85, 1.15, 0.95));
  if (giysi) govde.add(parca(new THREE.CylinderGeometry(R * 0.86, R * 0.95, R * 0.75, 10), mat(giysi), 0, -R * 0.55, 0)); // peştamal
  if (o.kusak) govde.add(parca(new THREE.CylinderGeometry(R * 0.88, R * 0.88, R * 0.14, 10), mat(renk(id, o.kusak)), 0, -R * 0.2, 0));
  if (o.tuy) { const km = mat(koyu, { roughness: 1 }); for (let i = 0; i < 34; i++) { const u = Math.random() * Math.PI, v = Math.random() * Math.PI * 2; const n = new THREE.Vector3(Math.sin(u) * Math.cos(v) * 0.85, Math.cos(u) * 1.15, Math.sin(u) * Math.sin(v) * 0.95); const c = parca(new THREE.ConeGeometry(R * 0.12, R * 0.45, 3), i % 2 ? km : tm, n.x * R, n.y * R, n.z * R); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n.clone().normalize().add(new THREE.Vector3(0, -0.6, 0)).normalize()); govde.add(c); } }
  // bacaklar
  const ayak = [];
  [1, -1].forEach((y) => { const p = new THREE.Group(); p.position.set(0, H + R * 0.1, y * R * 0.45); g.add(p); ayak.push(p);
    p.add(parca(new THREE.CylinderGeometry(R * 0.22, R * 0.18, H + R * 0.1, 7), giysi && !o.tuy ? tm : tm, 0, -(H + R * 0.1) / 2, 0));
    p.add(parca(top(R * 0.24, 0), mat(koyu), R * 0.1, -(H + R * 0.1), 0, 1.4, 0.55, 1)); });
  // kollar (uzun, sallanır)
  const kol = [];
  [1, -1].forEach((y) => { const k = new THREE.Group(); k.position.set(0, R * 0.55, y * R * 0.85); govde.add(k); kol.push(k);
    k.add(parca(new THREE.CylinderGeometry(R * 0.16, R * 0.13, R * 1.5, 6), tm, 0, -R * 0.7, y * R * 0.1));
    k.add(parca(top(R * 0.22, 0), tm, R * 0.05, -R * 1.5, y * R * 0.15));
    if (o.tuy) for (let i = 0; i < 3; i++) k.add(eksen(parca(new THREE.ConeGeometry(R * 0.04, R * 0.3, 3), mat(renk(id, o.tirnak || 'w')), R * 0.12, -R * 1.72, y * R * 0.15 + (i - 1) * R * 0.08), 0, 0, Math.PI - 0.3)); });
  if (o.sopa) kol[0].add(eksen(parca(new THREE.CylinderGeometry(R * 0.1, R * 0.2, R * 2.2, 6), mat(renk(id, o.sopa)), R * 0.6, -R * 1.5, R * 0.15), 0, 0, -1.2));
  // baş(lar)
  const baslar = [];
  const basKur = (B) => {
    const b = new THREE.Group();
    b.add(parca(top(B, 1), tm, 0, 0, 0, 1, 1.05, 1));
    if (o.tekGoz) { // Tepegöz: alnın ortasında tek, iri göz
      b.add(parca(top(B * 0.46, 2), mat('#f4f0e6'), B * 0.82, B * 0.15, 0, 0.6, 1, 1));
      b.add(parca(top(B * 0.26, 1), mat('#6a4a20'), B * 1.08, B * 0.15, 0, 0.4, 1, 1));
      b.add(parca(top(B * 0.13, 1), kara(), B * 1.14, B * 0.15, 0, 0.4, 1, 1));
      b.add(parca(new THREE.BoxGeometry(B * 0.25, B * 0.1, B * 0.8), mat(koyu), B * 0.85, B * 0.68, 0)); // kaş
    } else gozCifti(b, B * 0.2, B * 0.8, B * 0.15, B * 0.35, '#1a120a', o.isikGoz ? renk(id, o.isikGoz) : null);
    b.add(parca(new THREE.BoxGeometry(B * 0.1, B * 0.1, B * 0.5), mat(koyu), B * 0.9, -B * 0.4, 0)); // ağız
    if (o.dis) [1, -1].forEach((y) => b.add(eksen(parca(new THREE.ConeGeometry(B * 0.07, B * 0.25, 4), mat('#f4f0e6'), B * 0.95, -B * 0.3, y * B * 0.18), 0, 0, Math.PI)));
    if (o.boynuz) [1, -1].forEach((y) => b.add(eksen(parca(new THREE.ConeGeometry(B * 0.12, B * 0.6, 5), mat(renk(id, o.boynuz)), -B * 0.1, B * 0.85, y * B * 0.45), y * 0.4, 0, 0.3)));
    if (o.sac) b.add(parca(new THREE.SphereGeometry(B * 1.05, 10, 8, Math.PI * 0.75, Math.PI * 1.5, 0, Math.PI * 0.55), mat(renk(id, o.sac), { roughness: 1 })).rotateY(Math.PI / 2));
    return b;
  };
  const say = o.basSay || 1;
  for (let i = 0; i < say; i++) {
    const B = R * (say > 1 ? (i === (say >> 1) ? 0.5 : 0.4) : 0.62);
    const a = say > 1 ? ((i / (say - 1)) - 0.5) * Math.PI * 0.95 : 0;
    const boyun = new THREE.Group(); boyun.position.set(R * 0.1, R * 0.95, 0); boyun.rotation.x = a; govde.add(boyun);
    if (say > 1) boyun.add(parca(new THREE.CylinderGeometry(R * 0.1, R * 0.16, R * 0.9, 6), tm, 0, R * 0.45, 0));
    const b = basKur(B); b.position.y = say > 1 ? R * 0.9 + B * 0.6 : B * 0.75; b.rotation.x = -a * 0.8; boyun.add(b); baslar.push(b);
  }
  g.userData = {
    bas: baslar[say >> 1],
    anim: (t) => {
      govde.position.y = H + R * 0.9 + Math.sin(t * 1.6) * 0.02 * s;
      govde.rotation.y = Math.sin(t * 0.7) * 0.12;
      kol.forEach((k, i) => { k.rotation.z = Math.sin(t * 1.3 + i * Math.PI) * 0.18; k.rotation.x = (i ? 1 : -1) * 0.1; });
      // Yelbegen: başlardan biri uyurken öbürleri nöbet tutar
      baslar.forEach((b, i) => { b.rotation.z = Math.sin(t * 1.1 + i * 1.3) * 0.15; b.rotation.y = Math.sin(t * 0.9 + i) * 0.3; if (say > 1 && i === Math.floor(t / 3) % say) b.rotation.z -= 0.4; });
    },
  };
  return g;
}

// =========================================================================
// HAYALET: Albastı, Alkarısı (uzun saçlı, yüzlü), Erlik Gölgesi, Karabasan (yüzsüz gölge), Batakçın
// Etek gibi aşağıda incelen bir örtü; havada süzülür.
// =========================================================================
export function hayalet(id, o) {
  const g = new THREE.Group(), s = o.olcek || 1;
  const ana = renk(id, o.ana), koyu = o.koyu ? renk(id, o.koyu) : koyult(ana);
  const golge = !!o.golge, Y = 0.35 * s;
  const om = mat(ana, golge ? { transparent: true, opacity: 0.88, roughness: 1 } : { roughness: 0.95 });
  const govde = new THREE.Group(); govde.position.y = Y; g.add(govde);
  const pts = [[0.02, 0], [0.32, 0.05], [0.38, 0.3], [0.3, 0.7], [0.24, 0.95], [0.18, 1.05], [0, 1.08]].map(([x, y]) => new THREE.Vector2(x * s, y * s));
  const ortu = new THREE.Mesh(new THREE.LatheGeometry(pts, 14), om); govde.add(ortu);
  // eteğin yırtık uçları
  const uclar = [];
  for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; const u = parca(new THREE.ConeGeometry(0.07 * s, 0.32 * s, 4), om, Math.cos(a) * 0.28 * s, -0.12 * s, Math.sin(a) * 0.28 * s); u.rotation.x = Math.PI; u.userData.a = a; govde.add(u); uclar.push(u); }
  const bas = new THREE.Group(); bas.position.y = 1.22 * s; govde.add(bas);
  const B = 0.24 * s;
  if (o.yuz) { // yüzlü ruh: ten, gözler, uzun saç
    bas.add(parca(top(B, 2), mat(renk(id, o.yuz)), 0, 0, 0, 0.92, 1.05, 0.92));
    gozCifti(bas, B * 0.2, B * 0.8, B * 0.1, B * 0.33, '#1a120a', o.isikGoz ? renk(id, o.isikGoz) : null);
  } else { // yüzsüz: başlık ve karanlıkta yanan iki göz
    bas.add(parca(top(B * 1.1, 1), om, 0, 0, 0, 1, 1.15, 1));
    bas.add(parca(top(B * 0.85, 1), mat(koyu), B * 0.35, -B * 0.05, 0, 0.7, 0.95, 0.85));
    const gr = renk(id, o.isikGoz || 'U');
    [1, -1].forEach((y) => bas.add(parca(top(B * 0.13, 1), mat(gr, parlak(gr, 2.2)), B * 0.8, B * 0.05, y * B * 0.3, 0.5, 0.8, 1)));
  }
  const sac = [];
  if (o.sac) {
    const sm = mat(renk(id, o.sac), { roughness: 1 });
    bas.add(parca(new THREE.SphereGeometry(B * 1.06, 12, 8, Math.PI * 0.75, Math.PI * 1.5, 0, Math.PI * 0.62), sm).rotateY(Math.PI / 2));
    for (let i = 0; i < 7; i++) { const a = Math.PI * (0.55 + i * 0.15); const t = parca(new THREE.CylinderGeometry(B * 0.16, B * 0.06, B * 3.4, 4), sm, Math.cos(a) * B * 0.75, -B * 1.6, Math.sin(a) * B * 0.8); bas.add(t); sac.push(t); }
  }
  if (o.yosun) { const ym = mat(renk(id, o.yosun), { roughness: 1 }); for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; govde.add(eksen(parca(new THREE.CylinderGeometry(0.012 * s, 0.02 * s, 0.6 * s, 3), ym, Math.cos(a) * 0.3 * s, 0.75 * s, Math.sin(a) * 0.25 * s), Math.sin(a) * 0.3, 0, Math.cos(a) * 0.3)); } }
  // eller: örtüden çıkan pençeler
  const el = [];
  [1, -1].forEach((y) => { const e = new THREE.Group(); e.position.set(0.12 * s, 0.75 * s, y * 0.33 * s); govde.add(e); el.push(e);
    e.add(eksen(parca(new THREE.CylinderGeometry(0.06 * s, 0.09 * s, 0.4 * s, 5), om, 0.1 * s, -0.1 * s, 0), 0, 0, -1.1));
    e.add(parca(top(0.06 * s, 0), mat(o.yuz ? renk(id, o.yuz) : koyu), 0.3 * s, -0.2 * s, 0)); });
  const isik = o.isikGoz && !o.yuz ? new THREE.PointLight(new THREE.Color(renk(id, o.isikGoz)), 1.5, 2) : null;
  if (isik) { isik.position.set(0.4 * s, 1.2 * s, 0); govde.add(isik); }
  g.userData = {
    bas,
    anim: (t) => {
      govde.position.y = Y + Math.sin(t * 1.7) * 0.07 * s; govde.rotation.y = Math.sin(t * 0.6) * 0.2;
      uclar.forEach((u) => { u.rotation.z = Math.sin(t * 3 + u.userData.a * 2) * 0.25; });
      sac.forEach((h, i) => { h.rotation.x = Math.sin(t * 1.4 + i) * 0.12; });
      el.forEach((e, i) => { e.rotation.x = Math.sin(t * 1.2 + i * 2) * 0.2; });
      ortu.material.opacity = golge ? 0.75 + Math.sin(t * 2.3) * 0.12 : 1;
    },
  };
  return g;
}

// =========================================================================
// AĞAÇ: Orman İyesi, Fidancık, Ulu Çınar — gövdede yüz, köklerden ayak, dallardan kol
// =========================================================================
export function agac(id, o) {
  const g = new THREE.Group(), s = o.olcek || 1;
  const odun = mat(renk(id, o.odun), { roughness: 1 }), odunK = mat(koyult(renk(id, o.odun), 0.7));
  const yap = [renk(id, o.yaprak), renk(id, o.yaprak2 || o.yaprak), renk(id, o.yaprak3 || o.yaprak)].map((c) => mat(c, { roughness: 0.9 }));
  const H = (o.boy || 1) * s, R = (o.kalin || 0.22) * s;
  const govde = new THREE.Group(); g.add(govde);
  govde.add(parca(new THREE.CylinderGeometry(R * 0.75, R, H, 8), odun, 0, H / 2 + 0.12 * s, 0));
  // kabuk çizgileri
  for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2 + 0.3; govde.add(eksen(parca(new THREE.BoxGeometry(R * 0.08, H * 0.6, R * 0.08), odunK, Math.cos(a) * R * 0.88, H * 0.5, Math.sin(a) * R * 0.88), 0, 0, 0.05)); }
  // yüz: gövdenin önünde (+X)
  gozCifti(govde, R * 0.32, R * 0.78, H * 0.62, R * 0.36, '#1a120a', o.isikGoz ? renk(id, o.isikGoz) : null);
  govde.add(parca(new THREE.BoxGeometry(R * 0.1, R * 0.12, R * 0.6), mat('#2a1a10'), R * 0.85, H * 0.45, 0));
  [1, -1].forEach((y) => govde.add(eksen(parca(new THREE.BoxGeometry(R * 0.08, R * 0.08, R * 0.45), odunK, R * 0.85, H * 0.75, y * R * 0.38), y * -0.3, 0, 0)));
  // kökler (ayak)
  const kok = [];
  for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2 + Math.PI / 4; const k = parca(new THREE.ConeGeometry(R * 0.32, R * 1.6, 5), odun, Math.cos(a) * R * 0.9, 0.12 * s, Math.sin(a) * R * 0.9); k.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), new THREE.Vector3(Math.cos(a), -0.35, Math.sin(a)).normalize()); govde.add(k); kok.push(k); }
  // dallar (kol)
  const dal = [];
  [1, -1].forEach((y) => { const d = new THREE.Group(); d.position.set(0, H * 0.7, y * R * 0.7); govde.add(d); dal.push(d);
    d.add(eksen(parca(new THREE.CylinderGeometry(R * 0.12, R * 0.25, H * 0.55, 6), odun, 0, H * 0.18, y * H * 0.18), y * -0.95, 0, 0));
    d.add(parca(top(R * 0.75, 1), yap[1], 0, H * 0.36, y * H * 0.4)); });
  // taç
  const tac = new THREE.Group(); tac.position.y = H + 0.12 * s; govde.add(tac);
  const n = o.tacSay || 6, T = (o.tac || 0.55) * s;
  tac.add(parca(top(T, 1), yap[0], 0, T * 0.55, 0, 1.15, 0.85, 1.15));
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; tac.add(parca(top(T * 0.6, 1), yap[i % 3], Math.cos(a) * T * 0.85, T * (0.35 + (i % 2) * 0.35), Math.sin(a) * T * 0.85)); }
  if (o.cicek) for (let i = 0; i < 8; i++) { const a = Math.random() * Math.PI * 2, b = Math.random() * 1.2; tac.add(parca(top(T * 0.09, 0), mat(renk(id, o.cicek)), Math.cos(a) * T * 1.1 * Math.cos(b), T * 0.5 + Math.sin(b) * T * 0.7, Math.sin(a) * T * 1.1 * Math.cos(b))); }
  g.userData = {
    anim: (t) => {
      tac.rotation.z = Math.sin(t * 0.9) * 0.05; tac.rotation.x = Math.sin(t * 0.7) * 0.04;
      dal.forEach((d, i) => { d.rotation.x = (i ? 1 : -1) * Math.sin(t * 1.1 + i) * 0.12; });
      govde.scale.y = 1 + Math.sin(t * 1.6) * 0.015;
    },
  };
  return g;
}

// =========================================================================
// İPEK ZİNCİRİ: İpekçik (tırtıl), Koza, İpek Kelebeği
// =========================================================================
export function tirtil(id, o) {
  const g = new THREE.Group(), s = o.olcek || 1, R = 0.14 * s, N = 7;
  const a1 = mat(renk(id, o.ana)), a2 = mat(renk(id, o.acik || o.ana));
  const halka = [];
  for (let i = 0; i < N; i++) { const h = parca(top(R * (i === 0 ? 1.2 : 1 - i * 0.04), 1), i % 2 ? a2 : a1); g.add(h); halka.push(h);
    if (i > 0) [1, -1].forEach((y) => h.add(parca(new THREE.CylinderGeometry(R * 0.08, R * 0.08, R * 0.4, 4), kara(), 0, -R * 0.75, y * R * 0.45))); }
  const bas = halka[0];
  gozCifti(bas, R * 0.35, R * 0.8, R * 0.3, R * 0.5);
  bas.add(eksen(parca(new THREE.ConeGeometry(R * 0.12, R * 0.6, 4), mat(renk(id, o.boynuz || 'z')), -R * 0.2, R * 1.2, 0), 0, 0, 0.3));
  g.userData = { bas, anim: (t) => halka.forEach((h, i) => { const f = t * 3 - i * 0.7; h.position.set(R * 1.6 * (2.5 - i) + Math.sin(f) * R * 0.15, R + Math.max(0, Math.sin(f)) * R * 0.5, 0); }) };
  g.userData.anim(0);
  return g;
}
export function koza(id, o) {
  const g = new THREE.Group(), s = o.olcek || 1, R = 0.32 * s;
  const govde = new THREE.Group(); govde.position.y = R * 1.5; g.add(govde);
  govde.add(parca(top(R, 2), mat(renk(id, o.ana), { roughness: 0.6 }), 0, 0, 0, 0.85, 1.45, 0.85));
  const ip = mat(renk(id, o.ip || o.ana), { roughness: 0.4 });
  for (let i = 0; i < 6; i++) govde.add(eksen(parca(new THREE.TorusGeometry(R * (0.8 - Math.abs(i - 2.5) * 0.12), R * 0.03, 4, 16), ip, 0, (i - 2.5) * R * 0.38, 0), Math.PI / 2 + Math.sin(i) * 0.3, 0, Math.cos(i) * 0.3));
  // uykulu gözler: kapalı çizgi
  [1, -1].forEach((y) => govde.add(eksen(parca(new THREE.TorusGeometry(R * 0.1, R * 0.02, 3, 8, Math.PI), kara(), R * 0.82, R * 0.4, y * R * 0.25), 0, Math.PI / 2, Math.PI)));
  g.add(parca(new THREE.CylinderGeometry(R * 0.04, R * 0.04, R * 0.6, 4), ip, 0, R * 3.05, 0)); // asıldığı ip
  g.userData = { anim: (t) => { govde.rotation.z = Math.sin(t * 1.1) * 0.06; govde.rotation.y = Math.sin(t * 0.5) * 0.3; if ((t % 6) < 0.3) govde.rotation.z += Math.sin(t * 60) * 0.05; } };
  return g;
}
export function kelebek(id, o) {
  const g = new THREE.Group(), s = o.olcek || 1, R = 0.12 * s;
  const govde = new THREE.Group(); govde.position.y = 0.6 * s; g.add(govde);
  const km = mat(renk(id, o.govde || 'k'));
  govde.add(parca(top(R, 1), km, -R * 1.2, 0, 0, 2.4, 0.8, 0.8));
  govde.add(parca(top(R * 0.9, 1), km, R * 0.6, 0, 0));
  gozCifti(govde, R * 0.4, R * 1.2, R * 0.3, R * 0.45);
  [1, -1].forEach((y) => { const d = parca(new THREE.CylinderGeometry(0.008, 0.008, R * 3, 3), km, R * 1.4, R * 1.5, y * R * 0.5); d.rotation.set(y * 0.4, 0, -0.5); govde.add(d); govde.add(parca(top(R * 0.15, 0), km, R * 2.1, R * 2.8, y * R * 1.0)); });
  const kanat = [];
  const km1 = mat(renk(id, o.kanat), { side: THREE.DoubleSide, roughness: 0.5, ...parlak(renk(id, o.kanat), 0.35) }), km2 = mat(renk(id, o.kanat2 || o.kanat), { side: THREE.DoubleSide, ...parlak(renk(id, o.kanat2 || o.kanat), 0.3) }), bm = mat(renk(id, o.benek || 'w'), { side: THREE.DoubleSide, ...parlak(renk(id, o.benek || 'w'), 0.2) });
  [1, -1].forEach((y) => { const k = new THREE.Group(); govde.add(k); kanat.push(k);
    const on = new THREE.Mesh(new THREE.CircleGeometry(R * 4, 14), km1); on.scale.set(1, 0.75, 1); on.position.set(R * 0.6, 0, y * R * 3.8); on.rotation.x = -Math.PI / 2; k.add(on);
    const ar = new THREE.Mesh(new THREE.CircleGeometry(R * 2.8, 12), km2); ar.position.set(-R * 2.6, 0, y * R * 2.8); ar.rotation.x = -Math.PI / 2; k.add(ar);
    const b = new THREE.Mesh(new THREE.CircleGeometry(R * 1.1, 10), bm); b.position.set(R * 1.2, 0.005, y * R * 4.6); b.rotation.x = -Math.PI / 2; k.add(b);
    [on, ar, b].forEach((m) => { m.userData.golgeAlmaz = true; }); });
  g.userData = { anim: (t) => { kanat.forEach((k, i) => { k.rotation.x = (i ? 1 : -1) * (0.55 + Math.sin(t * 6) * 0.45); }); govde.position.y = 0.6 * s + Math.sin(t * 2.2) * 0.12; govde.rotation.z = Math.sin(t * 1.3) * 0.1; } };
  return g;
}

// =========================================================================
// GÖK RUHLARI: Şimşekçik, Yıldırım İyesi, Bulutçuk
// =========================================================================
export function gokRuh(id, o) {
  const g = new THREE.Group(), s = o.olcek || 1, R = 0.32 * s;
  const govde = new THREE.Group(); govde.position.y = 0.8 * s; g.add(govde);
  const ana = renk(id, o.ana), acik = renk(id, o.acik || o.ana);
  const ek = [];
  if (o.tur === 'bulut') {
    const bm = mat(ana, { roughness: 1 }), alt = mat(acik, { roughness: 1 });
    [[0, 0, 0, 1], [R * 0.8, -R * 0.1, R * 0.3, 0.7], [-R * 0.8, -R * 0.1, -R * 0.2, 0.75], [R * 0.2, R * 0.5, -R * 0.4, 0.65], [-R * 0.3, R * 0.4, R * 0.5, 0.6], [0, -R * 0.4, 0, 0.9]].forEach(([x, y, z, r], i) => govde.add(parca(top(R * r, 1), i === 5 ? alt : bm, x, y, z)));
  } else {
    const c = mat(ana, parlak(ana, 0.35));
    govde.add(parca(top(R * (o.tur === 'yildirim' ? 1 : 0.8), 1), c));
    const dm = mat(acik, parlak(acik, 0.9));
    for (let i = 0; i < 14; i++) { const n = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.3, Math.random() - 0.5).normalize(); const d = parca(new THREE.ConeGeometry(R * 0.14, R * 0.7, 4), dm, n.x * R * 0.85, n.y * R * 0.85, n.z * R * 0.85); d.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n); govde.add(d); }
    if (o.tur === 'yildirim') for (let i = 0; i < 3; i++) { // dönen şimşek zikzakları
      const z = new THREE.Group(); z.userData.a = (i / 3) * Math.PI * 2; govde.add(z); ek.push(z);
      [[0, 0, 0.3], [0.08, -0.22, -0.5], [0, -0.44, 0.4]].forEach(([x, y, rz]) => z.add(eksen(parca(new THREE.BoxGeometry(0.05 * s, 0.26 * s, 0.05 * s), dm, x * s, y * s, 0), 0, 0, rz)));
    }
    const isik = new THREE.PointLight(new THREE.Color(acik), 3, 3.5); govde.add(isik); ek.push(isik);
  }
  gozCifti(govde, R * 0.22, R * 0.85, R * 0.1, R * 0.32);
  govde.add(eksen(parca(new THREE.TorusGeometry(R * 0.12, R * 0.03, 3, 8, Math.PI), kara(), R * 0.92, -R * 0.2, 0), 0, Math.PI / 2, Math.PI));
  g.userData = {
    anim: (t) => {
      govde.position.y = 0.8 * s + Math.sin(t * 2) * 0.08; govde.rotation.y = Math.sin(t * 0.7) * 0.25;
      if (o.tur !== 'bulut') govde.scale.setScalar(1 + Math.sin(t * 17) * 0.02);
      ek.forEach((z) => { if (z.isLight) z.intensity = 2.5 + Math.max(0, Math.sin(t * 7)) * 2 + (Math.sin(t * 23) > 0.95 ? 3 : 0); else { const a = z.userData.a + t * 2; z.position.set(Math.cos(a) * R * 1.6, R * 0.6, Math.sin(a) * R * 1.6); z.rotation.y = -a; } });
    },
  };
  return g;
}

// =========================================================================
// OCAK TAKIMI: Kalkancık, Örsçük, Körük İyesi (Ergenekon ocakları)
// =========================================================================
export function ocak(id, o) {
  const g = new THREE.Group(), s = o.olcek || 1, R = 0.34 * s;
  const ana = renk(id, o.ana), acik = renk(id, o.acik || o.ana);
  const dm = mat(ana, { metalness: 0.35, roughness: 0.45 }), am = mat(acik, { metalness: 0.35, roughness: 0.4 });
  const govde = new THREE.Group(); govde.position.y = 0.32 * s; g.add(govde);
  const ek = [];
  let gozX = R * 0.3, gozY = R * 0.55;
  if (o.tur === 'kalkan') { // yuvarlak kalkan gövde, ortada tunç göbek, kenarda perçinler
    const k = new THREE.Group(); k.position.y = R; govde.add(k);
    k.add(eksen(parca(new THREE.CylinderGeometry(R, R, R * 0.22, 18), dm), 0, 0, Math.PI / 2));
    k.add(eksen(parca(new THREE.TorusGeometry(R * 0.95, R * 0.07, 4, 24), am), 0, Math.PI / 2, 0));
    k.add(parca(top(R * 0.25, 1), mat(renk(id, o.gobek || 'y'), { metalness: 0.7, roughness: 0.3 }), R * 0.13, -R * 0.25, 0, 0.6, 1, 1));
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; k.add(parca(top(R * 0.05, 0), am, R * 0.12, Math.sin(a) * R * 0.78, Math.cos(a) * R * 0.78)); }
    gozX = R * 0.13; gozY = R * 1.3;
  } else if (o.tur === 'ors') { // örs: geniş üst, sivri boynuz, ayaklı taban
    govde.add(parca(new THREE.BoxGeometry(R * 1.6, R * 0.4, R * 0.8), dm, 0, R * 1.0, 0));
    govde.add(eksen(parca(new THREE.ConeGeometry(R * 0.3, R * 0.9, 6), dm, R * 1.2, R * 1.0, 0), 0, 0, -Math.PI / 2));
    govde.add(parca(new THREE.BoxGeometry(R * 0.7, R * 0.55, R * 0.6), dm, 0, R * 0.55, 0));
    govde.add(parca(new THREE.BoxGeometry(R * 1.2, R * 0.25, R * 0.9), am, 0, R * 0.15, 0));
    gozX = R * 0.82; gozY = R * 1.0;
  } else { // körük: iki tahta kanat, deri körük, demir burun, ağzından kıvılcım
    const k = new THREE.Group(); k.position.y = R * 0.8; govde.add(k); ek.push(k);
    const tm = mat(ana, { roughness: 0.9 }), deri = mat(koyult(ana, 0.65), { roughness: 1 });
    [1, -1].forEach((y) => k.add(eksen(parca(new THREE.BoxGeometry(R * 1.6, R * 0.08, R * 1.0), tm, 0, y * R * 0.32, 0), 0, 0, y * 0.12)));
    for (let i = 0; i < 4; i++) k.add(parca(new THREE.BoxGeometry(R * 0.08, R * 0.5, R * 0.95), deri, -R * 0.55 + i * R * 0.12, 0, 0));
    k.add(eksen(parca(new THREE.ConeGeometry(R * 0.14, R * 0.7, 6), mat(renk(id, o.burun || 'M'), { metalness: 0.4 }), R * 1.05, 0, 0), 0, 0, -Math.PI / 2));
    for (let i = 0; i < 4; i++) { const c = parca(top(R * 0.07, 0), mat(renk(id, 'F'), parlak(renk(id, 'f'), 2))); c.userData.f = i / 4; k.add(c); ek.push(c); }
    gozX = R * 0.55; gozY = R * 0.9;
  }
  gozCifti(govde, R * 0.18, gozX, gozY, R * 0.28, '#1a120a', o.isikGoz ? renk(id, o.isikGoz) : null);
  // kısa ayaklar
  const ayak = [];
  [1, -1].forEach((y) => { const a = parca(new THREE.CylinderGeometry(R * 0.1, R * 0.12, 0.3 * s, 6), am, 0, -0.15 * s + 0.02, y * R * 0.35); govde.add(a); ayak.push(a); });
  g.userData = {
    anim: (t) => {
      const zipla = o.tur === 'ors' ? Math.max(0, Math.sin(t * 3)) * 0.06 : 0;
      govde.position.y = 0.32 * s + zipla + Math.sin(t * 2) * 0.01;
      govde.rotation.y = Math.sin(t * 0.8) * 0.2;
      ayak.forEach((a, i) => { a.position.y = -0.15 * s + 0.02 + Math.max(0, Math.sin(t * 4 + i * Math.PI)) * 0.03; });
      if (o.tur === 'koruk') { const k = ek[0]; const n = Math.sin(t * 3); k.scale.y = 1 + n * 0.25; ek.slice(1).forEach((c) => { const f = (t * 1.5 + c.userData.f) % 1; c.position.set(R * 1.4 + f * R * 1.5, Math.sin(f * 8 + c.userData.f * 9) * R * 0.2, Math.cos(f * 7) * R * 0.2); c.scale.setScalar(1 - f); }); }
    },
  };
  return g;
}

// =========================================================================
// SARMAL KABUK: Pulcuk (deniz kabuğu taşı, dağların deniz olduğu çağdan)
// =========================================================================
export function sarmal(id, o) {
  const g = new THREE.Group(), s = o.olcek || 1;
  const a1 = mat(renk(id, o.ana), { roughness: 0.7 }), a2 = mat(renk(id, o.acik || o.ana), { roughness: 0.7 });
  const kab = new THREE.Group(); kab.position.y = 0.55 * s; g.add(kab);
  const N = 26;
  for (let i = 0; i < N; i++) { const f = i / N, a = f * Math.PI * 3.6, r = 0.05 * s * Math.exp(f * 2.1); kab.add(parca(top(r * 0.95, 1), i % 2 ? a1 : a2, -Math.cos(a) * r * 1.4, Math.sin(a) * r * 1.4, 0, 1, 1, 0.75)); }
  // ağızdan çıkan dokunaçlar ve gözler
  const dok = [];
  const dm = mat(renk(id, o.dokunac || 'B'));
  for (let i = 0; i < 5; i++) { const d = new THREE.Group(); d.position.set(0.32 * s, -0.12 * s, (i - 2) * 0.06 * s); kab.add(d); dok.push(d); d.add(eksen(parca(new THREE.CylinderGeometry(0.02 * s, 0.035 * s, 0.35 * s, 4), dm, 0.15 * s, -0.08 * s, 0), 0, 0, 1.2)); }
  gozCifti(kab, 0.06 * s, 0.32 * s, 0.05 * s, 0.1 * s);
  g.userData = { anim: (t) => { kab.position.y = 0.55 * s + Math.sin(t * 1.4) * 0.05; kab.rotation.z = Math.sin(t * 0.9) * 0.08; dok.forEach((d, i) => { d.rotation.z = Math.sin(t * 3 + i) * 0.3; }); } };
  return g;
}

// =========================================================================
// TARİFLER (3c). Renk harfleri klasik paletin harfleri.
// =========================================================================
export const TARIF2 = {
  // balıklar
  balikcik: { plan: balik, ana: 'U', acik: 'z', koyu: 'u', uzun: 0.75, kalin: 0.22, cirpin: true },
  hamsi: { plan: balik, ana: 'U', acik: 'z', uzun: 0.85, kalin: 0.15, sirtBoy: 0.5, olcek: 0.9 },
  incikefali: { plan: balik, ana: 'U', acik: 'z', uzun: 0.9, kalin: 0.2 },
  alabalik: { plan: balik, ana: 'U', acik: 'z', benek: 'z', uzun: 0.95, kalin: 0.22 },
  mersin: { plan: balik, ana: 'U', acik: 'z', mersin: true, uzun: 1.25, kalin: 0.2, olcek: 1.2 },
  yunus: { plan: balik, ana: 'I', acik: 'i', gaga: true, yatayKuyruk: true, uzun: 1.2, kalin: 0.3, sirtBoy: 1.3, olcek: 1.2 },
  // yılanlar ve ejderler
  sahmeran: { plan: yilan, ana: 'v', acik: 'z', koyu: 'V', insanBas: 's', sac: 'k', tac: 'z', dik: 0.85, kalin: 0.15, halka: 18, uzun: 1.8, basOlcek: 1.6 },
  kumejderi: { plan: yilan, ana: 'd', acik: 'D', koyu: 'D', yele: 'D', boynuz: 'D', dik: 0.45, kalin: 0.2, uzun: 2.0, isikGoz: 'U', dil: true, olcek: 1.1 },
  evren: { plan: yilan, ana: 'B', acik: 'C', koyu: 'k', yele: 'z', boynuz: 'z', biyik: 'z', kanat: 'C', dik: 0.9, kalin: 0.2, halka: 20, uzun: 2.2, isikGoz: 'z', isik: 'f', olcek: 1.35 },
  idilejderi: { plan: yilan, ana: 'B', acik: 'C', koyu: 'k', yele: 'C', boynuz: 'C', biyik: 'C', dik: 0.8, kalin: 0.21, halka: 18, uzun: 2.2, olcek: 1.3 },
  vancanavari: { plan: yilan, ana: 'x', acik: 'C', koyu: 'X', yele: 'X', dik: 0.75, kalin: 0.22, halka: 18, uzun: 2.2, tumsek: true, isikGoz: 'z', olcek: 1.3 },
  // devler
  tepegoz: { plan: dev, ten: 's', giysi: 'T', kusak: 't', koyu: 't', tekGoz: true, sopa: 't', dis: true, olcek: 1.3 },
  yelbegen: { plan: dev, ten: 'f', koyu: 'F', basSay: 7, dis: true, olcek: 1.35 },
  karakoncolos: { plan: dev, ten: 'A', koyu: 'k', tuy: true, isikGoz: 'i', boynuz: 'i', tirnak: 'i', dis: true },
  gulyabani: { plan: dev, ten: 'A', koyu: 'k', tuy: true, isikGoz: 'u', tirnak: 'i', dis: true, olcek: 1.05 },
  // hayaletler
  albasti: { plan: hayalet, ana: 'P', koyu: 'p', yuz: 's', sac: 'd', isikGoz: 'U' },
  alkarisi: { plan: hayalet, ana: 'p', koyu: 'P', yuz: 's', sac: 'v' },
  erlikgolgesi: { plan: hayalet, ana: 'A', koyu: 'a', golge: true, isikGoz: 'U', olcek: 1.1 },
  karabasan: { plan: hayalet, ana: 'A', koyu: 'a', golge: true, isikGoz: 'U', olcek: 1.15 },
  batakcin: { plan: hayalet, ana: 'V', koyu: 'o', yosun: 'o', isikGoz: 'U' },
  // ağaç ruhları
  iye: { plan: agac, odun: 'T', yaprak: 'V', yaprak2: 'v', yaprak3: 'o', boy: 0.9, kalin: 0.24, tac: 0.5, isikGoz: 'z' },
  fidancik: { plan: agac, odun: 'T', yaprak: 'V', yaprak2: 'v', boy: 0.55, kalin: 0.15, tac: 0.32, tacSay: 4 },
  ulucinar: { plan: agac, odun: 'T', yaprak: 'V', yaprak2: 'v', yaprak3: 'o', boy: 1.3, kalin: 0.34, tac: 0.85, tacSay: 9, olcek: 1.2 },
  // ipek zinciri
  ipekcik: { plan: tirtil, ana: 'v', acik: 'V', boynuz: 'z' },
  koza: { plan: koza, ana: 'w', ip: 'i' },
  ipekkelebegi: { plan: kelebek, kanat: 'p', kanat2: 'P', benek: 'w', govde: 'k', olcek: 1.1 },
  // gök ruhları
  simsekcik: { plan: gokRuh, tur: 'simsek', ana: 'y', acik: 'z' },
  yildirimiyesi: { plan: gokRuh, tur: 'yildirim', ana: 'y', acik: 'z', olcek: 1.25 },
  bulutcuk: { plan: gokRuh, tur: 'bulut', ana: 'i', acik: 'I' },
  // ocak takımı
  kalkancik: { plan: ocak, tur: 'kalkan', ana: 'N', acik: 'M', gobek: 'y' },
  orscuk: { plan: ocak, tur: 'ors', ana: 'M', acik: 'N' },
  korukiyesi: { plan: ocak, tur: 'koruk', ana: 'T', burun: 'M', isikGoz: 'F' },
  // kabuk
  pulcuk: { plan: sarmal, ana: 'd', acik: 'D', dokunac: 'B' },
};
