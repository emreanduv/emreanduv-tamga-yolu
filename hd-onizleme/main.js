// Tamga Yolu · HD önizleme (three.js). Bir Mr. Anduv! yapımıdır.
// Giriş noktası: modülleri bağlar, döngüyü ve açılış ekranını kurar. Oyun akışı klasik oyunun kendisi (src/akis.js).
import * as THREE from 'three';
import { renderer, scene, camera, zaman, obaBirak, telefon, cozunurlukIndir } from './src/sahne.js';
import { T, dilAyarla } from './src/dil.js';
import { oyun, $ } from './src/durum.js';
import { aBasinca, bBasinca, startBasinca } from './src/giris.js';
import { menuAcik, menuA, menuB, menuGuncelle, menuAc } from './src/menu.js';
import { vrde, vrCubuk, vrGuncelle, vr } from './src/xr.js';
import './src/vrpanel.js';
import { vrRahat, vrRahatDurum } from './src/vrrahat.js';
import { ilerle, diyalogAcik } from './src/diyalog.js';
import { temur, yuru, yoldas } from './src/oyuncu.js';
import { savasAnim, savasA, savasAc } from './src/savas.js';
import { kamera } from './src/kamera.js';
import { gunKare } from './src/gun.js';
import { bitigAcik, bitigKapat, bitigKaydir, bitigGuncelle, bitigKisayol } from './src/bitig.js';
import { HARITA, aktifHarita } from './src/harita3d.js';
import { w, heybeEylemi, akisGuncelle, akisA, serbest, yeniOyunBaslat, devamEt, kayitVar, denemeHazirla } from './src/akis.js';
import { G, klasikA, klasikTick } from './src/kopru/motor.js';
import { startMenu } from './src/kopru/menuler.js';
import { yeniOyun, D, yeniOyunIzni } from '../src/durum.js';
import { yeniYoldas, HAMLE, YARATIK } from '../src/veri.js';
import { t as klasikT } from '../src/dil.js';
import { GW, GH } from '../src/grafik.js';
import { SES } from '../src/ses.js';

window.__tamga = { renderer, vrde, vr, vrRahatDurum, w, D, aktifHarita, G, HARITA, heybeEylemi, temur, serbest, oyun, menuAcik, diyalogAcik, yoldasEkle: (id, sv) => { D().takim.unshift(yeniYoldas(id, sv)); D().bitig.yakalanan[id] = D().bitig.gorulen[id] = true; },
  iyilestir: () => { for (const m of D().takim) { m.can = m.maxCan; m.durum = null; for (const h of m.hamle) h.pp = HAMLE[h.id].pp; } }, // dövüş arası heybeden ot/kımız yerine
  egit: (n) => { const d = D(); d.takim = d.takim.map((m) => yeniYoldas(m.id, m.lv + n)); }, // yolda geçen eğitimin yerine
  // deneme oyuncusu en güçlü hamlesini seçer gibi: güçlü (aynı tipse ×1,5) hamle başa
  hamleSirala: () => { for (const m of D().takim) m.hamle.sort((a, b) => { const g = (h) => HAMLE[h.id].guc * (YARATIK[m.id].t.includes(HAMLE[h.id].tip) ? 1.5 : 1) * (h.pp > 0 ? 1 : 0); return g(b) - g(a); }); } }; // + yürüyerek deneme (araclar/dilim-dene.mjs) // denemeler için (Playwright)
// Klasik ses motoru (../src/ses.js): tarayıcı sesi ancak bir dokunuş/tuşla açar; her ilk dokunuşta uyandır (iOS, Quest dahil).
for (const ev of ['pointerdown', 'touchend', 'keydown']) addEventListener(ev, () => SES.uyandir(), { capture: true, passive: true });
obaBirak(); // ilk önizlemenin obası: klasik haritalar geldi, GPU'dan bırakılır

aBasinca(() => {
  if (bitigAcik()) { bitigKaydir(1); return; }
  if (menuAcik()) { menuA(); return; }
  if (savasA()) return;
  if (diyalogAcik()) { ilerle(); return; }
  if (klasikA()) return;
  if (aktifHarita()) akisA();
});
// Başlat menüsü (klasik START): dünyada serbestken B / Esc / P, oyun kolunda Start, ekranda MENÜ
function baslatMenusu() { if (oyun.durum === 'dunya' && serbest() && !bitigAcik() && !oyun.savas) w.kilitli(async () => { await startMenu(); await heybeEylemi(); }); }
bBasinca(() => { if (bitigAcik()) { bitigKapat(); return; } if (menuAcik()) { menuB(); return; } baslatMenusu(); });
startBasinca(baslatMenusu);
$('menuDug').addEventListener('click', (e) => { e.stopPropagation(); baslatMenusu(); });

// klasik tam ekran sahneler (bölüm sonu gibi): klasik piksel çizimiyle üst tuvale
const klasikCiz = (s, ctx) => { ctx.clearRect(0, 0, GW, GH); s.ciz(ctx); };

const saat = new THREE.Clock();
renderer.setAnimationLoop(() => {
  const ham = saat.getDelta(), dt = Math.min(ham, 0.05), t = saat.elapsedTime;
  kareOlc(ham);
  zaman.value = t;
  if (vrde()) vrGuncelle(oyun.durum === 'dunya' && serbest() && !oyun.savas && !menuAcik() && !diyalogAcik());
  const vc = vrCubuk();
  menuGuncelle(dt, vc.x, vc.z);
  klasikTick(dt, klasikCiz);
  yuru(dt, () => {}, serbest()); akisGuncelle(dt, t); yoldas(dt, t); savasAnim(dt, t); kamera(dt); vrRahat(dt, !!oyun.savas); gunKare(dt);
  aktifHarita()?.guncelle(t);
  bitigGuncelle(dt, t);
  { const g = oyun.durum === 'dunya' && serbest() ? 'block' : 'none'; const md = $('menuDug'); if (md.style.display !== g) md.style.display = g; }
  yuruIpucu();
  temur.userData.anim?.(t); // nefes, göz kırpma, diz/dirsek
  renderer.render(scene, camera);
});

// Kare ölçümü (PLAN 7b): telefonda iki saniyelik ortalama 40 karenin altına düşerse çözünürlük bir basamak iner
// (1,5 → 1,25 → 1). #olcum ile ekranın köşesinde kare hızı, çizim sayısı ve GPU belleği görünür (denemek için).
const olcum = location.hash.includes('olcum') ? Object.assign(document.body.appendChild(document.createElement('div')), { id: 'olcum' }) : null;
if (olcum) olcum.style.cssText = 'position:fixed;left:6px;top:calc(env(safe-area-inset-top) + 6px);z-index:99;font:11px/1.35 monospace;color:#fff;background:#0009;padding:4px 6px;border-radius:6px;pointer-events:none;white-space:pre';
let kSure = 0, kSay = 0, kBekle = 4;
function kareOlc(ham) {
  if (renderer.xr.isPresenting || document.hidden || ham > 0.5) return; // VR'da tarayıcı kendi hızını tutar; arka plandan dönüş sayılmaz
  kSure += ham; kSay++;
  if (kSure < 2) return;
  const fps = kSay / kSure; kSure = 0; kSay = 0;
  if (kBekle > 0) kBekle--; // açılışın ilk saniyeleri (yükleme, derleme) sayılmaz
  else if (telefon && fps < 40 && oyun.durum === 'dunya' && cozunurlukIndir()) kBekle = 1;
  if (olcum) {
    const i = renderer.info;
    olcum.textContent = `${fps.toFixed(0)} kare/sn · ${renderer.getPixelRatio()}x${telefon ? ' (telefon)' : ''}\nçizim ${i.render.calls} · üçgen ${(i.render.triangles / 1000).toFixed(0)}k\ngeometri ${i.memory.geometries} · doku ${i.memory.textures} · gölgelendirici ${i.programs.length}`;
  }
}

// İlk "nasıl oynanır" ipucu (rehber standardı): oyuncu gerçekten yürüyene dek dünyada kalır; konuşma/menü/dövüşte gizli.
let yurudu = false, ipX = null, ipZ = 0;
try { yurudu = localStorage.getItem('tamga.hd.ipucu.yuru') === '1'; } catch (e) { /* */ }
function yuruIpucu() {
  const ip = $('ipucu'), dunyada = oyun.durum === 'dunya' && serbest() && !oyun.savas;
  if (dunyada && !yurudu) {
    if (ipX == null) { ipX = temur.position.x; ipZ = temur.position.z; }
    else if (Math.hypot(temur.position.x - ipX, temur.position.z - ipZ) > 3) { yurudu = true; try { localStorage.setItem('tamga.hd.ipucu.yuru', '1'); } catch (e) { /* */ } }
  }
  if (oyun.durum !== 'dunya') ipX = null; // haritaya girişte yeniden ölç
  const g = (dunyada && !yurudu) || oyun.durum === 'baslik' ? 'block' : 'none';
  if (ip.style.display !== g) ip.style.display = g;
}

// ---------- açılış: dil → başlık → (DEVAM / YENİ OYUN, klasik başlıktaki gibi) ----------
function baslikGoster() {
  $('dilSec').style.display = 'none'; $('baslik').style.display = 'block';
  $('altYazi').textContent = T().alt; $('basla').textContent = T().basla; $('ipucu').textContent = T().ipucu;
}
document.querySelectorAll('[data-dil]').forEach((b) => b.addEventListener('click', () => { dilAyarla(b.dataset.dil); baslikGoster(); }));

async function denemeKisayolu() {
  // #harita=akOba ya da #harita=kayinYolu,10,20: klasik haritaya doğrudan (yoldaşlı yeni kayıt)
  // #eylem: İtil Limanı'nda fidanın önü; heybede BİNEK AT, ESKİ OLTA, KARTAL TÜYÜ, KES ve YÜZ bilgisi (klasik eylemlerin 3D'si)
  const ey = location.hash.startsWith('#eylem');
  const hm = location.hash.startsWith('#bitig') ? [0, 'akOba', '10', '8'] : ey ? [0, 'itilLimani', '15', '6'] : location.hash.match(/^#harita=(\w+)(?:,(\d+),(\d+))?/);
  // #savas ya da #savas=tur: Bozkır Yolu'nun uzun otunda doğrudan dövüş
  // #donusum: Bozbörü (Sv 14, dört hamle dolu) bir dövüşte iki seviye atlar: klasik hamle unutturma + Gökbörü'ye dönüşüm
  const dn = location.hash.startsWith('#donusum');
  const sv = dn ? [0, 'kazcik'] : location.hash.match(/^#savas(?:=(\w+))?/);
  if (!hm && !sv) return false;
  yeniOyun(); denemeHazirla(yeniYoldas);
  if (ey) { const d = D(); for (const e of ['binek', 'olta', 'tuy', 'kes', 'yuz']) d.heybe[e] = 1; d.tamgalar[2] = d.tamgalar[4] = true; d.bayrak.ugr_akOba = d.bayrak.ugr_kayinYolu = true; }
  if (dn) { const m = yeniYoldas('bozboru', 14); m.xp = 16 * 16 * 16 - 1; D().takim[0] = m; }
  if (hm && HARITA[hm[1]]) {
    const h = HARITA[hm[1]];
    w.yukle(hm[1], hm[2] != null ? +hm[2] : Math.floor(h.karo[0].length / 2), hm[3] != null ? +hm[3] : Math.floor(h.karo.length / 2), 'asagi');
  } else {
    const k = HARITA.kayinYolu.karo, y = k.findIndex((r) => r.includes('"')), x = k[y].indexOf('"');
    w.yukle('kayinYolu', x, y, 'asagi');
  }
  oyun.durum = 'dunya'; G.karanlik = 0;
  if (sv) {
    const L = HARITA.kayinYolu.yabani, id = sv[1] && sv[1] in (await import('../src/veri.js')).YARATIK ? sv[1] : L[0][0];
    setTimeout(() => w.kilitli(async () => { await w.savasSonu(await savasAc({ yabani: { id, lv: dn ? 2 : 3 } })); }), 400);
  }
  return true;
}

$('basla').addEventListener('click', async () => {
  $('perde').style.display = 'none';
  bitigKisayol();
  if (await denemeKisayolu()) return;
  G.karanlik = 1;
  let yeni = true;
  if (kayitVar()) {
    const i = await menuAc(null, [{ html: klasikT('DEVAM') }, { html: klasikT('YENİ OYUN') }], { sutun: 1 });
    if (i === 0) yeni = false;
    else if (!(await yeniOyunIzni(G))) yeni = false;
  } else if (!(await yeniOyunIzni(G))) { location.reload(); return; }   // daha yeni sürümün kaydı: üstüne yazılmaz
  if (yeni) yeniOyunBaslat(); else devamEt();
  await G.ac(0.06);
});
addEventListener('resize', () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });
