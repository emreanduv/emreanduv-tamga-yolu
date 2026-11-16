// Bellek denemesi (PLAN 7b): bütün klasik haritalar üç tur arka arkaya yüklenir, her turdan sonra GPU'daki
// geometri/doku sayısı ve JS yığını yazılır. Sayılar turdan tura büyümemeli (eskiden her geçişte büyüyordu).
// Kullanım: node araclar/bellek-dene.mjs [dist/index.html]   (önce: npx vite build)
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const req = createRequire(import.meta.url);
let pw; try { pw = req('playwright'); } catch { pw = req(execSync('npm root -g').toString().trim() + '/playwright'); }
const kok = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dosya = path.resolve(process.argv[2] || path.join(kok, 'dist/index.html'));
const browser = await pw.chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--enable-precise-memory-info'] });
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
const hatalar = [];
page.on('pageerror', (e) => hatalar.push(e.message));
await page.goto('file://' + dosya + '#harita=akOba,10,3&olcum');
await page.click('[data-dil="tr"]'); await page.click('#basla'); await page.waitForTimeout(2500);
const sonuc = [];
for (let tur = 1; tur <= 3; tur++) {
  const r = await page.evaluate(async () => {
    const T = window.__tamga, raf = () => new Promise((r) => requestAnimationFrame(r));
    const adlar = Object.keys(T.HARITA);
    for (const ad of adlar) {
      const h = T.HARITA[ad]; T.w.yukle(ad, Math.floor(h.karo[0].length / 2), Math.floor(h.karo.length / 2), 'asagi');
      await raf(); await raf();
    }
    T.w.yukle('akOba', 10, 3, 'asagi'); await raf(); await raf();
    const i = T.renderer.info;
    return { harita: adlar.length, geometri: i.memory.geometries, doku: i.memory.textures, program: i.programs.length, cizim: i.render.calls, yigin: Math.round((performance.memory?.usedJSHeapSize || 0) / 1e6) };
  });
  sonuc.push(r); console.log(`tur ${tur}:`, JSON.stringify(r));
}
console.log('sayfa hatası:', hatalar.length ? hatalar : 'yok');
await browser.close();
const b = sonuc[2].geometri - sonuc[0].geometri;
console.log(b > 20 ? `UYARI: geometri ${b} arttı` : `tamam: geometri ${sonuc[0].geometri} → ${sonuc[2].geometri}`);
