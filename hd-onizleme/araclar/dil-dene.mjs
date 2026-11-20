// İngilizce denemesi (cila c): İngilizce seçilir, başlık, dünya, başlat menüsünün her dalı, dükkân, dövüş ve Bitig
// gezilir; ekranda görünen yazıda Türkçe kalan (ç ğ ı ö ş ü İ ya da sık Türkçe sözcük) her şey yazılır.
// Kullanım: node araclar/dil-dene.mjs [çıktı klasörü]   (önce: npx vite build)
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const req = createRequire(import.meta.url);
let pw; try { pw = req('playwright'); } catch { pw = req(execSync('npm root -g').toString().trim() + '/playwright'); }
const kok = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const cikti = process.argv[2] || '/tmp';
const browser = await pw.chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const hatalar = [], kalan = new Map();
// Türkçe kalmasına izin verilenler: imza, yaratık/kişi özel adları içindeki harfler (çeviride de öyle kalır)
const IZIN = [/TEMÜR/, /^(TEMÜR|BOZBÖRÜ|Temür|Bozbörü)$/, /AKÇE/, /Bir Mr\. Anduv! yapımıdır\./, /^Türkçe$/, /^DİL · LANGUAGE$/];
const TR = /[çğıöşüÇĞİÖŞÜ]|\b(ve|bir|için|ile|yok|var|AL|SAT|ÇIK|KAPAT|VAZGEÇ|EVET|HAYIR|MENÜ|BAŞLA|SES|AÇIK|KAPALI)\b/;

async function topla(page, yer) {
  const yazilar = await page.evaluate(() => {
    const r = [document.title];
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode());) {
      const s = n.textContent.trim(); if (!s) continue;
      const el = n.parentElement; if (!el || el.closest('script,style')) continue;
      const cs = getComputedStyle(el), b = el.getBoundingClientRect();
      if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) || b.width === 0 || cs.opacity === '0') continue;
      r.push(s);
    }
    return r;
  });
  for (const s of yazilar) {
    if (IZIN.some((re) => re.test(s)) || !TR.test(s)) continue;
    if (!kalan.has(s)) kalan.set(s, yer);
  }
}
const bekle = (page, ms) => page.waitForTimeout(ms);
// açık menünün i. düğmesine dokunur (menü kapalıysa false)
async function tikla(page, i) {
  const d = page.locator('#menu button');
  if (!(await page.locator('#menu').isVisible()) || i >= await d.count()) return false;
  try { await d.nth(i).click({ timeout: 2000 }); } catch { return false; }
  await bekle(page, 600); return true;
}
async function ilerle(page, yer, n = 8) { // diyalogları A ile geçer, açılan menüleri de toplar
  for (let i = 0; i < n; i++) { await topla(page, yer); await page.keyboard.press('Space'); await bekle(page, 450); }
}
async function ac(hash) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  page.on('pageerror', (e) => hatalar.push(hash + ': ' + e.message));
  await page.goto('file://' + path.join(kok, 'dist/index.html') + hash);
  await page.click('[data-dil="en"]'); await topla(page, 'başlık'); await page.click('#basla'); for (let k = 0; k < 6; k++) { await bekle(page, 500); await topla(page, 'açılış ' + hash); }
  await bekle(page, 500);
  return page;
}
async function serbestle(page) { // açık diyalog/menü/Bitig kalırsa kapatıp dünyaya döner
  for (let k = 0; k < 16 && !(await page.locator('#menuDug').isVisible()); k++) {
    await topla(page, 'kapanırken'); await page.keyboard.press(k % 4 === 3 ? 'Space' : 'Escape'); await bekle(page, 400);
  }
  return page.locator('#menuDug').isVisible();
}
async function menuDal(page, i, yer) {
  if (!(await serbestle(page))) { console.log('  takıldı:', yer, i); await page.screenshot({ path: path.join(cikti, 'en-takildi.png') }); return false; }
  console.log('  dal', i);
  await page.click('#menuDug'); await bekle(page, 500); await topla(page, 'başlat menüsü');
  const d = page.locator('#menu button');
  if (i >= await d.count()) return false;
  const ad = (await d.nth(i).textContent()).trim();
  if (!(await tikla(page, i))) return false;
  await topla(page, yer + ' › ' + ad);
  // alt menüye bir kat in (ilk seçenek), sonra geri
  if (ad !== 'SAVE' && ad !== 'SETTINGS' && await tikla(page, 0)) await topla(page, yer + ' › ' + ad + ' › 1');
  await ilerle(page, yer + ' › ' + ad, 4);
  for (let k = 0; k < 4; k++) { await page.keyboard.press('Escape'); await bekle(page, 300); }
  return true;
}

// 1) Ak Oba: dünya, başlat menüsünün bütün dalları (yeni kayıt + deneme yoldaşları, Bitig açık)
{
  const page = await ac('#harita=akOba,10,8');
  await topla(page, 'dünya');
  for (let i = 0; i < 9; i++) if (!(await menuDal(page, i, 'menü'))) break;
  await page.screenshot({ path: path.join(cikti, 'en-dunya.png') });
  await page.close();
}
// 2) İtil Limanı: heybe eylemleri (binek, olta, tüy, kes, yüz) ve bölge adı
{
  const page = await ac('#eylem');
  await bekle(page, 1500); await topla(page, 'İtil Limanı');
  await serbestle(page); await page.click('#menuDug'); await bekle(page, 500);
  const d = page.locator('#menu button'); const n = await d.count();
  for (let i = 0; i < n; i++) { if ((await d.nth(i).textContent()).trim() === 'BAG') { await tikla(page, i); break; } }
  await topla(page, 'heybe');
  await tikla(page, 0); await ilerle(page, 'heybe › 1', 4);
  await page.close();
}
// 3) Dövüş: dört düğme, hamleler, heybe, değiş
{
  const page = await ac('#savas=kazcik');
  await bekle(page, 2500); await ilerle(page, 'dövüş girişi', 3);
  for (let i = 0; i < 4; i++) {
    if (!(await page.locator('#menu').isVisible())) { await ilerle(page, 'dövüş', 2); continue; }
    await topla(page, 'dövüş menüsü');
    if (await tikla(page, i)) await topla(page, 'dövüş › ' + i);
    await page.keyboard.press('Escape'); await bekle(page, 400);
  }
  await tikla(page, 0); await tikla(page, 0); await ilerle(page, 'dövüş › hamle', 10);
  await page.screenshot({ path: path.join(cikti, 'en-savas.png') });
  await page.close();
}
// 4) Bitig
{
  const page = await ac('#bitig=kazcik');
  await bekle(page, 1500); await topla(page, 'bitig');
  await page.screenshot({ path: path.join(cikti, 'en-bitig.png') });
  await page.close();
}
console.log('Türkçe kalan:', kalan.size ? '' : 'yok');
for (const [s, y] of kalan) console.log('  [' + y + '] ' + s);
console.log('sayfa hatası:', hatalar.length ? hatalar : 'yok');
await browser.close();
