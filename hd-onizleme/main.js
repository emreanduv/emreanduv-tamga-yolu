// Tamga Yolu · HD önizleme (three.js). Bir Mr. Anduv! yapımıdır.
// Küçük bir örnek: oba, Dede Korkut, yoldaş Bozbörü, uzun otta yabani karşılaşması ve WebXR (VR).
import * as THREE from 'three';
import { VRButton } from 'three/examples/jsm/webxr/VRButton.js';

// ---------- dil ----------
const SOZ = {
  tr: {
    alt: 'HD ÖNİZLEME', basla: 'BAŞLA',
    ipucu: 'Yürü: çubuk / WASD · Konuş: A / Boşluk · Uzun otlara gir',
    korkut: ['<b>DEDE KORKUT:</b> Hoş geldin yiğit. Bu oba, yolun başladığı yerdir.', '<b>DEDE KORKUT:</b> Bozbörü seni seçti. Kurt, yolunu bilenle yürür.', '<b>DEDE KORKUT:</b> Doğudaki uzun otlara gir; yabaniler orada gezer. Haydi, yolun açık olsun!'],
    tug: '<b>TUĞ:</b> Rüzgârda dalgalanan obanın nişanı.', ates: '<b>OCAK:</b> Kımız kokusu, çıtırdayan odun… Ocak hiç sönmez.',
    yabani: 'Yabani bir <b>KAZCIK</b> çıktı!', git: 'Haydi <b>BOZBÖRÜ</b>!', h: ['ISIRIK', 'ŞİMŞEK'],
    kullandi: (a, h) => `<b>${a}</b> ${h} kullandı!`, etkili: 'Çok etkili!', bayildi: '<b>KAZCIK</b> bayıldı! Bozbörü 12 deneyim kazandı.',
    kazcikGaga: '<b>KAZCIK</b> GAGA kullandı!', son: 'Bu yalnız küçük bir önizleme. Tamga Yolu böyle görünebilir!',
  },
  en: {
    alt: 'HD PREVIEW', basla: 'START',
    ipucu: 'Move: stick / WASD · Talk: A / Space · Walk into the tall grass',
    korkut: ['<b>DEDE KORKUT:</b> Welcome, young hero. This camp is where your road begins.', '<b>DEDE KORKUT:</b> Bozbörü has chosen you. A wolf walks with one who knows the way.', '<b>DEDE KORKUT:</b> Go into the tall grass to the east; the wild ones roam there. Go, may your road be open!'],
    tug: '<b>TUĞ:</b> The camp\'s standard, waving in the wind.', ates: '<b>HEARTH:</b> The smell of kumis, crackling wood… this fire never goes out.',
    yabani: 'A wild <b>GOSLING</b> appeared!', git: 'Go, <b>BOZBÖRÜ</b>!', h: ['BITE', 'LIGHTNING'],
    kullandi: (a, h) => `<b>${a}</b> used ${h}!`, etkili: 'It\'s super effective!', bayildi: 'The wild <b>GOSLING</b> fainted! Bozbörü gained 12 experience.',
    kazcikGaga: 'The <b>GOSLING</b> used PECK!', son: 'This is just a small preview of how Tamga Yolu could look!',
  },
};
let dil = 'tr';
try { dil = localStorage.getItem('mranduv.dil') || 'tr'; } catch (e) {}
const T = () => SOZ[dil];

// ---------- sahne ----------
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.xr.enabled = true;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xe8c9a0, 60, 190);
const camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 500);
const dolly = new THREE.Group(); dolly.add(camera); scene.add(dolly);

// gökyüzü
const gok = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 16), new THREE.ShaderMaterial({
  side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { ust: { value: new THREE.Color(0x3f6fa8) }, ufuk: { value: new THREE.Color(0xf4c98a) }, gunes: { value: new THREE.Vector3(-0.6, 0.25, -0.75).normalize() } },
  vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
  fragmentShader: 'uniform vec3 ust; uniform vec3 ufuk; uniform vec3 gunes; varying vec3 vP; void main(){ float h = clamp(vP.y*1.6,0.0,1.0); vec3 c = mix(ufuk, ust, pow(h,0.7)); float g = max(dot(vP, gunes),0.0); c += vec3(1.0,0.8,0.5)*pow(g,180.0)*1.5 + vec3(1.0,0.6,0.3)*pow(g,8.0)*0.25; gl_FragColor = vec4(c,1.0); }',
}));
scene.add(gok);

scene.add(new THREE.HemisphereLight(0xcfe3ff, 0x6b5a3a, 0.9));
const gunes = new THREE.DirectionalLight(0xffd9a0, 2.4);
gunes.position.set(-40, 30, -50);
gunes.castShadow = true;
gunes.shadow.mapSize.set(2048, 2048);
Object.assign(gunes.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, near: 1, far: 160 });
gunes.shadow.bias = -0.0005;
scene.add(gunes); scene.add(gunes.target);

// ---------- arazi ----------
function gurultu(x, z) {
  return Math.sin(x * 0.045) * Math.cos(z * 0.05) * 3.2 + Math.sin(x * 0.11 + z * 0.07) * 1.1 + Math.cos(z * 0.13 - x * 0.04) * 0.8;
}
function yukseklik(x, z) {
  const d = Math.hypot(x, z);
  const duz = THREE.MathUtils.smoothstep(d, 18, 40);
  return gurultu(x, z) * duz + (d > 90 ? (d - 90) * 0.35 : 0);
}
{
  const g = new THREE.PlaneGeometry(320, 320, 160, 160); g.rotateX(-Math.PI / 2);
  const p = g.attributes.position, renk = [], c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), y = yukseklik(x, z); p.setY(i, y);
    const t = THREE.MathUtils.clamp(0.5 + gurultu(x * 1.7, z * 1.7) * 0.12, 0, 1);
    c.setHSL(0.17 - t * 0.07, 0.42, 0.36 + t * 0.1);
    if (Math.hypot(x, z) < 14) c.lerp(new THREE.Color(0xb89a6a), 0.45);
    renk.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(renk, 3));
  g.computeVertexNormals();
  const zemin = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }));
  zemin.receiveShadow = true; scene.add(zemin);
}
// uzak karlı dağlar
for (let i = 0; i < 26; i++) {
  const a = (i / 26) * Math.PI * 2 + Math.random() * 0.1, r = 150 + Math.random() * 40, h = 35 + Math.random() * 45;
  const dag = new THREE.Mesh(new THREE.ConeGeometry(28 + Math.random() * 20, h, 6), new THREE.MeshStandardMaterial({ color: 0x7a7f8a, flatShading: true, roughness: 1 }));
  dag.position.set(Math.cos(a) * r, h / 2 - 4, Math.sin(a) * r); scene.add(dag);
  const kar = new THREE.Mesh(new THREE.ConeGeometry(11, h * 0.32, 6), new THREE.MeshStandardMaterial({ color: 0xf4f6fa, flatShading: true }));
  kar.position.set(dag.position.x, h - 4 - h * 0.16, dag.position.z); kar.scale.set(dag.geometry.parameters.radius / 28, 1, dag.geometry.parameters.radius / 28); scene.add(kar);
}

// ---------- dalgalanan otlar ----------
const zaman = { value: 0 };
function otMalzeme(renk) {
  const m = new THREE.MeshStandardMaterial({ color: renk, roughness: 0.9, side: THREE.DoubleSide });
  m.onBeforeCompile = (s) => {
    s.uniforms.zaman = zaman;
    s.vertexShader = 'uniform float zaman;\n' + s.vertexShader.replace('#include <begin_vertex>',
      `#include <begin_vertex>
       vec4 dun = instanceMatrix * vec4(0.0,0.0,0.0,1.0);
       float k = max(position.y, 0.0);
       transformed.x += sin(zaman*1.8 + dun.x*0.3 + dun.z*0.2) * 0.18 * k;
       transformed.z += cos(zaman*1.4 + dun.z*0.3) * 0.08 * k;`);
  };
  return m;
}
function otlar(adet, alan, boy, renk) {
  const g = new THREE.ConeGeometry(0.07, boy, 3); g.translate(0, boy / 2, 0);
  const m = new THREE.InstancedMesh(g, otMalzeme(renk), adet);
  const o = new THREE.Object3D(); let n = 0;
  while (n < adet) {
    const [x, z] = alan();
    if (x === null) continue;
    o.position.set(x, yukseklik(x, z) - 0.05, z);
    o.rotation.set((Math.random() - 0.5) * 0.4, Math.random() * 6, (Math.random() - 0.5) * 0.4);
    const s = 0.7 + Math.random() * 0.6; o.scale.set(s, s, s);
    o.updateMatrix(); m.setMatrixAt(n++, o.matrix);
  }
  m.castShadow = false; m.receiveShadow = true; scene.add(m);
}
otlar(5000, () => { const a = Math.random() * 6.283, r = 16 + Math.random() * 80; return [Math.cos(a) * r, Math.sin(a) * r]; }, 0.7, 0x8aa84a);
// uzun ot (yabani alanı): doğuda
const UZUN = { x: 32, z: 4, r: 9 };
otlar(2600, () => { const a = Math.random() * 6.283, r = Math.sqrt(Math.random()) * UZUN.r; return [UZUN.x + Math.cos(a) * r, UZUN.z + Math.sin(a) * r]; }, 1.5, 0x4e8a3a);

// ---------- oba: otağlar, tuğ, ocak ----------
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
  scene.add(g);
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
  tug.position.set(3, yukseklik(3, -4), -4); scene.add(tug);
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
  ocak.position.set(-2, yukseklik(-2, 3), 3); scene.add(ocak);
  etkilesim.push({ nesne: ocak, yaricap: 2.2, soz: () => [T().ates] });
}
const kivilcim = [];
for (let i = 0; i < 26; i++) {
  const k = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 4), new THREE.MeshBasicMaterial({ color: i % 2 ? 0xffb347 : 0xff6a2a, transparent: true }));
  k.userData = { ofs: Math.random() * 3, hiz: 0.6 + Math.random() * 0.8, x: (Math.random() - 0.5) * 0.6, z: (Math.random() - 0.5) * 0.6 };
  ocak.add(k); kivilcim.push(k);
}

// ---------- karakterler ----------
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

const temur = insan({ kaftan: 0xa8322a, kusak: 0xe0a83a, sapka: 0x2f5f8f });
temur.position.set(0, 0, 6); scene.add(temur);
const bozboru = kurt(); bozboru.position.set(-1.6, 0, 7); scene.add(bozboru);
const korkut = insan({ kaftan: 0xefe9dc, kusak: 0x7a5230, sakal: true });
korkut.position.set(-9.5, yukseklik(-9.5, -2.8), -2.8); korkut.lookAt(0, korkut.position.y, 6); scene.add(korkut);
etkilesim.push({ nesne: korkut, yaricap: 2.4, soz: () => T().korkut });

// ---------- giriş ----------
const tus = {}; addEventListener('keydown', (e) => { tus[e.key.toLowerCase()] = true; if (e.key === ' ' || e.key === 'Enter') { aBas(); e.preventDefault(); } });
addEventListener('keyup', (e) => { tus[e.key.toLowerCase()] = false; });
const cubuk = { x: 0, y: 0, id: null };
const $ = (id) => document.getElementById(id);
const cub = $('cubuk'), topuz = $('topuz');
cub.addEventListener('pointerdown', (e) => { cubuk.id = e.pointerId; cub.setPointerCapture(e.pointerId); cubukGuncel(e); });
cub.addEventListener('pointermove', (e) => { if (cubuk.id === e.pointerId) cubukGuncel(e); });
const birak = () => { cubuk.id = null; cubuk.x = cubuk.y = 0; topuz.style.transform = ''; };
cub.addEventListener('pointerup', birak); cub.addEventListener('pointercancel', birak);
function cubukGuncel(e) {
  const r = cub.getBoundingClientRect(); let x = (e.clientX - r.left - r.width / 2) / (r.width / 2), y = (e.clientY - r.top - r.height / 2) / (r.height / 2);
  const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; }
  cubuk.x = x; cubuk.y = y; topuz.style.transform = `translate(${x * 34}px,${y * 34}px)`;
}
$('a').addEventListener('pointerdown', (e) => { e.preventDefault(); aBas(); });

// ---------- diyalog ----------
let kuyruk = null;
function soyle(satirlar) { return new Promise((r) => { kuyruk = { satirlar: [...satirlar], r }; ilerle(); }); }
function ilerle() {
  if (!kuyruk) return;
  const s = kuyruk.satirlar.shift();
  if (s === undefined) { $('diyalog').style.display = 'none'; const r = kuyruk.r; kuyruk = null; r(); return; }
  $('diyalog').innerHTML = s; $('diyalog').style.display = 'block';
}
let durum = 'baslik';
function aBas() {
  if (kuyruk) { ilerle(); return; }
  if (durum !== 'dunya') return;
  for (const it of etkilesim) {
    if (it.nesne.position.distanceTo(temur.position) < it.yaricap + 0.8) { durum = 'konusma'; soyle(it.soz()).then(() => { durum = 'dunya'; }); return; }
  }
}

// ---------- savaş ----------
let savas = null;
const arena = new THREE.Group(); scene.add(arena);
async function karsilasma() {
  durum = 'savas';
  const yabani = kazcik();
  const merkez = temur.position.clone();
  const yon = new THREE.Vector3(1, 0, 0);
  yabani.position.copy(merkez).addScaledVector(yon, 4.5); yabani.position.y = yukseklik(yabani.position.x, yabani.position.z);
  yabani.rotation.y = Math.PI; yabani.scale.setScalar(0.01);
  scene.add(yabani);
  bozboru.position.copy(merkez).addScaledVector(yon, 0.5); bozboru.position.z += 0.4; bozboru.rotation.y = 0;
  savas = { yabani, merkez, can: 1, t: 0 };
  $('adD').innerHTML = (dil === 'tr' ? 'KAZCIK' : 'GOSLING') + ' · Sv 5'; $('adB').innerHTML = 'BOZBÖRÜ · Sv 7';
  $('barD').style.width = '100%'; $('barB').style.width = '100%';
  $('savas').style.display = 'block'; $('ipucu').style.display = 'none';
  await soyle([T().yabani, T().git]);
  hamleGoster(true);
}
function hamleGoster(ac) {
  const h = $('hamleler'); h.style.display = ac ? 'flex' : 'none';
  h.querySelectorAll('button').forEach((b, i) => { b.textContent = T().h[i]; });
}
$('hamleler').addEventListener('click', async (e) => {
  const b = e.target.closest('button'); if (!b || !savas) return;
  hamleGoster(false);
  const i = +b.dataset.h;
  await soyle([T().kullandi('BOZBÖRÜ', T().h[i])]);
  savas.saldiri = 1; await bekle(600);
  if (i === 1) { simsek(); await bekle(200); }
  savas.vurus = 1;
  savas.can -= i === 1 ? 0.65 : 0.45; $('barD').style.width = Math.max(0, savas.can * 100) + '%';
  await bekle(500);
  if (i === 1) await soyle([T().etkili]);
  if (savas.can <= 0) {
    savas.bayil = 1; await bekle(700);
    await soyle([T().bayildi, T().son]);
    scene.remove(savas.yabani); savas = null;
    $('savas').style.display = 'none'; $('ipucu').style.display = 'block';
    sonKarsilasma = performance.now(); durum = 'dunya';
    return;
  }
  await soyle([T().kazcikGaga]); savas.karsi = 1; await bekle(500);
  $('barB').style.width = '82%';
  hamleGoster(true);
});
const bekle = (ms) => new Promise((r) => setTimeout(r, ms));
let simsekObj = null;
function simsek() {
  const pts = []; const a = savas.yabani.position.clone().add(new THREE.Vector3(0, 6, 0));
  for (let i = 0; i <= 8; i++) pts.push(new THREE.Vector3(a.x + (Math.random() - 0.5) * 0.8, a.y - i * 0.7, a.z + (Math.random() - 0.5) * 0.8));
  simsekObj = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, 0.06, 5), new THREE.MeshBasicMaterial({ color: 0xfff3b0 }));
  scene.add(simsekObj); const l = new THREE.PointLight(0xfff3b0, 30, 12); l.position.copy(savas.yabani.position).y += 2; scene.add(l);
  setTimeout(() => { scene.remove(simsekObj); scene.remove(l); }, 260);
}

// ---------- VR ----------
if (navigator.xr) navigator.xr.isSessionSupported('immersive-vr').then((ok) => { if (ok) document.body.appendChild(VRButton.createButton(renderer)); }).catch(() => {});

// ---------- döngü ----------
const saat = new THREE.Clock();
const kamHedef = new THREE.Vector3(), kamPoz = new THREE.Vector3(0, 6, 16);
let adimFazi = 0, sonKarsilasma = 0, sonKonum = new THREE.Vector3();
function yuru(dt) {
  let x = 0, z = 0;
  if (tus.w || tus.arrowup) z -= 1; if (tus.s || tus.arrowdown) z += 1;
  if (tus.a || tus.arrowleft) x -= 1; if (tus.d || tus.arrowright) x += 1;
  x += cubuk.x; z += cubuk.y;
  if (renderer.xr.isPresenting) {
    const ss = renderer.xr.getSession();
    for (const k of ss.inputSources) if (k.gamepad && k.gamepad.axes.length >= 4) { x += k.gamepad.axes[2]; z += k.gamepad.axes[3]; }
    // VR'da yön bakışa göre
    const v = new THREE.Vector3(); camera.getWorldDirection(v); v.y = 0; v.normalize();
    const sag = new THREE.Vector3(-v.z, 0, v.x);
    const yon = sag.multiplyScalar(x).add(v.multiplyScalar(-z)); x = yon.x; z = yon.z;
  }
  const l = Math.hypot(x, z);
  const hiz = 5.2;
  if (l > 0.12 && durum === 'dunya') {
    x /= Math.max(1, l); z /= Math.max(1, l);
    const nx = temur.position.x + x * hiz * dt, nz = temur.position.z + z * hiz * dt;
    if (Math.hypot(nx, nz) < 85 && !otaglar.some(([ox, oz, r]) => Math.hypot(nx - ox, nz - oz) < r + 0.5)) { temur.position.x = nx; temur.position.z = nz; }
    temur.rotation.y = Math.atan2(x, z);
    adimFazi += dt * 10;
  } else adimFazi *= 0.85;
  temur.position.y = yukseklik(temur.position.x, temur.position.z);
  const u = temur.userData, s = Math.sin(adimFazi) * 0.6;
  u.bacakS.rotation.x = s; u.bacakD.rotation.x = -s; u.kolS.rotation.x = -s * 0.8; u.kolD.rotation.x = s * 0.8;

  // uzun otta karşılaşma
  if (durum === 'dunya' && Math.hypot(temur.position.x - UZUN.x, temur.position.z - UZUN.z) < UZUN.r && l > 0.12) {
    if (temur.position.distanceTo(sonKonum) > 1.2) {
      sonKonum.copy(temur.position);
      if (performance.now() - sonKarsilasma > 4000 && Math.random() < 0.22) karsilasma();
    }
  }
}
function yoldas(dt, t) {
  if (savas) return;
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
}
function savasAnim(dt, t) {
  if (!savas) return;
  savas.t += dt;
  const y = savas.yabani;
  const s = Math.min(1, savas.t * 2.5); if (!savas.bayil) y.scale.setScalar(s);
  y.userData.kanat.rotation.x = Math.sin(t * 10) * 0.2; y.userData.kanat2.rotation.x = -Math.sin(t * 10) * 0.2;
  const taban = savas.merkez.clone().add(new THREE.Vector3(0.5, 0, 0.4)); taban.y = yukseklik(taban.x, taban.z);
  if (savas.saldiri) { savas.saldiri += dt * 3; const k = Math.sin(Math.min(1, savas.saldiri - 1) * Math.PI); bozboru.position.copy(taban).add(new THREE.Vector3(k * 2.6, Math.abs(k) * 0.6, -0.4 * k)); if (savas.saldiri > 2) savas.saldiri = 0; }
  else bozboru.position.copy(taban);
  bozboru.rotation.y = 0;
  if (savas.vurus) { savas.vurus += dt * 4; y.position.x = savas.merkez.x + 4.5 + Math.sin(savas.vurus * 20) * 0.12 * Math.max(0, 2 - savas.vurus); y.traverse((m) => { if (m.isMesh) m.material.emissive?.setHex(Math.floor(savas.vurus * 8) % 2 ? 0x662222 : 0); }); if (savas.vurus > 2) { savas.vurus = 0; y.traverse((m) => m.isMesh && m.material.emissive?.setHex(0)); } }
  if (savas.karsi) { savas.karsi += dt * 3; const k = Math.sin(Math.min(1, savas.karsi - 1) * Math.PI); y.position.x = savas.merkez.x + 4.5 - k * 2.4; if (savas.karsi > 2) savas.karsi = 0; }
  if (savas.bayil) { savas.bayil += dt; y.scale.setScalar(Math.max(0.01, 1 - savas.bayil)); y.rotation.z = savas.bayil * 1.5; }
}
function kamera(dt) {
  if (renderer.xr.isPresenting) {
    dolly.position.set(temur.position.x, temur.position.y, temur.position.z);
    temur.visible = false; return;
  }
  temur.visible = true; dolly.position.set(0, 0, 0);
  let hedefPoz, bak;
  if (savas) {
    const m = savas.merkez;
    const uzak = camera.aspect < 1 ? 12.5 : 7.2; hedefPoz = new THREE.Vector3(m.x + 2.5, m.y + 3, m.z + uzak); bak = new THREE.Vector3(m.x + 2.5, m.y + 0.9, m.z);
  } else {
    hedefPoz = temur.position.clone().add(new THREE.Vector3(0, 5.2, 9.5)); bak = temur.position.clone().add(new THREE.Vector3(0, 1.4, 0));
  }
  kamPoz.lerp(hedefPoz, 1 - Math.pow(0.02, dt)); kamHedef.lerp(bak, 1 - Math.pow(0.02, dt));
  camera.position.copy(kamPoz); camera.lookAt(kamHedef);
  gunes.position.set(temur.position.x - 40, 30, temur.position.z - 50); gunes.target.position.copy(temur.position);
}
renderer.setAnimationLoop(() => {
  const dt = Math.min(saat.getDelta(), 0.05), t = saat.elapsedTime;
  zaman.value = t;
  yuru(dt); yoldas(dt, t); savasAnim(dt, t); kamera(dt);
  // bayraklar dalgalansın
  for (const b of bayraklar) { const p = b.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i) + 0.9; p.setZ(i, Math.sin(t * 4 + x * 3) * 0.12 * x); } p.needsUpdate = true; }
  // ateş
  atesIsik.intensity = 5 + Math.sin(t * 13) * 1.2 + Math.sin(t * 7.3) * 0.8;
  kivilcim.forEach((k) => { const u = k.userData, f = (t * u.hiz + u.ofs) % 2; k.position.set(u.x * (1 + f), 0.3 + f * 1.4, u.z * (1 + f)); k.material.opacity = 1 - f / 2; k.scale.setScalar(1 - f * 0.4); });
  // Dede Korkut hafifçe sallanır
  korkut.rotation.z = Math.sin(t * 1.3) * 0.02;
  // yakınlık ipucu
  renderer.render(scene, camera);
});

// ---------- açılış ----------
function baslikGoster() {
  $('dilSec').style.display = 'none'; $('baslik').style.display = 'block';
  $('altYazi').textContent = T().alt; $('basla').textContent = T().basla; $('ipucu').textContent = T().ipucu;
  document.documentElement.lang = dil;
}
document.querySelectorAll('[data-dil]').forEach((b) => b.addEventListener('click', () => { dil = b.dataset.dil; try { localStorage.setItem('mranduv.dil', dil); } catch (e) {} baslikGoster(); }));
$('basla').addEventListener('click', () => { $('perde').style.display = 'none'; durum = 'dunya'; });
addEventListener('resize', () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });
