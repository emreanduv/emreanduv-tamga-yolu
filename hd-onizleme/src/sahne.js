// Sahne: çizici, kamera, ışık, gökyüzü, arazi, dağlar, dalgalanan otlar.
import * as THREE from 'three';
import { isikHavuzu, birak } from './bellek.js';

// Telefon (dokunmatik ya da dar ekran): çözünürlük 1,5 ile sınırlı, gölge haritası 1024, otlar seyrek (PLAN 7b).
// Kare hızı düşerse çözünürlük kendiliğinden iner (main.js kareOlc). Deneme: #yuksek ile telefonda da tam kalite.
const telefon = !location.hash.includes('yuksek') && (matchMedia('(pointer: coarse)').matches || Math.min(innerWidth, innerHeight) < 600);
const ENFAZLA_PR = telefon ? 1.5 : 2;
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
let pr = Math.min(devicePixelRatio, ENFAZLA_PR);
renderer.setPixelRatio(pr);
// kare hızı düşükse çözünürlüğü bir basamak indir (en az 1); dönerse false
function cozunurlukIndir() {
  const yeni = Math.max(1, Math.round((pr - 0.25) * 4) / 4);
  if (yeni >= pr) return false;
  pr = yeni; renderer.setPixelRatio(pr); renderer.setSize(innerWidth, innerHeight); return true;
}
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = telefon ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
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
  uniforms: { ust: { value: new THREE.Color(0x3f6fa8) }, ufuk: { value: new THREE.Color(0xf4c98a) }, gunes: { value: new THREE.Vector3(-0.6, 0.25, -0.75).normalize() }, ay: { value: new THREE.Vector3(0.5, 0.6, -0.6).normalize() }, gece: { value: 0 } },
  vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
  // gunes: güneş yönü (ufkun altındaysa diski görünmez); ay ve gece (0-1): gece göğünde ay diski ve hâlesi (gun.js)
  fragmentShader: 'uniform vec3 ust; uniform vec3 ufuk; uniform vec3 gunes; uniform vec3 ay; uniform float gece; varying vec3 vP; void main(){ float h = clamp(vP.y*1.6,0.0,1.0); vec3 c = mix(ufuk, ust, pow(h,0.7)); float g = max(dot(vP, gunes),0.0) * step(-0.02, gunes.y); c += (vec3(1.0,0.8,0.5)*pow(g,180.0)*1.5 + vec3(1.0,0.6,0.3)*pow(g,8.0)*0.25) * (1.0-gece); float a = max(dot(vP, ay),0.0); c += (vec3(0.92,0.94,1.0)*smoothstep(0.9993,0.9996,a) + vec3(0.5,0.6,0.8)*pow(a,60.0)*0.18) * gece; gl_FragColor = vec4(c,1.0); }',
}));
scene.add(gok);

const hemi = new THREE.HemisphereLight(0xcfe3ff, 0x6b5a3a, 0.9); scene.add(hemi);
const gunes = new THREE.DirectionalLight(0xffd9a0, 2.4);
gunes.position.set(-40, 30, -50);
gunes.castShadow = true;
gunes.shadow.mapSize.setScalar(telefon ? 1024 : 2048);
Object.assign(gunes.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, near: 1, far: 160 });
gunes.shadow.bias = -0.0005;
scene.add(gunes); scene.add(gunes.target);
isikHavuzu(scene, 4); // ocaklar ve dövüş parıltıları bu dört ışığı paylaşır (sayı hiç değişmez)

// ---------- arazi ----------
function gurultu(x, z) {
  return Math.sin(x * 0.045) * Math.cos(z * 0.05) * 3.2 + Math.sin(x * 0.11 + z * 0.07) * 1.1 + Math.cos(z * 0.13 - x * 0.04) * 0.8;
}
// Klasik haritadan kurulan bir yerdeyken yükseklik o haritanın zemininden okunur (harita3d.js).
let yerFn = null;
const yerAyarla = (f) => { yerFn = f; };
const obaNesneleri = [], daglar = []; // önizleme obasının nesneleri; klasik haritaya geçince gizlenir
function yukseklik(x, z) {
  if (yerFn) return yerFn(x, z);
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
  zemin.receiveShadow = true; scene.add(zemin); obaNesneleri.push(zemin);
}
// uzak karlı dağlar
for (let i = 0; i < 26; i++) {
  const a = (i / 26) * Math.PI * 2 + Math.random() * 0.1, r = 150 + Math.random() * 40, h = 35 + Math.random() * 45;
  const dag = new THREE.Mesh(new THREE.ConeGeometry(28 + Math.random() * 20, h, 6), new THREE.MeshStandardMaterial({ color: 0x7a7f8a, flatShading: true, roughness: 1 }));
  dag.position.set(Math.cos(a) * r, h / 2 - 4, Math.sin(a) * r); scene.add(dag); daglar.push(dag);
  const kar = new THREE.Mesh(new THREE.ConeGeometry(11, h * 0.32, 6), new THREE.MeshStandardMaterial({ color: 0xf4f6fa, flatShading: true }));
  kar.position.set(dag.position.x, h - 4 - h * 0.16, dag.position.z); kar.scale.set(dag.geometry.parameters.radius / 28, 1, dag.geometry.parameters.radius / 28); scene.add(kar); daglar.push(kar);
}

// ---------- dalgalanan otlar ----------
const zaman = { value: 0 };
// Savaş alanında otlar yatar (x, z merkez; w = 1 açık): yaratıklar ve kamera görüşü açılır.
const ezik = { value: new THREE.Vector4(0, 0, 0, 0) };
function otMalzeme(renk) {
  const m = new THREE.MeshStandardMaterial({ color: renk, roughness: 0.9, side: THREE.DoubleSide });
  m.onBeforeCompile = (s) => {
    s.uniforms.zaman = zaman; s.uniforms.ezik = ezik;
    s.vertexShader = 'uniform float zaman;\nuniform vec4 ezik;\n' + s.vertexShader.replace('#include <begin_vertex>',
      `#include <begin_vertex>
       vec4 dun = instanceMatrix * vec4(0.0,0.0,0.0,1.0);
       vec2 ed = (dun.xz - ezik.xy) / vec2(5.5, 6.0);
       transformed.y *= mix(1.0, mix(0.22, 1.0, smoothstep(0.75, 1.0, length(ed))), ezik.w);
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
  m.castShadow = false; m.receiveShadow = true; scene.add(m); obaNesneleri.push(m);
}
otlar(5000, () => { const a = Math.random() * 6.283, r = 16 + Math.random() * 80; return [Math.cos(a) * r, Math.sin(a) * r]; }, 0.7, 0x8aa84a);
// uzun ot (yabani alanı): doğuda
const UZUN = { x: 32, z: 4, r: 9 };
otlar(2600, () => { const a = Math.random() * 6.283, r = Math.sqrt(Math.random()) * UZUN.r; return [UZUN.x + Math.cos(a) * r, UZUN.z + Math.sin(a) * r]; }, 1.5, 0x4e8a3a);

// İç mekân (klasik haritada ic: true): gök ve dağlar gizlenir, çevre koyu ocak karanlığı.
const KOYU = new THREE.Color(0x120d08);
const ortam = { ic: false, sisRenk: new THREE.Color(0xe8c9a0) }; // dış sis rengini günün saati belirler (gun.js)
function icMekan(ic) {
  ortam.ic = ic; gok.visible = !ic; daglar.forEach((d) => { d.visible = !ic; });
  scene.background = ic ? KOYU : null;
  scene.fog.color.copy(ic ? KOYU : ortam.sisRenk); scene.fog.near = ic ? 24 : 60; scene.fog.far = ic ? 58 : 190; // içeride sis kameradan (≈15 birim) ötede başlar: otağın dibindeki bey kararmasın
}
// İlk önizlemenin obası (çayır, 7600 ot, yer) klasik haritalar gelince GPU'dan tamamen bırakılır.
function obaBirak() { obaNesneleri.forEach((o) => birak(o)); obaNesneleri.length = 0; }
export { gok, hemi, ortam, daglar, telefon, cozunurlukIndir, obaBirak, icMekan, renderer, scene, camera, dolly, gunes, yukseklik, zaman, ezik, UZUN, yerAyarla, obaNesneleri, otMalzeme };
