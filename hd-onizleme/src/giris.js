// Giriş: klavye, dokunmatik çubuk + A düğmesi, oyun kolu (Gamepad API), VR kumandası.
import { $ } from './durum.js';

export const tus = {};
export const cubuk = { x: 0, y: 0, id: null };
let aDinleyici = () => {};
export const aBasinca = (f) => { aDinleyici = f; };
let bDinleyici = () => {};
export const bBasinca = (f) => { bDinleyici = f; };
let sDinleyici = () => {};
export const startBasinca = (f) => { sDinleyici = f; };
export const aBas = () => aDinleyici();
export const bBas = () => bDinleyici();

// Tuşlar yerinden okunur (e.code): Caps Lock'ta, Türkçe F/Q ve AZERTY klavyede W-A-S-D aynı yerde çalışır (CLAUDE.md).
export const KOD = { KeyW: 'w', KeyA: 'a', KeyS: 's', KeyD: 'd', ArrowUp: 'arrowup', ArrowDown: 'arrowdown', ArrowLeft: 'arrowleft', ArrowRight: 'arrowright' };
addEventListener('keydown', (e) => {
  const k = KOD[e.code]; if (k) tus[k] = true;
  if (e.repeat) return;
  if (e.code === 'Space' || e.code === 'Enter' || e.code === 'NumpadEnter') { aDinleyici(); e.preventDefault(); }
  if (e.code === 'Escape' || e.code === 'Backspace' || e.code === 'KeyX' || e.code === 'KeyP') bDinleyici();
});
addEventListener('keyup', (e) => { const k = KOD[e.code]; if (k) tus[k] = false; });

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
$('a').addEventListener('pointerdown', (e) => { e.preventDefault(); aDinleyici(); });

// Oyun kolu: sol çubuk / yön tuşları yürür, A (0) basar.
let kolA = false, kolB = false, kolS = false;
export function kolOku() {
  let x = 0, z = 0;
  const kollar = navigator.getGamepads ? navigator.getGamepads() : [];
  for (const k of kollar) {
    if (!k) continue;
    if (Math.abs(k.axes[0]) > 0.15) x += k.axes[0];
    if (Math.abs(k.axes[1]) > 0.15) z += k.axes[1];
    const b = (i) => k.buttons[i] && k.buttons[i].pressed;
    if (b(12)) z -= 1; if (b(13)) z += 1; if (b(14)) x -= 1; if (b(15)) x += 1;
    const a = b(0);
    if (a && !kolA) aDinleyici();
    kolA = a;
    const bb = b(1);
    if (bb && !kolB) bDinleyici();
    kolB = bb;
    const ss = b(9) || b(3); // Start (klasikteki gibi Y/△ da)
    if (ss && !kolS) sDinleyici();
    kolS = ss;
  }
  return { x, z };
}

// Klavye + dokunmatik + kol toplamı (ekran yönünde).
export function yonOku() {
  let x = 0, z = 0;
  if (tus.w || tus.arrowup) z -= 1; if (tus.s || tus.arrowdown) z += 1;
  if (tus.a || tus.arrowleft) x -= 1; if (tus.d || tus.arrowright) x += 1;
  const k = kolOku();
  return { x: x + cubuk.x + k.x, z: z + cubuk.y + k.z };
}

// Menü gezinmesi için klavye dışı yön (dokunmatik çubuk + oyun kolu); klavye oklarını menü kendisi dinler.
export function kolVeCubuk() { const k = kolOku(); return { x: k.x + cubuk.x, z: k.z + cubuk.y }; }
