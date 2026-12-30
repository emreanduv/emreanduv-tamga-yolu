// Harita sahnesi: karo karo yürüme, peşinden gelen yoldaş, kişiler, eğiticiler, uzun otta karşılaşma
import { G, GIRIS } from './motor.js';
import { GW, GH, KARO, karoCiz, otOrtu, binaCiz, BINA_OLCU, kisiKalip, kalip, KAROLAR, yaz, yazSig, yaziEni, kutu } from './grafik.js';
import { YARATIK, ESYA } from './veri.js';
import { D, kaydet, ayakta, hepsiniIyilestir, esyaEkle, yakala } from './durum.js';
import { SES, muzik } from './ses.js';
import { savas } from './savas.js';
import { startMenu, kisaHedef } from './menuler.js';
import { HARITA } from './haritalar.js';
import { ipucu, bostaKontrol, bekleyenVar, rehberAcik } from './rehber.js';
import { kilitliMi, tamSurumEkrani } from './tamsurum.js';

const YON = { yukari: [0, -1], asagi: [0, 1], sol: [-1, 0], sag: [1, 0] };
const TERS = { yukari: 'asagi', asagi: 'yukari', sol: 'sag', sag: 'sol' };
const YURUNUR = new Set(['.', ',', '"', ':', 'b', 'z', 'k', 'e', 'x', 'M', 'g', 'L', 'U', 'n', 'q']);

export const W = { aktif: null };

export class Dunya {
  constructor() {
    this.opak = true;
    this.tamEkran = true;   // dünya haritası uzayan görüşün tamamını kullanır
    W.aktif = this;
    const d = D();
    this.yukle(d.harita, d.x, d.y, d.yon);
  }

  yukle(ad, x, y, yon) {
    const h = HARITA[ad];
    this.ad = ad; this.h = h;
    this.satir = h.karo; this.gen = h.karo[0].length; this.yuk = h.karo.length;
    this.blok = new Set(); this.kapilar = {};
    for (const b of h.binalar || []) {
      const [w, hh] = BINA_OLCU[b.tur];
      for (let j = 0; j < hh; j++) for (let i = 0; i < w; i++) this.blok.add(`${b.x + i},${b.y + j}`);
      const kx = b.x + Math.floor(w / 2), ky = b.y + hh - 1;
      this.blok.delete(`${kx},${ky}`); this.kapilar[`${kx},${ky}`] = b;
    }
    this.kisiler = (h.kisiler || []).filter((k) => !k.gorunur || k.gorunur()).map((k) => ({ ...k, tanim: k, x: k.x, y: k.y, yon: k.yon || 'asagi', hareket: null, bekle: 60 + Math.random() * 120 }));
    this.p = { x, y, yon, hareket: null, adim: 0 };
    const [dx, dy] = YON[TERS[yon]];
    this.f = { x: this.gecilir(x + dx, y + dy) ? x + dx : x, y: this.gecilir(x + dx, y + dy) ? y + dy : y, yon, hareket: null };
    this.unlem = null; this.hisirti = null; this.kilit = false; this.rehberSay = 0; this.donusBekle = 0; this.carpmaSay = 0;
    this.bolgeYazi = h.ad && !h.ic ? 120 : 0;
    muzik(h.muzik);
    const d = D(); d.harita = ad; d.x = x; d.y = y; d.yon = yon;
    if (!h.ic) d.bayrak['ugr_' + ad] = true;
  }

  karo(x, y) {
    if (x < 0 || y < 0 || x >= this.gen || y >= this.yuk) return this.h.kenar || '#';
    let c = this.satir[y][x];
    if (c === 'f' && D().kesilen && D().kesilen[`${this.ad},${x},${y}`]) c = '.';
    // Bayraklara göre değişen karolar (ör. Ergenekon'da eriyen demir duvar)
    return this.h.dinamik && this.h.dinamik[c] ? this.h.dinamik[c]() : c;
  }
  kisiOrada(x, y) { return this.kisiler.find((k) => (k.x === x && k.y === y) || (k.hareket && k.x + k.hareket.dx === x && k.y + k.hareket.dy === y)); }
  gecilir(x, y, kisiYok = false) {
    const t = this.karo(x, y);
    if (t === '~' && D().salda) return !this.blok.has(`${x},${y}`);
    if (!YURUNUR.has(t) && !(t === 'v')) return false;
    if (t === 'v') return false;
    if (this.blok.has(`${x},${y}`)) return false;
    if (!kisiYok && this.kisiOrada(x, y)) return false;
    return true;
  }
  esyaOrada(x, y) { return (this.h.esyalar || []).find((e) => e.x === x && e.y === y && !D().alinan[e.id]); }

  // ---- güncelleme ----
  guncelle() {
    this.ortakGuncelle();
    if (this.kilit) return;
    const p = this.p;
    if (p.hareket) return;
    const d = D();
    if (++this.rehberSay % 30 === 0 && !G.karanlik && bekleyenVar()) { this.kilitli(() => bostaKontrol()); return; }
    if (GIRIS.basildi.start || G.kare < this.kolKoptu) { this.kolKoptu = 0; SES.tik(); this.kilitli(async () => { await startMenu(); if (this.oltaBekle) { this.oltaBekle = false; await this.balikTut(); } if (this.ucusBekle) { this.ucusBekle = false; await this.ucus(); } }); return; }
    if (GIRIS.basildi.a) { this.kilitli(() => this.etkilesim()); return; }
    const yon = ['yukari', 'asagi', 'sol', 'sag'].find((y) => GIRIS.tutuluyor[y]);
    if (!yon) { this.donusBekle = 0; return; }
    if (yon !== p.yon) { p.yon = yon; this.donusBekle = 5; return; }
    if (this.donusBekle > 0) { this.donusBekle--; return; }
    const [dx, dy] = YON[yon];
    const nx = p.x + dx, ny = p.y + dy;
    if (this.karo(nx, ny) === 'v' && yon === 'asagi' && this.gecilir(nx, ny + 1)) {
      SES.basamak();
      this.yoldasTakip();
      p.hareket = { dx: 0, dy: 2, t: 0, sure: 24, zipla: true };
      return;
    }
    if (!this.gecilir(nx, ny)) {
      // yenilmiş bir eğitici dar yolu tıkıyorsa yol verir: yana çekilir, yer yoksa oyuncuyla yer değiştirir
      const k = this.kisiOrada(nx, ny), f = this.f;
      if (k && !k.hareket && k.tanim.egitici && D().yenilen[k.tanim.id] && this.gecilir(nx, ny, true)) {
        const yan = (dx ? [[0, -1], [0, 1]] : [[-1, 0], [1, 0]]).find(([ax, ay]) => this.gecilir(nx + ax, ny + ay) && !(nx + ax === f.x && ny + ay === f.y));
        const [mx, my] = yan || [-dx, -dy];
        k.hareket = { dx: mx, dy: my, t: 0, sure: 10 };
        k.yon = TERS[yon];
      } else { if (this.carpmaSay-- <= 0) { SES.carpisma(); this.carpmaSay = 16; } return; }
    }
    if (d.salda && this.karo(nx, ny) !== '~') d.salda = false;
    this.yoldasTakip();
    if (this.h.ic && d.binekte) d.binekte = false;
    p.hareket = { dx, dy, t: 0, sure: d.binekte ? 6 : GIRIS.tutuluyor.b ? 8 : 14 };
    d.x = nx; d.y = ny;
  }
  arkaGuncelle() { this.ortakGuncelle(true); }

  ortakGuncelle(arka = false) {
    if (!arka) D().sure += 1 / 60;
    if (this.bolgeYazi > 0) this.bolgeYazi--;
    if (this.hisirti && --this.hisirti.t <= 0) this.hisirti = null;
    // oyuncu
    const p = this.p;
    if (p.hareket) {
      p.hareket.t++;
      if (p.hareket.t >= p.hareket.sure) {
        p.x += p.hareket.dx; p.y += p.hareket.dy; p.hareket = null; p.adim ^= 1;
        D().x = p.x; D().y = p.y; D().yon = p.yon;
        if (this.karo(p.x, p.y) === '"') this.hisirti = { x: p.x, y: p.y, t: 10 };
        if (!this.yuruyusR) this.kilitli(() => this.adimBitti());
        if (this.yuruyusR) { const r = this.yuruyusR; this.yuruyusR = null; r(); }
      }
    }
    // yoldaş
    const f = this.f;
    if (f.hareket) { f.hareket.t++; if (f.hareket.t >= f.hareket.sure) { f.x += f.hareket.dx; f.y += f.hareket.dy; f.hareket = null; } }
    // kişiler
    for (const k of this.kisiler) {
      if (k.hareket) {
        k.hareket.t++;
        if (k.hareket.t >= k.hareket.sure) { k.x += k.hareket.dx; k.y += k.hareket.dy; const r = k.hareket.r; k.hareket = null; r && r(); }
      } else if (k.gez && !this.kilit && !arka && --k.bekle <= 0) {
        k.bekle = 90 + Math.random() * 150;
        const y = ['yukari', 'asagi', 'sol', 'sag'][Math.floor(Math.random() * 4)];
        k.yon = y;
        const [dx, dy] = YON[y], nx = k.x + dx, ny = k.y + dy;
        if (Math.abs(nx - k.tanim.x) <= 2 && Math.abs(ny - k.tanim.y) <= 2 && this.gecilir(nx, ny) && !(nx === p.x && ny === p.y) && !(nx === f.x && ny === f.y)
          && !(p.hareket && nx === p.x + p.hareket.dx && ny === p.y + p.hareket.dy)) k.hareket = { dx, dy, t: 0, sure: 18 };
      }
    }
  }

  yoldasTakip() {
    const f = this.f, p = this.p;
    if (!D().takim.length) return;
    const dx = p.x - f.x, dy = p.y - f.y;
    if (Math.abs(dx) + Math.abs(dy) === 1) {
      f.yon = dx > 0 ? 'sag' : dx < 0 ? 'sol' : dy > 0 ? 'asagi' : 'yukari';
      f.hareket = { dx, dy, t: 0, sure: p.hareket ? p.hareket.sure : GIRIS.tutuluyor.b ? 8 : 14 };
      if (this.karo(p.x + YON[p.yon][0], p.y + YON[p.yon][1]) === 'v') f.hareket.sure = 24;
    } else if (dx || dy) { f.x = p.x; f.y = p.y; }
  }

  async kilitli(fn) {
    if (this.kilit) return;
    this.kilit = true;
    try { await fn(); } catch (e) { console.error(e); }
    this.kilit = false;
  }

  // ---- adım sonrası ----
  async adimBitti() {
    const p = this.p, d = D();
    const ana = `${p.x},${p.y}`;
    // kaydıran oklar (OD otağının bulmacası)
    if (this.h.kay && this.h.kay[ana]) {
      await this.kaydir(this.h.kay[ana]);
      for (let i = 0; i < 4 && await this.egiticiBak(); i++);
      return;
    }
    // kapı
    const b = this.kapilar[ana];
    if (b && b.kilit && b.kilit()) { await G.soyle(b.kilitSoz || 'Kapı kilitli.'); await this.oyuncuYuru(['asagi']); return; }
    if (b) {
      SES.kapi();
      d.donus = { harita: this.ad, x: p.x, y: p.y + 1, yon: 'asagi' };
      await this.isinla(b.hedef, b.hx, b.hy, 'yukari');
      return;
    }
    // çıkış paspası
    if (this.karo(p.x, p.y) === 'e' && d.donus) { SES.kapi(); await this.isinla(d.donus.harita, d.donus.x, d.donus.y, 'asagi'); return; }
    // geçişler
    const g = (this.h.gecis || []).find((g) => g.x === p.x && g.y === p.y && (!g.kosul || g.kosul()));
    if (g) {
      if (g.donus) d.donus = { ...g.donus }; await this.isinla(g.hedef, g.hx ?? p.x, g.hy, g.yon || p.yon); return; }
    // tetikler
    for (const t of this.h.tetik || []) {
      if (t.x != null && t.x !== p.x) continue;
      if (t.y != null && t.y !== p.y) continue;
      if (t.kosul && !t.kosul()) continue;
      await t.f(this);
      return;
    }
    // eğitici görüşü
    if (await this.egiticiBak()) { for (let i = 0; i < 4 && await this.egiticiBak(); i++); return; }
    // uzun ot
    // Sürek avı: adım sayacı
    if (this.h.surek && d.surek) {
      d.surek.adim--;
      if (d.surek.adim <= 0) {
        SES.unlem(); await G.soyle('BEKÇİ: Sürek avı süren doldu!'); d.surek = null;
        await this.isinla(this.h.surekCikis.harita, this.h.surekCikis.x, this.h.surekCikis.y, 'asagi'); return;
      }
    }
    const zemin = this.karo(p.x, p.y);
    if (d.salda && zemin === '~' && (this.h.balik || this.h.yabani) && ayakta().length && Math.random() < 0.06) {
      const l = this.h.balik || this.h.yabani;
      const top = l.reduce((s, x) => s + x[3], 0); let r = Math.random() * top, sec = l[0];
      for (const x of l) { r -= x[3]; if (r <= 0) { sec = x; break; } }
      SES.karsilasma(); await G.karart(0.15);
      const s = savas({ yabani: { id: sec[0], lv: sec[1] + Math.floor(Math.random() * (sec[2] - sec[1] + 1)) } });
      G.karanlik = 0; await this.savasSonu(await s); return;
    }
    if (this.h.yabani && ayakta().length && ((zemin === '"' && Math.random() < 0.1) || (this.h.magara && zemin === 'g' && Math.random() < 0.06) || (this.h.yolOrani && zemin === 'n' && Math.random() < this.h.yolOrani))) await this.karsilasma();
  }

  async karsilasma() {
    await ipucu('savas');
    const l = this.h.yabani, top = l.reduce((s, x) => s + x[3], 0);
    let r = Math.random() * top, sec = l[0];
    for (const x of l) { r -= x[3]; if (r <= 0) { sec = x; break; } }
    const lv = sec[1] + Math.floor(Math.random() * (sec[2] - sec[1] + 1));
    SES.karsilasma();
    for (let i = 0; i < 3; i++) { G.karanlik = 0.8; await G.bekle(4); G.karanlik = 0; await G.bekle(4); }
    await G.karart(0.15);
    const s = savas({ yabani: { id: sec[0], lv }, surek: !!this.h.surek });
    G.karanlik = 0;
    await this.savasSonu(await s);
  }

  async savasSonu(sonuc, ayar = {}) {
    if (sonuc === 'kaybetti' && !ayar.kaybedilebilir) { await this.bayilma(); return sonuc; }
    muzik(this.h.muzik);
    if (sonuc === 'kaybetti') hepsiniIyilestir();
    kaydet();
    return sonuc;
  }

  async bayilma() {
    const d = D();
    G.karanlik = 1;
    d.akce = Math.floor(d.akce / 2);
    hepsiniIyilestir();
    const o = d.sonOcak;
    if (o.donus) d.donus = o.donus;
    this.yukle(o.harita, o.x, o.y, 'yukari');
    if (this.h.girince && this.h.ic) await this.h.girince(this);
    kaydet();
    await G.ac(0.05);
    await G.soyle(o.harita === 'yurtIc' ? 'Anan yoldaşlarının yaralarını sardı. "Kendine dikkat et, yavrum."' : 'Otacı Ana yoldaşlarını iyileştirdi. Akçenin yarısını yolda düşürdün...');
  }

  async egiticiBak() {
    const p = this.p;
    for (const k of this.kisiler) {
      const e = k.tanim.egitici;
      if (!e || D().yenilen[k.tanim.id] || (e.aktif && !e.aktif())) continue;
      const [dx, dy] = YON[k.yon];
      for (let i = 1; i <= (e.gorus ?? 4); i++) {
        const x = k.x + dx * i, y = k.y + dy * i;
        if (x === p.x && y === p.y) { await this.egiticiSavas(k); return true; }
        if (!this.gecilir(x, y, true)) break;
      }
    }
    return false;
  }

  async egiticiSavas(k) {
    const e = k.tanim.egitici;
    muzik(null); SES.unlem();
    this.unlem = { k, t: 40 }; await G.bekle(40); this.unlem = null;
    // oyuncuya kadar yürü
    const p = this.p;
    for (;;) {
      const [dx, dy] = YON[k.yon];
      if (k.x + dx === p.x && k.y + dy === p.y) break;
      if (Math.abs(p.x - k.x) + Math.abs(p.y - k.y) <= 1) break;
      await this.kisiYuru(k, k.yon);
    }
    this.p.yon = TERS[k.yon];
    await this.egiticiDovus(k);
  }

  async egiticiDovus(k) {
    const e = k.tanim.egitici;
    await ipucu('savas');
    if (e.once) for (const t of [].concat(e.once)) await G.soyle(t);
    // takımı boş kalmış bir eğitici oyunu kilitlemesin: dövüş kazanılmış sayılır
    if (!e.takim || !e.takim.length) { console.error('Tamga Yolu: takımı boş eğitici', k.tanim.id); D().yenilen[k.tanim.id] = true; if (e.kazaninca) await e.kazaninca(this, 'kazandi'); kaydet(); return 'kazandi'; }
    const sonuc = await savas({ egitici: { ...e, kisi: k.tanim.kisi, ad: e.ad || k.tanim.ad }, kaybedilebilir: e.kaybedilebilir });
    await this.savasSonu(sonuc, e);
    if (sonuc === 'kazandi' || (e.kaybedilebilir && sonuc === 'kaybetti')) {
      D().yenilen[k.tanim.id] = true;
      if (e.kazaninca) await e.kazaninca(this, sonuc);
      kaydet();
    }
    return sonuc;
  }

  // ---- etkileşim ----
  // Baktığın yerde A ile ne yapılır (G158): etkilesim() ile aynı sıra, yan etkisiz
  eylemIpucu() {
    const p = this.p, [dx, dy] = YON[p.yon];
    let x = p.x + dx, y = p.y + dy;
    const anah0 = `${x},${y}`;
    if (this.h.etkilesim && this.h.etkilesim[anah0]) return 'A: BAK';
    const t = this.karo(x, y);
    if (t === 'c' || t === 'm') { x += dx; y += dy; }
    if (this.kisiOrada(x, y)) return 'A: KONUŞ';
    if (this.f.x === x && this.f.y === y && D().takim.length) return 'A: KONUŞ';
    const anah = `${x},${y}`;
    if (this.h.etkilesim && this.h.etkilesim[anah]) return 'A: BAK';
    if ((t === 'T' || t === 'Y') && this.h.tabela && this.h.tabela[anah]) return 'A: BAK';
    if (this.esyaOrada(x, y)) return 'A: AL';
    return null;
  }
  async etkilesim() {
    const p = this.p, [dx, dy] = YON[p.yon];
    let x = p.x + dx, y = p.y + dy;
    if (this.h.etkilesim && this.h.etkilesim[`${x},${y}`]) { await this.h.etkilesim[`${x},${y}`](this); return; }
    const t = this.karo(x, y);
    if (t === 'c' || t === 'm') { x += dx; y += dy; }
    const k = this.kisiOrada(x, y);
    if (k) {
      SES.tik();
      if (!k.sabitYon) k.yon = TERS[p.yon];
      const e = k.tanim.egitici;
      if (e && !D().yenilen[k.tanim.id] && (!e.aktif || e.aktif())) { await this.egiticiDovus(k); return; }
      if (k.tanim.konus) { await k.tanim.konus(this, k); return; }
      for (const s of [].concat(k.tanim.soz || '...')) await G.soyle(typeof s === 'function' ? s() : s);
      return;
    }
    if (this.f.x === x && this.f.y === y && D().takim.length) { await this.yoldasKonus(); return; }
    const anah = `${x},${y}`;
    if (this.h.etkilesim && this.h.etkilesim[anah]) { await this.h.etkilesim[anah](this); return; }
    if ((t === 'T' || t === 'Y') && this.h.tabela && this.h.tabela[anah]) { SES.tik(); await G.soyle(this.h.tabela[anah]); return; }
    const es = this.esyaOrada(x, y);
    if (es) {
      D().alinan[es.id] = true; esyaEkle(es.esya, es.n || 1); SES.esya();
      await G.soyle(`${D().ad}, ${es.n > 1 ? es.n + ' ' : ''}${ESYA[es.esya].ad} buldu!`);
      kaydet(); return;
    }
    if (t === 'f') { await this.fidanKes(x, y); return; }
    if (t === '~') {
      if (D().heybe.yuz && D().tamgalar[4] && !D().salda) {
        const c = await G.sor('Su derin. Sal kurup yüzülsün mü?', ['EVET', 'HAYIR']);
        if (c === 0) { D().salda = true; D().binekte = false; SES.kapi(); await this.oyuncuYuru([this.p.yon]); }
        return;
      }
      await G.soyle('Su berrak ve serin. Dibinde çakıl taşları parlıyor.'); return;
    }
    if (t === 'o') { await G.soyle('Ocağın ateşi çıtırdıyor. Bu ateş hiç söndürülmemiş.'); return; }
    if (t === 'y') { await G.soyle('Yumuşacık keçe döşek. Uykun geldi ama yol bekliyor!'); return; }
    if (t === 's') { await G.soyle('Ağır bir sandık. İçinde kilimler ve eski bir yay var.'); return; }
  }

  async yoldasKonus() {
    const m = D().takim[0], ad = YARATIK[m.id].ad;
    this.f.yon = TERS[this.p.yon];
    const o = m.can / m.maxCan;
    let s;
    if (m.can <= 0) s = `${ad} bitkin. Otacı Ana\'ya götürmelisin.`;
    else if (m.durum === 'zehir') s = `${ad} titriyor. Zehir canını yakıyor...`;
    else if (o < 0.4) s = `${ad} yorgun ama senden ayrılmıyor.`;
    else {
      const kurt = ['bozboru', 'gokboru', 'akboru', 'kangalcik', 'kangal', 'akbas', 'malaklicik', 'malakli', 'tazi'].includes(m.id), at = ['aktay', 'yagiz', 'kirat', 'yelati', 'tulpar', 'esek'].includes(m.id);
      const kus = ['atmaca', 'sungur', 'tugrul', 'dogancik', 'karakus', 'hudhud', 'leylek', 'akturna', 'baykuscuk', 'bozbaykus', 'kazcik', 'karskazi', 'kelaynak'].includes(m.id);
      const arslan = ['arslancik', 'arslan', 'uluarslan', 'pars', 'vankedisi', 'ankarakedisi'].includes(m.id);
      const l = arslan ? [`${ad} yelesini silkeledi!`, `${ad} küçük bir kükreme koyuverdi. Etraftaki kuşlar havalandı!`, `${ad} güneşe karşı gerinip esnedi.`, `${ad} başını eline sürttü. Sıcacık!`, `${ad} kuyruğunun ucuyla oynuyor.`]
        : kurt ? [`${ad} kuyruğunu salladı!`, `${ad} burnunu eline sürttü.`, `${ad} göğe bakıp kısa bir uluma koyuverdi!`, `${ad} etrafında fır döndü.`, `${ad} yolu kokluyor. Bir iz bulmuş gibi!`]
        : at ? [`${ad} başını omzuna dayadı.`, `${ad} neşeyle kişnedi!`, `${ad} toynağıyla toprağı eşeledi. Koşmak istiyor!`, `${ad} yelesini savurdu.`]
        : kus ? [`${ad} omzuna kondu!`, `${ad} gökyüzünde bir tur atıp yanına döndü.`, `${ad} keskin gözleriyle ufku tarıyor.`, `${ad} kanatlarını çırptı. Yel saçlarını savurdu!`, `${ad} gagasıyla saçını hafifçe çekiştirdi.`]
          : [`${ad} sana bakıyor. Mutlu görünüyor!`, `${ad} yanından hiç ayrılmıyor.`, `${ad} etrafı merakla süzüyor.`];
      s = l[Math.floor(Math.random() * l.length)];
    }
    SES.tik();
    await G.soyle(s);
  }

  async fidanKes(x, y) {
    const d = D();
    if (!d.heybe.kes || !d.tamgalar[2]) { await G.soyle('Yolu kapatan genç bir fidan. Kesilebilir gibi duruyor.'); return; }
    const m = d.takim.find((k) => k.can > 0);
    const c = await G.sor(`Fidan yolu kapatıyor. ${YARATIK[m.id].ad} kessin mi?`, ['EVET', 'HAYIR']);
    if (c !== 0) return;
    SES.carp(false);
    d.kesilen = d.kesilen || {}; d.kesilen[`${this.ad},${x},${y}`] = true; kaydet();
    await G.soyle(`${YARATIK[m.id].ad} fidanı kesti!`);
  }

  binekDegis() {
    const d = D();
    if (this.h.ic) return G.soyle('Burada ata binilmez!');
    d.binekte = !d.binekte; SES.kapi();
    return G.soyle(d.binekte ? `${d.ad} atına bindi!` : `${d.ad} atından indi.`);
  }

  async kaydir(yon) {
    SES.basamak();
    const don = ['asagi', 'sol', 'yukari', 'sag'];
    for (let n = 0; n < 80; n++) {
      const [dx, dy] = YON[yon];
      if (!this.gecilir(this.p.x + dx, this.p.y + dy)) break;
      this.p.yon = don[n % 4]; this.yoldasTakip();
      await new Promise((r) => { this.yuruyusR = r; this.p.hareket = { dx, dy, t: 0, sure: 6 }; });
      const y2 = this.h.kay[`${this.p.x},${this.p.y}`];
      if (y2) yon = y2;
    }
    this.p.yon = yon;
  }

  // ---- uçuş (Kartal Tüyü) ----
  async ucus() {
    const d = D();
    if (this.h.ic || this.h.magara || this.h.surek || this.h.karanlik) { await G.soyle('Burada uçulmaz. Açık göğün altına çık!'); return; }
    const m = d.takim.find((k) => k.can > 0 && YARATIK[k.id].t.some((t) => t === 'yel' || t === 'gok'));
    if (!m) { await G.soyle('KARTAL TÜYÜ hafifçe titredi... Takımında ayakta bir YEL ya da GÖK yoldaşı olmalı.'); return; }
    const l = ucusYerleri().filter((y) => d.bayrak['ugr_' + y.ad] && y.ad !== this.ad);
    if (!l.length) { await G.soyle('Henüz uçulacak başka bir oba yok.'); return; }
    const i = await G.secim([...l.map((y) => y.isim), 'VAZGEÇ'], 4, 4);
    if (i >= l.length) return;
    const y = l[i];
    d.salda = false; d.binekte = false;
    SES.yakalandi();
    await G.soyle(`${YARATIK[m.id].ad} kanatlandı! ${y.isim} yönüne uçuluyor...`);
    await this.isinla(y.ad, y.x, y.y, 'asagi');
  }

  // ---- olta ----
  async balikTut() {
    const [dx, dy] = YON[this.p.yon];
    if (this.karo(this.p.x + dx, this.p.y + dy) !== '~' || !this.h.balik) { await G.soyle('Burada olta atılmaz. Suya dönük durmalısın.'); return; }
    await G.soyle(`${D().ad} oltayı suya attı...`, {});
    await G.bekle(40 + Math.floor(Math.random() * 60));
    if (Math.random() < 0.3) { await G.soyle('Hiçbir şey vurmadı...'); return; }
    SES.unlem(); await G.soyle('Oo! Bir şey vurdu!');
    const l = this.h.balik, top = l.reduce((s, x) => s + x[3], 0);
    let r = Math.random() * top, sec = l[0];
    for (const x of l) { r -= x[3]; if (r <= 0) { sec = x; break; } }
    const lv = sec[1] + Math.floor(Math.random() * (sec[2] - sec[1] + 1));
    await G.karart(0.15);
    const s = savas({ yabani: { id: sec[0], lv } });
    G.karanlik = 0;
    await this.savasSonu(await s);
  }

  // ---- senaryo yardımcıları ----
  kisi(id) { return this.kisiler.find((k) => k.tanim.id === id); }
  kisiYuru(k, yon) {
    return new Promise((r) => {
      k.yon = yon; const [dx, dy] = YON[yon];
      k.hareket = { dx, dy, t: 0, sure: 16, r };
    });
  }
  async yuru(id, yonler) { const k = this.kisi(id); for (const y of yonler) await this.kisiYuru(k, y); }
  oyuncuYuru(yonler) {
    return (async () => {
      for (const y of yonler) {
        this.p.yon = y; this.yoldasTakip();
        const [dx, dy] = YON[y];
        await new Promise((r) => { this.yuruyusR = r; this.p.hareket = { dx, dy, t: 0, sure: 14 }; });
      }
    })();
  }
  async unlemGoster(id) { SES.unlem(); this.unlem = { k: this.kisi(id), t: 40 }; await G.bekle(40); this.unlem = null; }
  gizle(id) { this.kisiler = this.kisiler.filter((k) => k.tanim.id !== id); }
  goster(id) { const t = (this.h.kisiler || []).find((k) => k.id === id); if (t && !this.kisi(id)) this.kisiler.push({ ...t, tanim: t, hareket: null, bekle: 100 }); }
  async isinla(ad, x, y, yon) {
    // Tam Sürüm (G70): birinci yolun dışı kilitliyse kibar ekran; vazgeçerse bir adım geri
    if (kilitliMi(ad) && !(await tamSurumEkrani({ kapida: true }))) {
      const geri = { yukari: 'asagi', asagi: 'yukari', sol: 'sag', sag: 'sol' }[this.p.yon] || 'asagi';
      try { await this.oyuncuYuru([geri]); } catch { /* */ }
      return false;
    }
    await G.karart(0.15);
    this.yukle(ad, x, y, yon);
    kaydet();
    await G.ac(0.15);
    if (this.h.girince) await this.h.girince(this);
  }

  // ---- çizim ----
  pikselKonum(e) {
    let x = e.x * KARO, y = e.y * KARO, z = 0;
    if (e.hareket) {
      const o = e.hareket.t / e.hareket.sure;
      x += e.hareket.dx * KARO * o; y += e.hareket.dy * KARO * o;
      if (e.hareket.zipla) z = Math.sin(o * Math.PI) * 10;
    }
    return [x, y, z];
  }
  ciz(ctx) {
    ctx.fillStyle = this.h.ic ? '#000' : '#88c070'; ctx.fillRect(0, 0, GW, GH);
    // Harita 4/3 yakınlaştırılır: her piksel tam 4 ekran pikseli olur, telefonda daha okunaklı
    ctx.save(); ctx.scale(4 / 3, 4 / 3);
    this.dunyaCiz(ctx, GW * 3 / 4, GH * 3 / 4);
    ctx.restore();
    if (this.h.karanlik) {
      const g = ctx.createRadialGradient(GW / 2, GH / 2 - 6, 24, GW / 2, GH / 2 - 6, 130);
      g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.55, 'rgba(10,6,2,0.45)'); g.addColorStop(1, 'rgba(10,6,2,0.92)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, GW, GH);
    }
    if (this.h.hud) this.h.hud(ctx, this);
    this.rehberCiz(ctx);
    if (this.bolgeYazi > 0) {
      const y = this.bolgeYazi > 100 ? -(this.bolgeYazi - 100) * 1.4 : this.bolgeYazi < 20 ? -(20 - this.bolgeYazi) * 1.4 : 0;
      kutu(ctx, 4, 4 + y, yaziEni(ctx, this.h.ad) + 20, 24);
      yaz(ctx, this.h.ad, 14, 12 + y);
    }
  }
  // İlk adımlar (G158): ilk tamgaya kadar altta hedef şeridi, baktığın şeyde "A: KONUŞ / BAK / AL" (ilk iki tamgaya kadar)
  rehberCiz(ctx) {
    if (this.kilit || this.p.hareket || G.karanlik || !rehberAcik()) return;
    const n = D().tamgalar.filter(Boolean).length;
    const hedef = kisaHedef();
    const eylem = n < 2 ? this.eylemIpucu() : null;
    let alt = GH - 4;
    if (hedef) {
      const yan = (G.kare >> 5) % 2 ? 1 : 0.85;
      ctx.save(); ctx.globalAlpha = yan;
      kutu(ctx, 6, alt - 18, GW - 12, 18); yazSig(ctx, hedef, GW / 2, alt - 13, GW - 28, undefined, 8, 'center');
      ctx.restore(); alt -= 22;
    }
    if (eylem) { const w = yaziEni(ctx, eylem) + 16; kutu(ctx, GW / 2 - w / 2, alt - 18, w, 18); yaz(ctx, eylem, GW / 2, alt - 13, undefined, 8, 'center'); }
  }
  dunyaCiz(ctx, GW, GH) {
    const [ppx, ppy] = this.pikselKonum(this.p);
    const kx = Math.round(ppx - (GW / 2 - 8)), ky = Math.round(ppy - (GH / 2 - 12));
    const kare = (G.kare >> 5) % 2;
    const x0 = Math.floor(kx / KARO), y0 = Math.floor(ky / KARO);
    for (let j = y0; j <= y0 + Math.ceil(GH / KARO); j++) for (let i = x0; i <= x0 + Math.ceil(GW / KARO); i++) {
      const t = this.karo(i, j);
      if (this.h.ic && (i < 0 || j < 0 || i >= this.gen || j >= this.yuk)) continue;
      const hk = this.hisirti && this.hisirti.x === i && this.hisirti.y === j ? 1 : 0;
      karoCiz(ctx, t, i * KARO - kx, j * KARO - ky, t === '~' ? kare : hk);
    }
    for (const b of this.h.binalar || []) binaCiz(ctx, b.tur, b.x * KARO - kx, b.y * KARO - ky);
    for (const e of this.h.esyalar || []) if (!D().alinan[e.id]) {
      const im = KAROLAR.i; ctx.drawImage(im, 2, 3, 12, 12, e.x * KARO - kx + 2, e.y * KARO - ky + 3, 12, 12);
    }
    if (this.h.ciz) this.h.ciz(ctx, kx, ky, this);
    // varlıklar (y'ye göre sıralı)
    const varlik = [];
    for (const k of this.kisiler) varlik.push({ e: k, tur: 'kisi' });
    if (D().takim.length && !this.yoldasGizli && !D().salda && !this.h.surek) varlik.push({ e: this.f, tur: 'yoldas' });
    varlik.push({ e: this.p, tur: 'oyuncu' });
    varlik.sort((a, b) => this.pikselKonum(a.e)[1] - this.pikselKonum(b.e)[1]);
    for (const v of varlik) {
      const [x, y, z] = this.pikselKonum(v.e);
      const sx = Math.round(x - kx), sy = Math.round(y - ky);
      if (sx < -32 || sy < -32 || sx > GW + 16 || sy > GH + 16) continue;
      if (z) { ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(sx + 8, sy + 14, 6, 2, 0, 0, 7); ctx.fill(); }
      if (v.tur === 'yoldas') {
        const m = D().takim[0];
        const ayna = v.e.yon === 'sag';
        const im = kalip('y_' + m.id, YARATIK[m.id].c, YARATIK[m.id].r, ayna);
        const s = Math.min(1, 16 / Math.max(im.width, im.height)) * (im.width > 20 ? 1.2 : 1);
        const w = im.width * s, h = im.height * s;
        const zip = v.e.hareket ? Math.abs(Math.sin(v.e.hareket.t / v.e.hareket.sure * Math.PI)) * 2 : (G.kare >> 4) % 2;
        ctx.drawImage(im, sx + 8 - w / 2, sy + 15 - h - zip, w, h);
      } else {
        const e = v.e;
        const yurur = e.hareket && e.hareket.t > e.hareket.sure / 2 && !e.hareket.zipla;
        const kare2 = yurur ? (v.tur === 'oyuncu' ? (e.adim ? 1 : 2) : ((e.x + e.y) % 2) + 1) : '';
        const tur = v.tur === 'oyuncu' ? D().kisi : e.tanim.kisi;
        if (v.tur === 'oyuncu' && D().salda) { ctx.fillStyle = '#5a3a1c'; ctx.fillRect(sx, sy + 8, 16, 7); ctx.fillStyle = '#a0703a'; for (let i = 0; i < 4; i++) ctx.fillRect(sx + 1 + i * 4, sy + 9, 3, 5); }
        if (v.tur === 'oyuncu' && D().binekte) {
          const at = kalip('binekAt', YARATIK.aktay.c, null, e.yon === 'sag');
          ctx.drawImage(at, sx + 8 - at.width / 2, sy + 15 - at.height - z);
          const ust = kisiKalip(tur, e.yon, '');
          ctx.drawImage(ust, 0, 0, ust.width, 11, sx + 8 - Math.floor(ust.width / 2), sy - 6 - z, ust.width, 11);
          continue;
        }
        const im = kisiKalip(tur, e.yon, kare2);
        ctx.drawImage(im, sx + 8 - Math.floor(im.width / 2), sy - 3 - z);
      }
      if (!v.e.hareket && this.karo(v.e.x, v.e.y) === '"') otOrtu(ctx, sx, sy, (this.hisirti && this.hisirti.x === v.e.x && this.hisirti.y === v.e.y) ? 1 : 0);
    }
    if (this.unlem && this.unlem.k) {
      const [x, y] = this.pikselKonum(this.unlem.k);
      const sx = x - kx + 4, sy = y - ky - 14;
      ctx.fillStyle = '#1a120a'; ctx.fillRect(sx, sy, 9, 11); ctx.fillStyle = '#fff'; ctx.fillRect(sx + 1, sy + 1, 7, 9);
      ctx.fillStyle = '#c94a35'; ctx.fillRect(sx + 3, sy + 2, 3, 4); ctx.fillRect(sx + 3, sy + 7, 3, 2);
    }
  }
}

// Uçulabilecek yerler: Otacı yurdu olan obalar (kapının önüne inilir) ve Ak Oba
export function ucusYerleri() {
  const l = [];
  for (const [ad, h] of Object.entries(HARITA)) {
    if (h.ic) continue;
    const b = (h.binalar || []).find((b) => b.tur === 'otaci' || b.tur === 'sifa' || b.hedef === 'yurtIc');
    if (!b) continue;
    const [w, hh] = BINA_OLCU[b.tur];
    l.push({ ad, isim: h.ad, x: b.x + Math.floor(w / 2), y: b.y + hh });
  }
  const once = ['akOba', 'yesilOba', 'sogut'];
  return l.sort((a, b) => (once.indexOf(a.ad) + 1 || 99) - (once.indexOf(b.ad) + 1 || 99));
}
