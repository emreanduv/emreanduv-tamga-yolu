// Haritadan 3D (PLAN 4. adım): klasik oyunun karo haritalarını (karo, binalar, kisiler, gecis, tabela)
// olduğu gibi 3D'ye çevirir. Harita, kişi ve geçişler klasik dosyalardan okunur (virtual:klasik-haritalar);
// HD'ye kendine özgü içerik eklenmez. 1 karo = K birim; haritanın ortası dünyanın ortasıdır.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { scene, yerAyarla, otMalzeme, zaman, icMekan, telefon } from './sahne.js';
import { birak, kalici, isikAl, isikBirak } from './bellek.js';
// Haritalar klasik hikâye dosyalarının kendisinden (işlevleriyle); ölçü/renk sabitleri derlemede okunur.
import { HARITA } from '../../src/haritalar.js';
import { KISI_RENK, BINA_OLCU, YURUNUR } from 'virtual:klasik-haritalar';
import { insan } from './karakterler.js';
import { yaratikModel } from './kit.js';
import { cevir } from './dil.js';

export { HARITA };
export const K = 2;
const GECER = new Set(YURUNUR);

// ---------- yardımcılar ----------
const hex = (s) => new THREE.Color(s);
const mats = {};
const mat = (renk, o = {}) => (mats[renk + JSON.stringify(o)] ??= kalici(new THREE.MeshStandardMaterial({ color: renk, roughness: 0.9, ...o })));

// Ağaçların ardında kalan oyuncu (Kayın Ormanı gibi sık ormanlarda): kamerayla oyuncu arasındaki ağaç parçaları
// kafes deseniyle seyrelir, en ortası açılır. Gölgeler değişmez. Uniform'ları kamera.js her karede doldurur.
export const goruUni = { gKam: { value: new THREE.Vector3() }, gOyuncu: { value: new THREE.Vector3() }, gAcik: { value: 0 } };
// Aynı seyrelme binalara da (Ak Oba'da otağın ardına yürüyünce kamera keçenin içinde kalıyordu; cila b).
function goruYama(m, bina = false) {
  m.onBeforeCompile = (sh) => {
    if (bina) sh.fragmentShader = '#define GBINA\n' + sh.fragmentShader;
    Object.assign(sh.uniforms, goruUni);
    sh.vertexShader = 'varying vec3 vDunya;\n' + sh.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
      vec4 gdp = vec4(transformed, 1.0);
      #ifdef USE_INSTANCING
        gdp = instanceMatrix * gdp;
      #endif
      vDunya = (modelMatrix * gdp).xyz;`);
    sh.fragmentShader = 'varying vec3 vDunya;\nuniform vec3 gKam;\nuniform vec3 gOyuncu;\nuniform float gAcik;\n' + sh.fragmentShader.replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
      if (gAcik > 0.5) {
        vec3 gab = gOyuncu - gKam; float gL = length(gab); vec3 gd = gab / gL;
        float gt = dot(vDunya - gKam, gd);
        if (gt > 0.0 && gt < gL - 0.9) {
          float gr = length(vDunya - gKam - gd * gt);
          #ifdef GBINA
            float gR = mix(6.0, 2.3, gt / gL); // bina: kamera içindeyse keçe/duvar kameranın çevresinde de açılır
          #else
            float gR = mix(0.4, 2.3, gt / gL);
          #endif
          #ifdef GBINA
            // bina: açıklığın içi tam boş, kafes yalnız ince kenarda (Kaşgar'da kale kapısından çıkınca önündeki
            // bedestenin damı ekranın altını kafesli kırmızı bir perdeyle kaplıyordu; cila b-2, 7. bölüm)
            if (gr < gR || (gr < gR * 1.12 && mod(floor(gl_FragCoord.x) + floor(gl_FragCoord.y), 2.0) < 1.0)) discard;
          #else
            if (gr < gR * 0.55 || (gr < gR && mod(floor(gl_FragCoord.x) + floor(gl_FragCoord.y), 2.0) < 1.0)) discard;
          #endif
        }
        #ifndef GBINA
          // harita kenarındaki ağaçlar (Sürek Avı'nın güney kenarı gibi): oyuncunun kameraya bakan yanındaki
          // iki karoluk şerit de açılır, ardından yürüyen yoldaş ve ekranın altı ağaç tepesiyle örtülmez
          vec2 gh = vDunya.xz - gOyuncu.xz, gc = normalize(gKam.xz - gOyuncu.xz);
          float gon = dot(gh, gc), gyan = length(gh - gc * gon);
          if (gon > 0.6 && gon < 5.5 && (gyan < 1.7 || (gyan < 2.8 && mod(floor(gl_FragCoord.x) + floor(gl_FragCoord.y), 2.0) < 1.0))) discard;
        #endif
      }`);
  };
  m.customProgramCacheKey = () => (bina ? 'binaGoru' : 'agacGoru');
  return m;
}
const agacMat = (renk, o = {}) => (mats['agac' + renk + JSON.stringify(o)] ??= kalici(goruYama(new THREE.MeshStandardMaterial({ color: renk, roughness: 0.9, ...o }))));
const seyrekler = new Map();
// önbellekteki ortak malzeme bir kez kopyalanıp yamanır; haritaya özgü olan (bayrak) yerinde yamanır, haritayla bırakılır
const seyrek = (m) => { if (!m.userData.kalici) return goruYama(m, true); let s = seyrekler.get(m); if (!s) { s = kalici(goruYama(m.clone(), true)); seyrekler.set(m, s); } return s; };
const otMats = {};
const otMat = (r) => (otMats[r] ??= kalici(otMalzeme(r)));
// otların sıklığı: telefonda yarıya yakın (görüntü aynı kalsın diye biraz kalın)
const OT = telefon ? { uzun: 26, cim: 4, s: 1.2 } : { uzun: 46, cim: 9, s: 1 };
function tohum(n) { let s = n >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
const yon2rot = { asagi: 0, yukari: Math.PI, sol: -Math.PI / 2, sag: Math.PI / 2 };

// Zemin renkleri: klasik karoların paletinden (src/grafik.js R), 3D ışıkta biraz yumuşatılmış.
const ZEMIN = {
  '.': '#7fae5a', ',': '#82b25c', '"': '#5c9440', ':': '#d8bf88', '#': '#4f7238', '~': '#7a6a4a', '=': '#7fae5a', r: '#7fae5a',
  v: '#7fae5a', '^': '#b07848', M: '#b07848', b: '#5c7a9a', T: '#7fae5a', Y: '#7fae5a', f: '#7fae5a', i: '#7fae5a',
  z: '#c8a070', k: '#a8322a', w: '#c8a070', e: '#6b1a14', m: '#c8a070', o: '#c8a070', s: '#c8a070', y: '#c8a070', c: '#c8a070',
  x: '#5a5a64', I: '#5a5a64', g: '#6a5a48', W: '#3a2e24', L: '#6a5a48', U: '#6a5a48', D: '#3a3a40', n: '#a0703a', p: '#3a3a40', q: '#3a3a40', _: '#000000',
};
const IC_KARO = new Set(['z', 'k', 'w', 'e', 'm', 'o', 's', 'y', 'c']);

// ---------- bir haritayı kur ----------
export function haritaKur(ad) {
  const h = HARITA[ad];
  const gen = h.karo[0].length, yuk = h.karo.length, ic = !!h.ic;
  const grup = new THREE.Group(); grup.name = 'harita:' + ad;
  const rnd = tohum([...ad].reduce((a, c) => a * 31 + c.charCodeAt(0), 7));
  const PAY = ic ? 0 : 7; // dış haritalarda kenar karosu (çoğu zaman orman) ufka doğru uzar
  const karo = (x, y) => (x < 0 || y < 0 || x >= gen || y >= yuk ? (h.kenar || '#') : h.karo[y][x]);
  const dunya = (x, y) => [(x + 0.5) * K - (gen * K) / 2, (y + 0.5) * K - (yuk * K) / 2];
  const karoOf = (wx, wz) => [Math.floor((wx + (gen * K) / 2) / K), Math.floor((wz + (yuk * K) / 2) / K)];

  // binaların kapladığı karolar (kapı alt sıranın ortasında; klasikle aynı)
  const blok = new Set(), kapilar = {};
  for (const b of h.binalar || []) {
    const [w, hh] = BINA_OLCU[b.tur] || [5, 3];
    for (let j = 0; j < hh; j++) for (let i = 0; i < w; i++) blok.add(`${b.x + i},${b.y + j}`);
    const kx = b.x + Math.floor(w / 2), ky = b.y + hh - 1;
    blok.delete(`${kx},${ky}`); kapilar[`${kx},${ky}`] = b;
  }

  // ---- zemin: karo başına 2×2 köşe, renkler komşu karolarla yumuşar, suyun altı çukur ----
  const yer = (wx, wz) => (ic ? 0 : Math.sin(wx * 0.37) * Math.cos(wz * 0.31) * 0.08 + Math.sin(wx * 0.11 + wz * 0.17) * 0.1);
  {
    const x0 = -PAY, y0 = -PAY, nx = gen + PAY * 2, ny = yuk + PAY * 2;
    const g = new THREE.PlaneGeometry(nx * K, ny * K, nx * 2, ny * 2); g.rotateX(-Math.PI / 2);
    const p = g.attributes.position, renk = [], c = new THREE.Color(), t = new THREE.Color();
    const ox = (x0 + nx / 2) * K - (gen * K) / 2, oz = (y0 + ny / 2) * K - (yuk * K) / 2;
    for (let i = 0; i < p.count; i++) {
      const wx = p.getX(i) + ox, wz = p.getZ(i) + oz;
      const fx = (wx + (gen * K) / 2) / K, fz = (wz + (yuk * K) / 2) / K;
      // köşedeyse dört komşu karonun ortalaması
      const kx = [Math.floor(fx - 0.01), Math.floor(fx + 0.01)], kz = [Math.floor(fz - 0.01), Math.floor(fz + 0.01)];
      c.setRGB(0, 0, 0); let n = 0, su = 0;
      for (const a of new Set(kx)) for (const b of new Set(kz)) { const ch = karo(a, b); t.set(ZEMIN[ch] || ZEMIN['.']); c.add(t); n++; if (ch === '~') su++; }
      c.multiplyScalar(1 / n);
      const ton = 0.94 + Math.sin(wx * 1.3 + wz * 0.7) * 0.04 + Math.sin(wz * 2.1) * 0.02; c.multiplyScalar(ton);
      renk.push(c.r, c.g, c.b);
      p.setY(i, yer(wx, wz) - (su / n) * 0.9);
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(renk, 3)); g.computeVertexNormals();
    const z = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }));
    z.position.set(ox, 0, oz); z.receiveShadow = true; grup.add(z);
  }

  // ---- karo karo nesneler (örnekli çizim: aynı türden yüzlerce nesne tek çizimde) ----
  const ornek = {}; // ad → { geo, mat, liste: Matrix4[], golge }
  const o3 = new THREE.Object3D();
  const koy = (tur, geo, m, x, y, z, s = 1, ry = 0, golge = true, sx, sy, sz) => {
    const e = (ornek[tur] ??= { geo, mat: m, liste: [], golge });
    o3.position.set(x, y, z); o3.rotation.set(0, ry, 0); o3.scale.set(sx ?? s, sy ?? s, sz ?? s); o3.updateMatrix(); e.liste.push(o3.matrix.clone());
  };
  const G = {
    govde: new THREE.CylinderGeometry(0.16, 0.24, 1.6, 6).translate(0, 0.8, 0),
    cam: new THREE.ConeGeometry(1.1, 2.4, 7).translate(0, 2.6, 0),
    cam2: new THREE.ConeGeometry(0.8, 1.8, 7).translate(0, 3.6, 0),
    kayin: new THREE.IcosahedronGeometry(1.25, 1).translate(0, 2.7, 0),
    cali: new THREE.IcosahedronGeometry(0.75, 1).translate(0, 1.0, 0),
    ot: new THREE.ConeGeometry(0.07, 1.4, 3).translate(0, 0.7, 0),
    cim: new THREE.ConeGeometry(0.05, 0.45, 3).translate(0, 0.22, 0),
    cicek: new THREE.IcosahedronGeometry(0.09, 0),
    kaya: new THREE.DodecahedronGeometry(0.75, 0),
    kazik: new THREE.BoxGeometry(0.16, 0.9, 0.16).translate(0, 0.45, 0),
    lata: new THREE.BoxGeometry(K / 2, 0.08, 0.07),
    yar: new THREE.BoxGeometry(K, 1, K).translate(0, 0.5, 0),
    kutu: new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0),
  };
  const M = {
    govde: mat('#6b4423'), cam: agacMat('#2f6b3a', { flatShading: true }), cam2: agacMat('#3f8040', { flatShading: true }), kayin: agacMat('#4a8a3c', { flatShading: true }),
    gGovde: agacMat('#6b4423'), cali: agacMat('#5fa040', { flatShading: true }), ot: otMat(0x4e8a3a), cim: otMat(0x8aa84a), kaya: mat('#8a8a80', { flatShading: true }),
    magKaya: agacMat('#4a3c2e', { flatShading: true }), magTas: agacMat('#5a4a3a', { flatShading: true }),
    cit: mat('#a0703a'), yar: mat('#b07848', { flatShading: true }), duvar: mat('#e8d8b0'), seritK: mat('#a8322a'), tas: mat('#8a8a80', { flatShading: true }),
  };
  const CICEK = ['#f0f0f0', '#e04a3a', '#f6d37a'].map((r) => mat(r, { roughness: 0.6 }));
  const isiklar = [], fidanlar = new Map(), ozeller = [];
  for (let y = -PAY; y < yuk + PAY; y++) for (let x = -PAY; x < gen + PAY; x++) {
    const ch = karo(x, y), [wx, wz] = dunya(x, y), j = () => (rnd() - 0.5) * K * 0.5;
    const ic2 = x < 0 || y < 0 || x >= gen || y >= yuk; // harita dışı süs
    if (ch === '#') {
      const tx = wx + j(), tz = wz + j(), s = 0.85 + rnd() * 0.5, r = rnd() * 6, ty = yer(tx, tz) - 0.05;
      koy('govde', G.govde, M.gGovde, tx, ty, tz, s, r);
      if (rnd() < 0.55) { koy('cam', G.cam, M.cam, tx, ty, tz, s, r); koy('cam2', G.cam2, M.cam2, tx, ty, tz, s, r); } else koy('kayin', G.kayin, M.kayin, tx, ty, tz, s, r);
      if (!ic2 && rnd() < 0.3) koy('cali', G.cali, M.cali, wx + j(), yer(wx, wz) - 0.3, wz + j(), 0.6 + rnd() * 0.4, rnd() * 6, false);
    } else if (ch === '"') {
      for (let i = 0; i < OT.uzun; i++) { const tx = wx + (rnd() - 0.5) * K, tz = wz + (rnd() - 0.5) * K, s = 0.75 + rnd() * 0.5; koy('ot', G.ot, M.ot, tx, yer(tx, tz) - 0.05, tz, s, rnd() * 6, false, s * OT.s, s, s * OT.s); }
    } else if (ch === '.' || ch === ',' || ch === '=' || ch === 'T' || ch === 'r') {
      for (let i = 0; i < OT.cim; i++) { const tx = wx + (rnd() - 0.5) * K, tz = wz + (rnd() - 0.5) * K; koy('cim', G.cim, M.cim, tx, yer(tx, tz) - 0.03, tz, 0.7 + rnd() * 0.7, rnd() * 6, false); }
      if (ch === ',') for (let i = 0; i < 7; i++) { const tx = wx + (rnd() - 0.5) * K * 0.9, tz = wz + (rnd() - 0.5) * K * 0.9; koy('cicek' + (i % 3), G.cicek, CICEK[i % 3], tx, yer(tx, tz) + 0.18, tz, 1, 0, false); }
    }
    if (ch === 'r') koy('kaya', G.kaya, M.kaya, wx, yer(wx, wz) + 0.25, wz, 1, rnd() * 6, true, 1.1, 0.75, 1);
    if (ch === 'f' && !ic2) {
      // fidan: tek tek model (KES ile kesilince devrilir; akis.js klasik `kesilen` bayrağına bakar)
      const f = new THREE.Group(); f.position.set(wx, yer(wx, wz), wz);
      const g1 = new THREE.Mesh(G.govde, M.govde); g1.scale.setScalar(0.6); f.add(g1);
      const g2 = new THREE.Mesh(G.cali, M.cali); g2.scale.setScalar(1.1); g2.rotation.y = rnd() * 6; f.add(g2);
      f.traverse((m) => { m.castShadow = true; }); grup.add(f); fidanlar.set(`${x},${y}`, f);
    }
    if (ch === '^' || ch === 'M') koy('yar', G.yar, M.yar, wx, yer(wx, wz) - 0.1, wz, 1, 0, true, 1, 2.2 + rnd() * 0.8, 1);
    if (ch === 'v') koy('yar', G.yar, M.yar, wx, yer(wx, wz) - 0.35, wz + K * 0.3, 1, 0, true, 1, 0.75, 0.35); // basamak: yalnız aşağı atlanır
    if (ch === 'Y') koy('balbal', G.kutu, M.tas, wx, yer(wx, wz), wz, 1, 0, true, 0.5, 1.7, 0.35);
    if (ch === '=') {
      koy('kazik', G.kazik, M.cit, wx, yer(wx, wz), wz);
      for (const [dx, dy, ry] of [[1, 0, 0], [-1, 0, 0], [0, 1, Math.PI / 2], [0, -1, Math.PI / 2]]) if (karo(x + dx, y + dy) === '=')
        for (const hy of [0.35, 0.7]) koy('lata', G.lata, M.cit, wx + dx * K / 4, yer(wx, wz) + hy, wz + dy * K / 4, 1, ry);
    }
    if (ch === 'b') koy('kopru', G.kutu, M.govde, wx, -0.25, wz, 1, 0, true, K, 0.3, K * 0.98);
    // iç mekân
    if (ch === 'w') { koy('duvar', G.kutu, M.duvar, wx, 0, wz, 1, 0, true, K, 2.8, K); koy('seritK', G.kutu, M.seritK, wx, 1.9, wz + 0.02, 1, 0, false, K, 0.3, K + 0.02); }
    if (ch === 'm') koy('masa', G.kutu, mat('#8a5a2e'), wx, 0, wz, 1, 0, true, K * 0.9, 0.75, K * 0.6);
    if (ch === 's') koy('sandik', G.kutu, mat('#a0703a'), wx, 0, wz, 1, 0, true, K * 0.75, 0.7, K * 0.55);
    if (ch === 'y') { koy('dosek', G.kutu, mat('#3f7fb5'), wx, 0, wz, 1, 0, true, K * 0.85, 0.3, K * 0.9); koy('yastik', G.kutu, mat('#e9e6dc'), wx, 0.3, wz - K * 0.3, 1, 0, false, K * 0.7, 0.15, K * 0.25); }
    if (ch === 'c' && ad === 'bilgeIc') { // Bilge Kayra'nın ayırma taşları (klasik bilgeIc.ciz: açık mavi taş, ortası koyu)
      const t = new THREE.Group(); t.position.set(wx, 0, wz);
      const tas = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.55, 1.7, 7), mat('#7fb8e0', { roughness: 0.35, metalness: 0.15 })); tas.position.y = 0.85; t.add(tas);
      const goz = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 0.12), mat('#1a120a')); goz.position.set(0, 1.0, 0.44); t.add(goz);
      for (const hy of [0.45, 1.45]) { const c = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.025, 4, 14), new THREE.MeshBasicMaterial({ color: 0xbfe8ff })); c.rotation.x = Math.PI / 2; c.position.y = hy; t.add(c); isiklar.push({ cizgi: c }); }
      t.traverse((m) => { if (m.isMesh) m.castShadow = true; }); grup.add(t);
    } else if (ch === 'c') koy('tezgah', G.kutu, mat('#8a8a80'), wx, 0, wz, 1, 0, true, K * 0.95, 0.95, K * 0.95);
    if (ch === 'o') {
      for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283; koy('ocakTas', G.kaya, M.kaya, wx + Math.cos(a) * 0.55, 0.1, wz + Math.sin(a) * 0.55, 0.25); }
      const isik = isikAl(0xff8a3a, 5, 9, new THREE.Vector3(wx, 0.9, wz), 1.6); if (isik) isiklar.push(isik); // havuzdan (bkz. bellek.js)
      const alev = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.8, 8).translate(0, 0.4, 0), new THREE.MeshBasicMaterial({ color: 0xffa040 })); alev.position.set(wx, 0.1, wz); grup.add(alev); isiklar.push(alev);
    }
    if (ch === 'W') { // mağara duvarı (klasik W: koyu kahve kaya): kaba kaya kütlesi, üstünde yuvarlak taş; kameranın önündeyse seyrelir
      koy('magKaya', G.yar, M.magKaya, wx, -0.05, wz, 1, 0, true, K, 1.5 + rnd() * 0.6, K);
      const s = 0.85 + rnd() * 0.35;
      koy('magTas', G.kaya, M.magTas, wx + j() * 0.5, 1.45 + rnd() * 0.35, wz + j() * 0.5, s, rnd() * 6, true, 1.35 * s, 0.75 * s, 1.35 * s);
    }
    // tek tek kurulan karolar (çömlek, demir kapı, merdiven…) ve bayrağa göre değişenler (klasik `dinamik`)
    if (!ic2 && (OZEL.has(ch) || (h.dinamik && h.dinamik[ch]))) ozeller.push({ x, y, ch: null, g: null });
  }
  for (const e of Object.values(ornek)) {
    const m = new THREE.InstancedMesh(e.geo, e.mat, e.liste.length);
    e.liste.forEach((mt, i) => m.setMatrixAt(i, mt));
    m.castShadow = e.golge; m.receiveShadow = true; grup.add(m);
  }

  // ---- tek tek kurulan karolar: o anki (bayrağa göre) karonun modeli; değişince yenisi kurulur ----
  const ozelKur = (o) => {
    const c = dis.karo ? dis.karo(o.x, o.y) : karo(o.x, o.y);
    if (c === o.ch) return;
    if (o.g) { birak(o.g); o.g = null; }
    o.ch = c;
    const g = ozelModel(c);
    if (g) { const [wx, wz] = dunya(o.x, o.y); g.position.set(wx, yer(wx, wz), wz); grup.add(g); o.g = g; }
  };
  // İtil Limanı: Kara Tümen'in büyük gemisi iskelenin ucunda (klasik itilLimani.ciz; gemi gidince yok)
  let gemi = null;
  if (ad === 'itilLimani') {
    // iskeleye borda bordaya yanaşmış: baş kuzeyde kıyıya yakın, iskelenin doğusunda; iniş tahtası iskelenin ucuna (20,5. sıra)
    gemi = gemiKur(); const [wx, wz] = dunya(14.1, 25.2);
    gemi.rotation.y = Math.PI / 2; gemi.position.set(wx, 0, wz); grup.add(gemi);
  }
  // Kopuz Evi: arka duvarda kopuz çalan ozanın tablosu (klasik kopuzEvi.ciz, 9,1 karosu; ardında gizli düğme).
  // Klasik piksel dikdörtgenleri olduğu gibi: koyu çerçeve, açık kahve tuval, kopuz gövdesi, kırmızı kaftan.
  if (ad === 'kopuzEvi') {
    const [wx, wz] = dunya(9, 1), u = K / 16, t = new THREE.Group();
    t.position.set(wx, 1.45, wz + K / 2 + 0.02);
    for (const [rx, ry, rw, rh, renk, d] of [[1, 1, 14, 12, '#1a120a', 0.06], [2, 2, 12, 10, '#c89050', 0.08], [5, 4, 3, 6, '#7a5230', 0.1], [9, 3, 3, 4, '#a8322a', 0.1]]) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(rw * u, rh * u, d), mat(renk));
      m.position.set((rx + rw / 2 - 8) * u, (7 - (ry + rh / 2)) * u, d / 2); t.add(m);
    }
    grup.add(t);
  }

  // OD otağı: kaydıran oklar (klasik `kay` + bolum8 okCiz): koyu kızıl taban levhası, üstünde yanıp sönen turuncu ok.
  // Ok klasik piksel çokgeniyle (16'lık karoda), yönü klasik `kay` değeri; iki renk arasında klasikteki hızla (8 karede bir) yanıp söner.
  if (h.kay) {
    const u = K / 16, sekil = new THREE.Shape([[0, -6], [5, 0], [2, 0], [2, 5], [-2, 5], [-2, 0], [-5, 0]].map(([a, b]) => new THREE.Vector2(a * u, b * u)));
    const okGeo = new THREE.ShapeGeometry(sekil).rotateX(Math.PI / 2), okMat = new THREE.MeshBasicMaterial({ color: 0xf6b04a, side: THREE.DoubleSide });
    const levGeo = new THREE.BoxGeometry(14 * u, 0.04, 14 * u), levMat = mat('#5a1e14');
    const DON = { yukari: 0, sag: -Math.PI / 2, asagi: Math.PI, sol: Math.PI / 2 };
    for (const [k, yon] of Object.entries(h.kay)) {
      const [x, y] = k.split(',').map(Number), [wx, wz] = dunya(x, y), y0 = yer(wx, wz);
      const lev = new THREE.Mesh(levGeo, levMat); lev.position.set(wx, y0 + 0.02, wz); lev.receiveShadow = true; grup.add(lev);
      const ok = new THREE.Mesh(okGeo, okMat); ok.position.set(wx, y0 + 0.05, wz); ok.rotation.y = DON[yon] ?? 0; grup.add(ok);
    }
    isiklar.push({ okMat });
  }

  // ---- su ----
  let suMat = null;
  if (h.karo.some((r) => r.includes('~')) || (h.kenar === '~')) {
    suMat = mats.su ??= kalici(new THREE.MeshStandardMaterial({ color: 0x3f86c8, roughness: 0.25, metalness: 0.1, transparent: true, opacity: 0.85 }));
    suMat.onBeforeCompile = (s) => {
      s.uniforms.zaman = zaman;
      s.vertexShader = 'uniform float zaman;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n transformed.y += sin(zaman*1.6 + position.x*1.3)*0.03 + cos(zaman*1.1 + position.z*1.7)*0.03;');
    };
    // bütün su karoları tek geometride: göl ne kadar büyük olursa olsun tek çizim (eskiden karo başına bir)
    const parca = [];
    for (let y = -PAY; y < yuk + PAY; y++) for (let x = -PAY; x < gen + PAY; x++) if (karo(x, y) === '~' || karo(x, y) === 'b') { // kenar suysa ufka dek su (İtil Limanı'nın güneyi)
      const [wx, wz] = dunya(x, y);
      parca.push(new THREE.PlaneGeometry(K, K, 3, 3).rotateX(-Math.PI / 2).translate(wx, -0.18, wz));
    }
    if (parca.length) {
      const m = new THREE.Mesh(mergeGeometries(parca), suMat); m.receiveShadow = true; grup.add(m);
      parca.forEach((g) => g.dispose());
    }
  }

  // ---- binalar ----
  for (const b of h.binalar || []) grup.add(binaKur(b, dunya, yer));

  // ---- tabelalar ----
  const etkilesim = [];
  for (const [k, yazi] of Object.entries(h.tabela || {})) {
    const [x, y] = k.split(',').map(Number), [wx, wz] = dunya(x, y);
    const t = new THREE.Group();
    const direk = new THREE.Mesh(G.kazik, M.cit); direk.scale.set(0.8, 1.4, 0.8); t.add(direk);
    const lev = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.75, 0.12), mat('#a0703a')); lev.position.y = 1.35; t.add(lev);
    const kenar = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.87, 0.08), mat('#3a2a1c')); kenar.position.set(0, 1.35, -0.03); t.add(kenar);
    t.traverse((m) => { m.castShadow = true; }); t.position.set(wx, yer(wx, wz), wz); grup.add(t);
  }

  // Kişiler, konuşmalar, tetikler ve geçişler klasik dünya mantığıyla akis.js'te (kişi modelleri kisiKur ile).
  const kisiler = [];
  const dis = { karo: null, kisiOrada: null, salda: null, bayrak: null }; // akis.js bağlar: bayrağa göre değişen karo, kişi engeli

  const gecilir = (x, y, dy = 0) => {
    const t = dis.karo ? dis.karo(x, y) : karo(x, y);
    if (t === 'v') return dy > 0;          // basamaktan yalnız aşağı inilir
    if (t === '~' && dis.salda && dis.salda()) return !blok.has(`${x},${y}`) && x >= 0 && y >= 0 && x < gen && y < yuk; // salla suda (klasik)
    if (!GECER.has(t)) return false;
    if (blok.has(`${x},${y}`) || (dis.kisiOrada && dis.kisiOrada(x, y))) return false;
    return x >= 0 && y >= 0 && x < gen && y < yuk;
  };
  const yerY = (wx, wz) => {
    const [x, y] = karoOf(wx, wz);
    if (karo(x, y) === 'v') { const f = (wz + (yuk * K) / 2) / K - y; return yer(wx, wz) + Math.sin(f * Math.PI) * 0.6; }
    if (karo(x, y) === 'b') return -0.1;
    if (karo(x, y) === '~' && dis.salda && dis.salda()) return -0.12; // sal suyun üstünde yüzer
    return yer(wx, wz);
  };

  ozeller.forEach(ozelKur);
  return {
    ad, h, grup, gen, yuk, karo, dunya, karoOf, gecilir, yer: yerY, kapilar, etkilesim, kisiler, dis, fidanlar,
    birak() { isiklar.forEach((l) => { if (l.isLight) isikBirak(l); }); birak(grup); },
    guncelle(t) {
      ozeller.forEach(ozelKur);
      if (gemi) { gemi.visible = !(dis.bayrak && dis.bayrak().gemiGitti); gemi.position.y = Math.sin(t * 0.7) * 0.06; gemi.rotation.z = Math.sin(t * 0.5) * 0.008; }
      isiklar.forEach((l) => { if (l.okMat) l.okMat.color.set(Math.floor(t * 7.5) % 2 ? 0xe0602a : 0xf6b04a); else if (l.cizgi) l.cizgi.material.color.setHSL(0.55, 0.8, 0.72 + Math.sin(t * 3 + l.cizgi.position.y * 4) * 0.18); else if (l.isLight) l.intensity = 4.5 + Math.sin(t * 13) * 1 + Math.sin(t * 7.3) * 0.7; else l.scale.y = 1 + Math.sin(t * 17) * 0.15; });
    },
  };
}

// ---------- tek tek kurulan karolar (klasik grafik.js KAROLAR'daki çizimin 3D karşılığı) ----------
const OZEL = new Set(['p', 'q', 'D', 'n', 'L', 'U']);
const OG = {}; // ortak geometriler (bir kez kurulur, harita değişince bırakılmaz)
const og = (ad, f) => (OG[ad] ??= kalici(f()));
// çömlek: yuvarlak gövde, dar boyun, dışa kıvrık ağız (klasik p: pişmiş toprak #b8693a, ağzı koyu)
const comlekGeo = () => og('comlek', () => new THREE.LatheGeometry([[0.0, 0], [0.26, 0.02], [0.42, 0.22], [0.47, 0.45], [0.4, 0.68], [0.24, 0.82], [0.2, 0.9], [0.27, 0.98], [0.25, 1.0], [0.17, 0.93], [0.0, 0.9]].map(([x, y]) => new THREE.Vector2(x, y)), 18));
function ozelModel(c) {
  const g = new THREE.Group();
  if (c === 'p') { // çömlek (Gök Tamga Otağı'nın kilit çömlekleri)
    const m = new THREE.Mesh(comlekGeo(), mat('#b8693a', { roughness: 0.75 })); m.scale.setScalar(1.05); g.add(m);
    const bant = new THREE.Mesh(og('cBant', () => new THREE.TorusGeometry(0.45, 0.03, 4, 18)), mat('#e0a83a', { roughness: 0.5 }));
    bant.rotation.x = Math.PI / 2; bant.position.y = 0.44; g.add(bant);
  } else if (c === 'q') { // Yel otağının üstüne basılan yel taşı (klasik q: koyu kenarlı mor oval, ortası açık leylak; yürünür)
    const tas = new THREE.Mesh(og('qTas', () => new THREE.CylinderGeometry(0.85, 0.92, 0.1, 20).scale(1, 1, 0.75)), mat('#6a4a9a', { roughness: 0.5 })); tas.position.y = 0.05; g.add(tas);
    const ic = new THREE.Mesh(og('qIc', () => new THREE.CylinderGeometry(0.42, 0.42, 0.02, 18).scale(1, 1, 0.7)), mat('#c8a8f0', { emissive: '#8a6ac0', emissiveIntensity: 1.1 })); ic.position.y = 0.11; g.add(ic);
    tas.receiveShadow = ic.receiveShadow = true;
  } else if (c === 'D') { // demir parmaklıklı kapı (klasik D: koyu demir, iki levha, ortada kırmızı şerit, perçinler)
    const demir = mat('#4a4f56', { metalness: 0.6, roughness: 0.45 }), acik = mat('#8a909a', { metalness: 0.6, roughness: 0.4 });
    for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(og('dCubuk', () => new THREE.CylinderGeometry(0.07, 0.07, 2.6, 6).translate(0, 1.3, 0)), demir); b.position.x = -0.75 + i * 0.5; g.add(b); }
    for (const [y, m] of [[0.35, demir], [1.25, mat('#a8322a', { roughness: 0.6 })], [2.2, demir]]) { const k = new THREE.Mesh(og('dKusak', () => new THREE.BoxGeometry(K, 0.18, 0.16)), m); k.position.y = y; g.add(k); }
    for (const x of [-0.75, -0.25, 0.25, 0.75]) for (const y of [0.35, 2.2]) { const r = new THREE.Mesh(og('dPercin', () => new THREE.SphereGeometry(0.06, 6, 4)), acik); r.position.set(x, y, 0.1); g.add(r); }
  } else if (c === 'n') { // tahta merdiven (klasik n: dört basamak, koyu kenar): kuzeye doğru yükselir
    for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(og('nBas', () => new THREE.BoxGeometry(K * 0.86, 0.14, K / 4)), mat(i % 2 ? '#8a5a2e' : '#a0703a')); b.position.set(0, 0.07 + i * 0.14, K * 0.375 - i * (K / 4)); b.receiveShadow = true; g.add(b); }
    for (const x of [-1, 1]) { const y = new THREE.Mesh(og('nYan', () => new THREE.BoxGeometry(0.1, 0.7, K)), mat('#5a3a1c')); y.position.set(x * K * 0.45, 0.3, 0); g.add(y); }
  } else if (c === 'L' || c === 'U') { // aşağı inen kuyu ağzı ve merdiven (L) / yukarı çıkan merdiven (U)
    const agac = mat('#7a5230'), basamak = mat('#c89050');
    const merdiven = new THREE.Group();
    for (const x of [-0.35, 0.35]) { const d = new THREE.Mesh(og('lDirek', () => new THREE.BoxGeometry(0.1, 3, 0.1).translate(0, 1.5, 0)), agac); d.position.x = x; merdiven.add(d); }
    for (let i = 0; i < 8; i++) { const b = new THREE.Mesh(og('lBas', () => new THREE.BoxGeometry(0.7, 0.06, 0.08)), basamak); b.position.y = 0.3 + i * 0.36; merdiven.add(b); }
    if (c === 'L') {
      const kuyu = new THREE.Mesh(og('lKuyu', () => new THREE.CylinderGeometry(0.75, 0.75, 0.04, 20)), mat('#0a0806', { roughness: 1 })); kuyu.position.y = 0.02; g.add(kuyu);
      const agiz = new THREE.Mesh(og('lAgiz', () => new THREE.TorusGeometry(0.78, 0.09, 5, 20)), mat('#46392c', { flatShading: true })); agiz.rotation.x = Math.PI / 2; agiz.position.y = 0.05; g.add(agiz);
      merdiven.position.y = -2.4; merdiven.rotation.x = -0.18; g.add(merdiven); // merdivenin ucu kuyudan çıkar
    } else {
      merdiven.position.z = -K * 0.42; merdiven.rotation.x = -0.2; g.add(merdiven);
      const isik = new THREE.Mesh(og('uIsik', () => new THREE.CylinderGeometry(0.5, 0.9, 3.2, 12, 1, true).translate(0, 1.6, 0)), og('uIsikM', () => new THREE.MeshBasicMaterial({ color: 0xfff0c8, transparent: true, opacity: 0.12, depthWrite: false, side: THREE.DoubleSide })));
      isik.position.z = -K * 0.3; g.add(isik); // yukarıdan süzülen gün ışığı: çıkış orada
    }
  } else if (c === 's') { // klasik dinamikle sandığa dönen karo (Kopuz Evi'nin gizli geçidi kapalıyken)
    const sd = new THREE.Mesh(og('sKutu', () => new THREE.BoxGeometry(K * 0.75, 0.7, K * 0.55).translate(0, 0.35, 0)), mat('#a0703a')); g.add(sd);
  } else return null;
  g.traverse((m) => { if (m.isMesh && !m.material.transparent) m.castShadow = true; });
  return g;
}

// Kara Tümen'in büyük gemisi (klasik itilLimani.ciz: kahverengi tekne, koyu küpeşte, altı sarı ışıklı lombar, iki direk,
// koyu yelken üstünde kırmızı alem). Uzunluk ≈30 m, en ≈7 m; iskele ucundan güverteye bir iniş tahtası.
function gemiKur() {
  const g = new THREE.Group(), L = 30, B = 7;
  const sekil = new THREE.Shape();
  sekil.moveTo(-L / 2, 0); sekil.bezierCurveTo(-L / 2 + 4, B / 2, -L / 2 + 8, B / 2, -L / 2 + 10, B / 2);
  sekil.lineTo(L / 2 - 10, B / 2); sekil.bezierCurveTo(L / 2 - 8, B / 2, L / 2 - 4, B / 2, L / 2, 0);
  sekil.bezierCurveTo(L / 2 - 4, -B / 2, L / 2 - 8, -B / 2, L / 2 - 10, -B / 2); sekil.lineTo(-L / 2 + 10, -B / 2);
  sekil.bezierCurveTo(-L / 2 + 8, -B / 2, -L / 2 + 4, -B / 2, -L / 2, 0);
  const govdeGeo = new THREE.ExtrudeGeometry(sekil, { depth: 3.4, bevelEnabled: true, bevelThickness: 0.3, bevelSize: 0.3, bevelSegments: 2, curveSegments: 14 });
  govdeGeo.rotateX(-Math.PI / 2); // şekil xz düzleminde, yükseklik y
  const govde = new THREE.Mesh(govdeGeo, mat('#7a4e28', { roughness: 0.8 })); govde.position.y = -1.2; govde.scale.set(1, 1, 1); g.add(govde);
  // küpeşte: teknenin kenarında koyu bir halka (içi boş; güverte görünsün)
  const halka = new THREE.Shape(sekil.getPoints(14)), ic = sekil.getPoints(14).map((p) => new THREE.Vector2(p.x * 0.95, p.y * 0.8)).reverse();
  halka.holes.push(new THREE.Path(ic));
  const kup = new THREE.Mesh(new THREE.ExtrudeGeometry(halka, { depth: 0.5, bevelEnabled: false }).rotateX(-Math.PI / 2), mat('#2b2b33', { roughness: 0.7 }));
  kup.position.y = 2.2; kup.scale.set(1.01, 1, 1.04); g.add(kup);
  const guv = new THREE.Mesh(new THREE.ShapeGeometry(sekil, 14).rotateX(-Math.PI / 2), mat('#a0703a')); guv.position.y = 2.25; guv.scale.set(0.98, 1, 0.92); guv.receiveShadow = true; g.add(guv);
  const lombar = mat('#f6d37a', { emissive: '#f6b04a', emissiveIntensity: 0.9 });
  for (let i = 0; i < 6; i++) for (const zz of [-1, 1]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, 0.1), lombar); l.position.set(-8.75 + i * 3.5, 1.1, zz * (B / 2 + 0.33)); g.add(l); }
  const direkM = mat('#5a3a1c'), yelkenM = mat('#2b2b33', { roughness: 0.95, side: THREE.DoubleSide }), alemM = mat('#a8322a', { roughness: 0.8, side: THREE.DoubleSide });
  for (const x of [7, -4]) {
    const d = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, 13, 8).translate(0, 6.5, 0), direkM); d.position.set(x, 2.2, 0); g.add(d);
    const s = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 8, 6), direkM); s.rotation.z = Math.PI / 2; s.position.set(x, 13.4, 0); g.add(s);
    const y = new THREE.Mesh(new THREE.PlaneGeometry(7.4, 6.2, 6, 4), yelkenM); y.position.set(x, 10.2, 0.25); g.add(y);
    const p = y.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.cos(p.getX(i) / 7.4 * Math.PI) * 0.5); y.geometry.computeVertexNormals(); // rüzgârla şişkin
    const a = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.8), alemM); a.position.set(x, 10.4, 0.78); g.add(a);
  }
  // iskelenin ucundan güverteye iniş tahtası (gemiye giriş karosu iskelenin ucu)
  const tahta = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.12, 3.4), mat('#8a5a2e')); tahta.position.set(9.6, 1.1, -B / 2 - 1.2); tahta.rotation.x = -0.6; g.add(tahta);
  // kameranın önündeyse binalar gibi açılır (kıyıda yürürken kamera teknenin üstünde kalır)
  g.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; m.material = seyrek(m.material); } });
  return g;
}

// ---------- kişiler: klasik kişi renkleriyle insan kiti ----------
const SAKALLI = new Set(['yasli', 'hoca', 'dervis', 'ahi', 'kam']);
const BASLIKLI = new Set(['er', 'avci', 'asik', 'satici', 'kervanci', 'basat', 'tarhan', 'koroglu']);
export function kisiKur(tur) {
  // Klasik 'y:tür' kişileri (Bilge Kayra'nın Tosbağa'sı, uyuyan Tepegöz, Kırat, Hoca'nın eşeği…) insan değil,
  // o yaratığın kendisidir (klasik grafik.js: kalip('y_'+id)). Kit modeli +x'e bakar; kişiler +z'ye.
  if (tur && tur.startsWith('y:')) {
    const g = new THREE.Group(), y = yaratikModel(tur.slice(2));
    y.rotation.y = -Math.PI / 2; g.add(y);
    g.userData.yaratik = y; g.userData.anim = y.userData.anim;
    return g;
  }
  if (tur === 'korkut') return insan({ kaftan: 0xefe9dc, kusak: 0x7a5230, sakal: true });
  const r = KISI_RENK[tur] || { r: '#6b4423', R: '#8a5a2e', h: '#2a1a12' };
  const m = insan({
    kaftan: hex(r.r).getHex(), kusak: hex(r.y || r.R).getHex(), yaka: hex(r.R).getHex(),
    sac: hex(r.h).getHex(), sapka: BASLIKLI.has(tur) ? hex(r.h).getHex() : undefined,
  });
  if (SAKALLI.has(tur)) m.userData.yasli = true;
  if (tur === 'cocuk') m.scale.setScalar(0.72);
  if (tur === 'kiz' || tur === 'ana' || tur === 'nine') m.scale.setScalar(0.94);
  return m;
}

// ---------- binalar (klasik ölçüler: BINA_OLCU; kapı alt sıranın ortasında, güneye bakar) ----------
function cadir(r, bant, tepe = '#f1e8d6', kece = '#f1e8d6') {
  const g = new THREE.Group(), h = r * 0.75;
  const km = mat(kece, { roughness: 0.95 }), bm = mat(bant, { roughness: 0.8 });
  const govde = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 28, 1, true), km); govde.position.y = h / 2;
  const cati = new THREE.Mesh(new THREE.ConeGeometry(r * 1.06, r * 0.62, 28), mat(tepe, { roughness: 0.95 })); cati.position.y = h + r * 0.31;
  const s1 = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.01, r * 1.01, h * 0.12, 28, 1, true), bm); s1.position.y = h * 0.62;
  const s2 = s1.clone(); s2.position.y = h * 0.2;
  const tun = new THREE.Mesh(new THREE.TorusGeometry(r * 0.16, r * 0.035, 8, 16), mat('#6b4423')); tun.rotation.x = Math.PI / 2; tun.position.y = h + r * 0.56;
  const kapi = new THREE.Mesh(new THREE.BoxGeometry(1.1, h * 0.72, 0.16), bm); kapi.position.set(0, h * 0.36, r);
  const cer = new THREE.Mesh(new THREE.BoxGeometry(1.3, h * 0.82, 0.1), mat('#e0a83a', { metalness: 0.6, roughness: 0.35 })); cer.position.set(0, h * 0.41, r - 0.05);
  g.add(govde, cati, s1, s2, tun, kapi, cer);
  return g;
}
function binaKur(b, dunya, yer) {
  const [w, hh] = BINA_OLCU[b.tur] || [5, 3];
  const [x0, z0] = dunya(b.x, b.y), [x1, z1] = dunya(b.x + w - 1, b.y + hh - 1);
  const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, gw = w * K, gd = hh * K;
  let g;
  switch (b.tur) {
    case 'yurt': g = cadir(Math.min(gw, gd * 1.3) / 2 - 0.2, '#a8322a'); break;
    case 'otaci': g = cadir(Math.min(gw, gd) / 2 - 0.2, '#4e7d3a'); break;
    case 'sifa': g = cadir(Math.min(gw, gd) / 2 - 0.2, '#3f7fb5', '#3f7fb5'); break;
    case 'otag': case 'tamga': {
      g = cadir(Math.min(gw, gd * 1.2) / 2 - 0.3, '#a8322a', b.tur === 'tamga' ? '#3f7fb5' : '#f1e8d6');
      const r = Math.min(gw, gd * 1.2) / 2 - 0.3;
      const direk = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 3, 6), mat('#6b4423')); direk.position.y = r * 0.75 + r * 0.62 + 1.2; g.add(direk);
      const bay = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.9), new THREE.MeshStandardMaterial({ color: b.tur === 'tamga' ? 0xe0a83a : 0x3f7fb5, side: THREE.DoubleSide })); bay.position.set(0.75, direk.position.y + 1, 0); g.add(bay);
      break;
    }
    case 'ev': case 'bedesten': case 'pazar': {
      g = new THREE.Group();
      const gov = new THREE.Mesh(new THREE.BoxGeometry(gw - 0.8, 2.6, gd - 0.8), mat(b.tur === 'ev' ? '#d9c39a' : '#c8a070')); gov.position.y = 1.3;
      const yd = (gd - 0.2) / 2, sh = new THREE.Shape([new THREE.Vector2(-yd, 0), new THREE.Vector2(yd, 0), new THREE.Vector2(0, 1.7)]);
      const cg = new THREE.ExtrudeGeometry(sh, { depth: gw - 0.2, bevelEnabled: false }).translate(0, 0, -(gw - 0.2) / 2).rotateY(Math.PI / 2);
      const cati = new THREE.Mesh(cg, mat(b.tur === 'ev' ? '#8a4a2a' : '#a8322a', { flatShading: true })); cati.position.y = 2.6;
      const kapi = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.8, 0.12), mat('#3a2a1c')); kapi.position.set(0, 0.9, (gd - 0.8) / 2 + 0.03);
      const pen = [-1, 1].map((s) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.7, 0.1), mat('#7fb8e0', { roughness: 0.3 })); p.position.set(s * (gw / 4 + 0.2), 1.5, (gd - 0.8) / 2 + 0.03); return p; });
      g.add(gov, cati, kapi, ...pen);
      break;
    }
    case 'kumbet': {
      g = new THREE.Group();
      const gov = new THREE.Mesh(new THREE.CylinderGeometry(gw / 2 - 0.4, gw / 2 - 0.3, 3, 8), mat('#d8c8a8', { flatShading: true })); gov.position.y = 1.5;
      const kub = new THREE.Mesh(new THREE.ConeGeometry(gw / 2 - 0.2, 2.2, 8), mat('#3f7fb5', { flatShading: true })); kub.position.y = 4.1; g.add(gov, kub); break;
    }
    case 'kurgan': {
      g = new THREE.Group();
      const t = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat('#7f9a50', { flatShading: true })); t.scale.set(gw / 2, 2.4, gd / 2); g.add(t); break;
    }
    case 'kale': default: {
      g = new THREE.Group();
      const gov = new THREE.Mesh(new THREE.BoxGeometry(gw - 0.4, 4, gd - 0.4), mat('#a09a8a', { flatShading: true })); gov.position.y = 2; g.add(gov);
      for (let i = 0; i < w; i++) { const d = new THREE.Mesh(new THREE.BoxGeometry(K * 0.5, 0.6, K * 0.5), mat('#a09a8a')); d.position.set((i + 0.5) * K - gw / 2, 4.3, (gd - 0.4) / 2 - K * 0.25); g.add(d); }
      const kapi = new THREE.Mesh(new THREE.BoxGeometry(1.3, 2.2, 0.12), mat('#3a2a1c')); kapi.position.set(0, 1.1, (gd - 0.4) / 2 + 0.03); g.add(kapi);
    }
  }
  // kapı alt sıranın ortasında: binanın güney yüzü kapı karosunun kuzey kenarına oturur
  const [, kz] = dunya(b.x + Math.floor(w / 2), b.y + hh - 1);
  const yari = new THREE.Box3().setFromObject(g).max.z;
  g.position.set(cx, yer(cx, cz) - 0.05, Math.min(cz, kz - yari + K * 0.1));
  g.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; m.material = seyrek(m.material); } });
  return g;
}

// ---------- harita değiştirme ----------
let aktif = null;
export const aktifHarita = () => aktif;
export function haritaDegis(ad) {
  if (!HARITA[ad]) return null;
  if (aktif) {
    aktif.birak(); // geometri, malzeme, örnek tamponları ve ocak ışıkları bırakılır (PLAN 7b)
  }
  aktif = haritaKur(ad);
  scene.add(aktif.grup); icMekan(!!aktif.h.ic);
  yerAyarla(aktif.yer);
  return aktif;
}
