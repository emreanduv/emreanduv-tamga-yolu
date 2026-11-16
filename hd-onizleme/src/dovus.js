// Dövüş kuralları: klasik Tamga Yolu'nun (../../src/savas.js) kurallarının görüntüden bağımsız kopyası.
// Hasar formülü, tip etkinliği, aynı tip bonusu (×1,5), kritik (1/16), PP, isabet, kademe, durumlar,
// hız sırası, yabani yapay zekâsı, deneyim/seviye, kementle yakalama ve kaçış formülü klasikle aynıdır.
// Görüntü (3D sahne, menüler) `g` kancalarıyla bağlanır; sesler klasikteki yerlerinde `g.ses(ad)` ile.
import { HAMLE, YARATIK, ESYA, etki, hesapla, xpSeviye, OZEL_TIP } from './klasik.js';
import { M } from './dil.js';

const kademe = (k) => (k >= 0 ? (2 + k) / 2 : 2 / (2 - k));
const etkinHiz = (m, K) => m.hiz * kademe(K.hiz) * (m.durum === 'felc' ? 0.25 : 1);
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

export class Dovus {
  // takim: oyuncunun yoldaşları (dizi), heybe: { kement: 5, ot: 3 }, dusman: yeniYoldas(...)
  // Eğitici dövüşü (klasik savas.js gibi): dusmanTakim sırayla çıkar, kement atılmaz, kaçılmaz,
  // deneyim ×1,5, sonunda akçe; kaybedilebilir dövüşte (Tarhan) yenilince 'kaybetti'.
  constructor({ takim, heybe, dusman, dusmanTakim, egitici, kaybedilebilir }, g) {
    this.dusmanTakim = dusmanTakim || [dusman]; this.di = 0; this.egitici = egitici || null; this.kaybedilebilir = !!kaybedilebilir;
    this.takim = takim; this.heybe = heybe; this.dusman = this.dusmanTakim[0]; this.g = g;
    this.biz = takim.find((m) => m.can > 0);
    this.bizK = { atk: 0, def: 0, hiz: 0 }; this.dK = { atk: 0, def: 0, hiz: 0 };
    this.kacis = 0; this.katilan = new Set([this.biz]);
  }
  adOf(m) { return m === this.dusman ? (this.egitici ? M().ad(m) : M().yabaniAd(this.dusman)) : M().ad(m); }

  // Sonuç: 'kazandi' | 'kacti' | 'yakaladi' | 'yenildi'
  async oyna() {
    const g = this.g;
    for (;;) {
      const s = await g.secim(this);
      let eylem = { tur: 'bos' };
      if (s.tur === 'hamle') {
        if (!this.biz.hamle.some((h) => h.pp > 0)) eylem = { tur: 'hamle', h: { id: 'carp', pp: 99 } };
        else {
          const h = this.biz.hamle[s.i];
          if (!h || h.pp <= 0) { await g.yaz(M().ppYok); continue; }
          eylem = { tur: 'hamle', h };
        }
      } else if (s.tur === 'esya') {
        const e = ESYA[s.id];
        if (!(this.heybe[s.id] > 0)) continue;
        if (e.kement && this.egitici) { await g.yaz(g.klasik('Başkasının yoldaşına kement atılmaz!')); continue; }
        if (e.kement) {
          this.heybe[s.id]--;
          if (await this.kementAt(e.kement, s.id)) return 'yakaladi';
        } else {
          const m = s.m || this.biz;
          if (m.can <= 0 || m.can >= m.maxCan) { await g.yaz(M().etkisiz); continue; }
          this.heybe[s.id]--;
          m.can = Math.min(m.maxCan, m.can + e.can); g.canGoster(this); g.ses?.('sifa');
          await g.yaz(M().iyilesti(this.adOf(m)));
        }
      } else if (s.tur === 'degis') {
        const m = s.m;
        if (m === this.biz) { await g.yaz(M().zatenSavasta(this.adOf(m))); continue; }
        if (m.can <= 0) { await g.yaz(M().bayilanSavasamaz); continue; }
        await this.degis(m);
      } else if (s.tur === 'kac') {
        if (this.egitici) { await g.yaz(g.klasik('Savaştan kaçılmaz! Töre bunu yasaklar.')); continue; }
        this.kacis++;
        const p = this.biz.hiz >= this.dusman.hiz ? 1 : (this.biz.hiz * 32 / Math.max(1, (this.dusman.hiz / 4)) + 30 * this.kacis) / 256;
        if (Math.random() < p) { g.ses?.('basamak'); await g.yaz(M().sivistin); return 'kacti'; }
        await g.yaz(M().kacamadin);
      }

      // Düşmanın seçimi ve sıra (hız; "önce" hamleleri öne geçer)
      const dh = this.dusmanSec();
      const bh = etkinHiz(this.biz, this.bizK), dhz = etkinHiz(this.dusman, this.dK);
      const bizOnce = eylem.tur !== 'hamle' || (eylem.h.id !== 'carp' && HAMLE[eylem.h.id].once) ||
        (!HAMLE[dh.id].once && (bh > dhz || (bh === dhz && Math.random() < 0.5)));
      for (const k of bizOnce ? ['b', 'd'] : ['d', 'b']) {
        if (k === 'b' && eylem.tur === 'hamle') { if (await this.saldir(this.biz, this.dusman, eylem.h)) break; }
        if (k === 'd') { if (await this.saldir(this.dusman, this.biz, dh)) break; }
      }
      // Tur sonu zehir / yanık
      for (const m of [this.biz, this.dusman]) {
        if (m.can > 0 && (m.durum === 'zehir' || m.durum === 'yanik')) {
          await g.yaz(M().aciCekiyor(this.adOf(m), m.durum));
          m.can = Math.max(0, m.can - Math.max(1, Math.floor(m.maxCan / 16)));
          g.vurus(m === this.biz, 1); g.canGoster(this);
        }
      }
      if (this.dusman.can <= 0) {
        await this.dusmanBayildi();
        if (this.egitici && this.di < this.dusmanTakim.length - 1) {
          this.dusman = this.dusmanTakim[++this.di]; this.dK = { atk: 0, def: 0, hiz: 0 }; this.katilan = new Set([this.biz]);
          await g.dusmanCik(this);
          await g.yaz(g.klasik(`${this.egitici.ad}, ${YARATIK[this.dusman.id].ad} çıkardı!`));
          continue;
        }
        if (this.egitici) {
          g.ses?.('zafer');
          await g.yaz(g.klasik(`${this.egitici.ad} yenildi!`));
          if (this.egitici.yenilgi) await g.yaz(g.klasik(this.egitici.yenilgi));
          if (this.egitici.para) { g.akce(this.egitici.para); await g.yaz(g.klasik(`${this.egitici.para} akçe kazandın!`)); }
        }
        return 'kazandi';
      }
      if (this.biz.can <= 0) {
        await g.bayil(true); await g.yaz(M().bayildi(this.adOf(this.biz)));
        const siradaki = this.takim.find((m) => m.can > 0);
        if (!siradaki) {
          if (this.kaybedilebilir) { await g.yaz(g.klasik(`${this.egitici ? this.egitici.ad : ''} kazandı...`)); return 'kaybetti'; }
          await g.yaz(g.klasik('Savaşacak yoldaşın kalmadı...')); await g.yaz(g.klasik('Gözlerin karardı!')); return 'yenildi';
        }
        const m = await g.yoldasSec(this, true);
        await this.degis(m || siradaki, true);
      }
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

  // Saldırı; hedef bayıldıysa true
  async saldir(s, h, hm) {
    const g = this.g;
    if (s.can <= 0) return false;
    const sBiz = s === this.biz;
    const sK = sBiz ? this.bizK : this.dK, hK = sBiz ? this.dK : this.bizK;
    const H = HAMLE[hm.id];
    if (s.durum === 'uyku') {
      if (--s.uyku <= 0) { s.durum = null; await g.yaz(M().uyandi(this.adOf(s))); }
      else { await g.yaz(M().uykuda(this.adOf(s))); return false; }
    }
    if (s.durum === 'donma') {
      if (Math.random() < 0.1) { s.durum = null; await g.yaz(M().cozuldu(this.adOf(s))); }
      else { await g.yaz(M().donmus(this.adOf(s))); return false; }
    }
    if (s.durum === 'felc' && Math.random() < 0.25) { await g.yaz(M().felcKipirdayamaz(this.adOf(s))); return false; }
    if (s.sersem > 0) {
      s.sersem--;
      if (s.sersem <= 0) await g.yaz(M().kendineGeldi(this.adOf(s)));
      else {
        await g.yaz(M().sersemlemis(this.adOf(s)));
        if (Math.random() < 0.5) {
          const z = Math.max(1, Math.floor(Math.floor(Math.floor((2 * s.lv) / 5 + 2) * 40 * s.atk / s.def) / 50) + 2);
          await g.yaz(M().kendineVurdu);
          s.can = Math.max(0, s.can - z); g.vurus(sBiz, 1); g.canGoster(this);
          return s.can <= 0;
        }
      }
    }
    hm.pp = Math.max(0, hm.pp - 1);
    await g.yaz(M().kullandi(this.adOf(s), M().hamle(hm.id)));
    await g.saldiriAnim(sBiz, hm.id);
    if (Math.random() * 100 >= H.isabet) { await g.yaz(M().iskaladi); return false; }
    const e = H.etki || {};
    if (H.guc > 0) {
      const tc = etki(H.tip, YARATIK[h.id].t);
      if (tc === 0) { await g.yaz(M().hicEtkilenmedi(this.adOf(h))); return false; }
      const ozel = OZEL_TIP.has(H.tip);
      const A = ozel ? s.ozel : s.atk * kademe(sK.atk) * (s.durum === 'yanik' ? 0.5 : 1);
      const Df = ozel ? h.ozel : h.def * kademe(hK.def);
      let z = Math.floor(Math.floor(Math.floor((2 * s.lv) / 5 + 2) * H.guc * A / Df) / 50) + 2;
      if (YARATIK[s.id].t.includes(H.tip)) z *= 1.5;
      z *= tc;
      const kritik = Math.random() < 1 / 16; if (kritik) z *= 1.5;
      z = Math.max(1, Math.floor(z * (0.85 + Math.random() * 0.15)));
      h.can = Math.max(0, h.can - z);
      await g.vurus(h === this.biz, tc, H.tip); g.canGoster(this);
      if (kritik) await g.yaz(M().kritik);
      if (tc > 1) await g.yaz(M().etkili);
      else if (tc < 1) await g.yaz(M().azEtkili);
      if (h.durum === 'donma' && H.tip === 'od' && h.can > 0) { h.durum = null; await g.yaz(M().atesleCozuldu(this.adOf(h))); }
      if (h.can > 0) await this.yanEtki(h, e);
      return h.can <= 0;
    }
    // durum hamleleri
    const a = (m) => this.adOf(m);
    if (e.bos) { await g.yaz(M().hicbirSey); return false; }
    if (e.dAtk) { if (hK.atk <= -6) await g.yaz(M().dusmez(a(h), 'atk')); else { hK.atk = Math.max(-6, hK.atk + e.dAtk); await g.yaz(M().dustu(a(h), 'atk')); } }
    if (e.dDef) { if (hK.def <= -6) await g.yaz(M().dusmez(a(h), 'def')); else { hK.def = Math.max(-6, hK.def + e.dDef); await g.yaz(M().dustu(a(h), 'def')); } }
    if (e.dHiz) { if (hK.hiz <= -6) await g.yaz(M().dusmez(a(h), 'hiz')); else { hK.hiz = Math.max(-6, hK.hiz + e.dHiz); await g.yaz(M().dustu(a(h), 'hiz')); } }
    if (e.kAtk) { if (sK.atk >= 6) await g.yaz(M().yukselmez(a(s), 'atk')); else { sK.atk = Math.min(6, sK.atk + e.kAtk); await g.yaz(M().yukseldi(a(s), 'atk')); } }
    if (e.kDef) { if (sK.def >= 6) await g.yaz(M().yukselmez(a(s), 'def')); else { sK.def = Math.min(6, sK.def + e.kDef); await g.yaz(M().yukseldi(a(s), 'def')); } }
    if (e.uyku) {
      if (h.durum) await g.yaz(M().birSeyOlmadi);
      else { h.durum = 'uyku'; h.uyku = rnd(1, 3); await g.yaz(M().uyudu(a(h))); }
    }
    if (e.felc === 1 || e.yanik === 1 || e.sersem === 1) {
      const once = h.durum, onceS = h.sersem;
      await this.yanEtki(h, e);
      if (h.durum === once && h.sersem === onceS) await g.yaz(M().birSeyOlmadi);
    }
    if (e.sifa) {
      if (s.can >= s.maxCan) await g.yaz(M().canDolu);
      else { s.can = Math.min(s.maxCan, s.can + Math.floor(s.maxCan * e.sifa)); g.canGoster(this); g.ses?.('sifa'); await g.yaz(M().iyilesti(a(s))); }
    }
    g.canGoster(this);
    return false;
  }

  async yanEtki(h, e) {
    const t = YARATIK[h.id].t, a = this.adOf(h), g = this.g;
    if (e.zehir && !h.durum && Math.random() < e.zehir) { h.durum = 'zehir'; await g.yaz(M().durumOldu(a, 'zehir')); }
    if (e.yanik && !h.durum && !t.includes('od') && Math.random() < e.yanik) { h.durum = 'yanik'; await g.yaz(M().durumOldu(a, 'yanik')); }
    if (e.felc && !h.durum && Math.random() < e.felc) { h.durum = 'felc'; await g.yaz(M().durumOldu(a, 'felc')); }
    if (e.donma && !h.durum && !t.includes('su') && Math.random() < e.donma) { h.durum = 'donma'; await g.yaz(M().durumOldu(a, 'donma')); }
    if (e.sersem && !(h.sersem > 0) && Math.random() < e.sersem) { h.sersem = rnd(2, 5); await g.yaz(M().durumOldu(a, 'sersem')); }
    g.canGoster(this);
  }

  async degis(m, zorunlu) {
    if (!zorunlu) { await this.g.yaz(M().don(this.adOf(this.biz))); }
    this.biz.sersem = 0;
    this.biz = m; this.katilan.add(m); this.bizK = { atk: 0, def: 0, hiz: 0 };
    await this.g.cik(this);
    await this.g.yaz(M().git(this.adOf(m)));
  }

  async dusmanBayildi() {
    const g = this.g;
    await g.bayil(false);
    await g.yaz(M().bayildi(this.adOf(this.dusman)));
    const kat = [...this.katilan].filter((m) => m.can > 0 && this.takim.includes(m));
    const toplam = Math.floor(YARATIK[this.dusman.id].xp * this.dusman.lv / 7 * (this.egitici ? 1.5 : 1));
    for (const m of kat) await this.xpVer(m, Math.max(1, Math.floor(toplam / kat.length)));
  }

  async xpVer(m, xp) {
    const g = this.g;
    m.xp += xp;
    await g.yaz(M().xpKazandi(M().ad(m), xp));
    while (m.lv < 100 && m.xp >= xpSeviye(m.lv + 1)) {
      m.lv++; hesapla(m); g.canGoster(this); g.ses?.('seviye');
      await g.yaz(M().seviyeAtladi(M().ad(m), m.lv));
      for (const [l, hid] of YARATIK[m.id].h) {
        if (l !== m.lv || m.hamle.some((x) => x.id === hid)) continue;
        if (m.hamle.length < 4) { m.hamle.push({ id: hid, pp: HAMLE[hid].pp }); g.ses?.('esya'); await g.yaz(M().ogrendi(M().ad(m), M().hamle(hid))); }
        else if (g.hamleOgret) await g.hamleOgret(m, hid); // klasik: 4 doluysa birini unutsun mu?
        else await g.yaz(M().ogrenemedi(M().ad(m), M().hamle(hid)));
      }
      // klasik: dönüşüm seviyesine gelen yoldaş dövüş bitince dönüşür
      const ev = YARATIK[m.id].ev;
      if (ev && m.lv >= ev[0]) m.donusecek = true;
    }
  }

  async kementAt(guc, esyaId) {
    const g = this.g, d = this.dusman;
    await g.yaz(M().firlatti(M().esya(esyaId)));
    const H = d.maxCan, h = d.can;
    const a = ((3 * H - 2 * h) * YARATIK[d.id].y * guc * (d.durum === 'uyku' || d.durum === 'donma' ? 2 : d.durum ? 1.5 : 1)) / (3 * H);
    let sallanma = 0;
    if (a >= 255) sallanma = 4;
    else { const b = 1048560 / Math.sqrt(Math.sqrt(16711680 / Math.max(1, a))); while (sallanma < 4 && Math.random() * 65536 < b) sallanma++; }
    await g.kement(sallanma);
    if (sallanma >= 4) {
      d.durum = null; d.sersem = 0;
      this.takim.push(d); g.ses?.('yakalandi'); g.ses?.('zafer');
      await g.yaz(M().yakaladin(M().ad(d)));
      return true;
    }
    await g.yaz(M().kurtuldu[Math.min(3, sallanma)]);
    return false;
  }
}
