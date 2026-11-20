// Klasik akış (PLAN 5. adım): HD dünyası klasik Tamga Yolu'nun kendi dünya mantığıyla yürür.
// Klasik dunya.js'teki Dunya sınıfının yöntemleri (adım sonrası: kapı, çıkış, geçiş, tetik, eğitici görüşü, uzun ot;
// etkileşim: kişiler, tabelalar, eşyalar, yoldaşla konuşma; eğitici dövüşü, bayılma, ışınlanma) olduğu gibi
// çağrılır; klasik hikâye dosyaları (haritalar.js, acilis.js, bolum*.js) kopru/ üzerinden HD ekranına konuşur.
// Burada yalnız 3D karşılıklar var: harita kurulumu, kişi modelleri ve yürüyüşleri, oyuncunun serbest yürüyüşünden
// karo adımı çıkarma, ünlem, açılıştaki (Dede Korkut'un karşılaması) sahneleme. HD'ye kendine özgü içerik eklenmez.
import * as THREE from 'three';
import '../../src/acilis.js';
import '../../src/bolum2.js'; import '../../src/bolum3.js'; import '../../src/bolum4.js'; import '../../src/bolum5.js';
import '../../src/bolum6.js'; import '../../src/bolum7.js'; import '../../src/bolum8.js'; import '../../src/bolum9.js'; import '../../src/bolum10.js';
import { Dunya } from '../../src/dunya.js';
import { Giris } from '../../src/baslik.js';
import { D, kaydet, yukle as kayitYukle, kayitVar, ayakta } from '../../src/durum.js';
import { HARITA } from '../../src/haritalar.js';
import { G } from './kopru/motor.js';
import { dunyaBaslatinca } from './kopru/dunya.js';
import { BESIK } from 'virtual:klasik-haritalar';
import { haritaDegis, aktifHarita, kisiKur } from './harita3d.js';
import { temur, bozboru, oyuncuKur, yoldasKur, bacak } from './oyuncu.js';
import { yaratikModel } from './kit.js';
import { dortAyak } from './yuruyus.js';
import { oyun, $ } from './durum.js';
import { cevir } from './dil.js';
import { scene } from './sahne.js';
import { diyalogAcik } from './diyalog.js';
import { menuAcik } from './menu.js';
import { haritaEylemKur, kesikleriGizle, eylemGuncelle, oltaGoster } from './eylem3d.js';
import { eylemAl } from './kopru/menuler.js';

const YON = { yukari: [0, -1], asagi: [0, 1], sol: [-1, 0], sag: [1, 0] };
const ROT = { asagi: 0, yukari: Math.PI, sol: -Math.PI / 2, sag: Math.PI / 2 };
const P = Dunya.prototype;
const rot2yon = (r) => { const a = Math.atan2(Math.sin(r), Math.cos(r)); return Math.abs(a) < Math.PI / 4 ? 'asagi' : Math.abs(a) > (3 * Math.PI) / 4 ? 'yukari' : a > 0 ? 'sag' : 'sol'; };

// ---------- klasik dünya nesnesi (Dunya yöntemleri, 3D yüklemeyle) ----------
export const w = Object.create(P);
Object.assign(w, { opak: true, kilit: false, kisiler: [], p: { x: 0, y: 0, yon: 'asagi', hareket: null, adim: 0 }, f: { x: 0, y: 0, yon: 'asagi', hareket: null }, unlem: null });
let modeller = new Map(); // klasik kişi tanımı → 3D model (harita başına)
let besikler = [];         // Dede Korkut'un masasındaki üç yavru
w.yukle = function (ad, x, y, yon) {
  const kilit = this.kilit;
  P.yukle.call(this, ad, x, y, yon); this.kilit = kilit; // klasik: karolar, binalar, kişiler (görünürlük koşullu), müzik, kayıt yeri
  const H = haritaDegis(ad); if (!H) return;
  H.dis.karo = (tx, ty) => this.karo(tx, ty);        // bayrağa göre değişen karolar (ör. eriyen demir duvar)
  H.dis.kisiOrada = (tx, ty) => !!this.kisiOrada(tx, ty);
  // klasik adim(): yenilmiş bir eğitici dar yolu tıkıyorsa yana çekilir, yer yoksa oyuncuyla yer değiştirir
  H.dis.yolVer = (nx, ny, dx, dy) => {
    if (this.kilit || (!dx && !dy)) return;
    const k = this.kisiOrada(nx, ny), f = this.f, p = this.p;
    if (!k || k.hareket || !k.tanim.egitici || !D().yenilen[k.tanim.id] || !this.gecilir(nx, ny, true)) return;
    if (Math.abs(nx - p.x) + Math.abs(ny - p.y) !== 1) return; // yalnız hemen önündeki karo
    const yan = (dx ? [[0, -1], [0, 1]] : [[-1, 0], [1, 0]]).find(([ax, ay]) => this.gecilir(nx + ax, ny + ay) && !(nx + ax === f.x && ny + ay === f.y));
    const [mx, my] = yan || [-dx, -dy];
    k.hareket = { dx: mx, dy: my, t: 0, sure: 10 };
    k.yon = dx > 0 ? 'sol' : dx < 0 ? 'sag' : dy > 0 ? 'yukari' : 'asagi';
  };
  H.dis.salda = () => !!D().salda;
  H.dis.bayrak = () => D().bayrak;                        // bayrağa göre görünen şeyler (ör. İtil'deki gemi)
  haritaEylemKur(H, this.h.esyalar); kesikleriGizle(this); // yerdeki keseler, kesik fidanlar
  modeller = new Map();
  for (const k of this.h.kisiler || []) {
    if (k.x == null) continue;
    const m = kisiKur(k.kisi); m.visible = false; H.grup.add(m); modeller.set(k, m);
  }
  // beşikteki yavrular (klasik otagIc.ciz ile aynı kural: seçilmeden üçü, sonra yalnız kalan)
  besikler = [];
  if (this.h.ciz && ad === 'otagIc' && BESIK) for (const [id, bx] of Object.entries(BESIK)) {
    const m = yaratikModel(id); const [wx, wz] = H.dunya(bx, 3);
    m.position.set(wx, 0.78, wz); m.scale.multiplyScalar(0.55); m.rotation.y = -Math.PI / 2 + 0.3; H.grup.add(m); besikler.push({ id, m });
  }
  const [wx, wz] = H.dunya(x, y);
  temur.position.set(wx, H.yer(wx, wz), wz); temur.rotation.y = ROT[yon] ?? 0;
  bozboru.position.set(wx - Math.sin(temur.rotation.y) * 1.6, 0, wz - Math.cos(temur.rotation.y) * 1.6);
  this.p.x = x; this.p.y = y;
  const b = $('bolge'); clearTimeout(b._z);
  if (this.h.ad && !this.h.ic) { b.textContent = cevir(this.h.ad); b.style.opacity = 1; b._z = setTimeout(() => { b.style.opacity = 0; }, 2200); } else b.style.opacity = 0;
};
// Klasik kilit: olay sürerken oyuncu kendi yürüyemez.
w.kilitli = async function (fn) {
  if (this.kilit) return;
  this.kilit = true;
  try { await fn(); } catch (e) { console.error(e); }
  this.kilit = false;
};
export const serbest = () => !w.kilit && !w.p.hareket && !G.soluyor && !diyalogAcik() && !menuAcik() && !G.sahneler.some((s) => s instanceof Giris);

// ---------- her kare ----------
let birikim = 0;
const unlemSprite = (() => {
  const c = document.createElement('canvas'); c.width = 64; c.height = 64; const x = c.getContext('2d');
  x.fillStyle = '#f6d37a'; x.strokeStyle = '#1a120a'; x.lineWidth = 6; x.font = 'bold 56px Georgia'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.strokeText('!', 32, 34); x.fillText('!', 32, 34);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false })); s.scale.set(0.9, 0.9, 1); s.visible = false; scene.add(s); return s;
})();
function dunyaKonum(H, e) {
  let x = e.x, y = e.y, z = 0;
  if (e.hareket) { const o = Math.min(1, e.hareket.t / e.hareket.sure); x += e.hareket.dx * o; y += e.hareket.dy * o; if (e.hareket.zipla) z = Math.sin(o * Math.PI) * 0.8; }
  const [wx, wz] = H.dunya(x, y); return [wx, wz, z];
}
export function akisGuncelle(dt, t) {
  const H = aktifHarita(); if (!H || !w.h) return;
  // klasik kare mantığı (60/sn): kişilerin gezinmesi ve yürüyüşleri, oyuncunun olaylı yürüyüşü
  birikim = Math.min(birikim + dt, 0.25);
  while (birikim >= 1 / 60) { birikim -= 1 / 60; if (!oyun.savas) P.ortakGuncelle.call(w, false); }
  // oyuncu: olaylı yürüyüşte karodan karoya, serbestken karo değişince klasik adım sonrası
  const p = w.p;
  if (p.hareket) {
    const [wx, wz, z] = dunyaKonum(H, p); temur.position.set(wx, H.yer(wx, wz) + z, wz); temur.rotation.y = ROT[p.yon];
    bacak(t * 10);
  } else if (oyun.durum === 'dunya' && !w.kilit) {
    const [x, y] = H.karoOf(temur.position.x, temur.position.z);
    if (x !== p.x || y !== p.y) {
      const d0 = D();
      if (d0.salda && w.karo(x, y) !== '~') d0.salda = false; // klasik: karaya çıkınca sal bırakılır
      p.yon = Math.abs(x - p.x) >= Math.abs(y - p.y) ? (x > p.x ? 'sag' : 'sol') : (y > p.y ? 'asagi' : 'yukari');
      p.x = x; p.y = y; const d = D(); d.x = x; d.y = y; d.yon = p.yon;
      w.kilitli(() => w.adimBitti());
    }
  }
  // yoldaş (klasik f) oyuncunun peşinde; konuşmak için karosu
  const [fx, fy] = H.karoOf(bozboru.position.x, bozboru.position.z); w.f.x = fx; w.f.y = fy;
  yoldasKur(D().takim[0]?.id || null);
  if (D().salda && bozboru.visible) bozboru.visible = false;                      // klasik: salda yoldaş görünmez
  else if (!D().salda && !bozboru.visible && D().takim.length && !oyun.savas) bozboru.visible = true;
  if (w.h.ic && D().binekte) D().binekte = false;                                 // klasik: içeride ata binilmez
  // kişiler
  const gorunen = new Set();
  for (const k of w.kisiler) {
    let m = modeller.get(k.tanim);
    if (!m && k.tanim && k.tanim.kisi) { // olay sırasında klasik koda eklenen kişi (ör. kurultayın başında yürüyen Dede Korkut, bolum9.js korkutK)
      m = kisiKur(k.tanim.kisi); H.grup.add(m); modeller.set(k.tanim, m);
    }
    if (!m) continue;
    gorunen.add(m); m.visible = !oyun.savas; // dövüşte eğitici kendi yerinde (savas.js) durur
    const [wx, wz, z] = dunyaKonum(H, k);
    m.position.set(wx, H.yer(wx, wz) + z, wz);
    const hedefR = ROT[k.yon] ?? 0; m.rotation.y += Math.atan2(Math.sin(hedefR - m.rotation.y), Math.cos(hedefR - m.rotation.y)) * Math.min(1, dt * 12);
    const u = m.userData, s = k.hareket ? Math.sin(t * 11) * 0.6 : 0;
    if (u.yaratik) { // yaratık kişi: klasik adım sırasıyla (yuruyus.js)
      const y = u.yaratik, yu = y.userData; yu.faz = ((yu.faz || 0) + (k.hareket ? dt * 1.6 : 0)) % 1;
      yu.gen = THREE.MathUtils.lerp(yu.gen || 0, k.hareket ? 1 : 0, Math.min(1, dt * 8));
      m.position.y += dortAyak(y, yu.faz, 'yuruyus', yu.gen);
    }
    if (u.bacakS) { u.bacakS.rotation.x = s; u.bacakD.rotation.x = -s; if (!u.yasli) { u.kolS.rotation.x = -s * 0.8; u.kolD.rotation.x = s * 0.8; } }
    u.anim && u.anim(t + wx * 0.37);
  }
  for (const m of modeller.values()) if (!gorunen.has(m)) m.visible = false;
  // beşik
  const bb = D().bayrak;
  for (const { id, m } of besikler) { m.visible = !bb.yoldas || id === bb.besikKalan; m.userData.anim && m.userData.anim(t + id.length); }
  // ünlem
  if (w.unlem && w.unlem.k) { const m = modeller.get(w.unlem.k.tanim); if (m) { unlemSprite.position.copy(m.position).y += 2.6; unlemSprite.visible = true; } }
  else unlemSprite.visible = false;
  // klasik hud (Korkut'un Yolu: bolum10.js hud → "BASAMAK s / 1923")
  basamakHud();
  // binek, sal, olta, yerdeki keseler, devrilen fidanlar (eylem3d.js)
  const yer2 = Math.hypot(temur.position.x - oncekiX, temur.position.z - oncekiZ) > dt * 0.5; oncekiX = temur.position.x; oncekiZ = temur.position.z;
  eylemGuncelle(dt, t, w, yer2 || !!p.hareket);
}
let oncekiX = 0, oncekiZ = 0;
// Korkut'un Yolu sayacı: klasik bolum10.js hud ile aynı hesap (kattaki basamak = satır − 4; son = son katın sonu)
let hudYazi = '';
function basamakHud() {
  const h = w.h, el = $('basamakSay'); if (!el) return;
  let m = '';
  if (h && h.basamak != null && h.hud && !oyun.savas) {
    const n = h.karo.length - 4, son = Object.values(HARITA).reduce((a, x) => (x.basamak != null ? Math.max(a, x.basamak * 100 + x.karo.length - 4) : a), 0);
    const s = Math.max(0, Math.min(n, h.karo.length - 2 - w.p.y)) + h.basamak * 100;
    m = cevir('BASAMAK {0} / {1}').replace('{0}', s).replace('{1}', son);
  }
  if (m !== hudYazi) { hudYazi = m; el.textContent = m; el.style.display = m ? 'block' : 'none'; }
}

// ---------- HEYBE'den dünyada kullanılan klasik eylemler (BİNEK AT, ESKİ OLTA, KARTAL TÜYÜ) ----------
// Klasik: menü kapanır, sonra eylem klasik Dunya yöntemiyle (binekDegis, balikTut, ucus) işler.
export async function heybeEylemi() {
  const e = eylemAl(); if (!e) return;
  if (e === 'binek') { await w.binekDegis(); return; }
  if (e === 'ucus') { await w.ucus(); return; }
  if (e === 'olta') {
    // suya dönük durulmalı (klasik kural); yanında su varsa oyuncu ona döner
    const su = (y) => w.karo(w.p.x + YON[y][0], w.p.y + YON[y][1]) === '~';
    const on = rot2yon(temur.rotation.y), yon = su(on) ? on : ['yukari', 'asagi', 'sol', 'sag'].find(su) || on;
    w.p.yon = yon; temur.rotation.y = ROT[yon];
    if (su(yon) && w.h.balik) oltaGoster(true);
    try { await w.balikTut(); } finally { oltaGoster(false); }
  }
}

// ---------- A: klasik etkileşim (önündeki karoya; yakında biri varsa ona dönülür) ----------
function hedefVar(yon) {
  const p = w.p, [dx, dy] = YON[yon];
  let x = p.x + dx, y = p.y + dy;
  const anah = (a, b) => `${a},${b}`;
  if (w.h.etkilesim && w.h.etkilesim[anah(x, y)]) return true;
  const t = w.karo(x, y);
  if (t === 'c' || t === 'm') { x += dx; y += dy; }
  if (w.kisiOrada(x, y)) return true;
  if (w.h.etkilesim && w.h.etkilesim[anah(x, y)]) return true;
  if ((t === 'T' || t === 'Y') && w.h.tabela && w.h.tabela[anah(x, y)]) return true;
  return !!w.esyaOrada(x, y);
}
export function akisA() {
  if (!w.h || w.kilit || w.p.hareket || oyun.durum !== 'dunya') return false;
  const on = rot2yon(temur.rotation.y);
  const yon = hedefVar(on) ? on : ['yukari', 'asagi', 'sol', 'sag'].find(hedefVar) || on;
  w.p.yon = yon; temur.rotation.y = ROT[yon];
  w.kilitli(() => P.etkilesim.call(w));
  return true;
}

// Uzun ot, klasik kuralla: adım sonrası (dunya.js adimBitti) zaten bakıyor; burada ek bir şey yok.
export function akisKarsilasma() { if (w.h?.yabani && ayakta().length) w.kilitli(() => w.karsilasma()); }

// ---------- başlangıç: yeni oyun (Dede Korkut'un karşılaması) ya da devam ----------
let giris = null;
export const girisSahne = () => giris;
dunyaBaslatinca(() => {
  giris = null;
  const d = D(); oyuncuKur(d.kisi);
  w.yukle(d.harita, d.x, d.y, d.yon);
  oyun.durum = 'dunya';
});
export function yeniOyunBaslat() {
  giris = new Giris(); giris.hdCizme = true;
  // açılış Dede Korkut'un otağında sahnelenir (klasikte düz zemin üstünde çizim)
  w.yukle('otagIc', 5, 6, 'yukari'); w.kisiler = w.kisiler.filter((k) => k.tanim.id === 'korkut' || k.tanim.id === 'tarhan');
  oyun.durum = 'acilis';
  G.degistir(giris);
}
export function devamEt() { kayitYukle(); const d = D(); oyuncuKur(d.kisi); w.yukle(d.harita, d.x, d.y, d.yon); oyun.durum = 'dunya'; }
export { kayitVar };

// Açılışta kamera neye baksın (Giris.goster: korkut → yoldas → secim → tarhan → oyuncu)
export function acilisOdak() {
  if (!giris || !aktifHarita()) return null;
  const H = aktifHarita(), g = giris.goster;
  if (g === 'secim' || g === 'oyuncu') oyuncuKur(g === 'secim' ? (giris.secim ? 'aybike' : 'temur') : D().kisi);
  temur.visible = g === 'secim' || g === 'oyuncu';
  const [kx, kz] = H.dunya(5, 2), [mx, mz] = H.dunya(5, 3), [tx, tz] = H.dunya(4, 5);
  if (g === 'yoldas') return new THREE.Vector3(mx, 0.9, mz);
  if (g === 'tarhan') return new THREE.Vector3(tx, 1.2, tz);
  if (g === 'secim' || g === 'oyuncu') return temur.position.clone().setY(1.2);
  return new THREE.Vector3(kx, 1.4, kz);
}

// Deneme kısayolları için: takımı olmayan yeni kayda bir yoldaş (klasik Bozbörü, 11. seviye)
export function denemeHazirla(yeniYoldas) {
  const d = D(); d.bayrak.yoldas = true; d.yoldasTur = 'bozboru';
  if (!d.takim.length) d.takim.push(yeniYoldas('bozboru', 11));
  d.heybe.kement = Math.max(d.heybe.kement || 0, 5); d.heybe.ot = Math.max(d.heybe.ot || 0, 3);
}
export { HARITA, kaydet };
