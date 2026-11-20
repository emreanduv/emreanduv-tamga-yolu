// VR yürüyüşünü dene (PLAN 6): IWER (Meta'nın WebXR öykünücüsü, Quest 3) ile başsız tarayıcıda oturum açılır;
// sol çubukla yürüme, sağ çubukla 30° dönüş, B ile başlat menüsü, ışınla düğme seçme ve tetik denenir.
// Kullanım: IWER=<iwer.min.js yolu> node araclar/vr-dene.mjs [çıktı klasörü]   (önce: npx vite build; npm i iwer ayrı bir klasöre)
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
const req = createRequire(import.meta.url);
let pw; try { pw = req('playwright'); } catch { pw = req(execSync('npm root -g').toString().trim() + '/playwright'); }
const kok = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const cikti = process.argv[2] || path.join(kok, 'vr-cikti'); fs.mkdirSync(cikti, { recursive: true });
const hatalar = [], bekle = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await pw.chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 844, height: 480 } });
page.on('pageerror', (e) => hatalar.push('pageerror: ' + e.message));
page.on('console', (m) => { if (m.type() === 'error') hatalar.push('console: ' + m.text()); });
await page.addInitScript({ path: process.env.IWER });
await page.addInitScript(() => { const d = new IWER.XRDevice(IWER.metaQuest3); d.installRuntime({ forceInstall: true }); d.stereoEnabled = false; window.__xr = d; });
const savasta = process.argv[3] === 'savas'; // ikinci kip: dövüşte VR (alanın yanından seyir, levhada can ve hamleler)
await page.goto('file://' + path.join(kok, 'dist/index.html') + (savasta ? '#savas=kazcik' : '#harita=akOba,10,8'));
await page.click('[data-dil="tr"]'); await page.click('#basla'); await bekle(2500);
await page.click('#VRButton'); await bekle(1500);
const T = (f, a) => page.evaluate(f, a);
const durum = () => T(() => ({ vr: window.__tamga.vrde(), x: +window.__tamga.temur.position.x.toFixed(2), z: +window.__tamga.temur.position.z.toFixed(2), donus: +window.__tamga.vr.donus.toFixed(3), menu: window.__tamga.menuAcik() }));
const bas = async (el, id) => { await T(([e, i]) => window.__xr.controllers[e].updateButtonValue(i, 1), [el, id]); await bekle(250); await T(([e, i]) => window.__xr.controllers[e].updateButtonValue(i, 0), [el, id]); await bekle(400); };
const sonuc = {}; sonuc.giris = await durum();
if (savasta) {
  for (let i = 0; i < 12 && !(await T(() => window.__tamga.menuAcik())); i++) { await bas('right', 'trigger'); await bekle(700); }
  sonuc.savas = await durum(); await page.screenshot({ path: path.join(cikti, '5-vr-savas.png') });
  console.log(JSON.stringify(sonuc, null, 1)); console.log(hatalar.length ? 'HATALAR:\n' + hatalar.join('\n') : 'Sayfa hatası yok.');
  await browser.close(); process.exit(0);
}
await page.screenshot({ path: path.join(cikti, '1-vr-dunya.png') });
// sol çubuk ileri (bakış -z yönünde)
await T(() => window.__xr.controllers.left.updateAxes('thumbstick', 0, -1)); await bekle(1200);
sonuc.yururkenRahat = await T(() => window.__tamga.vrRahatDurum()); // kenar gölgesi > 0 olmalı
await page.screenshot({ path: path.join(cikti, '1b-vr-yuruyus-golge.png') });
await T(() => window.__xr.controllers.left.updateAxes('thumbstick', 0, 0)); await bekle(200);
sonuc.yuru = await durum();
// sağ çubuk: bir kez sağa it, tut (tek adım olmalı), bırak, yeniden it
sonuc.durunca = await T(() => window.__tamga.vrRahatDurum());
const it = async () => { await T(() => window.__xr.controllers.right.updateAxes('thumbstick', 1, 0)); await bekle(30); sonuc.donerken = await T(() => window.__tamga.vrRahatDurum()); await bekle(470); await T(() => window.__xr.controllers.right.updateAxes('thumbstick', 0, 0)); await bekle(200); };
await it(); sonuc.donus1 = { ...(await durum()), rahat: await T(() => window.__tamga.vrRahatDurum()) }; await it(); sonuc.donus2 = await durum();
await page.screenshot({ path: path.join(cikti, '2-vr-donus.png') });
// B (b-button) → başlat menüsü
await bas('right', 'b-button'); await bekle(600);
sonuc.menu = await durum();
// sağ kumandayı levhaya doğrult: levhanın dünya konumu, kumanda yeri ve yönü öykünücüde ayarlanır
// oturum alanında levha başın önünde, ~1,1 m ileride, 0,3 m aşağıda: kumandayı oraya bakacak şekilde biraz aşağı eğ
await T(() => { const c = window.__xr.controllers.right; c.quaternion.set(-0.12, -0.05, 0, 0.99); }); await bekle(600);
sonuc.isin = await T(() => document.querySelector('#menu .secili')?.innerText);
// ışını gezdir: başka düğmelerin de işaretlendiğini gör (ışınla seçme), sonunda AYARLAR'da dur
const gorulen = new Set();
for (const [qx, qy] of [[-0.12, -0.05], [-0.12, -0.12], [-0.16, -0.05], [-0.16, -0.12], [-0.2, -0.05], [-0.2, -0.12], [-0.16, -0.12]]) {
  await T(([a, b]) => { const c = window.__xr.controllers.right; c.quaternion.set(a, b, 0, Math.sqrt(1 - a * a - b * b)); }, [qx, qy]); await bekle(450);
  gorulen.add(await T(() => document.querySelector('#menu .secili')?.innerText));
}
sonuc.isinGezdi = [...gorulen]; sonuc.isinSon = await T(() => document.querySelector('#menu .secili')?.innerText);
await page.screenshot({ path: path.join(cikti, '3-vr-menu-isin.png') });
await bas('right', 'trigger'); await bekle(800);
sonuc.tetikSonra = { ...(await durum()), baslik: await T(() => document.querySelector('#menu .mbaslik')?.innerText || document.querySelector('#diyalog')?.innerText || '') };
await page.screenshot({ path: path.join(cikti, '4-vr-tetik.png') });
console.log(JSON.stringify(sonuc, null, 1));
console.log(hatalar.length ? 'HATALAR:\n' + hatalar.join('\n') : 'Sayfa hatası yok.');
await browser.close();
