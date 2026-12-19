import { dilAl } from './dil.js';
// Küçük çip sesi: kare dalga efektleri ve döngülü ezgiler (dosya yok, hepsi kodla)
let ac = null, ana = null, muzikKazanc = null;
let acik = true;
try { acik = localStorage.getItem('tamga-ses') !== '0'; } catch (e) { /* */ }

// Kendi müziğinle oyna (G140): Spotify/YouTube çalıyorsa (ya da Ayarlar'da "Her zaman") ezgiler susar, efektler sürer
// Ayarlar › Müzik / Ses efektleri / Konuşmalar ayrı ayrı kapanır (ortak ses-ayar.js, G150)
const SA = () => (typeof window !== 'undefined' ? window.SesAyar : null);
const disMz = () => { try { return !!((window.SesKurtarici && SesKurtarici.disMuzik && SesKurtarici.disMuzik()) || (SA() && !SA().muzik())); } catch (e) { return false; } };
const efektKapali = () => !!(SA() && !SA().efekt());
export const muzikAcik = () => (SA() ? SA().muzik() : true);
export function muzikDegistir() { if (SA()) SA().ayarla('muzik', !SA().muzik()); return muzikAcik(); }
export const efektAcik = () => !efektKapali();
export function efektDegistir() { if (SA()) SA().ayarla('efekt', !SA().efekt()); return efektAcik(); }
function muzikSesi() { if (!ac || !muzikKazanc) return; const t = ac.currentTime; muzikKazanc.gain.cancelScheduledValues(t); muzikKazanc.gain.setTargetAtTime(disMz() ? 0 : 0.35, t, 0.25); }
if (typeof window !== 'undefined') window.addEventListener('mranduv-dismuzik', muzikSesi);
export const disMuzikAyar = (v) => (window.SesKurtarici && SesKurtarici.disMuzikAyar ? SesKurtarici.disMuzikAyar(v) : 'oto');

function hazir() {
  if (ac) return true;
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    ana = ac.createGain(); ana.gain.value = acik ? 0.5 : 0; ana.connect(ac.destination);
    muzikKazanc = ac.createGain(); muzikKazanc.gain.value = disMz() ? 0 : 0.35; muzikKazanc.connect(ana);
    return true;
  } catch (e) { return false; }
}

// iPhone sessiz anahtarı açıkken Web Audio susar: oturumu "playback" yap (iOS 17+). Kilit her dokunuşta/tuşta açılır,
// boş tampon çalınır; uygulamaya dönünce yeniden başlar (Çizim planı ses kuralı, Demir Kağnı v0.3.1 ensureAudio).
// ses-kurtarici.js v4 varsa oturum türünü o yönetir (dış müzik çalıyorsa 'ambient' — Spotify durmasın, G140)
try { if (navigator.audioSession && !(window.SesKurtarici && SesKurtarici.disMuzik)) navigator.audioSession.type = 'playback'; } catch (e) { /* */ }
let kilitAcik = false;
function kilidiAc() {
  if (!hazir()) return;
  if (ac.state !== 'running') ac.resume().catch(() => {});
  if (!kilitAcik) {
    try { const b = ac.createBuffer(1, 1, 22050), k = ac.createBufferSource(); k.buffer = b; k.connect(ac.destination); k.start(0); kilitAcik = true; } catch (e) { /* */ }
  }
}
if (typeof window !== 'undefined') {
  ['touchend', 'click', 'keydown', 'pointerdown'].forEach((o) => window.addEventListener(o, kilidiAc, { passive: true, capture: true }));
  document.addEventListener('visibilitychange', () => { if (!document.hidden && ac && ac.state !== 'running') ac.resume().catch(() => {}); });
}

function nota(frek, bas, sure, { tip = 'square', ses = 0.15, hedef = ana, kay = 0 } = {}) {
  if (!ac || !frek) return;
  if (hedef !== muzikKazanc && efektKapali()) return;
  const o = ac.createOscillator(), g = ac.createGain();
  o.type = tip; o.frequency.setValueAtTime(frek, bas);
  if (kay) o.frequency.exponentialRampToValueAtTime(Math.max(30, frek + kay), bas + sure);
  g.gain.setValueAtTime(ses, bas); g.gain.exponentialRampToValueAtTime(0.001, bas + sure);
  o.connect(g); g.connect(hedef); o.start(bas); o.stop(bas + sure + 0.02);
}
function gurultu(bas, sure, ses = 0.2) {
  if (!ac || efektKapali()) return;
  const n = ac.createBuffer(1, ac.sampleRate * sure, ac.sampleRate), d = n.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = n;
  g.gain.setValueAtTime(ses, bas); g.gain.exponentialRampToValueAtTime(0.001, bas + sure);
  s.connect(g); g.connect(ana); s.start(bas);
}
const F = (n) => 440 * Math.pow(2, (n - 69) / 12);
const NOT = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
// "A4 C5 E5 -" gibi dizileri frekansa çevirir (b: bemol, #: diyez, -: sus)
function coz(dizi) {
  return dizi.split(/\s+/).filter(Boolean).map((t) => {
    if (t === '-') return 0;
    const m = t.match(/^([A-G])([#b]?)(\d)$/); if (!m) return 0;
    return F(12 * (+m[3] + 1) + NOT[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0));
  });
}
function dizi(notalar, aralik, opt) { if (!hazir()) return; const t = ac.currentTime; coz(notalar).forEach((f, i) => nota(f, t + i * aralik, aralik * 0.95, opt)); }

// ---- Konuşmalar (G127): Dede Korkut'un kısa sözleri, geliştiricinin kendi ses klonuyla (ElevenLabs, TR + EN; araclar/replik/README.md).
// Dosyalar ilk kullanımda indirilir; iki söz arası ≥6 sn, aynı söz ≥90 sn arayla; çalarken ezgi kısılır. Dosya yoksa sessiz geçer.
const VOX_AD = ['basla', 'karsilasma', 'yoldas', 'seviye', 'zafer', 'tamga', 'yenik', 'esya'];
let voxAcik = true, voxSon = -99, voxDilYuklu = '';
const voxSonAd = {}, voxTampon = {};
try { voxAcik = localStorage.getItem('tamga-konusma') !== '0'; } catch (e) { /* varsayılan açık */ }
const voxDil = () => (dilAl() === 'en' ? 'en' : 'tr');
function voxYukle() {
  const d = voxDil(); if (!hazir() || voxDilYuklu === d) return; voxDilYuklu = d;
  for (const a of VOX_AD) {
    const k = d + '-' + a; if (voxTampon[k]) continue;
    voxTampon[k] = 'yukleniyor';
    fetch('sesler/vox-' + k + '.m4a').then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)))
      .then((b) => new Promise((ok, red) => ac.decodeAudioData(b, ok, red)))
      .then((t) => { voxTampon[k] = t; }).catch(() => { delete voxTampon[k]; });
  }
}
if (!voxAcik && SA()) { SA().ayarla('konusma', false); voxAcik = true; try { localStorage.removeItem('tamga-konusma'); } catch (e) { /* */ } }   // eski kayıt bir kez taşınır
export const konusmaAcik = () => (SA() ? SA().konusma() : voxAcik);
export function konusmaDegistir() { if (SA()) { SA().ayarla('konusma', !SA().konusma()); return SA().konusma(); } voxAcik = !voxAcik; try { localStorage.setItem('tamga-konusma', voxAcik ? '1' : '0'); } catch (e) { /* */ } return voxAcik; }
export function vox(ad) {
  if (!acik || !konusmaAcik() || !hazir()) return false;
  voxYukle();
  const tam = voxTampon[voxDil() + '-' + ad]; if (!tam || typeof tam === 'string' || ac.state !== 'running') return false;
  const t = ac.currentTime; if (t - voxSon < 6 || t - (voxSonAd[ad] ?? -999) < 90) return false;
  const k = ac.createBufferSource(), g = ac.createGain(); k.buffer = tam; g.gain.value = 1.6; k.connect(g); g.connect(ana); k.start(t + 0.05);
  voxSon = t; voxSonAd[ad] = t;
  const m = muzikKazanc.gain; m.cancelScheduledValues(t); m.setValueAtTime(m.value, t); m.linearRampToValueAtTime(0.1, t + 0.15);
  m.setValueAtTime(0.1, t + tam.duration); m.linearRampToValueAtTime(0.35, t + tam.duration + 0.6);
  return true;
}
if (typeof window !== 'undefined') window.addEventListener('pointerdown', () => voxYukle(), { passive: true, once: true });
window.__tamgaVox = { vox, voxTampon };

export const SES = {
  uyandir() { if (hazir() && ac.state === 'suspended') ac.resume(); },
  acikMi: () => acik,
  degistir() {
    acik = !acik; try { localStorage.setItem('tamga-ses', acik ? '1' : '0'); } catch (e) { /* */ }
    if (hazir()) ana.gain.value = acik ? 0.5 : 0; return acik;
  },
  tik() { if (hazir()) nota(1200, ac.currentTime, 0.04, { ses: 0.06 }); },
  carp(guclu) { if (!hazir()) return; const t = ac.currentTime; gurultu(t, guclu ? 0.25 : 0.12, guclu ? 0.35 : 0.2); nota(180, t, 0.15, { kay: -120, ses: 0.15 }); },
  carpisma() { if (hazir()) nota(90, ac.currentTime, 0.08, { ses: 0.1 }); },
  basamak() { if (hazir()) nota(300, ac.currentTime, 0.12, { kay: -200, ses: 0.08, tip: 'triangle' }); },
  kapi() { dizi('C5 G4', 0.06, { ses: 0.08 }); },
  karsilasma() { dizi('A5 G5 A5 G5 A5 G5 A5 G5 E6', 0.04, { ses: 0.08 }); },
  sallan() { if (hazir()) nota(220, ac.currentTime, 0.1, { kay: 120, ses: 0.1, tip: 'triangle' }); },
  firlat() { if (hazir()) nota(400, ac.currentTime, 0.3, { kay: 600, ses: 0.08 }); },
  yakalandi() { dizi('C5 E5 G5 C6 - G5 C6', 0.1, { ses: 0.1 }); },
  seviye() { setTimeout(() => vox('seviye'), 700); dizi('C5 E5 G5 E5 G5 C6', 0.08, { ses: 0.1 }); },
  sifa() { dizi('E5 G5 A5 - E5 G5 A5 C6 - A5 C6 E6', 0.1, { ses: 0.08, tip: 'triangle' }); },
  esya() { setTimeout(() => vox('esya'), 600); dizi('G5 C6 E6 G6', 0.07, { ses: 0.08 }); },
  bayildi() { dizi('E4 D4 C4 A3', 0.12, { ses: 0.1, tip: 'triangle' }); },
  unlem() { dizi('E6 B6', 0.05, { ses: 0.08 }); },
  turku() { dizi('A4 C5 D5 E5 D5 C5 D5 - E5 G5 E5 D5 C5 A4 - - A4 C5 D5 E5 G5 A5 G5 E5 D5 C5 B4 A4 - -', 0.17, { ses: 0.09, tip: 'triangle' }); },
  ney() { dizi('D5 E5 F5 E5 D5 - C5 D5 E5 - A4 - - D5 C5 A4', 0.24, { ses: 0.05, tip: 'sine' }); },
  anirma() { dizi('E5 C4 E5 C4', 0.14, { ses: 0.08, tip: 'sawtooth' }); },
};

// ---- EZGİLER ----
// [melodi, bas, aralık(sn)] — hepsi bu oyun için yazıldı
const EZGI = {
  baslik: ['A4 C5 D5 E5 - G5 E5 D5 C5 D5 E5 - - - A4 C5 D5 E5 - G5 A5 G5 E5 D5 C5 - - - - -', 'A2 - E3 - A2 - E3 - C3 - G3 - A2 - E3 - A2 - E3 - C3 - G3 - D3 - A2 - - -', 0.2],
  oba: ['E5 G5 A5 G5 E5 D5 E5 - G5 A5 C6 A5 G5 E5 D5 - E5 G5 A5 C6 D6 C6 A5 G5 E5 D5 C5 D5 E5 - - -', 'A2 - E3 - A2 - E3 - C3 - G3 - C3 - G3 - F2 - C3 - F2 - C3 - G2 - D3 - A2 - E3 -', 0.18],
  yol: ['A4 - C5 D5 E5 - E5 D5 C5 - A4 - G4 A4 C5 - D5 - E5 G5 A5 - G5 E5 D5 - C5 D5 E5 - - -', 'A2 A2 E3 A2 A2 A2 E3 A2 C3 C3 G3 C3 G2 G2 D3 G2 D3 D3 A3 D3 F2 F2 C3 F2 E2 E2 B2 E2 A2 A2 E3 A2', 0.15],
  savas: ['A4 A4 C5 A4 D5 A4 E5 D5 C5 C5 E5 C5 G5 E5 D5 C5 A4 A4 C5 A4 D5 A4 E5 G5 A5 G5 E5 D5 E5 D5 C5 B4', 'A2 A3 A2 A3 A2 A3 A2 A3 F2 F3 F2 F3 G2 G3 G2 G3 A2 A3 A2 A3 A2 A3 A2 A3 F2 F3 G2 G3 E2 E3 E2 E3', 0.11],
  tamga: ['E5 E5 G5 E5 A5 G5 E5 D5 C5 C5 D5 E5 G5 - E5 - E5 E5 G5 E5 A5 C6 D6 C6 A5 G5 E5 D5 E5 - - -', 'A2 E3 A2 E3 A2 E3 A2 E3 C3 G3 C3 G3 G2 D3 G2 D3 F2 C3 F2 C3 D3 A3 D3 A3 E2 B2 E2 B2 A2 E3 A2 E3', 0.11],
  ic: ['C5 E5 G5 E5 F5 A5 G5 - E5 G5 C6 G5 A5 F5 G5 - C5 E5 G5 E5 F5 A5 G5 E5 D5 E5 F5 D5 C5 - - -', 'C3 - G2 - F2 - C3 - C3 - G2 - F2 - G2 - C3 - G2 - F2 - C3 - G2 - G2 - C3 - - -', 0.2],
  magara: ['E4 - G4 - A4 - G4 E4 - D4 - E4 - - - B3 - D4 - E4 - G4 - A4 - B4 A4 G4 E4 - - - -', 'E2 - - - E2 - - - C2 - - - B1 - - - E2 - - - E2 - - - A1 - - - B1 - - -', 0.2],
  kurultay: ['D5 - A4 D5 F5 - E5 D5 C5 - A4 - D5 - - - F5 - E5 F5 G5 - A5 G5 F5 E5 D5 C5 D5 - - -', 'D2 - A2 - D2 - A2 - C2 - G2 - D2 - A2 - F2 - C3 - F2 - C3 - C2 - G2 - D2 - A2 -', 0.19],
  jenerik: ['A4 C5 E5 - D5 C5 A4 - G4 A4 C5 - D5 E5 - - E5 G5 A5 - G5 E5 D5 - C5 D5 E5 - A4 - - -', 'A2 - E3 - F2 - C3 - C2 - G2 - G2 - D3 - A2 - E3 - C2 - G2 - F2 - C3 - A2 - - -', 0.24],
  zafer: ['C5 E5 G5 C6 - G5 C6 - E5 G5 C6 E6 - C6 E6 - D6 C6 B5 G5 A5 B5 C6 - - - - -', 'C3 - G3 - C3 - G3 - C3 - G3 - C3 - G3 - G2 - D3 - G2 - C3 - - - - -', 0.13],
};
// Ezgiler tümüyle önceden dizilmez: yarım saniye ileriye bakan bir zamanlayıcı notaları azar azar dizer.
// Ezgi değişince eskisinin kendi ses düğümü hemen kısılır ve dizilmiş notaları durdurulur,
// böylece sahne geçişlerinde iki ezgi üst üste binmez.
let calan = null, parca = null, canli = 0;
export const muzikBilgi = () => ({ calan, canli });
function parcaDurdur(p) {
  if (!p) return;
  clearInterval(p.zaman);
  if (!ac) return;
  const t = ac.currentTime;
  p.kazanc.gain.cancelScheduledValues(t);
  p.kazanc.gain.setValueAtTime(p.kazanc.gain.value, t);
  p.kazanc.gain.linearRampToValueAtTime(0, t + 0.06);
  for (const o of p.osc) { try { o.stop(t + 0.07); } catch (e) { /* zaten durmuş */ } }
  setTimeout(() => { try { p.kazanc.disconnect(); } catch (e) { /* */ } }, 200);
}
export function muzik(ad) {
  if (calan === ad) return;
  calan = ad;
  parcaDurdur(parca); parca = null;
  if (!ad || !EZGI[ad]) return;
  const p = { ad, osc: [], zaman: null, i: 0, bas: null, kazanc: null };
  parca = p;
  const kur = () => {
    if (parca !== p) return;
    if (!hazir()) { setTimeout(kur, 400); return; }
    p.kazanc = ac.createGain(); p.kazanc.gain.value = 1; p.kazanc.connect(muzikKazanc);
    const [m, b, a] = EZGI[ad];
    const mm = coz(m), bb = coz(b), n = mm.length, tek = ad === 'zafer';
    p.bas = ac.currentTime + 0.08;
    const diz = () => {
      if (parca !== p) return;
      const ufuk = ac.currentTime + 0.5;
      while (p.bas + p.i * a < ufuk) {
        if (tek && p.i >= n) { clearInterval(p.zaman); return; }
        const t = p.bas + p.i * a, k = p.i % n;
        const ekle = (f, o) => {
          if (!f) return;
          const osc = ac.createOscillator(), g = ac.createGain();
          osc.type = o.tip; osc.frequency.setValueAtTime(f, t);
          g.gain.setValueAtTime(o.ses, t); g.gain.exponentialRampToValueAtTime(0.001, t + o.sure);
          osc.connect(g); g.connect(p.kazanc); osc.start(t); osc.stop(t + o.sure + 0.02);
          canli++; p.osc.push(osc); osc.onended = () => { canli--; const j = p.osc.indexOf(osc); if (j >= 0) p.osc.splice(j, 1); };
        };
        ekle(mm[k], { tip: 'square', ses: 0.07, sure: a * 0.9 });
        ekle(bb[k], { tip: 'triangle', ses: 0.09, sure: a * 0.95 });
        p.i++;
      }
    };
    diz();
    p.zaman = setInterval(diz, 120);
  };
  kur();
}
