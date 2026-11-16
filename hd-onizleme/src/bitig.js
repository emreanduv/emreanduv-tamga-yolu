// Bitig: yaratıkların 3D döndürülebilir görünümü (HD adım 3).
// Dokunmatik/fare ile sürükle-döndür, tekerle yakınlaş; ◀︎ ▶︎ (ok tuşları, oyun kolu) tür değiştirir;
// B / Esc / KAPAT kapatır. Kendi küçük çizicisi var, yalnız açıkken çizer.
import * as THREE from 'three';
import { $, oyun } from './durum.js';
import { YARATIK, TIP } from './klasik.js';
import { cevir, dil } from './dil.js';
import { kolVeCubuk } from './giris.js';
import { D } from '../../src/durum.js';
// Bitig klasikteki gibi Dede Korkut verince açılır (deneme kısayollarında hep açık)
const bitigVar = () => !!D().bayrak.bitig || /^#(bitig|harita|savas)/.test(location.hash);
import { yaratikModel, KIT_TURLERI } from './kit.js';
import { birak as gpuBirak } from './bellek.js';

const tuval = $('bitigTuval');
const ciz = new THREE.WebGLRenderer({ canvas: tuval, antialias: true, alpha: true });
ciz.setPixelRatio(Math.min(devicePixelRatio, 2));
ciz.toneMapping = THREE.ACESFilmicToneMapping;
ciz.shadowMap.enabled = true;
const sahne = new THREE.Scene();
const kam = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
sahne.add(new THREE.HemisphereLight(0xfff1d6, 0x4a3a28, 1.3));
const isik = new THREE.DirectionalLight(0xffe2b0, 2.2); isik.position.set(3, 5, 4); isik.castShadow = true;
isik.shadow.mapSize.set(1024, 1024); Object.assign(isik.shadow.camera, { left: -2, right: 2, top: 2, bottom: -2 });
sahne.add(isik);
const arka = new THREE.DirectionalLight(0x9ac0ff, 0.8); arka.position.set(-3, 2, -4); sahne.add(arka);
// altın halkalı kaide
const kaide = new THREE.Group();
const tas = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.35, 0.16, 32), new THREE.MeshStandardMaterial({ color: 0x3a2a1c, roughness: 0.9 }));
tas.position.y = -0.08; tas.receiveShadow = true;
const halka = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.035, 6, 48), new THREE.MeshStandardMaterial({ color: 0xe0a83a, metalness: 0.8, roughness: 0.3 }));
halka.rotation.x = Math.PI / 2;
kaide.add(tas, halka); sahne.add(kaide);
const doner = new THREE.Group(); sahne.add(doner);

let acik = false, sira = 0, model = null, aci = -0.6, hiz = 0, uzak = 4.2, onceDurum = 'dunya', surukle = null, sonDokunma = 0;
export const bitigAcik = () => acik;

function yukle() {
  const id = KIT_TURLERI[sira], Y = YARATIK[id];
  if (model) gpuBirak(model); // önceki tür GPU'dan bırakılır
  model = yaratikModel(id);
  // ölçüye göre kamerayı ayarla (model döner'e eklenmeden ölçülür; yoksa önceki türün ölçeği/açısı karışır)
  model.updateMatrixWorld(true);
  const kutu = new THREE.Box3().setFromObject(model), boy = kutu.getSize(new THREE.Vector3());
  doner.add(model);
  model.position.x = -(kutu.min.x + kutu.max.x) / 2; model.position.z = -(kutu.min.z + kutu.max.z) / 2;
  const olcek = 1.6 / Math.max(boy.x, boy.y * 1.2, boy.z); doner.scale.setScalar(Math.min(1.6, olcek));
  uzak = 4.2 + Math.max(0, boy.y * doner.scale.x - 1.1) * 1.4; doner.userData.yuk = boy.y * doner.scale.x;
  $('bitigAd').textContent = cevir(Y.ad);
  $('bitigNo').textContent = Y.no ? 'No. ' + String(Y.no).padStart(3, '0') : '';
  $('bitigTip').innerHTML = Y.t.map((t) => `<span style="background:${TIP[t].renk}">${cevir(TIP[t].ad)}</span>`).join('');
  $('bitigYazi').textContent = Y.b ? cevir(Y.b) : '';
  $('bitigSay').textContent = `${sira + 1} / ${KIT_TURLERI.length}`;
}
function boyutla() {
  const r = tuval.getBoundingClientRect(); if (!r.width) return;
  ciz.setSize(r.width, r.height, false); kam.aspect = r.width / r.height; kam.updateProjectionMatrix();
}
export function bitigAc(id) {
  if (acik || oyun.durum !== 'dunya') return;
  if (typeof id === 'string' && KIT_TURLERI.includes(id)) sira = KIT_TURLERI.indexOf(id);
  acik = true; onceDurum = oyun.durum; oyun.durum = 'bitig';
  $('bitig').style.display = 'flex'; $('bitigBaslik').textContent = dil === 'en' ? 'BITIG' : 'BİTİG';
  $('bitigKapat').textContent = dil === 'en' ? 'CLOSE' : 'KAPAT';
  $('bitigNot').textContent = dil === 'en' ? 'Drag to turn · ◀︎ ▶︎ next' : 'Sürükle, döndür · ◀︎ ▶︎ sonraki';
  boyutla(); yukle();
  try { localStorage.setItem('tamga.hd.ipucu.bitig', '1'); } catch (e) { /* */ }
}
export function bitigKapat() {
  if (!acik) return;
  acik = false; oyun.durum = onceDurum; $('bitig').style.display = 'none';
  if (model) { doner.remove(model); model = null; }
}
export function bitigKaydir(n) { if (!acik) return; sira = (sira + n + KIT_TURLERI.length) % KIT_TURLERI.length; aci = -0.6; yukle(); }

$('bitigAc').addEventListener('click', (e) => { e.stopPropagation(); bitigAc(); });
// deneme kısayolu: adresin sonuna #bitig=pars → oyun başlayınca Bitig o türde açılır
export function bitigKisayol() { if (location.hash.startsWith('#bitig')) setTimeout(() => bitigAc(location.hash.slice(7)), 300); }
$('bitigKapat').addEventListener('click', (e) => { e.stopPropagation(); bitigKapat(); });
$('bitigOnce').addEventListener('click', (e) => { e.stopPropagation(); bitigKaydir(-1); });
$('bitigSonra').addEventListener('click', (e) => { e.stopPropagation(); bitigKaydir(1); });
tuval.addEventListener('pointerdown', (e) => { surukle = { x: e.clientX, id: e.pointerId }; tuval.setPointerCapture(e.pointerId); hiz = 0; });
tuval.addEventListener('pointermove', (e) => {
  if (!surukle || surukle.id !== e.pointerId) return;
  const d = (e.clientX - surukle.x) * 0.012; aci += d; hiz = d * 30; surukle.x = e.clientX; sonDokunma = performance.now();
});
const birak = () => { surukle = null; sonDokunma = performance.now(); };
tuval.addEventListener('pointerup', birak); tuval.addEventListener('pointercancel', birak);
tuval.addEventListener('wheel', (e) => { uzak = Math.max(2.6, Math.min(6, uzak + e.deltaY * 0.003)); e.preventDefault(); }, { passive: false });
addEventListener('keydown', (e) => {
  if (!acik) { if (e.key === 'Tab' && oyun.durum === 'dunya' && bitigVar()) { bitigAc(); e.preventDefault(); } return; }
  const k = e.code;
  if (k === 'ArrowLeft' || k === 'KeyA') bitigKaydir(-1);
  else if (k === 'ArrowRight' || k === 'KeyD') bitigKaydir(1);
  else if (k === 'Tab') { bitigKapat(); e.preventDefault(); }
});
addEventListener('resize', () => { if (acik) boyutla(); });

// Her karede (ana döngüden): oyun kolu yönü ve Seç tuşu, döndürme, çizim.
let kolOnce = '', secOnce = false;
export function bitigGuncelle(dt, t) {
  // Bitig düğmesi yalnız dünyada görünür
  const goster = oyun.durum === 'dunya' && bitigVar() ? '' : 'none';
  if ($('bitigAc').style.display !== goster) $('bitigAc').style.display = goster;
  // oyun kolunda Seç (8) Bitig'i açar/kapatır
  const kollar = navigator.getGamepads ? navigator.getGamepads() : [];
  let sec = false; for (const k of kollar) if (k && k.buttons[8] && k.buttons[8].pressed) sec = true;
  if (sec && !secOnce) { if (acik) bitigKapat(); else bitigAc(); }
  secOnce = sec;
  if (!acik) return;
  const { x } = kolVeCubuk();
  const y = x > 0.6 ? 'R' : x < -0.6 ? 'L' : '';
  if (y && y !== kolOnce) bitigKaydir(y === 'R' ? 1 : -1);
  kolOnce = y;
  if (!surukle) { hiz *= Math.pow(0.05, dt); aci += hiz * dt; if (performance.now() - sonDokunma > 2500) aci += dt * 0.5; }
  doner.rotation.y = aci;
  const yuk = doner.userData.yuk || 1;
  kam.position.set(0, yuk * 0.55 + 0.9, uzak); kam.lookAt(0, yuk * 0.45, 0);
  if (model && model.userData.anim) model.userData.anim(t);
  ciz.render(sahne, kam);
}
