// Hareket denemesi (PLAN 7c-2): dövüşte saldırı/vuruş/bayılma ve dünyada yoldaşın yürüyüşü kare kare çekilir.
// Kullanım: node araclar/hareket-dene.mjs [çıktı klasörü] [yabani]   (önce: npx vite build)
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const req = createRequire(import.meta.url);
let pw; try { pw = req('playwright'); } catch { pw = req(execSync('npm root -g').toString().trim() + '/playwright'); }
const kok = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const cikti = process.argv[2] || '/tmp', tur = process.argv[3] || 'kariyesi';
const browser = await pw.chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const hatalar = [];
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
page.on('pageerror', (e) => hatalar.push(e.message));
// 1) dövüş: A'ya basıp durarak ilk hamleyle dövüşülür, her 120 ms'de bir kare
await page.goto('file://' + path.join(kok, 'dist/index.html') + '#savas=' + tur);
await page.click('[data-dil="tr"]'); await page.click('#basla'); await page.waitForTimeout(2500);
let n = 0;
for (let i = 0; i < (process.env.KISA ? 0 : 70); i++) {
  if (i % 3 === 0) await page.keyboard.press('Space');
  await page.waitForTimeout(120);
  if (i >= 8) await page.screenshot({ path: path.join(cikti, `dovus-${String(n++).padStart(2, '0')}.png`) });
}
// 2) dünya: Temür yürür, yoldaş peşinden gelir (yeni sayfa: dövüşün kaydı karışmasın)
const p2 = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
p2.on('pageerror', (e) => hatalar.push(e.message));
await p2.goto('file://' + path.join(kok, 'dist/index.html') + '#harita=akOba,10,8&saat=12');
await p2.click('[data-dil="tr"]'); await p2.click('#basla'); await p2.waitForTimeout(2500);
await p2.keyboard.down('KeyD');
for (let i = 0; i < 8; i++) { await p2.waitForTimeout(110); await p2.screenshot({ path: path.join(cikti, `yuru-${i}.png`) }); }
await p2.keyboard.up('KeyD');
console.log('sayfa hatası:', hatalar.length ? hatalar : 'yok');
await browser.close();
