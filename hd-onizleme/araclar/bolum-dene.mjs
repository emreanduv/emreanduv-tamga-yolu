// Bölümleri hikâye sırasıyla yürüyerek dene (cila b-2). dilim-dene.mjs'in aynı yardımcılarıyla;
// her bölüm bir önceki bölümün bitmiş kaydıyla (bayraklar, tamgalar, eğitilmiş takım) başlar.
// Oyuncu klasik karo yolunu adım adım yürür (oyun kendi adım/kapı/geçiş/tetik/uzun ot mantığıyla işler);
// konuşma, menü ve dövüşlerde A'ya basılır. Sayfa hatası ya da takılma olursa durur.
// Kullanım: node araclar/bolum-dene.mjs <bölüm no> [çıktı klasörü]   (önce: npx vite build)
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
// playwright yerel değilse genel kurulumdan
const req = createRequire(import.meta.url);
let pw; try { pw = req('playwright'); } catch { pw = req(execSync('npm root -g').toString().trim() + '/playwright'); }
const { chromium } = pw;
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const kok = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const BOLUM = +(process.argv[2] || 2);
const cikti = process.argv[3] || path.join(kok, 'bolum-cikti', String(BOLUM));
fs.mkdirSync(cikti, { recursive: true });
const hatalar = [];
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
page.on('pageerror', (e) => hatalar.push('pageerror: ' + e.message));
page.on('console', (m) => { if (m.type() === 'error') hatalar.push('console: ' + m.text()); });
const bekle = (ms) => new Promise((r) => setTimeout(r, ms));
let foto = 0, sonGoruldu = false, sonYazi = '';
const resim = async (ad) => { await page.screenshot({ path: path.join(cikti, `${String(++foto).padStart(2, '0')}-${ad}.png`) }); console.log('  📷', ad); };
const log = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);

const BASLA = { 2: '#harita=ergenekon1,10,16', 3: '#harita=demirciObasi,12,15', 4: '#harita=idilObasi,20,18', 5: '#harita=itilLimani,21,12', 6: '#harita=balballar,10,9', 7: '#harita=surekYolu,15,12', 8: '#harita=kasgar,12,12', 9: '#harita=kurultayYolu,16,21', 10: '#harita=otagIc,5,5', agac: '#harita=otuken,16,11' };
await page.goto('file://' + path.join(kok, 'dist/index.html') + (process.env.ATLA === 'agac' ? BASLA.agac : BASLA[BOLUM]));
await page.click('[data-dil="tr"]'); await page.click('#basla'); await bekle(2500);

// sayfa içi yardımcılar: klasik karo yolu (BFS, uzun otu mümkünse dolaşır) ve bir karo adım
await page.evaluate(() => {
  const T = window.__tamga, YON = [[0, -1], [0, 1], [-1, 0], [1, 0]];
  const raf = () => new Promise((r) => requestAnimationFrame(r));
  // hedefe: ['karo', x, y] o karoya; ['yan', x, y] o karodaki kişiyle/şeyle konuşulacak yere (klasik etkileşim kuralı)
  function adaylar(h) {
    const w = T.w;
    if (h[0] === 'karo') return [[h[1], h[2]]];
    const l = [];
    for (const [dx, dy] of YON) {
      l.push([h[1] - dx, h[2] - dy]);
      const t = w.karo(h[1] - dx, h[2] - dy);
      // masanın/tezgâhın ardından konuşulur; masada başka bir şey (ör. beşik) varsa o öne geçer
      if ((t === 'c' || t === 'm') && !(w.h.etkilesim && w.h.etkilesim[`${h[1] - dx},${h[2] - dy}`])) l.push([h[1] - 2 * dx, h[2] - 2 * dy]);
    }
    return l;
  }
  function yol(h, otaBas) {
    const w = T.w, p = w.p, hed = new Set(adaylar(h).map((a) => a.join(',')));
    if (hed.has(`${p.x},${p.y}`)) return [];
    const once = new Map([[`${p.x},${p.y}`, null]]), q = [[p.x, p.y]]; const adimKaro = new Map(); // kayılan yerin ilk basılan oku
    while (q.length) {
      const [x, y] = q.shift();
      for (const [dx, dy] of YON) {
        const nx = x + dx, ny = y + dy, a = `${nx},${ny}`;
        if (once.has(a)) continue;
        const son = hed.has(a);
        // kapı ve geçiş karolarına yalnız hedefse basılır
        if (!son && (w.kapilar[a] || (w.h.gecis || []).some((g) => g.x === nx && g.y === ny) || w.karo(nx, ny) === 'e')) continue;
        const yv = (() => { const k = w.kisiOrada(nx, ny); return k && k.tanim.egitici && window.__tamga.D().yenilen[k.tanim.id] && w.gecilir(nx, ny, true); })(); // yenilmiş eğitici yol verir
        if (!w.gecilir(nx, ny) && !yv && !(son && h[0] === 'karo' && (nx < 0 || ny < 0 || nx >= w.gen || ny >= w.yuk || w.gecilir(nx, ny, true)))) continue; // hedefte biri duruyorsa yolda çekilir (tetik)
        if (!otaBas && w.karo(nx, ny) === '"' && !son) continue;
        // kaydıran ok (OD otağı, klasik kay): basınca oyuncu duvara/engele dek kayar, yolda başka oka basarsa yön değişir
        const kay = w.h.kay && w.h.kay[a];
        if (kay && !son) {
          let [kx, ky] = [nx, ny], yon = kay;
          for (let n = 0; n < 80; n++) { const [ex, ey] = { yukari: [0, -1], asagi: [0, 1], sol: [-1, 0], sag: [1, 0] }[yon]; if (!w.gecilir(kx + ex, ky + ey)) break; kx += ex; ky += ey; if (w.h.kay[`${kx},${ky}`]) yon = w.h.kay[`${kx},${ky}`]; }
          const ka = `${kx},${ky}`; if (once.has(ka)) continue;
          once.set(ka, [x, y]); adimKaro.set(ka, [nx, ny]);
          if (hed.has(ka)) { const l = []; let c = [kx, ky]; while (c) { l.unshift(adimKaro.get(c.join(',')) || c); c = once.get(c.join(',')); } return l.slice(1); }
          q.push([kx, ky]); continue;
        }
        once.set(a, [x, y]);
        if (son) { const l = []; let c = [nx, ny]; while (c) { l.unshift(adimKaro.get(c.join(',')) || c); c = once.get(c.join(',')); } return l.slice(1); }
        q.push([nx, ny]);
      }
    }
    return null;
  }
  window.bot = {
    durum: () => ({ ad: T.w.ad, x: T.w.p.x, y: T.w.p.y, serbest: T.serbest() && !T.w.kilit && T.oyun.durum === 'dunya' && !T.oyun.savas }),
    async adim(h) {
      const w = T.w, H = T.aktifHarita();
      const l = yol(h, false) || yol(h, true);
      if (!l) return 'yolyok';
      if (!l.length) return 'vardi';
      const [tx, ty] = l[0];
      if (w.kisiOrada(tx, ty)) { // yenilmiş eğitici: oyunun kendi yolVer'i (oyuncu.js'teki gibi) ile kenara çekilsin
        H.dis.yolVer(tx, ty, tx - w.p.x, ty - w.p.y);
        for (let i = 0; i < 40 && w.kisiOrada(tx, ty); i++) await raf();
        if (w.kisiOrada(tx, ty)) return 'yolvermedi';
      }
      const [x1, z1] = H.dunya(tx, ty), t = T.temur, x0 = t.position.x, z0 = t.position.z;
      t.rotation.y = Math.atan2(x1 - x0, z1 - z0);
      for (let i = 1; i <= 6; i++) { const o = i / 6; t.position.x = x0 + (x1 - x0) * o; t.position.z = z0 + (z1 - z0) * o; t.position.y = H.yer(t.position.x, t.position.z); await raf(); }
      await raf(); await raf();
      return 'adim';
    },
    yuz(h) { // hedefe dön (A basılınca klasik etkileşim önündeki karoya bakar)
      const p = T.w.p, dx = Math.sign(h[1] - p.x), dy = Math.sign(h[2] - p.y);
      T.temur.rotation.y = dx > 0 ? Math.PI / 2 : dx < 0 ? -Math.PI / 2 : dy < 0 ? Math.PI : 0;
    },
  };
});

const durum = () => page.evaluate(() => window.bot.durum());
// Serbest kalana dek A (konuşma, menü, dövüş). Dövüşte A: SAVAŞ → ilk hamle.
async function bosalt(sn = +(process.env.BOSALT || 240)) {
  const son = Date.now() + sn * 1000;
  let ser = 0;
  while (Date.now() < son) {
    const d = await durum();
    if (d.serbest) { if (++ser >= 3) return d; await bekle(150); continue; }
    ser = 0;
    if (!sonGoruldu && await page.evaluate(() => document.getElementById('klasikEkran').style.display === 'block')) { sonGoruldu = true; await bekle(2500); await resim('bolum-sonu'); }
    const yazi = await page.evaluate(() => { window.__tamga.hamleSirala(); const d = document.getElementById('diyalog'), m = document.getElementById('menu'); return (d.style.display !== 'none' ? d.innerText : '') + (m.style.display !== 'none' ? ' | ' + m.innerText.replace(/\n+/g, ' / ') : ''); });
    if (yazi && yazi !== sonYazi) { sonYazi = yazi; fs.appendFileSync(path.join(cikti, 'konusmalar.txt'), yazi.replace(/\n/g, ' ') + '\n'); }
    await page.keyboard.press('Space'); await bekle(220);
  }
  await resim('takildi'); throw new Error('takıldı (serbest olmadı)');
}
// Hedef haritada bir yere yürü; harita değişirse (kapı/geçiş) döner.
async function git(h, { harita, bitti } = {}) {
  for (let n = 0; n < 400; n++) {
    let d = await durum();
    if (!d.serbest) d = await bosalt();
    if (harita && d.ad !== harita) return d;
    if (bitti && bitti(d)) return d; // ör. aynı haritada ışınlanma (Yel otağının mor taşları)
    await page.evaluate(() => window.__tamga.iyilestir()); // dövüş arası heybeden ot/kımız (oyuncu gibi) // eğiticiler arası heybeden ot/kımız (oyuncu gibi)
    const s = await page.evaluate((h) => window.bot.adim(h), h);
    if (s === 'vardi') return d;
    if (s === 'yolvermedi') { await resim('yolvermedi'); throw new Error(`yenilen eğitici yol vermedi: ${d.ad} ${d.x},${d.y}`); }
    if (s === 'yolyok') { await resim('yolyok'); throw new Error(`yol yok: ${d.ad} ${d.x},${d.y} → ${h}`); }
  }
  throw new Error('çok uzun yol');
}
async function gecis(hedef) {
  const g = await page.evaluate((hd) => { const w = window.__tamga.w; const l = (w.h.gecis || []).filter((g) => g.hedef === hd && (!g.kosul || g.kosul())); return l[0] && [l[0].x, l[0].y]; }, hedef);
  if (!g) throw new Error('geçiş yok → ' + hedef);
  const bas = (await durum()).ad;
  await git(['karo', ...g], { harita: bas });
  await bosalt();
  const d = await durum(); log('→', d.ad, d.x, d.y); if (d.ad !== hedef) throw new Error(`geçiş tutmadı: ${d.ad} (beklenen ${hedef})`);
}
async function kapi(hedef) {
  const k = await page.evaluate((hd) => { const w = window.__tamga.w; const a = Object.entries(w.kapilar).find(([, b]) => b.hedef === hd); return a && a[0].split(',').map(Number); }, hedef);
  if (!k) throw new Error('kapı yok → ' + hedef);
  const bas = (await durum()).ad;
  await git(['karo', ...k], { harita: bas }); await bosalt();
  const d = await durum(); log('→', d.ad, d.x, d.y); if (d.ad !== hedef) throw new Error(`kapı tutmadı: ${d.ad}`);
}
async function cik() { // iç mekândan paspasla çık
  const e = await page.evaluate(() => { const w = window.__tamga.w; for (let y = 0; y < w.yuk; y++) for (let x = 0; x < w.gen; x++) if (w.karo(x, y) === 'e') return [x, y]; });
  const bas = (await durum()).ad;
  await git(['karo', ...e], { harita: bas }); await bosalt();
  log('→', (await durum()).ad);
}
async function konus(id, foto) {
  for (let n = 0; n < 6; n++) {
    const k = await page.evaluate((id) => { const w = window.__tamga.w; const k = w.kisiler.find((k) => k.tanim.id === id); return k ? [k.x, k.y] : (w.h.esyalar || []).filter((e) => e.id === id).map((e) => [e.x, e.y])[0] || (id.includes(',') ? id.split(',').map(Number) : null); }, id);
    if (!k) { const d = await durum(); await resim('kimse-yok'); throw new Error(`kimse yok: ${id} (${d.ad} ${d.x},${d.y})`); }
    await git(['yan', ...k]);
    await page.evaluate((k) => window.bot.yuz(['yan', ...k]), k);
    await page.keyboard.press('Space'); await bekle(400);
    const d = await durum();
    if (!d.serbest) { if (foto) await resim(foto); await bosalt(); log('konuştu:', id); return; }
  }
  throw new Error('konuşulamadı: ' + id);
}
const bayrak = (a) => page.evaluate((a) => window.__tamga.D().bayrak[a], a);
const kontrol = async (ad, kosul, arg) => { const v = await page.evaluate(kosul, arg); log(v ? '✓' : '✗', ad); if (!v) hatalar.push('beklenmedi: ' + ad); };

// Önceki bölümlerin bitmiş hâli (klasik bayraklar)
async function hazirla(n) {
  await page.evaluate((n) => {
    const T = window.__tamga, d = T.D(), b = d.bayrak;
    Object.assign(b, { tarhanGitti: true, besikKalan: 'atmaca', bitig: true, kamTutsu: true, tamga1: true, bolum1: true, ugr_sogut: true });
    d.yenilen.tarhan = d.yenilen.tarhan2 = true; d.tamgalar[0] = 'yer';
    d.bitig.gorulen.bozboru = d.bitig.yakalanan.bozboru = true;
    if (n >= 3) { Object.assign(b, { ergenekonAcik: true, rakip3Bitti: true, tamga2: true, fosil: 'kanattasi' }); d.tamgalar[1] = 'demir'; }
    if (n >= 4) {
      Object.assign(b, { rakip4Bitti: true, olta: true, tamga3: true, bilgeIstek: true, belgeVerildi: true, bilgeAyrildi: true }); d.tamgalar[2] = 'su';
      for (const i of ['yigit1', 'yigit2', 'yigit3', 'yigit4', 'yigit5', 'karakopru', 'yuzucu1', 'yuzucu2', 'aysu']) d.yenilen[i] = true;
      d.heybe.olta = 1; d.heybe.gemibelgesi = 1; d.heybe.kulce = 1;
    }
    if (n >= 5) {
      Object.assign(b, { binekAlindi: true, kesAlindi: true, rakip5Bitti: true, gemiGitti: true, gokAcik: true, tamga4: true }); d.tamgalar[3] = 'gok';
      for (const i of ['denizci1', 'denizci2', 'konuk', 'gokci1', 'gokci2', 'toygar', 'tarhan5']) d.yenilen[i] = true;
      delete d.heybe.gemibelgesi; d.heybe.kes = 1; d.heybe.binek = 1;
    }
    if (n >= 6) {
      Object.assign(b, { karsakAlindi: true, gizliAcik: true, karacor1: true, tamga5: true }); d.tamgalar[4] = 'agac';
      for (const i of ['dagci1', 'dagci2', 's8a', 's8b', 'kgozcu', 'gz1', 'gz2', 'gz3', 'ag1', 'ag2', 'aygul']) d.yenilen[i] = true;
      d.heybe.ayna = 1; d.akce = Math.max(d.akce || 0, 3000);
    }
    if (n >= 7) {
      Object.assign(b, { anaRuh: true, ruhAtaKurtuldu: true, tamga6: true, tepegozUyandi: true }); d.tamgalar[5] = 'kara';
      for (const i of ['kgkam', 'kgkam2', 'kt_a', 'kt_b', 'kara1g', 'kara2g', 'karabuga']) d.yenilen[i] = true;
      d.heybe.kopuz = 1; d.heybe.yuz = 1; delete d.heybe.kimiz;
    }
    if (n >= 8) {
      Object.assign(b, { kasgarGecit: true, rakip6Bitti: true, karacor2: true, hanHediye: true, tamga7: true, ugr_yesilOba: true }); d.tamgalar[6] = 'yel';
      for (const i of ['kl1', 'kl2', 'kl3', 'tarhan6', 'kbasbug', 'yel1', 'yel2', 'sahin']) d.yenilen[i] = true;
      d.heybe.demiranahtar = 1;
    }
    if (n >= 9) {
      Object.assign(b, { fosilBitti: true, karacor3: true, tamga8: true }); d.tamgalar[7] = 'od';
      for (const i of ['od1', 'od2', 'od3', 'od4', 'karacor3', 'ykt']) d.yenilen[i] = true;
      d.heybe.tuy = 1;
    }
  }, n);
}
const SENARYO = {
  async 2() {
    await hazirla(2);
    // Kızılkaya'dan sonra yolda eğitilmiş takım: Gökbörü ve iki yardımcı (Sv ~17)
    await page.evaluate(() => { const T = window.__tamga; T.D().takim = []; T.yoldasEkle('suiyesi', 17); T.yoldasEkle('odiyesi', 17); T.yoldasEkle('gokboru', 18); });
    await resim('ergenekon');
    await konus('kt2', 'kara-tumen-eri'); // kt2 dar geçitte durur; yenilen eğitici klasikteki gibi kenara çekilir
    await gecis('ergenekon2'); await resim('ergenekon-derin');
    await konus('kt3'); await konus('basbug', 'basbug');
    await kontrol('Ergenekon açıldı (demir duvar eridi)', () => window.__tamga.D().bayrak.ergenekonAcik);
    await resim('duvar-eridi');
    await konus('9,12', 'fosil');
    await kontrol('KANAT TAŞI alındı', () => window.__tamga.D().bayrak.fosil === 'kanattasi');
    await gecis('ergenekonVadi'); await resim('vadi');
    await git(['karo', 11, 14], { harita: 'ergenekonVadi' }); // y 13 tetiği: Tarhan
    await kontrol('Tarhan (üçüncü) yenildi', () => window.__tamga.D().bayrak.rakip3Bitti);
    await gecis('demirciObasi'); await resim('demirci-obasi');
    await kapi('evIc3'); await konus('ninee', 'nine-ergenekon'); await cik();
    await kontrol('Nine 3 AK KEMENT verdi', () => window.__tamga.D().bayrak.nineKement);
    await kapi('demirIc'); await resim('demir-otagi');
    await konus('kayan', 'kayan');
    await kontrol('DEMİR TAMGASI', () => window.__tamga.D().bayrak.tamga2);
    if (!sonGoruldu) hatalar.push('bölüm sonu ekranı görülmedi');
    await resim('son');
  },
  async 3() {
    await hazirla(3);
    // Demirci Obası'ndan sonra yolda eğitilmiş takım (Sv ~22)
    await page.evaluate(() => { const T = window.__tamga; T.D().takim = []; T.yoldasEkle('gokboru', 23); T.yoldasEkle('odiyesi', 21); T.yoldasEkle('kayaiyesi', 21); });
    await konus('kayikci', 'kayikci'); // EVET → köprünün başı
    let d = await durum(); log('→', d.ad, d.x, d.y); if (d.ad !== 'idilKoprusu') throw new Error('kayıkçı geçirmedi: ' + d.ad);
    await resim('kopru-basi');
    await git(['karo', 10, 3], { harita: 'idilKoprusu' }); // y 3 tetiği: Tarhan (dördüncü)
    await kontrol('Tarhan (dördüncü) yenildi', () => window.__tamga.D().bayrak.rakip4Bitti);
    await git(['karo', 10, 5], { harita: 'idilKoprusu' }); await resim('kopru');
    for (const y of ['yigit1', 'yigit2', 'yigit3', 'yigit4', 'yigit5']) {
      if (!await page.evaluate((id) => window.__tamga.D().yenilen[id], y)) await konus(y, y === 'yigit3' ? 'yigit' : null);
    }
    await kontrol('Beş yiğit yenildi', () => ['yigit1', 'yigit2', 'yigit3', 'yigit4', 'yigit5'].every((i) => window.__tamga.D().yenilen[i]));
    if (!await page.evaluate(() => window.__tamga.D().yenilen.karakopru)) await konus('karakopru', 'kopru-sonu');
    await kontrol('ALTIN KÜLÇE alındı', () => window.__tamga.D().heybe.kulce > 0);
    await gecis('idilObasi'); await resim('idil-obasi');
    await konus('balikci'); await kontrol('ESKİ OLTA alındı', () => window.__tamga.D().heybe.olta > 0);
    await kapi('suIc'); await resim('su-otagi');
    for (const y of ['yuzucu1', 'yuzucu2']) if (!await page.evaluate((id) => window.__tamga.D().yenilen[id], y)) await konus(y);
    await konus('aysu', 'aysu');
    await kontrol('SU TAMGASI', () => window.__tamga.D().bayrak.tamga3);
    if (!sonGoruldu) hatalar.push('bölüm sonu ekranı görülmedi');
    await cik();
    // Bilge Kayra (bölüm sonunun gösterdiği sonraki iş)
    await gecis('kiyiYolu'); await resim('kiyi-yolu');
    await kapi('bilgeIc'); await konus('bilgeTos', 'tosbaga');
    await konus('7,2', 'ayirma-tasi');
    await kontrol('Bilge Kayra ayrıldı', () => window.__tamga.D().bayrak.bilgeAyrildi);
    await konus('bilge'); await kontrol('GEMİ BELGESİ', () => window.__tamga.D().heybe.gemibelgesi > 0);
    await resim('son');
  },
  async 4() {
    await hazirla(4);
    // İdil'den sonra yolda eğitilmiş takım (Sv ~25)
    await page.evaluate(() => { const T = window.__tamga; T.D().takim = []; T.yoldasEkle('kayaiyesi', 24); T.yoldasEkle('odiyesi', 25); T.yoldasEkle('gokboru', 27); });
    await gecis('yeraltiYolu'); await resim('yeralti-yolu');
    await konus('yolcu');
    await gecis('itilLimani'); await resim('itil-limani');
    await kontrol('Kara Tümen gemisi iskelede görünüyor', () => { const H = window.__tamga.aktifHarita(); return H.grup.children.some((c) => c.rotation.y === Math.PI / 2 && c.visible); });
    await kapi('atOcagi'); await konus('ocakbasi', 'at-ocagi'); await konus('tay1'); await cik();
    await kontrol('BİNEK AT alındı', () => window.__tamga.D().heybe.binek > 0);
    await konus('iskeleci');
    await gecis('gemiIc'); await resim('gemi');
    for (const y of ['denizci1', 'denizci2', 'konuk']) if (!await page.evaluate((id) => window.__tamga.D().yenilen[id], y)) await konus(y, y === 'konuk' ? 'sole-konugu' : null);
    await konus('kaptan', 'kaptan');
    await kontrol('KES bilgisi alındı', () => window.__tamga.D().bayrak.kesAlindi);
    await cik(); // çıkışa giderken 9. sıranın tetiği: Tarhan (beşinci)
    await kontrol('Tarhan (beşinci) yenildi', () => window.__tamga.D().bayrak.rakip5Bitti); // klasik bolum4.js düzeltildi (19 Kas)
    let d = await durum(); if (d.ad !== 'itilLimani') { await cik(); d = await durum(); }
    await kontrol('Gemi demir aldı', () => window.__tamga.D().bayrak.gemiGitti);
    await bekle(400); await resim('gemi-gitti');
    await konus('16,6', 'fidan'); await bekle(1500);
    await kontrol('Fidan kesildi', () => (window.__tamga.D().kesilen || {})['itilLimani,16,6']);
    await kapi('gokIc'); await resim('gok-otagi');
    for (const y of ['gokci1', 'gokci2']) if (!await page.evaluate((id) => window.__tamga.D().yenilen[id], y)) await konus(y);
    // çömlek bulmacası (klasik): ilk çömlek açılınca kilitler dağıtılır; sonra birinci ve hemen yanındaki ikinci düğme
    const COMLEK = []; for (const y of [6, 8, 10]) for (const x of [1, 3, 5, 7, 9]) COMLEK.push([x, y]);
    await konus('1,6', 'comlek');
    for (let n = 0; n < 4 && !await bayrak('gokAcik'); n++) {
      const [g1, g2, bul] = await page.evaluate(() => { const b = window.__tamga.D().bayrak; return [b.gok1, b.gok2, b.gok1Bulundu]; });
      if (!bul) await konus(COMLEK[g1].join(','));
      await konus(COMLEK[g2].join(','));
    }
    await kontrol('Gök kapısı açıldı', () => window.__tamga.D().bayrak.gokAcik);
    await bekle(300); await resim('kapi-acik');
    await konus('toygar', 'toygar');
    await kontrol('GÖK TAMGASI', () => window.__tamga.D().bayrak.tamga4);
    if (!sonGoruldu) hatalar.push('bölüm sonu ekranı görülmedi');
    await resim('son');
  },
  async 5() {
    await hazirla(5);
    if (process.env.ATLA === 'agac') { await page.evaluate(() => { const T = window.__tamga, d = T.D(); Object.assign(d.bayrak, { karsakAlindi: true, gizliAcik: true, karacor1: true }); d.heybe.ayna = 1; T.D().takim = []; T.yoldasEkle('kayaiyesi', 29); T.yoldasEkle('odiyesi', 31); T.yoldasEkle('gokboru', 32); }); return await SENARYO.agac(); }
    // Gök otağından sonra yolda eğitilmiş takım (Sv ~30)
    await page.evaluate(() => { const T = window.__tamga; T.D().takim = []; T.yoldasEkle('kayaiyesi', 29); T.yoldasEkle('odiyesi', 31); T.yoldasEkle('gokboru', 32); });
    await gecis('kayaTuneli'); await resim('kaya-tuneli');
    for (const y of ['dagci1', 'dagci2']) if (!await page.evaluate((id) => window.__tamga.D().yenilen[id], y)) await konus(y, y === 'dagci1' ? 'dagci' : null);
    await gecis('balballar'); await resim('balballar');
    await konus('bkam');
    await kapi('ruhEvi'); await konus('rboru', 'ruh-evi'); await cik();
    await gecis('sekizinciYol'); await resim('sekizinci-yol');
    for (const y of ['s8a', 's8b']) if (!await page.evaluate((id) => window.__tamga.D().yenilen[id], y)) await konus(y);
    await gecis('otuken'); await resim('otuken');
    await kapi('konakIc'); await konus('konakbey', 'konak'); await cik();
    await kontrol('KARSAK alındı', () => window.__tamga.D().bayrak.karsakAlindi);
    await kapi('pazarKat1'); await resim('buyuk-pazar'); await gecis('pazarKat2'); await resim('pazar-ust'); await gecis('pazarKat1'); await cik();
    await kapi('kopuzEvi'); await resim('kopuz-evi');
    if (!await page.evaluate(() => window.__tamga.D().yenilen.kgozcu)) await konus('kgozcu');
    await konus('9,1', 'tablo');
    await kontrol('Gizli geçit açıldı', () => window.__tamga.D().bayrak.gizliAcik);
    await gecis('gizliYer1'); await resim('gizli-yer');
    for (const y of ['gz1', 'gz2']) if (!await page.evaluate((id) => window.__tamga.D().yenilen[id], y)) await konus(y);
    await gecis('gizliYer2'); await resim('gizli-dip');
    if (!await page.evaluate(() => window.__tamga.D().yenilen.gz3)) await konus('gz3');
    await konus('karacor1', 'karacor');
    await kontrol('KAM AYNASI alındı', () => window.__tamga.D().heybe.ayna > 0);
    await gecis('gizliYer1'); await gecis('kopuzEvi'); await cik();
    // Ağaç otağının kapısını genç bir fidan kapatıyor (klasikte de): KES ile kesilir (agac içinde)
    await SENARYO.agac();
  },
  async 6() {
    await hazirla(6);
    // Ağaç otağından sonra yolda eğitilmiş takım (Sv ~38)
    await page.evaluate(() => { const T = window.__tamga; T.D().takim = []; T.yoldasEkle('kayaiyesi', 37); T.yoldasEkle('odiyesi', 38); T.yoldasEkle('gokboru', 40); });
    await resim('balballar');
    await kapi('kurgan1'); await resim('kurgan');
    if (!await page.evaluate(() => window.__tamga.D().yenilen.kgkam)) await konus('kgkam', 'kam-erdogan');
    await gecis('kurgan2'); await resim('kurgan-orta');
    if (!await page.evaluate(() => window.__tamga.D().yenilen.kgkam2)) await konus('kgkam2');
    await gecis('kurgan3'); await resim('kurgan-tepe');
    await git(['karo', 2, 7], { harita: 'kurgan3' }); // y 7 tetiği: ana ruh (Albastı)
    await kontrol('Ana ruh huzura kavuştu', () => window.__tamga.D().bayrak.anaRuh);
    for (const y of ['kt_a', 'kt_b']) if (!await page.evaluate((id) => window.__tamga.D().yenilen[id], y)) await konus(y, y === 'kt_b' ? 'kara-tumen' : null);
    await kontrol('Ruh Ata kurtuldu', () => window.__tamga.D().bayrak.ruhAtaKurtuldu);
    await resim('kurtuldu');
    await gecis('kurgan2'); await gecis('kurgan1'); await cik();
    await kapi('ruhEvi'); await konus('ruhata', 'ruh-ata'); await cik();
    await kontrol('ESKİ KOPUZ alındı', () => window.__tamga.D().heybe.kopuz > 0);
    await kapi('karaIc'); await resim('kara-otagi');
    for (const y of ['kara1g', 'kara2g']) if (!await page.evaluate((id) => window.__tamga.D().yenilen[id], y)) await konus(y);
    await konus('karabuga', 'karabuga');
    await kontrol('KARA TAMGASI', () => window.__tamga.D().bayrak.tamga6);
    if (!sonGoruldu) hatalar.push('bölüm sonu ekranı görülmedi');
    await cik();
    // Sürek Yolu: uyuyan Tepegöz kopuzla uyanır; Sürek avı; Sal Ustası'ndan YÜZ
    await gecis('surekYolu'); await resim('surek-yolu');
    await konus('tepegozuyku', 'tepegoz');
    await kontrol('Tepegöz uyandı, yol açıldı', () => window.__tamga.D().bayrak.tepegozUyandi);
    await gecis('surekAlani'); await resim('surek-alani');
    await kontrol('Sürek avı başladı', () => !!window.__tamga.D().surek);
    await kapi('salEvi'); await konus('salusta', 'sal-ustasi');
    await kontrol('YÜZ bilgisi alındı', () => window.__tamga.D().heybe.yuz > 0);
    await resim('son');
  },
  async 7() {
    await hazirla(7);
    // Kara otağından ve Sürek avından sonra yolda eğitilmiş takım (Sv ~45; Tarhan'ın altıncı takımı Sv 36–41)
    await page.evaluate(() => { const T = window.__tamga; T.D().takim = []; T.yoldasEkle('suiyesi', 43); T.yoldasEkle('kayaiyesi', 43); T.yoldasEkle('odiyesi', 44); T.yoldasEkle('akboru', 47); });
    await resim('surek-yolu');
    // susamış nöbetçi: kımız yoksa geri iter (klasik), varsa ister
    const tetige = async () => { await git(['karo', 17, 12], { harita: 'surekYolu' }); await page.evaluate(() => window.bot.adim(['karo', 18, 12])); await bekle(300); };
    await tetige(); await bosalt();
    await kontrol('Kımızsız nöbetçi geri itti', () => !window.__tamga.D().bayrak.kasgarGecit && window.__tamga.w.p.x < 18);
    await page.evaluate(() => { window.__tamga.D().heybe.kimiz = 1; }); // pazardan alınmış gibi
    await tetige(); await resim('nobetci'); await bosalt();
    await kontrol('Nöbetçi kımızı aldı, Kaşgar yolu açık', () => window.__tamga.D().bayrak.kasgarGecit);
    await gecis('kasgar'); await resim('kasgar');
    await konus('kbilgin');
    await kapi('ahiEvi'); await konus('ahi', 'ahi-usta'); await cik();
    await kapi('kale1'); await resim('kale');
    for (const y of ['kl1', 'kl2']) if (!await page.evaluate((id) => window.__tamga.D().yenilen[id], y)) await konus(y, y === 'kl1' ? 'kale-eri' : null);
    await gecis('kale2'); await resim('kale-2');
    if (!await page.evaluate(() => window.__tamga.D().yenilen.kl3)) await konus('kl3');
    if (await page.evaluate(() => !window.__tamga.D().bayrak.rakip6Bitti)) await konus('tarhan6', 'tarhan');
    await kontrol('Tarhan (altıncı) yenildi', () => window.__tamga.D().bayrak.rakip6Bitti);
    await konus('anahtar', 'anahtar');
    await kontrol('DEMİR ANAHTAR alındı', () => window.__tamga.D().heybe.demiranahtar > 0);
    await bekle(300); await resim('kapi-acik');
    await gecis('kale3'); await resim('ust-kat');
    if (!await page.evaluate(() => window.__tamga.D().yenilen.kbasbug)) await konus('kbasbug');
    await konus('karacor2', 'karacor');
    await kontrol('Kaşgar kurtuldu (Karaçor Han yenildi)', () => window.__tamga.D().bayrak.karacor2);
    await konus('kasgarhani', 'kasgar-hani');
    await kontrol('KAR İYESİ alındı', () => window.__tamga.D().bayrak.hanHediye);
    await gecis('kale2'); await gecis('kale1'); await cik();
    await resim('kasgar-kurtuldu');
    await kapi('yelIc'); await resim('yel-otagi');
    // mor taşlar (klasik): giriş odası (1,3) → orta oda; orta (7,3) → Şahin Bey'in odası
    const isin = async (x, y, hx, hy) => { await git(['karo', x, y], { harita: 'yelIc', bitti: (d) => d.x === hx && d.y === hy }); await bosalt(); const d = await durum(); log('ışın →', d.x, d.y); if (d.x !== hx || d.y !== hy) throw new Error(`mor taş ışınlamadı: ${d.x},${d.y}`); };
    await isin(1, 3, 6, 9); await resim('yel-orta');
    if (!await page.evaluate(() => window.__tamga.D().yenilen.yel1)) await konus('yel1');
    await isin(7, 3, 11, 9);
    if (!await page.evaluate(() => window.__tamga.D().yenilen.yel2)) await konus('yel2');
    await konus('sahin', 'sahin-bey');
    await kontrol('YEL TAMGASI', () => window.__tamga.D().bayrak.tamga7);
    if (!sonGoruldu) hatalar.push('bölüm sonu ekranı görülmedi');
    await resim('son');
  },
  async 8() {
    await hazirla(8);
    // Yel otağından sonra yolda eğitilmiş takım (Sv ~50; Karaçor Han'ın takımı Sv 45–50)
    await page.evaluate(() => { const T = window.__tamga; T.D().takim = []; T.yoldasEkle('odiyesi', 49); T.yoldasEkle('kayaiyesi', 50); T.yoldasEkle('suiyesi', 50); T.yoldasEkle('akboru', 53); });
    await resim('kasgar');
    await konus('kuscu', 'kuscu-baba');
    await kontrol('KARTAL TÜYÜ alındı', () => window.__tamga.D().heybe.tuy > 0);
    // Bilgi Evi: Ergenekon'un KANAT TAŞI ocakta; Kaşgar'a her girişte ısınır (klasik ks.girince), Sözlükçü Bilgin canlandırır.
    // Deneme Kaşgar'ın içinden başladığı için ilk konuşmada "Sabır!" der; çıkıp yeniden girince taş çatlar.
    await kapi('bilgiEvi'); await resim('bilgi-evi'); await konus('sozlukcu', 'sozlukcu'); await cik();
    if (!await bayrak('fosilBitti')) { await kapi('bilgiEvi'); await konus('sozlukcu', 'taskanat'); await cik(); }
    await kontrol('KANAT TAŞI canlandı (TAŞKANAT)', () => window.__tamga.D().bayrak.fosilBitti);
    // KARTAL TÜYÜ: açık havada Yeşil Oba'ya uçuş (ilk seçenek)
    await page.evaluate(() => { const w = window.__tamga.w; w.kilitli(() => w.ucus()); }); await bekle(300); await resim('ucus'); await bosalt();
    let d = await durum(); log('→', d.ad, d.x, d.y); if (d.ad !== 'yesilOba') throw new Error('uçuş tutmadı: ' + d.ad);
    await resim('yesil-oba');
    if (await page.evaluate(() => window.__tamga.w.kisiler.some((k) => k.tanim.id === 'ykt'))) await konus('ykt', 'kara-tumen-eri');
    await kapi('odIc'); await resim('od-otagi');
    if (!await page.evaluate(() => window.__tamga.D().yenilen.od1)) await konus('od1');
    if (!await page.evaluate(() => window.__tamga.D().yenilen.od2)) await konus('od2');
    await konus('odrehber', 'yasli');
    // kaydıran oklar: önce 8. sıranın oklarına bas (kaymayı görmek için), sonra Han'a dek
    await git(['karo', 6, 9], { harita: 'odIc' }); await resim('oklar');
    for (const y of ['od3', 'od4']) if (!await page.evaluate((id) => window.__tamga.D().yenilen[id], y)) await konus(y, y === 'od3' ? 'basbug' : null);
    await konus('karacor3', 'karacor');
    await kontrol('OD TAMGASI', () => window.__tamga.D().bayrak.tamga8 && window.__tamga.D().tamgalar[7] === 'od');
    if (!sonGoruldu) hatalar.push('bölüm sonu ekranı görülmedi');
    await resim('son');
  },
  async 9() {
    await hazirla(9);
    // Od otağından sonra yolda eğitilmiş takım (Sv ~60; dört bilge Sv 53–62, Tarhan Sv 59–65)
    await page.evaluate(() => { const T = window.__tamga; T.D().takim = []; for (const [t, l] of [['odiyesi', 62], ['kayaiyesi', 62], ['suiyesi', 63], ['tulpar', 63], ['gokkarsagi', 64], ['akboru', 66]]) T.yoldasEkle(t, l); });
    await page.evaluate(() => { const w = window.__tamga.w; w.gizle('kbekci'); w.goster('kbekci2'); }); // harita kayıttan önce kuruldu: sekiz tamgalı bekçi
    await resim('kurultay-yolu');
    await git(['karo', 8, 17], { harita: 'kurultayYolu' }); // y 17 tetiği: Tarhan (yedinci)
    await kontrol('Tarhan (yedinci) yenildi', () => window.__tamga.D().bayrak.rakip7Bitti);
    await konus('koroglu', 'koroglu');
    for (const y of ['kyol1', 'kyol2']) if (!await page.evaluate((id) => window.__tamga.D().yenilen[id], y)) await konus(y);
    await konus('kbekci2', 'tamga-bekcisi');
    await gecis('kurultayMagara'); await resim('kurultay-magarasi');
    for (const y of ['kmg1', 'kmg2', 'kmg3']) if (!await page.evaluate((id) => window.__tamga.D().yenilen[id], y)) await konus(y, y === 'kmg2' ? 'genc-kam' : null);
    await gecis('kurultayOnu'); await resim('kurultay');
    await kapi('kurultayIc'); await resim('kurultay-otagi');
    await konus('kotaci'); await konus('kbekci3');
    // dört bilgenin odaları birbirine açılır; her oda yenilince kapı açılır
    const ODA = [['ozanIc', 'ozan'], ['alpIc', 'alp'], ['kamIc', 'kam'], ['bilgeIcK', 'bilge'], ['sampiyonIc', 'tarhanSon']];
    for (const [od, kim] of ODA) {
      await gecis(od); await resim(kim + '-odasi');
      if (kim === 'tarhanSon') break;
      await konus(kim, kim);
      await kontrol(kim.toUpperCase() + ' yenildi', (k) => window.__tamga.D().yenilen[k], kim);
    }
    // şampiyon: Tarhan → Dede Korkut → Şeref Odası → Şeref Defteri → jenerik → Ak Oba'da ana
    await konus('tarhanSon', 'tarhan-son');
    await kontrol('Kurultayın başı (şampiyon)', () => window.__tamga.D().bayrak.sampiyon);
    await kontrol('Şeref Defteri\'ne yazıldı', () => (window.__tamga.D().seref || []).length > 0);
    const d = await durum(); log('→', d.ad, d.x, d.y);
    if (d.ad !== 'yurtIc') hatalar.push('jenerikten sonra eve dönülmedi: ' + d.ad);
    await resim('son');
  },
  async 10() {
    // Korkut'un Yolu: 1923 basamak, 20 kat. İlk kat baştan sona (yiğitler, Otacı, Basat), sonra 6. kattaki Ak Geyik, sonra son kat ve Dede Korkut.
    // ATLA=son ile yalnız son kat (Dede Korkut, 1923 ekranı, otağa dönüş).
    await hazirla(9);
    await page.evaluate(() => {
      const T = window.__tamga, d = T.D();
      Object.assign(d.bayrak, { rakip7Bitti: true, sampiyon: true }); d.seref = [{ sure: 3600, takim: [] }];
      d.takim = []; for (const [t, l] of [['akboru', 100], ['tulpar', 100], ['idilejderi', 100], ['kirat', 100], ['tugrul', 100], ['ulucinar', 100]]) T.yoldasEkle(t, l);
    });
    await resim('otag');
    // kata ışınla (öncekilerin bekçileri yenilmiş sayılır), alttan başla
    const atla = async (k) => { await page.evaluate((k) => { const T = window.__tamga, d = T.D(); for (let i = 0; i < k; i++) d.yenilen['bboss' + i] = true; T.w.yukle('basamak' + k, 4, T.HARITA['basamak' + k].karo.length - 2, 'yukari'); }, k); await bekle(2500); await bosalt(); log('→', (await durum()).ad); };
    if (process.env.ATLA !== 'son') {
      await konus('korkut', 'korkut-yol');
      const d = await durum(); log('→', d.ad, d.x, d.y);
      if (d.ad !== 'basamak0') throw new Error('Dede Korkut yola göndermedi: ' + d.ad);
      await resim('ilk-basamak');
      await konus('otaci0'); // Otacı sahanlığın başında; yoldaki yiğitler bakış çizgisinde karşılar
      await resim('sahanlik');
      if (!await page.evaluate(() => window.__tamga.D().yenilen.bboss0)) await konus('bboss0', 'basat'); // Basat bakış çizgisinde kendisi de çağırabilir
      else await konus('bboss0y', 'basat');
      await kontrol('100. basamak: Basat yenildi', () => window.__tamga.D().yenilen.bboss0);
      await gecis('basamak1'); await resim('ikinci-kat');
      await kontrol('Kat kaydı (basKat ≥ 1)', () => window.__tamga.D().bayrak.basKat >= 1);
      // 6. kat: 552. basamakta Ak Geyik (efsane)
      await atla(5); await resim('alti-kat');
      await git(['yan', 4, 104 - 52]); await resim('ak-geyik');
      await konus('efs_akgeyik', 'ak-geyik-dovus');
      await kontrol('Ak Geyik yolu açtı', () => !window.__tamga.w.kisiler.some((k) => k.tanim.id === 'efs_akgeyik'));
    }
    // son kat: 1923. basamakta Dede Korkut. Bakış çizgisinde (gorus 2) kendisi çağırır; dövüş ve 1923 ekranı yürürken biter.
    await atla(19); await resim('son-kat');
    if (process.env.ATLA === 'son') await page.evaluate(() => { const k = window.__tamga.w.kisiler.find((k) => k.tanim.id === 'korkut1923'); Object.defineProperty(k.tanim.egitici, 'takim', { get: () => [['kazcik', 5]] }); }); // yalnız akış denemesi: dövüş kısa
    await git(['yan', 4, 1], { harita: 'basamak19' });
    if ((await durum()).ad === 'basamak19') await konus('korkut1923', 'dede-korkut');
    await kontrol('1923. basamak (yol1923)', () => window.__tamga.D().bayrak.yol1923);
    if (!sonGoruldu) hatalar.push('1923 son ekranı görülmedi');
    const d = await durum(); log('→', d.ad, d.x, d.y);
    if (d.ad !== 'otagIc' || d.x !== 5 || d.y !== 7) hatalar.push('yoldan sonra otağın kapısına dönülmedi: ' + [d.ad, d.x, d.y]);
    await resim('son');
  },
  async agac() {
    if (!await page.evaluate(() => (window.__tamga.D().kesilen || {})['otuken,17,10'])) { await konus('17,10', 'fidan'); await bekle(1500); await kontrol('Fidan kesildi', () => (window.__tamga.D().kesilen || {})['otuken,17,10']); }
    await kapi('agacIc'); await resim('agac-otagi');
    for (const y of ['ag1', 'ag2']) if (!await page.evaluate((id) => window.__tamga.D().yenilen[id], y)) await konus(y);
    await konus('aygul', 'aygul');
    await kontrol('AĞAÇ TAMGASI', () => window.__tamga.D().bayrak.tamga5);
    if (!sonGoruldu) hatalar.push('bölüm sonu ekranı görülmedi');
    await resim('son');
  },
};

try {
  if (!SENARYO[BOLUM]) throw new Error('senaryo yok: ' + BOLUM);
  await SENARYO[BOLUM]();
} catch (e) { hatalar.push('DENEME: ' + e.message); log('HATA', e.message); }
console.log(hatalar.length ? '\nHATALAR:\n' + hatalar.join('\n') : '\nHata yok.');
await browser.close();
process.exit(hatalar.length ? 1 : 0);
