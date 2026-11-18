// Harita turu (cila b): bütün klasik haritalar sırayla açılır, haritadaki her görünür kişinin yanına konulup
// konuşulur (dövüş çıkarsa A ile ilk hamle), sonra harita yeniden yüklenip sıradakine geçilir. Sayfa hatası,
// takılan konuşma/dövüş, kişinin yanına konacak yer bulunamaması ve konuşulamayan kişi yazılır.
// Dilimden sonraki bölümlerin (Ergenekon, İdil, Kaşgar…) hepsine tek seferde bakmak içindir; hikâye sırası
// dilim-dene.mjs'teki gibi yürünerek denenmez, ama her haritanın kurulduğu ve her konuşmanın bittiği görülür.
// Kullanım: node araclar/harita-turu.mjs [çıktı klasörü] [ilk harita] [son harita]   (basamak0-19 oyun sonrası yoludur, uzun sürer)   (önce: npx vite build)
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
const req = createRequire(import.meta.url);
let pw; try { pw = req('playwright'); } catch { pw = req(execSync('npm root -g').toString().trim() + '/playwright'); }
const kok = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const cikti = process.argv[2] || path.join(kok, 'tur-cikti');
const ilk = process.argv[3], sonAd = process.argv[4];
fs.mkdirSync(cikti, { recursive: true });
const bekle = (ms) => new Promise((r) => setTimeout(r, ms));
const rapor = [], hatalar = [];
const browser = await pw.chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
let simdi = '';
page.on('pageerror', (e) => hatalar.push(`${simdi}: ${e.message}`));
page.on('console', (m) => { if (m.type() === 'error') hatalar.push(`${simdi}: console: ${m.text()}`); });
await page.goto('file://' + path.join(kok, 'dist/index.html') + '#harita=akOba,10,3&saat=12');
await page.click('[data-dil="tr"]'); await page.click('#basla'); await bekle(2500);
await page.evaluate(() => {
  const T = window.__tamga, d = T.D();
  d.bayrak.bitig = true; d.bayrak.tarhanGitti = true; d.bayrak.bolum1 = true; d.bayrak.tamga1 = true;
  for (const [id, sv] of [['gokboru', 70], ['tulpar', 70], ['suiyesi', 70]]) T.yoldasEkle(id, sv);
});
const durum = () => page.evaluate(() => { const T = window.__tamga; return { ad: T.w.ad, serbest: T.serbest() && !T.w.kilit && T.oyun.durum === 'dunya' && !T.oyun.savas }; });
async function bosalt(sn) {
  const son = Date.now() + sn * 1000; let ser = 0, adim = 0;
  while (Date.now() < son) {
    const d = await durum();
    if (d.serbest) { if (++ser >= 3) return adim; await bekle(120); continue; }
    ser = 0; const savasta = await page.evaluate(() => !!window.__tamga.oyun.savas); if (!savasta) adim++; else adim = 0;
    await page.evaluate(() => { window.__tamga.hamleSirala?.(); const k = document.getElementById('klasikEkran'); if (k && k.style.display === 'block') k.click(); });
    // dükkân/seçim döngüsü (ör. "Akçen yetmiyor!" → liste → yine A): arada Esc ile çık, oyuncunun yapacağı gibi
    await page.keyboard.press(adim > 25 && adim % 4 ? 'Escape' : 'Space'); await bekle(200);
  }
  return -1;
}
const adlar = await page.evaluate(() => Object.keys(window.__tamga.HARITA));
const bas = ilk ? adlar.indexOf(ilk) : 0;
for (const ad of adlar.slice(Math.max(0, bas))) {
  simdi = ad; 
  // haritayı aç ve kişileri al
  const kisiler = await page.evaluate((ad) => {
    const T = window.__tamga, h = T.HARITA[ad];
    T.iyilestir(); T.w.yukle(ad, Math.floor(h.karo[0].length / 2), Math.floor(h.karo.length / 2), 'asagi');
    return T.w.kisiler.map((k) => ({ id: k.tanim.id, x: k.x, y: k.y }));
  }, ad);
  await bekle(600);
  const r = { ad, kisi: kisiler.length, konusulan: 0, sorun: [] };
  for (const k of kisiler) {
    // kişinin yanına geçilir karo bul, ona dönük yükle (klasik etkileşim: önündeki karo; masa/tezgâh ardından)
    const yer = await page.evaluate(({ ad, k }) => {
      const T = window.__tamga; T.iyilestir();
      const h = T.HARITA[ad]; T.w.yukle(ad, Math.floor(h.karo[0].length / 2), Math.floor(h.karo.length / 2), 'asagi');
      const w = T.w, kk = w.kisiler.find((x) => x.tanim.id === k.id); if (!kk) return 'gitti';
      const Y = [[0, 1, 'yukari'], [0, -1, 'asagi'], [-1, 0, 'sag'], [1, 0, 'sol']];
      for (const [dx, dy, yon] of Y) for (const n of [1, 2]) {
        const x = kk.x + dx * n, y = kk.y + dy * n;
        if (n === 2) { const t = w.karo(kk.x + dx, kk.y + dy); if (t !== 'c' && t !== 'm') continue; }
        if (x < 0 || y < 0 || x >= w.gen || y >= w.yuk || !w.gecilir(x, y)) continue;
        if (w.kapilar[`${x},${y}`] || w.karo(x, y) === 'e' || (w.h.gecis || []).some((g) => g.x === x && g.y === y)) continue;
        w.yukle(ad, x, y, yon); return [x, y, yon];
      }
      return null;
    }, { ad, k });
    if (yer === 'gitti') continue;
    if (!yer) { r.sorun.push(`${k.id}: yanına yer yok`); continue; }
    await bekle(300);
    // yükleme bir tetik (görme/yol kesme) başlattıysa önce o biter
    if (!(await durum()).serbest && (await bosalt(300)) < 0) { r.sorun.push(`${k.id}: yüklemede takıldı`); await page.screenshot({ path: path.join(cikti, `takildi-${ad}-${k.id}.png`) }); continue; }
    if ((await durum()).ad !== ad) { r.konusulan++; continue; }
    await page.evaluate(({ yon }) => { const T = window.__tamga; T.temur.rotation.y = { sag: Math.PI / 2, sol: -Math.PI / 2, yukari: Math.PI, asagi: 0 }[yon]; T.w.p.yon = yon; }, { yon: yer[2] });
    await page.keyboard.press('Space'); await bekle(350);
    if ((await durum()).serbest) { r.sorun.push(`${k.id}: konuşulamadı (${yer[0]},${yer[1]} ${yer[2]})`); continue; }
    console.log(`   ${k.id}`);
    const n = await bosalt(300); // eğitici dövüşü (3-4 yoldaş) başsız tarayıcıda bir dakikayı bulur
    if (n < 0) { r.sorun.push(`${k.id}: takıldı`); await page.screenshot({ path: path.join(cikti, `takildi-${ad}-${k.id}.png`) }); for (let i = 0; i < 4; i++) { await page.keyboard.press('Escape'); await bekle(200); } }
    else r.konusulan++;
  }
  await page.evaluate((ad) => { const T = window.__tamga, h = T.HARITA[ad]; T.w.yukle(ad, Math.floor(h.karo[0].length / 2), Math.floor(h.karo.length / 2), 'asagi'); }, ad).catch(() => {});
  await bekle(700); await page.screenshot({ path: path.join(cikti, `${ad}.png`) });
  rapor.push(r);
  console.log(`${ad}: ${r.konusulan}/${r.kisi}${r.sorun.length ? '  ⚠ ' + r.sorun.join('; ') : ''}`);
  if (ad === sonAd) break;
}
fs.writeFileSync(path.join(cikti, 'rapor.json'), JSON.stringify({ rapor, hatalar }, null, 1));
console.log(hatalar.length ? '\nSAYFA HATALARI:\n' + [...new Set(hatalar)].join('\n') : '\nSayfa hatası yok.');
await browser.close();
