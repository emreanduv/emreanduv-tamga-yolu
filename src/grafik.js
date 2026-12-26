import { t } from './dil.js';
// Çizim yardımcıları: piksel kalıplar, karolar, binalar, yazı ve kutular
import * as C from './cizimler.js';
import * as C2 from './cizimler2.js';
import { YARATIK } from './veri.js';
import { hdAs } from './netlik.js';

export const GW = 240, KARO = 16;
// Onaylı klasik kumanda ölçüsü (Kurt Yolu 1.3.5): telefonda dik tutulunca ekran, kumandanın üstünde kalan kutuyu boşluksuz
// doldursun diye görüş yüksekliği 224'ten uzar (dünya haritası daha fazla satır gösterir). Savaş ve menü ekranları
// 224'e göre dizili: motor.js onları alta hizalı çizer, o sırada GH geçici olarak 224 olur.
export const GH0 = 224;
export let GH = GH0;          // ekranların gördüğü yükseklik (dünya çizilirken GHR, diğer her yerde 224)
export let GHR = GH0;         // tuvalin gerçek yüksekliği
export function ghAyarla(v) { GH = v; }
export function ekranAyarla(v) { GHR = Math.max(GH0, Math.round(v)); }
export const FONT = '"Press Start 2P", monospace';

const onbellek = new Map();
function tuval(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }

// Harf ızgarasından tuval (1 hücre = 1 piksel)
export function kalip(anahtar, harita, renk = null, ayna = false) {
  const k = anahtar + (ayna ? '_ayna' : '');
  if (onbellek.has(k)) return onbellek.get(k);
  const h = harita.length, w = Math.max(...harita.map((r) => r.length));
  const c = tuval(w, h), x = c.getContext('2d');
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const ch = harita[j][i];
    if (!ch || ch === '.') continue;
    const r = (renk && renk[ch]) || C.P[ch];
    if (!r) continue;
    x.fillStyle = r; x.fillRect(ayna ? w - 1 - i : i, j, 1, 1);
  }
  hdAs(c, anahtar, ayna);   // kayıtlı vektör çizimi varsa kalıba asılır (ölçü ve anahtar aynı)
  onbellek.set(k, c);
  return c;
}

// ---- KİŞİLER (4 yön + yürüme) ----
const sat = (g, i, s) => { const n = g.slice(); n[i] = s; return n; };
function yonler(taban) {
  const asagi = taban;
  let yukari = sat(taban, 3, '...khhhhk...'); yukari = sat(yukari, 4, '...khhhhk...'); yukari = sat(yukari, 5, '....khhk....');
  let yan = sat(taban, 4, '...ksssek...'); yan = sat(yan, 5, '....kssk....');
  const adim = (g, sol) => {
    let n = sat(g, 13, sol ? '...kc..bk...' : '...kb..ck...');
    n = sat(n, 14, sol ? '...k...cck..' : '..kcc...k...');
    return n;
  };
  return { asagi, yukari, yan, asagi1: adim(asagi, true), asagi2: adim(asagi, false), yukari1: adim(yukari, true), yukari2: adim(yukari, false), yan1: adim(yan, true), yan2: adim(yan, false) };
}
export const KISI_RENK = {
  temur:  null,
  aybike: { r: '#2f6f6a', R: '#3f8f88', h: '#2a1a12', H: '#4a2e1c', y: '#e0a83a' },
  tarhan: { r: '#5a3a80', R: '#7a5a98', h: '#c9a24a', H: '#e0c070' },
  ana:    { r: '#8a2a4a', R: '#b84a6a', h: '#e9e6dc', H: '#ffffff' },
  basat:  { r: '#3f6b2a', R: '#5a8f3a', h: '#c9a24a', H: '#e0c070' },
  avci:   { r: '#6b4423', R: '#8a5a2e', h: '#3a2a1c', H: '#5a4030' },
  kiz:    { r: '#b8892e', R: '#e0a83a', h: '#2a1a12', H: '#3a2a1c', y: '#a8322a' },
  yasli:  { r: '#5a5f66', R: '#8a909a', h: '#dfe6ef', H: '#ffffff' },
  satici: { r: '#2f5f8f', R: '#3f7fb5', h: '#1a120a', H: '#3a2a1c' },
  sifaci: { r: '#e9e6dc', R: '#ffffff', h: '#3f7fb5', H: '#7fb8e0', y: '#3f7fb5' },
  cocuk:  { r: '#c94a35', R: '#e0602a', h: '#6b4423', H: '#8a5a2e' },
  er:     { r: '#2b2b33', R: '#a8322a', h: '#1a120a', H: '#3a2a1c', y: '#8d8d86' },
  hoca:   { r: '#3f6b2a', R: '#5a8f3a', h: '#e9e6dc', H: '#ffffff', y: '#e0a83a' },
  dervis: { r: '#e9e6dc', R: '#ffffff', h: '#8a5a2e', H: '#a0703a', y: '#8a5a2e' },
  asik:   { r: '#2f5f8f', R: '#3f7fb5', h: '#1a120a', H: '#3a2a1c', y: '#c9a24a' },
  nine:   { r: '#5a3a80', R: '#7a5a98', h: '#a8322a', H: '#c94a35', y: '#e0a83a' },
  ahi:    { r: '#6b4423', R: '#a0703a', h: '#5a5f66', H: '#8a909a', y: '#e9e6dc' },
  arici:  { r: '#e0a83a', R: '#f6d37a', h: '#1a120a', H: '#3a2a1c', y: '#1a120a' },
  aysu:   { r: '#2f5f8f', R: '#7fb8e0', h: '#1a120a', H: '#3a2a1c', y: '#dfe9f2' },
  kayikci: { r: '#5a3a1c', R: '#7a5230', h: '#e9e6dc', H: '#c8c8d0', y: '#3f7fb5' },
  denizci: { r: '#e9e6dc', R: '#3f7fb5', h: '#2f5f8f', H: '#3f7fb5', y: '#e9e6dc' },
  kaptan: { r: '#1a2a4a', R: '#2f3f6a', h: '#e9e6dc', H: '#ffffff', y: '#e0a83a' },
  kam:    { r: '#3a2f52', R: '#6a4a9a', h: '#1a120a', H: '#5a3a1c', y: '#e0a83a' },
  keloglan: { r: '#a0703a', R: '#c94a35', h: '#e8b98a', H: '#f6d0a8', y: '#4e7d3a' },
  hacivat: { r: '#3f6b2a', R: '#5a8f3a', h: '#1a120a', H: '#2a1a12', y: '#e0a83a' },
  karagoz: { r: '#a8322a', R: '#c94a35', h: '#1a120a', H: '#2a1a12', y: '#e0a83a' },
  koroglu: { r: '#2b2b33', R: '#a8322a', h: '#1a120a', H: '#3a2a1c', y: '#c9a24a' },
  kervanci: { r: '#b8893e', R: '#d9b36a', h: '#3f7fb5', H: '#7fb8e0', y: '#a8322a' },
};
const TEMUR_Y = yonler(C.TEMUR);
const ONCU_Y = yonler(C.ONCU);
const HOCA_Y = yonler(C2.HOCA), DERVIS_Y = yonler(C2.DERVIS), SAKALLI_Y = yonler(C.SAKALLI);
const TABAN = { oncu: ONCU_Y, hoca: HOCA_Y, dervis: DERVIS_Y, kam: DERVIS_Y, ahi: SAKALLI_Y, hacivat: SAKALLI_Y };
export function kisiKalip(tur, yon, kare) {
  if (tur === 'korkut') return kalip('korkut', C.KORKUT, null, yon === 'sol');
  if (tur === 'karacor') return kalip('karacor', C.KARACOR, null, yon === 'sol');
  // "y:esek" gibi: kişi yerine bir yaratık (ör. Hoca'nın eşeği)
  if (tur.startsWith('y:')) { const id = tur.slice(2); return kalip('y_' + id, YARATIK[id].c, YARATIK[id].r, yon === 'sol'); }
  const y = TABAN[tur] || TEMUR_Y;
  const ana = yon === 'sol' || yon === 'sag' ? 'yan' : yon;
  const ad = ana + (kare ? kare : '');
  return kalip('k_' + tur + '_' + ad, y[ad], tur === 'oncu' ? null : KISI_RENK[tur], yon === 'sol');
}

// ---- KAROLAR ----
const R = {
  cim: '#88c070', cimK: '#6aa850', cimA: '#a8d888',
  ot: '#4e9a3a', otK: '#2f6b24', otA: '#7cc05a',
  yol: '#e0c890', yolK: '#c8a870',
  su: '#4a90d0', suA: '#90c8f0', suK: '#3070b0',
  agac: '#2f7a3a', agacA: '#4fa050', agacK: '#1d4f26', govde: '#6b4423',
  cit: '#a0703a', citK: '#6b4423',
  kaya: '#8a8a80', kayaA: '#b0b0a8', kayaK: '#5a5a54',
  ucurum: '#b07848', ucurumK: '#7a5030', ucurumA: '#d0a070',
  zemin: '#c8a070', zeminK: '#a88050', duvar: '#e8d8b0', duvarK: '#b89868',
  kilim: '#a8322a', kilimA: '#e0a83a', kilimK: '#6b1a14',
  kk: '#1a120a',
};
let karoAd = '';
function karo(ciz) { const c = tuval(16, 16); ciz(c.getContext('2d')); hdAs(c, 'karo:' + karoAd); c.__tasma = true; return c; }
const px = (x, r, x0, y0, w = 1, h = 1) => { x.fillStyle = r; x.fillRect(x0, y0, w, h); };
function cimTaban(x) { px(x, R.cim, 0, 0, 16, 16); for (const [a, b] of [[2, 3], [10, 1], [6, 9], [13, 12], [3, 13]]) { px(x, R.cimK, a, b, 1, 2); px(x, R.cimK, a + 1, b + 1); } }

export const KAROLAR = {};
function karolariUret() {
  KAROLAR['.'] = (karoAd = '.', karo)(cimTaban);
  KAROLAR[','] = (karoAd = ',', karo)((x) => { cimTaban(x); for (const [a, b, r] of [[3, 3, '#f0f0f0'], [11, 4, '#e04a3a'], [6, 11, '#f6d37a'], [12, 12, '#f0f0f0']]) { px(x, r, a - 1, b, 3, 1); px(x, r, a, b - 1, 1, 3); px(x, '#e0a83a', a, b); } });
  for (const f of [0, 1]) KAROLAR['"' + f] = (karoAd = '"' + f, karo)((x) => {
    px(x, R.ot, 0, 0, 16, 16);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) {
      const bx = i * 4 + (j ? 2 : 0) + (f && j ? 1 : 0), by = j * 8;
      px(x, R.otK, bx, by + 5, 1, 3); px(x, R.otA, bx + 1, by + 1, 1, 6); px(x, R.otK, bx + 2, by + 3, 1, 5); px(x, R.otA, bx + 2, by + 2);
    }
  });
  KAROLAR[':'] = (karoAd = ':', karo)((x) => { px(x, R.yol, 0, 0, 16, 16); for (const [a, b] of [[3, 4], [11, 2], [7, 10], [13, 13], [2, 12]]) px(x, R.yolK, a, b, 2, 1); });
  KAROLAR['#'] = (karoAd = '#', karo)((x) => {
    cimTaban(x);
    px(x, R.govde, 6, 11, 4, 5); px(x, R.kk, 6, 15, 4, 1);
    x.fillStyle = R.agacK; x.beginPath(); x.arc(8, 7, 7.5, 0, 7); x.fill();
    x.fillStyle = R.agac; x.beginPath(); x.arc(8, 6.5, 6.5, 0, 7); x.fill();
    x.fillStyle = R.agacA; x.beginPath(); x.arc(6, 4.5, 3, 0, 7); x.fill();
    px(x, R.agacK, 9, 8, 2, 1); px(x, R.agacK, 4, 9, 2, 1);
  });
  for (const f of [0, 1]) KAROLAR['~' + f] = (karoAd = '~' + f, karo)((x) => {
    px(x, R.su, 0, 0, 16, 16);
    for (const [a, b] of [[2, 3], [9, 7], [4, 12], [12, 13]]) { px(x, R.suA, (a + f * 2) % 16, b, 4, 1); px(x, R.suK, (a + f * 2 + 1) % 16, b + 1, 3, 1); }
  });
  KAROLAR['='] = (karoAd = '=', karo)((x) => { cimTaban(x); px(x, R.citK, 0, 5, 16, 1); px(x, R.cit, 0, 4, 16, 1); px(x, R.citK, 0, 10, 16, 1); px(x, R.cit, 0, 9, 16, 1); for (const a of [1, 9]) { px(x, R.citK, a, 2, 4, 12); px(x, R.cit, a + 1, 2, 2, 11); } });
  KAROLAR['r'] = (karoAd = 'r', karo)((x) => { cimTaban(x); x.fillStyle = R.kayaK; x.beginPath(); x.ellipse(8, 9, 7.5, 6, 0, 0, 7); x.fill(); x.fillStyle = R.kaya; x.beginPath(); x.ellipse(8, 8.5, 6.5, 5, 0, 0, 7); x.fill(); px(x, R.kayaA, 4, 5, 4, 2); });
  KAROLAR['v'] = (karoAd = 'v', karo)((x) => { cimTaban(x); px(x, R.ucurumK, 0, 11, 16, 3); px(x, R.ucurum, 0, 10, 16, 2); px(x, R.ucurumA, 0, 10, 16, 1); px(x, R.cimK, 0, 14, 16, 2); });
  KAROLAR['^'] = (karoAd = '^', karo)((x) => { px(x, R.ucurum, 0, 0, 16, 16); px(x, R.ucurumK, 0, 12, 16, 4); px(x, R.ucurumA, 2, 2, 5, 2); px(x, R.ucurumA, 9, 6, 4, 2); px(x, R.ucurumK, 6, 7, 3, 2); px(x, R.ucurumK, 11, 1, 2, 2); });
  KAROLAR['b'] = (karoAd = 'b', karo)((x) => { px(x, '#8a5a2e', 0, 0, 16, 16); for (let i = 0; i < 16; i += 4) { px(x, '#b07a40', 0, i, 16, 3); px(x, '#5a3a1c', 0, i + 3, 16, 1); } px(x, R.citK, 0, 0, 1, 16); px(x, R.citK, 15, 0, 1, 16); });
  KAROLAR['T'] = (karoAd = 'T', karo)((x) => { cimTaban(x); px(x, R.citK, 7, 9, 2, 6); px(x, R.kk, 1, 2, 14, 8); px(x, R.cit, 2, 3, 12, 6); px(x, '#c89050', 3, 4, 10, 1); px(x, R.citK, 4, 6, 8, 1); });
  KAROLAR['Y'] = (karoAd = 'Y', karo)((x) => { cimTaban(x); px(x, R.kk, 4, 0, 8, 16); px(x, '#8a8a80', 5, 1, 6, 14); px(x, '#b0b0a8', 5, 1, 2, 14); for (let j = 3; j < 13; j += 3) { px(x, R.kk, 6, j, 1, 2); px(x, R.kk, 8, j, 2, 1); px(x, R.kk, 9, j + 1, 1, 1); } px(x, '#5a5a54', 3, 14, 10, 2); });
  // mağara
  const magZemin = (x) => { px(x, '#5a4a3a', 0, 0, 16, 16); for (const [a, b] of [[3, 3], [11, 6], [6, 11], [13, 13], [1, 9]]) { px(x, '#6e5c48', a, b, 2, 1); px(x, '#46392c', a, b + 1, 2, 1); } };
  KAROLAR['g'] = (karoAd = 'g', karo)(magZemin);
  KAROLAR['W'] = (karoAd = 'W', karo)((x) => { px(x, '#2e241c', 0, 0, 16, 16); px(x, '#46392c', 1, 1, 6, 5); px(x, '#46392c', 9, 7, 6, 6); px(x, '#5a4a3a', 2, 1, 3, 1); px(x, '#5a4a3a', 10, 7, 3, 1); px(x, '#1a120a', 0, 15, 16, 1); px(x, '#1a120a', 7, 3, 1, 9); });
  KAROLAR['L'] = (karoAd = 'L', karo)((x) => { magZemin(x); px(x, '#1a120a', 2, 2, 12, 12); px(x, '#000', 3, 3, 10, 10); for (let j = 3; j < 13; j += 3) px(x, '#a0703a', 5, j, 6, 1); px(x, '#a0703a', 5, 3, 1, 10); px(x, '#a0703a', 10, 3, 1, 10); });
  KAROLAR['U'] = (karoAd = 'U', karo)((x) => { magZemin(x); px(x, '#7a5230', 4, 0, 2, 16); px(x, '#7a5230', 10, 0, 2, 16); for (let j = 1; j < 16; j += 3) px(x, '#c89050', 4, j, 8, 1); });
  KAROLAR['D'] = (karoAd = 'D', karo)((x) => { px(x, '#3a3a40', 0, 0, 16, 16); px(x, '#5a5f66', 1, 1, 14, 6); px(x, '#5a5f66', 1, 9, 14, 6); px(x, '#8a909a', 1, 1, 14, 1); px(x, '#8a909a', 1, 9, 14, 1); for (const [a, b] of [[3, 4], [12, 4], [3, 12], [12, 12]]) px(x, '#c8c8d0', a, b, 1, 1); px(x, '#a8322a', 0, 7, 16, 1); });
  KAROLAR['f'] = (karoAd = 'f', karo)((x) => { cimTaban(x); px(x, R.govde, 7, 10, 2, 5); x.fillStyle = R.agacK; x.beginPath(); x.arc(8, 8, 5, 0, 7); x.fill(); x.fillStyle = '#5fa040'; x.beginPath(); x.arc(8, 7.5, 4, 0, 7); x.fill(); px(x, '#9ad04a', 6, 5, 2, 2); });
  KAROLAR['p'] = (karoAd = 'p', karo)((x) => { px(x, '#3a3a40', 0, 0, 16, 16); px(x, '#5a5a64', 0, 0, 16, 2); x.fillStyle = R.kk; x.beginPath(); x.ellipse(8, 10, 6, 5.5, 0, 0, 7); x.fill(); x.fillStyle = '#b8693a'; x.beginPath(); x.ellipse(8, 10, 5, 4.5, 0, 0, 7); x.fill(); px(x, R.kk, 4, 3, 8, 3); px(x, '#c87a4a', 5, 4, 6, 1); px(x, '#e0a83a', 4, 10, 8, 1); });
  KAROLAR['n'] = (karoAd = 'n', karo)((x) => { px(x, R.zemin, 0, 0, 16, 16); for (let j = 0; j < 4; j++) { px(x, R.kk, 1, j * 4, 14, 1); px(x, j % 2 ? '#8a5a2e' : '#a0703a', 1, j * 4 + 1, 14, 3); } px(x, R.kk, 0, 0, 1, 16); px(x, R.kk, 15, 0, 1, 16); });
  KAROLAR['q'] = (karoAd = 'q', karo)((x) => { px(x, '#3a3a40', 0, 0, 16, 16); x.fillStyle = R.kk; x.beginPath(); x.ellipse(8, 9, 7, 5, 0, 0, 7); x.fill(); x.fillStyle = '#6a4a9a'; x.beginPath(); x.ellipse(8, 9, 6, 4, 0, 0, 7); x.fill(); x.fillStyle = '#c8a8f0'; x.beginPath(); x.ellipse(8, 8, 3, 2, 0, 0, 7); x.fill(); });
  KAROLAR['M'] = (karoAd = 'M', karo)((x) => { px(x, R.ucurum, 0, 0, 16, 16); x.fillStyle = '#1a120a'; x.beginPath(); x.ellipse(8, 16, 7, 12, 0, 0, 7); x.fill(); px(x, R.ucurumK, 0, 0, 16, 2); });
  KAROLAR['i'] = (karoAd = 'i', karo)((x) => { cimTaban(x); x.fillStyle = R.kk; x.beginPath(); x.arc(8, 9, 5, 0, 7); x.fill(); x.fillStyle = '#c89050'; x.beginPath(); x.arc(8, 9, 4, 0, 7); x.fill(); px(x, R.kilim, 4, 8, 8, 2); px(x, '#f6d37a', 6, 6, 2, 1); });
  // iç mekân
  KAROLAR['z'] = (karoAd = 'z', karo)((x) => { px(x, R.zemin, 0, 0, 16, 16); px(x, R.zeminK, 0, 7, 16, 1); px(x, R.zeminK, 0, 15, 16, 1); px(x, R.zeminK, 5, 0, 1, 7); px(x, R.zeminK, 11, 8, 1, 7); });
  KAROLAR['k'] = (karoAd = 'k', karo)((x) => { px(x, R.kilim, 0, 0, 16, 16); px(x, R.kilimK, 0, 0, 16, 1); px(x, R.kilimA, 7, 2, 2, 12); px(x, R.kilimA, 2, 7, 12, 2); px(x, R.kilimK, 7, 7, 2, 2); px(x, R.kilimA, 2, 2, 2, 2); px(x, R.kilimA, 12, 2, 2, 2); px(x, R.kilimA, 2, 12, 2, 2); px(x, R.kilimA, 12, 12, 2, 2); });
  KAROLAR['w'] = (karoAd = 'w', karo)((x) => { px(x, R.duvar, 0, 0, 16, 16); px(x, R.duvarK, 0, 13, 16, 3); for (let i = 0; i < 16; i += 4) { px(x, R.duvarK, i, 0, 1, 13); } px(x, R.kilim, 0, 3, 16, 2); px(x, R.kilimA, 0, 4, 16, 1); });
  KAROLAR['m'] = (karoAd = 'm', karo)((x) => { px(x, R.zemin, 0, 0, 16, 16); px(x, R.kk, 1, 3, 14, 10); px(x, '#8a5a2e', 2, 4, 12, 7); px(x, '#b07a40', 2, 4, 12, 2); px(x, R.kk, 2, 13, 2, 2); px(x, R.kk, 12, 13, 2, 2); });
  KAROLAR['o'] = (karoAd = 'o', karo)((x) => { px(x, R.zemin, 0, 0, 16, 16); px(x, '#5a5a54', 1, 6, 14, 9); px(x, '#8a8a80', 2, 7, 12, 2); px(x, '#e0602a', 4, 3, 8, 5); px(x, '#f6b04a', 6, 2, 4, 5); px(x, '#fff2c0', 7, 4, 2, 2); });
  KAROLAR['s'] = (karoAd = 's', karo)((x) => { px(x, R.zemin, 0, 0, 16, 16); px(x, R.kk, 1, 4, 14, 11); px(x, '#a0703a', 2, 5, 12, 9); px(x, '#e0a83a', 2, 8, 12, 1); px(x, '#e0a83a', 7, 9, 2, 2); });
  KAROLAR['y'] = (karoAd = 'y', karo)((x) => { px(x, R.zemin, 0, 0, 16, 16); px(x, R.kk, 1, 1, 14, 14); px(x, '#3f7fb5', 2, 2, 12, 12); px(x, '#e9e6dc', 3, 2, 10, 4); px(x, '#7fb8e0', 2, 8, 12, 1); });
  KAROLAR['e'] = (karoAd = 'e', karo)((x) => { px(x, R.zemin, 0, 0, 16, 16); px(x, '#6b1a14', 1, 3, 14, 10); px(x, R.kilim, 2, 4, 12, 8); px(x, R.kilimA, 4, 7, 8, 2); });
  KAROLAR['c'] = (karoAd = 'c', karo)((x) => { px(x, R.zemin, 0, 0, 16, 16); px(x, '#5a5a54', 0, 0, 16, 16); px(x, '#8a8a80', 1, 1, 14, 14); px(x, '#a0a098', 1, 1, 14, 2); });
  KAROLAR['x'] = (karoAd = 'x', karo)((x) => { px(x, '#3a3a40', 0, 0, 16, 16); px(x, '#5a5a64', 0, 0, 16, 2); px(x, '#2a2a30', 0, 7, 16, 1); px(x, '#2a2a30', 7, 0, 1, 7); px(x, '#2a2a30', 3, 8, 1, 8); px(x, '#2a2a30', 12, 8, 1, 8); });
  KAROLAR['I'] = KAROLAR['x'];
  KAROLAR['_'] = (karoAd = '_', karo)((x) => { px(x, '#000', 0, 0, 16, 16); });
}

export function karoCiz(ctx, ch, x, y, kare) {
  let k = KAROLAR[ch];
  if (ch === '"' || ch === '~') k = KAROLAR[ch + kare];
  if (!k) k = KAROLAR['.'];
  ctx.drawImage(k, x, y);
}
// Uzun otun karakterin alt yarısını örtmesi
export function otOrtu(ctx, x, y, kare) { ctx.drawImage(KAROLAR['"' + kare], 0, 8, 16, 8, x, y + 8, 16, 8); }

// ---- BİNALAR ----
// Her bina: gen, yuk (karo), kapı alt sıranın ortasında
export const BINA_OLCU = { kale: [7, 5], kumbet: [3, 3], kurgan: [7, 4], yurt: [5, 3], otag: [7, 4], sifa: [5, 4], bedesten: [5, 3], tamga: [7, 4], ev: [5, 3], otaci: [5, 4], pazar: [5, 3] };
const binaOnb = {};
export function binaCiz(ctx, tur, x, y) {
  if (!binaOnb[tur]) binaOnb[tur] = hdAs(binaUret(tur), 'bina:' + tur);
  ctx.drawImage(binaOnb[tur], x, y - (binaOnb[tur].height - BINA_OLCU[tur][1] * 16));
}
function binaUret(tur) {
  const [w, h] = BINA_OLCU[tur];
  const W = w * 16, H = h * 16 + 8;
  const c = tuval(W, H), x = c.getContext('2d');
  const kapi = (kx, ky, renk = '#3a2a1c') => { px(x, R.kk, kx - 1, ky - 1, 18, 17); px(x, renk, kx, ky, 16, 16); px(x, '#e0a83a', kx + 7, ky + 7, 2, 2); };
  if (tur === 'kumbet') {
    px(x, R.kk, 2, 18, W - 4, H - 18); px(x, '#d8c8a8', 3, 19, W - 6, H - 20);
    for (let i = 5; i < W - 5; i += 6) px(x, '#9a8a70', i, 20, 1, H - 22);
    x.fillStyle = R.kk; x.beginPath(); x.moveTo(W / 2, 0); x.lineTo(W - 1, 19); x.lineTo(1, 19); x.fill();
    x.fillStyle = '#3f7fb5'; x.beginPath(); x.moveTo(W / 2, 2); x.lineTo(W - 3, 18); x.lineTo(3, 18); x.fill();
    px(x, '#7fb8e0', W / 2 - 4, 8, 3, 8);
    px(x, R.kk, W / 2 - 5, H - 13, 10, 13); px(x, '#3a2a1c', W / 2 - 4, H - 12, 8, 12);
    return c;
  }
  if (tur === 'kurgan') {
    x.fillStyle = R.kk; x.beginPath(); x.ellipse(W / 2, H, W / 2, H - 2, 0, Math.PI, 0); x.fill();
    x.fillStyle = '#7a5a3a'; x.beginPath(); x.ellipse(W / 2, H, W / 2 - 1, H - 3, 0, Math.PI, 0); x.fill();
    x.fillStyle = '#5f8f3a'; x.beginPath(); x.ellipse(W / 2, H - 6, W / 2 - 8, H - 14, 0, Math.PI, 0); x.fill();
    for (const bx of [4, 14, W - 18, W - 8]) { px(x, R.kk, bx, H - 22, 6, 22); px(x, '#8a8a80', bx + 1, H - 21, 4, 20); px(x, R.kk, bx + 2, H - 17, 2, 2); }
    px(x, R.kk, W / 2 - 9, H - 18, 18, 18); px(x, '#1a1426', W / 2 - 8, H - 17, 16, 17);
    return c;
  }
  if (tur === 'yurt' || tur === 'otag' || tur === 'ev' || tur === 'otaci' || tur === 'pazar') {
    const keçe = tur === 'ev' ? '#d8c8a0' : '#efe6d0', golge = '#c8b890';
    const bant = tur === 'otag' ? '#2f5f8f' : tur === 'ev' || tur === 'otaci' ? '#4f9a3a' : tur === 'pazar' ? '#3f7fb5' : '#a8322a';
    x.fillStyle = R.kk; x.beginPath(); x.ellipse(W / 2, 8 + H * 0.42, W / 2, H * 0.42 + 1, 0, Math.PI, 0); x.fill();
    x.fillRect(0, 8 + H * 0.42 - 1, W, H - (8 + H * 0.42) + 1);
    x.fillStyle = keçe; x.beginPath(); x.ellipse(W / 2, 8 + H * 0.42, W / 2 - 1, H * 0.42, 0, Math.PI, 0); x.fill();
    x.fillRect(1, 8 + H * 0.42, W - 2, H - (8 + H * 0.42) - 1);
    x.fillStyle = golge; x.fillRect(1, H - 6, W - 2, 5);
    // örgü bantları
    x.fillStyle = bant; x.fillRect(1, 8 + H * 0.42, W - 2, 4);
    x.fillStyle = '#e0a83a'; for (let i = 3; i < W - 3; i += 6) x.fillRect(i, 9 + H * 0.42, 2, 2);
    x.strokeStyle = '#a89878'; x.lineWidth = 1;
    for (let i = 1; i < 4; i++) { x.beginPath(); x.ellipse(W / 2, 8 + H * 0.42, (W / 2 - 1) * (i / 4), H * 0.42, 0, Math.PI, 0); x.stroke(); }
    // tepelik
    px(x, R.kk, W / 2 - 4, 6, 8, 4); px(x, '#a0703a', W / 2 - 3, 7, 6, 2);
    if (tur === 'otag') { px(x, R.kk, W / 2 - 1, 0, 2, 8); px(x, '#e0a83a', W / 2 - 1, 0, 2, 2); px(x, '#a8322a', W / 2 + 1, 1, 7, 4); px(x, '#c94a35', W / 2 + 1, 1, 7, 1); }
    kapi(W / 2 - 8, H - 16, tur === 'otag' ? '#2f5f8f' : tur === 'otaci' ? '#3f6b2a' : '#a8322a');
    if (tur === 'otaci') for (const ox of [10, W - 16]) { px(x, R.kk, ox + 2, H - 22, 2, 3); px(x, '#5f8f3a', ox, H - 19, 6, 8); px(x, '#9ad04a', ox + 1, H - 18, 2, 5); px(x, '#e0a83a', ox + 3, H - 15, 2, 2); }
    if (tur === 'pazar') { for (let i = 0; i < W; i += 8) { px(x, i % 16 ? '#e9e6dc' : '#3f7fb5', i, H - 24, 8, 6); px(x, R.kk, i, H - 18, 8, 1); } px(x, '#e0a83a', 6, H - 14, 8, 6); px(x, '#a8322a', W - 14, H - 14, 8, 6); }
  } else {
    // taş yapılar
    const tas = tur === 'sifa' ? '#e8e0d0' : tur === 'tamga' ? '#c8b088' : tur === 'kale' ? '#6a6460' : '#d8c8a8', tasK = tur === 'kale' ? '#3a3632' : '#9a8a70';
    const govdeY = tur === 'bedesten' ? 18 : 24;
    px(x, R.kk, 0, govdeY - 1, W, H - govdeY + 1); px(x, tas, 1, govdeY, W - 2, H - govdeY - 1);
    for (let j = govdeY + 5; j < H - 2; j += 6) { px(x, tasK, 1, j, W - 2, 1); for (let i = (j / 6) % 2 ? 4 : 10; i < W - 2; i += 12) px(x, tasK, i, j - 5, 1, 5); }
    if (tur === 'sifa') {
      x.fillStyle = R.kk; x.beginPath(); x.arc(W / 2, govdeY, 21, Math.PI, 0); x.fill();
      x.fillStyle = '#3f7fb5'; x.beginPath(); x.arc(W / 2, govdeY, 20, Math.PI, 0); x.fill();
      x.fillStyle = '#7fb8e0'; x.beginPath(); x.arc(W / 2 - 6, govdeY - 8, 6, 0, 7); x.fill();
      px(x, R.kk, W / 2 - 1, govdeY - 26, 2, 6); px(x, '#e0a83a', W / 2 - 2, govdeY - 28, 4, 3);
      // çini pencereler
      for (const cx of [10, W - 10]) {
        // kemerli pencere: sivri kemer ve içinde baklava desenli çini
        x.fillStyle = R.kk; x.beginPath(); x.moveTo(cx - 5, govdeY + 14); x.lineTo(cx - 5, govdeY + 6); x.lineTo(cx, govdeY + 1); x.lineTo(cx + 5, govdeY + 6); x.lineTo(cx + 5, govdeY + 14); x.fill();
        x.fillStyle = '#2f5f8f'; x.beginPath(); x.moveTo(cx - 4, govdeY + 13); x.lineTo(cx - 4, govdeY + 6); x.lineTo(cx, govdeY + 2); x.lineTo(cx + 4, govdeY + 6); x.lineTo(cx + 4, govdeY + 13); x.fill();
        x.fillStyle = '#7fb8e0'; x.beginPath(); x.moveTo(cx, govdeY + 5); x.lineTo(cx + 2, govdeY + 8); x.lineTo(cx, govdeY + 11); x.lineTo(cx - 2, govdeY + 8); x.fill();
      }
    } else if (tur === 'bedesten') {
      for (let i = 0; i < 3; i++) { const cx = 14 + i * 26; x.fillStyle = R.kk; x.beginPath(); x.arc(cx, govdeY, 12, Math.PI, 0); x.fill(); x.fillStyle = '#8a909a'; x.beginPath(); x.arc(cx, govdeY, 11, Math.PI, 0); x.fill(); x.fillStyle = '#b0b8c0'; x.fillRect(cx - 6, govdeY - 8, 4, 3); }
      px(x, '#3f7fb5', 2, govdeY + 2, W - 4, 4); for (let i = 2; i < W - 2; i += 8) px(x, '#e9e6dc', i, govdeY + 2, 4, 4);
    } else {
      px(x, R.kk, 0, govdeY - 9, W, 9); px(x, '#a0703a', 1, govdeY - 8, W - 2, 7);
      for (let i = 2; i < W; i += 8) px(x, R.kk, i, govdeY - 13, 4, 5), px(x, '#a0703a', i + 1, govdeY - 12, 2, 4);
      // tamga işareti
      if (tur === 'kale') { for (const tx of [0, W - 14]) { px(x, R.kk, tx, govdeY - 22, 14, 22); px(x, '#5a5450', tx + 1, govdeY - 21, 12, 21); px(x, R.kk, tx + 5, govdeY - 15, 4, 6); } }
      else x.drawImage(kalip('tamga', C.TAMGA), W / 2 - 4, govdeY + 4);
      px(x, tur === 'kale' ? '#1a1426' : '#a8322a', 6, govdeY, 8, 20); px(x, '#e0a83a', 6, govdeY + 18, 8, 2); px(x, tur === 'kale' ? '#1a1426' : '#a8322a', W - 14, govdeY, 8, 20); px(x, '#e0a83a', W - 14, govdeY + 18, 8, 2);
    }
    // kemerli kapı
    const kx = W / 2 - 8, ky = H - 16;
    x.fillStyle = R.kk; x.beginPath(); x.arc(W / 2, ky + 2, 9, Math.PI, 0); x.fill(); x.fillRect(kx - 1, ky + 2, 18, 14);
    x.fillStyle = '#3a2a1c'; x.beginPath(); x.arc(W / 2, ky + 2, 8, Math.PI, 0); x.fill(); x.fillRect(kx, ky + 2, 16, 14);
  }
  return c;
}

// ---- YAZI VE KUTU ----
// Tema (G125): Sistem / Aydınlık / Koyu. Aydınlık parşömen kâğıt (varsayılan); Koyu'da kutular ve düz sayfalar gece zeminine,
// üstlerindeki bütün yazı renkleri de onunla birlikte açık renge döner (RENK). Oyun dünyası kendi renginde kalır.
const TEMA_ANAHTAR = 'tamga-yolu-tema';
let temaSecim = 'aydinlik';
try { temaSecim = localStorage.getItem(TEMA_ANAHTAR) || 'aydinlik'; } catch (e) { /* */ }
const temaMq = typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
export const temaAl = () => temaSecim;
export const temaKoyu = () => temaSecim === 'koyu' || (temaSecim === 'sistem' && !!(temaMq && temaMq.matches));
export function temaSirada() {
  const sira = ['sistem', 'aydinlik', 'koyu']; temaSecim = sira[(sira.indexOf(temaSecim) + 1) % 3];
  try { localStorage.setItem(TEMA_ANAHTAR, temaSecim); } catch (e) { /* */ }
  return temaSecim;
}
// Okunurluk (G154): kâğıt üstüne yazılan her renk bir ADLA istenir ve kâğıtla birlikte temaya uyar: [parşömen, gece].
// Kâğıt = kutu() ve kagit() ile boyanan zemin. Kendi sabit zemini olan yerler (başlık, dil sorusu, jenerik) düz renk kodu verir, tema onlara dokunmaz.
const RENK = {
  murekkep: ['#1a120a', '#f1e7d0'], soluk: ['#7a5228', '#e0b880'], toprak: ['#5a3a1c', '#e0b880'],
  kirmizi: ['#a02c24', '#ffab98'], yesil: ['#286830', '#9ad04a'], mor: ['#6a4a9a', '#d8c0f8'],
  kagit: ['#f3ead2', '#2a1c10'], vurgu: ['#f6d37a', '#6a4616'],   // zeminler: düz sayfa, seçili satır
};
export const renkAl = (ad) => (RENK[ad] ? RENK[ad][temaKoyu() ? 1 : 0] : ad);
// Koyu sayfada koyu yaratık (KÖRYARASA) kaybolmasın: yalnız resmin altına açık levha. Aydınlık temada sayfa zaten açık.
export function resimAlti(ctx, x, y, w, h) { if (!temaKoyu()) return; ctx.save(); yuvarlak(ctx, x, y, w, h, Math.min(w, h) * 0.14); ctx.fillStyle = '#d9c49a'; ctx.fill(); ctx.restore(); }
export function kagit(ctx, x = 0, y = 0, w = GW, h = GH, ad = 'kagit') { ctx.fillStyle = renkAl(ad); ctx.fillRect(x, y, w, h); }
const KUTU_KOYU = ['#4e3219', '#2e1c0c'];
const kanal = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const parlaklik = (k) => k.map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
// Renkli rozetin (tip, durum) üstündeki yazı: beyaz ya da siyah, hangisi daha okunaklıysa
export const ustYazi = (zemin) => (parlaklik(kanal(zemin)) > 0.179 ? '#000000' : '#ffffff');
// Koyu kutudaki renkli yazı: rengin kendisi, okunana kadar beyaza yaklaştırılır
const acikOnbellek = {};
export function koyudaRenk(renk) {
  if (acikOnbellek[renk]) return acikOnbellek[renk];
  const esik = 4.8 * (parlaklik(kanal(KUTU_KOYU[0])) + 0.05) - 0.05; let k = kanal(renk);
  for (let o = 0; parlaklik(k) < esik; o += 0.04) k = kanal(renk).map((v) => Math.round(v + (255 - v) * o));
  return (acikOnbellek[renk] = `rgb(${k})`);
}
const NOKTASIZ = { İ: 'I', Ö: 'O', Ü: 'U', Ğ: 'G' };
export function yaz(ctx, metin, x, y, renk = 'murekkep', boy = 8, hiza = 'left') {
  renk = renkAl(renk);
  ctx.font = `${boy}px ${FONT}`; ctx.fillStyle = renk; ctx.textBaseline = 'top'; ctx.textAlign = hiza;
  const s = t(metin);
  if (typeof s !== 'string' || !/[İÖÜĞ]/.test(s)) { ctx.fillText(s, x, y); return; }
  // Piksel yazı dosyasında büyük İ, Ö, Ü, Ğ küçük harf boyunda çiziliyor (DİL → "DiL", GÖK → "GöK", YAĞIZ → "YAğIZ"): yalını yazılır, noktası ya da kavisi üstüne konur
  const d = s.replace(/[İÖÜĞ]/g, (h) => NOKTASIZ[h]); ctx.fillText(d, x, y);
  const w = ctx.measureText(d).width, x0 = hiza === 'center' ? x - w / 2 : hiza === 'right' ? x - w : x;
  const n = Math.max(1, Math.round(boy / 8)), kalem = boy / 8;
  for (let i = 0; i < s.length; i++) if (NOKTASIZ[s[i]]) {
    const bas = x0 + ctx.measureText(d.slice(0, i)).width;
    if (s[i] === 'İ') ctx.fillRect(Math.round(bas + ctx.measureText('I').width / 2 - n), Math.round(y - n * 2), n * 2, n);
    else if (s[i] === 'Ğ') for (const [a, b, e] of [[1.5, -2, 1], [2.5, -1.5, 2], [4.5, -2, 1]]) ctx.fillRect(bas + a * kalem, y + b * kalem, e * kalem, 0.8 * kalem);   // kavis, noktalarla aynı yükseklikte
    else for (const k of [1, 4]) ctx.fillRect(bas + k * kalem, y - 2 * kalem, 2 * kalem, 1.2 * kalem);   // harf 7 piksel enindedir: iki nokta 1-2 ve 4-5. pikselde
  }
}
// Ekranda görünen (çevrilmiş) yazının eni: kutusu yazıya göre açılsın, İngilizcede taşmasın
export function yaziEni(ctx, metin, boy = 8) { ctx.font = `${boy}px ${FONT}`; return Math.ceil(ctx.measureText(t(metin)).width); }
// Uzun ad kutuya sığmazsa yazı küçülür (tuval gerçek pikselde; 5 px'e kadar okunur kalır). "VAN GÖLÜ CANAVARI" gibi.
export function yazSig(ctx, metin, x, y, genislik, renk = 'murekkep', boy = 8, hiza = 'left') {
  const en = (b) => { ctx.font = `${b}px ${FONT}`; return ctx.measureText(t(metin)).width; }, w = en(boy);
  let b = w > genislik ? Math.max(5, boy * genislik / w) : boy;
  while (b > 5 && en(b) > genislik + 0.5) b = Math.max(5, b - 0.25);   // bazı cihazlar harf enini tam sayıya yuvarlar: küçülen yazı yeniden ölçülür
  yaz(ctx, metin, x, y + (boy - b) / 2, renk, b, hiza);
}
// Kutu (menü/diyalog): HD vektör çerçeve — koyu mürekkep kenar, parşömen ya da gece zemini, ince altın/ceviz iç çerçeve,
// köşelerde baklava süs (Çizim planı B4). Ölçü ve iç boşluk eskisiyle aynı: yazılar yerinden oynamaz.
const yuvarlak = (ctx, x, y, w, h, r) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
export function kutu(ctx, x, y, w, h, koyu = false) {
  if (!koyu && temaKoyu()) koyu = true;
  ctx.save();
  yuvarlak(ctx, x, y, w, h, 2.2); ctx.fillStyle = '#1a120a'; ctx.fill();
  const d = ctx.createLinearGradient(0, y, 0, y + h);
  if (koyu) { d.addColorStop(0, KUTU_KOYU[0]); d.addColorStop(1, KUTU_KOYU[1]); } else { d.addColorStop(0, '#fbf2dc'); d.addColorStop(0.55, '#f3e6c8'); d.addColorStop(1, '#e6d3a8'); }
  yuvarlak(ctx, x + 0.9, y + 0.9, w - 1.8, h - 1.8, 1.6); ctx.fillStyle = d; ctx.fill();
  // üst ışık, alt gölge
  ctx.fillStyle = koyu ? 'rgba(255,220,150,0.12)' : 'rgba(255,255,255,0.55)'; ctx.fillRect(x + 2.4, y + 1.2, w - 4.8, 0.5);
  const cer = koyu ? '#e0a83a' : '#a0703a';
  yuvarlak(ctx, x + 2.5, y + 2.5, w - 5, h - 5, 1); ctx.strokeStyle = cer; ctx.lineWidth = 0.55; ctx.stroke();
  if (w > 24 && h > 14) {
    yuvarlak(ctx, x + 3.4, y + 3.4, w - 6.8, h - 6.8, 0.6); ctx.strokeStyle = koyu ? 'rgba(224,168,58,0.3)' : 'rgba(160,112,58,0.3)'; ctx.lineWidth = 0.3; ctx.stroke();
    for (const [cx, cy] of [[x + 2.5, y + 2.5], [x + w - 2.5, y + 2.5], [x + 2.5, y + h - 2.5], [x + w - 2.5, y + h - 2.5]]) {
      ctx.beginPath(); ctx.moveTo(cx, cy - 1.5); ctx.lineTo(cx + 1.5, cy); ctx.lineTo(cx, cy + 1.5); ctx.lineTo(cx - 1.5, cy); ctx.closePath();
      ctx.fillStyle = koyu ? '#f6d37a' : '#c9932e'; ctx.fill(); ctx.strokeStyle = '#1a120a'; ctx.lineWidth = 0.25; ctx.stroke();
    }
  }
  ctx.restore();
}
// Seçim oku: yuvarlatılmış üçgen, ışıklı kenar
export function ok(ctx, x, y, renk = 'murekkep') {
  renk = renkAl(renk);
  ctx.save();
  ctx.beginPath(); ctx.moveTo(x + 0.2, y + 0.3); ctx.lineTo(x + 4.2, y + 3.5); ctx.lineTo(x + 0.2, y + 6.7); ctx.closePath();
  ctx.fillStyle = renk; ctx.fill(); ctx.lineJoin = 'round'; ctx.strokeStyle = renk; ctx.lineWidth = 0.5; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 0.9, y + 1.6); ctx.lineTo(x + 2.6, y + 3); ctx.strokeStyle = 'rgba(255,240,200,0.45)'; ctx.lineWidth = 0.4; ctx.stroke();
  ctx.restore();
}

// Kelime kaydırma (Press Start 2P her harf 8px → genişlik/8 harf)
export function sar(metin, harf) {
  metin = t(metin);
  const satirlar = [];
  for (const parca of metin.split('\n')) {
    let s = '';
    for (const k of parca.split(' ')) {
      if ((s + (s ? ' ' : '') + k).length > harf) { if (s) satirlar.push(s); s = k; } else s += (s ? ' ' : '') + k;
    }
    satirlar.push(s);
  }
  return satirlar;
}

export function hazirla() { karolariUret(); }
