// WebXR (Quest): VR düğmesi ve kumanda çubuğu.
import * as THREE from 'three';
import { VRButton } from 'three/examples/jsm/webxr/VRButton.js';
import { renderer, camera } from './sahne.js';
import { aBas, bBas } from './giris.js';

// Tetik = A, kavrama = B (konuşma, dövüş menüsü)
renderer.xr.addEventListener('sessionstart', () => {
  const ss = renderer.xr.getSession();
  ss.addEventListener('select', () => aBas());
  ss.addEventListener('squeeze', () => bBas());
});

if (navigator.xr) navigator.xr.isSessionSupported('immersive-vr').then((ok) => { if (ok) document.body.appendChild(VRButton.createButton(renderer)); }).catch(() => {});

export const vrde = () => renderer.xr.isPresenting;
// VR'da kumanda çubuğunu ekle ve yönü bakışa göre çevir.
export function vrYon(x, z) {
  const ss = renderer.xr.getSession();
  for (const k of ss.inputSources) if (k.gamepad && k.gamepad.axes.length >= 4) { x += k.gamepad.axes[2]; z += k.gamepad.axes[3]; }
  const v = new THREE.Vector3(); camera.getWorldDirection(v); v.y = 0; v.normalize();
  const sag = new THREE.Vector3(-v.z, 0, v.x);
  const yon = sag.multiplyScalar(x).add(v.multiplyScalar(-z));
  return { x: yon.x, z: yon.z };
}

// VR kumanda çubuğu (menüde gezinme için ham değer)
export function vrCubuk() {
  let x = 0, z = 0; const ss = renderer.xr.getSession(); if (!ss) return { x, z };
  for (const k of ss.inputSources) if (k.gamepad && k.gamepad.axes.length >= 4) { x += k.gamepad.axes[2]; z += k.gamepad.axes[3]; }
  return { x, z };
}
