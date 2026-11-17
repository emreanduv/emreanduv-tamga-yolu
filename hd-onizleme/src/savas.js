// Savaş sahnesi: uzun otta yabani karşılaşması. Kurallar dovus.js'te (klasik oyunla aynı),
// burada 3D sahneleme, can kutuları, menüler (SAVAŞ / HEYBE / DEĞİŞ / KAÇ) ve animasyonlar var.
import * as THREE from 'three';
import { scene, yukseklik, ezik } from './sahne.js';
import { yaratikModel } from './kit.js';
import { birak, isikAl, isikBirak, kalici } from './bellek.js';
import { M, durumKisa } from './dil.js';
import { oyun, $, bekle } from './durum.js';
import { temur, bozboru } from './oyuncu.js';
import { HAMLE, YARATIK, TIP, ESYA, yeniYoldas, xpSeviye, OZEL_TIP } from './klasik.js';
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
// özel saldırının topu: saldıranın başından hedefe yay çizerek uçar, ardında sönen bir iz bırakır
function mermi(kim, hedef, renk) {
  const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: renk, transparent: true, opacity: 0.95 });
  const top = new THREE.Mesh(new THREE.IcosahedronGeometry(0.2, 1), m); g.add(top);
  for (let i = 1; i <= 5; i++) { const iz = new THREE.Mesh(new THREE.IcosahedronGeometry(0.2 * (1 - i * 0.15), 0), m); iz.userData.i = i; g.add(iz); }
  const bas = kim.position.clone(), son = hedef.position.clone(); bas.y += 0.8; son.y += 0.6;
  scene.add(g); const l = isikAl(renk, 10, 5, bas);
  oyun.savas.mermi = { g, l, bas, son, t: 0 };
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
  birak(sv.yabani); birak(sv.biz); birak(sv.kement); birak(sv.egModel); if (sv.mermi) { birak(sv.mermi.g); isikBirak(sv.mermi.l); }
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
      if (H.guc > 0 && OZEL_TIP.has(H.tip)) { // özel (od, su, ağaç, gök): yerinde kabarır, tip renginde bir top fırlatır
        s.anim.ozel = { biz, t: 0, renk: TIP[H.tip].renk }; await bekle(300);
        mermi(biz ? s.biz : s.yabani, biz ? s.yabani : s.biz, TIP[H.tip].renk); await bekle(330);
      } else if (H.guc > 0) { s.anim.saldiri = { biz, t: 0 }; await bekle(430); } // fiziksel: çömelir, atılır, çarpar
      else { s.anim.durumH = { biz, t: 0 }; patlama((biz ? s.biz : s.yabani).position, TIP[H.tip].renk); await bekle(450); }
    },

    async vurus(biz, carpan, tip) {
      const s = sv(), hedef = biz ? s.biz : s.yabani;
      if (tip === 'gok') { simsek(hedef); await bekle(150); }
      if (tip) patlama(hedef.position, TIP[tip].renk);
      s.anim.vurus = { biz, t: 0, guclu: carpan > 1 }; SES.carp(carpan > 1);
      await bekle(500);
    },

    async bayil(biz) { sv().anim.bayil = { biz, t: 0 }; SES.bayildi(); await bekle(1150); },

    async kement(sallanma) {
      const s = sv(), k = kementKur();
      s.anim.dola = { t: 0 }; await bekle(380); // Temür kementi başının üstünde döndürür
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
  // duruş her kare sıfırlanır, animasyonlar üstüne ekler (modellerin burnu yerel +x: rotation.z eğilme, rotation.x yana yatma)
  y.rotation.z = 0; y.rotation.x = 0; if (b && !A.donusum) { b.rotation.z = 0; b.rotation.x = 0; }
  const ileri = (biz) => (biz ? 1 : -1); // bizimki +x'e, yabani -x'e bakar
  const yumus = (x) => x * x * (3 - 2 * x);
  // fiziksel saldırı (0,75 sn): çömelip geri çekilir → sıçrar, karşıya atılır, başını indirip çarpar → yerine döner
  if (A.saldiri) {
    const S = A.saldiri, o = S.biz ? b : y, yon = ileri(S.biz); S.t += dt / 0.75;
    const p = Math.min(1, S.t); let x = 0, h = 0, egim = 0, basE = 0;
    if (p < 0.3) { const k = yumus(p / 0.3); x = -0.35 * k; h = -0.07 * k; egim = -0.12 * k; }
    else if (p < 0.55) { const k = yumus((p - 0.3) / 0.25); x = -0.35 + 2.95 * k; h = Math.sin(k * Math.PI) * 0.55 - 0.07 * (1 - k); egim = -0.12 + Math.sin(k * Math.PI) * 0.32 - 0.13 * k; basE = -0.55 * k; }
    else { const k = yumus((p - 0.55) / 0.45); x = 2.6 * (1 - k); egim = -0.25 * (1 - k); basE = -0.55 * Math.max(0, 1 - k * 2.5); }
    if (o) { o.position.x += x * yon; o.position.y += h; o.position.z += (S.biz ? -0.4 : 0.3) * Math.sin(Math.min(1, p / 0.55) * Math.PI); o.rotation.z += egim; if (o.userData.bas) o.userData.bas.rotation.z += basE; }
    if (S.t >= 1) A.saldiri = null;
  }
  // özel saldırı: geri yaslanıp şahlanır, gövdesi tipin renginde ışır; top fırlayınca öne doğru savrulur
  if (A.ozel) {
    const S = A.ozel, o = S.biz ? b : y; S.t += dt / 0.6;
    const p = Math.min(1, S.t), kalk = p < 0.45 ? yumus(p / 0.45) : 1 - yumus((p - 0.45) / 0.55);
    if (o) {
      o.rotation.z += kalk * 0.3 - (p > 0.45 ? Math.sin((p - 0.45) / 0.55 * Math.PI) * 0.18 : 0);
      o.position.y += kalk * 0.12; o.position.x -= ileri(S.biz) * kalk * 0.2;
      if (o.userData.bas) o.userData.bas.rotation.z += kalk * 0.35;
      if (!A.vurus || A.vurus.biz !== S.biz) o.traverse((m) => { if (m.isMesh && m.material.emissive) m.material.emissive.setHex(S.renk).multiplyScalar(kalk * 0.45); });
    }
    if (S.t >= 1) { o?.traverse((m) => m.isMesh && m.material.emissive?.setHex(0)); A.ozel = null; }
  }
  if (s.mermi) {
    const M2 = s.mermi; M2.t += dt / 0.33;
    const p = Math.min(1, M2.t), yer = (q) => new THREE.Vector3().lerpVectors(M2.bas, M2.son, q).setY(THREE.MathUtils.lerp(M2.bas.y, M2.son.y, q) + Math.sin(q * Math.PI) * 0.9);
    M2.g.children.forEach((c) => { const q = Math.max(0, p - (c.userData.i || 0) * 0.05); c.position.copy(yer(q)); c.rotation.set(M2.t * 9, M2.t * 7, 0); });
    if (M2.l) M2.l.position.copy(M2.g.children[0].position);
    if (M2.t >= 1) { birak(M2.g); isikBirak(M2.l); s.mermi = null; }
  }
  if (A.durumH) { A.durumH.t += dt * 2.5; const o = A.durumH.biz ? b : y; o.position.y += Math.abs(Math.sin(A.durumH.t * Math.PI * 2)) * 0.35; if (A.durumH.t >= 1) A.durumH = null; }
  // vuruş: darbeyle geri savrulur (çabuk gider, yavaş döner), başı geriye atılır, titrer, kırmızı yanıp söner
  if (A.vurus) {
    A.vurus.t += dt * 4; const o = A.vurus.biz ? b : y;
    if (o) {
      const p = A.vurus.t / 2, g = A.vurus.guclu ? 1.6 : 1;
      const it = p < 0.12 ? p / 0.12 : Math.max(0, 1 - yumus(Math.min(1, (p - 0.12) / 0.7)));
      o.position.x -= ileri(A.vurus.biz) * it * 0.45 * g;
      o.position.y += it * 0.05 * g; o.rotation.z += it * 0.22 * g; o.rotation.x += it * 0.08 * g;
      if (o.userData.bas) o.userData.bas.rotation.z += it * 0.3;
      o.position.x += Math.sin(A.vurus.t * 20) * (A.vurus.guclu ? 0.12 : 0.07) * Math.max(0, 2 - A.vurus.t) * 0.5;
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
      const k = Math.max(0, 1 - T / 1.2);
      b.traverse((o) => { if (o.isMesh && o.material.emissive) o.material.emissive.setRGB(k, k, k * 0.9); });
      b.scale.setScalar(1 + k * 0.25); b.rotation.y *= 0.92;
    }
  }
  // bayılma: dizleri çözülür, yana devrilir (yere çarpınca hafifçe sekip durur), sonra yere çekilip kaybolur
  if (A.bayil) {
    const B2 = A.bayil, o = B2.biz ? b : y; B2.t += dt;
    if (o) {
      const d1 = Math.min(1, B2.t / 0.5), dus = d1 * d1, sek = B2.t > 0.5 && B2.t < 0.75 ? Math.sin((B2.t - 0.5) / 0.25 * Math.PI) * 0.12 : 0;
      o.rotation.x = (B2.biz ? -1 : 1) * (dus * 1.45 - sek); o.rotation.z += -0.1 * dus;
      o.position.y -= 0.05 * dus;
      if (B2.t > 0.8) { const k = Math.min(1, (B2.t - 0.8) / 0.3); o.position.y -= k * 0.5; o.scale.setScalar(Math.max(0.01, 1 - k)); }
      if (B2.t > 1.1) { o.visible = false; o.rotation.x = 0; A.bayil = null; }
    } else A.bayil = null;
  }
  // kaçış: Temür ve yoldaş geri çekilir
  if (A.kac && b) { A.kac.t += dt; b.position.x -= A.kac.t * 4; b.rotation.y = Math.PI; }
  // kement öncesi: sağ kol başın üstünde, ip halkası el çevresinde döner
  if (A.dola) {
    A.dola.t += dt; const kol = temur.userData.kolD;
    if (kol) { const k = Math.min(1, A.dola.t / 0.15); kol.rotation.x = -2.9 * k; kol.rotation.z = Math.sin(A.dola.t * 22) * 0.25 * k; }
    if (A.dola.t > 0.38) { if (kol) kol.rotation.z = 0; A.dola = null; }
  }
  // kement
  if (A.kement && s.kement) {
    const K = A.kement, k = s.kement, u = k.userData; K.t += dt;
    const kol = temur.userData.kolD; // fırlatış: kol baştan öne savrulur, sonra iner
    if (kol) { kol.rotation.z = 0; kol.rotation.x = K.t < 0.2 ? THREE.MathUtils.lerp(-2.9, -1.3, K.t / 0.2) : K.t < 0.7 ? THREE.MathUtils.lerp(-1.3, 0, (K.t - 0.2) / 0.5) : 0; }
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
