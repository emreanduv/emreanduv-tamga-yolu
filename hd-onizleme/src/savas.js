// Savaş sahnesi: uzun otta yabani karşılaşması. Kurallar dovus.js'te (klasik oyunla aynı),
// burada 3D sahneleme, can kutuları, menüler (SAVAŞ / HEYBE / DEĞİŞ / KAÇ) ve animasyonlar var.
import * as THREE from 'three';
import { scene, yukseklik, ezik } from './sahne.js';
import { yaratikModel } from './kit.js';
import { birak, isikAl, isikBirak, kalici } from './bellek.js';
import { M, durumKisa } from './dil.js';
import { oyun, $, bekle } from './durum.js';
import { temur, bozboru } from './oyuncu.js';
import { HAMLE, YARATIK, TIP, ESYA, yeniYoldas, xpSeviye } from './klasik.js';
import { Dovus } from './dovus.js';
import { menuAc } from './menu.js';
import { kisiKur, aktifHarita } from './harita3d.js';
import { D, gor, yakala } from '../../src/durum.js';
import { muzik } from '../../src/ses.js';
import { html } from './kopru/motor.js';
import { hamleOgret } from '../../src/savas.js';
import { SES } from '../../src/ses.js';
import { hesapla } from './klasik.js';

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
  const l = isikAl(renk, 18, 6, g.position); // ışık havuzundan (sayısı değişmez: takılma yok)
  oyun.savas.efekt.push({ g, l, m, t: 0 });
}
function simsek(hedef) {
  const pts = []; const a = hedef.position.clone().add(new THREE.Vector3(0, 6, 0));
  for (let i = 0; i <= 8; i++) pts.push(new THREE.Vector3(a.x + (Math.random() - 0.5) * 0.8, a.y - i * 0.7, a.z + (Math.random() - 0.5) * 0.8));
  const obj = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, 0.06, 5), new THREE.MeshBasicMaterial({ color: 0xfff3b0 }));
  scene.add(obj); const l = isikAl(0xfff3b0, 30, 12, hedef.position.clone().setY(hedef.position.y + 2));
  setTimeout(() => { birak(obj); isikBirak(l); }, 260);
}
const ip = kalici(new THREE.MeshStandardMaterial({ color: 0xc8a46a, roughness: 0.9 }));
function kementKur() {
  const g = new THREE.Group();
  const halka = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.04, 6, 24), ip); halka.rotation.x = Math.PI / 2; g.add(halka);
  const dugum = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 8), ip); dugum.scale.y = 0.8; dugum.position.y = 0.22; dugum.visible = false; g.add(dugum);
  const sarim = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.05, 6, 18), mat2()); sarim.rotation.x = Math.PI / 2; sarim.position.y = 0.24; sarim.visible = false; g.add(sarim);
  g.userData = { halka, dugum, sarim };
  return g;
}
function mat2() { return new THREE.MeshStandardMaterial({ color: 0xa8322a, roughness: 0.8 }); }

// ---------- savaşı aç (klasik savas({ yabani } | { egitici }) çağrısının 3D karşılığı) ----------
// Takım ve heybe klasik kayıttan (D()); sonuç klasik sözcüklerle: 'kazandi' | 'kaybetti' | 'kacti' | 'yakaladi'.
export async function savasAc(ayar) {
  const d = D();
  if (!d.takim.some((m) => m.can > 0)) return 'kacti';
  oyun.durum = 'savas';
  const eg = ayar.egitici || null;
  const dusmanTakim = ayar.yabani ? [yeniYoldas(ayar.yabani.id, ayar.yabani.lv)]
    : eg.takim.map(([id, lv, hm]) => { const m = yeniYoldas(id, lv); if (hm) m.hamle = hm.map((x) => ({ id: x, pp: HAMLE[x].pp })); return m; });
  const dusman = dusmanTakim[0]; gor(dusman.id);
  muzik(eg ? (eg.tamga ? 'tamga' : 'savas') : 'savas'); SES.karsilasma();
  const merkez = temur.position.clone();
  const yabani = modelKur(dusman.id); yereKoy(yabani, merkez.x + 4.5, merkez.z); yabani.rotation.y = Math.PI; yabani.scale.setScalar(0.01);
  scene.add(yabani);
  let egModel = null;
  if (eg) { egModel = kisiKur(eg.kisi || 'er'); yereKoy(egModel, merkez.x + 5.6, merkez.z - 2.6); egModel.rotation.y = -Math.PI / 2 + 0.5; scene.add(egModel); }
  bozboru.visible = false;
  ezik.value.set(merkez.x + 2.5, merkez.z + 3, 0, 0);
  // iç mekânda (otağ, tamga otağı) dövüş alanı odanın eşyalarına girmesin: oda gizlenir, yere kilim serilir
  const H = aktifHarita(); let arena = null;
  if (H && H.h.ic) {
    H.grup.visible = false;
    arena = new THREE.Mesh(new THREE.CircleGeometry(9, 40).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xa8322a, roughness: 0.95 }));
    const ic = new THREE.Mesh(new THREE.RingGeometry(5.6, 6, 40).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xe0a83a, roughness: 0.8 }));
    ic.position.y = 0.01; arena.add(ic); arena.position.set(merkez.x + 2.5, 0.01, merkez.z); arena.receiveShadow = ic.receiveShadow = true; scene.add(arena);
  }
  oyun.savas = { yabani, biz: null, merkez, t: 0, efekt: [], anim: {}, dusmanM: dusman, egModel, arena };
  temur.rotation.y = Math.PI / 2;

  $('savas').style.display = 'block'; $('ipucu').style.display = 'none'; $('kumanda').classList.add('savasta');
  const isle = (id) => (d.heybe[id] > 0 && ESYA[id] && (ESYA[id].kement || ESYA[id].can) ? 1 : 0);
  const heybe = new Proxy(d.heybe, { ownKeys: (h) => Reflect.ownKeys(h).filter(isle), getOwnPropertyDescriptor: (h, k) => Reflect.getOwnPropertyDescriptor(h, k) });
  const dv = new Dovus({ takim: d.takim, heybe, dusmanTakim, egitici: eg, kaybedilebilir: ayar.kaybedilebilir }, kancalar());
  kutuYaz('D', dusman, false);
  if (eg) { await yaz(html(`${eg.ad} seninle savaşmak istiyor!`)); await yaz(html(`${eg.ad}, ${YARATIK[dusman.id].ad} çıkardı!`)); }
  else await yaz(M().yabaniCikti(M().ad(dusman)));
  await kancalar().cik(dv); await yaz(M().git(M().ad(dv.biz)), 1100);
  if (!ipucuGoruldu) {
    ipucuGoruldu = true; try { localStorage.setItem('tamga.hd.ipucu.dovus', '1'); } catch (e) { /* */ }
    await yaz(M().ipucu, 6000);
  }
  let sonuc;
  try { sonuc = await dv.oyna(); } catch (e) { console.error(e); sonuc = 'kacti'; }
  if (sonuc === 'yenildi') sonuc = 'kaybetti';
  if (sonuc === 'yakaladi') {
    yakala(dusman.id);
    if (d.takim.length > 6) d.agil.push(d.takim.pop()); // takım dolu: ağıla (klasikteki gibi)
  }
  for (const k of Object.keys(d.heybe)) if (!(d.heybe[k] > 0)) delete d.heybe[k];
  // klasik bitir(): dönüşecek yoldaşlar dövüş alanında dönüşür
  for (const m of d.takim) if (m.donusecek) { delete m.donusecek; try { await donusum(m); } catch (e) { console.error(e); } }
  await bitir(sonuc);
  return sonuc;
}

// ---------- dönüşüm (klasik donustur'un 3D sahnesi: aynı kural ve cümleler) ----------
// Yoldaş alanın ortasına çıkar, ışık gittikçe hızlanarak yanıp söner, ak bir parlamayla yeni biçimine geçer.
export async function donusum(m, hedef) {
  const sv = oyun.savas, d = D();
  const eskiId = m.id, yeniId = hedef || YARATIK[m.id].ev[1];
  if (sv.biz) birak(sv.biz);
  if (sv.yabani) sv.yabani.visible = false;
  if (sv.egModel) sv.egModel.visible = false;
  sv.biz = modelKur(eskiId); scene.add(sv.biz); sv.anim.cik = null; sv.anim.bayil = null;
  $('canD').style.visibility = 'hidden'; kutuYaz('B', m, true);
  muzik(null); SES.karsilasma();
  sv.anim.donusum = { t: 0 };
  await yaz(html(`Ne? ${YARATIK[eskiId].ad} değişiyor!`), 2400);
  while (sv.anim.donusum.t < 3.2) await bekle(50);
  // yeni biçim
  m.id = yeniId; hesapla(m); d.bitig.gorulen[yeniId] = true; d.bitig.yakalanan[yeniId] = true;
  birak(sv.biz); sv.biz = modelKur(yeniId); scene.add(sv.biz);
  sv.biz.traverse((o) => { if (o.isMesh && o.material.emissive) { o.material = o.material.clone(); o.material.userData.kalici = false; o.material.emissive.setHex(0xffffff); } });
  sv.anim.donusum = { t: 0, son: true };
  patlama(sv.biz.position, 0xfff6d0); patlama(sv.biz.position, 0xf6d37a);
  SES.yakalandi(); kutuYaz('B', m, true);
  await yaz(html(`${YARATIK[eskiId].ad}, ${YARATIK[yeniId].ad} oldu!`), 2600);
  sv.anim.donusum = null; sv.biz.traverse((o) => o.isMesh && o.material.emissive?.setHex(0));
  for (const [l, h] of YARATIK[m.id].h) if (l === m.lv) await hamleOgret(m, h, (t) => yaz(html(t), 2200));
  $('canD').style.visibility = '';
}

async function bitir(sonuc) {
  const sv = oyun.savas;
  if (sonuc === 'kacti') { sv.anim.kac = { t: 0 }; await bekle(500); }
  // dövüşün bütün modelleri GPU'dan bırakılır (PLAN 7b: eskiden her dövüş belleği büyütüyordu)
  birak(sv.yabani); birak(sv.biz); birak(sv.kement); birak(sv.egModel);
  if (sv.arena) { birak(sv.arena); const H = aktifHarita(); if (H) H.grup.visible = true; }
  sv.efekt.forEach((e) => { birak(e.g); isikBirak(e.l); }); sv.efekt = [];
  bozboru.visible = !!D().takim.length; ezik.value.w = 0;
  $('savas').style.display = 'none'; $('diyalog').style.display = 'none'; $('ipucu').style.display = 'block'; $('kumanda').classList.remove('savasta');
  oyun.savas = null; oyun.sonKarsilasma = performance.now();
  oyun.durum = 'dunya';
}

// ---------- dövüş kancaları (dovus.js görüntüyü bunlarla oynatır) ----------
function kancalar() {
  const sv = () => oyun.savas;
  return {
    yaz: (h) => yaz(h),
    klasik: (s) => html(s),
    // klasik hamleOgret: dört hamle doluysa UNUTSUN / VAZGEÇ, sonra hangisi (klasik cümleler, HD menüsü)
    hamleOgret: (m, h) => hamleOgret(m, h, (t) => yaz(html(t), 2200)),
    akce: (n) => { D().akce += n; },
    // klasik çip sesleri, klasik savas.js'teki yerlerinde (zafer: ezgi)
    ses: (ad) => { if (ad === 'zafer') muzik('zafer'); else SES[ad]?.(); },
    async dusmanCik(d) {
      const s = sv(); birak(s.yabani);
      s.yabani = modelKur(d.dusman.id); s.yabani.rotation.y = Math.PI; s.yabani.scale.setScalar(0.01); scene.add(s.yabani);
      s.anim.cik2 = { t: 0 }; gor(d.dusman.id); kutuYaz('D', d.dusman, false); await bekle(450);
    },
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
      if (s.biz) birak(s.biz);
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
      s.anim.vurus = { biz, t: 0, guclu: carpan > 1 }; SES.carp(carpan > 1);
      await bekle(500);
    },

    async bayil(biz) { sv().anim.bayil = { biz, t: 0 }; SES.bayildi(); await bekle(900); },

    async kement(sallanma) {
      const s = sv(), k = kementKur();
      s.kement = k; scene.add(k); SES.firlat();
      for (let i = 0; i < Math.min(3, sallanma); i++) setTimeout(() => { if (oyun.savas === s) SES.sallan(); }, (1.1 + i * 0.7) * 1000); // her sallanmada
      s.anim.kement = { t: 0, sallanma, bas: temur.position.clone().add(new THREE.Vector3(0.3, 1.4, 0)), hedef: s.yabani.position.clone() };
      // fırlatış 0,7 sn + içine çekme 0,4 sn + her sallanma 0,7 sn + bekleme (yavaş cihazda animasyonu bekler)
      const son = 1.1 + Math.min(3, sallanma) * 0.7 + 0.5;
      while (s.anim.kement && s.anim.kement.t < son) await bekle(50);
      if (sallanma >= 4) { patlama(k.position, 0xf6d37a); await bekle(600); }
      else { s.anim.kement = null; birak(k); s.kement = null; s.yabani.visible = true; s.anim.cik2 = { t: 0 }; await bekle(400); }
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
  // dönüşüm: ışık gittikçe hızlanarak yanıp söner, sonunda ak parlama söner
  if (A.donusum && b) {
    const T = (A.donusum.t += dt);
    if (!A.donusum.son) {
      const hiz = 2 + T * T * 3, ac = Math.sin(T * hiz * Math.PI) > 0;
      b.traverse((o) => { if (o.isMesh && o.material.emissive) o.material.emissive.setHex(ac ? 0xfff2c0 : 0); });
      b.scale.setScalar(1 + (ac ? 0.06 : 0) + Math.sin(T * 3) * 0.04);
      b.rotation.y = T * T * 1.2;
    } else {
      const k = Math.max(0, 1 - T / 1.2), c = Math.round(255 * k);
      b.traverse((o) => { if (o.isMesh && o.material.emissive) o.material.emissive.setRGB(k, k, k * 0.9); });
      b.scale.setScalar(1 + k * 0.25); b.rotation.y *= 0.92; void c;
    }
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
    e.m.opacity = Math.max(0, 1 - e.t * 1.6); if (e.l) e.l.intensity = Math.max(0, 18 * (1 - e.t * 3));
  }
  s.efekt = s.efekt.filter((e) => { if (e.t > 0.7) { birak(e.g); isikBirak(e.l); return false; } return true; });
  temur.position.y = yukseklik(temur.position.x, temur.position.z);
}
