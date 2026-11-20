// VR rahatlığı (cila d): gözlükte mide bulantısını azaltan iki perde. Yalnız VR'da görünür.
// 1) Kararma: adım adım dönüşte, harita geçişinde, dövüşe giriş/çıkışta ya da bakış bir karede birden
//    yer değiştirince göz o kare kararır ve ~0,2 sn'de açılır (sıçrama görülmez, "göz kırpma").
// 2) Yürürken kenar gölgesi: sol çubukla yürünürken görüşün kenarı yumuşakça kararır (tünel görüşü),
//    hızla orantılı; durunca kaybolur. Ortadaki alan hep açık kalır.
// İkisi de kameranın çocuğu: three.js VR'da kamerayı başın pozuna göre her karede günceller, perdeler başla tam birlikte döner.
import * as THREE from 'three';
import { camera, dolly } from './sahne.js';
import { vrde } from './xr.js';

const perde = (mat) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat); m.frustumCulled = false; m.visible = false; camera.add(m); return m; };
// Ekranı kaplayan düz perde: köşe gölgelendiricisi doğrudan kırpma alanına yazar (göz/FOV ne olursa olsun tam kaplar).
const ortak = { transparent: true, depthTest: false, depthWrite: false, fog: false, toneMapped: false,
  vertexShader: 'varying vec2 vU; void main(){ vU = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }' };

const kararma = perde(new THREE.ShaderMaterial({ ...ortak, uniforms: { a: { value: 0 } },
  fragmentShader: 'uniform float a; void main(){ gl_FragColor = vec4(0.0, 0.0, 0.0, a); }' }));
kararma.renderOrder = 3000;

// Kenar gölgesi: merkezden uzaklıkla koyulaşan sıcak kahve-siyah halka (oyunun çerçeve rengine yakın, saf siyah değil)
const golge = perde(new THREE.ShaderMaterial({ ...ortak, uniforms: { g: { value: 0 } },
  fragmentShader: 'uniform float g; varying vec2 vU; void main(){ float r = length(vU * vec2(1.0, 1.15)); float k = smoothstep(mix(1.25, 0.7, g), mix(1.6, 1.08, g), r); gl_FragColor = vec4(0.04, 0.03, 0.02, k * 0.85 * step(0.001, g)); }' }));
golge.renderOrder = 2990;

let karanlik = 0, guc = 0, sonDonus = null, sonKonum = null;
const ACILMA = 0.2;
/** Gözü bir an karart (harita geçişi gibi dışarıdan da çağrılabilir). */
export function karart() { karanlik = 1; }

// main.js her karede kamera güncellendikten sonra çağırır: dt sn
export function vrRahat(dt, savasta) {
  const vr = vrde();
  if (!vr) { kararma.visible = golge.visible = false; sonDonus = sonKonum = null; karanlik = guc = 0; return; }
  // dolly (oyuncunun yeri) bir karede dönerse ya da 1 birimden fazla sıçrarsa kararır
  const p = dolly.position;
  if (sonKonum) {
    const yol = Math.hypot(p.x - sonKonum.x, p.z - sonKonum.z), dy = Math.abs(p.y - sonKonum.y);
    const dondu = dolly.rotation.y !== sonDonus;
    if (dondu || yol > 1.0 || dy > 1.0) karanlik = 1;
    // yürüyüş hızı (sıçrama ya da dönüş kaydırması değilse): yürüme hızına göre 0–1, yumuşatılmış; dövüşte yok
    const hedef = savasta || dondu || yol > 1.0 || dt <= 0 ? 0 : Math.min(1, (yol / dt) / 3.2);
    guc += (hedef - guc) * Math.min(1, dt * (hedef > guc ? 6 : 3));
  }
  sonKonum = (sonKonum || new THREE.Vector3()).copy(p); sonDonus = dolly.rotation.y;
  kararma.material.uniforms.a.value = karanlik; kararma.visible = karanlik > 0.003;
  golge.material.uniforms.g.value = guc < 0.02 ? 0 : guc; golge.visible = guc >= 0.02;
  karanlik = Math.max(0, karanlik - dt / ACILMA);
}
// deneme için (araclar/vr-dene.mjs)
export const vrRahatDurum = () => ({ kararma: +kararma.material.uniforms.a.value.toFixed(2), golge: +golge.material.uniforms.g.value.toFixed(2) });
