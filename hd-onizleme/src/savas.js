// Savaş sahnesi: uzun otta yabani karşılaşması. Kurallar dovus.js'te (klasik oyunla aynı),
// burada 3D sahneleme, can kutuları, menüler (SAVAŞ / HEYBE / DEĞİŞ / KAÇ) ve animasyonlar var.
import * as THREE from 'three';
import { scene, yukseklik, ezik } from './sahne.js';
import { yaratikModel } from './kit.js';
import { M, durumKisa } from './dil.js';
import { oyun, $, bekle } from './durum.js';
import { temur, bozboru, korkut } from './oyuncu.js';
import { HAMLE, YARATIK, TIP, ESYA, yeniYoldas, xpSeviye } from './klasik.js';
import { Dovus } from './dovus.js';
import { takim, heybe, takimIyilestir } from './takim.js';
import { menuAc } from './menu.js';
import { aktifHarita } from './harita3d.js';

// Uzun otun yabanileri: klasik Bozkır Yolu listesi (tür, en az sv, en çok sv, ağırlık) + Kazcık.
// Modelleri yaratık kitinden (kit.js).
const YABANILER = [['dogancik', 2, 4, 40], ['kangalcik', 2, 4, 20], ['suiyesi', 3, 5, 15], ['balarisi', 2, 4, 15], ['esek', 3, 4, 10], ['kuzucuk', 2, 4, 12], ['tekir', 2, 4, 8], ['gelinbocegi', 2, 4, 10], ['kirpi', 2, 4, 8], ['guvercin', 2, 4, 10], ['kazcik', 3, 5, 20]];
function yabaniSec() {
  const L = aktifHarita()?.h.yabani?.filter((y) => YARATIK[y[0]]) || YABANILER; // klasik haritadaysa onun listesi
  let r = Math.random() * L.reduce((t, y) => t + y[3], 0);
  for (const y of L) { r -= y[3]; if (r < 0) return y; }
  return L[0];
}

// ---------- mesaj: A ile ya da kendiliğinden ilerler ----------
let mesajBitir = null;
export function savasA() { if (mesajBitir) { mesajBitir(); return true; } return false; }
function yaz(html, ms = 1500) {
  return new Promise((r) => {
    const d = $('diyalog'); d.innerHTML = html; d.style.display = 'block';
    let bitti = false; const son = () => { if (bitti) return; bitti = true; mesajBitir = null; clearTimeout(z); r(); };
    const z = setTimeout(son, ms); setTimeout(() => { if (!bitti) mesajBitir = son; }, 180);
  });
}

// ---------- ilk dövüş ipucu (rehber standardı) ----------
let ipucuGoruldu = false;
try { ipucuGoruldu = localStorage.getItem('tamga.hd.ipucu.dovus') === '1'; } catch (e) { /* */ }

// ---------- can kutuları ----------
function kutuYaz(k, m, biz) {
  const oran = Math.max(0, m.can / m.maxCan), renk = oran > 0.5 ? '#7cc05a' : oran > 0.2 ? '#e0b83a' : '#d0503a';
  const tipler = YARATIK[m.id].t.map((t) => `<span class="tip" style="background:${TIP[t].renk}">${M().tip(t)}</span>`).join('');
  const durum = m.durum ? `<span class="durum">${durumKisa(m.durum)}</span>` : '';
  $('ad' + k).innerHTML = `<b>${M().ad(m)}</b> <small>${M().sv} ${m.lv}</small> ${durum}<div class="tipler">${tipler}</div>`;
  const bar = $('bar' + k); bar.style.width = oran * 100 + '%'; bar.style.background = renk;
  if (biz) {
    $('canYazi').textContent = `${m.can} / ${m.maxCan}`;
    const a = xpSeviye(m.lv), b = xpSeviye(m.lv + 1);
    $('xp').style.width = Math.max(0, Math.min(1, (m.xp - a) / (b - a))) * 100 + '%';
  }
}

// ---------- 3D yardımcılar ----------
const modelKur = (id) => yaratikModel(id);
function yereKoy(o, x, z) { o.position.set(x, yukseklik(x, z), z); }
function patlama(pos, renk) {
  const g = new THREE.Group(); const m = new THREE.MeshBasicMaterial({ color: renk, transparent: true });
  for (let i = 0; i < 14; i++) {
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.08, 6, 4), m);
    p.userData.v = new THREE.Vector3(Math.random() - 0.5, Math.random() * 0.8 + 0.2, Math.random() - 0.5).multiplyScalar(5);
    g.add(p);
  }
  g.position.copy(pos).y += 0.7; scene.add(g);
  const l = new THREE.PointLight(renk, 18, 6); l.position.copy(g.position); scene.add(l);
  oyun.savas.efekt.push({ g, l, m, t: 0 });
}
function simsek(hedef) {
  const pts = []; const a = hedef.position.clone().add(new THREE.Vector3(0, 6, 0));
  for (let i = 0; i <= 8; i++) pts.push(new THREE.Vector3(a.x + (Math.random() - 0.5) * 0.8, a.y - i * 0.7, a.z + (Math.random() - 0.5) * 0.8));
  const obj = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, 0.06, 5), new THREE.MeshBasicMaterial({ color: 0xfff3b0 }));
  scene.add(obj); const l = new THREE.PointLight(0xfff3b0, 30, 12); l.position.copy(hedef.position).y += 2; scene.add(l);
  setTimeout(() => { scene.remove(obj); scene.remove(l); }, 260);
}
const ip = new THREE.MeshStandardMaterial({ color: 0xc8a46a, roughness: 0.9 });
function kementKur() {
  const g = new THREE.Group();
  const halka = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.04, 6, 24), ip); halka.rotation.x = Math.PI / 2; g.add(halka);
  const dugum = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 8), ip); dugum.scale.y = 0.8; dugum.position.y = 0.22; dugum.visible = false; g.add(dugum);
  const sarim = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.05, 6, 18), mat2()); sarim.rotation.x = Math.PI / 2; sarim.position.y = 0.24; sarim.visible = false; g.add(sarim);
  g.userData = { halka, dugum, sarim };
  return g;
}
function mat2() { return new THREE.MeshStandardMaterial({ color: 0xa8322a, roughness: 0.8 }); }

// ---------- karşılaşma ----------
export async function karsilasma() {
  if (!takim.some((m) => m.can > 0)) return;
  oyun.durum = 'savas';
  const istek = location.hash.startsWith('#savas=') && location.hash.slice(7); // deneme: #savas=tur
  const [id, a, b] = istek && YARATIK[istek] ? [istek, 3, 3] : yabaniSec();
  const dusman = yeniYoldas(id, a + Math.floor(Math.random() * (b - a + 1)));
  const merkez = temur.position.clone();
  const yabani = modelKur(id); yereKoy(yabani, merkez.x + 4.5, merkez.z); yabani.rotation.y = Math.PI; yabani.scale.setScalar(0.01);
  scene.add(yabani);
  bozboru.visible = false;
  ezik.value.set(merkez.x + 2.5, merkez.z + 3, 0, 0);
  const sv = oyun.savas = { yabani, biz: null, merkez, t: 0, efekt: [], anim: {}, dusmanM: dusman };
  temur.rotation.y = Math.PI / 2;

  $('savas').style.display = 'block'; $('ipucu').style.display = 'none'; $('kumanda').classList.add('savasta');
  const d = new Dovus({ takim, heybe, dusman }, kancalar());
  kutuYaz('D', dusman, false);
  await yaz(M().yabaniCikti(M().ad(dusman)));
  await kancalar().cik(d); await yaz(M().git(M().ad(d.biz)), 1100);
  if (!ipucuGoruldu) {
    ipucuGoruldu = true; try { localStorage.setItem('tamga.hd.ipucu.dovus', '1'); } catch (e) { /* */ }
    await yaz(M().ipucu, 6000);
  }
  let sonuc;
  try { sonuc = await d.oyna(); } catch (e) { console.error(e); sonuc = 'kacti'; }
  await bitir(sonuc);
}

async function bitir(sonuc) {
  const sv = oyun.savas;
  if (sonuc === 'kacti') { sv.anim.kac = { t: 0 }; await bekle(500); }
  scene.remove(sv.yabani); if (sv.biz) scene.remove(sv.biz); if (sv.kement) scene.remove(sv.kement);
  sv.efekt.forEach((e) => { scene.remove(e.g); scene.remove(e.l); });
  bozboru.visible = true; ezik.value.w = 0;
  $('savas').style.display = 'none'; $('diyalog').style.display = 'none'; $('ipucu').style.display = 'block'; $('kumanda').classList.remove('savasta');
  oyun.savas = null; oyun.sonKarsilasma = performance.now();
  if (sonuc === 'yenildi') {
    takimIyilestir();
    temur.position.set(korkut.position.x + 2, 0, korkut.position.z + 2.5); bozboru.position.set(korkut.position.x + 3.5, 0, korkut.position.z + 3);
  }
  oyun.durum = 'dunya';
}

// ---------- dövüş kancaları (dovus.js görüntüyü bunlarla oynatır) ----------
function kancalar() {
  const sv = () => oyun.savas;
  return {
    yaz: (h) => yaz(h),
    canGoster: (d) => { kutuYaz('D', d.dusman, false); kutuYaz('B', d.biz, true); },

    async secim(d) {
      for (;;) {
        $('diyalog').style.display = 'none';
        const s = await menuAc(M().neYapsin(M().ad(d.biz)), [{ html: M().savas }, { html: M().heybe }, { html: M().degis }, { html: M().kac }]);
        if (s === 0) {
          const og = d.biz.hamle.map((h) => {
            const H = HAMLE[h.id];
            return { html: `${M().hamle(h.id)}<small>${M().tip(H.tip)} · PP ${h.pp}/${H.pp}</small>`, renk: TIP[H.tip].renk, pasif: h.pp <= 0 };
          });
          while (og.length < 4) og.push({ html: '—', pasif: true });
          const i = await menuAc(null, og, { geri: M().geri });
          if (i < 0 || i >= d.biz.hamle.length) continue;
          return { tur: 'hamle', i };
        }
        if (s === 1) {
          const ids = Object.keys(heybe).filter((k) => heybe[k] > 0);
          if (!ids.length) { await yaz(M().heybeBos); continue; }
          const i = await menuAc(M().heybe, ids.map((k) => ({ html: `${M().esya(k)} <small>×${heybe[k]}</small>` })), { sutun: 1, geri: M().geri });
          if (i < 0) continue;
          return { tur: 'esya', id: ids[i] };
        }
        if (s === 2) {
          const m = await this.yoldasSec(d, false);
          if (!m) continue;
          return { tur: 'degis', m };
        }
        return { tur: 'kac' };
      }
    },

    async yoldasSec(d, zorunlu) {
      const og = d.takim.map((m) => ({ html: `${M().ad(m)} <small>${M().sv} ${m.lv} · ${m.can}/${m.maxCan}</small>`, pasif: m.can <= 0 || m === d.biz }));
      for (;;) {
        const i = await menuAc(M().kimCiksin, og, { sutun: 1, geri: zorunlu ? null : M().geri });
        if (i < 0) return null;
        const m = d.takim[i];
        if (m.can <= 0 && zorunlu) continue;
        return m;
      }
    },

    async cik(d) {
      const s = sv();
      if (s.biz) scene.remove(s.biz);
      s.biz = modelKur(d.biz.id); s.biz.scale.setScalar(0.01); s.anim.cik = { t: 0 };
      yereKoy(s.biz, s.merkez.x + 0.5, s.merkez.z + 0.4); scene.add(s.biz);
      kutuYaz('B', d.biz, true); kutuYaz('D', d.dusman, false);
      await bekle(450);
    },

    async saldiriAnim(biz, hid) {
      const s = sv(), H = HAMLE[hid];
      if (H.guc > 0) { s.anim.saldiri = { biz, t: 0 }; await bekle(420); }
      else { s.anim.durumH = { biz, t: 0 }; patlama((biz ? s.biz : s.yabani).position, TIP[H.tip].renk); await bekle(450); }
    },

    async vurus(biz, carpan, tip) {
      const s = sv(), hedef = biz ? s.biz : s.yabani;
      if (tip === 'gok') { simsek(hedef); await bekle(150); }
      if (tip) patlama(hedef.position, TIP[tip].renk);
      s.anim.vurus = { biz, t: 0, guclu: carpan > 1 };
      await bekle(500);
    },

    async bayil(biz) { sv().anim.bayil = { biz, t: 0 }; await bekle(900); },

    async kement(sallanma) {
      const s = sv(), k = kementKur();
      s.kement = k; scene.add(k);
      s.anim.kement = { t: 0, sallanma, bas: temur.position.clone().add(new THREE.Vector3(0.3, 1.4, 0)), hedef: s.yabani.position.clone() };
      // fırlatış 0,7 sn + içine çekme 0,4 sn + her sallanma 0,7 sn + bekleme (yavaş cihazda animasyonu bekler)
      const son = 1.1 + Math.min(3, sallanma) * 0.7 + 0.5;
      while (s.anim.kement && s.anim.kement.t < son) await bekle(50);
      if (sallanma >= 4) { patlama(k.position, 0xf6d37a); await bekle(600); }
      else { s.anim.kement = null; scene.remove(k); s.kement = null; s.yabani.visible = true; s.anim.cik2 = { t: 0 }; await bekle(400); }
    },
  };
}

// ---------- kare kare animasyon ----------
export function savasAnim(dt, t) {
  const s = oyun.savas; if (!s) return;
  s.t += dt;
  ezik.value.w = Math.min(1, s.t * 3);
  const y = s.yabani, b = s.biz, A = s.anim;
  const yTaban = new THREE.Vector3(s.merkez.x + 4.5, 0, s.merkez.z); yTaban.y = yukseklik(yTaban.x, yTaban.z);
  const bTaban = new THREE.Vector3(s.merkez.x + 0.5, 0, s.merkez.z + 0.4); bTaban.y = yukseklik(bTaban.x, bTaban.z);
  // giriş
  if (s.t < 0.45) y.scale.setScalar(Math.min(1, 0.01 + s.t * 2.5));
  if (A.cik2) { A.cik2.t += dt; y.scale.setScalar(Math.min(1, A.cik2.t * 3)); if (A.cik2.t > 0.4) A.cik2 = null; }
  if (b && A.cik) { A.cik.t += dt; b.scale.setScalar(Math.min(1, 0.01 + A.cik.t * 3)); if (A.cik.t > 0.4) A.cik = null; }
  // nefes / kanat (kitle kurulan modeller kendi canlandırmasını taşır)
  if (y.userData.anim) y.userData.anim(t);
  if (b && b.userData.anim) b.userData.anim(t + 1.3);
  if (y.userData.kanat) { y.userData.kanat.rotation.x = Math.sin(t * 10) * 0.2; y.userData.kanat2.rotation.x = -Math.sin(t * 10) * 0.2; }
  if (b && b.userData.kuyruk) b.userData.kuyruk.rotation.x = Math.sin(t * 6) * 0.25;
  if (b && b.userData.kanat) { b.userData.kanat.rotation.x = Math.sin(t * 8) * 0.15; b.userData.kanat2.rotation.x = -Math.sin(t * 8) * 0.15; }
  y.position.copy(yTaban); if (b) b.position.copy(bTaban);
  // saldırı: saldıran öne atılır
  if (A.saldiri) {
    A.saldiri.t += dt * 2.4; const k = Math.sin(Math.min(1, A.saldiri.t) * Math.PI);
    if (A.saldiri.biz) b.position.add(new THREE.Vector3(k * 2.6, k * 0.6, -0.4 * k)); else y.position.add(new THREE.Vector3(-k * 2.4, k * 0.3, 0.3 * k));
    if (A.saldiri.t >= 1) A.saldiri = null;
  }
  if (A.durumH) { A.durumH.t += dt * 2.5; const o = A.durumH.biz ? b : y; o.position.y += Math.abs(Math.sin(A.durumH.t * Math.PI * 2)) * 0.35; if (A.durumH.t >= 1) A.durumH = null; }
  // vuruş: titreme + kırmızı yanıp sönme
  if (A.vurus) {
    A.vurus.t += dt * 4; const o = A.vurus.biz ? b : y;
    if (o) {
      o.position.x += Math.sin(A.vurus.t * 20) * (A.vurus.guclu ? 0.2 : 0.12) * Math.max(0, 2 - A.vurus.t);
      o.traverse((m) => { if (m.isMesh) m.material.emissive?.setHex(Math.floor(A.vurus.t * 8) % 2 ? 0x662222 : 0); });
      if (A.vurus.t > 2) { o.traverse((m) => m.isMesh && m.material.emissive?.setHex(0)); A.vurus = null; }
    } else A.vurus = null;
  }
  // bayılma
  if (A.bayil) {
    A.bayil.t += dt; const o = A.bayil.biz ? b : y;
    o.scale.setScalar(Math.max(0.01, 1 - A.bayil.t)); o.rotation.z = A.bayil.t * 1.5;
    if (A.bayil.t > 1) { o.visible = false; A.bayil = null; }
  }
  // kaçış: Temür ve yoldaş geri çekilir
  if (A.kac && b) { A.kac.t += dt; b.position.x -= A.kac.t * 4; b.rotation.y = Math.PI; }
  // kement
  if (A.kement && s.kement) {
    const K = A.kement, k = s.kement, u = k.userData; K.t += dt;
    if (K.t < 0.7) {
      const p = K.t / 0.7; k.position.lerpVectors(K.bas, K.hedef, p); k.position.y += Math.sin(p * Math.PI) * 2.2 + (1 - p) * 0.4 + p * 1.2;
      k.rotation.y = K.t * 12; u.halka.scale.setScalar(0.6 + p * 0.6);
    } else if (K.t < 1.1) {
      const p = (K.t - 0.7) / 0.4; k.position.copy(K.hedef); k.position.y += 1.2 * (1 - p);
      u.halka.scale.setScalar(1.2 * (1 - p) + 0.4); y.scale.setScalar(Math.max(0.01, 1 - p));
      if (p > 0.9) { y.visible = false; u.halka.visible = false; u.dugum.visible = true; u.sarim.visible = true; }
    } else {
      k.position.copy(K.hedef); u.halka.visible = false; u.dugum.visible = true; u.sarim.visible = true;
      const st = K.t - 1.1, kac = Math.min(3, K.sallanma);
      k.rotation.set(0, 0, st < kac * 0.7 ? Math.sin((st % 0.7) / 0.7 * Math.PI * 2) * 0.45 : 0);
    }
  }
  // efektler
  for (const e of s.efekt) {
    e.t += dt; e.g.children.forEach((p) => { p.position.addScaledVector(p.userData.v, dt); p.userData.v.y -= 9 * dt; });
    e.m.opacity = Math.max(0, 1 - e.t * 1.6); e.l.intensity = Math.max(0, 18 * (1 - e.t * 3));
  }
  s.efekt = s.efekt.filter((e) => { if (e.t > 0.7) { scene.remove(e.g); scene.remove(e.l); return false; } return true; });
  temur.position.y = yukseklik(temur.position.x, temur.position.z);
}
