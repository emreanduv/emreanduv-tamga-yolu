// Tamga Yolu 2D — İdil/su kıyısı ve gök iyeleri HD (Çizim planı B3).
// Balıkçık, Hamsi, İnci Kefali, Alabalık, Mersin (aynı balık kalıbı, her biri kendi çizimiyle), İdil Ejderi, Yunus;
// Şimşekçik, Yıldırım İyesi, Bulutçuk. Kutular eski piksel kalıbının 3 katı; yön eski kalıpla aynı (balıklar sola bakar).
import { OL, ton, daire, elips, kutu, cokgen, egri, boya, dog, dai, cizgi, goz } from './kalem.js';
import { hdKaydet } from '../netlik.js';

const rgb = (h) => `${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)}`;
// Hale: aynı rengin saydamına söner (GELISIM G42)
const hale = (g, x, y, r, renk, a = 0.55) => { daire(g, x, y, r); g.fillStyle = dai(g, x, y, 0, r, [`rgba(${rgb(renk)},${a})`, `rgba(${rgb(renk)},${a * 0.35})`, `rgba(${rgb(renk)},0)`]); g.fill(); };
const kivilcim = (g, x, y, r, renk = '#ffd27a') => { hale(g, x, y, r * 2.6, renk, 0.5); daire(g, x, y, r); g.fillStyle = '#fff6d8'; g.fill(); };
const kabarcik = (g, x, y, r) => { daire(g, x, y, r); g.fillStyle = 'rgba(190,225,250,0.25)'; g.fill(); g.strokeStyle = 'rgba(220,240,255,0.9)'; g.lineWidth = 0.3; g.stroke(); daire(g, x - r * 0.35, y - r * 0.35, r * 0.28); g.fillStyle = '#fff'; g.fill(); };
const damla = (g, x, y, s = 1, a = 0.85) => { g.beginPath(); g.moveTo(x, y - 1.1 * s); g.quadraticCurveTo(x + 0.8 * s, y + 0.2 * s, x, y + 0.7 * s); g.quadraticCurveTo(x - 0.8 * s, y + 0.2 * s, x, y - 1.1 * s); g.fillStyle = `rgba(150,200,240,${a})`; g.fill(); daire(g, x - 0.2 * s, y, 0.2 * s); g.fillStyle = '#fff'; g.fill(); };
const dalga = (g, x, y, w, a = 0.6) => { for (const [d, k] of [[0, a], [1.6, a * 0.6]]) { g.beginPath(); g.moveTo(x - w + d, y + d * 0.5); g.quadraticCurveTo(x - w / 2, y - 1.2 + d * 0.5, x, y + d * 0.5); g.quadraticCurveTo(x + w / 2, y + 1.2 + d * 0.5, x + w - d, y + d * 0.5); g.strokeStyle = `rgba(110,170,220,${k})`; g.lineWidth = 0.6; g.stroke(); } };
// Şimşek: kırık çizgi, dışta sarı ışık, içte ak öz
function simsek(g, p, w = 1, renk = '#ffe066') {
  const yol = () => { g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); };
  g.lineJoin = 'miter'; g.lineCap = 'round';
  yol(); g.strokeStyle = `rgba(${rgb(renk)},0.28)`; g.lineWidth = w * 3.2; g.stroke();
  yol(); g.strokeStyle = OL; g.lineWidth = w * 1.5; g.stroke();
  yol(); g.strokeStyle = renk; g.lineWidth = w; g.stroke();
  yol(); g.strokeStyle = '#fffbe8'; g.lineWidth = w * 0.4; g.stroke();
  g.lineJoin = 'round';
}

/* ---------------- Balıklar: 39×24, sola bakar ---------------- */
// Gövde: h ile inceltilir (hamsi ince, balıkçık tombul)
const govde = (h, bas = 3) => { const Y = (y) => 12 + (y - 12) * h; return [bas, Y(12), 7, Y(5.4), 16, Y(3.6), 25, Y(5.4), 30.4, Y(10.2), 30.4, Y(13.8), 25, Y(18.6), 16, Y(20.4), 7, Y(18.6)]; };
function kuyruk(g, h, renk, catal = 0.5) {
  const ust = 12 - 8.4 * h, alt = 12 + 8.4 * h;
  g.beginPath(); g.moveTo(29, 11); g.quadraticCurveTo(33, ust + 2, 37.8, ust); g.quadraticCurveTo(36.4 - catal * 2, 12, 37.8, alt); g.quadraticCurveTo(33, alt - 2, 29, 13); g.closePath();
  boya(g, dog(g, 29, 0, 38, 0, [ton(renk, -0.15), renk, ton(renk, 0.25)]), OL, 0.5);
  g.strokeStyle = `rgba(${rgb(ton(renk, -0.45))},0.55)`; g.lineWidth = 0.3;
  for (let i = 0; i < 7; i++) { const t = i / 6, y = ust + 1 + (alt - ust - 2) * t; g.beginPath(); g.moveTo(30, 12); g.quadraticCurveTo(33.5, 12 + (y - 12) * 0.7, 37, y); g.stroke(); }
}
function yuzgec(g, pts, renk, isin = 4) {
  egri(g, pts); boya(g, dog(g, 0, Math.min(pts[1], pts[pts.length - 1]), 0, Math.max(pts[1], pts[3]), [ton(renk, 0.2), renk, ton(renk, -0.2)]), OL, 0.4);
  g.save(); egri(g, pts); g.clip(); g.strokeStyle = `rgba(${rgb(ton(renk, -0.5))},0.5)`; g.lineWidth = 0.28;
  const [x0, y0] = [pts[0], pts[1]], xs = pts.filter((_, i) => i % 2 === 0);
  const x1 = Math.max(...xs), x2 = Math.min(...xs);
  for (let i = 0; i <= isin; i++) { const x = x2 + (x1 - x2) * (i / isin); g.beginPath(); g.moveTo((x0 + x) / 2, y0); g.lineTo(x, y0 + (pts[3] - y0) * 2.4); g.stroke(); }
  g.restore();
}
function pullar(g, kesim, renk, adim = 2.2, x0 = 8, x1 = 30, y0 = 2, y1 = 22) {
  g.save(); egri(g, kesim); g.clip(); g.strokeStyle = renk; g.lineWidth = 0.32;
  for (let x = x0, r = 0; x < x1; x += adim * 0.8, r++) for (let y = y0 + (r % 2) * adim * 0.5; y < y1; y += adim) { g.beginPath(); g.arc(x, y, adim * 0.62, -1.2, 1.2); g.stroke(); }
  g.restore();
}
// Ortak balık: P.sirt/ana/karin renkler; P.yz yüzgeç; P.h incelik; P.desen(g, kesim) ek desen
function balik(g, P) {
  const h = P.h ?? 1, gv = govde(h, P.bas ?? 3);
  kuyruk(g, h, P.yz, P.catal);
  // sırt ve karın yüzgeçleri
  yuzgec(g, [12, 12 - 7.6 * h, 16.6, 12 - 11.2 * h, 23.6, 12 - 7 * h, 18, 12 - 7.8 * h], P.yz, 5);
  yuzgec(g, [15, 12 + 7.8 * h, 17.6, 12 + 11 * h, 21.6, 12 + 7.4 * h], P.yz, 3);
  egri(g, gv); boya(g, dog(g, 0, 12 - 8.4 * h, 0, 12 + 8.4 * h, [ton(P.sirt, 0.1), P.sirt, P.ana, P.karin, ton(P.karin, -0.12)]), OL, 0.6);
  pullar(g, gv, P.pul ?? 'rgba(255,255,255,0.28)', P.adim ?? 2.2);
  g.save(); egri(g, gv); g.clip();
  if (P.desen) P.desen(g, h);
  elips(g, 16, 12 - 4.8 * h, 9, 1.4 * h, -0.05); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fill(); // sırt parıltısı
  g.restore();
  // solungaç kapağı
  g.beginPath(); g.moveTo(10.2, 12 - 5.4 * h); g.quadraticCurveTo(12.8, 12, 10.2, 12 + 5.6 * h); g.strokeStyle = `rgba(${rgb(ton(P.sirt, -0.5))},0.7)`; g.lineWidth = 0.5; g.stroke();
  g.beginPath(); g.moveTo(11, 12 - 4.6 * h); g.quadraticCurveTo(13.2, 12, 11, 12 + 4.6 * h); g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 0.3; g.stroke();
  // göğüs yüzgeci (yanda)
  yuzgec(g, [13, 12 + 1.6 * h, 18.4, 12 + 3 * h, 17.6, 12 + 5.8 * h], ton(P.yz, 0.1), 3);
}
const agiz = (g, x, y, acik = 0.9, renk = '#7a2a20') => { elips(g, x, y, 0.9, acik); boya(g, renk, OL, 0.4); };

/* Balıkçık — kızıl-altın sazancık, kocaman şaşkın göz, durmadan çırpınır; pullarının arasında saklı altın kıvılcım (sabredene sır) */
export function balikcik(g) {
  const U = '#e04a3a', z = '#f6d37a';
  for (const [x, y, s] of [[4, 2.6, 1], [1.6, 7, 0.8], [36, 21.6, 0.9], [33, 23, 0.6], [8.6, 22.4, 0.7]]) damla(g, x, y, s);
  balik(g, { sirt: ton(U, -0.15), ana: U, karin: z, yz: '#f08a3a', h: 1.05, catal: 0.2,
    desen: (g) => { elips(g, 17, 16.6, 10, 3.6); g.fillStyle = 'rgba(255,230,140,0.55)'; g.fill(); for (const [x, y] of [[20, 9], [24, 13.4]]) { elips(g, x, y, 2.2, 1.6); g.fillStyle = 'rgba(255,215,110,0.6)'; g.fill(); } } });
  goz(g, 7.4, 9.4, 2.3, '#3a2010', -0.5);
  g.beginPath(); g.moveTo(5.4, 6.4); g.quadraticCurveTo(7.4, 5.2, 9.4, 6.6); g.strokeStyle = OL; g.lineWidth = 0.5; g.stroke(); // şaşkın kaş
  agiz(g, 3.4, 12.4, 1.2);
  elips(g, 7, 13.6, 1.3, 0.7); g.fillStyle = 'rgba(255,150,130,0.55)'; g.fill();
  // çırpınma çizgileri
  for (const [x, y, x2, y2] of [[33, 2, 36, 0.6], [34.6, 5, 38, 4], [31, 23, 34, 22.4]]) cizgi(g, x, y, x2, y2, 'rgba(30,19,11,0.45)', 0.35);
  // saklı sır: tek altın pul
  kivilcim(g, 22.4, 10.4, 0.5, '#ffe28a');
}

/* Hamsi — ince, gümüş yan şeritli Karadeniz balığı; arkada sürüsü, köpük */
export function hamsi(g) {
  const S = '#2f6a8a', G = '#c8d8e6', A = '#f4f8fb';
  // arkadaki sürü (soluk gölgeler)
  for (const [x, y, s] of [[26, 3.6, 0.32], [31, 20.4, 0.28], [6, 20.6, 0.3]]) {
    g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha = 0.45; egri(g, govde(0.5)); g.fillStyle = '#4a7a9a'; g.fill();
    cokgen(g, [29, 12, 37, 8, 36, 12, 37, 16]); g.fill(); g.restore();
  }
  balik(g, { sirt: S, ana: '#6a9ab8', karin: A, yz: '#9ab8cc', h: 0.62, bas: 2.4, adim: 1.8,
    desen: (g, h) => { kutu(g, 6, 12 - 0.6, 26, 1.6, 0.8); g.fillStyle = dog(g, 6, 0, 32, 0, ['rgba(255,255,255,0.9)', 'rgba(220,235,245,0.85)', 'rgba(200,220,235,0.4)']); g.fill();
      cizgi(g, 7, 12 + 1.4, 30, 12 + 1.2, 'rgba(60,110,140,0.35)', 0.3); } });
  goz(g, 6.8, 10.6, 1.6, '#1a2a3a', -0.5);
  // uzun alt çene (hamsinin ağzı)
  g.beginPath(); g.moveTo(2.4, 12.6); g.lineTo(8.6, 13.4); g.strokeStyle = 'rgba(30,19,11,0.7)'; g.lineWidth = 0.4; g.stroke();
  for (const [x, y, r] of [[2, 6, 0.9], [4.6, 3, 0.6], [1.4, 17.6, 0.7], [36, 3, 0.6]]) kabarcik(g, x, y, r);
  dalga(g, 19, 22.6, 12, 0.45);
}

/* İnci Kefali — inci gümüşü pul, turuncu yüzgeçler; sodalı Van suyunda akıntıya karşı yüzer (akıntı çizgileri, kabarcık) */
export function incikefali(g) {
  const S = '#7d8e9a', G = '#c8d2da', A = '#f6f8fa', T = '#f6b04a';
  for (const [y, x0, x1] of [[3, 22, 37], [21.6, 24, 38], [7.4, 32, 38.6]]) { g.beginPath(); g.moveTo(x0, y); g.quadraticCurveTo((x0 + x1) / 2, y - 0.8, x1, y); g.strokeStyle = 'rgba(140,195,235,0.6)'; g.lineWidth = 0.4; g.stroke(); }
  balik(g, { sirt: S, ana: G, karin: A, yz: T, h: 0.82, adim: 2,
    pul: 'rgba(120,135,150,0.45)',
    desen: (g, h) => { // yanardöner inci ışıltısı
      elips(g, 18, 11.4, 11, 2.6); g.fillStyle = dog(g, 7, 0, 30, 0, ['rgba(255,220,240,0)', 'rgba(255,215,235,0.45)', 'rgba(190,230,255,0.5)', 'rgba(190,230,255,0)']); g.fill();
      for (let i = 0; i < 4; i++) cizgi(g, 11 + i * 4, 12 - 3.4 * h, 13 + i * 4, 12 - 3.6 * h, 'rgba(70,85,100,0.45)', 0.35); } });
  goz(g, 7, 10.4, 1.8, '#c88a20', -0.5);
  agiz(g, 3.4, 12.4, 0.6, '#a85a40');
  for (const [x, y, r] of [[1.4, 5.6, 0.9], [3.6, 2.6, 0.6], [1, 18.6, 0.6], [5, 21, 0.5]]) kabarcik(g, x, y, r);
  // inci zerreleri
  for (const [x, y] of [[15, 13], [22, 10.6], [26, 13.6]]) { daire(g, x, y, 0.35); g.fillStyle = '#ffffff'; g.fill(); }
}

/* Alabalık — zeytin sırt, ak halkalı kırmızı benekler, pembe yan kuşak; şelaleye karşı fırlar (sıçrayan damlalar) */
export function alabalik(g) {
  const S = '#5a6e46', A = '#8aa07a', K = '#f4ead0', PE = '#e88a8a', Z = '#e04a3a';
  for (const [x, y, s] of [[36, 2.4, 1], [33.4, 4.6, 0.7], [38, 7, 0.6], [3, 3, 0.7]]) damla(g, x, y, s);
  balik(g, { sirt: S, ana: A, karin: K, yz: '#a8a070', h: 0.86, adim: 1.8, pul: 'rgba(40,50,30,0.25)',
    desen: (g, h) => {
      kutu(g, 7, 12 - 1.6, 25, 3.4, 1.7); g.fillStyle = dog(g, 7, 0, 32, 0, ['rgba(240,140,150,0.25)', 'rgba(240,140,150,0.6)', 'rgba(240,140,150,0.3)']); g.fill();
      for (const [x, y] of [[13, 7.6], [17.4, 9.4], [21.6, 7.6], [25.4, 10], [15.4, 14.6], [20.6, 13.2], [24.6, 15.2], [11.4, 11.6]]) { daire(g, x, y, 1.05); g.fillStyle = 'rgba(255,240,230,0.85)'; g.fill(); daire(g, x, y, 0.62); g.fillStyle = Z; g.fill(); }
      for (const [x, y] of [[15, 5.6], [19.6, 5.4], [23.4, 6], [27, 8], [12, 6.4]]) { daire(g, x, y, 0.38); g.fillStyle = 'rgba(30,30,20,0.75)'; g.fill(); }
    } });
  goz(g, 7, 10.4, 1.7, '#8a6a20', -0.5);
  agiz(g, 3.4, 12.6, 0.7, '#7a3a2a');
  cizgi(g, 3.4, 13.2, 8, 14.2, 'rgba(30,19,11,0.5)', 0.35);
}

/* Mersin — kadim dev: uzun burun, altında bıyıkları, sırtta ve yanda kemik kalkan sırası; üst lobu uzun kuyruk */
export function mersin(g) {
  const S = '#4a4f56', A = '#7d848c', K = '#d6d2c8', KK = '#e6e0d0';
  // kuyruk (üst lob uzun)
  g.beginPath(); g.moveTo(29, 11); g.quadraticCurveTo(33, 7.6, 38.4, 3.6); g.quadraticCurveTo(36.6, 10, 35.8, 12.6); g.quadraticCurveTo(34.4, 15, 35, 17.4); g.quadraticCurveTo(32, 15.6, 29, 13.6); g.closePath();
  boya(g, dog(g, 29, 0, 38, 0, [S, A]), OL, 0.5);
  const gv = [5.4, 12.6, 9, 7.6, 17, 6, 26, 7.6, 31, 10.4, 31, 13.4, 25, 16.6, 16, 18, 9, 16.6];
  // sırt yüzgeci (geride, küçük)
  yuzgec(g, [24, 8, 27, 4.6, 29.4, 9.4], A, 3);
  yuzgec(g, [24, 16, 26.6, 19.6, 28.6, 15], A, 3);
  egri(g, gv); boya(g, dog(g, 0, 6, 0, 18, [ton(S, 0.1), S, A, K, ton(K, -0.1)]), OL, 0.6);
  // uzun sivri burun
  g.beginPath(); g.moveTo(9, 9.6); g.quadraticCurveTo(3, 10.2, 0.6, 11.8); g.quadraticCurveTo(3, 13.4, 9, 14.4); g.closePath(); boya(g, dog(g, 0, 9.6, 0, 14.4, [A, ton(A, 0.2), K]), OL, 0.5);
  g.save(); egri(g, gv); g.clip();
  elips(g, 17, 8, 9, 1.2); g.fillStyle = 'rgba(255,255,255,0.25)'; g.fill();
  for (let i = 0; i < 40; i++) { const x = 8 + (i * 7.3) % 23, y = 7 + (i * 3.7) % 10; daire(g, x, y, 0.25); g.fillStyle = 'rgba(20,20,24,0.35)'; g.fill(); } // pütürlü deri
  g.restore();
  // kemik kalkanlar: sırt sırası ve yan sırası
  const kalkan = (x, y, s) => { cokgen(g, [x - s, y, x, y - s * 0.8, x + s, y, x, y + s * 0.8]); boya(g, dog(g, 0, y - s, 0, y + s, ['#fffaf0', KK, '#b8b0a0']), OL, 0.3); };
  for (let i = 0; i < 7; i++) kalkan(11 + i * 2.8, 6.8 + Math.abs(i - 2.5) * 0.25 + (i > 4 ? (i - 4) * 0.5 : 0), 0.9);
  for (let i = 0; i < 7; i++) kalkan(11.4 + i * 2.7, 11.6 + i * 0.12, 0.7);
  for (let i = 0; i < 6; i++) kalkan(12 + i * 2.8, 15.4 - i * 0.1, 0.55);
  // solungaç, göğüs yüzgeci
  g.beginPath(); g.moveTo(9.6, 8.6); g.quadraticCurveTo(11.6, 12, 9.6, 15.6); g.strokeStyle = 'rgba(20,20,24,0.6)'; g.lineWidth = 0.45; g.stroke();
  yuzgec(g, [12, 14.6, 16, 16, 15, 19], ton(A, 0.1), 3);
  // bıyıklar (dört), ağız altta
  for (const [x, l] of [[3.4, 2.4], [4.4, 2.8], [5.4, 2.6], [6.4, 2.2]]) { g.beginPath(); g.moveTo(x, 13.6); g.quadraticCurveTo(x - 0.4, 13.6 + l * 0.6, x + 0.2, 13.6 + l); g.strokeStyle = OL; g.lineWidth = 0.55; g.stroke(); g.strokeStyle = '#d8ccb4'; g.lineWidth = 0.3; g.stroke(); }
  elips(g, 7.6, 15, 1.2, 0.5); boya(g, '#6a4a3a', OL, 0.3);
  goz(g, 8.4, 10.6, 1, '#3a3020', -0.5);
  // yaşlı bilgenin yosunu ve kabarcıklar
  for (const [x, y] of [[20, 6], [22.6, 6.3]]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 0.6, y - 1.6, x - 0.4, y - 2.8); g.strokeStyle = 'rgba(90,130,60,0.85)'; g.lineWidth = 0.45; g.stroke(); }
  for (const [x, y, r] of [[2, 6, 0.8], [4, 3, 0.55], [36, 20, 0.6]]) kabarcik(g, x, y, r);
  dalga(g, 18, 21.6, 15, 0.4);
}

/* ---------------- İdil Ejderi: 54×42, baş sol üstte, sola bakar ---------------- */
function kubik(p0, p1, p2, p3, t) { const u = 1 - t; return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3; }
export function idilejderi(g) {
  const B = '#3f7fb5', BK = '#22507e', C = '#9ad0ee', Z = '#f6d37a', U = '#c8342a';
  // İdil'in derin gölü (yumuşak kenarlı, ırmağın en derin yeri)
  elips(g, 27, 37.8, 26.4, 3.8); g.fillStyle = dai(g, 27, 37.8, 2, 26.4, ['rgba(50,120,190,0.5)', 'rgba(70,140,205,0.3)', 'rgba(90,160,215,0)']); g.fill();
  for (const [x, y, w] of [[12, 36.6, 7], [27, 38, 8], [40, 36.6, 6]]) dalga(g, x, y, w, 0.75);
  // omurga: dört kübik parça
  const S = [[15, 15, 15, 22, 20, 27.6, 28, 27], [28, 27, 35, 26.4, 35, 17.4, 42, 18], [42, 18, 49, 19, 49, 28, 46.6, 32], [46.6, 32, 44.8, 36, 47, 39, 51, 38.4]];
  const N = []; for (const s of S) for (let i = 0; i < 26; i++) { const t = i / 26; N.push([kubik(s[0], s[2], s[4], s[6], t), kubik(s[1], s[3], s[5], s[7], t)]); }
  N.push([51, 38.4]);
  const R = (i) => { const t = i / (N.length - 1); return t < 0.08 ? 3.6 + t * 8 : 4.3 * (1 - Math.pow(Math.max(0, t - 0.08) / 0.92, 1.6)) + 0.55; };
  const nor = (i) => { const a = N[Math.max(0, i - 1)], b = N[Math.min(N.length - 1, i + 1)]; const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [dy / l, -dx / l]; };
  // sırt yüzgeci (gövdenin arkasında): yelken gibi, dikenli
  for (let i = 8; i < N.length - 10; i += 6) {
    const [x, y] = N[i], [nx, ny] = nor(i), r = R(i), [x2, y2] = N[i + 6] || N[i];
    g.beginPath(); g.moveTo(x + nx * r * 0.6, y + ny * r * 0.6); g.lineTo(x + nx * (r + 3.2) - ny * 1.4, y + ny * (r + 3.2) + nx * 1.4); g.quadraticCurveTo(x2 + nx * (r + 1.2), y2 + ny * (r + 1.2), x2 + nx * r * 0.6, y2 + ny * r * 0.6); g.closePath();
    boya(g, dog(g, x, y, x + nx * 4, y + ny * 4, [C, ton(C, 0.3)]), OL, 0.4);
    cizgi(g, x + nx * r, y + ny * r, x + nx * (r + 2.6) - ny * 1.1, y + ny * (r + 2.6) + nx * 1.1, 'rgba(40,90,140,0.6)', 0.3);
  }
  // gövde tüpü: kontur, renk, ışık, karın
  for (let i = N.length - 1; i >= 0; i--) { daire(g, N[i][0], N[i][1], R(i) + 0.6); g.fillStyle = OL; g.fill(); }
  for (let i = N.length - 1; i >= 0; i--) { daire(g, N[i][0], N[i][1], R(i)); g.fillStyle = B; g.fill(); }
  for (let i = N.length - 1; i >= 0; i--) { const [nx, ny] = nor(i), r = R(i); daire(g, N[i][0] - nx * r * 0.42, N[i][1] - ny * r * 0.42, r * 0.5); g.fillStyle = ton(B, -0.14); g.fill(); }
  for (let i = N.length - 1; i >= 0; i--) { const [nx, ny] = nor(i), r = R(i); daire(g, N[i][0] - nx * r * 0.5, N[i][1] - ny * r * 0.5, r * 0.36); g.fillStyle = C; g.fill(); }
  for (let i = N.length - 1; i >= 0; i--) { const [nx, ny] = nor(i), r = R(i); daire(g, N[i][0] + nx * r * 0.4, N[i][1] + ny * r * 0.4, r * 0.24); g.fillStyle = 'rgba(170,220,250,0.55)'; g.fill(); }
  // karın plakaları ve pullar
  for (let i = 4; i < N.length - 4; i += 3) { const [x, y] = N[i], [nx, ny] = nor(i), r = R(i); g.beginPath(); g.moveTo(x - nx * r * 0.15 - ny * r * 0.3, y - ny * r * 0.15 + nx * r * 0.3); g.lineTo(x - nx * r * 0.8, y - ny * r * 0.8); g.strokeStyle = 'rgba(40,90,140,0.5)'; g.lineWidth = 0.3; g.stroke(); }
  for (let i = 6; i < N.length - 8; i += 4) { const [x, y] = N[i], [nx, ny] = nor(i), r = R(i); g.beginPath(); g.arc(x + nx * r * 0.2, y + ny * r * 0.2, r * 0.32, 0, Math.PI); g.strokeStyle = 'rgba(20,50,90,0.45)'; g.lineWidth = 0.3; g.stroke(); }
  for (let i = 10; i < N.length - 12; i += 3) { const [x, y] = N[i], [nx, ny] = nor(i), r = R(i); for (const k of [0.15, 0.55]) { g.beginPath(); g.arc(x + nx * r * k, y + ny * r * k, r * 0.22, Math.atan2(ny, nx) - 1.2, Math.atan2(ny, nx) + 1.2); g.strokeStyle = 'rgba(200,235,255,0.5)'; g.lineWidth = 0.28; g.stroke(); } }
  // pençeli ön ayak (karın tarafında, suya uzanır)
  { const i = 24, [x, y] = N[i], [nx, ny] = nor(i), r = R(i), ax = x - nx * r * 0.8, ay = y - ny * r * 0.8;
    g.beginPath(); g.moveTo(ax - 1.4, ay - 0.6); g.quadraticCurveTo(ax - 2.4, ay + 2.4, ax - 1.2, ay + 4.4); g.lineTo(ax + 1, ay + 4); g.quadraticCurveTo(ax + 0.4, ay + 2, ax + 1.6, ay); g.closePath();
    boya(g, dog(g, ax - 2, 0, ax + 2, 0, [ton(B, 0.2), B, ton(B, -0.2)]), OL, 0.45);
    for (const d of [-1.4, -0.2, 1]) { g.beginPath(); g.moveTo(ax + d * 0.8, ay + 4.2); g.quadraticCurveTo(ax + d * 1.1 - 0.4, ay + 5.4, ax + d * 1.2 - 1, ay + 5.6); g.strokeStyle = OL; g.lineWidth = 0.7; g.stroke(); g.strokeStyle = '#f2ead6'; g.lineWidth = 0.35; g.stroke(); } }
  // kuyruk ucu yelpaze
  g.beginPath(); g.moveTo(50, 37.6); g.quadraticCurveTo(53.4, 34, 53.4, 32.4); g.quadraticCurveTo(52.2, 36.6, 53.8, 41.2); g.quadraticCurveTo(51.6, 40, 50, 39.4); g.closePath(); boya(g, dog(g, 51, 0, 54, 0, [C, ton(C, 0.4)]), OL, 0.4);
  // sıçrayan su (kuyruk)
  for (const [x, y, s] of [[49, 30.6, 0.8], [52, 30, 0.6], [44, 34.4, 0.7]]) damla(g, x, y, s);
  elips(g, 50.4, 39, 3.2, 0.85); g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 0.45; g.stroke(); // köpük halkası
  g.save(); g.translate(9.4, 11.4); g.scale(1.22, 1.22); g.translate(-8, -8); // baş büyük ve aşağıda
  // yüzgeç-kulaklar (başın arkasında)
  for (const [a, l] of [[-0.9, 7], [-0.35, 6.4]]) {
    g.save(); g.translate(13, 6.4); g.rotate(a);
    g.beginPath(); g.moveTo(0, -1.4); g.quadraticCurveTo(l * 0.5, -3.6, l, -2.2); g.quadraticCurveTo(l * 0.7, -0.6, l * 0.95, 0.8); g.quadraticCurveTo(l * 0.5, 0.4, 0, 1.4); g.closePath();
    boya(g, dog(g, 0, 0, l, 0, [C, ton(C, 0.4)]), OL, 0.4);
    for (const d of [-1, 0, 0.8]) cizgi(g, 0.6, d * 0.6, l * 0.85, d * 1.6 - 0.6, 'rgba(40,90,140,0.55)', 0.28);
    g.restore();
  }
  // boynuzlar (geriye kıvrık, altın uç)
  for (const [x, y, k] of [[9.6, 2.6, 0], [11.6, 3.4, 1]]) {
    g.beginPath(); g.moveTo(x - 0.8, y + 1); g.quadraticCurveTo(x + 2 + k, y - 2.6, x + 5 + k, y - 2.2 - k * 0.4); g.quadraticCurveTo(x + 2.4 + k, y - 1, x + 0.8, y + 1.2); g.closePath();
    boya(g, dog(g, x, 0, x + 5, 0, ['#e8e0c8', '#c8b88a', Z]), OL, 0.4);
  }
  // baş: uzun burun sola, açık çene
  const bas = [0.8, 6.4, 3, 3.6, 8.4, 2.2, 13.4, 4, 15, 8, 13.4, 11.8, 8, 11, 3, 9];
  // alt çene (açık)
  g.beginPath(); g.moveTo(12.6, 10.4); g.quadraticCurveTo(7, 14, 2.4, 13.2); g.quadraticCurveTo(2, 11.6, 3.6, 10.6); g.quadraticCurveTo(8, 10.6, 12.6, 10.4); g.closePath(); boya(g, dog(g, 0, 10, 0, 14, [B, BK]), OL, 0.5);
  g.beginPath(); g.moveTo(3.4, 9.4); g.quadraticCurveTo(7, 11.2, 11.4, 10.4); g.quadraticCurveTo(7, 12.6, 3.4, 11.8); g.closePath(); g.fillStyle = U; g.fill(); // ağız içi
  for (const x of [4.6, 6.6, 8.6]) { cokgen(g, [x, 9.6, x + 0.5, 10.8, x + 1, 9.8]); g.fillStyle = '#fffaf0'; g.fill(); }
  egri(g, bas); boya(g, dai(g, 7, 4.4, 0.5, 11, [ton(B, 0.3), B, BK]), OL, 0.55);
  g.save(); egri(g, bas); g.clip(); elips(g, 7, 8.8, 7, 1.6); g.fillStyle = 'rgba(170,215,245,0.5)'; g.fill(); elips(g, 7, 3.6, 5, 0.9); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fill(); g.restore();
  // burun deliği ve kaş sırtı
  elips(g, 2.4, 5.4, 0.6, 0.4, -0.4); g.fillStyle = OL; g.fill();
  g.beginPath(); g.moveTo(6.4, 3.6); g.quadraticCurveTo(8.6, 2.4, 11.4, 3.8); g.strokeStyle = OL; g.lineWidth = 0.6; g.stroke();
  // altın göz (dik göz bebeği)
  hale(g, 9, 5.4, 3.4, Z, 0.35);
  elips(g, 9, 5.4, 1.5, 1.2); boya(g, dai(g, 8.7, 5, 0, 1.5, ['#fff2a8', Z, '#c88a20']), OL, 0.4);
  elips(g, 9, 5.4, 0.35, 1); g.fillStyle = '#120a04'; g.fill(); daire(g, 8.5, 4.8, 0.3); g.fillStyle = '#fff'; g.fill();
  // altın bıyıklar (dalgalı, uzun)
  for (const [k, d] of [[1, 0], [-1, 1.6]]) {
    g.beginPath(); g.moveTo(1.6, 6.4 + d * 0.4); g.bezierCurveTo(-1, 9 + d, 3, 14 + d, 0.6, 18 + d); g.strokeStyle = OL; g.lineWidth = 0.75; g.stroke(); g.strokeStyle = Z; g.lineWidth = 0.4; g.stroke();
  }
  g.restore();
  // taşkın köpüğü, kabarcık
  for (const [x, y, r] of [[18, 3, 0.9], [22, 6, 0.6], [30, 10, 0.7], [2, 24, 0.8], [8, 28, 0.5]]) kabarcik(g, x, y, r);
}

/* ---------------- Yunus: 60×27, sola bakar, dalganın üstünden sıçrar ---------------- */
export function yunus(g) {
  const S = '#5d7c96', I = '#a9c3d8', A = '#f2f6f9';
  // dalga ve köpük (altta)
  g.beginPath(); g.moveTo(0, 25); g.quadraticCurveTo(10, 22.6, 20, 25); g.quadraticCurveTo(30, 27.4, 40, 24.6); g.quadraticCurveTo(50, 22, 60, 24.6); g.lineTo(60, 27); g.lineTo(0, 27); g.closePath();
  g.fillStyle = dog(g, 0, 22, 0, 27, ['rgba(110,175,225,0.5)', 'rgba(60,130,200,0.6)']); g.fill();
  g.beginPath(); g.moveTo(0, 25); g.quadraticCurveTo(10, 22.6, 20, 25); g.quadraticCurveTo(30, 27.4, 40, 24.6); g.quadraticCurveTo(50, 22, 60, 24.6); g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 0.6; g.stroke();
  // kuyruk yüzgeci (sağda, çatallı)
  g.beginPath(); g.moveTo(46, 14.6); g.quadraticCurveTo(51, 13.6, 55, 9.4); g.quadraticCurveTo(57.6, 8.6, 59.4, 9.6); g.quadraticCurveTo(56.4, 12.4, 55.4, 15.4); g.quadraticCurveTo(57, 18.6, 58.4, 21.4); g.quadraticCurveTo(56, 21.6, 54, 20.4); g.quadraticCurveTo(51, 17.2, 46, 17.4); g.closePath();
  boya(g, dog(g, 46, 0, 59, 0, [S, ton(S, -0.1), ton(S, 0.15)]), OL, 0.55);
  // sırt yüzgeci
  g.beginPath(); g.moveTo(24, 7); g.quadraticCurveTo(27, 3, 30.4, 0.8); g.quadraticCurveTo(30, 4, 33, 7.4); g.closePath(); boya(g, dog(g, 0, 0.8, 0, 7.4, [ton(S, -0.1), S]), OL, 0.5);
  // gövde
  const gv = [5.6, 14.6, 9, 10, 18, 6.6, 30, 6.4, 42, 10, 49, 14.8, 44, 18.6, 34, 21.4, 22, 22, 11, 20.6, 6, 18];
  egri(g, gv); boya(g, dog(g, 0, 6, 0, 22, [ton(S, -0.05), S, I, A]), OL, 0.6);
  g.save(); egri(g, gv); g.clip();
  g.beginPath(); g.moveTo(4, 16.6); g.bezierCurveTo(16, 14.4, 30, 15.4, 50, 15.6); g.lineTo(50, 24); g.lineTo(4, 24); g.closePath(); g.fillStyle = dog(g, 0, 15, 0, 22, [ton(A, -0.06), A]); g.fill();
  elips(g, 26, 8.4, 14, 1.4, 0.02); g.fillStyle = 'rgba(255,255,255,0.4)'; g.fill();
  g.restore();
  // gaga (burun)
  g.beginPath(); g.moveTo(7.4, 14.2); g.quadraticCurveTo(3, 14.4, 0.8, 16.4); g.quadraticCurveTo(3, 18.2, 7.6, 18); g.closePath(); boya(g, dog(g, 0, 14, 0, 18, [I, A]), OL, 0.5);
  // gülümseme
  g.beginPath(); g.moveTo(1.2, 16.6); g.quadraticCurveTo(5, 17.6, 9.6, 16.4); g.strokeStyle = OL; g.lineWidth = 0.5; g.stroke();
  g.beginPath(); g.moveTo(9.2, 16.8); g.quadraticCurveTo(10, 16.2, 10.2, 15.6); g.stroke();
  // göğüs yüzgeci
  g.beginPath(); g.moveTo(17, 18.6); g.quadraticCurveTo(19, 22, 16.4, 25); g.quadraticCurveTo(21, 23, 21.6, 19); g.closePath(); boya(g, dog(g, 16, 0, 22, 0, [S, ton(S, 0.2)]), OL, 0.45);
  // göz ve soluk deliği
  goz(g, 12.2, 13.2, 1.3, '#2a3a4a', -0.6);
  g.beginPath(); g.moveTo(10.6, 11.2); g.quadraticCurveTo(12.4, 10.4, 13.8, 11.4); g.strokeStyle = 'rgba(30,19,11,0.6)'; g.lineWidth = 0.35; g.stroke();
  elips(g, 18.4, 7.2, 0.9, 0.35); g.fillStyle = OL; g.fill();
  elips(g, 11, 15.6, 1.2, 0.6); g.fillStyle = 'rgba(255,170,180,0.4)'; g.fill();
  // fıskiye ve sıçrayan damlalar
  for (const [x, y, s] of [[18.6, 3.6, 0.7], [16.4, 1.8, 0.55], [20.6, 1.4, 0.5], [52, 6, 0.8], [56, 4.4, 0.6], [6, 22, 0.8], [2.4, 21, 0.6]]) damla(g, x, y, s);
}

/* ---------------- Gök iyeleri ---------------- */
// Dikenli tüy yıldızı: n diken, iç yarıçap r, diken boyu u
function dikenli(g, cx, cy, r, u, n, d = 0) { g.beginPath(); for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + d + (i / (n * 2)) * Math.PI * 2, rr = i % 2 ? r : r + u * (0.8 + ((i * 37) % 5) * 0.08); const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr * 0.95; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); }

/* Şimşekçik — 30×30, önden: fırtına kıvılcımından doğmuş diken diken tüylü altın top; tepesinde iki küçük şimşek, iri gözler */
export function simsekcik(g) {
  const Y = '#e0a83a', Z = '#f6d37a', K = '#b8781a';
  hale(g, 15, 14, 14, '#ffe066', 0.4);
  // ayaklar
  for (const x of [10.6, 19.4]) { kutu(g, x - 1.3, 21.6, 2.6, 4.6, 1.2); boya(g, dog(g, x - 1.3, 0, x + 1.3, 0, [Z, Y, K]), OL, 0.45); elips(g, x, 26.6, 2.2, 1.1); boya(g, dog(g, 0, 25.6, 0, 27.6, [Y, K]), OL, 0.45); }
  // tepede şimşek perçemi
  simsek(g, [13.4, 5, 11.4, 2.6, 13.2, 2.4, 11.6, 0.4], 0.8);
  simsek(g, [16.6, 5, 18.6, 2.4, 16.8, 2.2, 18.4, 0.2], 0.8);
  // dikenli gövde
  dikenli(g, 15, 13.4, 8.4, 2.8, 14, 0.1); boya(g, dai(g, 13, 10.6, 1, 12, ['#fff3c0', Z, Y, K]), OL, 0.6);
  g.save(); dikenli(g, 15, 13.4, 8.4, 2.8, 14, 0.1); g.clip();
  for (let i = 0; i < 14; i++) { const a = -Math.PI / 2 + 0.1 + (i / 14) * Math.PI * 2 + 0.22; cizgi(g, 15 + Math.cos(a) * 5.4, 13.4 + Math.sin(a) * 5.4, 15 + Math.cos(a) * 9.4, 13.4 + Math.sin(a) * 9.4, 'rgba(160,100,20,0.4)', 0.3); }
  g.restore();
  // yüz: iri gözler, kırmızı ağız, yanak
  for (const x of [11.4, 18.6]) goz(g, x, 12.6, 1.9, '#2a1a0a', 0);
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(15 + s * 2.2, 9.6); g.lineTo(15 + s * 5, 9.2); g.strokeStyle = OL; g.lineWidth = 0.5; g.stroke(); }
  g.beginPath(); g.moveTo(13.2, 16); g.quadraticCurveTo(15, 18.6, 16.8, 16); g.closePath(); boya(g, '#a8322a', OL, 0.4);
  elips(g, 15, 17, 0.9, 0.4); g.fillStyle = '#ff8a7a'; g.fill();
  for (const s of [-1, 1]) { elips(g, 15 + s * 5.6, 15.6, 1.4, 0.8); g.fillStyle = 'rgba(255,120,60,0.45)'; g.fill(); }
  // kıvılcımlar
  simsek(g, [26, 8, 24.6, 10.6, 26.4, 10.8, 25, 13.6], 0.55);
  simsek(g, [3.6, 16, 5, 18.2, 3.4, 18.6, 4.8, 21], 0.55);
  for (const [x, y, r] of [[4, 6, 0.6], [26.4, 20, 0.55], [8, 26, 0.45], [23, 2.6, 0.5]]) kivilcim(g, x, y, r, '#ffe066');
}

/* Yıldırım İyesi — 42×42, önden: çatırdayan altın yıldız gövde, gökmavisi yanan gözler, şimşek boynuzlar ve şimşek kollar;
   göğsünde davul derisi gibi titreşen halkalar (kam davulunun gürültüsü) */
export function yildirimiyesi(g) {
  const Y = '#e0a83a', Z = '#f6d37a', K = '#a86a14', B = '#3f7fb5';
  hale(g, 21, 20, 21, '#ffe066', 0.45);
  hale(g, 21, 20, 12, '#ffffff', 0.25);
  // şimşek kollar ve ayaklar (köşelere)
  simsek(g, [11, 24, 6, 26, 8.4, 28.6, 2.6, 33.4, 5.6, 34, 1.4, 39.6], 1.2);
  simsek(g, [31, 24, 36, 26, 33.6, 28.6, 39.4, 33.4, 36.4, 34, 40.6, 39.6], 1.2);
  simsek(g, [17.6, 31, 16.6, 35.4, 18.6, 35.6, 17.4, 40.4], 0.9);
  simsek(g, [24.4, 31, 25.4, 35.4, 23.4, 35.6, 24.6, 40.4], 0.9);
  // şimşek boynuzlar
  simsek(g, [16, 8, 13.6, 4.4, 16, 4, 14.4, 0.6], 1);
  simsek(g, [26, 8, 28.4, 4.4, 26, 4, 27.6, 0.6], 1);
  simsek(g, [21, 6, 20, 3.4, 22, 3, 21, 0.4], 0.8);
  // çatırdayan yıldız gövde
  dikenli(g, 21, 19, 11, 3.6, 16, 0.05); boya(g, dai(g, 18.6, 15, 1, 15, ['#fff6cc', Z, Y, K]), OL, 0.7);
  g.save(); dikenli(g, 21, 19, 11, 3.6, 16, 0.05); g.clip();
  // davul derisi halkaları
  for (const [r, a] of [[4.4, 0.55], [6.6, 0.4], [8.8, 0.3]]) { elips(g, 21, 22.6, r, r * 0.62); g.strokeStyle = `rgba(150,90,20,${a})`; g.lineWidth = 0.45; g.stroke(); }
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + 0.3; daire(g, 21 + Math.cos(a) * 6.6, 22.6 + Math.sin(a) * 4.1, 0.45); g.fillStyle = '#fff2b0'; g.fill(); }
  elips(g, 17, 13, 6, 2.6, -0.3); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fill();
  g.restore();
  // gökmavisi yanan gözler, çatık kaş
  for (const s of [-1, 1]) {
    const x = 21 + s * 5;
    hale(g, x, 16.6, 4, '#8ad0ff', 0.55);
    elips(g, x, 16.6, 2.1, 2.4); boya(g, dai(g, x, 16, 0, 2.4, ['#ffffff', '#bfe8ff', B]), OL, 0.45);
    elips(g, x, 17, 0.7, 1.3); g.fillStyle = '#0a1a2a'; g.fill(); daire(g, x - 0.6, 15.8, 0.45); g.fillStyle = '#fff'; g.fill();
    g.beginPath(); g.moveTo(x - s * 2.6, 12.6); g.lineTo(x + s * 2.4, 13.8); g.strokeStyle = OL; g.lineWidth = 0.8; g.stroke();
  }
  // gürleyen ağız: tırtıklı dişler
  g.beginPath(); g.moveTo(17.6, 23.4); g.quadraticCurveTo(21, 27.8, 24.4, 23.4); g.closePath(); boya(g, '#3a1a08', OL, 0.5);
  g.beginPath(); g.moveTo(18, 23.6); for (let i = 1; i <= 6; i++) g.lineTo(18 + i * 1.07, 23.6 + (i % 2 ? 1 : 0)); g.strokeStyle = '#fff6d8'; g.lineWidth = 0.5; g.stroke();
  // titreşen demir zerreleri ve kıvılcım
  for (const [x, y, r] of [[4, 8, 0.7], [38, 8, 0.7], [3, 20, 0.5], [39, 20, 0.5], [10, 40, 0.45], [32, 40, 0.45], [21, 38, 0.5]]) kivilcim(g, x, y, r, '#ffe066');
  for (const [x, y] of [[7, 14], [35, 14]]) simsek(g, [x, y, x + 1.4, y + 2, x - 0.4, y + 2.4, x + 1, y + 4.6], 0.45);
}

/* Bulutçuk — 42×27, önden: yaz göğünün tek başına dolaşan küçük bulutu; pamuk kabarıklık, altın kenar ışığı,
   içinde kızınca çatırdayan ince şimşek, şimşek ayakçıklar, yel kıvrımları */
export function bulutcuk(g) {
  const I = '#a9c3d8', A = '#f6f9fc';
  hale(g, 21, 12, 20, '#fff2c0', 0.3);
  g.save(); g.translate(0, 1.6);
  // yel kıvrımları
  for (const [x, y, k] of [[2, 6, 1], [36, 20, -1]]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 2.6 * k, y - 1.6, x + 4.4 * k, y); g.quadraticCurveTo(x + 5.6 * k, y + 1.4, x + 4.2 * k, y + 1.8); g.strokeStyle = 'rgba(150,190,220,0.8)'; g.lineWidth = 0.45; g.stroke(); }
  // şimşek ayakçıklar
  simsek(g, [16.6, 20, 15.4, 22.2, 17.2, 22.4, 16, 24.8], 0.75);
  simsek(g, [25.4, 20, 26.6, 22.2, 24.8, 22.4, 26, 24.8], 0.75);
  // pamuk gövde: daireler birleşimi
  const T = [[9.6, 13, 6.4], [15, 8.6, 6.6], [22, 6.6, 7.4], [29, 8.6, 6.4], [33.6, 13.4, 5.6], [27, 15.6, 6], [16, 15.6, 6.2], [21.6, 14.6, 6.6]];
  const yol = () => { g.beginPath(); for (const [x, y, r] of T) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 6.2832); } };
  for (const [x, y, r] of T) { daire(g, x, y, r + 0.65); g.fillStyle = OL; g.fill(); }
  yol(); g.fillStyle = dog(g, 0, 1, 0, 21.6, ['#ffffff', A, ton(I, 0.35), I]); g.fill();
  g.save(); yol(); g.clip();
  // kabarık iç gölgeler (her tümseğin alt kıvrımı)
  for (const [x, y, r] of T.slice(0, 5)) { g.beginPath(); g.arc(x, y + 0.6, r * 0.82, 0.35, Math.PI - 0.35); g.strokeStyle = 'rgba(120,150,180,0.35)'; g.lineWidth = 0.6; g.stroke(); }
  // altın kenar ışığı (güneş)
  for (const [x, y, r] of T.slice(1, 4)) { g.beginPath(); g.arc(x, y, r - 0.4, Math.PI * 1.15, Math.PI * 1.7); g.strokeStyle = 'rgba(255,215,120,0.7)'; g.lineWidth = 0.7; g.stroke(); }
  // içteki ince çatırtı
  g.globalAlpha = 0.55; simsek(g, [27.6, 6, 26, 9, 28, 9.4, 26.6, 12.4], 0.4); simsek(g, [8, 10, 9.6, 12.6, 8, 13, 9.4, 15.6], 0.35); g.globalAlpha = 1;
  g.restore();
  // yüz
  for (const x of [15.6, 26.4]) goz(g, x, 12.6, 1.7, '#2a3a5a', 0);
  g.beginPath(); g.moveTo(19.6, 15.4); g.quadraticCurveTo(21, 17.4, 22.4, 15.4); g.closePath(); boya(g, '#a8322a', OL, 0.4);
  for (const x of [12.4, 29.6]) { elips(g, x, 15.2, 1.6, 0.8); g.fillStyle = 'rgba(255,140,160,0.45)'; g.fill(); }
  // yağmur damlacıkları ve güneş zerreleri
  for (const [x, y, s] of [[8, 21.4, 0.7], [12, 23.6, 0.6], [30, 23, 0.65], [34, 20.8, 0.55]]) damla(g, x, y, s);
  g.restore();
  for (const [x, y, r] of [[40, 4, 0.5], [3, 16, 0.45], [37, 2, 0.35]]) kivilcim(g, x, y, r, '#ffe8a0');
}

const SUGOK = { balikcik, hamsi, incikefali, alabalik, mersin, idilejderi, yunus, simsekcik, yildirimiyesi, bulutcuk };
const ucte = (ciz) => (g) => { g.scale(1 / 3, 1 / 3); ciz(g); };
for (const [id, f] of Object.entries(SUGOK)) hdKaydet('y_' + id, ucte(f));
