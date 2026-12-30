// Menüler: Start menüsü, yoldaş takımı, özet, heybe, Bitig, yiğit kartı, bedesten
import { G, GIRIS } from './motor.js';
import { GW, GH, kutu, yaz, yazSig, ok, sar, kalip, kisiKalip, kagit, resimAlti, ustYazi } from './grafik.js';
import { YARATIK, HAMLE, TIP, ESYA, BITIG_SIRA, xpSeviye, ogrenebilir } from './veri.js';
import { D, kaydet, esyaKullan, esyaEkle } from './durum.js';
import { SES } from './ses.js';
import { canCubugu, esyaUygula, hamleOgret, donustur } from './savas.js';
import * as C from './cizimler.js';
import { W } from './dunya.js';
import { ayarlar } from './rehber.js';
import { Baslik } from './baslik.js';

const yukariAsagi = (i, n) => {
  if (GIRIS.basildi.yukari) { SES.tik(); return (i + n - 1) % n; }
  if (GIRIS.basildi.asagi) { SES.tik(); return (i + 1) % n; }
  return i;
};
function sahne(ozellik) { const s = { opak: true, ...ozellik }; G.ekle(s); return s; }
const kapat = (s) => G.cikar(s);
function tipRozet(ctx, t, x, y) { const T = TIP[t]; ctx.fillStyle = T.renk; ctx.fillRect(x, y, 40, 10); yaz(ctx, T.ad, x + 20, y + 2, ustYazi(T.renk), 6, 'center'); }
export function kucukIkon(ctx, id, x, y, boy = 16) {
  const im = kalip('y_' + id, YARATIK[id].c, YARATIK[id].r);
  const s = boy / Math.max(im.width, im.height), p = boy * 0.05;
  resimAlti(ctx, x - p, y - p, boy + p * 2, boy + p * 2);
  ctx.drawImage(im, x + (boy - im.width * s) / 2, y + (boy - im.height * s) / 2, im.width * s, im.height * s);
}

// ---- YOLDAŞ TAKIMI ----
// ayar.baslik, ayar.iptal, ayar.yonet (Start menüsünden: özet / sırala)
export function takimSec(ayar = {}) {
  return new Promise((bitti) => {
    let i = 0, tasinan = -1;
    const s = sahne({
      guncelle() {
        const t = D().takim;
        i = yukariAsagi(i, t.length);
        if (GIRIS.basildi.b && (ayar.iptal !== false)) { SES.tik(); if (tasinan >= 0) { tasinan = -1; return; } kapat(s); bitti(-1); return; }
        if (!GIRIS.basildi.a) return;
        SES.tik();
        if (tasinan >= 0) { const x = t[tasinan]; t[tasinan] = t[i]; t[i] = x; tasinan = -1; return; }
        if (ayar.ayaktaGerek && t[i].can <= 0) { G.soyle('Bayılan yoldaş savaşamaz!'); return; }
        if (!ayar.yonet) { kapat(s); bitti(i); return; }
        G.secim(['ÖZET', 'SIRALA', 'VAZGEÇ'], GW - 80, GH - 50 - 60).then((c) => {
          if (c === 0) ozet(t[i]);
          else if (c === 1) tasinan = i;
        });
      },
      ciz(ctx) {
        kagit(ctx);
        D().takim.forEach((m, j) => {
          const y = 4 + j * 28;
          if (j === tasinan) kagit(ctx, 4, y, GW - 8, 26, 'vurgu');
          kucukIkon(ctx, m.id, 18, y + 4, 18);
          yazSig(ctx, YARATIK[m.id].ad, 42, y + 3, m.durum ? 112 : 156, m.can > 0 ? 'murekkep' : 'soluk');
          yaz(ctx, ':S' + m.lv, 232, y + 3, 'murekkep', 8, 'right');
          canCubugu(ctx, 42, y + 18, 110, m.can / m.maxCan);
          yaz(ctx, `${m.can}/${m.maxCan}`, 232, y + 16, 'murekkep', 7, 'right');
          if (m.durum) yaz(ctx, { uyku: 'UYK', zehir: 'ZHR', felc: 'FLÇ', yanik: 'YNK', donma: 'DNM' }[m.durum], 160, y + 3, 'mor', 7);
        });
        ok(ctx, 6, 8 + i * 28);
        kutu(ctx, 0, GH - 34, GW, 34);
        yaz(ctx, tasinan >= 0 ? 'Nereye taşınsın?' : ayar.baslik || 'Bir yoldaş seç.', 10, GH - 22);
      },
    });
  });
}

// ---- ÖZET ----
export function ozet(m) {
  return new Promise((bitti) => {
    const s = sahne({
      guncelle() { if (GIRIS.basildi.a || GIRIS.basildi.b) { SES.tik(); kapat(s); bitti(); } },
      ciz(ctx) {
        kagit(ctx);
        const Y = YARATIK[m.id];
        kutu(ctx, 4, 4, 80, 80);
        kucukIkon(ctx, m.id, 12, 12, 64);
        yaz(ctx, `No.${String(Y.no).padStart(3, '0')}`, 92, 8, 'soluk');
        yaz(ctx, Y.ad, 92, 22);
        yaz(ctx, `:S${m.lv}`, 92, 36);
        Y.t.forEach((t, i) => tipRozet(ctx, t, 92 + i * 44, 50));
        canCubugu(ctx, 92, 70, 90, m.can / m.maxCan);
        yaz(ctx, `${m.can}/${m.maxCan}`, 236, 68, 'murekkep', 7, 'right');
        kutu(ctx, 4, 88, 108, 70);
        [['SALDIRI', m.atk], ['SAVUNMA', m.def], ['ÖZEL', m.ozel], ['HIZ', m.hiz]].forEach(([a, v], i) => { yaz(ctx, a, 10, 94 + i * 11, 'murekkep', 7); yaz(ctx, String(v), 106, 94 + i * 11, 'murekkep', 7, 'right'); });
        yaz(ctx, 'SONRAKİ SV.', 10, 138, 'soluk', 6); yaz(ctx, String(Math.max(0, xpSeviye(m.lv + 1) - m.xp)), 106, 146, 'murekkep', 7, 'right');
        kutu(ctx, 116, 88, 120, 70);
        m.hamle.forEach((h, i) => { yaz(ctx, HAMLE[h.id].ad, 122, 94 + i * 15, 'murekkep', 7); yaz(ctx, `${h.pp}/${HAMLE[h.id].pp}`, 230, 102 + i * 15, 'soluk', 6, 'right'); });
        kutu(ctx, 0, 162, GW, 62);
        { const l = sar(Y.b, 29); if (l.length <= 4) l.forEach((sl, i) => yaz(ctx, sl, 8, 170 + i * 12, 'murekkep', 7)); else sar(Y.b, 34).slice(0, 5).forEach((sl, i) => yaz(ctx, sl, 8, 168 + i * 10, 'murekkep', 6)); }
      },
    });
  });
}

// ---- HEYBE ----
export function heybeAc(ayar = {}) {
  return new Promise((bitti) => {
    let i = 0, ust = 0;
    const SATIR = 9;   // kutuya sığan satır; çanta dolunca liste kayar, yazı sahnenin üstüne taşmaz
    const liste = () => [...Object.keys(D().heybe).filter((k) => !ayar.savasta || ESYA[k].savasta), null];
    const s = sahne({
      opak: false,
      guncelle() {
        const l = liste();
        i = Math.min(i, l.length - 1);
        i = yukariAsagi(i, l.length);
        if (i < ust) ust = i; if (i >= ust + SATIR) ust = i - SATIR + 1;
        if (GIRIS.basildi.b) { SES.tik(); kapat(s); bitti(null); return; }
        if (!GIRIS.basildi.a) return;
        SES.tik();
        const id = l[i];
        if (!id) { kapat(s); bitti(null); return; }
        if (ayar.savasta) { kapat(s); bitti(id); return; }
        // dünyada kullanma
        if (ESYA[id].kement) { G.soyle('Kement yalnız yabani yoldaşa karşı savaşta atılır.'); return; }
        if (ESYA[id].binek) { kapat(s); bitti(null); if (W.aktif) { W.aktif.menuKapat = true; W.aktif.binekDegis(); } return; }
        if (ESYA[id].olta) { kapat(s); bitti(null); W.aktif && W.aktif.kilit === true && (W.aktif.oltaBekle = true); return; }
        if (ESYA[id].ucus) { kapat(s); bitti(null); W.aktif && W.aktif.kilit === true && (W.aktif.ucusBekle = true); return; }
        if (ESYA[id].anahtar) { G.soyle(ESYA[id].a); return; }
        if (ESYA[id].tasi) {
          takimSec({ baslik: `${ESYA[id].ad} kime?`, iptal: true }).then(async (k) => {
            if (k < 0) return;
            const m = D().takim[k], hedef = YARATIK[m.id].tas && YARATIK[m.id].tas[id];
            if (!hedef) { await G.soyle('Bir şey olmadı.'); return; }
            esyaKullan(id); await donustur(m, hedef); kaydet();
          });
          return;
        }
        if (ESYA[id].ogret) {
          const h = ESYA[id].ogret;
          takimSec({ baslik: `${HAMLE[h].ad} kime öğretilsin?`, iptal: true }).then(async (k) => {
            if (k < 0) return;
            const m = D().takim[k];
            if (!ogrenebilir(m, h)) { await G.soyle(`${YARATIK[m.id].ad} bunu öğrenemez.`); return; }
            if (m.hamle.some((x) => x.id === h)) { await G.soyle(`${YARATIK[m.id].ad} bunu zaten biliyor.`); return; }
            const once = m.hamle.map((x) => x.id).join();
            await hamleOgret(m, h, (t) => G.soyle(t));
            if (m.hamle.map((x) => x.id).join() !== once) { esyaKullan(id); kaydet(); }
          });
          return;
        }
        takimSec({ baslik: `${ESYA[id].ad} kime?`, iptal: true }).then((k) => {
          if (k < 0) return;
          const msg = esyaUygula(id, D().takim[k]);
          if (!msg) { G.soyle('Bir etkisi olmaz.'); return; }
          esyaKullan(id); G.soyle(msg);
        });
      },
      ciz(ctx) {
        const l = liste();
        kutu(ctx, 32, 8, 208, 150);
        l.slice(ust, ust + SATIR).forEach((id, j) => {
          yazSig(ctx, id ? ESYA[id].ad : 'KAPAT', 52, 15.5 + j * 16, 148);
          if (id) yaz(ctx, '×' + D().heybe[id], 230, 15.5 + j * 16, 'murekkep', 8, 'right');
        });
        ok(ctx, 42, 15.5 + (i - ust) * 16);
        kutu(ctx, 0, GH - 50, GW, 50);
        const id = l[i];
        sar(id ? ESYA[id].a : 'Heybeyi kapat.', 26).slice(0, 2).forEach((sl, j) => yaz(ctx, sl, 10, GH - 38 + j * 16));
      },
    });
  });
}

// ---- BİTİG ----
export function bitigAc() {
  return new Promise((bitti) => {
    let i = 0, ust = 0;
    const s = sahne({
      guncelle() {
        const n = BITIG_SIRA.length;
        i = yukariAsagi(i, n);
        if (GIRIS.basildi.sol) i = Math.max(0, i - 8);
        if (GIRIS.basildi.sag) i = Math.min(n - 1, i + 8);
        if (i < ust) ust = i; if (i > ust + 8) ust = i - 8;
        if (GIRIS.basildi.b) { SES.tik(); kapat(s); bitti(); return; }
        if (GIRIS.basildi.a) {
          const id = BITIG_SIRA[i];
          if (D().bitig.gorulen[id]) { SES.tik(); bitigSayfa(id); }
        }
      },
      ciz(ctx) {
        kagit(ctx);
        ctx.fillStyle = '#a8322a'; ctx.fillRect(0, 0, GW, 24);
        yaz(ctx, 'BİTİG', 10, 8, '#f6d37a');
        const g = Object.keys(D().bitig.gorulen).length, y = Object.keys(D().bitig.yakalanan).length;
        yaz(ctx, `GÖRÜLEN ${g}  YOLDAŞ ${y}`, 232, 9, '#f3e6c8', 6, 'right');
        for (let j = 0; j < 9; j++) {
          const k = ust + j; if (k >= BITIG_SIRA.length) break;
          const id = BITIG_SIRA[k], Y = YARATIK[id], gorul = D().bitig.gorulen[id];
          const yy = 30 + j * 20;
          yaz(ctx, String(Y.no).padStart(3, '0'), 22, yy + 5, 'soluk', 7);
          if (D().bitig.yakalanan[id]) { ctx.drawImage(kalip('tamgaK', C.TAMGA), 52, yy + 4); }
          if (gorul) kucukIkon(ctx, id, 64, yy, 16);
          yazSig(ctx, gorul ? Y.ad : '----------', 86, yy + 5, 140);
        }
        ok(ctx, 10, 35 + (i - ust) * 20);
      },
    });
  });
}
function bitigSayfa(id) {
  return new Promise((bitti) => {
    const s = sahne({
      guncelle() { if (GIRIS.basildi.a || GIRIS.basildi.b) { SES.tik(); kapat(s); bitti(); } },
      ciz(ctx) {
        kagit(ctx);
        const Y = YARATIK[id], yak = D().bitig.yakalanan[id];
        kutu(ctx, 8, 8, 96, 96);
        kucukIkon(ctx, id, 16, 16, 80);
        yaz(ctx, `No.${String(Y.no).padStart(3, '0')}`, 112, 14, 'soluk');
        yazSig(ctx, Y.ad, 112, 30, 122);
        Y.t.forEach((t, k) => tipRozet(ctx, t, 112 + k * 44, 46));
        yaz(ctx, yak ? 'YOLDAŞIN' : 'GÖRÜLDÜ', 112, 66, yak ? 'yesil' : 'soluk', 7);
        kutu(ctx, 0, 112, GW, 112);
        sar(yak ? Y.b : 'Daha yakından tanımak için yoldaş edinmelisin.', 26).forEach((sl, k) => yaz(ctx, sl, 10, 124 + k * 16));
      },
    });
  });
}

// ---- YİĞİT KARTI ----
function kartAc() {
  return new Promise((bitti) => {
    const s = sahne({
      guncelle() { if (GIRIS.basildi.a || GIRIS.basildi.b) { SES.tik(); kapat(s); bitti(); } },
      ciz(ctx) {
        kagit(ctx);
        const d = D();
        kutu(ctx, 8, 8, GW - 16, 120);
        yaz(ctx, 'YİĞİT KARTI', 18, 18, 'kirmizi');
        yaz(ctx, `AD: ${d.ad}`, 18, 40);
        yaz(ctx, `AKÇE: ${d.akce}`, 18, 58);
        yaz(ctx, `BİTİG: ${Object.keys(d.bitig.yakalanan).length}`, 18, 76);
        const dk = Math.floor(d.sure / 60);
        yaz(ctx, `SÜRE: ${Math.floor(dk / 60)}:${String(dk % 60).padStart(2, '0')}`, 18, 94);
        const im = kisiKalip(d.kisi, 'asagi');
        ctx.drawImage(im, 172, 30, im.width * 4, im.height * 4);
        kutu(ctx, 8, 136, GW - 16, 80);
        yaz(ctx, 'TAMGALAR', 18, 146, 'kirmizi');
        for (let k = 0; k < 8; k++) {
          const x = 22 + (k % 4) * 52, y = 164 + (k >> 2) * 26;
          if (d.tamgalar[k]) ctx.drawImage(kalip('tamga', C.TAMGA), x, y, 21, 21);
          else { ctx.strokeStyle = '#c8b890'; ctx.strokeRect(x + 0.5, y + 0.5, 20, 20); }
        }
      },
    });
  });
}

// ---- START MENÜSÜ ----
// ---- YOL: sıradaki hedef (oyuncu yolunu kaybetmesin) ----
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

// İlk adımlar şeridi (G158, Testers Community Ara 2026): ilk tamgaya kadar dünyada kısa hedef
export function kisaHedef() {
  const d = D(), n = d.tamgalar.filter(Boolean).length;
  if (n > 0) return null;
  return !d.bayrak.yoldas ? "HEDEF: DEDE KORKUT'UN OTAĞI" : "HEDEF: ORHUN OBASI, BASAT'I YEN";
}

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
    sec.push(['AYARLAR', ayarlar]);
    sec.push(['ANA MENÜ', 'ana']);
    sec.push(['KAPAT', null]);
    const i = await G.secim(sec.map((s) => s[0]), GW - 100, 0, true, true);
    const f = sec[i][1];
    if (!f) return;
    if (f === 'ana') { /* G128: oyundan ana menüye dönüş; önce kaydedilir */
      const e = await G.sor('Oyun kaydedilip ana menüye dönülsün mü?', ['EVET', 'HAYIR']);
      if (e !== 0) continue;
      kaydet(); SES.tik();
      await G.karart(0.08); G.degistir(new Baslik()); await G.ac(0.08);
      return;
    }
    await f();
    if (W.aktif && (W.aktif.oltaBekle || W.aktif.ucusBekle || W.aktif.menuKapat)) { if (W.aktif.menuKapat) W.aktif.menuKapat = false; return; }
  }
}

// ---- BEDESTEN ----
export async function bedesten(mallar) {
  const d = D();
  for (;;) {
    const c = await G.sor('Hoş geldin yiğit! Ne alırsın?', ['AL', 'SAT', 'ÇIK']);
    if (c === 2) { await G.soyle('Yine bekleriz! Yolun açık olsun.'); return; }
    if (c === 0) {
      for (;;) {
        const i = await G.secim([...mallar.map((m) => `${ESYA[m].ad} ${ESYA[m].fiyat}`), 'VAZGEÇ'], 0, 0);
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
      const i = await G.secim([...ids.map((k) => `${ESYA[k].ad} ×${d.heybe[k]}`), 'VAZGEÇ'], 0, 0);
      if (i >= ids.length) continue;
      const id = ids[i], f = Math.floor(ESYA[id].fiyat / 2);
      const n = await adetSec(d.heybe[id], f);
      if (n <= 0) continue;
      const e = await G.sor(`${n * f} akçe veririm. Olur mu?`, ['EVET', 'HAYIR']);
      if (e === 0) { d.akce += n * f; for (let k = 0; k < n; k++) esyaKullan(id); SES.esya(); }
    }
  }
}
function adetSec(enCok, fiyat) {
  return new Promise((bitti) => {
    if (enCok <= 0) { bitti(0); return; }
    let n = 1;
    const s = sahne({
      opak: false,
      guncelle() {
        if (GIRIS.basildi.yukari) { n = n >= Math.min(99, enCok) ? 1 : n + 1; SES.tik(); }
        if (GIRIS.basildi.asagi) { n = n <= 1 ? Math.min(99, enCok) : n - 1; SES.tik(); }
        if (GIRIS.basildi.sag) { n = Math.min(Math.min(99, enCok), n + 10); SES.tik(); }
        if (GIRIS.basildi.sol) { n = Math.max(1, n - 10); SES.tik(); }
        if (GIRIS.basildi.a) { SES.tik(); kapat(s); bitti(n); }
        if (GIRIS.basildi.b) { SES.tik(); kapat(s); bitti(0); }
      },
      ciz(ctx) {
        kutu(ctx, 112, 136, 128, 36);
        yaz(ctx, `×${String(n).padStart(2, '0')}`, 122, 150);
        yaz(ctx, `${n * fiyat}`, 232, 150, 'murekkep', 8, 'right');
        kutu(ctx, 0, GH - 50, 112, 50);
        yaz(ctx, `AKÇE`, 10, GH - 38, 'soluk'); yaz(ctx, `${D().akce}`, 10, GH - 22);
      },
    });
  });
}

// ---- AĞIL SANDIĞI (takım dolunca yoldaşlar burada bekler) ----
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
      const i = await G.secim([...l.map((m) => `${YARATIK[m.id].ad} :S${m.lv}`), 'VAZGEÇ'], 0, 0);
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
