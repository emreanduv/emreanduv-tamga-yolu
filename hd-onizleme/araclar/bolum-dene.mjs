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

const BASLA = { 2: '#harita=ergenekon1,10,16', 3: '#harita=demirciObasi,12,15' };
await page.goto('file://' + path.join(kok, 'dist/index.html') + BASLA[BOLUM]);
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
    const once = new Map([[`${p.x},${p.y}`, null]]), q = [[p.x, p.y]];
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
        once.set(a, [x, y]);
        if (son) { const l = []; let c = [nx, ny]; while (c) { l.unshift(c); c = once.get(c.join(',')); } return l.slice(1); }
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
async function bosalt(sn = 240) {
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
async function git(h, { harita } = {}) {
  for (let n = 0; n < 400; n++) {
    let d = await durum();
    if (!d.serbest) d = await bosalt();
    if (harita && d.ad !== harita) return d;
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
const kontrol = async (ad, kosul) => { const v = await page.evaluate(kosul); log(v ? '✓' : '✗', ad); if (!v) hatalar.push('beklenmedi: ' + ad); };

// Önceki bölümlerin bitmiş hâli (klasik bayraklar)
async function hazirla(n) {
  await page.evaluate((n) => {
    const T = window.__tamga, d = T.D(), b = d.bayrak;
    Object.assign(b, { tarhanGitti: true, besikKalan: 'atmaca', bitig: true, kamTutsu: true, tamga1: true, bolum1: true, ugr_sogut: true });
    d.yenilen.tarhan = d.yenilen.tarhan2 = true; d.tamgalar[0] = 'yer';
    d.bitig.gorulen.bozboru = d.bitig.yakalanan.bozboru = true;
    if (n >= 3) { Object.assign(b, { ergenekonAcik: true, rakip3Bitti: true, tamga2: true, fosil: 'kanattasi' }); d.tamgalar[1] = 'demir'; }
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
};

try {
  if (!SENARYO[BOLUM]) throw new Error('senaryo yok: ' + BOLUM);
  await SENARYO[BOLUM]();
} catch (e) { hatalar.push('DENEME: ' + e.message); log('HATA', e.message); }
console.log(hatalar.length ? '\nHATALAR:\n' + hatalar.join('\n') : '\nHata yok.');
await browser.close();
process.exit(hatalar.length ? 1 : 0);
