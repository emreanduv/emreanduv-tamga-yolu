/* Eşitleme deneme tezgâhı: sahte iCloud, sahte saat, birden çok cihaz. Tarayıcı ve bağımlılık istemez.
   node ortak/testler/esitle-denetimi.mjs                 → v2 (ortak/esitle.js): bütün senaryolar + rastgele uzun koşular
   DOSYA=ortak/testler/esitle-v1.js node ...              → başka sürümle (v1'de A, B, C kırmızıdır)
   KOSU=300 TOHUM=1 ADIM=60 BUL=ad                        → rastgele koşu sayısı, ilk tohum, adım sayısı, yalnız adı geçen senaryo */
import vm from 'node:vm'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const BU = path.dirname(fileURLToPath(import.meta.url));
const derle = (f) => new vm.Script(fs.readFileSync(f, 'utf8'), { filename: path.basename(f) });
const YENI = derle(process.env.DOSYA || path.join(BU, '../esitle.js')), V1 = derle(path.join(BU, 'esitle-v1.js'));
const K = 'oyun_kayit_v1', T0 = 1.79e12, GUN = 864e5;

// ---- Sahte saat
class Dunya {
  constructor(tohum = 1) { this.t = 0; this.kuyruk = []; this.no = 0; this.s = tohum; this.sunucu = {}; this.cihazlar = []; }
  r() { this.s = (this.s + 0x6D2B79F5) | 0; let t = Math.imul(this.s ^ (this.s >>> 15), 1 | this.s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  sonra(ms, f) { const i = { z: this.t + Math.max(0, +ms || 0), n: ++this.no, f }; this.kuyruk.push(i); return i; }
  async bekle(ms) {
    const son = this.t + ms;
    for (;;) {
      await new Promise(setImmediate);
      let e = null; for (const i of this.kuyruk) if (i.z <= son && (!e || i.z < e.z || (i.z === e.z && i.n < e.n))) e = i;
      if (!e) break;
      this.kuyruk.splice(this.kuyruk.indexOf(e), 1); this.t = Math.max(this.t, e.z); e.f();
    }
    this.t = son;
  }
}
const OLDU = { oldu: 1 };
class Cihaz {
  constructor(d, ad, o = {}) {
    Object.assign(this, { d, ad, betik: YENI, saat: 0, oku: 5, yaz: 5, ag: 200, ilk: 0, ayar: null, cevrimici: true, yazHata: 0, okuHata: 0, icloud: true, secim: 'cihaz', surum: 1, goc: false, sinir: Infinity }, o);
    this.disk = new Map(); this.kv = {}; this.indi = !this.ilk; if (this.indi) this.kv = { ...d.sunucu }; this.bekleyen = {}; this.sorulan = []; this.yenileme = 0; this.no = 0; this.olu = true; d.cihazlar.push(this);
  }
  simdi() { return T0 + this.d.t + this.saat; }
  // ---- iCloud: yazış önce cihazdaki kopyaya, sonra sunucuya; sunucuda son ulaşan kalır; öbür cihazlara olayla iner
  kvYaz(d) { for (const k in d) { if (typeof d[k] === 'string') { this.kv[k] = d[k]; this.bekleyen[k] = d[k]; } } this.d.sonra(this.ag, () => this.yolla()); }
  yolla() {
    if (!this.cevrimici || !this.icloud || !this.indi) return;
    const b = this.bekleyen; this.bekleyen = {}; if (!Object.keys(b).length) return; Object.assign(this.d.sunucu, b);
    for (const c of this.d.cihazlar) if (c !== this) this.d.sonra(c.ag, () => c.in());
  }
  in() {
    if (!this.cevrimici || !this.icloud || !this.indi) return; const deg = [];
    for (const k in this.d.sunucu) if (!(k in this.bekleyen) && this.kv[k] !== this.d.sunucu[k]) { this.kv[k] = this.d.sunucu[k]; deg.push(k); }
    if (deg.length && this.olay) this.olay({ anahtarlar: deg });
  }
  ilkIndir() { if (this.indi) return; if (!this.cevrimici) return; this.indi = true; if (this.kazanan !== 'yerel') for (const k in this.d.sunucu) delete this.bekleyen[k]; this.in(); this.yolla(); }
  ag_(v) { this.cevrimici = v; if (v) { this.yolla(); this.in(); if (!this.indi) this.d.sonra(this.ilk, () => this.ilkIndir()); } }
  // ---- Uygulama
  ac(dokunmadan = true) {
    this.kapat(); const c = this, no = ++this.no, canli = () => c.no === no && !c.olu; this.olu = false; const zaman = new Set();
    class Storage {
      get length() { return this.m.size; } key(i) { return [...this.m.keys()][i] ?? null; }
      getItem(k) { return this.m.has(String(k)) ? this.m.get(String(k)) : null; }
      setItem(k, v) { if (this.kes) this.kes(); this.m.set(String(k), String(v)); }
      removeItem(k) { if (this.kes) this.kes(); this.m.delete(String(k)); } clear() { if (this.kes) this.kes(); this.m.clear(); }
    }
    const ls = new Storage(), ss = new Storage(); ls.m = this.disk; ss.m = this.oturum || (this.oturum = new Map());
    ls.kes = () => { if (!canli()) throw OLDU; if (c.kesim != null && c.kesim-- <= 0) { c.kesim = null; c.olu = true; throw OLDU; } };
    const din = {}, dinle = (o, f) => (din[o] = din[o] || []).push(f);
    this.olayVer = (o, e = {}) => { let dur = false; const ev = { type: o, target: null, preventDefault() {}, stopPropagation() {}, stopImmediatePropagation() { dur = true; }, ...e }; for (const f of din[o] || []) { if (dur) break; try { f(ev); } catch (h) { if (h !== OLDU) throw h; } } };
    const el = () => ({ style: {}, at: {}, ch: [], setAttribute(a, b) { this.at[a] = b; }, getAttribute(a) { return this.at[a] ?? null; }, appendChild(x) { this.ch.push(x); x.parentNode = this; if (x.id === 'esitle-soru') { c.soru = x; c.sorulan.push(x.ch[0].ch[0].textContent); if (c.secim) c.d.sonra(500, () => { if (canli() && c.soru === x) c.yanitla(c.secim); }); } }, removeChild(x) { x.parentNode = null; if (c.soru === x) c.soru = null; }, focus() {} });
    this.soru = null;
    const doc = { __proto__: { get hidden() { return !!doc.arkada; }, get visibilityState() { return doc.arkada ? 'hidden' : 'visible'; } }, readyState: this.yukleme ? 'loading' : 'complete', documentElement: { lang: 'tr' }, body: el(), createElement: el, addEventListener: dinle, dispatchEvent: (e) => c.olayVer(e.type, e) }; this.doc = doc;
    class Event { constructor(t, o) { Object.assign(this, o, { type: t }); } }
    const sar = (f) => () => { if (!canli()) return; try { f(); } catch (e) { if (e !== OLDU) throw e; } };
    const w = { localStorage: ls, sessionStorage: ss, Storage, document: doc, navigator: { language: 'tr-TR' }, console,
      setTimeout: (f, ms) => { const i = c.d.sonra(ms, () => { zaman.delete(i.n); sar(f)(); }); zaman.add(i.n); return i.n; }, clearTimeout: (n) => { const i = c.d.kuyruk.findIndex((x) => x.n === n); if (i >= 0) c.d.kuyruk.splice(i, 1); zaman.delete(n); },
      addEventListener: dinle, dispatchEvent: (e) => c.olayVer(e.type, e), Event, CustomEvent: Event,
      setInterval: (f, ms) => { if (!c.aralik) return 0; const a = { n: 0 }, don = () => { a.n = w.setTimeout(() => { f(); if (!a.dur) don(); }, ms); }; don(); return a; }, clearInterval: (a) => { if (a) { a.dur = 1; w.clearTimeout(a.n); } },
      location: { reload() { if (!canli()) return; c.yenileme++; c.olayVer('pagehide'); c.d.sonra(20, () => { if (c.no === no) c.ac(); }); } } };
    Object.assign(w, this.ayar || {}); w.window = w;
    class Tarih extends Date { constructor(...a) { if (a.length) super(...a); else super(c.simdi()); } static now() { return c.simdi(); } } w.Date = Tarih;
    // Yerel cevap her zaman eşzamansızdır; sayfa kapandıysa gelmez
    const cevap = (ms, is) => ({ then(a, b) { return new Promise((x, y) => { if (ms === Infinity) return; c.d.sonra(ms, () => { if (!canli()) return; let r, h; try { r = is(); } catch (e) { h = e; } try { x(h ? b && b(h) : a && a(r)); } catch (e) { y(e); } }); }); }, catch() {} });
    const plugin = {
      oku: () => { const f = () => { if (c.okuHata > 0) { c.okuHata--; throw new Error('okunamadı'); } return { degerler: { ...c.kv }, icloud: c.icloud }; }; return sarSoz(cevap(typeof c.oku === 'function' ? c.oku() : c.oku, f)); },
      yaz: (o) => { const f = () => { if (c.yazHata > 0) { c.yazHata--; throw new Error('yazılamadı'); } c.kvYaz(o.degerler); }; return sarSoz(cevap(c.yaz, f)); },
      addListener: (o, f) => { c.olay = (x) => { if (canli()) sar(() => f(x))(); }; } };
    function sarSoz(s) { return { then(a, b) { return sarSoz2(s.then((r) => (a ? a(r) : r), (e) => { if (b) return b(e); throw e; })); } }; }
    function sarSoz2(p) { p = p.then((x) => x, (e) => { if (e !== OLDU) c.hata = e; }); return { then: (a, b) => sarSoz2(p.then(a, b)), catch: (b) => sarSoz2(p.catch(b)) }; }
    w.Capacitor = { isNativePlatform: () => true, Plugins: { Esitle: plugin } };
    this.w = vm.createContext(w); this.ls = ls; vm.runInContext('Math', this.w).random = () => c.d.r();
    this.dene(() => { this.betik.runInContext(this.w); this.oyunBasla(); });
    if (this.yukleme) this.d.sonra(this.yukleme, () => { if (canli()) { doc.readyState = 'complete'; this.olayVer('load'); } });
    if (this.ilk && !this.indi) this.d.sonra(this.ilk, () => this.ilkIndir());
    return this;
  }
  dene(f) { try { return f(); } catch (e) { if (e !== OLDU) throw e; } }
  kapat() { this.olu = true; this.no++; this.soru = null; this.olay = null; }
  arka() { if (this.olu) return; this.dene(() => { this.doc.arkada = true; this.olayVer('visibilitychange'); }); }
  on() { if (this.olu) return; this.dene(() => { this.doc.arkada = false; this.olayVer('visibilitychange'); }); }
  dokun() { if (!this.olu) this.olayVer('pointerdown'); }
  yanitla(s) { if (!this.soru) return false; const x = this.soru.ch[0].ch.find((e) => e.at['data-secim'] === s || (s === 'cihaz' && e.at['data-secim'] === 'sonra')); this.soruTipi = this.soru.ch[0].ch[0].textContent; if (this.secince) this.secince(s, this.soruTipi); this.dene(() => this.olayVer('click', { target: x })); return true; }
  // ---- Oyun: gerçek oyunlardaki gibi açılışta kaydı belleğe alır, göç varsa hemen yazar, sonra hep bellektekini yazar
  oyunBasla() {
    const s = this.ls.getItem(K); this.S = { seviye: 1, altin: 0, yildiz: [], dil: null, ayar: { ses: true, muzik: 80 }, v: 1 };
    if (s) Object.assign(this.S, JSON.parse(s));
    if (this.goc && this.S.v < this.surum) { this.S.v = this.surum; this.S.sinir38 = 38; this.kaydet(); }
    else if (!s && this.varsayilanYaz) this.kaydet();
  }
  kaydet() { this.dene(() => this.ls.setItem(K, JSON.stringify(this.S))); }
  oyna(n = 1) { if (this.olu) return; this.dokun(); if (this.soru) return; for (; n--;) { this.S.seviye++; this.S.altin += 10; this.S.yildiz.push(3); } this.S.son = this.simdi(); this.kaydet(); }
  sil() { this.dokun(); this.dene(() => this.ls.removeItem(K)); this.S = { seviye: 1, altin: 0, yildiz: [], v: this.surum }; }
  yerel() { const s = this.disk.get(K); return s ? JSON.parse(s).seviye : 0; }
  yedek() { return ['·eski', '·eski2', '·eski3'].map((e) => this.disk.get(K + e)).filter(Boolean).map((s) => JSON.parse(s).seviye); }
}
const bulut = (d) => { const b = d.sunucu[K] && JSON.parse(d.sunucu[K]); return b ? (b.v == null ? 'silindi' : JSON.parse(b.v).seviye) : 'yok'; };
const kayitJ = (sv, ek = {}) => JSON.stringify({ seviye: sv, altin: sv * 10, yildiz: Array(sv - 1).fill(3), dil: 'tr', ayar: { ses: true, muzik: 80 }, v: 1, ...ek });
const ozet = (v) => { let h = 5381; for (let i = 0; i < v.length; i++) h = ((h << 5) + h + v.charCodeAt(i)) | 0; return v.length + ':' + h; };
const v1Koy = (c, sv, t) => { const j = kayitJ(sv); c.disk.set(K, j); c.disk.set(K + '·t', String(t)); c.disk.set(K + '·h', ozet(j)); };
const v1Bulut = (d, sv, t) => { d.sunucu[K] = JSON.stringify({ t, v: sv ? kayitJ(sv) : null }); };

// ---- Senaryolar
const SEN = [], sen = (ad, f) => SEN.push([ad, f]); let hatalar = [];
const esit = (a, b, ne) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${ne}: ${JSON.stringify(a)}, beklenen ${JSON.stringify(b)}`); };
const dogru = (x, ne) => { if (!x) throw new Error(ne); };
for (const ms of [5, 300, 3000, 30000]) {
  sen(`A eski cihaz açılışta göç yazar, bulut ${ms} ms sonra gelir`, async (d) => {
    v1Bulut(d, 40, T0 - GUN); const c = new Cihaz(d, 'eski', { oku: ms, goc: true, surum: 2 }); v1Koy(c, 5, T0 - 9 * GUN); c.ac(); await d.bekle(ms * 3 + 90000);
    esit([c.yerel(), bulut(d)], [40, 40], 'yerel, bulut');
  });
  sen(`B bulut önce boş, gerçek kayıt ${ms} ms sonra; açılışta varsayılan yazılır`, async (d) => {
    v1Bulut(d, 40, T0 - GUN); const c = new Cihaz(d, 'yeni', { ilk: ms, varsayilanYaz: true, kazanan: 'yerel' }).ac(); await d.bekle(ms + 90000);
    esit([c.yerel(), bulut(d)], [40, 40], 'yerel, bulut');
  });
  sen(`C bulut cevap vermeden silinir (${ms} ms)`, async (d) => {
    v1Bulut(d, 40, T0 - GUN); const c = new Cihaz(d, 'c', { oku: ms }); v1Koy(c, 40, T0 - GUN); c.ac(); await d.bekle(2); c.sil(); await d.bekle(ms * 3 + 90000); c.ac(); await d.bekle(ms * 3 + 90000);
    esit([c.yerel(), bulut(d)], [0, 'silindi'], 'yerel, bulut');
  });
  for (const bos of [false, true]) sen(`D "Devam Et" 100 ms'de, bulut ${bos ? 'önce boş, ' : ''}${ms} ms'de`, async (d) => {
    v1Bulut(d, 40, T0 - GUN); const c = new Cihaz(d, 'eski', { ...(bos ? { ilk: ms, kazanan: 'yerel' } : { oku: ms }), secim: null }); v1Koy(c, 5, T0 - 9 * GUN); c.ac();
    await d.bekle(100); if (ms > 100) { c.oyna(); for (let i = 0; i < 30; i++) { await d.bekle(1500); c.oyna(); } } await d.bekle(ms * 2 + 1000);
    esit(bulut(d), 40, 'karar verilmeden bulut'); if (ms <= 100) return esit(c.yerel(), 40, 'yerel');
    const s = c.S.seviye; dogru(s > 5 && c.yerel() === s, 'oyun ortasında yerel değişti: ' + c.yerel()); esit(c.yenileme, 0, 'oyun ortasında yenileme');
    if (!c.soru) { c.arka(); await d.bekle(3000); c.on(); await d.bekle(ms + 200); } dogru(c.soru, 'soru gelmedi');
    await d.bekle(1000); c.yanitla('bulut'); await d.bekle(ms * 2 + 5000); esit([c.yerel(), c.yedek()[0], bulut(d)], [40, s, 40], 'yerel, yedek, bulut');
  });
}
sen('C yazış başarısız, silme geri gelmez', async (d) => {
  const c = new Cihaz(d, 'c').ac(); await d.bekle(61000); c.oyna(9); await d.bekle(9000); esit(bulut(d), 10, 'ön koşul'); c.yazHata = 3; c.sil(); await d.bekle(20); c.ac(); await d.bekle(100000);
  esit([c.yerel(), bulut(d)], [0, 'silindi'], 'yerel, bulut');
});
sen('C çevrimdışı silinir, yeniden açılır, sonra yeni oyun: yeni oyun silinmez, eski dönmez', async (d) => {
  const a = new Cihaz(d, 'a').ac(), b = new Cihaz(d, 'b').ac(); await d.bekle(61000); a.oyna(9); await d.bekle(9000); b.kapat(); a.ag_(false); a.sil(); await d.bekle(3000); a.ac(); await d.bekle(3000); a.oyna(2); await d.bekle(3000);
  a.ag_(true); await d.bekle(9000); b.ac(); await d.bekle(9000); esit([a.yerel(), b.yerel(), bulut(d)], [3, 3, 3], 'a, b, bulut');
});
sen('Silmeden sonra başka cihazda oynanmışsa sorulur', async (d) => {
  const a = new Cihaz(d, 'a', { secim: null }).ac(), b = new Cihaz(d, 'b').ac(); await d.bekle(61000); a.oyna(9); await d.bekle(9000); b.on(); await d.bekle(3000); a.ag_(false); a.sil(); await d.bekle(3000); b.oyna(5); await d.bekle(3000); const s = b.yerel(); a.ag_(true); await d.bekle(3000); a.ac(); await d.bekle(3000);
  dogru(a.soru, 'sorulmadı'); esit(bulut(d), s, 'bulut');
});
sen('Sıradan akış: iki cihaz sırayla, soru yok', async (d) => {
  const a = new Cihaz(d, 'a').ac(), b = new Cihaz(d, 'b'); await d.bekle(61000); a.oyna(5); await d.bekle(4000); a.kapat();
  for (let i = 0; i < 4; i++) for (const c of [b, a]) { c.ac(); await d.bekle(3000); c.oyna(2); await d.bekle(4000); c.arka(); c.kapat(); await d.bekle(3000); }
  esit([a.yerel(), bulut(d), a.sorulan.length + b.sorulan.length], [22, 22, 0], 'a, bulut, soru');
});
sen('İki taraf ayrı ayrı oynar: sorulur; "Bu cihaz" kalır, öteki yedek, öbür cihaz da ona geçer', async (d) => {
  const a = new Cihaz(d, 'a').ac(), b = new Cihaz(d, 'b').ac(); await d.bekle(61000); a.oyna(5); await d.bekle(4000); a.kapat(); b.ac(); await d.bekle(2000); b.ag_(false); b.oyna(3); await d.bekle(3000); b.kapat(); a.ac(); await d.bekle(100); a.oyna(7); await d.bekle(3000); a.kapat();
  b.ac(); await d.bekle(500); b.ag_(true); await d.bekle(3000); a.ac(); await d.bekle(5000); b.ac(); await d.bekle(5000);
  esit([a.sorulan.length + b.sorulan.length, a.yerel(), b.yerel(), bulut(d), a.yedek()[0]], [1, 13, 13, 13, 9], 'soru, a, b, bulut, yedek');
});
sen('"iCloud" seçilir: bulut gelir, bu cihazdaki yedek olur; bellekteki eski kayıt üstüne yazamaz', async (d) => {
  v1Bulut(d, 40, T0 - GUN); const c = new Cihaz(d, 'c', { oku: 300, secim: 'bulut' }); v1Koy(c, 5, T0 - 9 * GUN); c.ac(); c.oyna(2); await d.bekle(300); await d.bekle(505); c.kaydet(); await d.bekle(9000);
  esit([c.yerel(), c.yedek()[0], bulut(d)], [40, 7, 40], 'yerel, yedek, bulut');
});
sen('"Sonra" (Esc): iki kayıt da durur, sonraki açılışta yine sorulur', async (d) => {
  v1Bulut(d, 40, T0 - GUN); const c = new Cihaz(d, 'c', { oku: 300, secim: null }); v1Koy(c, 5, T0 - 9 * GUN); c.ac(); c.oyna(2); await d.bekle(1000); dogru(c.soru, 'soru yok'); c.olayVer('keydown', { key: 'Escape' }); await d.bekle(9000);
  esit([c.yerel(), bulut(d), !!c.soru], [7, 40, false], 'yerel, bulut, soru'); c.ac(); await d.bekle(1000); dogru(c.soru, 'yeniden sorulmadı');
});
sen('Yanlışlıkla dokunma: pencere açılır açılmaz gelen dokunuş seçim yapmaz', async (d) => {
  v1Bulut(d, 40, T0 - GUN); const c = new Cihaz(d, 'c', { oku: 300, secim: null }); v1Koy(c, 5, T0 - 9 * GUN); c.ac(); c.oyna(2); await d.bekle(320); dogru(c.soru, 'soru yok'); c.yanitla('bulut'); await d.bekle(3000); esit([c.yerel(), bulut(d), !!c.soru], [7, 40, true], 'yerel, bulut, soru');
});
sen('Oyun ortasında başka cihazdan ilerleme gelir: yenilenmez; dönüşte yüklenir', async (d) => {
  const a = new Cihaz(d, 'a').ac(), b = new Cihaz(d, 'b', { secim: null }); await d.bekle(61000); a.oyna(5); await d.bekle(4000); b.ac(); await d.bekle(20000); b.dokun(); await d.bekle(1000); a.oyna(3); await d.bekle(9000);
  const y = b.yenileme; esit([b.yerel(), !!b.soru], [6, false], 'b, soru'); b.arka(); await d.bekle(3000); b.on(); await d.bekle(5000); esit([b.yerel(), b.yenileme - y], [9, 1], 'b, yenileme');
});
for (const [ad, s1, s2] of [['a 5 yıl ileride', 5 * 365 * GUN, 0], ['a 5 yıl geride', -5 * 365 * GUN, 0], ['ikisi de yanlış', -900 * GUN, 900 * GUN]]) sen('Saat yanlış: ' + ad, async (d) => {
  const a = new Cihaz(d, 'a', { saat: s1 }).ac(), b = new Cihaz(d, 'b', { saat: s2 }); await d.bekle(61000); a.oyna(5); await d.bekle(4000); a.kapat();
  for (let i = 0; i < 3; i++) for (const c of [b, a]) { c.ac(); await d.bekle(3000); c.oyna(2); await d.bekle(4000); c.kapat(); await d.bekle(1000); }
  esit([a.yerel(), bulut(d), a.sorulan.length + b.sorulan.length], [18, 18, 0], 'a, bulut, soru');
});
sen('Öbür cihazda v1: v2\'nin yazdığını okur, v1\'in ilerlemesi v2\'ye gelir', async (d) => {
  const a = new Cihaz(d, 'v2').ac(), b = new Cihaz(d, 'v1', { betik: V1 }); await d.bekle(61000); a.oyna(5); await d.bekle(4000); a.kapat();
  for (let i = 0; i < 3; i++) for (const c of [b, a]) { c.ac(); await d.bekle(3000); c.oyna(2); await d.bekle(4000); c.arka(); c.kapat(); await d.bekle(1000); }
  esit([a.yerel(), bulut(d), a.sorulan.length], [18, 18, 0], 'v2, bulut, soru');
});
sen('Öbür cihazda v1 eski kaydı "yeni" diye yazar: v2 sormadan geri düşmez', async (d) => {
  const a = new Cihaz(d, 'v2', { secim: null }).ac(); await d.bekle(61000); a.oyna(39); await d.bekle(4000); const b = new Cihaz(d, 'v1', { betik: V1, oku: 300, goc: true, surum: 2 }); v1Koy(b, 5, T0 - 9 * GUN); b.ac(); b.ls.m.set(K, kayitJ(5, { v: 2, sinir38: 38 })); await d.bekle(4000);
  esit(bulut(d), 5, 'ön koşul: v1 ezdi'); a.arka(); await d.bekle(1000); a.ac(); await d.bekle(2000); esit([a.yerel(), !!a.soru], [40, true], 'v2, soru'); a.yanitla('cihaz'); await d.bekle(4000); b.ac(); await d.bekle(4000); esit([b.yerel(), bulut(d)], [40, 40], 'v1, bulut');
});
sen('v1 siler: v2\'de de silinir', async (d) => {
  const a = new Cihaz(d, 'v2').ac(), b = new Cihaz(d, 'v1', { betik: V1 }); await d.bekle(61000); a.oyna(5); await d.bekle(4000); a.kapat(); b.ac(); await d.bekle(3000); b.sil(); await d.bekle(3000); a.ac(); await d.bekle(3000); esit([a.yerel(), bulut(d)], [0, 'silindi'], 'v2, bulut');
});
sen('Eklenti hiç cevap vermez: oyun oynanır, kayıt yerinde, sonra gelince eşitlenir', async (d) => {
  const a = new Cihaz(d, 'a', { oku: Infinity }).ac(); a.oyna(4); await d.bekle(400000); esit([a.yerel(), bulut(d), a.w.ESITLE.durum], [5, 'yok', 'hata'], 'yerel, bulut, durum'); a.oku = 5; a.ac(); await d.bekle(70000); esit(bulut(d), 5, 'bulut');
});
sen('Yazış 6 kez başarısız: ilerleme sonunda ulaşır', async (d) => {
  const a = new Cihaz(d, 'a', { yazHata: 6 }).ac(); await d.bekle(61000); a.oyna(4); await d.bekle(2e6); esit([a.yerel(), bulut(d)], [5, 5], 'yerel, bulut');
});
sen('iCloud\'a sığmayan kayıt: yerel durur, gönderilmez', async (d) => {
  const a = new Cihaz(d, 'a').ac(); await d.bekle(61000); a.S.gunluk = 'ş'.repeat(600000); a.oyna(4); await d.bekle(20000); esit([a.yerel(), bulut(d), a.w.ESITLE.durum], [5, 'yok', 'buyuk'], 'yerel, bulut, durum'); a.ac(); await d.bekle(3000); esit(a.yerel(), 5, 'yerel');
});
sen('iCloud\'dan çıkılır ya da kaydı boş başka hesaba geçilir: yerel kayıt durur', async (d) => {
  const a = new Cihaz(d, 'a').ac(); await d.bekle(61000); a.oyna(4); await d.bekle(4000); a.kapat(); a.kv = {}; d.sunucu = {}; a.icloud = false; a.ac(); await d.bekle(90000); a.oyna(1); await d.bekle(9000); a.ac(); await d.bekle(9000); esit(a.yerel(), 6, 'yerel');
});
sen('Başka hesabın kaydı gelir: sormadan ezilmez', async (d) => {
  const a = new Cihaz(d, 'a', { secim: null }).ac(); await d.bekle(61000); a.oyna(4); await d.bekle(4000); a.kapat(); d.sunucu = { [K]: JSON.stringify({ t: T0 + GUN, v: kayitJ(30), c: { cbaska: 7 } }) }; a.kv = { ...d.sunucu }; a.ac(); await d.bekle(3000); esit([a.yerel(), !!a.soru, bulut(d)], [5, true, 30], 'yerel, soru, bulut');
});
sen('Eşitlenmiş cihazda bulut boş görünür, 5 dk sonra gelir: bu arada hiçbir şey gönderilmez', async (d) => {
  const a = new Cihaz(d, 'a').ac(); await d.bekle(61000); a.oyna(4); await d.bekle(4000); a.kapat(); d.sunucu[K] = JSON.stringify({ t: T0 + GUN, v: kayitJ(40), c: { ...JSON.parse(d.sunucu[K]).c, cb: 9 } }); a.kv = {}; a.indi = false; a.ilk = 300000; a.kazanan = 'yerel'; a.ac(); await d.bekle(100); a.oyna(1); await d.bekle(310000); esit(bulut(d), 40, 'bulut'); a.ac(); await d.bekle(3000); esit([a.sorulan.length, a.yedek()[0]], [1, 40], 'soru, yedek');
});
sen('Önek gezen "Verilerimi sil" mezar taşını götürmez; ayar anahtarları sormadan eşitlenir; satın alma hakkı geri düşmez', async (d) => {
  const a = new Cihaz(d, 'a').ac(), b = new Cihaz(d, 'b').ac(); await d.bekle(61000); a.dokun(); a.ls.setItem('mranduv_grafik', 'dusuk'); a.ls.setItem('oyun.tam', '{"goc":1,"tam":true}'); a.oyna(4); await d.bekle(4000); b.ac(); await d.bekle(3000);
  esit([b.ls.getItem('mranduv_grafik'), b.ls.getItem('oyun.tam')], ['dusuk', '{"goc":1,"tam":true}'], 'b ayar');
  a.ag_(false); b.dokun(); b.ls.setItem('oyun.tam', '{"goc":1,"tam":false}'); a.ls.setItem('oyun.tam', '{"goc":1,"tam":true,"sinir38":38}'); await d.bekle(3000); a.ag_(true); a.ac(); await d.bekle(3000); esit([a.ls.getItem('oyun.tam'), a.sorulan.length], ['{"goc":1,"tam":true,"sinir38":38}', 0], 'hak, soru');
  a.oku = 300; a.ac(); a.dokun(); for (const k of [...a.disk.keys()]) a.ls.removeItem(k); await d.bekle(20); a.ac(); await d.bekle(9000); esit([a.yerel(), bulut(d)], [0, 'silindi'], 'yerel, bulut');
});
sen('Silinen kaydın yedeği de kalmaz; yedek geri yüklenebilir', async (d) => {
  v1Bulut(d, 40, T0 - GUN); const c = new Cihaz(d, 'c', { oku: 300 }); v1Koy(c, 5, T0 - 9 * GUN); c.ac(); c.oyna(2); await d.bekle(3000); esit([c.yerel(), c.yedek()], [7, [40]], 'yerel, yedek');
  c.w.ESITLE.yedekYukle(c.w.ESITLE.yedekler()[0].ad); await d.bekle(9000); esit([c.yerel(), c.yedek(), bulut(d)], [40, [7], 40], 'geri yükleme'); c.sil(); await d.bekle(3000); esit([c.yerel(), c.yedek(), bulut(d)], [0, [], 'silindi'], 'silme');
});
sen('Bulutta yalnız başka anahtar var: dokunulmamış varsayılan gönderilmez; uzun anahtar hiç gitmez', async (d) => {
  d.sunucu.baska = JSON.stringify({ t: T0, v: '1' }); const c = new Cihaz(d, 'c').ac(); await d.bekle(500); c.kaydet(); await d.bekle(5000); esit(bulut(d), 'yok', 'bulut'); c.oyna(); c.ls.setItem('u'.repeat(130), '1'); await d.bekle(5000); esit([bulut(d), Object.keys(d.sunucu).length], [2, 2], 'bulut, anahtar');
});
sen('Silmeden hemen sonra oyun yeni varsayılan yazar; clear() ve önek gezen silme işareti götürmez', async (d) => {
  for (const nasil of ['kervan', 'clear', 'onek', 'silIz', 'h']) {
    d.sunucu = {}; v1Bulut(d, 40, T0 - GUN); const c = new Cihaz(d, nasil, { oku: 3000 }); v1Koy(c, 40, T0 - GUN); c.ac(); await d.bekle(50); c.dokun();
    if (nasil === 'silIz' || nasil === 'h') { c.ls.setItem(K, kayitJ(1, nasil === 'h' ? {} : { silIz: 'z1' })); if (nasil === 'h') { c.ls.setItem(K + '·t', '5'); c.ls.setItem(K + '·h', 'silindi'); } }
    else if (nasil === 'clear') c.ls.clear(); else if (nasil === 'onek') { for (const k of [...c.disk.keys()]) if (k.startsWith('oyun') || k.startsWith('esitle')) c.ls.removeItem(k); } else { c.ls.removeItem(K); c.oyunBasla(); c.kaydet(); }
    await d.bekle(30); c.ac(); await d.bekle(20000); c.ac(); await d.bekle(9000); dogru([0, 1].includes(c.yerel()) && ['silindi', 1].includes(bulut(d)), nasil + ': ' + c.yerel() + ', ' + bulut(d)); c.kapat();
  }
});
sen('Oyunun kendi yazdığı "·t" damgası (v1 arayüzü) erken silmeyi gerçek sayar', async (d) => {
  d.sunucu.mranduv_yazi = JSON.stringify({ t: T0 - GUN, v: 'buyuk' }); const c = new Cihaz(d, 'c', { oku: 3000 }); c.disk.set('mranduv_yazi', 'buyuk'); c.ac(); await d.bekle(50); c.ls.removeItem('mranduv_yazi'); c.ls.setItem('mranduv_yazi·t', String(c.simdi())); await d.bekle(100); c.ac(); await d.bekle(20000);
  esit([c.ls.getItem('mranduv_yazi'), JSON.parse(d.sunucu.mranduv_yazi).v], [null, null], 'yerel, bulut');
});
const SAGLIK = 'sofra.v1', sg = (n) => JSON.stringify({ kayit: Array(n).fill({ tansiyon: 120 }) }), HC = { ESITLE_BULUTTAN_SIL: [SAGLIK] };
const sizan = (d) => [d.sunucu, ...d.cihazlar.map((c) => c.kv)].some((x) => Object.entries(x).some(([k, v]) => k.includes('sofra') && /tansiyon/.test(v)));
sen('Cihazdan çıkmayacak kayıt: buluttaki kopya boşalır, v1 ve v2 cihazlar yerel kaydını yitirmez', async (d) => {
  const a = new Cihaz(d, 'v2'), b = new Cihaz(d, 'v1', { betik: V1 }), e = new Cihaz(d, 'v2 eski ürün'); for (const c of [a, b, e]) { c.disk.set(SAGLIK, sg(3)); c.disk.set(SAGLIK + '·t', '1000'); c.disk.set(SAGLIK + '·h', ozet(sg(3))); }
  d.sunucu[SAGLIK] = JSON.stringify({ t: 1000, v: sg(3) }); for (const c of [a, b, e]) c.kv = { ...d.sunucu }; b.ac(); e.ac(); await d.bekle(5000); a.ayar = HC; a.ac(); await d.bekle(5000); dogru(!sizan(d), 'bulutta kaldı');
  for (const c of [b, e, a, b, e]) { c.arka(); await d.bekle(6000); c.on(); await d.bekle(3000); c.ac(); await d.bekle(6000); } dogru(!sizan(d), 'yeniden yüklendi'); for (const c of [a, b, e]) esit(c.disk.get(SAGLIK), sg(3), c.ad + ' yerel');
  a.dokun(); a.ls.setItem(SAGLIK, sg(4)); e.dokun(); e.ls.setItem(SAGLIK, sg(5)); await d.bekle(9000); dogru(!sizan(d), 'v2 yazdı');
  b.dokun(); b.ls.setItem(SAGLIK, sg(6)); await d.bekle(9000); dogru(!sizan(d), 'v1 yeniden yükledi, v2 açıkken boşaltmadı'); esit([a, b, e].map((c) => c.disk.get(SAGLIK)), [sg(4), sg(6), sg(5)], 'yerel');
});
sen('Cihazdan çıkmayacak kaydın tek kopyası buluttaysa önce bu cihaza alınır; silinmişse geri gelmez', async (d) => {
  d.sunucu[SAGLIK] = JSON.stringify({ t: 1000, v: sg(3) }); const a = new Cihaz(d, 'yeni', { ayar: HC, oku: 300 }).ac(); a.ls.setItem(SAGLIK, sg(0)); await d.bekle(5000); esit([a.ls.getItem(SAGLIK), sizan(d)], [sg(3), false], 'yerel, bulut'); a.dokun(); a.ls.removeItem(SAGLIK); await d.bekle(3000);
  d.sunucu[SAGLIK] = JSON.stringify({ t: 9e15, v: sg(8) }); a.in(); await d.bekle(3000); a.ac(); await d.bekle(3000); esit([a.ls.getItem(SAGLIK), sizan(d)], [null, false], 'silindikten sonra');
});
sen('ESITLE_HARIC yerleşik listeye eklenir; ESITLE_ANAHTARLAR\'dan da üstündür', async (d) => {
  const a = new Cihaz(d, 'a', { ayar: { ESITLE_HARIC: /gizli/g } }).ac(), b = new Cihaz(d, 'b', { ayar: { ESITLE_HARIC: ['acik1'], ESITLE_ANAHTARLAR: ['acik1', 'acik2'] } }).ac(); await d.bekle(61000);
  for (const c of [a, b]) { c.dokun(); for (const k of ['gizli1', 'gizli2', 'oyun-kumanda', 'x·eski']) c.ls.setItem(k, '1'); } a.ls.setItem('acik3', '1'); b.ls.setItem('acik1', '1'); b.ls.setItem('acik2', '1'); await d.bekle(9000); esit(Object.keys(d.sunucu).sort(), ['acik2', 'acik3'], 'bulut');
});
sen('Yavaş yükleme (20 sn): geç gelen açılış yazışı ilerleme sayılmaz', async (d) => {
  v1Bulut(d, 40, T0 - GUN); const c = new Cihaz(d, 'yavaş', { oku: 25000, yukleme: 20000, secim: null }); v1Koy(c, 5, T0 - 9 * GUN); c.ac(); await d.bekle(18000); c.S.v = 2; c.kaydet(); await d.bekle(60000); esit([c.yerel(), bulut(d), c.sorulan.length], [40, 40, 0], 'yerel, bulut, soru');
});
sen('Başkasının boşalttığı kayıt (işaretin her biçimi): üstüne yazılmaz, yüklenmez, v1 yerel kaydını silmez', async (d) => {
  for (const isaret of ['{"t":"-","v":null,"haric":1}', '{"v":null}', '{"t": "-", "v": null}']) {
    d.sunucu = { [SAGLIK]: isaret }; const l = [new Cihaz(d, 'sil', { ayar: HC }), new Cihaz(d, 'haric', { ayar: { ESITLE_HARIC: [SAGLIK] } }), new Cihaz(d, 'eski ürün'), new Cihaz(d, 'v1', { betik: V1 })];
    for (const c of l) { c.disk.set(SAGLIK, sg(3)); c.disk.set(SAGLIK + '·t', '1000'); c.disk.set(SAGLIK + '·h', ozet(sg(3))); c.kv = { ...d.sunucu }; c.ac(); } await d.bekle(5000);
    for (const c of l.slice(0, 3)) { c.dokun(); c.ls.setItem(SAGLIK, sg(4)); } await d.bekle(9000); for (const c of l) { c.arka(); await d.bekle(3000); c.ac(); await d.bekle(6000); }
    esit([d.sunucu[SAGLIK], ...l.map((c) => c.disk.get(SAGLIK))], [isaret, sg(4), sg(4), sg(4), sg(3)], isaret);
  }
});
// ---- Soru penceresi (1–5)
const alt = (c) => c.soru.ch[0].ch, seciliMi = (c) => alt(c).filter((e) => /button|secim/.test(Object.keys(e.at).join())).find((e) => /f0a020/i.test(e.style.borderColor || '')).at['data-secim'];
const OZ = (k, dil) => { const s = JSON.parse(k[K] || '{}'); return { metin: (dil === 'en' ? 'Level ' : 'Bölüm ') + s.seviye, puan: s.seviye }; };
const cakisma = async (d, o, yerel = 5, uzak = 40) => { v1Bulut(d, uzak, T0 - GUN); const c = new Cihaz(d, 'c', { oku: 300, secim: null, ...o }); v1Koy(c, yerel, T0 - 9 * GUN); c.ac(); c.oyna(1); await d.bekle(1000); dogru(c.soru, 'soru yok'); return c; };
sen('1 İki cihaz hep açık ve çevrimiçi, sırayla oynanır: dönüşte sormadan yüklenir', async (d) => {
  const a = new Cihaz(d, 'a').ac(), b = new Cihaz(d, 'b').ac(); await d.bekle(61000);
  for (let i = 0; i < 5; i++) for (const c of [a, b]) { c.on(); await d.bekle(4000); c.oyna(2); await d.bekle(4000); c.arka(); await d.bekle(60000); }
  esit([b.yerel(), bulut(d), a.sorulan.length + b.sorulan.length], [21, 21, 0], 'b, bulut, soru');
});
sen('1 Döndükten sonra dokunulduysa ya da gönderilmemiş ilerleme varsa sessizce yüklenmez', async (d) => {
  const a = new Cihaz(d, 'a').ac(), b = new Cihaz(d, 'b', { secim: null }).ac(); await d.bekle(61000); a.oyna(5); await d.bekle(4000); b.arka(); b.on(); await d.bekle(4000); b.dokun(); b.arka(); await d.bekle(1000);
  b.oku = 3000; a.oyna(1); await d.bekle(3000); b.on(); b.dokun(); await d.bekle(1000); const y = b.yenileme; await d.bekle(6000); esit([b.yenileme - y, !!b.soru, b.yerel()], [0, true, 6], 'dokunulmuş'); b.olayVer('keydown', { key: 'Escape' });
  b.oku = 5; b.ag_(false); b.oyna(1); await d.bekle(3000); b.arka(); a.oyna(3); await d.bekle(3000); b.on(); b.ag_(true); await d.bekle(3000); esit([!!b.soru, b.yerel(), bulut(d)], [true, 7, 10], 'gönderilmemiş');
});
sen('2 Pencere açıkken oyun "arka plana gidildi" sanır, kapanınca döner; eşitleme bundan etkilenmez', async (d) => {
  v1Bulut(d, 40, T0 - GUN); const iz = [], c = new Cihaz(d, 'c', { oku: 300, secim: null }); v1Koy(c, 5, T0 - 9 * GUN); c.ac(); c.doc.addEventListener('visibilitychange', () => iz.push(c.doc.hidden + c.doc.visibilityState)); c.w.addEventListener('mranduv-esitle-soru', (e) => iz.push(e.detail.acik)); c.oyna(1); await d.bekle(1000);
  dogru(c.soru, 'soru yok'); esit(iz, [true, 'truehidden'], 'açılış'); c.yanitla('cihaz'); await d.bekle(4000); esit(iz, [true, 'truehidden', false, 'falsevisible'], 'kapanış'); esit([bulut(d), c.doc.hidden, c.doc.visibilityState], [6, false, 'visible'], 'bulut, belge');
});
sen('2 ESITLE_MOLA verilirse belge gizli gösterilmez, kancaya açık ve kapalı bildirilir', async (d) => {
  const iz = [], c = await cakisma(d, { ayar: { ESITLE_MOLA: (a) => iz.push(a) } }); esit([iz, c.doc.hidden], [[true], false], 'açılış'); c.olayVer('keydown', { key: 'Escape' }); esit(iz, [true, false], 'kapanış');
});
sen('2 Pencere açıkken kolun düğmesi arkadaki oyuna gitmez; bırakılınca döner', async (d) => {
  const kol = { connected: true, buttons: Array.from({ length: 16 }, () => ({ pressed: false })), axes: [0, 0] }; v1Bulut(d, 40, T0 - GUN); const c = new Cihaz(d, 'c', { oku: 300, secim: null, aralik: true }); v1Koy(c, 5, T0 - 9 * GUN); c.ayar = { navigator: { language: 'tr', __proto__: { getGamepads: () => [kol] } } };
  c.ac(); c.oyna(1); await d.bekle(1000); const nav = c.w.navigator; esit([!!c.soru, nav.getGamepads().length], [true, 0], 'açık'); kol.buttons[0].pressed = true; await d.bekle(200); esit([!!c.soru, nav.getGamepads().length], [false, 0], 'basılı'); kol.buttons[0].pressed = false; await d.bekle(200); esit(nav.getGamepads().length, 1, 'bırakıldı');
});
sen('3 Pencerenin dili: oyunun seçili dili, <html lang> değil; açıkken değişirse yazılar değişir', async (d) => {
  let dil = 'en'; const c = await cakisma(d, { aralik: true, ayar: { ESITLE_DIL: () => dil } }); esit(alt(c)[0].textContent, 'Two different saves', 'en'); dogru(/^This device\n/.test(alt(c)[2].textContent), 'düğme'); dil = 'tr'; await d.bekle(1000); esit([alt(c)[0].textContent, alt(c)[2].textContent.split('\n')[0]], ['İki farklı kayıt var', 'Bu cihaz'], 'tr');
  const e = new Dunya(3), f = await cakisma(e, { aralik: true }); f.doc.documentElement.lang = 'en'; await e.bekle(1000); esit(alt(f)[0].textContent, 'Two different saves', 'kancasız: html lang');
});
sen('4 İki tarafın ilerlemesi yazılır, ileride olan seçili gelir; eşit, bilinmeyen ya da kancasızsa "Bu cihaz"', async (d) => {
  const c = await cakisma(d, { ayar: { ESITLE_OZET: OZ } }); dogru(/^Bu cihaz\nBölüm 6\n.*2026/.test(alt(c)[2].textContent) && /^iCloud\nBölüm 40\n.*2026/.test(alt(c)[3].textContent), JSON.stringify([alt(c)[2].textContent, alt(c)[3].textContent])); esit(seciliMi(c), 'bulut', 'ileride bulut');
  c.olayVer('keydown', { key: 'Enter' }); await d.bekle(3000); esit([c.yerel(), c.yedek()], [40, [6]], 'Enter: yerel, yedek');
  for (const [ne, o, y, u, bek] of [['ileride cihaz', OZ, 50, 40, 'cihaz'], ['eşit', OZ, 39, 40, 'cihaz'], ['kancasız', undefined, 5, 40, 'cihaz'], ['bozuk kanca', () => { throw new Error('x'); }, 5, 40, 'cihaz'], ['puansız', () => ({ metin: 'a', puan: NaN }), 5, 40, 'cihaz']]) { const e = new Dunya(3), f = await cakisma(e, { ayar: { ESITLE_OZET: o } }, y, u); esit(seciliMi(f), bek, ne); }
});
sen('5 Küçük kaydın da yedeği üç yerde durur; küçük kayıt büyüğün yedeğini ezmez; içerilen kayıt da ayrı saklanır', async (d) => {
  const Y = 'oyun_yan', c = new Cihaz(d, 'c').ac(), yaz = (o) => { c.dokun(); c.ls.setItem(Y, JSON.stringify(o)); }, uzak = (o, n) => { d.sunucu[Y] = JSON.stringify({ t: T0 + c.d.t + n, v: JSON.stringify(o), c: { cb: n } }); c.kv = { ...d.sunucu }; }; await d.bekle(61000);
  yaz({ a: 9, b: 1 }); await d.bekle(3000); c.kapat(); uzak({ a: 1, b: 9, x: 3 }, 1); c.ac(); await d.bekle(3000); c.kapat(); uzak({ a: 1, b: 1, z: 1, y: 5, q: 4, w: 4, e: 3 }, 2); yaz2(c, Y, { a: 5, b: 9, x: 4 }); c.ac(); await d.bekle(3000);
  const y = [...c.disk].filter(([k]) => k.startsWith(Y)).map(([, v]) => v).join(' '); dogru(/"a":9/.test(y) && /"b":9/.test(y) && /"y":5/.test(y), 'yedekler: ' + y);
  const e = new Dunya(5), a = new Cihaz(e, 'a').ac(), b = new Cihaz(e, 'b').ac(); await e.bekle(61000); a.oyna(5); await e.bekle(4000); b.arka(); b.on(); await e.bekle(3000); a.oyna(2); await e.bekle(3000); b.arka(); b.on(); await e.bekle(3000); esit([b.yerel(), JSON.parse(b.disk.get(K + '·eski0') || '{}').seviye, b.yedek()], [8, 6, []], 'içerilen');
});
function yaz2(c, k, o) { c.disk.set(k, JSON.stringify(o)); }
sen('Web\'de (eklenti yok) hiçbir şey değişmez', async (d) => {
  const c = new Cihaz(d, 'web'); c.ac(); const w = c.w, S = w.Storage.prototype; delete w.Capacitor; const y = Object.getOwnPropertyDescriptor(S, 'setItem').value; c.betik.runInContext(w); dogru(S.setItem === y && w.ESITLE.durum === 'yok', 'web');
});

// ---- 2.0.1
const v2li = async (d, o = {}) => { v1Bulut(d, 20, T0 - GUN); const a = new Cihaz(d, 'a', { secim: null, ...o }), b = new Cihaz(d, 'b', { secim: null, ...o }); v1Koy(a, 20, T0 - 9 * GUN); v1Koy(b, 5, T0 - 9 * GUN); a.ac(); b.ac(); await d.bekle(5000); esit([a.yerel(), b.yerel()], [20, 20], 'ön koşul'); return [a, b]; };
sen('6 Güncellemeden sonraki ilk çakışma: aynı anda oynanan iki kayıttan ilerideki sessizce geçmez, sorulur', async (d) => {
  const [a, b] = await v2li(d); await d.bekle(20000); b.ag = 5000; a.oyna(3); b.oyna(6); await d.bekle(12000); a.arka(); await d.bekle(3000); a.on(); await d.bekle(4000); esit([a.yerel(), a.sorulan, a.yedek()], [23, ['İki farklı kayıt var'], []], 'a, soru, yedek');
});
const donBak = async (d, c, n = 3) => { let s = 0; for (let i = 0; i < n; i++) { const e = c.sorulan.length; c.arka(); await d.bekle(3000); c.on(); await d.bekle(3000); if (i === 1) { c.ac(); await d.bekle(3000); } s += c.sorulan.length - e; } return s; };
sen('7 "Bu cihaz" yanıttır: "Daha yeni bir kayıt var" da dönüşte, yeniden açılışta, öteki cihazda bir daha sorulmaz, sessizce yüklenmez', async (d) => {
  const [a, b] = await v2li(d); a.kapat(); b.oyna(6); await d.bekle(6000); a.oku = 300; a.ac(); a.dokun(); await d.bekle(1000); dogru(a.soru && /Daha yeni/.test(a.sorulan.at(-1)), 'soru yok'); a.yanitla('cihaz'); await d.bekle(4000);
  esit([await donBak(d, a), a.yerel(), a.yedek()], [0, 20, [26]], 'a: soru, yerel, yedek'); const e = b.sorulan.length; esit([await donBak(d, b), b.yerel(), bulut(d), b.sorulan.length - e], [0, 20, 20, 0], 'b: soru, yerel, bulut');
  b.oyna(2); await d.bekle(6000); a.arka(); await d.bekle(3000); a.on(); await d.bekle(3000); esit([a.yerel(), a.soru], [22, null], 'sonraki ilerleme gelir');
});
sen('7 Çakışan kayıtla birlikte bekleyen ikinci kayıt da aynı yanıtla biter', async (d) => {
  const U = 'oyun_uzun', u = (n) => JSON.stringify({ rekor: n, liste: Array(40).fill(n) }), [a, b] = await v2li(d); b.dokun(); b.ls.setItem(U, u(1)); await d.bekle(6000); a.arka(); a.on(); await d.bekle(4000); esit(a.disk.get(U), u(1), 'ön koşul'); a.kapat();
  b.oyna(6); b.ls.setItem(U, u(2)); await d.bekle(6000); a.oku = 300; a.ac(); a.oyna(2); await d.bekle(1000); dogru(a.soru, 'soru yok'); a.yanitla('cihaz'); await d.bekle(4000);
  esit([await donBak(d, a), a.yerel(), a.disk.get(U)], [0, 22, u(1)], 'a'); esit([await donBak(d, b), b.yerel(), b.disk.get(U)], [0, 22, u(1)], 'b'); esit(a.disk.get(U + '·eski'), u(2), 'yedek');
});
sen('7 Yanıttan sonra gerçekten ayrı ilerleme olursa yeniden sorulur; Esc "sonra"dır', async (d) => {
  const [a, b] = await v2li(d); a.kapat(); b.oyna(6); await d.bekle(6000); a.oku = 300; a.ac(); a.dokun(); await d.bekle(1000); a.olayVer('keydown', { key: 'Escape' }); a.ac(); a.dokun(); await d.bekle(1000); dogru(a.soru, 'Esc sonrası sorulmadı'); a.yanitla('cihaz'); await d.bekle(4000);
  await donBak(d, b); a.ag_(false); a.oyna(2); await d.bekle(3000); b.oyna(4); await d.bekle(3000); a.ag_(true); await d.bekle(3000); await donBak(d, a, 1); await donBak(d, b, 1); dogru(a.soru || b.soru, 'ayrı ilerleme sorulmadı');
});
const gizlideYazan = (c, n = 1) => { c.oyunBasla = function () { Cihaz.prototype.oyunBasla.call(this); this.doc.addEventListener('visibilitychange', () => { if (this.doc.hidden) for (let i = 0; i < n; i++) { this.S.sure = (this.S.sure || 0) + 1; this.kaydet(); this.dene(() => this.ls.setItem('oyun_sure', String(this.S.sure))); } }); }; c.say = 0; c.kvYaz = function (x) { this.say++; Cihaz.prototype.kvYaz.call(this, x); }; return c; };
sen('10 Oyun arka plana geçerken kaydeder, uygulama donar, öteki cihazda oynanır: dönüşte soru yok, ilerleme gelir', async (d) => {
  const a = gizlideYazan(new Cihaz(d, 'a', { secim: null })).ac(), b = new Cihaz(d, 'b', { secim: null }); await d.bekle(61000); a.oyna(5); await d.bekle(4000); const n = a.say; a.arka(); await d.bekle(50); esit([a.say - n, JSON.parse(JSON.parse(a.kv[K]).v).sure], [1, 1], 'tek seferde gitti'); a.kapat();
  await d.bekle(3000); b.ac(); await d.bekle(3000); b.oyna(3); await d.bekle(4000); b.arka(); await d.bekle(3000); a.ac(); await d.bekle(3000); esit([a.yerel(), a.sorulan.length + b.sorulan.length, a.yedek()], [9, 0, []], 'a, soru, yedek');
});
sen('10 Arka planda sürekli yazan oyun iCloud\'u boğmaz; son hali yine gider, dönüşte sayaç sıfırlanır; sorunun verdiği mola sayılmaz', async (d) => {
  const a = gizlideYazan(new Cihaz(d, 'a', { secim: null }), 50).ac(); await d.bekle(61000); a.oyna(5); await d.bekle(4000); let n = a.say; a.arka(); for (let i = 0; i < 600; i++) { a.S.altin++; a.kaydet(); await d.bekle(100); } dogru(a.say - n <= 12, 'yazış sayısı ' + (a.say - n)); await d.bekle(11000); esit(JSON.parse(JSON.parse(d.sunucu[K]).v).altin, a.S.altin, 'son hal');
  a.on(); await d.bekle(3000); n = a.say; a.arka(); await d.bekle(50); esit(a.say - n, 1, 'dönüşten sonra');
  const e = new Dunya(3), c = gizlideYazan(new Cihaz(e, 'c', { oku: 300, secim: null })); v1Bulut(e, 40, T0 - GUN); c.kv = { ...e.sunucu }; v1Koy(c, 5, T0 - 9 * GUN); c.ac(); c.oyna(1); await e.bekle(1000); dogru(c.soru, 'soru yok'); await e.bekle(5000); esit(bulut(e), 40, 'yanıt beklerken bulut');
});
sen('10 Öne seçilen: ilerleme eşitse yenisi, ilerleme farklıysa saat ne derse desin ileride olan; yanlış saat yalnız seçimi değiştirir', async (d) => {
  for (const [ne, y, u, saat, t, bek] of [['eşit, bulut yeni', 39, 40, 0, GUN, 'bulut'], ['eşit, bulut eski', 39, 40, 0, -GUN, 'cihaz'], ['eşit, saat 5 yıl geride', 39, 40, -1825 * GUN, -GUN, 'bulut'], ['cihaz ileride, bulut yeni', 50, 40, 0, GUN, 'cihaz'], ['bulut ileride ama eski', 5, 40, 0, -GUN, 'bulut'], ['bulut ileride, saat ileride', 5, 40, 1825 * GUN, -GUN, 'bulut']]) for (const s of ['cihaz', 'bulut']) {
    const e = new Dunya(3), c = new Cihaz(e, 'c', { oku: 300, secim: null, saat, ayar: { ESITLE_OZET: OZ } }); e.sunucu[K] = JSON.stringify({ t: T0 + t, v: kayitJ(u, { altin: 9 }) }); c.kv = { ...e.sunucu }; v1Koy(c, y, T0 - 9 * GUN); c.ac(); c.oyna(1); await e.bekle(1000); dogru(c.soru, ne + ': soru yok'); esit(seciliMi(c), bek, ne);
    c.yanitla(s); await e.bekle(4000); esit([c.yerel(), c.yedek(), bulut(e)], s === 'cihaz' ? [y + 1, [u], y + 1] : [u, [y + 1], u], ne + ' ' + s);
  }
});
const ikiV1 = async (d, a5, b5, once) => {                            // ikisi de v1'le çevrimdışı oynadı, sonra güncellendi; "once" ilk çevrimiçi olan
  v1Bulut(d, 20, T0 - GUN); const l = ['a', 'b'].map((ad) => { const c = new Cihaz(d, ad, { secim: null, betik: V1 }); v1Koy(c, 20, T0 - GUN); return c; });
  for (const c of l) c.ac(); await d.bekle(3000); for (const c of l) c.ag_(false); const [a, b] = l; if (a5) a.oyna(a5); await d.bekle(3000); if (b5) b.oyna(b5); if (a5 && b5) { await d.bekle(1000); const c = a5 < b5 ? a : b; c.S.altin += 500; c.kaydet(); } await d.bekle(5000);
  for (const c of l) { c.kapat(); c.betik = YENI; } if (once === 'b') l.reverse(); for (const c of l) { c.ag_(true); await d.bekle(3000); } return [a, b, l];
};
for (const [x, y] of [[3, 6], [6, 3]]) for (const once of ['a', 'b']) for (const sira of [0, 1]) for (const oynar of [false, true]) for (const s of ['cihaz', 'bulut']) sen(`9 İki cihaz v1'le çevrimdışı ayrı oynadı (+${x}, +${y}), sonra güncellendi (${once} önce ulaşır, ${sira ? 'a' : 'b'} önce açılır${oynar ? ' ve oynar' : ''}, "${s}"): bir kez sorulur, kendiliğinden yüklenmez`, async (d) => {
  const [a, b] = await ikiV1(d, x, y, once), l = sira ? [a, b] : [b, a], tum = () => a.sorulan.length + b.sorulan.length, seviye = [a, b].map((c) => c.yerel());
  for (const c of l) { c.ac(); await d.bekle(3000); if (oynar && !c.soru) { c.oyna(1); await d.bekle(5000); } if (c.soru) { c.yanitla(s); await d.bekle(4000); } c.kapat(); }
  esit([...a.sorulan, ...b.sorulan], ['İki farklı kayıt var'], 'soru'); const n = tum(); for (const c of [...l, ...l]) { await donBak(d, c, 2); if (c.soru) throw new Error('yeniden soruldu: ' + c.ad); } esit([n, tum(), a.yerel() === b.yerel()], [1, 1, true], 'soru, sonraki soru, buluştu ' + seviye);
});
for (const [x, y] of [[4, 0], [0, 4]]) for (const sira of [0, 1]) sen(`9 v1'le yalnız ${x ? 'a' : 'b'} oynadı, sonra ikisi güncellendi (${sira ? 'a' : 'b'} önce açılır): soru yok, ilerleme gelir`, async (d) => {
  const [a, b] = await ikiV1(d, x, y, 'a'); for (const c of sira ? [a, b, a] : [b, a, b]) { c.ac(); await d.bekle(4000); } esit([a.yerel(), b.yerel(), a.sorulan.length + b.sorulan.length], [24, 24, 0], 'a, b, soru');
});
const H = 'oyun_tam', HAKLI = () => { const o = { anahtar: H, varMi: (k, v) => (k === H ? v === '1' : k === K && /"full":1/.test(v)), geldi() { o.n = (o.n || 0) + 1; } }; return { ESITLE_HAK: o }; };
const hakKur = async (d, burada, orada, o = {}) => {
  const koyJ = (sv, h) => kayitJ(sv, h ? { full: 1 } : {}); d.sunucu[K] = JSON.stringify({ t: T0 - GUN, v: koyJ(40, orada) }); const j = koyJ(5, burada), c = new Cihaz(d, 'c', { oku: 300, secim: null, ayar: HAKLI(), ...o });
  c.disk.set(K, j); c.disk.set(K + '·t', String(T0 - 9 * GUN)); c.disk.set(K + '·h', ozet(j)); return c; };
const bulutH = (d) => d.sunucu[H] && JSON.parse(d.sunucu[H]).v;
for (const [burada, orada] of [[1, 0], [0, 1]]) for (const s of ['cihaz', 'bulut']) sen(`8 Satın alma yalnız ${burada ? 'bu cihazda' : 'iCloud\'da'}, "${s}" seçilir, sonra silinir: iki cihazda da hemen ve hep durur`, async (d) => {
  const c = await hakKur(d, burada, orada); c.ac(); c.oyna(1); await d.bekle(1000); dogru(c.soru, 'soru yok'); esit([c.disk.get(H), c.ayar.ESITLE_HAK.n || 0], ['1', orada], 'yanıttan önce: anahtar, haber'); c.yanitla(s); await d.bekle(4000); esit([c.disk.get(H), bulutH(d)], ['1', '1'], 'seçince');
  c.dokun(); c.sil(); for (const k of [...c.disk.keys()]) c.ls.removeItem(k); c.ls.clear(); await d.bekle(4000); c.ac(); await d.bekle(4000); esit([c.yerel(), c.disk.get(H), bulutH(d), bulut(d)], [0, '1', '1', 'silindi'], 'silince');
  const b = new Cihaz(d, 'öteki', { ayar: HAKLI() }).ac(); await d.bekle(4000); esit(b.disk.get(H), '1', 'öteki cihaz');
});
sen('8 iCloud cevap vermeden silinir, satın alma yalnız iCloud\'da: geri gelir, ilerleme gelmez', async (d) => {
  const c = await hakKur(d, 0, 1, { oku: 3000 }); c.ac(); await d.bekle(50); c.sil(); await d.bekle(20000); esit([c.yerel(), bulut(d), c.disk.get(H), bulutH(d), c.ayar.ESITLE_HAK.n], [0, 'silindi', '1', '1', 1], 'sonuç');
});
sen('8 Eski sürümlü cihaz satın alma anahtarını siler ya da boş yazar: geri konur; oyunun açılışta yazdığı da gider', async (d) => {
  const c = new Cihaz(d, 'c', { ayar: HAKLI(), oku: 300 }).ac(); c.ls.setItem(H, '1'); await d.bekle(70000); esit(bulutH(d), '1', 'açılış yazışı');
  for (const v of [null, '0']) { d.sunucu[H] = JSON.stringify({ t: T0 + c.d.t + 9e6, v }); c.in(); await d.bekle(4000); c.arka(); c.on(); await d.bekle(4000); esit([c.disk.get(H), bulutH(d)], ['1', '1'], String(v)); }
});
sen('8 Hak yalnız yedekte kalmışsa açılışta bulunur; hiçbir yerde yoksa verilmez; kanca bozuksa eşitleme sürer', async (d) => {
  const c = new Cihaz(d, 'c', { ayar: HAKLI() }); c.disk.set(K, kayitJ(5)); c.disk.set(K + '·eski2', kayitJ(3, { full: 1 })); c.ac(); esit(c.disk.get(H), '1', 'yedekten');
  const e = new Dunya(3), f = await hakKur(e, 0, 0); f.ac(); f.oyna(1); await e.bekle(1000); f.yanitla('cihaz'); await e.bekle(4000); f.sil(); await e.bekle(4000); esit([f.disk.has(H), H in e.sunucu, f.ayar.ESITLE_HAK.n], [false, false, undefined], 'yok');
  const g = new Dunya(4), h = await hakKur(g, 1, 0, { ayar: { ESITLE_HAK: { anahtar: H, varMi() { throw new Error('x'); }, geldi: 5 } } }); h.ac(); h.oyna(1); await g.bekle(1000); h.yanitla('cihaz'); await g.bekle(4000); esit([h.yerel(), bulut(g)], [6, 6], 'bozuk kanca');
});

// ---- Rastgele uzun koşular. Her oynanış hamlesinin kimliği var: seçimle bırakılmadıkça bir kopyada yaşamalı
let v1Hamle = 0, v1Kayip = 0;
async function rastgele(tohum, adim, karisik) {
  const d = new Dunya(tohum), r = () => d.r(), sec = (...a) => a[Math.floor(r() * a.length)], birak = new Set(), gun = []; let no = 0;
  const kur = (i) => { const c = new Cihaz(d, 'c' + i, { ilk: sec(0, 5, 300, 3000, 30000), oku: sec(5, 5, 300, 3000), yaz: sec(5, 300), ag: sec(50, 500, 5000), saat: sec(0, 0, 0, -3e10, 3e10, -4e6, 4e6), varsayilanYaz: r() < .5, secim: null, kazanan: sec('sunucu', 'sunucu', 'yerel'), betik: karisik && i === 0 ? V1 : YENI });
    c.oyunBasla = function () { Cihaz.prototype.oyunBasla.call(this); this.S.h = this.S.h || {}; };
    c.oyna = function () { if (this.olu) return; this.dokun(); if (this.soru) return; const o = ++no; this.S.seviye++; this.S.altin += Math.floor(r() * 30) - 8; this.S.yildiz.push(3); this.S.h['h' + o] = 1; const once = this.disk.get(K); this.kaydet(); if (this.disk.get(K) !== once && !(JSON.parse(this.disk.get(K) || '{}').h || {})['h' + o]) return; if (this.disk.get(K) === once) return; this.son = o; tut.set(o, this); }; return c; };
  const tut = new Map(), cs = [0, 1, 2].slice(0, 2 + Math.floor(r() * 2)).map(kur);
  const icindeki = (s) => { try { return Object.keys(JSON.parse(s).h || {}); } catch { return []; } };
  const yasayan = () => { const y = new Set(), ek = (s) => icindeki(s).forEach((h) => y.add(+h.slice(1))); for (const c of cs) { for (const [k, v] of c.disk) if (k.startsWith(K)) ek(v); if (c.kv[K]) ek(JSON.parse(c.kv[K]).v); if (c.bekleyen[K]) ek(JSON.parse(c.bekleyen[K]).v); } if (d.sunucu[K]) ek(JSON.parse(d.sunucu[K]).v); return y; };
  // v1 varken: v1 cihaz kendi üstüne yazdığını saklamaz; ölçülen, v2 cihazda oynanmış EN İLERİ kaydın kaybolmamasıdır (geçilmiş eski yedek düşebilir)
  const YAN = 'oyun_yan', yan = [], yanKopya = () => cs.flatMap((c) => [...c.disk].filter(([k]) => k.startsWith(YAN)).map(([, v]) => v).concat(JSON.parse(c.kv[YAN] || '{}').v, JSON.parse(c.bekleyen[YAN] || '{}').v)).concat(JSON.parse(d.sunucu[YAN] || '{}').v).filter(Boolean).map((v) => JSON.parse(v));
  const yanOyna = (c) => { if (c.olu || c.soru || karisik) return; c.dokun(); const o = { a: 0, b: 0, ...JSON.parse(c.disk.get(YAN) || '{}') }; o[sec('a', 'b')] += 1 + Math.floor(r() * 5); const j = JSON.stringify(o); c.dene(() => c.ls.setItem(YAN, j)); if (c.disk.get(YAN) === j) yan.push(o); };
  const enIyi = new Map(), kopyalar = () => cs.flatMap((c) => [...c.disk].filter(([k]) => k === K || k.startsWith(K + '·eski')).map(([, v]) => v)).concat(cs.map((c) => JSON.parse(c.kv[K] || '{}').v), JSON.parse(d.sunucu[K] || '{}').v).filter(Boolean);
  const bak = (ne) => { const y = yasayan(); let enIleri = 0; if (karisik) for (const s of kopyalar()) { const sv = JSON.parse(s).seviye; enIleri = Math.max(enIleri, sv); for (const h of icindeki(s)) enIyi.set(+h.slice(1), Math.max(enIyi.get(+h.slice(1)) || 0, sv)); }
    if (yan.length) { const kop = yanKopya(), dolu = cs.some((c) => ['·eski', '·eski2', '·eski3'].every((e) => c.disk.has(YAN + e))); if (!dolu) for (const o of yan) if (!kop.some((x) => x.a >= o.a && x.b >= o.b)) throw new Error(`tohum ${tohum}: küçük kayıt ${JSON.stringify(o)} yedeksiz kayboldu, ${ne}\n    ${gun.slice(-14).join(' | ')}`); }
    for (const [o, c] of tut) if (!y.has(o) && !birak.has(o) && !(karisik && (c.betik === V1 || (enIyi.get(o) || 0) <= enIleri))) throw new Error(`tohum ${tohum}: hamle ${o} (${c.ad}) seçimsiz kayboldu, ${ne}\n    ${gun.slice(-14).join(' | ')}`); };
  const adimlar = {
    ac: (c) => c.ac(), kapat: (c) => c.kapat(), oyna: (c) => { if (c.olu) c.ac(); else if (c.soru && r() < .5) yanitla(c); c.oyna(); }, oyna2: (c) => { c.oyna(); c.oyna(); }, arka: (c) => c.arka(), on: (c) => c.on(), ag: (c) => c.ag_(!c.cevrimici),
    kes: (c) => { c.kesim = Math.floor(r() * 6); }, yazHata: (c) => { c.yazHata = 1 + Math.floor(r() * 3); }, okuHata: (c) => { c.okuHata = 1; }, saat: (c) => { c.saat = sec(0, 0, -3e10, 3e10, 1e6); }, goc: (c) => { c.kapat(); c.goc = true; c.surum++; c.ac(); },
    yanit: (c) => { if (c.soru) yanitla(c); }, yan: (c) => yanOyna(c) };
  const yanitla = (c) => { const s = sec('cihaz', 'bulut'), kayip = c.soru.ch[0].ch[0].textContent === 'İki farklı kayıt var'; gun.push(`${c.ad}:${s}`); if (kayip || s === 'cihaz') for (const o of [...yasayan()]) { const y = icindeki(c.disk.get(K)), b = icindeki((JSON.parse(c.kv[K] || '{}').v)); if (y.includes('h' + o) !== b.includes('h' + o)) birak.add(o); } c.yanitla(s); };
  for (let i = 0; i < adim; i++) {
    const c = sec(...cs), a = sec('ac', 'ac', 'kapat', 'oyna', 'oyna', 'oyna', 'oyna2', 'arka', 'on', 'ag', 'kes', 'yazHata', 'okuHata', 'saat', 'goc', 'yanit', 'yanit', 'yan', 'yan'); gun.push(`${Math.round(d.t / 1000)}s ${c.ad}:${a}`); adimlar[a](c);
    await d.bekle(sec(0, 5, 100, 700, 2000, 8000, 70000, 700000)); bak(`${a} sonrası`); if (c.hata && c.betik !== V1) throw c.hata;
  }
  // Durulma: herkes çevrimiçi, sorular yanıtlanır; bütün v2 cihazlar aynı kayıtta buluşur
  for (const c of cs) { c.yazHata = c.okuHata = 0; c.kesim = null; c.ag_(true); }
  for (let t = 0; t < 7; t++) for (const c of cs) { c.ac(); for (let j = 0; j < 4; j++) { await d.bekle(j === 3 ? 100000 : 9000); if (c.soru) yanitla(c); } c.arka(); await d.bekle(9000); c.kapat(); if (t === 2) await d.bekle(2 * GUN); }
  bak('durulma'); const son = cs.filter((c) => c.betik !== V1).map((c) => icindeki(c.disk.get(K)).sort().join());
  if (new Set(son).size > 1) throw new Error(`tohum ${tohum}: cihazlar buluşmadı ${cs.map((c) => c.yerel())} bulut ${bulut(d)}\n    ${gun.slice(-14).join(' | ')}`);
  if (karisik) { const y = yasayan(); for (const [o, c] of tut) if (c.betik === V1) { v1Hamle++; if (!y.has(o)) v1Kayip++; } }
  return { soru: cs.reduce((a, c) => a + c.sorulan.length, 0), hamle: no };
}

let kirmizi = 0; const bul = process.env.BUL;
for (const [ad, f] of SEN) { if (bul && !ad.includes(bul)) continue; const d = new Dunya(7); try { await f(d); const h = d.cihazlar.find((c) => c.hata); if (h) throw h.hata; console.log('  ✓ ' + ad); } catch (e) { kirmizi++; console.log('  ✗ ' + ad + '\n      ' + (process.env.IZ ? e.stack : e.message)); } }
const KOSU = +(process.env.KOSU ?? 200), T = +(process.env.TOHUM || 1), ADIM = +(process.env.ADIM || 60); let soru = 0, hamle = 0;
if (!bul) for (const karisik of [false, true]) { let k = 0; for (let i = T; i < T + KOSU; i++) try { const s = await rastgele(i, ADIM, karisik); soru += s.soru; hamle += s.hamle; } catch (e) { k++; if (k <= 4) console.log('  ✗ ' + (karisik ? 'v1 karışık ' : '') + (process.env.IZ ? e.stack : e.message)); } kirmizi += k; if (karisik && v1Hamle) console.log(`    v1 cihazda oynananın v1 yüzünden kaybolan payı: ${v1Kayip}/${v1Hamle}`); console.log(`  ${k ? '✗' : '✓'} rastgele ${karisik ? '(bir cihaz v1)' : '(hepsi v2)'}: ${KOSU} koşu, ${k} kırmızı`); }
console.log(`eşitleme denetimi: ${kirmizi ? kirmizi + ' kırmızı' : 'sorun yok'}${bul ? '' : ` (${hamle} hamle, ${soru} soru)`}`); process.exit(kirmizi ? 1 : 0);
