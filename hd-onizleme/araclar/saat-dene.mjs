// Günün saati denemesi (PLAN 7c): Ak Oba aynı yerde dört saatte açılır, ekran görüntüleri yan yana bakılır.
// Kullanım: node araclar/saat-dene.mjs [çıktı klasörü]   (önce: npx vite build)
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const req = createRequire(import.meta.url);
let pw; try { pw = req('playwright'); } catch { pw = req(execSync('npm root -g').toString().trim() + '/playwright'); }
const kok = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const cikti = process.argv[2] || '/tmp';
const browser = await pw.chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const hatalar = [];
for (const saat of ['7:30', '12', '16:45', '17:15', '22']) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  page.on('pageerror', (e) => hatalar.push(saat + ': ' + e.message));
  await page.goto('file://' + path.join(kok, 'dist/index.html') + '#harita=akOba,10,8&saat=' + saat);
  await page.click('[data-dil="tr"]'); await page.click('#basla'); await page.waitForTimeout(3500);
  await page.screenshot({ path: path.join(cikti, 'saat-' + saat.replace(':', '') + '.png') });
  await page.close();
}
console.log('sayfa hatası:', hatalar.length ? hatalar : 'yok');
await browser.close();
