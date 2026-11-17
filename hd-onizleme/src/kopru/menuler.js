// Köprü: klasik menuler.js'in yerine. Klasik menülerin kuralları ve cümleleri (başlat menüsü, yoldaş takımı,
// özet, heybe, yiğit kartı, YOL mektubu, ağıl sandığı, bedesten) HD menüsünde, klasik sözlükle çevrilerek.
// Eşya etkisi, hamle öğretme ve dönüşüm klasik savas.js'in kendi işlevleri (dönüşüm sahnesi klasik piksel ekranda).
import { G } from './motor.js';
import { D, kaydet, esyaEkle, esyaKullan } from '../../../src/durum.js';
import { ESYA, YARATIK, HAMLE, TIP, ogrenebilir, xpSeviye } from '../../../src/veri.js';
import { SES } from '../../../src/ses.js';
import { t } from '../../../src/dil.js';
import { esyaUygula, hamleOgret, donustur } from '../../../src/savas.js';
import { menuAc } from '../menu.js';
import { soyle } from '../diyalog.js';
import { dil, dilAyarla, M } from '../dil.js';
import { bitigAc as bitig3D, bitigAcik } from '../bitig.js';
import { oyun, bekle } from '../durum.js';
import { isikKipi, isikKipiDegis } from '../gun.js';

const kac = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const ad = (m) => kac(t(YARATIK[m.id].ad));
const tipler = (id) => YARATIK[id].t.map((k) => `<span class="tip" style="background:${TIP[k].renk}">${kac(t(TIP[k].ad))}</span>`).join('');
const KISA = { uyku: 'UYK', zehir: 'ZHR', felc: 'FLÇ', yanik: 'YNK', donma: 'DNM' };
const GERI = () => (dil === 'en' ? 'CLOSE' : 'KAPAT');

// ---- YOLDAŞ TAKIMI (klasik takimSec: seç, ya da yönet → ÖZET / SIRALA) ----
export async function takimSec(ayar = {}) {
  const tk = D().takim;
  for (;;) {
    const og = tk.map((m) => ({
      html: `${ad(m)} <small>${M().sv} ${m.lv} · ${m.can}/${m.maxCan}${m.durum ? ' · ' + t(KISA[m.durum] || '') : ''}</small>`,
      pasif: m.can <= 0,
    }));
    const i = await menuAc(kac(t(ayar.baslik || 'Bir yoldaş seç.')), og, { sutun: 1, geri: ayar.iptal === false ? null : t('VAZGEÇ') });
    if (i < 0) return -1;
    if (ayar.ayaktaGerek && tk[i].can <= 0) { await G.soyle('Bayılan yoldaş savaşamaz!'); continue; }
    if (!ayar.yonet) return i;
    const c = await G.secim(['ÖZET', 'SIRALA', 'VAZGEÇ']);
    if (c === 0) await ozet(tk[i]);
    else if (c === 1) {
      const j = await menuAc(kac(t('Nereye taşınsın?')), tk.map((m, k) => ({ html: ad(m), pasif: k === i })), { sutun: 1, geri: t('VAZGEÇ') });
      if (j >= 0 && j !== i) { const x = tk[i]; tk[i] = tk[j]; tk[j] = x; SES.tik(); }
    }
  }
}

// ---- ÖZET (klasik özet sayfasının bilgileri) ----
export async function ozet(m) {
  const Y = YARATIK[m.id];
  const durum = [['SALDIRI', m.atk], ['SAVUNMA', m.def], ['ÖZEL', m.ozel], ['HIZ', m.hiz]].map(([a, v]) => `${kac(t(a))} <b>${v}</b>`).join(' · ');
  const hamle = m.hamle.map((h) => `${kac(t(HAMLE[h.id].ad))} <small>${h.pp}/${HAMLE[h.id].pp}</small>`).join('<br>');
  await soyle([
    `<b>${ad(m)}</b> <small>No.${String(Y.no).padStart(3, '0')} · ${M().sv} ${m.lv}</small> ${tipler(m.id)}<br>${m.can}/${m.maxCan} · ${durum}<br><small>${kac(t('SONRAKİ SV.'))} ${Math.max(0, xpSeviye(m.lv + 1) - m.xp)}</small>`,
    hamle || '—',
    kac(t(Y.b)),
  ]);
}

// ---- HEYBE (dünyada kullanma, klasik kurallarla) ----
let bekleyen = null;
export const eylemAl = () => { const e = bekleyen; bekleyen = null; return e; };
export async function heybeAc(ayar = {}) {
  for (;;) {
    const d = D();
    const ids = Object.keys(d.heybe).filter((k) => d.heybe[k] > 0 && ESYA[k] && (!ayar.savasta || ESYA[k].savasta));
    if (!ids.length) { await G.soyle('Heyben boş.'); return null; }
    const i = await menuAc(kac(t('HEYBE')) + ` <small>· ${kac(t('AKÇE'))} ${d.akce}</small>`,
      ids.map((k) => ({ html: `${kac(t(ESYA[k].ad))} <small>×${d.heybe[k]} · ${kac(t(ESYA[k].a || ''))}</small>` })), { sutun: 1, geri: GERI() });
    if (i < 0) return null;
    const id = ids[i], E = ESYA[id];
    if (ayar.savasta) return id;
    if (E.kement) { await G.soyle('Kement yalnız yabani yoldaşa karşı savaşta atılır.'); continue; }
    if (E.binek || E.olta || E.ucus) { bekleyen = E.binek ? 'binek' : E.olta ? 'olta' : 'ucus'; return 'kapat'; } // klasik: menü kapanır, eylem dünyada (akis.js heybeEylemi)
    if (E.anahtar) { await G.soyle(E.a); continue; }
    if (E.tasi) {
      const k = await takimSec({ baslik: `${E.ad} kime?`, iptal: true }); if (k < 0) continue;
      const m = d.takim[k], hedef = YARATIK[m.id].tas && YARATIK[m.id].tas[id];
      if (!hedef) { await G.soyle('Bir şey olmadı.'); continue; }
      esyaKullan(id); await donustur(m, hedef); kaydet(); continue;
    }
    if (E.ogret) {
      const h = E.ogret;
      const k = await takimSec({ baslik: `${HAMLE[h].ad} kime öğretilsin?`, iptal: true }); if (k < 0) continue;
      const m = d.takim[k];
      if (!ogrenebilir(m, h)) { await G.soyle(`${YARATIK[m.id].ad} bunu öğrenemez.`); continue; }
      if (m.hamle.some((x) => x.id === h)) { await G.soyle(`${YARATIK[m.id].ad} bunu zaten biliyor.`); continue; }
      const once = m.hamle.map((x) => x.id).join();
      await hamleOgret(m, h, (s) => G.soyle(s));
      if (m.hamle.map((x) => x.id).join() !== once) { esyaKullan(id); kaydet(); }
      continue;
    }
    const k = await takimSec({ baslik: `${E.ad} kime?`, iptal: true }); if (k < 0) continue;
    const msg = esyaUygula(id, d.takim[k]);
    if (!msg) { await G.soyle('Bir etkisi olmaz.'); continue; }
    esyaKullan(id); await G.soyle(msg);
  }
}

// ---- BİTİG: HD'nin 3D Bitig'i (kapanana dek bekler) ----
export async function bitigAc() {
  const once = oyun.durum; oyun.durum = 'dunya';
  bitig3D();
  while (bitigAcik()) await bekle(100);
  oyun.durum = once;
}

// ---- YİĞİT KARTI ----
async function kartAc() {
  const d = D(), dk = Math.floor((d.sure || 0) / 60);
  const tamga = Array.from({ length: 8 }, (_, k) => (d.tamgalar[k] ? '<b>●</b>' : '○')).join(' ');
  await soyle([`<b>${kac(t('YİĞİT KARTI'))}</b><br>${kac(t(`AD: ${d.ad}`))}<br>${kac(t(`AKÇE: ${d.akce}`))}<br>${kac(t(`BİTİG: ${Object.keys(d.bitig.yakalanan).length}`))}<br>${kac(t(`SÜRE: ${Math.floor(dk / 60)}:${String(dk % 60).padStart(2, '0')}`))}<br>${kac(t('TAMGALAR'))}: ${tamga}`]);
}

// ---- AYARLAR (HD önizlemede: klasik SES aç/kapa ve dil) ----
async function ayarlarAc() {
  for (;;) {
    const isik = isikKipi() === 'saat' ? (dil === 'en' ? 'LIGHT: REAL TIME' : 'IŞIK: GERÇEK SAAT') : (dil === 'en' ? 'LIGHT: ALWAYS DAY' : 'IŞIK: HEP GÜNDÜZ');
    const i = await menuAc(kac(t('AYARLAR')), [{ html: kac(t(SES.acikMi() ? 'SES: AÇIK' : 'SES: KAPALI')), genis: true }, { html: isik, genis: true }, { html: 'Türkçe' }, { html: 'English' }], { sutun: 2, geri: GERI() });
    if (i === 0) { SES.degistir(); SES.tik(); continue; }
    if (i === 1) { isikKipiDegis(); SES.tik(); continue; } // gök ve ışık günün saatine göre ya da hep gündüz (gun.js)
    if (i === 2) dilAyarla('tr'); else if (i === 3) dilAyarla('en');
    return;
  }
}

// ---- YOL: sıradaki hedef (klasik metinler, olduğu gibi) ----
export function siradakiHedef() {
  const d = D(), f = d.bayrak, n = d.tamgalar.filter(Boolean).length;
  if (n === 0) return !f.yoldas ? 'Ak Oba\'daki Dede Korkut\'un otağına git ve yoldaşını seç.'
    : 'Bozkır Yolu ve Kayın Ormanı\'ndan Orhun Obası\'na var. Tamga otağında BASAT\'ı yen, ilk tamgayı al.';
  if (n === 1) return 'Kızılkaya Yolu\'ndan Ergenekon mağarasına gir. Vadiden Demirci Obası\'na ulaş, DEMİR tamgasını al.';
  if (n === 2) return 'İdil\'e in: Beş Yiğit Köprüsü\'nü geç, İdil Obası\'ndaki otakta SU tamgasını al.';
  if (n === 3) {
    if (!f.belgeVerildi) return 'İdil Obası\'nın kuzeyindeki Kıyı Yolu\'ndan Bilge Kayra\'nın evine git. Evdeki tosbağayla konuş, ona yardım et.';
    if (!d.heybe.kes) return 'İdil Obası\'ndan Yeraltı Yolu\'na gir, İtil Limanı\'na geç. Gemi belgesiyle Kara Tümen\'in gemisine bin.';
    return 'KES ile yolu kapatan fidanı kes, İtil Limanı\'ndaki GÖK tamga otağına gir.';
  }
  if (n === 4) return 'Kaya Tüneli\'nden geç; Balballar Ovası ve Sekizinci Yol\'dan Ötüken\'e var, AĞAÇ tamgasını al.';
  if (n === 5) return 'Balballar kurganındaki ruhları huzura kavuştur, KARA tamgasını al.';
  if (n === 6) return 'Kaşgar\'a git: Kara Tümen kalesini temizle, YEL tamgasını al.';
  if (n === 7) return 'Kaşgar\'daki Bilgi Evi\'ne uğra, Kuşçu Baba\'dan Kartal Tüyü\'nü al. Yeşil Oba\'daki OD otağında Karaçor Han\'la yüzleş.';
  if (!f.sampiyon) return 'Sekiz tamga tamam! Kurultay Yolu\'ndan Kurultay Otağı\'na çık: Ozan, Alp, Kam, Bilge ve şampiyon.';
  if (!f.yol1923) return 'Dede Korkut\'un 1923 basamaklı yolu seni bekliyor. Bitig\'ini de tamamlamayı unutma.';
  return 'Yolun sonuna vardın. Bitig\'i tamamlamak için yabanilerin peşine düş!';
}

// ---- BAŞLAT MENÜSÜ (klasik sıra: YOLDAŞ, BİTİG, YOL, HEYBE, ad, KAYDET, AYARLAR, KAPAT) ----
export async function startMenu() {
  const d = D();
  for (;;) {
    const sec = [];
    if (d.takim.length) sec.push(['YOLDAŞ', () => takimSec({ yonet: true, baslik: 'Yoldaşların' })]);
    if (d.bayrak.bitig) sec.push(['BİTİG', bitigAc]);
    sec.push(['YOL', async () => { await G.soyle('Bir posta güvercini geldi. Ayağındaki mektupta Dede Korkut yazıyor:'); await G.soyle(siradakiHedef()); }]);
    sec.push(['HEYBE', () => heybeAc()]);
    sec.push([d.ad, kartAc]);
    sec.push(['KAYDET', async () => { const ok = kaydet(); SES.esya(); await G.soyle(ok ? `${d.ad} oyunu kaydetti.` : 'Kayıt yapılamadı.'); }]);
    sec.push(['AYARLAR', ayarlarAc]);
    SES.tik();
    const i = await menuAc(null, sec.map((s) => ({ html: kac(t(s[0])) })), { sutun: 2, geri: GERI() });
    if (i < 0) return;
    if (await sec[i][1]() === 'kapat') return;
  }
}

// ---- BEDESTEN (pazar) ----
async function adetSec(enCok, fiyat) {
  if (enCok <= 0) return 0;
  const s = [1, 5, 10, 25, 99].filter((n) => n <= enCok);
  const i = await G.secim([...s.map((n) => `×${n}  ${n * fiyat}`), 'VAZGEÇ']);
  return i < s.length ? s[i] : 0;
}
export async function bedesten(mallar) {
  const d = D();
  for (;;) {
    const c = await G.sor('Hoş geldin yiğit! Ne alırsın?', ['AL', 'SAT', 'ÇIK']);
    if (c === 2) { await G.soyle('Yine bekleriz! Yolun açık olsun.'); return; }
    if (c === 0) {
      for (;;) {
        const i = await G.secim([...mallar.map((m) => `${ESYA[m].ad} ${ESYA[m].fiyat}`), 'VAZGEÇ']);
        if (i >= mallar.length) break;
        const id = mallar[i];
        const n = await adetSec(Math.floor(d.akce / ESYA[id].fiyat), ESYA[id].fiyat);
        if (n <= 0) { if (d.akce < ESYA[id].fiyat) await G.soyle('Akçen yetmiyor!'); continue; }
        const e = await G.sor(`${n} ${ESYA[id].ad}, ${n * ESYA[id].fiyat} akçe tutar. Olur mu?`, ['EVET', 'HAYIR']);
        if (e === 0) { d.akce -= n * ESYA[id].fiyat; esyaEkle(id, n); SES.esya(); await G.soyle('Al bakalım, hayrını gör!'); }
      }
    } else {
      const ids = Object.keys(d.heybe).filter((k) => !ESYA[k].anahtar);
      if (!ids.length) { await G.soyle('Satacak bir şeyin yok.'); continue; }
      const i = await G.secim([...ids.map((k) => `${ESYA[k].ad} ×${d.heybe[k]}`), 'VAZGEÇ']);
      if (i >= ids.length) continue;
      const id = ids[i], f = Math.floor(ESYA[id].fiyat / 2);
      const n = await adetSec(d.heybe[id], f);
      if (n <= 0) continue;
      const e = await G.sor(`${n * f} akçe veririm. Olur mu?`, ['EVET', 'HAYIR']);
      if (e === 0) { d.akce += n * f; for (let k = 0; k < n; k++) esyaKullan(id); SES.esya(); }
    }
  }
}

// ---- AĞIL SANDIĞI (klasik kurallar ve cümleler) ----
export async function agil() {
  const d = D();
  await G.soyle('Ağıl sandığını açtın. Buradan obadaki ağıla haber salınır.');
  for (;;) {
    const c = await G.sor('Ne yapılsın?', ['YOLDAŞ AL', 'YOLDAŞ BIRAK', 'KAPAT']);
    if (c === 2) return;
    if (c === 0) {
      if (!d.agil.length) { await G.soyle('Ağılda yoldaş yok.'); continue; }
      if (d.takim.length >= 6) { await G.soyle('Takımın dolu! Önce bir yoldaş bırak.'); continue; }
      const l = d.agil.slice(0, 12);
      const i = await G.secim([...l.map((m) => `${YARATIK[m.id].ad} ${M().sv} ${m.lv}`), 'VAZGEÇ']);
      if (i >= l.length) continue;
      const m = d.agil.splice(i, 1)[0]; d.takim.push(m); SES.esya();
      await G.soyle(`${YARATIK[m.id].ad} takımına katıldı!`); kaydet();
    } else {
      if (d.takim.length <= 1) { await G.soyle('Son yoldaşını bırakamazsın!'); continue; }
      const i = await takimSec({ baslik: 'Kim ağıla gitsin?', iptal: true });
      if (i < 0) continue;
      if (d.takim.filter((m, j) => j !== i && m.can > 0).length === 0) { await G.soyle('Ayakta bir yoldaşın kalmalı!'); continue; }
      const m = d.takim.splice(i, 1)[0]; d.agil.unshift(m); SES.esya();
      await G.soyle(`${YARATIK[m.id].ad} ağıla gönderildi.`); kaydet();
    }
  }
}
export function kucukIkon() {}
