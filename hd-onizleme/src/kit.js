// Yaratık yapım kiti (HD adım 3): her tür parçalardan (gövde, baş, burun/gaga, kulak/boynuz,
// kanat, kuyruk, bacak) kurulan düşük poligonlu bir model. Renkler klasik piksel çizimin
// paletinden gelir: harf → ../../src/cizimler.js içindeki P, türün kendi boyası (YARATIK[id].r) önce.
// Bütün modeller +X yönüne bakar, ayakları y=0'dadır .
import * as THREE from 'three';
import { P } from '../../src/cizimler.js';
import { YARATIK } from '../../src/veri.js';
import { TARIF2 } from './kit2.js';
import { kalici } from './bellek.js';

// ---------- renk ve malzeme ----------
const renk = (id, h) => (YARATIK[id] && YARATIK[id].r && YARATIK[id].r[h]) || P[h] || h;
const onbellek = new Map();
function mat(c, opt = {}) {
  const k = c + JSON.stringify(opt);
  if (!onbellek.has(k)) onbellek.set(k, kalici(new THREE.MeshStandardMaterial({ color: new THREE.Color(c), roughness: 0.85, flatShading: true, ...opt })));
  return onbellek.get(k);
}
const koyult = (c, f = 0.6) => '#' + new THREE.Color(c).multiplyScalar(f).getHexString();
const parlak = (c, g = 1.2) => ({ emissive: new THREE.Color(c), emissiveIntensity: g });

// ---------- geometri yardımcıları ----------
const top = (r, d = 1) => new THREE.IcosahedronGeometry(r, d);
function parca(geo, m, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1) {
  const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); return o;
}
function eksen(o, rx = 0, ry = 0, rz = 0) { o.rotation.set(rx, ry, rz); return o; }
function golgeli(g) { g.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = !m.userData.golgeAlmaz; } }); return g; }
// Göz: ak + bebek (oyunun sevimli tarzı); parlayan göz için renk verilir.
function goz(r, x, y, z, bebek = '#1a120a', isik = null) {
  const g = new THREE.Group(); g.position.set(x, y, z);
  if (isik) { g.add(parca(top(r, 1), mat(isik, parlak(isik, 1.6)))); return g; }
  g.add(parca(top(r, 1), mat('#f4f0e6')));
  g.add(parca(top(r * 0.62, 1), mat(bebek), r * 0.5, 0, 0));
  g.add(parca(top(r * 0.2, 0), mat('#ffffff', parlak('#ffffff', 0.6)), r * 0.85, r * 0.3, 0));
  return g;
}
function gozCifti(g, r, x, y, z, bebek, isik) { g.add(goz(r, x, y, z, bebek, isik), goz(r, x, y, -z, bebek, isik)); }

// =========================================================================
// DÖRT AYAKLI: at, eşek, aslan yavrusu, köpek, kedi, kuzu, kirpi, ayı, tavşan
// =========================================================================
function dortAyakli(id, o) {
  const g = new THREE.Group(), s = o.olcek || 1;
  const ana = renk(id, o.ana), acik = renk(id, o.acik || o.ana), koyu = o.koyu ? renk(id, o.koyu) : koyult(ana);
  const L = (o.uzun || 0.9) * s, R = (o.kalin || 0.34) * s, H = (o.bacak || 0.5) * s;
  const gy = H + R * 0.75;
  // gövde (yünlüyse kabarık toplar)
  const govde = new THREE.Group(); govde.position.y = gy; g.add(govde);
  if (o.yun) {
    const ym = mat(renk(id, o.yun), { roughness: 1 });
    for (let i = 0; i < 11; i++) {
      const a = (i / 11) * Math.PI * 2, x = Math.cos(a) * L * 0.38, yy = Math.sin(a * 2) * R * 0.25 + R * 0.25, z = Math.sin(a) * R * 0.55;
      govde.add(parca(top(R * 0.62, 1), ym, x, yy, z));
    }
    govde.add(parca(top(R, 1), ym, 0, 0, 0, L / R * 0.62, 0.95, 1));
  } else {
    govde.add(parca(top(R, 1), mat(ana), 0, 0, 0, L / R * 0.62, 0.92, 0.95));
    govde.add(parca(top(R * 0.8, 1), mat(acik), L * 0.12, -R * 0.28, 0, L / R * 0.45, 0.6, 0.8)); // karın/göğüs
  }
  // çizgiler (tekir)
  if (o.cizgi) for (let i = -2; i <= 2; i++) govde.add(eksen(parca(new THREE.TorusGeometry(R * 0.93, R * 0.07, 3, 10, Math.PI), mat(koyu), i * L * 0.16, 0.02, 0, 1, 1, 1.02), 0, Math.PI / 2, 0));
  // dikenler (kirpi)
  if (o.diken) {
    const dm = mat(renk(id, o.diken)), dm2 = mat(renk(id, o.diken2 || o.diken));
    for (let i = 0; i < 40; i++) {
      const u = Math.random() * Math.PI * 0.9 + 0.1, v = Math.random() * Math.PI;
      const nx = Math.cos(u) * 0.62, ny = Math.sin(u) * Math.sin(v), nz = Math.sin(u) * Math.cos(v);
      const n = new THREE.Vector3(nx * L / R * 0.62, ny, nz).normalize();
      const c = parca(new THREE.ConeGeometry(R * 0.17, R * 1.0, 4), i % 2 ? dm : dm2, n.x * L * 0.45, n.y * R * 0.85, n.z * R * 0.85);
      c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n.clone().add(new THREE.Vector3(-0.6, 0, 0)).normalize());
      govde.add(c);
    }
  }
  // hörgüç (Buğra)
  if (o.horguc) govde.add(parca(top(R * 0.62, 1), mat(ana), -L * 0.05, R * 0.75, 0, 1.2, 1, 0.85));
  // benekler (pars, irbis): gövde elipsinin üst yarısına yassı lekeler
  if (o.benek) {
    const bm = mat(renk(id, o.benek)), rx = L * 0.62, ry = R * 0.92, rz = R * 0.95;
    for (let i = 0; i < 26; i++) {
      const th = 0.15 * Math.PI + Math.random() * 0.7 * Math.PI, ph = 0.12 * Math.PI + Math.random() * 0.76 * Math.PI;
      const n = new THREE.Vector3(Math.cos(th) / rx, Math.sin(th) * Math.sin(ph) / ry, Math.sin(th) * Math.cos(ph) / rz).normalize();
      const b = parca(top(R * (0.09 + Math.random() * 0.06), 0), bm, rx * Math.cos(th) * 1.0, ry * Math.sin(th) * Math.sin(ph) * 1.0, rz * Math.sin(th) * Math.cos(ph) * 1.0, 1, 0.35, 1);
      b.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n); govde.add(b);
    }
  }
  // kanatlar (Tulpar): sırtta, tüy katmanlı
  const kanatlar = [];
  if (o.kanat) {
    const k1 = mat(renk(id, o.kanat)), k2 = mat(renk(id, o.kanat2 || o.kanat));
    [1, -1].forEach((yon) => {
      const k = new THREE.Group(); k.position.set(L * 0.12, gy + R * 0.7, yon * R * 0.45); g.add(k); kanatlar.push(k);
      for (let i = 0; i < 5; i++) { // öndeki uzun uçuş tüylerinden arkadaki kısalara, geriye taranmış
        const uz = R * (3.4 - i * 0.5), pv = new THREE.Group(); pv.position.set(-i * R * 0.22, -i * R * 0.03, 0); pv.rotation.y = -yon * (0.15 + i * 0.2); k.add(pv);
        const t = parca(top(R * 0.5, 1), i % 2 ? k2 : k1, 0, 0, yon * uz * 0.5, 0.75, 0.12, uz / R); t.userData.golgeAlmaz = true; pv.add(t);
      }
    });
  }
  // bacaklar
  const ayak = [];
  const by = [[L * 0.32, R * 0.5], [L * 0.32, -R * 0.5], [-L * 0.32, R * 0.5], [-L * 0.32, -R * 0.5]];
  by.forEach(([x, z]) => {
    const p = new THREE.Group(); p.position.set(x, H + R * 0.2, z);
    const kal = (o.bacakKalin || 0.11) * s;
    p.add(parca(new THREE.CylinderGeometry(kal, kal * 0.85, H + R * 0.2, 6), mat(o.yun ? acik : ana), 0, -(H + R * 0.2) / 2, 0));
    p.add(parca(new THREE.CylinderGeometry(kal * 1.05, kal * 1.15, 0.08 * s, 6), mat(o.toynak ? '#2a2018' : koyu), 0, -(H + R * 0.2) + 0.04 * s, 0));
    g.add(p); ayak.push(p);
  });
  // boyun + baş
  const bas = new THREE.Group();
  const B = (o.bas || 0.26) * s;
  if (o.at) {
    const boyun = parca(new THREE.CylinderGeometry(R * 0.42, R * 0.6, R * 1.9, 7), mat(ana), L * 0.5, gy + R * 0.75, 0);
    boyun.rotation.z = -0.55; g.add(boyun);
    bas.position.set(L * 0.5 + R * 0.75, gy + R * 1.55, 0);
  } else bas.position.set(L * 0.5 + B * 0.55, gy + R * (o.basY ?? 0.55), 0);
  g.add(bas);
  bas.add(parca(top(B, 1), mat(o.yun ? renk(id, o.yuz || o.ana) : ana), 0, 0, 0, o.at ? 1.15 : 1, 0.95, 0.92));
  const bL = (o.burun ?? 0.6) * B;
  if (bL > 0) {
    const bm = mat(o.maske ? renk(id, o.maske) : acik);
    bas.add(parca(top(B * 0.62, 1), bm, B * 0.55 + bL * 0.45, -B * 0.25, 0, (bL + B * 0.4) / (B * 1.1), 0.75, 0.85));
    bas.add(parca(top(B * 0.17, 0), mat('#2a2a2a'), B * 0.6 + bL * 0.95, -B * 0.12, 0));
  }
  gozCifti(bas, B * 0.24, B * 0.62, B * 0.22, B * 0.45, o.gozBebek ? renk(id, o.gozBebek) : '#1a120a');
  // kulaklar
  const kulak = [];
  const km = mat(ana), kim = mat(o.kulakIc ? renk(id, o.kulakIc) : acik);
  [1, -1].forEach((yon) => {
    const k = new THREE.Group(); k.position.set(-B * 0.1, B * 0.72, yon * B * 0.5); bas.add(k); kulak.push(k);
    if (o.kulak === 'sarkik') { k.position.y = B * 0.45; k.position.z = yon * B * 0.85; k.add(parca(top(B * 0.32, 0), mat(koyu), 0, -B * 0.25, 0, 0.6, 1.4, 0.35)); }
    else if (o.kulak === 'yuvarlak') k.add(parca(top(B * 0.28, 1), km, 0, 0, 0, 1, 1, 0.55));
    else if (o.kulak === 'uzun' || o.kulak === 'tavsan') {
      const uz = o.kulak === 'tavsan' ? 2.6 : 1.9;
      k.add(eksen(parca(top(B * 0.3, 1), km, 0, B * 0.3 * uz * 0.8, 0, 0.55, uz, 0.3), yon * 0.25, 0, 0.12));
      k.add(eksen(parca(top(B * 0.2, 1), kim, 0.04, B * 0.3 * uz * 0.8, 0, 0.4, uz * 1.2, 0.25), yon * 0.25, 0, 0.12));
    } else if (o.kulak === 'yan') { k.position.y = B * 0.35; k.position.z = yon * B * 0.95; k.add(eksen(parca(top(B * 0.3, 1), mat(koyu), 0, 0, yon * B * 0.15, 0.5, 0.35, 1.3), 0, 0, -0.3)); }
    else { // sivri
      k.add(parca(new THREE.ConeGeometry(B * 0.3, B * 0.75, 4), km, 0, B * 0.3, 0));
      k.add(parca(new THREE.ConeGeometry(B * 0.17, B * 0.5, 4), kim, B * 0.08, B * 0.25, 0));
    }
  });
  // yele
  if (o.yele === 'at') {
    const ym = mat(renk(id, o.yeleRenk));
    for (let i = 0; i < 6; i++) g.add(eksen(parca(new THREE.BoxGeometry(R * 0.35, R * 0.5, R * 0.18), ym, L * 0.38 + i * R * 0.17, gy + R * 0.95 + i * R * 0.15, 0), 0, 0, -0.5));
    bas.add(parca(new THREE.BoxGeometry(B * 0.4, B * 0.35, B * 0.3), ym, B * 0.35, B * 0.85, 0)); // perçem
  } else if (o.yele === 'arslan') {
    const ym = mat(renk(id, o.yeleRenk), { roughness: 1 });
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      bas.add(parca(top(B * 0.36, 0), ym, -B * 0.3, Math.cos(a) * B * 0.85, Math.sin(a) * B * 0.85));
    }
  }
  // boynuz (koç)
  // koç boynuzu: başın iki yanında, yandan bakınca sarmal
  if (o.boynuz) [1, -1].forEach((yon) => {
    const bm2 = mat(renk(id, o.boynuz));
    bas.add(eksen(parca(new THREE.TorusGeometry(B * 0.4, B * 0.16, 5, 12, Math.PI * 1.55), bm2, -B * 0.2, B * 0.3, yon * B * 0.78), yon * 0.25, 0, 0.9));
    bas.add(parca(top(B * 0.17, 0), bm2, -B * 0.05, B * 0.72, yon * B * 0.62)); // dip
  });
  // geyik boynuzu (maral, ak geyik): her yanda ana dal + üç çatal
  if (o.geyik) {
    const gm = mat(renk(id, o.geyik), o.geyikIsik ? parlak(renk(id, o.geyik), 0.6) : {});
    [1, -1].forEach((yon) => {
      const d = new THREE.Group(); d.position.set(-B * 0.15, B * 0.75, yon * B * 0.35); d.rotation.set(yon * -0.35, 0, 0.35); bas.add(d);
      const boy = B * 2.4 * (o.geyikBoy || 1);
      d.add(parca(new THREE.CylinderGeometry(B * 0.06, B * 0.1, boy, 5), gm, 0, boy / 2, 0));
      [0.3, 0.55, 0.8].forEach((f, i) => d.add(eksen(parca(new THREE.CylinderGeometry(B * 0.04, B * 0.07, boy * 0.4, 4), gm, boy * 0.12, boy * f + boy * 0.12, 0), 0, 0, -0.9 + i * 0.15)));
      d.add(eksen(parca(new THREE.CylinderGeometry(B * 0.03, B * 0.05, boy * 0.35, 4), gm, -boy * 0.1, boy * 1.05, 0), 0, 0, 0.6));
    });
  }
  // keçi/ceylan boynuzu: yukarı kalkıp geriye kıvrılan yay
  if (o.keci) {
    const km2 = mat(renk(id, o.keci)), r = B * (o.keciBoy || 0.6);
    [1, -1].forEach((yon) => {
      const d = new THREE.Group(); d.position.set(-B * 0.05, B * 0.7, yon * B * 0.28); d.rotation.x = yon * -0.15; bas.add(d);
      d.add(parca(new THREE.TorusGeometry(r, B * 0.09, 4, 9, Math.PI * 0.75), km2, -r, 0, 0));
    });
  }
  // kuyruk
  const kuyruk = new THREE.Group(); kuyruk.position.set(-L * 0.52, gy + R * 0.3, 0); g.add(kuyruk);
  const ku = o.kuyruk || 'ince', kr = mat(o.kuyrukRenk ? renk(id, o.kuyrukRenk) : ana);
  if (ku === 'at') { kuyruk.add(eksen(parca(top(R * 0.35, 1), mat(renk(id, o.yeleRenk)), -R * 0.25, -R * 0.75, 0, 0.6, 2.2, 0.6), 0, 0, -0.35)); }
  else if (ku === 'firca') { kuyruk.add(eksen(parca(new THREE.CylinderGeometry(0.035 * s, 0.05 * s, L * 0.55, 5), kr, -L * 0.18, -L * 0.12, 0), 0, 0, -1.0)); kuyruk.add(parca(top(0.09 * s, 0), mat(o.yeleRenk ? renk(id, o.yeleRenk) : koyu), -L * 0.38, -L * 0.3, 0)); }
  else if (ku === 'kivrik') { kuyruk.add(eksen(parca(new THREE.TorusGeometry(R * 0.35, R * 0.12, 5, 10, Math.PI * 1.3), kr, -R * 0.15, R * 0.35, 0), 0, 0, -0.6)); }
  else if (ku === 'gur') { // kurt/tilki: gür, aşağı sarkan; ucu ak olabilir
    kuyruk.add(eksen(parca(top(R * 0.36, 1), kr, -R * 0.55, -R * 0.45, 0, 0.75, 2.1, 0.75), 0, 0, -0.9));
    if (o.kuyrukUc) kuyruk.add(parca(top(R * 0.2, 1), mat(renk(id, o.kuyrukUc)), -R * 1.15, -R * 0.95, 0));
  } else if (ku === 'kurek') kuyruk.add(eksen(parca(new THREE.BoxGeometry(R * 1.1, R * 0.12, R * 0.6), mat(koyu), -R * 0.6, -R * 0.45, 0), 0, 0, 0.35));
  else if (ku === 'ponpon' || ku === 'kisa') kuyruk.add(parca(top(R * (ku === 'ponpon' ? 0.38 : 0.22), 1), mat(ku === 'ponpon' ? acik : ana), -R * 0.1, 0, 0));
  else { const c = parca(new THREE.CylinderGeometry(0.03 * s, 0.07 * s, L * 0.75, 5), kr, -L * 0.25, L * 0.25, 0); c.rotation.z = 0.75; kuyruk.add(c); } // ince, yukarı kalkık
  // od tayının kıvılcımları
  const kivilcim = [];
  if (o.kivilcim) for (let i = 0; i < 4; i++) { const k = parca(top(0.035 * s, 0), mat('#ffb04a', parlak('#ff9a3a', 2.5))); k.userData.f = i / 4; bas.add(k); kivilcim.push(k); }
  g.userData = {
    ayak, bas, kuyruk, kuyruk2: kuyruk, kulak, kivilcim,
    anim: (t) => {
      govde.scale.y = 1 + Math.sin(t * 2.4) * 0.025;
      bas.rotation.z = Math.sin(t * 1.3) * 0.05; bas.rotation.y = Math.sin(t * 0.7) * 0.12;
      kuyruk.rotation.y = Math.sin(t * (ku === 'kivrik' ? 9 : 4)) * (ku === 'gur' ? 0.2 : 0.35);
      kanatlar.forEach((k, i) => { k.rotation.x = (i ? 1 : -1) * (0.35 + Math.sin(t * 2.6) * 0.4); });
      kulak.forEach((k, i) => { k.rotation.x = Math.max(0, Math.sin(t * 0.9 + i * 0.4) - 0.85) * 2 * (i ? -1 : 1); });
      kivilcim.forEach((k) => { const f = (t * 1.4 + k.userData.f) % 1; k.position.set(B * 0.7 + bL + f * 0.35, -B * 0.1 + f * 0.25, Math.sin(f * 9 + k.userData.f * 6) * 0.12); k.scale.setScalar(1 - f); });
    },
  };
  return g;
}

// =========================================================================
// KUŞ ve YARASA
// =========================================================================
function kus(id, o) {
  const g = new THREE.Group(), s = o.olcek || 1;
  const ana = renk(id, o.ana), acik = renk(id, o.acik || o.ana), koyu = o.koyu ? renk(id, o.koyu) : koyult(ana);
  const R = 0.32 * s, H = o.zar ? 0 : (o.bacak || 0.32) * s, by = o.baykus;
  const govde = new THREE.Group(); govde.position.y = H + R * (by ? 1.15 : 1) + (o.zar ? 0.55 : 0); g.add(govde);
  if (by) govde.add(parca(top(R, 1), mat(ana), 0, 0, 0, 0.95, 1.25, 0.95)); // baykuş dik durur
  else govde.add(eksen(parca(top(R, 1), mat(ana), 0, 0, 0, 1.25, 0.95, 0.9), 0, 0, o.zar ? 0 : 0.25));
  govde.add(parca(top(R * 0.75, 1), mat(acik), R * (by ? 0.35 : 0.45), -R * 0.15, 0, by ? 0.7 : 0.9, by ? 1.3 : 1, 0.85)); // göğüs
  // uzun boyun (leylek, turna, flamingo, kaz)
  const BY = (o.boyun || 0) * s;
  if (BY) govde.add(eksen(parca(new THREE.CylinderGeometry(R * 0.16, R * 0.24, BY, 6), mat(o.boyunRenk ? renk(id, o.boyunRenk) : ana), R * 1.0 + BY * 0.12, R * 0.6 + BY * 0.45, 0), 0, 0, -0.25));
  // baş
  const bas = new THREE.Group(); bas.position.set(R * (by ? 0.25 : 1.05) + BY * 0.25, R * (by ? 1.25 : 0.75) + BY * 0.9, 0); govde.add(bas);
  const B = R * (by ? 0.85 : 0.62) * (o.basOlcek || 1);
  bas.add(parca(top(B, 1), mat(o.basRenk ? renk(id, o.basRenk) : ana), 0, 0, 0, by ? 0.6 : 1, 1, 1));
  // taç tüyleri (hüdhüd, kelaynak)
  if (o.tepelik) {
    const tm = mat(renk(id, o.tepelik)), um = mat(renk(id, o.tepelikUc || o.tepelik));
    for (let i = 0; i < 5; i++) {
      const a = -0.9 + i * 0.4, uz = B * (o.tepelikBoy || 1.1);
      const tg = new THREE.Group(); tg.position.set(-B * 0.1, B * 0.6, 0); tg.rotation.z = a; bas.add(tg);
      tg.add(parca(new THREE.BoxGeometry(B * 0.16, uz, B * 0.08), tm, 0, uz / 2, 0));
      tg.add(parca(new THREE.BoxGeometry(B * 0.17, uz * 0.25, B * 0.09), um, 0, uz * 0.95, 0));
    }
  }
  // baykuş: kulak tüyleri ve yüz diski
  if (by) {
    [1, -1].forEach((y) => bas.add(eksen(parca(new THREE.ConeGeometry(B * 0.16, B * 0.6, 4), mat(koyu), -B * 0.05, B * 0.95, y * B * 0.5), y * 0.35, 0, 0.15)));
    bas.add(parca(new THREE.CylinderGeometry(B * 0.85, B * 0.85, B * 0.1, 12), mat(acik), B * 0.66, 0, 0, 1, 1, 1).rotateZ(Math.PI / 2));
  }
  if (o.boyunluk) bas.add(eksen(parca(new THREE.TorusGeometry(B * 0.85, B * 0.2, 4, 12), mat(renk(id, o.boyunluk), { metalness: 0.4, roughness: 0.4 }), -B * 0.3, -B * 0.6, 0), 0, Math.PI / 2, 0.4));
  if (by) [1, -1].forEach((y) => { // iri, öne bakan baykuş gözleri: altın halka + kara bebek
    bas.add(eksen(parca(new THREE.CylinderGeometry(B * 0.32, B * 0.32, B * 0.06, 12), mat(renk(id, o.gozHalka || 'z'), parlak(renk(id, o.gozHalka || 'z'), 0.25)), B * 0.73, B * 0.1, y * B * 0.36), 0, 0, Math.PI / 2));
    bas.add(eksen(parca(new THREE.CylinderGeometry(B * 0.16, B * 0.16, B * 0.07, 10), mat('#1a120a'), B * 0.76, B * 0.1, y * B * 0.36), 0, 0, Math.PI / 2));
  });
  else gozCifti(bas, B * 0.3, B * 0.55, B * 0.2, B * 0.5, '#1a120a', o.isikGoz ? renk(id, o.isikGoz) : null);
  if (o.gaga) {
    const gm = mat(renk(id, o.gaga));
    const gu = B * (o.kanca ? 0.8 : 0.65) * (o.gagaBoy || 1);
    const ga = eksen(parca(new THREE.ConeGeometry(B * 0.32 * (by ? 0.6 : 1), gu, 5), gm, B * 0.7 + gu * 0.5, -B * 0.12, 0), 0, 0, -Math.PI / 2 - (o.gagaEgik || 0));
    bas.add(ga);
    if (o.kanca) bas.add(eksen(parca(new THREE.ConeGeometry(B * 0.12, B * 0.35, 4), gm, B * 1.35, -B * 0.32, 0), 0, 0, Math.PI));
  }
  // yarasa kulakları
  if (o.zar) [1, -1].forEach((y) => bas.add(eksen(parca(new THREE.ConeGeometry(B * 0.3, B * 0.9, 4), mat(ana), -B * 0.1, B * 0.85, y * B * 0.45), y * 0.3, 0, 0)));
  // kanatlar: omuzda dönen grup
  const kanatlar = [];
  [1, -1].forEach((yon) => {
    const k = new THREE.Group(); k.position.set(R * 0.1, R * 0.35, yon * R * 0.75); govde.add(k); kanatlar.push(k);
    if (by) { k.position.set(-R * 0.05, R * 0.45, yon * R * 0.72); k.rotation.order = 'XZY'; k.rotation.z = 1.2; } // baykuş kanatlarını yanına katlar
    if (o.zar) {
      const sek = new THREE.Shape(); sek.moveTo(0, 0); sek.lineTo(-0.2, 1.0); sek.quadraticCurveTo(-0.35, 0.8, -0.45, 0.95); sek.quadraticCurveTo(-0.55, 0.6, -0.75, 0.75); sek.quadraticCurveTo(-0.7, 0.35, -0.9, 0.4); sek.lineTo(-0.3, 0);
      const z = new THREE.Mesh(new THREE.ShapeGeometry(sek), mat(renk(id, o.zar), { side: THREE.DoubleSide }));
      z.scale.setScalar(s * 0.9); z.rotation.x = yon * Math.PI / 2; k.add(z);
      const kemik = parca(new THREE.CylinderGeometry(0.02 * s, 0.02 * s, 0.9 * s, 4), mat(ana), -0.1 * s, 0, yon * 0.45 * s); kemik.rotation.x = Math.PI / 2; kemik.rotation.z = 0.2; k.add(kemik);
    } else {
      k.add(eksen(parca(top(R * 0.75, 1), mat(o.kanatRenk ? renk(id, o.kanatRenk) : koyult(ana, 0.85)), -R * 0.35, 0, yon * R * 0.3, 1.5, 0.35, 0.75), 0, 0, 0.25));
      k.add(eksen(parca(top(R * 0.45, 0), mat(koyu), -R * 1.05, -R * 0.12, yon * R * 0.25, 1.4, 0.25, 0.6), 0, 0, 0.3)); // uç tüyler
    }
  });
  // kuyruk yelpazesi
  if (!o.zar) for (let i = -1; i <= 1; i++) govde.add(eksen(parca(new THREE.BoxGeometry(R * 0.9, R * 0.08, R * 0.32), mat(i ? koyu : ana), -R * 1.35, -R * 0.15, i * R * 0.22), 0, i * 0.35, 0.35));
  // uzun kuyruk tüyleri (Zümrüdüanka, Hüma): kilim gibi sarkan, rüzgârda dalgalanan
  const uzunTuy = [];
  if (o.kuyrukUzun) o.kuyrukUzun.forEach((h, i, a) => {
    const c = renk(id, h), t = new THREE.Group(); t.position.set(-R * 1.2, -R * 0.1, (i - (a.length - 1) / 2) * R * 0.28); govde.add(t); uzunTuy.push(t);
    const uz = R * (4.2 - Math.abs(i - (a.length - 1) / 2) * 0.9);
    t.add(eksen(parca(top(R * 0.3, 1), mat(c, o.parlakTuy ? parlak(c, 0.35) : {}), -uz * 0.5, 0, 0, uz / R / 0.6 * 0.5, 0.18, 0.75), 0, 0, 0));
    t.add(parca(top(R * 0.22, 1), mat(renk(id, o.tuyUc || h), parlak(renk(id, o.tuyUc || h), 0.4)), -uz, 0, 0, 1, 0.3, 1));
    t.rotation.z = 0.35; t.rotation.y = (i - (a.length - 1) / 2) * 0.18;
  });
  // bacaklar
  if (!o.zar) {
    const bm = mat(renk(id, o.bacakRenk || o.gaga || 'm'));
    [1, -1].forEach((y) => {
      g.add(parca(new THREE.CylinderGeometry(0.025 * s, 0.025 * s, H + 0.05, 5), bm, 0, H / 2, y * R * 0.35));
      g.add(parca(new THREE.BoxGeometry(0.16 * s, 0.03, 0.1 * s), bm, 0.04 * s, 0.015, y * R * 0.35));
    });
  }
  g.userData = {
    bas,
    anim: (t) => {
      const h = o.zar ? 9 : 2.2, a = o.zar ? 0.65 : 0.12;
      kanatlar.forEach((k, i) => { k.rotation.x = (i ? 1 : -1) * Math.sin(t * h) * a; });
      uzunTuy.forEach((u, i) => { u.rotation.z = 0.35 + Math.sin(t * 1.6 + i * 0.6) * 0.12; });
      if (o.zar) govde.position.y = 0.55 + R + Math.sin(t * 4.5) * 0.08;
      bas.rotation.y = Math.sin(t * 1.1) * 0.25 + (Math.sin(t * 0.37) > 0.8 ? 0.4 : 0);
      bas.rotation.z = o.zar ? 0 : Math.max(0, Math.sin(t * 1.7) - 0.7) * 0.8;
    },
  };
  return g;
}

// =========================================================================
// BÖCEK: bal arısı, gelin böceği
// =========================================================================
function bocek(id, o) {
  const g = new THREE.Group(), s = o.olcek || 1;
  const R = 0.3 * s, ucan = !!o.saydamKanat;
  const govde = new THREE.Group(); govde.position.y = ucan ? 0.75 : R * 0.75; g.add(govde);
  const kara = mat('#1a120a');
  if (o.kabuk) {
    govde.add(parca(new THREE.SphereGeometry(R, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), mat(renk(id, o.kabuk), { roughness: 0.35 }), 0, -R * 0.2, 0, 1.2, 1, 1));
    govde.add(parca(new THREE.BoxGeometry(R * 2.3, R * 0.06, R * 0.06), kara, 0, R * 0.78, 0));
    [[0.45, 0.5], [-0.35, 0.55], [0.1, 0.75], [0.5, -0.5], [-0.35, -0.55], [0.1, -0.75]].forEach(([x, z]) => {
      const n = new THREE.Vector3(x, 0.75, z).normalize();
      govde.add(parca(top(R * 0.17, 0), kara, n.x * R * 1.18, n.y * R - R * 0.2, n.z * R, 1, 0.5, 1));
    });
  } else {
    govde.add(parca(top(R, 1), mat(renk(id, o.ana)), -R * 0.3, 0, 0, 1.35, 0.9, 0.9));
    for (let i = 0; i < 3; i++) govde.add(eksen(parca(new THREE.TorusGeometry(R * 0.85, R * 0.13, 4, 12), kara, -R * (0.1 + i * 0.4), 0, 0, 1, 1.0 - i * 0.12, 1.0 - i * 0.12), 0, Math.PI / 2, 0));
    govde.add(eksen(parca(new THREE.ConeGeometry(R * 0.12, R * 0.4, 4), kara, -R * 1.75, 0, 0), 0, 0, Math.PI / 2)); // iğne
    govde.add(parca(top(R * 0.62, 1), mat(renk(id, o.ana)), R * 0.65, 0.02, 0)); // göğüs
  }
  let isikK = null;
  if (o.isikKuyruk) {
    const c = renk(id, o.isikKuyruk);
    isikK = parca(top(R * 0.5, 1), mat(c, parlak(c, 1.8)), -R * 1.05, -R * 0.15, 0, 1.1, 0.8, 0.9); govde.add(isikK);
    const pl = new THREE.PointLight(new THREE.Color(c), 2.5, 2.5); pl.position.set(-R * 1.3, 0, 0); govde.add(pl); isikK.userData.pl = pl;
  }
  const bas = new THREE.Group(); bas.position.set(R * (o.kabuk ? 1.05 : 1.2), o.kabuk ? -R * 0.05 : R * 0.1, 0); govde.add(bas);
  bas.add(parca(top(R * 0.48, 1), kara));
  if (o.kabuk) [1, -1].forEach((y) => bas.add(parca(top(R * 0.1, 0), mat('#f4f0e6'), R * 0.15, R * 0.3, y * R * 0.25)));
  gozCifti(bas, R * 0.2, R * 0.32, R * 0.12, R * 0.28);
  [1, -1].forEach((y) => { // duyargalar
    const d = parca(new THREE.CylinderGeometry(0.012, 0.012, R * 0.8, 3), kara, R * 0.25, R * 0.65, y * R * 0.2); d.rotation.set(y * 0.4, 0, -0.5); bas.add(d);
    bas.add(parca(top(R * 0.07, 0), kara, R * 0.45, R * 0.98, y * R * 0.35));
  });
  // altı bacak
  const bacak = [];
  for (let i = 0; i < 6; i++) {
    const y = i % 2 ? 1 : -1, x = (Math.floor(i / 2) - 1) * R * 0.55 + R * 0.1;
    const p = new THREE.Group(); p.position.set(x, -R * 0.3, y * R * 0.5); govde.add(p);
    const b = parca(new THREE.CylinderGeometry(0.018 * s, 0.014 * s, R * 1.2, 4), kara, 0, -R * 0.45, y * R * 0.3); b.rotation.x = y * 0.65; p.add(b); bacak.push(p);
  }
  // kanatlar
  const kanat = [];
  if (ucan) [1, -1].forEach((y) => {
    const k = new THREE.Group(); k.position.set(R * 0.4, R * 0.55, y * R * 0.2); govde.add(k); kanat.push(k);
    k.add(eksen(parca(top(R * 0.55, 1), mat(renk(id, o.saydamKanat), { transparent: true, opacity: 0.55, roughness: 0.2 }), -R * 0.35, R * 0.1, y * R * 0.55, 1.3, 0.12, 0.75), 0, y * 0.4, 0));
  });
  g.userData = {
    bas,
    anim: (t) => {
      if (ucan) { kanat.forEach((k, i) => { k.rotation.x = (i ? 1 : -1) * (0.3 + Math.sin(t * 38) * 0.45); }); govde.position.y = 0.75 + Math.sin(t * 3) * 0.06; govde.rotation.z = Math.sin(t * 1.7) * 0.06; }
      else bacak.forEach((b, i) => { b.rotation.z = Math.sin(t * 9 + i) * 0.12; });
      if (isikK) { const p = 0.6 + Math.max(0, Math.sin(t * 2.2)) * 1.6; isikK.material.emissiveIntensity = p; isikK.userData.pl.intensity = p * 1.5; }
      bas.rotation.y = Math.sin(t * 0.9) * 0.2;
    },
  };
  return g;
}

// =========================================================================
// İYE / RUH: su (damla), od (alev), kaya, demir
// =========================================================================
function iye(id, o) {
  const g = new THREE.Group(), s = o.olcek || 1;
  const ana = renk(id, o.ana), acik = renk(id, o.acik || o.ana);
  const govde = new THREE.Group(); govde.position.y = 0.75 * s; g.add(govde);
  const R = 0.38 * s, ek = [];
  let isik = null;
  if (o.tur === 'su') {
    const sm = mat(ana, { transparent: true, opacity: 0.82, roughness: 0.15, metalness: 0.1, emissive: new THREE.Color(ana), emissiveIntensity: 0.15 });
    govde.add(parca(top(R, 2), sm, 0, 0, 0, 1, 0.9, 1));
    govde.add(parca(new THREE.ConeGeometry(R * 0.72, R * 1.3, 10), sm, -R * 0.15, R * 0.95, 0));
    govde.add(parca(top(R * 0.55, 1), mat(acik, parlak(acik, 0.5)), 0, -R * 0.05, 0));
    for (let i = 0; i < 3; i++) { const d = parca(top(R * 0.16, 1), sm); d.userData.f = i / 3; govde.add(d); ek.push(d); }
  } else if (o.tur === 'od') {
    const kat = [['O', 1, 1.2], ['F', 0.75, 1.5], ['f', 0.5, 1.9]];
    kat.forEach(([h, r, y], i) => {
      const c = renk(id, h);
      const k = parca(new THREE.ConeGeometry(R * r, R * y * 1.4, 7), mat(c, { ...parlak(c, 0.55 - i * 0.12), transparent: i > 0, opacity: 1 - i * 0.12 }), 0, R * y * 0.35, 0);
      govde.add(k); ek.push(k);
    });
    govde.add(parca(top(R * 0.95, 1), mat(renk(id, 'O'), parlak(renk(id, 'f'), 0.5)), 0, 0, 0, 1, 0.85, 1));
    isik = new THREE.PointLight(0xff9a3a, 6, 4); isik.position.y = 0.3; govde.add(isik);
  } else if (o.tur === 'kaya') {
    govde.add(parca(new THREE.DodecahedronGeometry(R, 0), mat(ana, { roughness: 1 }), 0, 0, 0, 1.05, 1, 1));
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const t = parca(new THREE.DodecahedronGeometry(R * (0.3 + (i % 2) * 0.12), 0), mat(i % 2 ? acik : ana, { roughness: 1 }), Math.cos(a) * R * 1.35, Math.sin(i * 1.7) * R * 0.4, Math.sin(a) * R * 1.35);
      t.userData.a = a; govde.add(t); ek.push(t);
    }
    govde.add(parca(top(R * 0.3, 0), mat(renk(id, 'v')), -R * 0.2, R * 0.85, R * 0.2, 1, 0.4, 1)); // yosun
  } else if (o.tur === 'demir') {
    const dm = mat(ana, { metalness: 0.25, roughness: 0.45 }), am = mat(acik, { metalness: 0.25, roughness: 0.4 });
    govde.add(parca(new THREE.CylinderGeometry(R * 0.75, R * 0.9, R * 1.4, 8), dm));
    govde.add(parca(new THREE.SphereGeometry(R * 0.8, 8, 5, 0, Math.PI * 2, 0, Math.PI / 2), am, 0, R * 0.7, 0)); // tolga
    govde.add(parca(new THREE.ConeGeometry(R * 0.12, R * 0.5, 4), am, 0, R * 1.65, 0)); // tepelik
    const kor = renk(id, 'O');
    govde.add(parca(top(R * 0.28, 1), mat(kor, parlak(kor, 2)), R * 0.72, -R * 0.15, 0, 0.4, 1, 1)); // göğüste kor
    [1, -1].forEach((y) => { const k = parca(top(R * 0.25, 0), dm, R * 0.1, -R * 0.1, y * R * 1.05, 1, 1.4, 1); govde.add(k); ek.push(k); }); // yumruklar
    isik = new THREE.PointLight(0xff9a3a, 3, 2.5); isik.position.set(R, 0, 0); govde.add(isik);
  }
  const bas = new THREE.Group(); bas.position.set(R * 0.75, o.tur === 'demir' ? R * 0.35 : R * 0.2, 0); govde.add(bas);
  const gozRenk = o.gozIsik ? renk(id, o.gozIsik) : null;
  gozCifti(bas, R * 0.2, 0, 0, R * 0.32, '#1a120a', gozRenk);
  g.userData = {
    bas,
    anim: (t) => {
      govde.position.y = 0.75 * s + Math.sin(t * 2.2) * 0.1; govde.rotation.y = Math.sin(t * 0.8) * 0.15;
      if (o.tur === 'su') ek.forEach((d) => { const a = t * 1.6 + d.userData.f * 6.28; d.position.set(Math.cos(a) * R * 1.5, Math.sin(a * 2) * R * 0.3, Math.sin(a) * R * 1.5); });
      if (o.tur === 'od') { ek.forEach((k, i) => { k.scale.set(1 + Math.sin(t * 13 + i) * 0.08, 1 + Math.sin(t * 17 + i * 2) * 0.15, 1); k.rotation.y = t * (i + 1); }); if (isik) isik.intensity = 5 + Math.sin(t * 23) * 1.5; }
      if (o.tur === 'kaya') ek.forEach((k) => { const a = k.userData.a + t * 0.6; k.position.x = Math.cos(a) * R * 1.35; k.position.z = Math.sin(a) * R * 1.35; k.rotation.x = t; });
      if (o.tur === 'demir') ek.forEach((k, i) => { k.position.y = -R * 0.1 + Math.sin(t * 3 + i * Math.PI) * 0.06; });
    },
  };
  return g;
}

// =========================================================================
// KABUKLU: tosbağa
// =========================================================================
function kabuklu(id, o) {
  const g = new THREE.Group(), s = o.olcek || 1;
  const kab = renk(id, o.kabuk), desen = renk(id, o.desen), deri = renk(id, o.deri);
  const R = 0.42 * s, dm = mat(deri);
  const govde = new THREE.Group(); govde.position.y = 0.18 * s; g.add(govde);
  govde.add(parca(new THREE.SphereGeometry(R, 9, 5, 0, Math.PI * 2, 0, Math.PI / 2), mat(kab), 0, 0, 0, 1.15, 0.85, 1));
  govde.add(parca(new THREE.CylinderGeometry(R * 1.18, R * 1.12, 0.07 * s, 9), mat(desen), 0, 0, 0, 1.1, 1, 0.98));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2, n = new THREE.Vector3(Math.cos(a) * 0.62, 0.72, Math.sin(a) * 0.6).normalize();
    const p = parca(new THREE.CylinderGeometry(R * 0.2, R * 0.24, 0.05, 6), mat(desen), n.x * R * 1.12, n.y * R * 0.85, n.z * R);
    p.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n); govde.add(p);
  }
  govde.add(parca(new THREE.CylinderGeometry(R * 0.25, R * 0.25, 0.05, 6), mat(desen), 0, R * 0.86, 0));
  const bas = new THREE.Group(); bas.position.set(R * 1.25, 0.05 * s, 0); govde.add(bas);
  bas.add(parca(top(R * 0.36, 1), dm, 0, 0, 0, 1.25, 0.9, 0.95));
  gozCifti(bas, R * 0.11, R * 0.25, R * 0.12, R * 0.2);
  const ayak = [];
  [[0.65, 0.75], [0.65, -0.75], [-0.65, 0.75], [-0.65, -0.75]].forEach(([x, z], i) => {
    const on = i < 2, yz = o.yuzgec;
    const a = parca(top(R * 0.24, 0), dm, x * R, -0.05 * s, z * R * (yz ? 1.15 : 1), yz ? (on ? 1.6 : 1.1) : 1.2, yz ? 0.3 : 0.9, yz ? (on ? 2.2 : 1.3) : 1);
    if (yz) a.rotation.y = z > 0 ? -0.5 : 0.5; govde.add(a); ayak.push(a);
  });
  govde.add(eksen(parca(new THREE.ConeGeometry(R * 0.08, R * 0.35, 4), dm, -R * 1.3, -0.02, 0), 0, 0, Math.PI / 2));
  g.userData = {
    bas,
    anim: (t) => {
      const ic = Math.max(0, Math.sin(t * 0.6) - 0.85) * 6; // ara sıra başını içeri çeker
      bas.position.x = R * (1.25 - Math.min(1, ic) * 0.35); bas.rotation.y = Math.sin(t * 0.8) * 0.3;
      ayak.forEach((a, i) => { a.position.y = -0.05 * s + Math.max(0, Math.sin(t * 3 + i * 1.6)) * 0.03; });
    },
  };
  return g;
}

// =========================================================================
// TARİFLER: 20 yeni tür + elle yapılmış iki model (Bozbörü, Kazcık)
// Renk harfleri klasik paletin harfleridir (P + türün "r" boyası).
// =========================================================================
export const TARIF = {
  // yoldaşlar
  // Bozbörü (14 Kasım, Emre'nin isteğiyle): ilk denemedeki kutu kurdun yerine kitten kurt yavrusu;
  // klasik YAVRU çiziminin boz paleti (g/G/k), iri baş ve kulaklar, gür kuyruk. Evrimleri Gökbörü/Akbörü ile aynı soy.
  bozboru: { plan: dortAyakli, ana: 'g', acik: 'G', koyu: 'k', uzun: 0.85, kalin: 0.3, bacak: 0.42, bas: 0.3, burun: 0.7, kulak: 'sivri', kuyruk: 'gur', kuyrukUc: 'G', bacakKalin: 0.085 },
  // Kazcık (14 Kasım): elle yapılan ilk kazın yerine kitten kaz yavrusu; klasik çizimin paleti (ak tüy, F gaga ve ayak).
  kazcik: { plan: kus, ana: 'w', acik: 'w', gaga: 'F', bacakRenk: 'F', bacak: 0.26, boyun: 0.3, basOlcek: 1.1, olcek: 0.95 },
  aktay: { plan: dortAyakli, ana: 'E', acik: 'E', koyu: 'e', at: true, uzun: 1.0, kalin: 0.3, bacak: 0.62, bas: 0.22, burun: 0.9, kulak: 'sivri', yele: 'at', yeleRenk: 'e', kuyruk: 'at', toynak: true, bacakKalin: 0.07, kivilcim: true },
  atmaca: { plan: kus, ana: 'T', acik: 'w', gaga: 'z', kanca: true, bacakRenk: 'z', olcek: 1.05 },
  arslancik: { plan: dortAyakli, ana: 'd', acik: 'd', koyu: 'D', uzun: 0.75, kalin: 0.3, bacak: 0.38, bas: 0.3, burun: 0.35, kulak: 'yuvarlak', yele: 'arslan', yeleRenk: 'F', kuyruk: 'firca' },
  // Bozkır Yolu yabanileri
  dogancik: { plan: kus, ana: 'T', acik: 'z', gaga: 'z', kanca: true, bacakRenk: 'z', olcek: 0.8 },
  kangalcik: { plan: dortAyakli, ana: 'g', acik: 'G', koyu: 'g', maske: 'w', uzun: 0.8, kalin: 0.3, bacak: 0.4, bas: 0.27, burun: 0.6, kulak: 'sarkik', kuyruk: 'kivrik' },
  esek: { plan: dortAyakli, ana: 'E', acik: 'n', at: true, uzun: 0.85, kalin: 0.3, bacak: 0.5, bas: 0.22, burun: 0.8, kulak: 'uzun', yele: 'at', yeleRenk: 'x', kuyruk: 'firca', toynak: true, bacakKalin: 0.07, olcek: 0.95 },
  kuzucuk: { plan: dortAyakli, ana: 'w', yun: 'w', yuz: 'd', acik: 'd', koyu: 'd', uzun: 0.7, kalin: 0.3, bacak: 0.36, bas: 0.22, burun: 0.45, kulak: 'yan', kuyruk: 'kisa', bacakKalin: 0.06, toynak: true },
  tekir: { plan: dortAyakli, ana: 'w', acik: 'G', koyu: 'D', cizgi: true, uzun: 0.65, kalin: 0.22, bacak: 0.3, bas: 0.22, burun: 0.25, kulak: 'sivri', kulakIc: 's', kuyruk: 'ince', bacakKalin: 0.06, gozBebek: 'v' },
  kirpi: { plan: dortAyakli, ana: 'd', acik: 'd', diken: 'h', diken2: 'g', uzun: 0.7, kalin: 0.3, bacak: 0.1, bas: 0.2, burun: 0.7, basY: -0.1, kulak: 'yuvarlak', kuyruk: 'kisa', bacakKalin: 0.06 },
  guvercin: { plan: kus, ana: 'T', acik: 'z', gaga: 'n', boyunluk: 'P', bacakRenk: 'U', olcek: 0.85 },
  balarisi: { plan: bocek, ana: 'z', saydamKanat: 'w', olcek: 1.1 },
  gelinbocegi: { plan: bocek, kabuk: 'z', olcek: 1.2 },
  suiyesi: { plan: iye, tur: 'su', ana: 'B', acik: 'C', gozIsik: 'i' },
  // Kızılkaya Yolu ve dağlar
  kayaiyesi: { plan: iye, tur: 'kaya', ana: 'M', acik: 'N', gozIsik: 'U' },
  demircin: { plan: iye, tur: 'demir', ana: 'M', acik: 'N', gozIsik: 'O', olcek: 0.95 },
  odiyesi: { plan: iye, tur: 'od', ana: 'O', gozIsik: 'z' },
  yarasa: { plan: kus, ana: 'a', acik: 'A', zar: 'A', isikGoz: 'U', olcek: 0.9 },
  bozayi: { plan: dortAyakli, ana: 'h', acik: 'H', uzun: 1.1, kalin: 0.48, bacak: 0.42, bas: 0.33, burun: 0.5, kulak: 'yuvarlak', kuyruk: 'kisa', bacakKalin: 0.16, olcek: 1.1 },
  tosbaga: { plan: kabuklu, kabuk: 'v', desen: 'o', deri: 'V' },
  ankaratavsani: { plan: dortAyakli, ana: 'w', yun: 'w', yuz: 'w', acik: 'i', kulakIc: 's', uzun: 0.55, kalin: 0.3, bacak: 0.14, bas: 0.25, burun: 0.2, kulak: 'tavsan', kuyruk: 'ponpon', bacakKalin: 0.07, gozBebek: 'u' },

  // ---- 3b (14 Kasım, 2. çalışma): evrimler önce, sonra dört ayaklılar, kuşlar ----
  gokboru: { plan: dortAyakli, ana: 'g', acik: 'G', koyu: 'k', uzun: 1.0, kalin: 0.32, bacak: 0.5, bas: 0.26, burun: 0.85, kulak: 'sivri', kuyruk: 'gur', kuyrukRenk: 'g', kuyrukUc: 'G', olcek: 1.12, gozBebek: 'z' },
  akboru: { plan: dortAyakli, ana: 'g', acik: 'G', koyu: 'k', uzun: 1.05, kalin: 0.34, bacak: 0.55, bas: 0.27, burun: 0.9, kulak: 'sivri', kuyruk: 'gur', kuyrukUc: 'w', olcek: 1.25, gozBebek: 'B' },
  yagiz: { plan: dortAyakli, ana: 'E', acik: 'E', koyu: 'e', at: true, uzun: 1.1, kalin: 0.33, bacak: 0.72, bas: 0.24, burun: 0.9, kulak: 'sivri', yele: 'at', yeleRenk: 'N', kuyruk: 'at', toynak: true, bacakKalin: 0.08, kivilcim: true, olcek: 1.1 },
  kirat: { plan: dortAyakli, ana: 'E', acik: 'E', koyu: 'e', at: true, uzun: 1.15, kalin: 0.34, bacak: 0.78, bas: 0.25, burun: 0.9, kulak: 'sivri', yele: 'at', yeleRenk: 'n', kuyruk: 'at', toynak: true, bacakKalin: 0.08, kivilcim: true, olcek: 1.25 },
  sungur: { plan: kus, ana: 'x', acik: 'x', koyu: 'X', kanatRenk: 'X', gaga: 'z', kanca: true, bacakRenk: 'z', olcek: 1.25 },
  tugrul: { plan: kus, ana: 'T', acik: 'w', gaga: 'z', kanca: true, bacakRenk: 'z', olcek: 1.5, tepelik: 'z', tepelikBoy: 0.7 },
  yelati: { plan: dortAyakli, ana: 'E', acik: 'N', koyu: 'e', at: true, uzun: 1.1, kalin: 0.32, bacak: 0.72, bas: 0.23, burun: 0.9, kulak: 'sivri', yele: 'at', yeleRenk: 'i', kuyruk: 'at', toynak: true, bacakKalin: 0.075, olcek: 1.1 },
  tulpar: { plan: dortAyakli, ana: 'w', acik: 'i', koyu: 'I', at: true, uzun: 1.15, kalin: 0.33, bacak: 0.75, bas: 0.24, burun: 0.9, kulak: 'sivri', yele: 'at', yeleRenk: 'z', kuyruk: 'at', toynak: true, bacakKalin: 0.08, kanat: 'w', kanat2: 'I', olcek: 1.25 },
  karakus: { plan: kus, ana: 'x', acik: 'X', kanatRenk: 'x', gaga: 'z', kanca: true, bacakRenk: 'z', olcek: 1.35 },
  arslan: { plan: dortAyakli, ana: 'D', acik: 'd', koyu: 'F', uzun: 0.95, kalin: 0.36, bacak: 0.48, bas: 0.33, burun: 0.35, kulak: 'yuvarlak', yele: 'arslan', yeleRenk: 'F', kuyruk: 'firca', olcek: 1.15 },
  uluarslan: { plan: dortAyakli, ana: 'D', acik: 'd', koyu: 'F', uzun: 1.0, kalin: 0.38, bacak: 0.52, bas: 0.35, burun: 0.35, kulak: 'yuvarlak', yele: 'arslan', yeleRenk: 'F', kuyruk: 'firca', kivilcim: true, olcek: 1.3 },
  kangal: { plan: dortAyakli, ana: 'g', acik: 'G', koyu: 'g', maske: 'w', uzun: 1.0, kalin: 0.36, bacak: 0.5, bas: 0.3, burun: 0.6, kulak: 'sarkik', kuyruk: 'kivrik', bacakKalin: 0.12, olcek: 1.2 },
  karsak: { plan: dortAyakli, ana: 'D', acik: 'w', koyu: 'D', uzun: 0.75, kalin: 0.24, bacak: 0.34, bas: 0.23, burun: 0.75, kulak: 'sivri', kuyruk: 'gur', kuyrukUc: 'w', bacakKalin: 0.06 },
  sukarsagi: { plan: dortAyakli, ana: 'D', acik: 'w', koyu: 'D', uzun: 0.85, kalin: 0.27, bacak: 0.38, bas: 0.25, burun: 0.75, kulak: 'sivri', kuyruk: 'gur', kuyrukUc: 'd', bacakKalin: 0.065, olcek: 1.1 },
  gokkarsagi: { plan: dortAyakli, ana: 'D', acik: 'w', koyu: 'D', uzun: 0.85, kalin: 0.27, bacak: 0.38, bas: 0.25, burun: 0.75, kulak: 'sivri', kuyruk: 'gur', kuyrukUc: 'd', bacakKalin: 0.065, diken: 'd', diken2: 'D', olcek: 1.1 },
  odkarsagi: { plan: dortAyakli, ana: 'D', acik: 'w', koyu: 'D', uzun: 0.85, kalin: 0.27, bacak: 0.38, bas: 0.25, burun: 0.75, kulak: 'sivri', kuyruk: 'gur', kuyrukUc: 'd', bacakKalin: 0.065, kivilcim: true, olcek: 1.1 },
  malaklicik: { plan: dortAyakli, ana: 'g', acik: 'G', koyu: 'g', maske: 'w', uzun: 0.8, kalin: 0.3, bacak: 0.4, bas: 0.29, burun: 0.6, kulak: 'sarkik', kuyruk: 'kivrik' },
  malakli: { plan: dortAyakli, ana: 'g', acik: 'G', koyu: 'g', maske: 'w', uzun: 1.05, kalin: 0.38, bacak: 0.52, bas: 0.33, burun: 0.65, kulak: 'sarkik', kuyruk: 'kivrik', bacakKalin: 0.13, olcek: 1.25 },
  akbas: { plan: dortAyakli, ana: 'g', acik: 'G', koyu: 'g', uzun: 1.0, kalin: 0.36, bacak: 0.5, bas: 0.3, burun: 0.6, kulak: 'sarkik', kuyruk: 'kivrik', bacakKalin: 0.12, olcek: 1.2 },
  tazi: { plan: dortAyakli, ana: 'D', acik: 'd', koyu: 'D', uzun: 0.95, kalin: 0.24, bacak: 0.62, bas: 0.21, burun: 1.0, kulak: 'sarkik', kuyruk: 'ince', bacakKalin: 0.055 },
  vankedisi: { plan: dortAyakli, ana: 'w', acik: 'w', koyu: 'D', uzun: 0.7, kalin: 0.25, bacak: 0.32, bas: 0.24, burun: 0.25, kulak: 'sivri', kulakIc: 's', kuyruk: 'gur', kuyrukRenk: 'D', bacakKalin: 0.065, gozBebek: 'B' },
  ankarakedisi: { plan: dortAyakli, ana: 'w', acik: 'w', koyu: 'G', uzun: 0.7, kalin: 0.25, bacak: 0.32, bas: 0.24, burun: 0.25, kulak: 'sivri', kulakIc: 's', kuyruk: 'gur', bacakKalin: 0.065, gozBebek: 'V' },
  pars: { plan: dortAyakli, ana: 'D', acik: 'd', koyu: 'k', benek: 'k', uzun: 0.95, kalin: 0.3, bacak: 0.42, bas: 0.26, burun: 0.3, kulak: 'yuvarlak', kuyruk: 'ince', bacakKalin: 0.085, gozBebek: 'v' },
  irbis: { plan: dortAyakli, ana: 'D', acik: 'w', koyu: 'X', benek: 'X', uzun: 0.95, kalin: 0.31, bacak: 0.42, bas: 0.26, burun: 0.3, kulak: 'yuvarlak', kuyruk: 'gur', bacakKalin: 0.09, gozBebek: 'I' },
  kaplancik: { plan: dortAyakli, ana: 'D', acik: 'd', koyu: 'k', cizgi: true, uzun: 0.75, kalin: 0.28, bacak: 0.36, bas: 0.28, burun: 0.3, kulak: 'yuvarlak', kuyruk: 'ince', bacakKalin: 0.08 },
  turankaplani: { plan: dortAyakli, ana: 'D', acik: 'd', koyu: 'F', cizgi: true, uzun: 1.05, kalin: 0.36, bacak: 0.48, bas: 0.32, burun: 0.32, kulak: 'yuvarlak', kuyruk: 'ince', bacakKalin: 0.11, olcek: 1.25 },
  // kuşlar
  leylek: { plan: kus, ana: 'w', acik: 'w', kanatRenk: 'x', koyu: 'x', gaga: 'z', gagaBoy: 2.2, bacakRenk: 'z', bacak: 0.75, boyun: 0.35, olcek: 1.05 },
  akturna: { plan: kus, ana: 'w', acik: 'w', kanatRenk: 'w', koyu: 'k', gaga: 'z', gagaBoy: 1.8, bacakRenk: 'k', bacak: 0.75, boyun: 0.42, boyunRenk: 'w', basRenk: 'w', tepelik: 'u', tepelikBoy: 0.3, olcek: 1.05 },
  turnacik: { plan: kus, ana: 'w', acik: 'w', koyu: 'k', gaga: 'F', gagaBoy: 1.4, bacakRenk: 'k', bacak: 0.5, boyun: 0.22, olcek: 0.85 },
  kelaynak: { plan: kus, ana: 'w', acik: 'w', koyu: 'w', basRenk: 'u', gaga: 'z', gagaBoy: 2.0, gagaEgik: 0.45, bacakRenk: 'z', bacak: 0.4, tepelik: 'w', tepelikBoy: 0.9 },
  flamingo: { plan: kus, ana: 'w', acik: 'w', kanatRenk: 'w', koyu: 'u', gaga: 'u', gagaBoy: 1.4, gagaEgik: 0.6, bacakRenk: 'w', bacak: 0.95, boyun: 0.5, olcek: 1.0 },
  marti: { plan: kus, ana: 'w', acik: 'w', kanatRenk: 'x', koyu: 'k', gaga: 'u', bacakRenk: 'u' },
  kuzgun: { plan: kus, ana: 'T', acik: 'T', koyu: 'z', gaga: 'z', gagaBoy: 1.3, bacakRenk: 'T', olcek: 1.05 },
  burkut: { plan: kus, ana: 'T', acik: 'z', gaga: 'z', kanca: true, bacakRenk: 'z', olcek: 1.45 },
  sulun: { plan: kus, ana: 'T', acik: 'T', basRenk: 'z', gaga: 'w', bacakRenk: 'G', boyunluk: 'w', olcek: 1.0 },
  hudhud: { plan: kus, ana: 'O', acik: 'O', kanatRenk: 'k', koyu: 'w', gaga: 'k', gagaBoy: 1.8, bacakRenk: 'k', tepelik: 'O', tepelikUc: 'k', tepelikBoy: 1.3, olcek: 0.9 },
  baykuscuk: { plan: kus, baykus: true, ana: 'g', acik: 'G', koyu: 'k', gaga: 'l', gagaBoy: 0.55, bacakRenk: 'l', olcek: 0.8 },
  bozbaykus: { plan: kus, baykus: true, ana: 'g', acik: 'G', koyu: 'k', gaga: 'l', gagaBoy: 0.55, bacakRenk: 'l', olcek: 1.15 },
  karskazi: { plan: kus, ana: 'w', acik: 'w', kanatRenk: 'G', koyu: 'g', gaga: 'f', bacakRenk: 'f', bacak: 0.3, boyun: 0.28, olcek: 1.05 },
  // geyikler, atlar, keçiler
  ceylan: { plan: dortAyakli, ana: 'w', acik: 'i', koyu: 'T', uzun: 0.8, kalin: 0.24, bacak: 0.62, bas: 0.2, burun: 0.6, kulak: 'uzun', keci: 'T', keciBoy: 0.55, kuyruk: 'kisa', toynak: true, bacakKalin: 0.045 },
  maral: { plan: dortAyakli, ana: 'w', acik: 'z', koyu: 'T', uzun: 1.0, kalin: 0.32, bacak: 0.68, bas: 0.24, burun: 0.7, kulak: 'uzun', geyik: 'd', kuyruk: 'kisa', toynak: true, bacakKalin: 0.065, olcek: 1.15 },
  akgeyik: { plan: dortAyakli, ana: 'w', acik: 'i', koyu: 'T', uzun: 1.0, kalin: 0.32, bacak: 0.7, bas: 0.24, burun: 0.7, kulak: 'uzun', geyik: 'z', geyikIsik: true, geyikBoy: 1.15, kuyruk: 'kisa', toynak: true, bacakKalin: 0.065, olcek: 1.2 },
  kulan: { plan: dortAyakli, ana: 'E', acik: 'w', koyu: 'k', at: true, uzun: 0.95, kalin: 0.31, bacak: 0.6, bas: 0.23, burun: 0.8, kulak: 'uzun', yele: 'at', yeleRenk: 'k', kuyruk: 'firca', toynak: true, bacakKalin: 0.07 },
  ahalteke: { plan: dortAyakli, ana: 'E', acik: 'E', koyu: 'n', at: true, uzun: 1.1, kalin: 0.29, bacak: 0.78, bas: 0.22, burun: 0.95, kulak: 'sivri', yele: 'at', yeleRenk: 'n', kuyruk: 'at', toynak: true, bacakKalin: 0.065, olcek: 1.1 },
  kocbasi: { plan: dortAyakli, ana: 'w', yun: 'w', yuz: 'd', acik: 'd', koyu: 'L', uzun: 0.95, kalin: 0.38, bacak: 0.42, bas: 0.26, burun: 0.45, kulak: 'yan', boynuz: 'l', kuyruk: 'kisa', bacakKalin: 0.08, toynak: true, olcek: 1.1 },
  argali: { plan: dortAyakli, ana: 'w', acik: 'd', koyu: 'L', uzun: 1.0, kalin: 0.34, bacak: 0.55, bas: 0.25, burun: 0.5, kulak: 'yan', boynuz: 'l', kuyruk: 'kisa', bacakKalin: 0.075, toynak: true, olcek: 1.2 },
  tiftikcik: { plan: dortAyakli, ana: 'w', yun: 'w', yuz: 'w', acik: 'd', uzun: 0.65, kalin: 0.28, bacak: 0.32, bas: 0.21, burun: 0.45, kulak: 'yan', keci: 'l', keciBoy: 0.35, kuyruk: 'kisa', bacakKalin: 0.055, toynak: true },
  ankarakecisi: { plan: dortAyakli, ana: 'w', yun: 'w', yuz: 'w', acik: 'd', uzun: 0.9, kalin: 0.34, bacak: 0.45, bas: 0.25, burun: 0.5, kulak: 'yan', keci: 'l', keciBoy: 0.75, kuyruk: 'kisa', bacakKalin: 0.07, toynak: true, olcek: 1.15 },
  kunduz: { plan: dortAyakli, ana: 'h', acik: 'H', uzun: 0.75, kalin: 0.32, bacak: 0.12, bas: 0.24, burun: 0.35, kulak: 'yuvarlak', kuyruk: 'kurek', bacakKalin: 0.08 },
  bugra: { plan: dortAyakli, ana: 'x', acik: 'X', koyu: 'k', at: true, horguc: true, uzun: 1.1, kalin: 0.36, bacak: 0.75, bas: 0.22, burun: 0.7, kulak: 'yuvarlak', kuyruk: 'firca', bacakKalin: 0.08, olcek: 1.25 },
  sarlik: { plan: dortAyakli, ana: 'h', yun: 'h', yuz: 'h', acik: 'H', koyu: 'k', uzun: 1.05, kalin: 0.42, bacak: 0.38, bas: 0.28, burun: 0.45, kulak: 'yan', keci: 'q', keciBoy: 0.45, kuyruk: 'firca', yeleRenk: 'h', bacakKalin: 0.12, toynak: true, olcek: 1.2 },
  alazkurt: { plan: dortAyakli, ana: 'g', acik: 'G', koyu: 'k', uzun: 1.0, kalin: 0.32, bacak: 0.5, bas: 0.26, burun: 0.85, kulak: 'sivri', kuyruk: 'gur', kuyrukUc: 'w', kivilcim: true, olcek: 1.15, gozBebek: 'w' },
  taskanat: { plan: kus, ana: 'g', acik: 'G', koyu: 'k', gaga: 'w', kanca: true, bacakRenk: 'G', olcek: 1.3 },
  kariyesi: { plan: iye, tur: 'su', ana: 'i', acik: 'I', gozIsik: 'B' },
  // böcek, kabuklu
  atesbocegi: { plan: bocek, kabuk: 'w', isikKuyruk: 'z', olcek: 1.15 },
  anka: { plan: kus, ana: 'V', acik: 'v', kanatRenk: 'v', gaga: 'z', kanca: true, bacakRenk: 'z', tepelik: 'F', tepelikUc: 'f', tepelikBoy: 1.2, kuyrukUzun: ['f', 'V', 'F', 'V', 'f'], tuyUc: 'F', parlakTuy: true, olcek: 1.55 },
  huma: { plan: kus, ana: 'x', acik: 'X', kanatRenk: 'X', gaga: 'z', bacakRenk: 'X', tepelik: 'X', tepelikUc: 'z', tepelikBoy: 0.9, kuyrukUzun: ['X', 'x', 'X', 'x', 'X'], tuyUc: 'e', parlakTuy: true, olcek: 1.5 },
  caretta: { plan: kabuklu, kabuk: 'v', desen: 'o', deri: 'V', yuzgec: true, olcek: 1.25 },
  kayakabuk: { plan: kabuklu, kabuk: 'D', desen: 'd', deri: 'B', olcek: 1.3 },
};
const EL = {}; // elle yapılan model kalmadı; hepsi kitten
Object.assign(TARIF, TARIF2); // 3c: kit2.js'teki planlar (balık, ejder, dev, hayalet, ağaç…)
// Bitig sırası klasik oyundaki sırayla aynı (YARATIK sırası); yalnız modeli olanlar.
export const KIT_TURLERI = Object.keys(YARATIK).filter((k) => EL[k] || TARIF[k]);
export const modelVar = (id) => !!(EL[id] || TARIF[id]);

// Türün 3D modelini kurar (modeli yoksa Kazcık). userData.anim(t) varsa her karede çağrılır.
export function yaratikModel(id) {
  let g;
  if (EL[id]) g = EL[id]();
  else if (TARIF[id]) g = golgeli(TARIF[id].plan(id, TARIF[id]));
  else g = golgeli(TARIF.kazcik.plan('kazcik', TARIF.kazcik));
  g.userData.id = id;
  return g;
}

// kit2.js bu yardımcıları kullanır
export { renk, mat, koyult, parlak, top, parca, eksen, goz, gozCifti };
