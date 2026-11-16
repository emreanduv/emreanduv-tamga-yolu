// WebXR (Quest): VR düğmesi, kumandalar ve rahat hareket.
// Sol çubuk yürür (bakış yönüne göre), sağ çubuk adım adım döner (30°), menüde iki çubuk da gezer.
// Kumandadan çıkan ışın VR levhasındaki düğmeyi seçer; tetik / A-X basar, kavrama / B-Y geri (dünyada başlat menüsü).
import * as THREE from 'three';
import { SES } from '../../src/ses.js';
import { VRButton } from 'three/examples/jsm/webxr/VRButton.js';
import { renderer, camera, dolly } from './sahne.js';
import { aBas, bBas } from './giris.js';

export const vrde = () => renderer.xr.isPresenting;

// ---------- kumanda ışınları ----------
// levhaIsin: vrpanel.js kaydeder (ışın → düğme sırası); levhaSec: o düğmeyi seçtirir
let levhaIsin = () => -1, levhaSec = () => false;
export function levhaBagla(isin, sec) { levhaIsin = isin; levhaSec = sec; }

const isinGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, -1)]);
const kumandalar = [0, 1].map((i) => {
  const k = renderer.xr.getController(i);
  const cizgi = new THREE.Line(isinGeo, new THREE.LineBasicMaterial({ color: 0xf6d37a, transparent: true, opacity: 0.8 }));
  cizgi.scale.z = 3; k.add(cizgi);
  const nokta = new THREE.Mesh(new THREE.SphereGeometry(0.012, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffe9a8, depthTest: false }));
  nokta.renderOrder = 1000; nokta.visible = false; dolly.add(nokta);
  k.userData = { cizgi, nokta, hedef: -1, el: '' };
  k.addEventListener('connected', (e) => { k.userData.el = e.data.handedness; k.userData.kaynak = e.data; });
  k.addEventListener('disconnected', () => { k.userData.el = ''; k.userData.kaynak = null; });
  // tetik: ışın bir düğmedeyse onu seçer, değilse A (konuşma, ilerleme, dövüş)
  k.addEventListener('selectstart', () => SES.uyandir());
  k.addEventListener('select', () => { if (!(k.userData.hedef >= 0 && levhaSec(k.userData.hedef))) aBas(); });
  k.addEventListener('squeeze', () => bBas());
  dolly.add(k);
  return k;
});

const isinci = new THREE.Raycaster(), mat = new THREE.Matrix4();
// Her karede: ışınları levhaya tut, düğmenin üstündeyse işaretle (levha yoksa ışın kısa ve soluk).
export function isinGuncelle() {
  for (const k of kumandalar) {
    const u = k.userData;
    if (!u.el) { u.cizgi.visible = false; u.nokta.visible = false; u.hedef = -1; continue; }
    u.cizgi.visible = true;
    mat.identity().extractRotation(k.matrixWorld);
    isinci.ray.origin.setFromMatrixPosition(k.matrixWorld);
    isinci.ray.direction.set(0, 0, -1).applyMatrix4(mat);
    const v = levhaIsin(isinci);
    u.hedef = v ? v.i : -1;
    if (v) {
      u.cizgi.scale.z = v.uzak; u.cizgi.material.opacity = 0.9;
      u.nokta.visible = true; u.nokta.position.copy(dolly.worldToLocal(v.nokta.clone()));
    } else { u.cizgi.scale.z = 0.6; u.cizgi.material.opacity = 0.35; u.nokta.visible = false; }
  }
}

// A-X (4) ve B-Y (5) düğmeleri: kenarında bir kez
const onceki = new Map();
function dugmeler(k) {
  const g = k.userData.kaynak?.gamepad; if (!g) return;
  const a = !!g.buttons[4]?.pressed, b = !!g.buttons[5]?.pressed, o = onceki.get(k) || {};
  if (a && !o.a) aBas();
  if (b && !o.b) bBas();
  onceki.set(k, { a, b });
}

// ---------- çubuklar ----------
const OLU = 0.18;
const eksen = (el) => {
  for (const k of kumandalar) if (k.userData.el === el) { const g = k.userData.kaynak?.gamepad; if (g && g.axes.length >= 4) return { x: g.axes[2], z: g.axes[3] }; }
  return { x: 0, z: 0 };
};

// Sol çubuk → yürüyüş yönü (bakışa göre). Klavye/oyun kolu da eklenir.
export function vrYon(x, z) {
  const s = eksen('left');
  if (Math.hypot(s.x, s.z) > OLU) { x += s.x; z += s.z; }
  const v = new THREE.Vector3(); camera.getWorldDirection(v); v.y = 0; v.normalize();
  const sag = new THREE.Vector3(-v.z, 0, v.x);
  const yon = sag.multiplyScalar(x).add(v.multiplyScalar(-z));
  return { x: yon.x, z: yon.z };
}

// Menüde gezinme: iki çubuğun toplamı (ham değer)
export function vrCubuk() {
  if (!vrde()) return { x: 0, z: 0 };
  const a = eksen('left'), b = eksen('right');
  return { x: a.x + b.x, z: a.z + b.z };
}

// Bakış yönü (dünyada konuşma/etkileşim bu yöne)
export function bakisAci() { const v = new THREE.Vector3(); camera.getWorldDirection(v); return Math.atan2(v.x, v.z); }

// Adım adım dönüş (sağ çubuk): 30°, çubuk ortaya dönmeden ikinci adım yok. Dönüş başın çevresinde olur.
export const vr = { donus: 0 };
let donusHazir = true;
export function vrGuncelle(donebilir) {
  for (const k of kumandalar) dugmeler(k);
  isinGuncelle();
  const x = eksen('right').x;
  if (Math.abs(x) < 0.3) donusHazir = true;
  else if (donusHazir && Math.abs(x) > 0.7 && donebilir) { donusHazir = false; vr.donus -= Math.sign(x) * Math.PI / 6; }
}

if (navigator.xr) navigator.xr.isSessionSupported('immersive-vr').then((ok) => { if (ok) document.body.appendChild(VRButton.createButton(renderer)); }).catch(() => {});
