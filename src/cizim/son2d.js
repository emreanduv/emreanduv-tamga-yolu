// Tamga Yolu 2D — B3'ün son 15 türü HD (Çizim planı B3).
// Ulu atlar (Yağız, Kırat), Tuğrul, Hüdhüd, Boz Baykuş, Koçbaşı, Ankara Keçisi, Sarlık, Van Gölü Canavarı,
// Zümrüdüanka, Hüma, Taşkanat, Pulcuk, Kaya Kabuk, Alaz Kurt. Kutular eski piksel kalıbının 3 katı; yön eski kalıpla aynı.
// Ortak gövdeler yeniden icat edilmez: at (yoldas2d), kuş (Kurt Yolu dusman.js), baykuş (orman2d), kurt (kadro.js).
import { OL, ton, daire, elips, kutu, kapsul, cokgen, egri, boya, dog, dai, cizgi, goz, yerGolgesi } from './kalem.js';
import { at } from './yoldas2d.js';
import { baykuscuk } from './orman2d.js';
import { kusHD, KUS_P } from './dusman.js';
import * as K from './kadro.js';
import { hdKaydet } from '../netlik.js';

const rgb = (h) => `${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)}`;
const govdeBoya = (g, x0, x1, c) => dog(g, x0, 0, x1, 0, [ton(c, 0.18), c, ton(c, -0.25)]);
const hale = (g, x, y, r, renk, a = 0.55) => { daire(g, x, y, r); g.fillStyle = dai(g, x, y, 0, r, [`rgba(${rgb(renk)},${a})`, `rgba(${rgb(renk)},${a * 0.35})`, `rgba(${rgb(renk)},0)`]); g.fill(); };
const kivilcim = (g, x, y, r, renk = '#ffd27a') => { hale(g, x, y, r * 2.6, renk, 0.5); daire(g, x, y, r); g.fillStyle = '#fff6d8'; g.fill(); };
function rnd(s) { return () => ((s = (s * 16807) % 2147483647) / 2147483647); }
function kurkCiz(g, x0, y0, x1, y1, renk, adim = 2.2, boy = 1.6, egim = 0.5, tohum = 7) {
  const r = rnd(tohum); g.strokeStyle = renk; g.lineWidth = 0.35; g.lineCap = 'round';
  for (let y = y0; y < y1; y += adim * 0.8) for (let x = x0 + (Math.round(y) % 2) * adim * 0.5; x < x1; x += adim) {
    const jx = x + (r() - 0.5) * adim * 0.6, jy = y + (r() - 0.5) * adim * 0.5;
    g.beginPath(); g.moveTo(jx, jy); g.quadraticCurveTo(jx + egim * boy * 0.4, jy + boy * 0.5, jx + egim * boy, jy + boy); g.stroke();
  }
}
const kirp = (g, pts, f) => { g.save(); egri(g, pts); g.clip(); f(); g.restore(); };
// Alev dili: tabandan uca, dışı kızıl içi sarı
function alev(g, x, y, h, w = 1.6, egim = 0) {
  for (const [s, k] of [[1, '#e0402a'], [0.68, '#ff9a3a'], [0.36, '#fff0a0']]) {
    g.beginPath(); g.moveTo(x - w * s, y); g.quadraticCurveTo(x - w * s * 0.8 + egim * 0.4, y - h * s * 0.6, x + egim * s, y - h * (0.4 + s * 0.6)); g.quadraticCurveTo(x + w * s * 0.9 + egim * 0.3, y - h * s * 0.5, x + w * s, y); g.closePath(); g.fillStyle = k; g.fill();
  }
}
const dalga = (g, x, y, w, a = 0.7) => { g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x - w / 2, y - 1.2, x, y); g.quadraticCurveTo(x + w / 2, y + 1.2, x + w, y); g.strokeStyle = `rgba(200,230,255,${a})`; g.lineWidth = 0.55; g.stroke(); };

/* ---------------- Ulu at — 48×39, sağa bakar: at gövdesi, kilim eyer örtüsü, göğüslük, püsküller ---------------- */
function uluAt(g, P) {
  if (P.hale) hale(g, 24, 18, 24, P.hale, 0.35);
  g.save(); g.translate(0.6, 1.4); g.scale(1.12, 1.12);
  at(g, P.govde, P.yele, P.nal);
  // kilim eyer örtüsü (sırtta, yanlara sarkar)
  const ey = [12.4, 10.6, 20, 9.6, 24.6, 10.8, 24.2, 18.6, 22.4, 20.8, 14, 20.8, 12.2, 18.6];
  egri(g, ey); boya(g, dog(g, 0, 10, 0, 21, [ton(P.kilim, 0.2), P.kilim, ton(P.kilim, -0.25)]), OL, 0.5);
  kirp(g, ey, () => {
    kutu(g, 11, 17.4, 15, 1.6, 0.2); g.fillStyle = P.kenar; g.fill();
    for (let i = 0; i < 4; i++) { const x = 14.4 + i * 2.8; cokgen(g, [x, 12.6, x + 1.2, 14.4, x, 16.2, x - 1.2, 14.4]); g.fillStyle = P.kenar; g.fill(); daire(g, x, 14.4, 0.4); g.fillStyle = ton(P.kilim, -0.4); g.fill(); }
    elips(g, 18, 11, 5, 0.9); g.fillStyle = 'rgba(255,240,215,0.35)'; g.fill();
  });
  for (let i = 0; i < 6; i++) { const x = 13.6 + i * 1.8; cizgi(g, x, 20.8, x - 0.1, 22.2, P.kenar, 0.45); }   // saçak
  // eyer (deri, kaş kalkık)
  egri(g, [15.4, 10.6, 17, 8.4, 19.6, 9.4, 22, 8.6, 23, 10.6, 19.6, 11.6]); boya(g, dog(g, 0, 8.4, 0, 11.6, ['#a8703a', '#5a3418']), OL, 0.45);
  // göğüslük ve püskül
  g.beginPath(); g.moveTo(25.6, 13.4); g.quadraticCurveTo(29.6, 17.6, 33.4, 16.8); g.strokeStyle = OL; g.lineWidth = 1.4; g.stroke(); g.strokeStyle = P.kilim; g.lineWidth = 0.8; g.stroke();
  for (const [x, y] of [[29.4, 16.4]]) { daire(g, x, y, 0.9); boya(g, dai(g, x - 0.3, y - 0.3, 0, 1, ['#fff0a0', '#c89a2a']), OL, 0.35); for (const d of [-0.4, 0, 0.4]) cizgi(g, x + d, y + 0.8, x + d * 1.4, y + 2.6, P.kilim, 0.35); }
  // alın süsü (püsküllü)
  daire(g, 34.4, 2, 0.7); boya(g, '#e0c060', OL, 0.3); cizgi(g, 34.4, 2, 33.8, -0.4, P.kilim, 0.5);
  g.restore();
  if (P.kivilcim) for (const [x, y, r] of [[3, 4, 0.45], [44, 3, 0.4], [46, 24, 0.35], [2, 22, 0.35]]) kivilcim(g, x, y, r, P.kivilcim);
}

/* ---------------- Hüdhüd — 36×33, sağa bakar: ibikli çavuşkuşu; tarçın gövde, kara-ak çizgili kanat, açık taç ---------------- */
export function hudhud(g) {
  const T = '#e0a060', TA = '#f0c48a', S = '#2a2420', AK = '#f6f0e4';
  hale(g, 16, 14, 16, '#fff0c0', 0.3);
  yerGolgesi(g, 15, 31.6, 9, 1.2, 0.26);
  // dal/taş
  egri(g, [3, 31.6, 7, 29, 22, 28.6, 28, 31.6]); boya(g, dog(g, 0, 28.6, 0, 31.6, ['#b8a888', '#7a6a50']), OL, 0.45);
  // kuyruk (kara, ak bantlı, aşağı)
  g.beginPath(); g.moveTo(7.4, 20); g.lineTo(1.4, 29); g.lineTo(4.6, 29.6); g.lineTo(10, 22); g.closePath(); boya(g, dog(g, 0, 20, 0, 30, ['#3a3430', S]), OL, 0.45);
  g.save(); g.beginPath(); g.moveTo(7.4, 20); g.lineTo(1.4, 29); g.lineTo(4.6, 29.6); g.lineTo(10, 22); g.closePath(); g.clip(); g.beginPath(); g.moveTo(2, 25.4); g.lineTo(8, 26.4); g.strokeStyle = AK; g.lineWidth = 1.1; g.stroke(); g.restore();
  // bacaklar
  for (const x of [14, 17]) { cizgi(g, x, 24, x - 0.4, 28.8, '#5a4a40', 0.7); cizgi(g, x - 2, 29, x + 1.4, 29, '#5a4a40', 0.55); }
  // gövde
  const gv = [8, 18, 11, 12.4, 17.6, 11, 22.6, 13.6, 23, 19, 19, 24, 12, 24.6, 8.4, 22];
  egri(g, gv); boya(g, dai(g, 16, 14, 1, 13, [TA, T, ton(T, -0.25)]), OL, 0.6);
  // kanat: kara-ak çizgili
  const kn = [8, 16.4, 14, 14.6, 19.6, 16.4, 17, 22, 9.6, 23.6, 6.4, 21];
  egri(g, kn); boya(g, S, OL, 0.5);
  kirp(g, kn, () => { for (let i = 0; i < 5; i++) { const x = 8 + i * 2.6; g.beginPath(); g.moveTo(x + 1, 14); g.quadraticCurveTo(x + 2.2, 18.6, x, 24); g.strokeStyle = AK; g.lineWidth = 0.9; g.stroke(); } });
  // baş ve uzun kıvrık gaga
  daire(g, 22.4, 11, 4.4); boya(g, dai(g, 21, 9.6, 0.5, 5, [TA, T, ton(T, -0.2)]), OL, 0.55);
  g.beginPath(); g.moveTo(26.2, 10.6); g.quadraticCurveTo(31, 11.4, 35, 14.6); g.quadraticCurveTo(31, 12.8, 26.4, 12.6); g.closePath(); boya(g, dog(g, 26, 0, 35, 0, ['#5a4a40', '#1a1410']), OL, 0.4);
  goz(g, 23.4, 10, 1.1, '#2a1408', 0.6);
  // açık taç: kara uçlu yelpaze ibik
  for (let i = 0; i < 7; i++) {
    const a = -2.5 + i * 0.32, L = 7.6 + Math.sin(i * 0.9) * 1.2, x0 = 21 + Math.cos(a) * 3.4, y0 = 8.6 + Math.sin(a) * 3.4, x1 = 21 + Math.cos(a) * (3.4 + L), y1 = 8.6 + Math.sin(a) * (3.4 + L);
    g.save(); g.translate(x0, y0); g.rotate(a + Math.PI / 2);
    const l = Math.hypot(x1 - x0, y1 - y0);
    g.beginPath(); g.moveTo(-0.9, 0); g.quadraticCurveTo(-1.3, -l * 0.6, 0, -l); g.quadraticCurveTo(1.3, -l * 0.6, 0.9, 0); g.closePath();
    boya(g, dog(g, 0, 0, 0, -l, [T, TA, '#f6f0e4', S]), OL, 0.35); g.restore();
  }
  for (const [x, y] of [[4, 6], [32, 4], [33, 22]]) kivilcim(g, x, y, 0.35, '#fff0b0');
}

/* ---------------- Boz Baykuş — 42×39, önden: baykuşçuğun büyümüşü, gece göğünde hilal ve yıldızlar ---------------- */
export function bozbaykus(g) {
  // gece: ay ışığı halesi ve hilal (kara türünün sessiz bilgesi)
  hale(g, 32, 8, 12, '#d8e4ff', 0.45);
  g.beginPath(); g.arc(34, 7, 4.6, 0, 6.2832); g.arc(36.2, 5.8, 4, 0, 6.2832, true); g.fillStyle = dai(g, 33, 6, 0, 5, ['#fffbe0', '#f0e2a0']); g.fill('evenodd');
  for (const [x, y, r] of [[4, 4, 0.4], [9, 1.6, 0.3], [27, 2, 0.3], [40, 16, 0.3]]) kivilcim(g, x, y, r, '#e8f0ff');
  g.save(); g.translate(0, 0.2); g.scale(42 / 33, 39 / 30);
  baykuscuk(g);
  g.restore();
  // büyümüşlüğün izleri: iri boynuz tüyleri ve göğüste koyu dikey çizgiler
  const cx = 21;
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 6, 7.6); g.quadraticCurveTo(cx + s * 9.6, 0.6, cx + s * 12.4, -0.2); g.quadraticCurveTo(cx + s * 11.6, 4.4, cx + s * 10.4, 9); g.closePath(); boya(g, dog(g, 0, 0, 0, 9, ['#4a4a46', '#8d8d86']), OL, 0.5); }
  for (const [x, y] of [[-3, 24], [3, 24], [0, 27.4], [-3.4, 29.6], [3.4, 29.6]]) cizgi(g, cx + x, y - 0.8, cx + x, y + 1.2, 'rgba(60,58,52,0.75)', 0.45);
}

/* ---------------- Koçbaşı / Ankara Keçisi — 60×36 / 60×39, sola bakar ---------------- */
// Koçbaşı: kıvırcık ak yün, krem yüz, kalın sarmal boynuz (Anadolu koçu; mezar taşlarındaki koçbaşı simgesi)
export function kocbasi(g) {
  const Y = '#f0ece0', YK = '#c8c0ac', YZ = '#e8d8b8', BY = '#c8a060';
  g.translate(0.4, 0.2);
  yerGolgesi(g, 32, 34.4, 24, 1.5, 0.3);
  for (const x of [23, 48]) { kapsul(g, x, 22, x - 0.4, 32, 1.6); boya(g, '#a89880', OL, 0.45); kutu(g, x - 1.6, 31.4, 2.8, 1.8, 0.5); boya(g, '#2a1a0c', OL, 0.3); }
  // yün gövde: kıvırcık topaklar
  const gv = [16, 14, 24, 9.6, 36, 9, 48, 9.6, 55, 13, 56, 19, 52, 25, 40, 26, 28, 26, 18, 23];
  egri(g, gv); boya(g, dai(g, 34, 13, 2, 28, ['#ffffff', Y, YK]), OL, 0.65);
  kirp(g, gv, () => {
    const r = rnd(29);
    for (let y = 10; y < 27; y += 2.6) for (let x = 16 + (y % 5.2 ? 1.3 : 0); x < 57; x += 2.8) { const jx = x + (r() - 0.5), jy = y + (r() - 0.5) * 0.8; g.beginPath(); g.arc(jx, jy, 1.3, 0.4, 5.6); g.strokeStyle = 'rgba(150,140,120,0.5)'; g.lineWidth = 0.35; g.stroke(); daire(g, jx - 0.4, jy - 0.4, 0.4); g.fillStyle = 'rgba(255,255,255,0.7)'; g.fill(); }
    elips(g, 36, 25, 20, 3); g.fillStyle = 'rgba(120,110,90,0.22)'; g.fill();
  });
  // kenar topakları (yün kabarıklığı)
  for (const [x, y] of [[24, 9.8], [30, 9], [36, 8.6], [42, 8.8], [48, 9.6], [53.6, 12.4], [56, 17.4]]) { daire(g, x, y, 1.6); boya(g, dai(g, x - 0.5, y - 0.5, 0, 1.8, ['#ffffff', Y]), OL, 0.4); }
  daire(g, 56.4, 21, 1.4); boya(g, Y, OL, 0.4);
  for (const x of [26, 51]) {
    egri(g, [x - 3, 20, x + 3, 20, x + 2, 25, x + 1.4, 31.4, x - 1.4, 31.4, x - 2, 25]); boya(g, govdeBoya(g, x - 3, x + 3, '#d8ccb4'), OL, 0.5);
    kutu(g, x - 1.8, 31, 3.4, 2, 0.6); boya(g, '#2a1a0c', OL, 0.3);
  }
  // baş (krem, Roma burunlu)
  const bs = [1.2, 13, 3.4, 8.4, 8.6, 5.6, 14, 6.4, 17, 10.6, 15, 15, 7, 16.2, 2.4, 15.4];
  egri(g, bs); boya(g, dai(g, 9, 8, 0.4, 9, ['#fff8ea', YZ, ton(YZ, -0.2)]), OL, 0.55);
  kirp(g, bs, () => { elips(g, 7, 7.4, 4, 1.2, -0.3); g.fillStyle = 'rgba(255,255,255,0.5)'; g.fill(); });
  // alında yün perçemi
  for (const [x, y] of [[10.6, 5.6], [12.6, 5], [14.4, 6]]) { daire(g, x, y, 1.2); boya(g, Y, OL, 0.35); }
  elips(g, 1.6, 12.8, 0.9, 0.7); boya(g, '#5a3a2a', null);
  g.beginPath(); g.moveTo(1.6, 14.6); g.quadraticCurveTo(3.6, 15.6, 5.6, 14.8); g.strokeStyle = '#7a5a40'; g.lineWidth = 0.4; g.stroke();
  goz(g, 8.4, 9.6, 1.1, '#c8901a', -0.5);
  cizgi(g, 7, 9.4, 9.8, 9.6, 'rgba(30,19,11,0.7)', 0.45);   // yatay koyun bebeği izlenimi
  // sarmal boynuz
  const sp = []; for (let i = 0; i <= 36; i++) { const t = i / 36, a = -2 + t * 5, r = 8.4 - t * 4.2; sp.push([15.4 + Math.cos(a) * r, 11 + Math.sin(a) * r]); }
  for (let i = 0; i < sp.length - 1; i++) { const w = 3.6 - (i / sp.length) * 2.4; cizgi(g, sp[i][0], sp[i][1], sp[i + 1][0], sp[i + 1][1], OL, w + 1); }
  for (let i = 0; i < sp.length - 1; i++) { const w = 3.6 - (i / sp.length) * 2.4; cizgi(g, sp[i][0], sp[i][1], sp[i + 1][0], sp[i + 1][1], i % 4 < 2 ? BY : ton(BY, -0.15), w); }
  for (let i = 0; i < sp.length - 1; i += 2) cizgi(g, sp[i][0] - 0.4, sp[i][1] - 0.5, sp[i + 1][0] - 0.4, sp[i + 1][1] - 0.5, 'rgba(255,248,225,0.5)', 0.35);
  for (const [x, y] of [[4, 32], [58, 33]]) { for (const [dx, h] of [[-0.8, 2.6], [0, 3.6], [0.8, 2.6]]) cizgi(g, x + dx, y + 1.4, x + dx * 1.6, y + 1.4 - h, '#7a9a4a', 0.5); }
}

// Ankara Keçisi: ipek gibi uzun ak tiftik bukleleri, geriye kıvrılan burgu boynuz, sakal
export function ankarakecisi(g) {
  const Y = '#f6f0dc', YK = '#d8ccb0', BY = '#a0703a';
  g.translate(0.4, 1.4);
  yerGolgesi(g, 32, 36.4, 24, 1.5, 0.3);
  for (const x of [23, 48]) { kapsul(g, x, 22, x - 0.4, 34, 1.5); boya(g, '#b8aa90', OL, 0.45); kutu(g, x - 1.5, 33.4, 2.6, 1.8, 0.5); boya(g, '#3a2a1c', OL, 0.3); }
  // gövde
  const gv = [16, 13, 24, 9.6, 36, 9.2, 48, 9.6, 55, 12.6, 56, 18, 53, 23, 40, 24, 28, 24, 18, 21];
  egri(g, gv); boya(g, dai(g, 34, 13, 2, 28, ['#ffffff', Y, YK]), OL, 0.65);
  // tiftik bukleleri: gövdeden sarkan uzun dalgalı lüleler (önden arkaya)
  const r = rnd(83);
  for (let i = 0; i < 16; i++) {
    const x = 18 + i * 2.5 + (r() - 0.5), y0 = 15 + Math.sin(i * 0.7) * 2, L = 8 + r() * 2.4, w = 1.8;
    g.beginPath(); g.moveTo(x - w, y0); g.bezierCurveTo(x - w - 1.4, y0 + L * 0.35, x + 0.6, y0 + L * 0.6, x - 0.8, y0 + L); g.quadraticCurveTo(x + 0.6, y0 + L + 0.6, x + 1, y0 + L - 0.6); g.bezierCurveTo(x + 2.4, y0 + L * 0.6, x + w - 0.4, y0 + L * 0.3, x + w, y0); g.closePath();
    boya(g, dog(g, 0, y0, 0, y0 + L, ['#ffffff', Y, YK]), 'rgba(90,70,40,0.55)', 0.3);
    g.beginPath(); g.moveTo(x, y0 + 1); g.bezierCurveTo(x - 0.8, y0 + L * 0.4, x + 0.8, y0 + L * 0.6, x - 0.2, y0 + L - 1); g.strokeStyle = 'rgba(170,160,130,0.55)'; g.lineWidth = 0.3; g.stroke();
  }
  kirp(g, gv, () => { for (let i = 0; i < 10; i++) { const x = 20 + i * 3.6; g.beginPath(); g.moveTo(x, 10); g.bezierCurveTo(x - 1.4, 12.6, x + 1.4, 13.6, x, 16); g.strokeStyle = 'rgba(170,160,130,0.5)'; g.lineWidth = 0.35; g.stroke(); } elips(g, 36, 10.6, 16, 1.4); g.fillStyle = 'rgba(255,255,255,0.6)'; g.fill(); });
  // yakın bacaklar
  for (const x of [26, 51]) {
    egri(g, [x - 2.6, 24, x + 2.6, 24, x + 1.8, 28, x + 1.3, 33.4, x - 1.3, 33.4, x - 1.8, 28]); boya(g, govdeBoya(g, x - 3, x + 3, '#e8dcc4'), OL, 0.5);
    kutu(g, x - 1.6, 33, 3, 1.9, 0.6); boya(g, '#3a2a1c', OL, 0.3);
  }
  // boyun bukleleri ve baş
  for (const [x, y, L] of [[14, 13, 9], [16.6, 14, 10], [12, 14, 7.6]]) { g.beginPath(); g.moveTo(x - 1.4, y); g.bezierCurveTo(x - 2.4, y + L * 0.4, x + 1.2, y + L * 0.6, x - 0.6, y + L); g.bezierCurveTo(x + 2, y + L * 0.7, x + 1.2, y + L * 0.3, x + 1.6, y); g.closePath(); boya(g, dog(g, 0, y, 0, y + L, ['#ffffff', Y, YK]), OL, 0.35); }
  const bs = [1.4, 11, 4, 7, 9, 5, 14, 6, 16.4, 10, 14, 14, 7, 14.6, 2.6, 13.6];
  egri(g, bs); boya(g, dai(g, 9, 7.6, 0.4, 9, ['#ffffff', Y, YK]), OL, 0.55);
  // sakal
  g.beginPath(); g.moveTo(4.6, 13.6); g.quadraticCurveTo(4, 18, 6, 20); g.quadraticCurveTo(7, 17, 8, 14.2); g.closePath(); boya(g, dog(g, 0, 13.6, 0, 20, [Y, YK]), OL, 0.35);
  // sarkık kulak
  g.beginPath(); g.moveTo(12.6, 8); g.quadraticCurveTo(17, 9, 18, 13); g.quadraticCurveTo(15, 12.4, 13, 10); g.closePath(); boya(g, dog(g, 12, 0, 18, 0, [Y, YK]), OL, 0.4);
  elips(g, 1.8, 11, 0.8, 0.6); boya(g, '#7a5a4a', null);
  goz(g, 8.6, 8.4, 1.05, '#c8901a', -0.5); cizgi(g, 7.4, 8.3, 9.8, 8.5, 'rgba(30,19,11,0.7)', 0.4);
  // burgu boynuzlar (geriye ve yana)
  for (const [dx, a] of [[1.4, 0.7], [0, 1]]) {
    g.globalAlpha = a; const x = 10.6 + dx;
    const yol = () => { g.beginPath(); g.moveTo(x, 5.6); g.bezierCurveTo(x + 3, 1.4, x + 7, 0.4, x + 9.4, 2.6); };
    yol(); g.strokeStyle = OL; g.lineWidth = 2.4; g.lineCap = 'round'; g.stroke(); yol(); g.strokeStyle = BY; g.lineWidth = 1.5; g.stroke();
    for (const t of [0.2, 0.4, 0.6, 0.8]) { const bx = x + 9.4 * t, by = 5.6 - 4.4 * Math.sin(t * Math.PI * 0.75); cizgi(g, bx - 0.4, by - 0.6, bx + 0.5, by + 0.6, 'rgba(60,30,10,0.6)', 0.35); }
    g.globalAlpha = 1;
  }
}

/* ---------------- Sarlık — 60×39, sola bakar: bozkır dağ öküzü (yak); yere sarkan uzun kara kıl, ak burun, boynuz ---------------- */
export function sarlik(g) {
  const A = '#5a3a20', AA = '#7a5230', K = '#2a1a0c', BY = '#e8dcc0';
  g.translate(0.4, 0.4);
  yerGolgesi(g, 32, 37.4, 26, 1.6, 0.32);
  // kar ve dağ otu
  for (const [x, y, r] of [[4, 36.6, 2.4], [57, 36.4, 2]]) { elips(g, x, y, r, r * 0.4); g.fillStyle = '#ffffff'; g.fill(); }
  // gövde (omuzda hörgüç)
  const gv = [14, 12, 20, 5.6, 28, 5, 38, 7.4, 50, 8.6, 56, 12, 56.6, 20, 52, 26, 30, 27, 16, 24];
  egri(g, gv); boya(g, dai(g, 26, 9, 2, 32, [ton(AA, 0.15), AA, A, K]), OL, 0.7);
  kirp(g, gv, () => { kurkCiz(g, 14, 5, 58, 28, 'rgba(20,10,4,0.45)', 2, 2.4, 0.2, 51); elips(g, 28, 7, 10, 1.6, 0.05); g.fillStyle = 'rgba(255,230,190,0.25)'; g.fill(); });
  // sarkan kıl eteği (karından yere yakın)
  const r = rnd(97);
  for (let i = 0; i < 20; i++) { const x = 15 + i * 2.1, y0 = 20 + Math.sin(i * 0.5) * 1.6, L = 9 + r() * 3.4;
    g.beginPath(); g.moveTo(x - 1.4, y0); g.quadraticCurveTo(x - 1.2, y0 + L * 0.7, x + (r() - 0.5) * 1.6, y0 + L); g.quadraticCurveTo(x + 1.2, y0 + L * 0.6, x + 1.4, y0); g.closePath();
    boya(g, dog(g, 0, y0, 0, y0 + L, [A, K]), OL, 0.35); }
  // ayaklar (kılın altından görünen toynaklar)
  for (const x of [20, 27, 46, 53]) { kutu(g, x - 1.6, 34.6, 3.4, 2, 0.6); boya(g, '#1a120a', OL, 0.3); }
  // kuyruk (at kuyruğu gibi gür)
  g.beginPath(); g.moveTo(55.6, 12); g.quadraticCurveTo(60, 18, 58.6, 28); g.quadraticCurveTo(57, 24, 55, 20); g.closePath(); boya(g, dog(g, 0, 12, 0, 28, [A, K]), OL, 0.4);
  // baş (alçak, geniş)
  const bs = [2, 16.6, 3, 11.4, 8, 8.6, 14, 9.4, 17, 14, 15, 19.6, 8, 21, 3.2, 20];
  egri(g, bs); boya(g, dai(g, 9, 12, 0.4, 10, [AA, A, K]), OL, 0.6);
  kirp(g, bs, () => { kurkCiz(g, 2, 8, 18, 22, 'rgba(20,10,4,0.4)', 1.6, 1.4, 0.2, 13); elips(g, 3.4, 18, 3, 2.6); g.fillStyle = '#e8e0d0'; g.fill(); });   // ak burun
  // alın perçemi
  for (let i = 0; i < 5; i++) { const x = 7 + i * 1.6; g.beginPath(); g.moveTo(x, 9); g.quadraticCurveTo(x - 0.6, 12, x - 1.6, 13.4); g.strokeStyle = K; g.lineWidth = 0.8; g.stroke(); }
  // boynuzlar (yana açılıp yukarı kıvrılır)
  for (const [dx, a] of [[2, 0.7], [0, 1]]) {
    g.globalAlpha = a; const yol = () => { g.beginPath(); g.moveTo(11 + dx, 9.4); g.quadraticCurveTo(15 + dx, 7.6, 15.6 + dx, 3.6); g.quadraticCurveTo(15.4 + dx, 2, 14 + dx, 1.4); };
    yol(); g.strokeStyle = OL; g.lineWidth = 2.6; g.lineCap = 'round'; g.stroke(); yol(); g.strokeStyle = dog(g, 0, 9, 0, 1, [BY, '#fffaf0', '#5a4a3a']); g.lineWidth = 1.6; g.stroke();
    g.globalAlpha = 1;
  }
  elips(g, 2.2, 17, 0.7, 0.9); boya(g, '#3a2a20', null);
  goz(g, 8, 14, 1.1, '#3a2010', -0.6);
  for (const [x, y] of [[36, 2], [46, 4], [24, 1.4]]) { daire(g, x, y, 0.45); g.fillStyle = '#ffffff'; g.fill(); }   // kar taneleri
}

/* ---------------- Van Gölü Canavarı — 66×33, sola bakar: koyu yeşil uzun boyun, sırt tümsekleri, sodalı gölün dalgaları ---------------- */
export function vancanavari(g) {
  const Y = '#1f3a3a', YA = '#2f5a52', YAA = '#4a7a6a', Z = '#e04a3a';
  hale(g, 33, 20, 30, '#8acfd8', 0.25);
  // göl (arka su)
  elips(g, 33, 27.4, 32.6, 5.4); g.fillStyle = dog(g, 0, 22, 0, 33, ['#7ac0e0', '#3a7aaa', '#1a4a7a']); g.fill(); g.strokeStyle = 'rgba(30,19,11,0.5)'; g.lineWidth = 0.4; g.stroke();
  // uzakta Süphan dağı silueti (Van'ın simgesi)
  g.beginPath(); g.moveTo(36, 22); g.lineTo(46, 13); g.lineTo(49, 14.4); g.lineTo(58, 22); g.closePath(); g.fillStyle = 'rgba(120,140,170,0.45)'; g.fill();
  g.beginPath(); g.moveTo(44.4, 14.6); g.lineTo(46, 13); g.lineTo(49, 14.4); g.lineTo(47.6, 15.6); g.lineTo(46.4, 14.8); g.closePath(); g.fillStyle = 'rgba(255,255,255,0.7)'; g.fill();
  // sırt tümsekleri (yay gibi sudan çıkar)
  const tumsek = (x, w, h) => {
    g.beginPath(); g.moveTo(x - w, 24.6); g.quadraticCurveTo(x - w * 0.8, 24.6 - h, x, 24.6 - h); g.quadraticCurveTo(x + w * 0.8, 24.6 - h, x + w, 24.6); g.closePath();
    boya(g, dog(g, 0, 24.6 - h, 0, 24.6, [YAA, YA, Y]), OL, 0.55);
    for (let i = -1; i <= 1; i++) { cokgen(g, [x + i * w * 0.45 - 0.9, 24.6 - h + 0.6 + Math.abs(i) * h * 0.25, x + i * w * 0.45, 24.6 - h - 1.6 + Math.abs(i) * h * 0.25, x + i * w * 0.45 + 0.9, 24.6 - h + 0.6 + Math.abs(i) * h * 0.25]); boya(g, Z, OL, 0.3); }   // kızıl sırt dikenleri
    elips(g, x - w * 0.2, 24.6 - h * 0.7, w * 0.4, h * 0.14); g.fillStyle = 'rgba(200,240,230,0.4)'; g.fill();
  };
  tumsek(56, 5, 5.6); tumsek(42, 6.4, 7.4); tumsek(30, 5.4, 6);
  // uzun boyun (S kıvrımı) ve baş
  g.beginPath(); g.moveTo(14, 25); g.bezierCurveTo(11, 18, 8, 12, 10.6, 7); g.lineTo(15.6, 7.6); g.bezierCurveTo(14, 12, 17, 18, 21, 25); g.closePath();
  boya(g, dog(g, 9, 0, 21, 0, [YAA, YA, Y]), OL, 0.6);
  g.save(); g.beginPath(); g.moveTo(14, 25); g.bezierCurveTo(11, 18, 8, 12, 10.6, 7); g.lineTo(15.6, 7.6); g.bezierCurveTo(14, 12, 17, 18, 21, 25); g.closePath(); g.clip();
  for (let y = 9; y < 25; y += 1.8) { g.beginPath(); g.moveTo(9, y); g.quadraticCurveTo(13, y + 0.8, 20, y); g.strokeStyle = 'rgba(10,30,30,0.35)'; g.lineWidth = 0.35; g.stroke(); }   // pul halkaları
  g.restore();
  for (const [x, y] of [[15, 9.6], [15.6, 13], [17, 16.6], [19, 20]]) { cokgen(g, [x - 0.4, y - 0.8, x + 1.8, y, x - 0.4, y + 0.8]); boya(g, Z, OL, 0.3); }
  const bs = [2.4, 6.4, 5, 3, 11, 1.6, 16.6, 3.6, 17, 7.6, 13, 9.4, 6, 9.2, 2.6, 8.4];
  egri(g, bs); boya(g, dai(g, 10, 4, 0.4, 9, [YAA, YA, Y]), OL, 0.55);
  kirp(g, bs, () => { elips(g, 10, 2.8, 4, 0.9); g.fillStyle = 'rgba(200,240,230,0.35)'; g.fill(); });
  // kızıl yanak yüzgeci, göz, burun
  g.beginPath(); g.moveTo(14.6, 4.6); g.quadraticCurveTo(19, 1, 20, 4.6); g.quadraticCurveTo(18, 5.6, 15.6, 7.4); g.closePath(); boya(g, dog(g, 14, 0, 20, 0, [Z, ton(Z, -0.3)]), OL, 0.4);
  hale(g, 9.6, 4.4, 2.6, '#ffd060', 0.5); goz(g, 9.6, 4.4, 1.3, '#d8a020', -0.6);
  elips(g, 3, 6, 0.6, 0.45); g.fillStyle = OL; g.fill();
  g.beginPath(); g.moveTo(2.8, 7.8); g.quadraticCurveTo(6, 8.8, 9.4, 8); g.strokeStyle = '#0e2020'; g.lineWidth = 0.45; g.stroke();
  // ön su: dalgalar, köpük (boynu ve tümsekleri sarar)
  for (const [x, w] of [[17.6, 6], [30, 7], [42, 8], [56, 7]]) { elips(g, x, 24.8, w, 1.3); g.fillStyle = 'rgba(230,248,255,0.75)'; g.fill(); }
  for (const [x, y, w] of [[8, 27, 5], [26, 28.6, 6], [48, 28, 6], [60, 30.4, 4], [36, 31.4, 5]]) dalga(g, x, y, w, 0.6);
  for (const [x, y] of [[6, 22], [22, 22.4], [50, 21.6]]) { daire(g, x, y, 0.5); g.fillStyle = 'rgba(255,255,255,0.8)'; g.fill(); }
}

/* ---------------- Zümrüdüanka ve Hüma — kuş gövdesi (Kurt Yolu) ve kendi tüyleri ---------------- */
function uzunKuyruk(g, cx, y, renkler, n = 5, L = 14, gozlu = true) {
  for (let i = 0; i < n; i++) {
    const a = Math.PI / 2 + (i - (n - 1) / 2) * 0.26, x1 = cx + Math.cos(a) * L, y1 = y + Math.sin(a) * L * 0.9;
    g.beginPath(); g.moveTo(cx - 1, y); g.quadraticCurveTo((cx + x1) / 2 - 1.6, (y + y1) / 2, x1, y1); g.quadraticCurveTo((cx + x1) / 2 + 1.6, (y + y1) / 2, cx + 1, y); g.closePath();
    boya(g, dog(g, 0, y, 0, y1, renkler), OL, 0.4);
    if (gozlu) { elips(g, x1 - Math.cos(a) * 2.4, y1 - Math.sin(a) * 2.4, 1, 1.4, a - Math.PI / 2); boya(g, dai(g, x1 - Math.cos(a) * 2.4, y1 - Math.sin(a) * 2.4, 0, 1.4, ['#fff6c0', '#2a8a5a', '#14503a']), null); }   // tüy gözü
  }
}
export function anka(g) {
  const cx = 24;
  hale(g, cx, 16, 24, '#7ae0a0', 0.35);
  // alev-zümrüt kuyruk (arkada, aşağı yelpaze)
  uzunKuyruk(g, cx, 18, ['#2a8a5a', '#e0a020', '#e04a2a'], 5, 17);
  g.save(); g.translate(cx, 0); g.scale(48 / 42, 1); g.translate(-21, 0);
  kusHD(g, { ...KUS_P.bozdogan, ana: '#2a8a5a', acik: '#5ac88a', koyu: '#14503a', gogus: '#f6c04a', bas: '#3aa06a', goz: '#e04a2a', ayak: '#e0a83a', hale: '120,230,160', benek: 'rgba(255,220,120,0.55)', yanak: '#e04a2a', kuyrukBant: '#e0602a' });
  g.restore();
  // alev taç (üç tüy)
  for (const [dx, h] of [[-2, 4.4], [0, 6], [2, 4.4]]) alev(g, cx + dx, 6.2, h, 1.1, dx * 0.4);
  // kanat uçlarında kıvılcım ve zümrüt zerreler
  for (const [x, y, r, k] of [[2, 3, 0.55, '#ffb040'], [46, 3, 0.55, '#ffb040'], [6, 30, 0.4, '#7ae0a0'], [42, 30, 0.4, '#7ae0a0'], [24, 1, 0.4, '#fff0a0']]) kivilcim(g, x, y, r, k);
}
export function huma(g) {
  const cx = 21;
  // güneş ışınları (devlet kuşu: gölgesi düştüğü yere baht getirir)
  g.save(); g.globalAlpha = 0.5;
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + 0.13; g.beginPath(); g.moveTo(cx + Math.cos(a) * 6, 13 + Math.sin(a) * 6); g.lineTo(cx + Math.cos(a - 0.08) * 22, 13 + Math.sin(a - 0.08) * 22); g.lineTo(cx + Math.cos(a + 0.08) * 22, 13 + Math.sin(a + 0.08) * 22); g.closePath(); g.fillStyle = 'rgba(255,230,140,0.45)'; g.fill(); }
  g.restore();
  hale(g, cx, 13, 18, '#ffe080', 0.5);
  uzunKuyruk(g, cx, 16, ['#f6d37a', '#ffffff', '#e0a83a'], 3, 12, false);
  g.save(); g.scale(1, 30 / 36);
  kusHD(g, { ...KUS_P.karakus, ana: '#e0a83a', acik: '#f6d37a', koyu: '#a8701a', gogus: '#ffffff', bas: '#f6d37a', goz: '#a8322a', ayak: '#e0a83a', hale: '255,220,120' });
  g.restore();
  // başında ak tüy sorgucu
  g.beginPath(); g.moveTo(cx, 6); g.quadraticCurveTo(cx + 3, 1, cx + 5.6, 0.6); g.quadraticCurveTo(cx + 3, 3, cx + 1, 6.4); g.closePath(); boya(g, dog(g, cx, 0, cx + 6, 6, ['#ffffff', '#f0e6c8']), OL, 0.35);
  for (const [x, y, r] of [[3, 3, 0.5], [39, 3, 0.5], [6, 26, 0.4], [36, 26, 0.4]]) kivilcim(g, x, y, r, '#fff0a0');
}

/* ---------------- Tuğrul — 54×36, önden: ulu yırtıcı; altın-kahve kanat, ak göğüs, başında tuğ ---------------- */
export function tugrul(g) {
  const cx = 27;
  hale(g, cx, 16, 26, '#ffd890', 0.3);
  g.save(); g.translate(cx, 0); g.scale(54 / 42, 1); g.translate(-21, 0);
  kusHD(g, { ...KUS_P.bozdogan, ana: '#c8902a', acik: '#e8b850', koyu: '#6a4414', gogus: '#f3e6c8', bas: '#d8a040', goz: '#f6c04a', ayak: '#e0b048', hale: '255,210,120', benek: 'rgba(90,50,10,0.5)', yanak: '#6a4414', kuyrukBant: '#6a4414' });
  g.restore();
  // başta tuğ: at kılı püskülü gibi üç kara tüy, altın halka
  for (const [dx, a] of [[-1.4, -0.35], [0, 0], [1.4, 0.35]]) { g.save(); g.translate(cx, 5.4); g.rotate(a); g.beginPath(); g.moveTo(-0.7, 0); g.quadraticCurveTo(-1.2, -3, 0, -5.4); g.quadraticCurveTo(1.2, -3, 0.7, 0); g.closePath(); boya(g, dog(g, 0, 0, 0, -5.4, ['#3a2414', '#1a120a']), OL, 0.3); g.restore(); }
  daire(g, cx, 5.4, 0.9); boya(g, dai(g, cx - 0.3, 5.1, 0, 1, ['#fff0a0', '#c89a2a']), OL, 0.3);
  for (const [x, y, r] of [[3, 4, 0.5], [51, 4, 0.5], [8, 31, 0.4], [46, 31, 0.4]]) kivilcim(g, x, y, r, '#ffe08a');
}

/* ---------------- Taşkanat — 48×30, önden: taş kanatlı kadim uçar; mor-boz kaya pulları, ak gaga, ibik ---------------- */
export function taskanat(g, P = { ana: '#8a7a96', acik: '#b8a8c4', ak: '#e9e6dc' }) {
  const { ana, acik, ak } = P, koyu = ton(ana, -0.35), cx = 24;
  hale(g, cx, 14, 22, '#c8b8e0', 0.3);
  // kanatlar: parmak kemikleri arasında gerili zar, taş pulla kaplı ön kenar
  for (const s of [-1, 1]) {
    const k = [cx + s * 3, 10, cx + s * 10, 4, cx + s * 18, 1.6, cx + s * 23.4, 1, cx + s * 21, 7, cx + s * 18.6, 12.6, cx + s * 14, 11.4, cx + s * 11, 15.6, cx + s * 7, 13.6, cx + s * 4, 18];
    cokgen(g, k); boya(g, dog(g, cx, 0, cx + s * 24, 0, [acik, ana, koyu]), OL, 0.55);
    g.save(); cokgen(g, k); g.clip();
    for (const [x1, y1] of [[18, 12.6], [14, 11.4], [11, 15.6]]) cizgi(g, cx + s * 6, 8, cx + s * x1, y1, `rgba(${rgb(ton(ana, -0.5))},0.6)`, 0.45);   // kanat kemikleri
    for (let i = 0; i < 9; i++) { const t = i / 8, x = cx + s * (4 + t * 19), y = 9.4 - t * 8 + 1.4; elips(g, x, y, 1.5, 1, s * -0.35); boya(g, dai(g, x - 0.3, y - 0.3, 0, 1.6, [ton(acik, 0.25), acik, ana]), 'rgba(30,19,11,0.6)', 0.3); }   // taş pullar
    g.restore();
    daire(g, cx + s * 23.4, 1.6, 0.8); boya(g, ak, OL, 0.35);   // kanat ucu pençesi
  }
  // gövde
  const gv = [cx - 4.6, 12, cx, 8.4, cx + 4.6, 12, cx + 4, 20, cx, 23.6, cx - 4, 20];
  egri(g, gv); boya(g, dai(g, cx - 1.4, 12, 0.5, 11, [acik, ana, koyu]), OL, 0.6);
  kirp(g, gv, () => { for (let y = 13; y < 23; y += 2) { g.beginPath(); g.moveTo(cx - 3, y); g.quadraticCurveTo(cx, y + 1, cx + 3, y); g.strokeStyle = 'rgba(40,30,50,0.4)'; g.lineWidth = 0.35; g.stroke(); } });
  // bacaklar ve pençeler
  for (const s of [-1, 1]) { cizgi(g, cx + s * 2, 21.6, cx + s * 4, 26.4, koyu, 1); for (const d of [-0.8, 0, 0.8]) cizgi(g, cx + s * 4, 26.4, cx + s * 4 + d * 1.4, 28, ak, 0.5); }
  // kısa sert kuyruk
  cokgen(g, [cx - 1, 22.6, cx + 1, 22.6, cx, 28.6]); boya(g, koyu, OL, 0.4);
  // baş: uzun sivri gaga sağa, arkaya ibik
  g.beginPath(); g.moveTo(cx - 3, 8); g.quadraticCurveTo(cx - 9, 3, cx - 10.4, 2.4); g.quadraticCurveTo(cx - 7, 5.6, cx - 2, 10); g.closePath(); boya(g, dog(g, cx - 10, 0, cx, 0, [koyu, ana]), OL, 0.45);   // ibik
  elips(g, cx, 6.6, 3.6, 3.2); boya(g, dai(g, cx - 1, 5.6, 0.4, 4, [acik, ana, koyu]), OL, 0.55);
  g.beginPath(); g.moveTo(cx + 2.6, 5.4); g.lineTo(cx + 11, 6.6); g.lineTo(cx + 2.6, 8.6); g.closePath(); boya(g, dog(g, 0, 5.4, 0, 8.6, ['#ffffff', ak, '#b8b0a0']), OL, 0.45);
  cizgi(g, cx + 3, 7.2, cx + 9.6, 6.9, 'rgba(30,19,11,0.6)', 0.35);
  for (const x of [cx + 4.4, cx + 6, cx + 7.6]) cizgi(g, x, 7.2, x + 0.2, 8, '#ffffff', 0.35);   // diş sırası
  hale(g, cx + 0.6, 5.6, 2.4, '#e0d0ff', 0.5); goz(g, cx + 0.6, 5.6, 1.2, '#a8322a', 0.5);
  for (const [x, y] of [[cx - 16, 20], [cx + 17, 22], [cx - 6, 27], [cx + 9, 26]]) { cokgen(g, [x, y - 0.7, x + 0.8, y, x, y + 0.7, x - 0.8, y]); boya(g, ton(ana, 0.2), OL, 0.25); }   // düşen taş kırıntısı
}

/* ---------------- Pulcuk / Kaya Kabuk — 36×33, önden: sarmal taş kabuklu kadim deniz canlısı; kabuğun altından dokunaçlar ---------------- */
export function pulcuk(g, P = { kabuk: '#c8a060', koyu: '#7a5a2e', govde: '#3f7fb5', goz: '#2a1408', kaya: false }) {
  const cx = 18, { kabuk, koyu, govde } = P;
  hale(g, cx, 18, 16, P.kaya ? '#a0a8c0' : '#8ad0ff', 0.3);
  yerGolgesi(g, cx, 31.6, 13, 1.4, 0.3);
  // dokunaçlar (altta, kıvrık)
  for (let i = 0; i < 6; i++) {
    const x = cx - 10 + i * 4, s = i < 3 ? -1 : 1;
    g.beginPath(); g.moveTo(x, 22); g.quadraticCurveTo(x + s * 0.6, 28, x + s * 2.4, 30); g.quadraticCurveTo(x + s * 3.6, 30.6, x + s * 3.2, 29.2);
    g.strokeStyle = OL; g.lineWidth = 2.6; g.lineCap = 'round'; g.stroke(); g.strokeStyle = govde; g.lineWidth = 1.7; g.stroke();
    for (const t of [0.4, 0.7]) { daire(g, x + s * t * 2, 22 + t * 7, 0.35); g.fillStyle = ton(govde, 0.4); g.fill(); }   // vantuz
  }
  // gövde (kabuğun ağzından çıkan yumuşak beden)
  elips(g, cx, 22, 11.6, 4.6); boya(g, dog(g, 0, 17, 0, 27, [ton(govde, 0.3), govde, ton(govde, -0.3)]), OL, 0.55);
  // sarmal kabuk (ammonit): logaritmik sarmal, bölmeli
  const KX = cx, KY = 11.6;
  daire(g, KX, KY, 11); boya(g, dai(g, KX - 3, KY - 4, 1, 12, [ton(kabuk, 0.3), kabuk, koyu]), OL, 0.65);
  g.save(); daire(g, KX, KY, 11); g.clip();
  // sarmal çizgi
  g.beginPath(); for (let i = 0; i <= 120; i++) { const a = i / 120 * Math.PI * 5.2, r = 10.6 * Math.exp(-a * 0.16); const x = KX + Math.cos(a + 1) * r, y = KY + Math.sin(a + 1) * r; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.strokeStyle = OL; g.lineWidth = 0.65; g.stroke();
  // bölme çizgileri (dış turda)
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2 + 1, r1 = 10.6, r2 = 10.6 * Math.exp(-Math.PI * 2 * 0.16); g.beginPath(); g.moveTo(KX + Math.cos(a) * r1, KY + Math.sin(a) * r1); g.quadraticCurveTo(KX + Math.cos(a + 0.12) * (r1 + r2) / 2, KY + Math.sin(a + 0.12) * (r1 + r2) / 2, KX + Math.cos(a) * r2, KY + Math.sin(a) * r2); g.strokeStyle = `rgba(${rgb(ton(koyu, -0.3))},0.6)`; g.lineWidth = 0.4; g.stroke(); }
  elips(g, KX - 4, KY - 5, 4, 2, -0.6); g.fillStyle = 'rgba(255,250,230,0.4)'; g.fill();
  if (P.kaya) { for (const [x, y, r] of [[KX + 5, KY + 2, 1.6], [KX - 6, KY + 4, 1.2], [KX + 2, KY - 7, 1.1]]) { elips(g, x, y, r, r * 0.7, 0.4); boya(g, '#6a6a74', 'rgba(30,19,11,0.6)', 0.3); } }   // kabuğa yapışmış kaya
  g.restore();
  // gözler (kabuğun ağzından bakar) — kaya kabukta kızıl tek göz parıltısı
  if (P.kaya) { hale(g, cx, 19.6, 3, '#ff6a4a', 0.6); elips(g, cx, 19.6, 2.4, 1.3); boya(g, dai(g, cx, 19.4, 0, 2.4, ['#ffe0c0', '#e04a3a', '#7a1a10']), OL, 0.4); }
  else for (const s of [-1, 1]) goz(g, cx + s * 3.4, 19.4, 1.5, P.goz, 0);
  for (const [x, y] of [[3, 6], [33, 8], [4, 22]]) { daire(g, x, y, 0.8); g.fillStyle = 'rgba(190,225,250,0.3)'; g.fill(); g.strokeStyle = 'rgba(220,240,255,0.9)'; g.lineWidth = 0.3; g.stroke(); }   // kabarcık
}

/* ---------------- Alaz Kurt — 81×39, sola bakar: kurt gövdesi (kadro.js), közleşmiş kara post, sırtında alev ---------------- */
export function alazkurt(g) {
  hale(g, 40, 22, 38, '#ff7a3a', 0.28);
  K.kurt(g, { sirt: '#2b2b33', acik: '#45454f', ak: '#e0602a', koyu: '#16161c', goz: '#f6b04a' });
  // yele ve sırt boyunca alev dilleri
  for (const [x, y, h, e] of [[15, 9, 5, -1], [18.6, 8.6, 6.4, -0.8], [22, 10, 5.6, -0.6], [28, 10.6, 4.4, -0.4], [34, 10.6, 3.8, -0.4], [40, 11, 3.6, -0.3], [46, 11.4, 3.4, -0.3], [52, 11.6, 3.2, -0.2], [58, 11.4, 3, -0.2]]) alev(g, x, y + 0.6, h, 1.4, e);
  // kuyruk ucunda alev
  alev(g, 77.6, 31.4, 5, 1.6, 0.6);
  // göz akkoru
  hale(g, 11.3, 11.3, 2.6, '#ffb040', 0.7);
  // kor zerreleri
  for (const [x, y, r] of [[10, 3, 0.45], [26, 3.4, 0.4], [44, 4, 0.4], [60, 5, 0.35], [72, 8, 0.4], [36, 34, 0.3], [6, 26, 0.35]]) kivilcim(g, x, y, r, '#ff9a3a');
  // ayak izinde kızıl kor
  for (const x of [21.4, 64.2]) { elips(g, x, 38, 3, 0.7); g.fillStyle = 'rgba(255,120,50,0.5)'; g.fill(); }
}

const SON = {
  hudhud, bozbaykus, kocbasi, ankarakecisi, sarlik, vancanavari, anka, huma, tugrul, taskanat, pulcuk, alazkurt,
  yagiz: (g) => uluAt(g, { govde: '#6a3a20', yele: '#f6b04a', nal: '#2a1408', kilim: '#a8322a', kenar: '#f6d37a', hale: null, kivilcim: '#ffb040' }),
  kirat: (g) => uluAt(g, { govde: '#c8c8c0', yele: '#e0602a', nal: '#5a5a5a', kilim: '#2a4a8a', kenar: '#f6d37a', hale: '#ffe8a0', kivilcim: '#fff0b0' }),
  kayakabuk: (g) => pulcuk(g, { kabuk: '#8d8d86', koyu: '#45454f', govde: '#2a5a8a', goz: '#e04a3a', kaya: true }),
};
const ucte = (ciz) => (g) => { g.scale(1 / 3, 1 / 3); ciz(g); };
for (const [id, f] of Object.entries(SON)) hdKaydet('y_' + id, ucte(f));
