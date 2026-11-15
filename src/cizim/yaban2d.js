// Tamga Yolu 2D — Bozkır Yolu yabanileri HD (Çizim planı B0c): Kangalcık, Balarısı, Gelin Böceği, Eşek, Kuzucuk, Tekir, Kirpi.
// Kutular eski piksel kalıbının 3 katı; yön eski kalıpla aynı (savaşta yoldaş aynalanır).
import { OL, ton, daire, elips, kutu, kapsul, cokgen, egri, boya, dog, dai, cizgi, goz, yerGolgesi } from './kalem.js';
import { hdKaydet } from '../netlik.js';

const govdeBoya = (g, x0, x1, c) => dog(g, x0, 0, x1, 0, [ton(c, 0.18), c, ton(c, -0.25)]);

/* Kangalcık — 33×33, önden oturan yavru: açık kum post, kara maske, sarkık kulak */
export function kangalcik(g) {
  const cx = 16.5, P = '#c8b088', A = '#e8d8b0', M = '#2a1e14';
  yerGolgesi(g, cx, 31.6, 11, 1.6, 0.3);
  g.beginPath(); g.moveTo(25, 27); g.quadraticCurveTo(31.4, 24, 30.4, 17.6); g.quadraticCurveTo(29, 21.6, 25.4, 23.4); g.closePath(); boya(g, govdeBoya(g, 25, 31, P));   // kıvrık kuyruk
  egri(g, [8, 30.6, 7.6, 22, 10.6, 16.6, 16.5, 15.4, 22.4, 16.6, 25.4, 22, 25, 30.6, 16.5, 31.6]); boya(g, dai(g, 13, 19, 1, 14, [ton(P, 0.2), P, ton(P, -0.22)]));
  egri(g, [12.8, 30.4, 12.4, 23.6, 16.5, 19.6, 20.6, 23.6, 20.2, 30.4, 16.5, 31]); boya(g, dog(g, 0, 20, 0, 31, [A, ton(A, -0.08)]), null);   // göğüs
  for (const x of [11.6, 21.4]) { kapsul(g, x, 25, x, 29.6, 2.4); boya(g, govdeBoya(g, x - 2.4, x + 2.4, A)); for (const d of [-0.9, 0.9]) cizgi(g, x + d, 30.4, x + d, 31.4, ton(P, -0.4), 0.35); }
  // baş
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 5.4, 5.4); g.quadraticCurveTo(cx + s * 10.6, 5.6, cx + s * 10.2, 12.4); g.quadraticCurveTo(cx + s * 8.6, 13.4, cx + s * 6.4, 10.4); g.closePath(); boya(g, dog(g, 0, 5, 0, 13, [ton(M, 0.25), M]), OL, 0.5); }
  egri(g, [cx - 7.4, 10.4, cx - 6.4, 3.4, cx, 2.4, cx + 6.4, 3.4, cx + 7.4, 10.4, cx + 4.4, 15.8, cx, 16.8, cx - 4.4, 15.8]); boya(g, dai(g, cx - 2, 6, 0.5, 10, [ton(P, 0.25), P, ton(P, -0.18)]));
  egri(g, [cx - 4.6, 11, cx - 2.6, 8.4, cx + 2.6, 8.4, cx + 4.6, 11, cx + 3, 15.6, cx, 16.4, cx - 3, 15.6]); boya(g, dog(g, 0, 8, 0, 16.4, [ton(M, 0.18), M]), null);   // kara maske
  goz(g, cx - 3.2, 8.6, 1.3, '#5a3414'); goz(g, cx + 3.2, 8.6, 1.3, '#5a3414');
  elips(g, cx, 12.4, 1.6, 1.1); boya(g, dai(g, cx - 0.4, 12, 0, 1.6, ['#5a5a5a', '#0e0a08']), null);
  g.beginPath(); g.moveTo(cx - 1.6, 14.4); g.quadraticCurveTo(cx, 15.6, cx + 1.6, 14.4); g.strokeStyle = '#6a4a3a'; g.lineWidth = 0.45; g.stroke();
  daire(g, cx, 15.6, 0.9); g.fillStyle = '#e07a8a'; g.fill();   // dil ucu
}

/* Balarısı — 30×30, önden: altın-kara çizgili gövde, saydam kanatlar, iğne */
export function balarisi(g, govde = '#f6d37a', kanat = '#e9e6dc') {
  const cx = 15;
  yerGolgesi(g, cx, 28.8, 7, 1.2, 0.22);
  for (const s of [-1, 1]) {
    elips(g, cx + s * 6.4, 6.6, 5.4, 3.6, s * -0.5); boya(g, `rgba(${parseInt(kanat.slice(1, 3), 16)},${parseInt(kanat.slice(3, 5), 16)},${parseInt(kanat.slice(5, 7), 16)},0.6)`, OL, 0.45);
    g.beginPath(); g.moveTo(cx + s * 2, 7.6); g.quadraticCurveTo(cx + s * 6, 5.2, cx + s * 10.6, 5.4); g.strokeStyle = 'rgba(80,90,110,0.5)'; g.lineWidth = 0.35; g.stroke();
    elips(g, cx + s * 7.4, 5.2, 1.6, 0.7, s * -0.4); g.fillStyle = 'rgba(255,255,255,0.7)'; g.fill();
  }
  g.beginPath(); g.moveTo(cx, 27.4); g.lineTo(cx - 0.9, 25); g.lineTo(cx + 0.9, 25); g.closePath(); boya(g, '#2a1e14', OL, 0.4);
  elips(g, cx, 18.6, 7.2, 7.6); boya(g, dai(g, cx - 2.4, 15.4, 0.5, 9, [ton(govde, 0.3), govde, ton(govde, -0.3)]));
  g.save(); elips(g, cx, 18.6, 7.2, 7.6); g.clip();
  for (const y of [15, 19.6, 24]) { g.beginPath(); g.moveTo(cx - 8, y + 0.8); g.quadraticCurveTo(cx, y - 1.2, cx + 8, y + 0.8); g.lineTo(cx + 8, y + 2.8); g.quadraticCurveTo(cx, y + 0.8, cx - 8, y + 2.8); g.closePath(); g.fillStyle = '#2a1e14'; g.fill(); }
  g.restore();
  elips(g, cx - 2.6, 14.4, 2.2, 1.2, -0.4); g.fillStyle = 'rgba(255,255,240,0.5)'; g.fill();
  // baş, iri gözler, duyargalar
  daire(g, cx, 9, 4.6); boya(g, dai(g, cx - 1.4, 7.6, 0.5, 5, ['#4a3a2a', '#2a1e14']));
  for (const s of [-1, 1]) {
    g.beginPath(); g.moveTo(cx + s * 1.6, 5); g.quadraticCurveTo(cx + s * 2.6, 1.4, cx + s * 4.6, 1.2); g.strokeStyle = OL; g.lineWidth = 0.6; g.stroke();
    daire(g, cx + s * 4.6, 1.2, 0.7); g.fillStyle = OL; g.fill();
    goz(g, cx + s * 2, 9, 1.5, '#1a120a');
  }
  g.beginPath(); g.moveTo(cx - 1.2, 11.6); g.quadraticCurveTo(cx, 12.6, cx + 1.2, 11.6); g.strokeStyle = '#e8c890'; g.lineWidth = 0.45; g.stroke();
}

/* Gelin Böceği — 30×30, sırttan: kırmızı kabuk, kara benekler, ak yanaklı kara baş */
export function gelinbocegi(g) {
  const cx = 15;
  yerGolgesi(g, cx, 28.4, 9, 1.4, 0.25);
  for (const [y, a] of [[15, -0.5], [19.4, 0], [23.6, 0.5]]) for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 6, y); g.quadraticCurveTo(cx + s * 9, y + a, cx + s * 10.6, y + 2 + a * 2); g.strokeStyle = OL; g.lineWidth = 0.9; g.stroke(); }
  daire(g, cx, 9.4, 4.8); boya(g, dai(g, cx - 1.4, 8, 0.5, 5, ['#3a3a40', '#121216']));
  for (const s of [-1, 1]) { elips(g, cx + s * 2.6, 8.4, 1.4, 1.1); g.fillStyle = '#f4f1ea'; g.fill(); g.beginPath(); g.moveTo(cx + s * 1.4, 5.4); g.quadraticCurveTo(cx + s * 3, 2.4, cx + s * 4.8, 2.6); g.strokeStyle = OL; g.lineWidth = 0.55; g.stroke(); }
  elips(g, cx, 19.2, 9.4, 9); boya(g, dai(g, cx - 3, 14.6, 0.6, 11, ['#ff8a6a', '#e04a3a', '#8a1a14']), OL, 0.6);
  cizgi(g, cx, 10.6, cx, 28, OL, 0.6);
  for (const [x, y, r] of [[-4.6, 15.2, 1.8], [4.6, 15.2, 1.8], [-5.4, 21.4, 1.6], [5.4, 21.4, 1.6], [-2.2, 25, 1.2], [2.2, 25, 1.2]]) { daire(g, cx + x, y, r); g.fillStyle = '#16161a'; g.fill(); }
  elips(g, cx - 4.4, 13.4, 2.6, 1.2, -0.5); g.fillStyle = 'rgba(255,255,255,0.55)'; g.fill();
}

/* Eşek — 42×33, sağa bakar: kül rengi post, ak burun ve karın, uzun kulaklar, sırtta kara çizgi */
export function esek(g, post = '#8a909a') {
  const ak = '#e9e6dc', koyu = ton(post, -0.3);
  yerGolgesi(g, 20, 31.6, 14, 1.5, 0.3);
  g.beginPath(); g.moveTo(8, 14); g.quadraticCurveTo(3.4, 18, 4.2, 25); g.strokeStyle = OL; g.lineWidth = 1.6; g.stroke(); g.strokeStyle = post; g.lineWidth = 0.9; g.stroke();
  egri(g, [3.2, 24, 4.4, 27.6, 5.8, 24.6]); boya(g, koyu, OL, 0.4);   // kuyruk püskülü
  const bacak = (x, c) => { kapsul(g, x, 19, x, 29.2, 1.8); boya(g, govdeBoya(g, x - 1.8, x + 1.8, c)); kutu(g, x - 1.7, 28.8, 3.4, 2.4, 0.6); boya(g, '#2a2420', OL, 0.4); };
  bacak(12.4, koyu); bacak(29.4, koyu);
  elips(g, 19, 16.8, 12, 6.2); boya(g, dog(g, 0, 10.6, 0, 23, [ton(post, 0.18), post, ton(post, -0.2)]));
  elips(g, 19, 21, 8.6, 2.2); g.fillStyle = 'rgba(240,238,230,0.75)'; g.fill();   // ak karın
  g.beginPath(); g.moveTo(8.6, 11.6); g.quadraticCurveTo(19, 9.6, 29.6, 11.4); g.strokeStyle = ton(post, -0.45); g.lineWidth = 0.9; g.stroke();   // sırt çizgisi
  g.beginPath(); g.moveTo(26.4, 12.4); g.quadraticCurveTo(30, 8, 32.6, 6); g.lineTo(36, 8.6); g.quadraticCurveTo(33.4, 13, 32.4, 19); g.quadraticCurveTo(29, 21, 26.6, 19.6); g.closePath(); boya(g, govdeBoya(g, 26, 36, post));
  // kulaklar (uzun, içi açık)
  for (const [x, a] of [[33, -0.5], [34.8, -0.2]]) { g.save(); g.translate(x, 5.4); g.rotate(a); egri(g, [-1.4, 0.6, -1.2, -5, 0, -8.4, 1.2, -5, 1.4, 0.6]); boya(g, a < -0.3 ? koyu : post, OL, 0.45); egri(g, [-0.5, -0.4, -0.4, -4.6, 0, -6.4, 0.4, -4.6, 0.5, -0.4]); g.fillStyle = '#d8a8a0'; g.fill(); g.restore(); }
  // baş ve ak burun
  g.beginPath(); g.moveTo(31.6, 4.6); g.quadraticCurveTo(35.4, 2.6, 37.6, 5.4); g.lineTo(40.6, 10.4); g.quadraticCurveTo(41, 13, 38.6, 13); g.quadraticCurveTo(35.4, 12.8, 34.2, 10.2); g.quadraticCurveTo(32, 9, 31.6, 4.6); g.closePath();
  boya(g, dai(g, 35, 5, 0.5, 8, [ton(post, 0.2), post, ton(post, -0.2)]));
  egri(g, [36.4, 9.2, 38.6, 8.4, 41, 10.6, 40.6, 12.8, 38.4, 13.2, 36, 11.8]); boya(g, ak, null);
  elips(g, 39.8, 10.8, 0.5, 0.4); g.fillStyle = '#4a4a4a'; g.fill();
  goz(g, 35.4, 6.2, 0.95, '#2a1a10', 1);
  g.beginPath(); g.moveTo(31.6, 4.6); for (let i = 0; i < 6; i++) g.lineTo(31 - i * 0.9, 5.6 + i * 1.2 + (i % 2 ? 0.6 : 0)); g.lineTo(27.6, 11.6); g.quadraticCurveTo(30, 8.4, 32.4, 6); g.closePath(); boya(g, koyu, null);   // yele
  bacak(10.4, post); bacak(27.4, post);
}

/* Kuzucuk — 36×30, sola-öne bakar: kıvırcık ak yün, kum yüz, kara burun */
export function kuzucuk(g) {
  const Y = '#f4f1ea', yuz = '#e8c890';
  yerGolgesi(g, 18, 29, 13, 1.4, 0.28);
  for (const x of [8.6, 13, 24, 28.4]) { kapsul(g, x, 22, x, 27.4, 1.6); boya(g, govdeBoya(g, x - 1.6, x + 1.6, yuz)); kutu(g, x - 1.6, 27, 3.2, 1.8, 0.5); boya(g, '#3a2a1c', OL, 0.35); }
  // yün gövde (kıvırcık kenar)
  g.beginPath(); const n = 18;
  for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2, rx = 13.4, ry = 7.6, x = 20 + Math.cos(a) * rx, y = 16 + Math.sin(a) * ry; i ? g.quadraticCurveTo(20 + Math.cos(a - Math.PI / n) * (rx + 1.6), 16 + Math.sin(a - Math.PI / n) * (ry + 1.6), x, y) : g.moveTo(x, y); }
  g.closePath(); boya(g, dai(g, 16, 12, 1, 15, ['#ffffff', Y, '#cfc6b4']));
  for (const [x, y] of [[14, 13], [19, 11.6], [24.4, 13.2], [28, 16.6], [17, 17.4], [22.4, 18.4]]) { g.beginPath(); g.arc(x, y, 1.6, 0.4, 3.6); g.strokeStyle = 'rgba(160,150,130,0.6)'; g.lineWidth = 0.45; g.stroke(); }
  // baş (solda)
  for (const s of [-1, 1]) { g.save(); g.translate(8.6 + s * 4.6, 8.6); g.rotate(s * 0.5); elips(g, s * 1.8, 0, 2.6, 1.2); boya(g, yuz, OL, 0.45); elips(g, s * 1.9, 0, 1.4, 0.5); g.fillStyle = '#e0a0a0'; g.fill(); g.restore(); }
  egri(g, [4.4, 9, 6, 4.6, 8.6, 4, 11.4, 4.6, 12.8, 9, 11.4, 13.6, 8.6, 15, 5.8, 13.6]); boya(g, dai(g, 7.4, 7, 0.5, 8, [ton(yuz, 0.2), yuz, ton(yuz, -0.18)]));
  egri(g, [5.4, 6, 6.6, 3, 8.6, 2.2, 10.6, 3, 11.8, 6, 8.6, 5.4]); boya(g, dai(g, 8, 3.4, 0.4, 5, ['#ffffff', Y]), OL, 0.4);   // perçem
  goz(g, 6.6, 9, 1.1, '#3a2414'); goz(g, 10.6, 9, 1.1, '#3a2414');
  elips(g, 8.6, 12.2, 1.4, 0.9); g.fillStyle = '#2a1e14'; g.fill();
  g.beginPath(); g.moveTo(7.6, 13.6); g.quadraticCurveTo(8.6, 14.4, 9.6, 13.6); g.strokeStyle = '#6a4a3a'; g.lineWidth = 0.4; g.stroke();
}

/* Tekir — 42×33, önden oturan kedi, kuyruk sağda kıvrık: bal rengi post, koyu çizgiler, yeşil göz */
export function tekir(g, post = '#b8893e') {
  const cx = 16.5, koyu = ton(post, -0.45), ak = '#f2e6cc';
  yerGolgesi(g, 19, 31.8, 14, 1.4, 0.28);
  g.beginPath(); g.moveTo(24, 29); g.bezierCurveTo(34, 31, 40.6, 26, 38.6, 18.4); g.quadraticCurveTo(38, 16.6, 36.6, 17.4); g.bezierCurveTo(37.6, 24, 32, 26.4, 24.4, 25.4); g.closePath(); boya(g, govdeBoya(g, 24, 40, post));
  for (const t of [0.3, 0.55, 0.78]) { const x = 24 + t * 15, y = 28 - t * 9; cizgi(g, x, y - 1.4, x + 1, y + 1.6, koyu, 0.8); }
  egri(g, [8.6, 31, 7.6, 22, 10.6, 16.4, 16.5, 15.2, 22.4, 16.4, 25.4, 22, 24.4, 31, 16.5, 32]); boya(g, dai(g, 13, 19, 1, 14, [ton(post, 0.22), post, ton(post, -0.2)]));
  for (const [x0, x1, y] of [[9.4, 12.4, 21], [9, 12, 25], [20.6, 23.6, 21], [21, 24, 25]]) cizgi(g, x0, y, x1, y + 0.8, koyu, 0.75);
  egri(g, [13, 30.6, 12.6, 23, 16.5, 20, 20.4, 23, 20, 30.6, 16.5, 31.4]); boya(g, dog(g, 0, 20, 0, 31, [ak, ton(ak, -0.08)]), null);
  for (const x of [12.4, 20.6]) { elips(g, x, 30, 2.8, 1.8); boya(g, ak, OL, 0.45); }
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 2.6, 4.4); g.lineTo(cx + s * 7.6, 0.6); g.lineTo(cx + s * 7.8, 7.4); g.closePath(); boya(g, govdeBoya(g, cx - 8, cx + 8, post), OL, 0.5); cokgen(g, [cx + s * 4, 4.6, cx + s * 6.8, 2.4, cx + s * 6.9, 6.2]); g.fillStyle = '#e0a0a0'; g.fill(); }
  egri(g, [cx - 8, 10.4, cx - 6.6, 3.8, cx, 3, cx + 6.6, 3.8, cx + 8, 10.4, cx + 5, 15.6, cx, 16.4, cx - 5, 15.6]); boya(g, dai(g, cx - 2, 6.4, 0.5, 10, [ton(post, 0.25), post, ton(post, -0.15)]));
  for (const d of [-1.6, 0, 1.6]) cizgi(g, cx + d, 3.6, cx + d * 0.8, 6.2, koyu, 0.7);   // alındaki M
  egri(g, [cx - 3.6, 12, cx, 10.6, cx + 3.6, 12, cx + 2.6, 15.4, cx, 16, cx - 2.6, 15.4]); g.fillStyle = ak; g.fill();
  for (const s of [-1, 1]) { elips(g, cx + s * 3.2, 9.2, 1.6, 1.5); boya(g, dai(g, cx + s * 3.2, 8.8, 0, 1.6, ['#d8f070', '#7aa830']), OL, 0.4); elips(g, cx + s * 3.2, 9.3, 0.45, 1.25); g.fillStyle = '#0e0a08'; g.fill(); daire(g, cx + s * 3.2 - 0.5, 8.6, 0.35); g.fillStyle = '#fff'; g.fill(); }
  cokgen(g, [cx - 0.9, 11.8, cx + 0.9, 11.8, cx, 12.8]); g.fillStyle = '#d0707a'; g.fill();
  g.beginPath(); g.moveTo(cx, 12.8); g.lineTo(cx, 13.6); g.quadraticCurveTo(cx - 1, 14.4, cx - 1.6, 13.8); g.moveTo(cx, 13.6); g.quadraticCurveTo(cx + 1, 14.4, cx + 1.6, 13.8); g.strokeStyle = '#5a3a2a'; g.lineWidth = 0.4; g.stroke();
  for (const s of [-1, 1]) for (const d of [-0.6, 0.6]) cizgi(g, cx + s * 3, 13.2 + d, cx + s * 7.6, 12.6 + d * 2.2, 'rgba(255,255,255,0.75)', 0.3);
}

/* Kirpi — 36×27, sola bakar: kahve dikenli sırt, kum yüz, kara burun */
export function kirpi(g) {
  const yuz = '#d9b36a';
  yerGolgesi(g, 18, 26, 14, 1.4, 0.3);
  for (const x of [10, 14, 24, 28]) { kapsul(g, x, 20, x, 24.4, 1.4); boya(g, ton(yuz, -0.25)); }
  elips(g, 19, 17.6, 13, 6.6); boya(g, dog(g, 0, 11, 0, 24, [ton(yuz, 0.1), ton(yuz, -0.1)]));
  // dikenler: arkadan öne sıra sıra
  for (let k = 0; k < 3; k++) {
    g.beginPath(); const y0 = 18 - k * 1.6;
    g.moveTo(9.6 + k * 1.4, y0 + 2);
    for (let i = 0; i <= 12; i++) { const t = i / 12, a = Math.PI * (1 - t), x = 21 + Math.cos(a) * (12.6 - k * 1.6), y = y0 - Math.sin(a) * (10.6 - k * 1.8); const ux = Math.cos(a) * 2.6, uy = -Math.sin(a) * 2.6; g.lineTo(x, y); g.lineTo(x + ux + 0.8, y + uy); }
    g.lineTo(33, y0 + 2); g.closePath();
    boya(g, dog(g, 0, y0 - 12, 0, y0 + 2, [k === 2 ? '#a07a50' : '#7a5a3a', k === 0 ? '#3a2a1c' : '#5a4030']), OL, 0.4);
  }
  for (let i = 0; i < 9; i++) { const a = Math.PI * (0.15 + i * 0.08), x = 21 + Math.cos(a) * 8, y = 13 - Math.sin(a) * 6; cizgi(g, x, y, x + Math.cos(a) * 2.4, y - Math.sin(a) * 2.4, '#e8d4b0', 0.4); }
  // yüz (sola uzanan sivri burun)
  egri(g, [12, 13, 9, 13.4, 3.4, 17.4, 1.6, 19.2, 3.4, 20.6, 9, 21.4, 13, 20]); boya(g, dai(g, 8, 16, 0.5, 8, [ton(yuz, 0.25), yuz, ton(yuz, -0.18)]));
  daire(g, 1.9, 19.2, 1.2); boya(g, dai(g, 1.5, 18.8, 0, 1.3, ['#5a5a5a', '#0e0a08']), null);
  goz(g, 7, 16.6, 1.05, '#1a120a', -1);
  elips(g, 10.6, 13.8, 1.3, 1.6); boya(g, ton(yuz, -0.12), OL, 0.4);
  g.beginPath(); g.moveTo(3.6, 20.6); g.quadraticCurveTo(5, 21.4, 6.4, 20.8); g.strokeStyle = '#6a4a3a'; g.lineWidth = 0.4; g.stroke();
}

const ucte = (ciz) => (g) => { g.scale(1 / 3, 1 / 3); ciz(g); };
const YABAN = {
  kangalcik, balarisi: (g) => balarisi(g), gelinbocegi, esek: (g) => esek(g), kuzucuk, tekir: (g) => tekir(g), kirpi,
};
for (const [id, f] of Object.entries(YABAN)) hdKaydet('y_' + id, ucte(f));
