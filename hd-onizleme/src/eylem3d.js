// Klasik dünya eylemlerinin 3D karşılıkları (PLAN 5b-2): kurallar ve cümleler klasik dunya.js'te
// (binekDegis, fidanKes, sal, balikTut, ucus, eşya bulma); burada yalnız görüntü:
// - BİNEK AT: oyuncu klasik binek atının (Aktay renkleri) sırtında, daha hızlı yürür.
// - SAL: suda oyuncunun altında kütük sal; yoldaş klasikteki gibi görünmez.
// - ESKİ OLTA: oyuncunun elinde olta, suda şamandıra.
// - KES: kesilen fidan devrilip kaybolur.
// - Yerdeki eşyalar: klasik `esyalar` (alınmamışsa) yerde parıldayan kese.
import * as THREE from 'three';
import { D } from '../../src/durum.js';
import { yaratikModel } from './kit.js';
import { temur } from './oyuncu.js';
import { oyun } from './durum.js';
import { kalici } from './bellek.js';
import { dortAyak } from './yuruyus.js';

const mat = (r, o = {}) => new THREE.MeshStandardMaterial({ color: r, roughness: 0.85, ...o });

// ---------- binek at ----------
let at = null, atYuk = 1.2;
function atKur() {
  at = new THREE.Group();
  const m = yaratikModel('aktay'); m.scale.multiplyScalar(1.7); m.rotation.y = -Math.PI / 2; at.add(m);
  at.userData = m.userData;
  const kutu = new THREE.Box3().setFromObject(m); atYuk = kutu.max.y * 0.82;
  // eyer ve üzengi kayışı (klasik binek çiziminde kırmızı eyer örtüsü)
  const eyer = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.08, 0.7), mat('#a8322a')); eyer.position.set(0, atYuk + 0.02, -0.05); at.add(eyer);
  const serit = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.04, 0.12), mat('#e0a83a')); serit.position.set(0, atYuk + 0.07, -0.05); at.add(serit);
  at.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  at.visible = false; temur.add(at);
}

// ---------- sal ----------
let sal = null;
function salKur() {
  sal = new THREE.Group();
  const kutuk = new THREE.CylinderGeometry(0.17, 0.17, 1.9, 7).rotateZ(Math.PI / 2);
  for (let i = 0; i < 5; i++) { const k = new THREE.Mesh(kutuk, mat(i % 2 ? '#8a5a2e' : '#a0703a')); k.position.set(0, 0, (i - 2) * 0.33); sal.add(k); }
  for (const x of [-0.7, 0.7]) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 1.7), mat('#5a3a1c')); b.position.set(x, 0.17, 0); sal.add(b); }
  sal.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  sal.position.y = -0.05; sal.visible = false; temur.add(sal);
}

// ---------- olta ----------
let olta = null, samandira = null, oltaAcik = false;
function oltaKur() {
  olta = new THREE.Group();
  const sap = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.055, 2.4, 6).translate(0, 1.2, 0), mat('#8a5a2e'));
  sap.rotation.x = 0.9; olta.add(sap);
  olta.position.set(0.35, 0.95, 0.15);
  const ip = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), new THREE.LineBasicMaterial({ color: 0xe9e6dc }));
  ip.frustumCulled = false; olta.userData.ip = ip; temur.add(ip);
  samandira = new THREE.Group();
  const ust = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), mat('#e04a3a')); ust.position.y = 0.05; samandira.add(ust);
  const alt = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), mat('#f1e8d6')); alt.position.y = -0.04; samandira.add(alt);
  olta.visible = false; ip.visible = false; samandira.visible = false;
  temur.add(olta); temur.add(samandira);
}
export function oltaGoster(v) { oltaAcik = v; }

// ---------- yerdeki eşyalar ve fidanlar (harita başına) ----------
let keseler = [], H = null;
const keseGeo = kalici(new THREE.SphereGeometry(0.28, 9, 7).scale(1, 0.85, 1));
const keseMat = kalici(mat('#a0703a')), bagMat = kalici(mat('#e0a83a', { roughness: 0.4, metalness: 0.3 }));
const parilti = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 30); g.addColorStop(0, 'rgba(255,240,180,1)'); g.addColorStop(0.3, 'rgba(246,211,122,0.6)'); g.addColorStop(1, 'rgba(246,211,122,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64); return kalici(new THREE.CanvasTexture(c));
})();
export function haritaEylemKur(harita, esyalar) {
  H = harita; keseler = [];
  for (const e of esyalar || []) {
    const [wx, wz] = harita.dunya(e.x, e.y);
    const k = new THREE.Group(); k.position.set(wx, harita.yer(wx, wz), wz);
    const govde = new THREE.Mesh(keseGeo, keseMat); govde.position.y = 0.26; govde.castShadow = true; k.add(govde);
    const boyun = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.13, 0.16, 7), keseMat); boyun.position.y = 0.55; k.add(boyun);
    const bag = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.03, 5, 10).rotateX(Math.PI / 2), bagMat); bag.position.y = 0.5; k.add(bag);
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: parilti, depthWrite: false, transparent: true, blending: THREE.AdditiveBlending }));
    s.scale.setScalar(0.9); s.position.y = 0.9; k.add(s); k.userData.s = s;
    harita.grup.add(k); keseler.push({ e, k });
  }
}

// ---------- her kare ----------
const devrilen = new Map(); // fidan → başlangıç zamanı
const v1 = new THREE.Vector3(), v2 = new THREE.Vector3();
export function eylemGuncelle(dt, t, w, hareket) {
  const d = D();
  if (!at) { atKur(); salKur(); oltaKur(); }
  // oyuncu modeli değişince (TEMÜR/AYBİKE) kap temizlenir: binek, sal, olta yeniden takılır
  if (at.parent !== temur) for (const o of [at, sal, olta, samandira, olta.userData.ip]) temur.add(o);
  const insanM = temur.children.find((c) => c !== at && c !== sal && c !== olta && c !== samandira && !c.isLine);
  // binek: insan atın sırtına oturur; bacaklar öne açık; at yürürken bacakları oynar
  const binek = !!d.binekte && !oyun.savas;
  at.visible = binek;
  if (insanM) insanM.position.y = binek ? atYuk - 0.55 : 0;
  const u = temur.userData;
  if (binek && u.bacakS) { u.bacakS.rotation.x = -1.25; u.bacakD.rotation.x = -1.25; u.bacakS.rotation.z = 0.25; u.bacakD.rotation.z = -0.25; }
  else if (u.bacakS) { u.bacakS.rotation.z = 0; u.bacakD.rotation.z = 0; }
  if (binek) {
    const au = at.userData;
    // dörtnal: saniyede ~2,2 döngü (gerçek atta 2-2,5); durunca bacaklar yavaşça toplanır
    au.gen = Math.max(0, Math.min(1, (au.gen || 0) + (hareket ? 6 : -4) * dt));
    if (hareket) au.faz = ((au.faz || 0) + dt * 2.2) % 1;
    if (au.kuyruk) au.kuyruk.rotation.x = Math.sin(t * 5) * 0.2;
    au.anim && au.anim(t);
    at.position.y = dortAyak(at.children[0], au.faz || 0, 'dortnal', au.gen); // iç model: burnu yerel +x
  }
  // sal: suda oyuncunun altında hafifçe sallanır
  sal.visible = !!d.salda && !oyun.savas;
  if (sal.visible) { sal.rotation.z = Math.sin(t * 1.7) * 0.04; sal.rotation.x = Math.cos(t * 1.3) * 0.04; }
  // olta: elde, ip şamandıraya; şamandıra önündeki suda iner kalkar
  const ov = oltaAcik && !oyun.savas;
  olta.visible = ov; olta.userData.ip.visible = ov; samandira.visible = ov;
  if (ov) {
    samandira.position.set(0, -0.1 + Math.sin(t * 3) * 0.04 - temur.position.y, 2.4);
    olta.updateMatrix(); v1.set(0, 2.4, 0).applyAxisAngle(new THREE.Vector3(1, 0, 0), 0.9).add(olta.position);
    v2.copy(samandira.position).y += 0.1;
    olta.userData.ip.geometry.setFromPoints([v1, v2]);
  }
  // yerdeki eşyalar: alınınca kaybolur
  for (const { e, k } of keseler) {
    const alindi = !!d.alinan[e.id];
    k.visible = !alindi;
    if (!alindi) { k.rotation.y = t * 0.8; k.userData.s.material.opacity = 0.55 + Math.sin(t * 3 + e.x) * 0.35; }
  }
  // fidanlar: KES ile kesilince devrilir, sonra kaybolur
  if (H && w.ad === H.ad) for (const [anah, f] of H.fidanlar) {
    const kesik = d.kesilen && d.kesilen[`${w.ad},${anah}`];
    if (!kesik) { f.visible = true; f.rotation.set(0, 0, 0); devrilen.delete(f); continue; }
    if (!f.visible) continue;
    if (!devrilen.has(f)) devrilen.set(f, t);
    const o = (t - devrilen.get(f)) / 0.7;
    if (o >= 1.4) { f.visible = false; continue; }
    f.rotation.x = Math.min(1, o) ** 2 * 1.5;
    f.scale.setScalar(o > 1 ? Math.max(0.01, 1 - (o - 1) * 2.5) : 1);
  }
}
// Bir haritaya ilk girerken zaten kesik olan fidanlar hiç görünmesin (devrilme yalnız kesildiği an).
export function kesikleriGizle(w) {
  const d = D();
  if (H) for (const [anah, f] of H.fidanlar) if (d.kesilen && d.kesilen[`${w.ad},${anah}`]) f.visible = false;
}
