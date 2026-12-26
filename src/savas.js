// Sıra tabanlı dövüş: hamleler, tip üstünlüğü, kementle yakalama, deneyim, yeni hamle ve dönüşüm
import { G, GIRIS } from './motor.js';
import { GW, GH, GH0, GHR, kutu, yaz, yazSig, ok, sar, kalip, kisiKalip, kagit, resimAlti, ustYazi, koyudaRenk } from './grafik.js';
import { HARITA } from './haritalar.js';
import { savasZemini, savasBolgesi } from './cizim/savaszemin.js';
import { YARATIK, HAMLE, TIP, ESYA, etki, hesapla, xpSeviye, yeniYoldas, OZEL_TIP } from './veri.js';
import { D, gor, yakala, esyaKullan, ayakta } from './durum.js';
import { SES, muzik, vox } from './ses.js';
import { takimSec, heybeAc } from './menuler.js';

const kademe = (k) => (k >= 0 ? (2 + k) / 2 : 2 / (2 - k));
const etkinHiz = (m, K) => m.hiz * kademe(K.hiz) * (m.durum === 'felc' ? 0.25 : 1);
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

export function savas(ayar) { return new Promise((r) => G.ekle(new Savas(ayar, r))); }

class Savas {
  constructor(ayar, bitti) {
    this.opak = true; this.ayar = ayar; this.bitti = bitti;
    this.mesaj = ''; this.harf = 0; this.mod = null; this.secili = 0; this.hamleSecili = 0;
    this.dusmanTakim = ayar.yabani ? [yeniYoldas(ayar.yabani.id, ayar.yabani.lv)] : ayar.egitici.takim.map(([id, lv, hm]) => { const m = yeniYoldas(id, lv); if (hm) m.hamle = hm.map((x) => ({ id: x, pp: HAMLE[x].pp })); return m; });
    this.di = 0; this.biz = ayakta()[0];
    this.dg = { gor: 0, sars: 0, yanip: 0, kucul: 1, kement: null };
    this.bg = { gor: 0, sars: 0, yanip: 0, kucul: 1 };
    this.ekCan = { d: this.dusman.can, b: this.biz.can };
    this.egiticiX = null; this.kacis = 0; this.katilan = new Set([this.biz]);
    this.anim = 0;
    this.bolge = savasBolgesi(HARITA[D().harita], D().harita); this.ustDoldurur = true;   // manzara üst şeridi de doldurur
  }
  gir() { this.akis().catch((e) => { console.error(e); this.bitir('kacti'); }); }
  get dusman() { return this.dusmanTakim[this.di]; }
  dAd() { return (this.ayar.yabani ? 'Yabani ' : 'Rakip ') + YARATIK[this.dusman.id].ad; }
  bAd() { return YARATIK[this.biz.id].ad; }
  adOf(m) { return m === this.biz ? this.bAd() : this.dAd(); }

  // ---- yardımcı beklemeler ----
  yazB(metin, sure = 70) {
    return new Promise((r) => { this.mesaj = metin; this.harf = 0; this.mesajR = r; this.mesajSure = sure; this.mesajSay = 0; });
  }
  bekle(n) { return new Promise((r) => { this.beklemeN = n; this.beklemeR = r; }); }
  canAnim(m, yeni) { m.can = Math.max(0, Math.min(m.maxCan, yeni)); return new Promise((r) => { this.canR = r; }); }
  menu(mod) { this.mod = mod; return new Promise((r) => (this.menuR = r)); }

  guncelle() {
    this.anim++;
    // HP çubuğu animasyonu
    let canBitti = true;
    for (const [k, m] of [['d', this.dusman], ['b', this.biz]]) {
      if (!m) continue;
      if (Math.abs(this.ekCan[k] - m.can) > 0.01) { canBitti = false; const f = m.can - this.ekCan[k]; this.ekCan[k] += Math.sign(f) * Math.min(Math.abs(f), Math.max(0.25, m.maxCan / 48)); }
    }
    if (canBitti && this.canR) { const r = this.canR; this.canR = null; r(); }
    for (const g of [this.dg, this.bg]) { if (g.sars > 0) g.sars--; if (g.yanip > 0) g.yanip--; }
    if (this.beklemeR && --this.beklemeN <= 0) { const r = this.beklemeR; this.beklemeR = null; r(); }
    // mesaj
    if (this.mesajR) {
      if (this.harf < this.mesaj.length) this.harf += GIRIS.tutuluyor.a ? 4 : 1.5;
      else if (++this.mesajSay > this.mesajSure || GIRIS.basildi.a || GIRIS.basildi.b) { const r = this.mesajR; this.mesajR = null; r(); }
      return;
    }
    if (this.mod === 'ana') {
      if (GIRIS.basildi.yukari || GIRIS.basildi.asagi) { this.secili ^= 2; SES.tik(); }
      if (GIRIS.basildi.sol || GIRIS.basildi.sag) { this.secili ^= 1; SES.tik(); }
      if (GIRIS.basildi.a) { SES.tik(); this.mod = null; this.menuR(this.secili); }
    } else if (this.mod === 'hamle') {
      const n = this.biz.hamle.length;
      if (this.hamleSecili >= n) this.hamleSecili = 0; // yoldaş değişince imleç eski yoldaşın hamlesinde kalmasın
      if (GIRIS.basildi.yukari) { this.hamleSecili = (this.hamleSecili + n - 1) % n; SES.tik(); }
      if (GIRIS.basildi.asagi) { this.hamleSecili = (this.hamleSecili + 1) % n; SES.tik(); }
      if (GIRIS.basildi.a) { SES.tik(); this.mod = null; this.menuR(this.hamleSecili); }
      if (GIRIS.basildi.b) { SES.tik(); this.mod = null; this.menuR(-1); }
    }
  }

  // ---- SÜREK AVI: kendi yoldaşın yok; kement, yem ve taşla avlanırsın ----
  async surekAkis() {
    const d = D(), m = this.dusman, Y = YARATIK[m.id];
    muzik('savas'); gor(m.id);
    SES.karsilasma(); setTimeout(() => vox('karsilasma'), 900); this.dg.gor = 1; this.surekMod = true;
    await this.bekle(20);
    await this.yazB(`Yabani ${Y.ad} çıktı!`);
    let kizgin = 0, yiyor = 0;
    for (;;) {
      this.mesaj = `KEMENT ×${d.surek ? d.surek.kement : 0}`; this.harf = 99;
      const s = await this.menu('ana');
      if (s === 0) {
        if (!d.surek || d.surek.kement <= 0) { await this.yazB('Sürek kementin kalmadı!', 50); return this.bitir('kacti'); }
        d.surek.kement--;
        const carpan = kizgin > 0 ? 2 : yiyor > 0 ? 0.5 : 1;
        if (await this.kementAt(carpan, 'surek')) return;
      } else if (s === 1) {
        await this.yazB(`${d.ad} yem attı!`, 35); await this.yazB(`${Y.ad} yemi yiyor!`, 40);
        yiyor = 1 + Math.floor(Math.random() * 5); kizgin = 0;
      } else if (s === 2) {
        await this.yazB(`${d.ad} taş attı!`, 35); this.dg.sars = 12; SES.carp(false); await this.yazB(`${Y.ad} öfkelendi!`, 40);
        kizgin = 1 + Math.floor(Math.random() * 5); yiyor = 0;
      } else { SES.basamak(); await this.yazB('Sıvıştın!', 40); return this.bitir('kacti'); }
      // kaçış
      let kac = Math.min(255, m.hiz * 2) / 256;
      if (kizgin > 0) { kac *= 2; kizgin--; } else if (yiyor > 0) { kac /= 4; yiyor--; }
      if (Math.random() < kac) { await this.yazB(`Yabani ${Y.ad} kaçtı!`, 50); return this.bitir('kacti'); }
      if (!d.surek || d.surek.kement <= 0) { await this.yazB('Sürek kementin bitti!', 50); return this.bitir('kacti'); }
    }
  }

  // ---- AKIŞ ----
  async akis() {
    const d = D();
    if (this.ayar.surek) return this.surekAkis();
    muzik(this.ayar.egitici ? (this.ayar.egitici.tamga ? 'tamga' : 'savas') : 'savas');
    gor(this.dusman.id);
    this.dg.gor = 0; this.bg.gor = 0;
    if (this.ayar.egitici) {
      this.egiticiX = 0;
      await this.bekle(25);
      await this.yazB(`${this.ayar.egitici.ad} seninle savaşmak istiyor!`);
      this.egiticiX = 1; this.cikisT = this.anim; await this.bekle(15);
      await this.yazB(`${this.ayar.egitici.ad}, ${YARATIK[this.dusman.id].ad} çıkardı!`, 40);
      this.dg.gor = 1;
    } else {
      SES.karsilasma();
      this.dg.gor = 1;
      await this.bekle(20);
      await this.yazB(`Yabani ${YARATIK[this.dusman.id].ad} çıktı!`);
    }
    await this.yazB(`Haydi ${this.bAd()}!`, 35);
    this.bg.gor = 1; this.ekCan.b = this.biz.can;
    this.bizK = { atk: 0, def: 0, hiz: 0 }; this.dK = { atk: 0, def: 0, hiz: 0 };

    for (;;) {
      // Oyuncunun seçimi
      this.mesaj = `${this.bAd()} ne yapsın?`; this.harf = 99;
      const s = await this.menu('ana');
      let eylem = null;
      if (s === 0) {
        if (!this.biz.hamle.some((h) => h.pp > 0)) eylem = { tur: 'hamle', h: { id: 'carp', pp: 99 } };
        else {
          const hi = await this.menu('hamle');
          if (hi < 0) continue;
          const h = this.biz.hamle[hi];
          if (h.pp <= 0) { await this.yazB('Bu hamlenin gücü kalmadı!', 50); continue; }
          eylem = { tur: 'hamle', h };
        }
      } else if (s === 1) {
        const id = await heybeAc({ savasta: true });
        if (!id) continue;
        const e = ESYA[id];
        if (e.kement) {
          if (this.ayar.egitici) { await this.yazB('Başkasının yoldaşına kement atılmaz!', 60); continue; }
          if (this.ayar.yakalanamaz) { await this.yazB('Bir ruh kementle yakalanmaz!', 60); continue; }
          esyaKullan(id);
          const sonuc = await this.kementAt(e.kement, id);
          if (sonuc) return;
          eylem = { tur: 'bos' };
        } else {
          const i = await takimSec({ baslik: 'Kime kullanılsın?', iptal: true });
          if (i < 0) continue;
          const m = d.takim[i];
          const mesaj = esyaUygula(id, m);
          if (!mesaj) { await this.yazB('Bir etkisi olmaz.', 45); continue; }
          esyaKullan(id);
          if (m === this.biz) await this.canAnim(m, m.can);
          await this.yazB(mesaj, 50);
          eylem = { tur: 'bos' };
        }
      } else if (s === 2) {
        const i = await takimSec({ baslik: 'Kim çıksın?', iptal: true });
        if (i < 0) continue;
        const m = d.takim[i];
        if (m === this.biz) { await this.yazB(`${this.bAd()} zaten savaşta!`, 45); continue; }
        if (m.can <= 0) { await this.yazB('Bayılan yoldaş savaşamaz!', 45); continue; }
        await this.degis(m);
        eylem = { tur: 'bos' };
      } else {
        if (this.ayar.egitici) { await this.yazB('Savaştan kaçılmaz! Töre bunu yasaklar.', 60); continue; }
        this.kacis++;
        const p = this.biz.hiz >= this.dusman.hiz ? 1 : (this.biz.hiz * 32 / Math.max(1, (this.dusman.hiz / 4)) + 30 * this.kacis) / 256;
        if (Math.random() < p) { SES.basamak(); await this.yazB('Sıvıştın!', 40); return this.bitir('kacti'); }
        await this.yazB('Kaçamadın!', 40);
        eylem = { tur: 'bos' };
      }

      // Düşmanın seçimi ve sıra
      const dh = this.dusmanSec();
      const bizOnce = eylem.tur !== 'hamle' || (eylem.h.id !== 'carp' && HAMLE[eylem.h.id].once) ||
        (!HAMLE[dh.id].once && (etkinHiz(this.biz, this.bizK) > etkinHiz(this.dusman, this.dK) || (etkinHiz(this.biz, this.bizK) === etkinHiz(this.dusman, this.dK) && Math.random() < 0.5)));
      const sira = bizOnce ? ['b', 'd'] : ['d', 'b'];
      for (const k of sira) {
        if (k === 'b' && eylem.tur === 'hamle') { if (await this.saldir(this.biz, this.dusman, eylem.h)) break; }
        if (k === 'd') { if (await this.saldir(this.dusman, this.biz, dh)) break; }
      }
      // Tur sonu zehir
      for (const m of [this.biz, this.dusman]) {
        if (m.can > 0 && (m.durum === 'zehir' || m.durum === 'yanik')) {
          await this.yazB(`${this.adOf(m)} ${m.durum === 'zehir' ? 'zehirden' : 'yanıktan'} acı çekiyor!`, 40);
          (m === this.biz ? this.bg : this.dg).yanip = 20;
          await this.canAnim(m, m.can - Math.max(1, Math.floor(m.maxCan / 16)));
        }
      }
      // Bayılmalar
      if (this.dusman.can <= 0) { if (await this.dusmanBayildi()) return; }
      if (this.biz.can <= 0) { if (await this.bizBayildi()) return; }
    }
  }

  dusmanSec() {
    const ok = this.dusman.hamle.filter((h) => h.pp > 0);
    if (!ok.length) return { id: 'carp', pp: 99 };
    let en = null, enP = -1;
    for (const h of ok) {
      const H = HAMLE[h.id];
      let p = H.guc ? H.guc * etki(H.tip, YARATIK[this.biz.id].t) * (YARATIK[this.dusman.id].t.includes(H.tip) ? 1.5 : 1) : 35;
      if (H.etki && H.etki.sifa && this.dusman.can > this.dusman.maxCan * 0.5) p = 0;
      if (H.etki && ((H.etki.dAtk && this.bizK.atk <= -2) || (H.etki.dDef && this.bizK.def <= -2) || (H.etki.kDef && this.dK.def >= 2) || (H.etki.kAtk && this.dK.atk >= 2) || (H.etki.uyku && this.biz.durum) || ((H.etki.felc === 1 || H.etki.yanik === 1) && this.biz.durum) || (H.etki.sersem === 1 && this.biz.sersem > 0) || (H.etki.dHiz && this.bizK.hiz <= -2))) p = 5;
      p *= 0.6 + Math.random() * 0.8;
      if (p > enP) { enP = p; en = h; }
    }
    return en;
  }

  // Saldırı; savaş bittiyse/biri bayıldıysa true
  async saldir(s, h, hm) {
    if (s.can <= 0) return false;
    const sBiz = s === this.biz;
    const sK = sBiz ? this.bizK : this.dK, hK = sBiz ? this.dK : this.bizK;
    const H = HAMLE[hm.id];
    if (s.durum === 'uyku') {
      if (--s.uyku <= 0) { s.durum = null; await this.yazB(`${this.adOf(s)} uyandı!`, 40); }
      else { await this.yazB(`${this.adOf(s)} derin uykuda...`, 40); return false; }
    }
    if (s.durum === 'donma') {
      if (Math.random() < 0.1) { s.durum = null; await this.yazB(`${this.adOf(s)} çözüldü!`, 40); }
      else { await this.yazB(`${this.adOf(s)} donmuş, kıpırdayamıyor!`, 40); return false; }
    }
    if (s.durum === 'felc' && Math.random() < 0.25) { await this.yazB(`${this.adOf(s)} felç! Kıpırdayamıyor!`, 40); return false; }
    if (s.sersem > 0) {
      s.sersem--;
      if (s.sersem <= 0) await this.yazB(`${this.adOf(s)} kendine geldi!`, 35);
      else {
        await this.yazB(`${this.adOf(s)} sersemlemiş!`, 30);
        if (Math.random() < 0.5) {
          const z = Math.max(1, Math.floor(Math.floor(Math.floor((2 * s.lv) / 5 + 2) * 40 * s.atk / s.def) / 50) + 2);
          await this.yazB('Şaşırıp kendine vurdu!', 35);
          (sBiz ? this.bg : this.dg).yanip = 20; SES.carp(false);
          await this.canAnim(s, s.can - z);
          return s.can <= 0;
        }
      }
    }
    hm.pp = Math.max(0, hm.pp - 1);
    await this.yazB(`${this.adOf(s)}, ${H.ad} kullandı!`, 35);
    if (Math.random() * 100 >= H.isabet) { await this.yazB('Ama ıskaladı!', 40); return false; }
    const e = H.etki || {};
    if (H.guc > 0) {
      const tc = etki(H.tip, YARATIK[h.id].t);
      if (tc === 0) { await this.yazB(`${this.adOf(h)} hiç etkilenmedi!`, 45); return false; }
      const ozel = OZEL_TIP.has(H.tip);
      const A = ozel ? s.ozel : s.atk * kademe(sK.atk) * (s.durum === 'yanik' ? 0.5 : 1);
      const Df = ozel ? h.ozel : h.def * kademe(hK.def);
      let z = Math.floor(Math.floor(Math.floor((2 * s.lv) / 5 + 2) * H.guc * A / Df) / 50) + 2;
      if (YARATIK[s.id].t.includes(H.tip)) z *= 1.5;
      z *= tc;
      const kritik = Math.random() < 1 / 16; if (kritik) z *= 1.5;
      z = Math.max(1, Math.floor(z * (0.85 + Math.random() * 0.15)));
      SES.carp(tc > 1);
      const g = sBiz ? this.dg : this.bg; g.yanip = 24; g.sars = 12;
      if (window.His) window.His.olay(kritik ? 'buyuk' : tc > 1 ? 'orta' : 'kucuk');
      await this.canAnim(h, h.can - z);
      if (kritik) await this.yazB('Kritik vuruş!', 35);
      if (tc > 1) await this.yazB('Çok etkili!', 40);
      else if (tc < 1) await this.yazB('Pek etkili olmadı...', 40);
      if (h.durum === 'donma' && H.tip === 'od' && h.can > 0) { h.durum = null; await this.yazB(`${this.adOf(h)} ateşle çözüldü!`, 40); }
      if (h.can > 0) await this.yanEtki(h, e);
      return h.can <= 0;
    }
    // durum hamleleri
    if (e.bos) { await this.yazB('Ama hiçbir şey olmadı!', 45); return false; }
    if (e.dAtk) { if (hK.atk <= -6) await this.yazB(`${this.adOf(h)} saldırısı daha fazla düşmez!`, 45); else { hK.atk = Math.max(-6, hK.atk + e.dAtk); await this.yazB(`${this.adOf(h)} saldırısı düştü!`, 45); } }
    if (e.dDef) { if (hK.def <= -6) await this.yazB(`${this.adOf(h)} savunması daha fazla düşmez!`, 45); else { hK.def = Math.max(-6, hK.def + e.dDef); await this.yazB(`${this.adOf(h)} savunması düştü!`, 45); } }
    if (e.dHiz) { if (hK.hiz <= -6) await this.yazB(`${this.adOf(h)} daha fazla yavaşlamaz!`, 45); else { hK.hiz = Math.max(-6, hK.hiz + e.dHiz); await this.yazB(`${this.adOf(h)} yavaşladı!`, 45); } }
    if (e.kAtk) { if (sK.atk >= 6) await this.yazB(`${this.adOf(s)} saldırısı daha fazla yükselmez!`, 45); else { sK.atk = Math.min(6, sK.atk + e.kAtk); await this.yazB(`${this.adOf(s)} saldırısı yükseldi!`, 45); } }
    if (e.kDef && sK.def >= 6) await this.yazB(`${this.adOf(s)} savunması daha fazla yükselmez!`, 45);
    else if (e.kDef) { sK.def = Math.min(6, sK.def + e.kDef); await this.yazB(`${this.adOf(s)} savunması ${e.kDef > 1 ? 'çok ' : ''}yükseldi!`, 45); }
    if (e.uyku) {
      if (h.durum) await this.yazB('Ama bir şey olmadı!', 40);
      else { h.durum = 'uyku'; h.uyku = rnd(1, 3); await this.yazB(`${this.adOf(h)} uykuya daldı!`, 45); }
    }
    if (e.felc === 1 || e.yanik === 1 || e.sersem === 1) {
      const once = h.durum, onceS = h.sersem;
      await this.yanEtki(h, e);
      if (h.durum === once && h.sersem === onceS) await this.yazB('Ama bir şey olmadı!', 40);
    }
    if (e.sifa) {
      if (s.can >= s.maxCan) await this.yazB('Canı zaten dolu!', 40);
      else { SES.sifa(); await this.canAnim(s, s.can + Math.floor(s.maxCan * e.sifa)); await this.yazB(`${this.adOf(s)} iyileşti!`, 40); }
    }
    return false;
  }

  // Hasarın ya da durum hamlesinin yan etkisi: zehir, yanık, felç, donma, sersemlik
  async yanEtki(h, e) {
    const t = YARATIK[h.id].t;
    if (e.zehir && !h.durum && Math.random() < e.zehir) { h.durum = 'zehir'; await this.yazB(`${this.adOf(h)} zehirlendi!`, 45); }
    if (e.yanik && !h.durum && !t.includes('od') && Math.random() < e.yanik) { h.durum = 'yanik'; await this.yazB(`${this.adOf(h)} yandı!`, 45); }
    if (e.felc && !h.durum && Math.random() < e.felc) { h.durum = 'felc'; await this.yazB(`${this.adOf(h)} felç oldu! Kolay kolay kıpırdayamaz!`, 50); }
    if (e.donma && !h.durum && !t.includes('su') && Math.random() < e.donma) { h.durum = 'donma'; await this.yazB(`${this.adOf(h)} dondu!`, 45); }
    if (e.sersem && !(h.sersem > 0) && Math.random() < e.sersem) { h.sersem = rnd(2, 5); await this.yazB(`${this.adOf(h)} sersemledi!`, 45); }
  }

  async degis(m) {
    await this.yazB(`${this.bAd()}, dön!`, 30);
    this.bg.gor = 0; await this.bekle(10);
    this.biz.sersem = 0;
    this.biz = m; this.katilan.add(m); this.bizK = { atk: 0, def: 0, hiz: 0 }; this.ekCan.b = m.can;
    await this.yazB(`Haydi ${this.bAd()}!`, 30);
    this.bg.gor = 1;
  }

  async dusmanBayildi() {
    SES.bayildi();
    this.dg.kucul = 1; for (let i = 0; i < 12; i++) { this.dg.kucul -= 1 / 12; await this.bekle(1); }
    this.dg.gor = 0; this.dg.kucul = 1;
    await this.yazB(`${this.dAd()} bayıldı!`, 45);
    // deneyim: savaşa katılan ayakta yoldaşlara bölünür
    const kat = [...this.katilan].filter((m) => m.can > 0 && D().takim.includes(m));
    const toplam = Math.floor(YARATIK[this.dusman.id].xp * this.dusman.lv / 7 * (this.ayar.egitici ? 1.5 : 1));
    for (const m of kat) await this.xpVer(m, Math.max(1, Math.floor(toplam / kat.length)));
    this.katilan = new Set([this.biz]);
    if (this.ayar.egitici && this.di < this.dusmanTakim.length - 1) {
      this.di++; this.dK = { atk: 0, def: 0, hiz: 0 }; this.ekCan.d = this.dusman.can; gor(this.dusman.id);
      await this.yazB(`${this.ayar.egitici.ad}, ${YARATIK[this.dusman.id].ad} çıkardı!`, 45);
      this.dg.gor = 1;
      return false;
    }
    if (this.ayar.egitici) {
      muzik('zafer'); setTimeout(() => vox('zafer'), 1200);
      this.egiticiX = 0; this.dg.gor = 0; await this.bekle(10);
      await this.yazB(`${this.ayar.egitici.ad} yenildi!`, 60);
      if (this.ayar.egitici.yenilgi) await this.yazB(this.ayar.egitici.yenilgi, 90);
      if (this.ayar.egitici.para) { D().akce += this.ayar.egitici.para; await this.yazB(`${this.ayar.egitici.para} akçe kazandın!`, 60); }
    }
    return this.bitir('kazandi');
  }

  async bizBayildi() {
    SES.bayildi();
    this.bg.gor = 0;
    await this.yazB(`${this.bAd()} bayıldı!`, 50);
    this.katilan.delete(this.biz);
    if (!ayakta().length) { setTimeout(() => vox('yenik'), 900);
      if (this.ayar.kaybedilebilir) { await this.yazB(`${this.ayar.egitici ? this.ayar.egitici.ad : ''} kazandı...`, 60); return this.bitir('kaybetti'); }
      await this.yazB('Savaşacak yoldaşın kalmadı...', 60);
      await this.yazB('Gözlerin karardı!', 60);
      return this.bitir('kaybetti');
    }
    const i = await takimSec({ baslik: 'Kim çıksın?', iptal: false, ayaktaGerek: true });
    this.biz = D().takim[i]; this.katilan.add(this.biz); this.bizK = { atk: 0, def: 0, hiz: 0 }; this.ekCan.b = this.biz.can;
    await this.yazB(`Haydi ${this.bAd()}!`, 30);
    this.bg.gor = 1;
    return false;
  }

  async xpVer(m, xp) {
    if (m.lv >= 100) return;
    m.xp += xp;
    await this.yazB(`${YARATIK[m.id].ad} ${xp} deneyim kazandı!`, 45);
    while (m.lv < 100 && m.xp >= xpSeviye(m.lv + 1)) {
      m.lv++;
      hesapla(m);
      if (m === this.biz) this.ekCan.b = m.can;
      SES.seviye();
      await this.yazB(`${YARATIK[m.id].ad} ${m.lv}. seviyeye çıktı!`, 60);
      for (const [l, h] of YARATIK[m.id].h) if (l === m.lv) await hamleOgret(m, h, (t, s) => this.yazB(t, s));
      const ev = YARATIK[m.id].ev;
      if (ev && m.lv >= ev[0]) m.donusecek = true;
    }
  }

  async kementAt(guc, esyaId) {
    const d = this.dusman;
    SES.firlat();
    await this.yazB(`${D().ad}, ${esyaId === 'surek' ? 'SÜREK KEMENTİ' : ESYA[esyaId].ad} fırlattı!`, 25);
    this.dg.kement = { t: 0 };
    for (let i = 0; i < 20; i++) { this.dg.kement.t = i / 20; await this.bekle(1); }
    this.dg.kement.t = 1; this.dg.gor = 0;
    const H = d.maxCan, h = d.can;
    let a = ((3 * H - 2 * h) * YARATIK[d.id].y * guc * (d.durum === 'uyku' || d.durum === 'donma' ? 2 : d.durum ? 1.5 : 1)) / (3 * H);
    let sallanma = 0;
    if (a >= 255) sallanma = 4;
    else { const b = 1048560 / Math.sqrt(Math.sqrt(16711680 / Math.max(1, a))); while (sallanma < 4 && Math.random() * 65536 < b) sallanma++; }
    for (let i = 0; i < Math.min(3, sallanma); i++) { await this.bekle(25); SES.sallan(); this.dg.kement.sallan = 12; for (let j = 0; j < 12; j++) { this.dg.kement.sallan--; await this.bekle(1); } }
    await this.bekle(20);
    if (sallanma >= 4) {
      SES.yakalandi(); muzik('zafer');
      await this.yazB(`Yakaladın! ${YARATIK[d.id].ad} artık yoldaşın!`, 80);
      setTimeout(() => vox('yoldas'), 300);
      const yeni = !D().bitig.yakalanan[d.id];
      yakala(d.id);
      if (yeni) await this.yazB(`${YARATIK[d.id].ad} Bitig'e yazıldı.`, 50);
      d.durum = null;
      if (D().takim.length < 6) D().takim.push(d);
      else { D().agil.push(d); await this.yazB(`Takımın dolu. ${YARATIK[d.id].ad} obadaki ağıla gönderildi.`, 70); }
      this.bitir('yakaladi');
      return true;
    }
    this.dg.kement = null; this.dg.gor = 1;
    await this.yazB(['Eyvah! Kementten kurtuldu!', 'Az kalsın! Ama sıyrıldı!', 'Neredeyse yakalıyordun!', 'Hay aksi! Çok yaklaştın!'][Math.min(3, sallanma)], 50);
    return false;
  }

  async bitir(sonuc) {
    for (const m of D().takim) if (m.donusecek) { delete m.donusecek; await donustur(m); }
    G.cikar(this);
    this.bitti(sonuc);
  }

  // ---- ÇİZİM ----
  ciz(ctx) {
    // bölgeye göre vektör manzara (uzayan görüşte üst şerit dahil) ve yaratıkların bastığı yerler (cizim/savaszemin.js)
    savasZemini(ctx, this.bolge, Math.max(0, GHR - GH0), G.kare);

    // eğitici
    if (this.ayar.egitici && this.egiticiX != null && !this.dg.gor) {
      const e = this.ayar.egitici, im = kisiKalip(e.kisi || 'temur', 'asagi');
      const x = this.egiticiX === 0 ? 160 : 160 + 120 * Math.min(1, (this.anim - (this.cikisT || 0)) / 15);
      ctx.drawImage(im, x, 20, im.width * 4, im.height * 4);
    }
    // düşman
    const d = this.dusman;
    if (d && this.dg.gor && !(this.dg.yanip && (this.dg.yanip >> 2) % 2)) {
      const im = kalip('y_' + d.id, YARATIK[d.id].c, YARATIK[d.id].r);
      const s = Math.max(2, Math.floor(56 / Math.max(im.width, im.height))) * this.dg.kucul;
      const sx = this.dg.sars ? Math.sin(this.dg.sars) * 3 : 0;
      ctx.drawImage(im, 178 - im.width * s / 2 + sx, 84 - im.height * s, im.width * s, im.height * s);
    }
    // kement
    if (this.dg.kement) {
      const t = this.dg.kement.t, x = 40 + (178 - 40) * t, y = 130 - 110 * t + 80 * t * t;
      const sx = this.dg.kement.sallan ? Math.sin(this.dg.kement.sallan) * 3 : 0;
      ctx.strokeStyle = '#5a3a1c'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(x + sx, y - 8, 12, 9, 0, 0, 7); ctx.stroke(); ctx.strokeStyle = '#c89050'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x + sx, y - 8, 12, 9, 0, 0, 7); ctx.stroke();
      ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(x + sx, y - 8, 6, 4, 0, 0, 7); ctx.stroke();
      if (t >= 1) { ctx.fillStyle = '#e0a83a'; ctx.fillRect(x + sx - 1, y - 14, 2, 4); }
    }
    // biz
    const b = this.surekMod ? null : this.biz;
    if (b && this.bg.gor && !(this.bg.yanip && (this.bg.yanip >> 2) % 2)) {
      const im = kalip('y_' + b.id, YARATIK[b.id].c, YARATIK[b.id].r, true);
      const s = Math.max(2, Math.floor(64 / Math.max(im.width, im.height)));
      const sx = this.bg.sars ? Math.sin(this.bg.sars) * 3 : 0;
      ctx.drawImage(im, 62 - im.width * s / 2 + sx, 160 - im.height * s, im.width * s, im.height * s);
    }
    if (this.surekMod) { const im = kisiKalip(D().kisi, 'yukari'); ctx.drawImage(im, 62 - im.width * 2.5, 160 - im.height * 5, im.width * 5, im.height * 5); }
    // bilgi kutuları
    if (d && this.dg.gor) {
      kutu(ctx, 6, 8, 118, 34);
      yazSig(ctx, YARATIK[d.id].ad, 12, 14, 97);
      yaz(ctx, ':S' + d.lv, d.durum ? 86 : 118, 23, 'murekkep', d.durum ? 6.5 : 8, 'right');
      canCubugu(ctx, 12, 33, 72, this.ekCan.d / d.maxCan);
      if (D().bitig.yakalanan[d.id] && this.ayar.yabani) { ctx.fillStyle = '#a8322a'; ctx.fillRect(112, 13, 6, 6); }
      durumEtiket(ctx, d, 90, 24);
    }
    if (b && this.bg.gor) {
      kutu(ctx, 118, 120, 120, 46);
      yazSig(ctx, YARATIK[b.id].ad, 124, 126, 108);
      yaz(ctx, ':S' + b.lv, 232, 136, 'murekkep', 8, 'right');
      canCubugu(ctx, 124, 146, 76, this.ekCan.b / b.maxCan);
      yaz(ctx, `${Math.ceil(this.ekCan.b)}/${b.maxCan}`, 232, 154, 'murekkep', 6, 'right');
      const xa = xpSeviye(b.lv), xb = xpSeviye(b.lv + 1);
      ctx.fillStyle = '#1a120a'; ctx.fillRect(124, 161, 108, 2);
      ctx.fillStyle = '#3f7fb5'; ctx.fillRect(124, 161, 108 * Math.max(0, Math.min(1, (b.xp - xa) / (xb - xa))), 2);
      durumEtiket(ctx, b, 124, 152.5);
    }
    // alt kutu
    kutu(ctx, 0, 174, GW, 50);
    if (this.mod === 'ana') {
      for (const [i, sl] of sar(this.mesaj, 12).slice(0, 2).entries()) yaz(ctx, sl, 10, 186 + i * 16);
      kutu(ctx, 112, 174, 128, 50);
      (this.surekMod ? ['KEMENT', 'YEM', 'TAŞ', 'KAÇ'] : ['SAVAŞ', 'HEYBE', 'YOLDAŞ', 'KAÇ']).forEach((t, i) => yaz(ctx, t, 128 + (i % 2) * 58, 186 + (i >> 1) * 16));
      ok(ctx, 120 + (this.secili % 2) * 58, 186 + (this.secili >> 1) * 16);
    } else if (this.mod === 'hamle') {
      kutu(ctx, 0, 112, 110, 62, true);
      if (this.hamleSecili >= this.biz.hamle.length) this.hamleSecili = 0;
      const h = this.biz.hamle[this.hamleSecili], H = HAMLE[h.id];
      yaz(ctx, 'TİP/', 8, 122, '#f6d37a');
      yaz(ctx, TIP[H.tip].ad, 16, 136, koyudaRenk(TIP[H.tip].renk));
      yaz(ctx, `GÜÇ ${H.guc || '-'}`, 8, 150, '#f3e6c8');
      yaz(ctx, `${h.pp}/${H.pp}`, 102, 150, '#f3e6c8', 8, 'right');
      const e = etki(H.tip, YARATIK[this.dusman.id].t);
      if (H.guc && D().bitig.gorulen[this.dusman.id] && e !== 1) yaz(ctx, e > 1 ? 'ÇOK ETKİLİ' : 'ZAYIF', 8, 162, e > 1 ? '#9ad04a' : koyudaRenk('#e0602a'), 6);
      this.biz.hamle.forEach((hm, i) => yaz(ctx, HAMLE[hm.id].ad, 20, 180 + i * 11, hm.pp ? 'murekkep' : 'soluk', 7));
      ok(ctx, 10, 180 + this.hamleSecili * 11);
    } else {
      const s = sar(this.mesaj, 26).slice(0, 2);
      let kalan = this.harf;
      s.forEach((sl, i) => { yaz(ctx, sl.slice(0, Math.max(0, Math.floor(kalan))), 10, 186 + i * 16); kalan -= sl.length; });
    }
  }
}

export function canCubugu(ctx, x, y, w, oran) {
  oran = Math.max(0, Math.min(1, oran));
  yaz(ctx, 'CAN', x, y - 2, 'kirmizi', 6);
  ctx.fillStyle = '#1a120a'; ctx.fillRect(x + 20, y - 2, w - 18, 6);
  ctx.fillStyle = '#f3e6c8'; ctx.fillRect(x + 21, y - 1, w - 20, 4);
  ctx.fillStyle = oran > 0.5 ? '#4fa050' : oran > 0.2 ? '#e0a83a' : '#c94a35';
  ctx.fillRect(x + 21, y - 1, Math.round((w - 20) * oran), 4);
}
function durumEtiket(ctx, m, x, y) {
  if (!m.durum) return;
  const t = { uyku: 'UYK', zehir: 'ZHR', felc: 'FLÇ', yanik: 'YNK', donma: 'DNM' }[m.durum] || '';
  const zemin = { uyku: '#5a5f66', zehir: '#6a4a9a', felc: '#b8893e', yanik: '#c94a35', donma: '#3f7fb5' }[m.durum] || '#5a5f66';
  ctx.fillStyle = zemin; ctx.fillRect(x, y - 1.6, 26, 10.2);
  yaz(ctx, t, x + 2, y, ustYazi(zemin), 7);
}

// Eşyanın etkisi; mesaj döner (etkisizse null)
export function esyaUygula(id, m) {
  const e = ESYA[id], ad = YARATIK[m.id].ad;
  if (e.dirilt) { if (m.can > 0) return null; m.can = Math.floor(m.maxCan / 2); return `${ad} yeniden ayağa kalktı!`; }
  if (m.can <= 0) return null;
  if (e.can) { if (m.can >= m.maxCan) return null; const once = m.can; m.can = Math.min(m.maxCan, m.can + e.can); SES.sifa(); return `${ad} ${m.can - once} can kazandı!`; }
  if (e.arin) { if (!m.durum) return null; m.durum = null; return `${ad} rahatladı!`; }
  return null;
}

// Yeni hamle öğrenme (4 doluysa birini unutma)
export async function hamleOgret(m, h, yazF) {
  const ad = YARATIK[m.id].ad, hAd = HAMLE[h].ad;
  if (m.hamle.some((x) => x.id === h)) return;
  if (m.hamle.length < 4) { m.hamle.push({ id: h, pp: HAMLE[h].pp }); SES.esya(); await yazF(`${ad}, ${hAd} öğrendi!`, 60); return; }
  await yazF(`${ad}, ${hAd} öğrenmek istiyor. Ama zaten dört hamlesi var.`, 90);
  const c = await G.secim(['UNUTSUN', 'VAZGEÇ'], GW - 96, 104);
  if (c === 0) {
    const i = await G.secim([...m.hamle.map((x) => HAMLE[x.id].ad), 'VAZGEÇ'], 60, 40);
    if (i < m.hamle.length) {
      const eski = HAMLE[m.hamle[i].id].ad;
      m.hamle[i] = { id: h, pp: HAMLE[h].pp };
      await yazF(`${ad}, ${eski} hamlesini unuttu ve ${hAd} öğrendi!`, 80);
      return;
    }
  }
  await yazF(`${ad}, ${hAd} öğrenmedi.`, 50);
}

// Dönüşüm sahnesi
export function donustur(m, hedef) {
  return new Promise((r) => {
    const eskiId = m.id, yeniId = hedef || YARATIK[m.id].ev[1];
    const s = {
      opak: true, t: 0, yazi: `Ne? ${YARATIK[eskiId].ad} değişiyor!`,
      guncelle() {
        this.t++;
        if (this.t === 1) { muzik(null); SES.karsilasma(); }
        if (this.t === 200) {
          m.id = yeniId; hesapla(m); SES.yakalandi(); D().bitig.gorulen[yeniId] = true; D().bitig.yakalanan[yeniId] = true;
          this.yazi = `${YARATIK[eskiId].ad}, ${YARATIK[yeniId].ad} oldu!`;
        }
        if (this.t > 330 || (this.t > 220 && GIRIS.basildi.a)) {
          G.cikar(this);
          (async () => { for (const [l, h] of YARATIK[m.id].h) if (l === m.lv) await hamleOgret(m, h, (t) => G.soyle(t)); r(); })();
        }
      },
      ciz(ctx) {
        kagit(ctx);
        const goster = this.t < 200 ? (this.t > 40 && (this.t >> (this.t > 140 ? 1 : 3)) % 2 ? yeniId : eskiId) : yeniId;
        const im = kalip('y_' + goster, YARATIK[goster].c, YARATIK[goster].r);
        const sc = Math.max(2, Math.floor(80 / Math.max(im.width, im.height)));
        resimAlti(ctx, GW / 2 - 60, 40, 120, 120);
        if (this.t < 200 && this.t > 40) ctx.filter = 'brightness(0)';
        ctx.drawImage(im, GW / 2 - im.width * sc / 2, 100 - im.height * sc / 2, im.width * sc, im.height * sc);
        ctx.filter = 'none';
        kutu(ctx, 0, 174, GW, 50);
        sar(this.yazi, 26).forEach((sl, i) => yaz(ctx, sl, 10, 186 + i * 16));
      },
    };
    G.ekle(s);
  });
}
