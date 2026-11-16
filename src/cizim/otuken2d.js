// Tamga Yolu 2D — Ötüken ve bozkır avcıları HD (Çizim planı B3).
// Fidancık, Ulu Çınar; Karsak ve taşla dönüşen üç karsak (Su, Gök, Od); Arslancık, Arslan, Ulu Arslan, Turan Kaplanı;
// Tazı, Ceylan, Kulan, Argali. Kutular eski piksel kalıbının 3 katı; yön eski kalıpla aynı
// (Kulan sağa, ötekiler sola ya da önden bakar; savaşta yoldaş aynalanır).
import { OL, ton, daire, elips, kutu, kapsul, cokgen, egri, boya, dog, dai, cizgi, goz, yerGolgesi } from './kalem.js';
import { hdKaydet } from '../netlik.js';

const rgb = (h) => `${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)}`;
const govdeBoya = (g, x0, x1, c) => dog(g, x0, 0, x1, 0, [ton(c, 0.18), c, ton(c, -0.25)]);
// Hale: aynı rengin saydamına söner (GELISIM G42)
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
const damla = (g, x, y, s = 1, a = 0.85) => { g.beginPath(); g.moveTo(x, y - 1.1 * s); g.quadraticCurveTo(x + 0.8 * s, y + 0.2 * s, x, y + 0.7 * s); g.quadraticCurveTo(x - 0.8 * s, y + 0.2 * s, x, y - 1.1 * s); g.fillStyle = `rgba(150,200,240,${a})`; g.fill(); daire(g, x - 0.2 * s, y, 0.2 * s); g.fillStyle = '#fff'; g.fill(); };
// Ot öbeği (yerde)
function ot(g, x, y, s = 1, renk = '#7a9a4a') {
  for (const [dx, h, e] of [[-1, 3, -0.8], [0, 4.2, 0.2], [1, 3.2, 0.9], [-0.4, 2.4, -1.4]]) { g.beginPath(); g.moveTo(x + dx * s, y); g.quadraticCurveTo(x + dx * s + e * 0.4 * s, y - h * 0.6 * s, x + dx * s + e * s, y - h * s); g.strokeStyle = renk; g.lineWidth = 0.55 * s; g.lineCap = 'round'; g.stroke(); }
}
// Çınar yaprağı (beş loplu el)
function cinarYaprak(g, x, y, r, a, renk) {
  g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(0, r * 0.9);
  const L = [[-1, 0.15], [-0.75, -0.55], [0, -1], [0.75, -0.55], [1, 0.15]];
  let ilk = true;
  for (const [lx, ly] of L) { const tx = lx * r, ty = ly * r; if (ilk) { g.quadraticCurveTo(-r * 0.5, r * 0.6, tx, ty); ilk = false; } else g.quadraticCurveTo(tx * 0.35, ty * 0.35, tx, ty); }
  g.quadraticCurveTo(r * 0.5, r * 0.6, 0, r * 0.9); g.closePath();
  boya(g, dai(g, -r * 0.3, -r * 0.3, 0, r * 1.2, [ton(renk, 0.3), renk, ton(renk, -0.3)]), OL, 0.35);
  g.strokeStyle = `rgba(${rgb(ton(renk, -0.45))},0.6)`; g.lineWidth = 0.22;
  for (const [lx, ly] of L) { g.beginPath(); g.moveTo(0, r * 0.4); g.lineTo(lx * r * 0.8, ly * r * 0.8); g.stroke(); }
  g.restore();
}

/* ---------------- Fidancık — 33×33, önden: tohum gövdeli fidan yavrusu, başında iki yaprak, kök ayaklar ---------------- */
export function fidancik(g) {
  const T = '#7a4a26', TA = '#a8703e', Y = '#6aa83a';
  g.translate(0, 0.4);
  hale(g, 16.5, 8, 9, '#fff4b0', 0.35);   // başına düşen gün ışığı
  yerGolgesi(g, 16.5, 31.4, 10, 1.4, 0.3);
  // kök ayaklar (toprağa tutunan)
  for (const s of [-1, 1]) {
    g.beginPath(); g.moveTo(16.5 + s * 4, 27); g.quadraticCurveTo(16.5 + s * 7, 30, 16.5 + s * 10.4, 31); g.quadraticCurveTo(16.5 + s * 7, 31.4, 16.5 + s * 5, 30.8); g.quadraticCurveTo(16.5 + s * 3, 31.6, 16.5 + s * 1.6, 31); g.closePath();
    boya(g, govdeBoya(g, 16.5 - 10, 16.5 + 10, ton(T, -0.1)), OL, 0.45);
  }
  // gövde: tohum (alt geniş, üst sivri)
  const gv = [16.5, 10, 23, 13.6, 26.4, 21, 24.6, 28.4, 16.5, 30.6, 8.4, 28.4, 6.6, 21, 10, 13.6];
  egri(g, gv); boya(g, dai(g, 13, 16, 1, 16, [ton(TA, 0.25), TA, T, ton(T, -0.3)]), OL, 0.6);
  kirp(g, gv, () => {
    // tohum kabuğu damarları
    g.strokeStyle = 'rgba(60,30,10,0.4)'; g.lineWidth = 0.4;
    for (const d of [-6, -3, 3, 6]) { g.beginPath(); g.moveTo(16.5 + d * 0.3, 11); g.quadraticCurveTo(16.5 + d * 1.35, 21, 16.5 + d * 0.9, 30); g.stroke(); }
    elips(g, 12.6, 15, 3, 2, -0.6); g.fillStyle = 'rgba(255,240,200,0.35)'; g.fill();
    elips(g, 16.5, 29, 9, 2.6); g.fillStyle = 'rgba(40,20,6,0.25)'; g.fill();
  });
  // filiz: sap ve iki yaprak
  g.beginPath(); g.moveTo(16.5, 11); g.quadraticCurveTo(16, 7, 17, 4.4); g.strokeStyle = OL; g.lineWidth = 1.5; g.stroke(); g.strokeStyle = '#5a8a2a'; g.lineWidth = 0.8; g.stroke();
  for (const [s, a, r] of [[-1, -0.5, 1], [1, 0.4, 0.9]]) {
    g.save(); g.translate(17, 4.6); g.rotate(a); g.scale(s, 1);
    g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(3.4 * r, -4.6 * r, 9 * r, -2.4 * r); g.quadraticCurveTo(5 * r, 2.4 * r, 0, 0); g.closePath();
    boya(g, dog(g, 0, -4, 0, 2, [ton(Y, 0.3), Y, ton(Y, -0.25)]), OL, 0.45);
    g.beginPath(); g.moveTo(0.4, 0); g.quadraticCurveTo(4 * r, -1.6 * r, 8.4 * r, -2.2 * r); g.strokeStyle = 'rgba(40,80,20,0.6)'; g.lineWidth = 0.3; g.stroke();
    g.restore();
  }
  damla(g, 23.6, 3, 0.8);   // yaprakta çiy
  // yüz: kocaman meraklı gözler, yanak, gülümseme
  for (const x of [13, 20]) goz(g, x, 19.4, 2.1, '#3a6a1a', 0.1);
  for (const x of [10.4, 22.6]) { elips(g, x, 23, 1.6, 0.9); g.fillStyle = 'rgba(240,130,110,0.5)'; g.fill(); }
  g.beginPath(); g.moveTo(14.6, 23.4); g.quadraticCurveTo(16.5, 25.6, 18.4, 23.4); g.closePath(); boya(g, '#a8322a', OL, 0.4);
  // kollar: iki minik kök dal
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(16.5 + s * 8.4, 21); g.quadraticCurveTo(16.5 + s * 11, 19.4, 16.5 + s * 11.6, 16.6); g.strokeStyle = OL; g.lineWidth = 1.4; g.stroke(); g.strokeStyle = TA; g.lineWidth = 0.7; g.stroke(); }
  for (const [x, y] of [[4.4, 16], [28.6, 15.4]]) { cinarYaprak(g, x, y, 1.1, 0.3, Y); }
  for (const [x, y] of [[3, 6], [30, 9], [27, 25]]) kivilcim(g, x, y, 0.35, '#fff0a0');
}

/* ---------------- Ulu Çınar — 42×45, önden: ulu çınar iyesi; beş loplu yapraktan taç, alacalı kabuk, kökler ---------------- */
export function ulucinar(g) {
  const K = '#8a7a5a', KA = '#c8bc98', Y = '#4a8a2a', YA = '#7ab84a';
  hale(g, 21, 14, 22, '#fff2b0', 0.3);
  yerGolgesi(g, 21, 43.4, 17, 1.6, 0.32);
  // kökler (yere yayılan)
  for (const [s, u] of [[-1, 1], [1, 1], [-1, 0.6], [1, 0.6]]) {
    g.beginPath(); g.moveTo(21 + s * 5, 35); g.quadraticCurveTo(21 + s * 9 * u, 40, 21 + s * (12 + 6 * u), 43.4); g.quadraticCurveTo(21 + s * 8 * u, 42.6, 21 + s * 3, 40.6); g.closePath();
    boya(g, govdeBoya(g, 2, 40, ton(K, -0.1)), OL, 0.5);
  }
  // gövde (geniş, alacalı)
  const gv = [14.6, 42, 15.6, 32, 16, 22, 21, 19.6, 26, 22, 26.4, 32, 27.4, 42, 21, 43];
  egri(g, gv); boya(g, govdeBoya(g, 14, 28, K), OL, 0.65);
  kirp(g, gv, () => {
    const r = rnd(41);   // çınarın alacalı kabuğu: kabuk soyulmuş açık lekeler
    for (let i = 0; i < 14; i++) { const x = 15 + r() * 12, y = 21 + r() * 21; elips(g, x, y, 1 + r() * 1.6, 0.7 + r() * 1.2, r() * 2); g.fillStyle = r() > 0.4 ? `rgba(${rgb(KA)},0.75)` : 'rgba(150,170,110,0.45)'; g.fill(); }
    g.strokeStyle = 'rgba(40,30,16,0.35)'; g.lineWidth = 0.35;
    for (const x of [17, 20.4, 24.6]) { g.beginPath(); g.moveTo(x, 22); g.quadraticCurveTo(x + 0.8, 32, x - 0.4, 42); g.stroke(); }
    elips(g, 25.4, 32, 1.8, 10); g.fillStyle = 'rgba(30,20,10,0.25)'; g.fill();
  });
  // dal kollar (yukarı açılmış)
  for (const s of [-1, 1]) {
    g.beginPath(); g.moveTo(21 + s * 4.6, 26); g.quadraticCurveTo(21 + s * 10, 24, 21 + s * 13, 18); g.strokeStyle = OL; g.lineWidth = 3; g.stroke(); g.strokeStyle = K; g.lineWidth = 1.8; g.stroke();
    g.beginPath(); g.moveTo(21 + s * 11, 21); g.lineTo(21 + s * 15.4, 21); g.strokeStyle = OL; g.lineWidth = 1.6; g.stroke(); g.strokeStyle = K; g.lineWidth = 0.8; g.stroke();
  }
  // taç: yaprak bulutları (arkadan öne)
  const T = [[9, 18, 7.2], [33, 18, 7.2], [14, 11.6, 7.4], [28, 11.6, 7.4], [21, 8.8, 7.8], [21, 17, 8.2], [5, 23.6, 4], [37, 23.6, 4]];
  for (const [x, y, r] of T) { daire(g, x, y, r + 0.7); g.fillStyle = OL; g.fill(); }
  for (const [x, y, r] of T) { daire(g, x, y, r); g.fillStyle = dai(g, x - r * 0.35, y - r * 0.4, 0.5, r * 1.2, [ton(YA, 0.25), YA, Y, ton(Y, -0.3)]); g.fill(); }
  const r2 = rnd(77);
  for (let i = 0; i < 26; i++) { const [x, y, r] = T[i % T.length]; const a = r2() * 6.28, d = r2() * r * 0.8; cinarYaprak(g, x + Math.cos(a) * d, y + Math.sin(a) * d - 0.6, 1.6 + r2() * 0.6, r2() * 6.28, r2() > 0.5 ? YA : ton(Y, 0.1)); }
  // kenara taşan yapraklar
  for (const [x, y, a] of [[1.6, 23.4, -0.6], [40.4, 23.4, 0.6], [13, 4.4, -0.3], [29, 4.4, 0.3], [3.4, 17, -0.9], [38.6, 17, 0.9]]) cinarYaprak(g, x, y, 2, a, Y);
  // çınar topçukları (meyve)
  for (const [x, y] of [[11, 24], [31, 24], [24.6, 20.4]]) { cizgi(g, x, y - 2, x, y, '#5a4020', 0.35); daire(g, x, y + 0.6, 0.9); boya(g, dai(g, x - 0.3, y + 0.3, 0, 1, ['#c8a060', '#7a5a2a']), OL, 0.3); }
  // yüz (gövdede, bilge ve yaşlı)
  for (const x of [18.4, 23.6]) {
    elips(g, x, 27.4, 1.9, 1.3); g.fillStyle = 'rgba(40,24,10,0.6)'; g.fill();
    goz(g, x, 27.6, 1.2, '#2a5a1a', 0);
    g.beginPath(); g.moveTo(x - 2, 25.6); g.quadraticCurveTo(x, 24.6, x + 2, 25.8); g.strokeStyle = '#e8e0c8'; g.lineWidth = 0.6; g.stroke();   // ak kaş
  }
  g.beginPath(); g.moveTo(18.4, 32); g.quadraticCurveTo(21, 33.6, 23.6, 32); g.quadraticCurveTo(21, 34.8, 18.4, 32); g.closePath(); boya(g, '#5a2010', OL, 0.4);
  // yosun sakal
  g.beginPath(); g.moveTo(17.6, 33.4); g.quadraticCurveTo(21, 39, 24.4, 33.4); g.quadraticCurveTo(21, 36, 17.6, 33.4); g.closePath(); boya(g, dog(g, 0, 33, 0, 38, ['#9ac06a', '#5a8a3a']), OL, 0.4);
  // gün ışığında süzülen yapraklar ve zerreler
  for (const [x, y, a] of [[4, 34, 0.6], [38, 36, -0.8], [34, 30, 1.6]]) cinarYaprak(g, x, y, 1.3, a, '#c8a040');
  for (const [x, y] of [[7, 5], [35, 5], [3, 30], [39, 30], [21, 1.2]]) kivilcim(g, x, y, 0.35, '#fff0a0');
}

/* ---------------- Karsak — 42×33, sola bakar: bozkır tilkisi; iri kulak, ak çene, gür kuyruk. Taşla üç yöne dönüşür ---------------- */
export function karsak(g, P = { ana: '#c8a070', acik: '#e8cfa0', ak: '#f4ece0', uc: '#3a2a1c', tur: null }) {
  const { ana, acik, ak } = P, koyu = ton(ana, -0.32);
  g.translate(0.4, 0.2);
  if (P.tur === 'su') hale(g, 22, 18, 20, '#8ad0ff', 0.3);
  if (P.tur === 'gok') hale(g, 22, 16, 20, '#ffe680', 0.35);
  if (P.tur === 'od') hale(g, 22, 18, 20, '#ff8a3a', 0.3);
  yerGolgesi(g, 21, 31.4, 15, 1.4, 0.3);
  // gür kuyruk (sağda, yukarı kıvrık)
  const ky = [26, 26, 33, 27, 38.4, 22.6, 40.6, 15, 39, 9.6, 36.6, 13, 35.4, 19, 31, 22.6, 26, 22.6];
  egri(g, ky); boya(g, dai(g, 36, 16, 1, 12, [acik, ana, koyu]), OL, 0.55);
  kirp(g, ky, () => {
    kurkCiz(g, 25, 8, 42, 28, `rgba(${rgb(koyu)},0.45)`, 1.8, 1.4, -0.4, 11);
    if (P.tur === 'su') { elips(g, 39.6, 11, 3, 3.6); g.fillStyle = dog(g, 0, 8, 0, 15, ['#e8f6ff', '#7fc4f0']); g.fill(); }
    else if (P.tur !== 'od') { elips(g, 39.6, 10.6, 2.8, 3.4); g.fillStyle = P.uc; g.fill(); }
  });
  if (P.tur === 'od') {   // kuyruk ucunda alev
    for (const [s, k] of [[1, '#ff5a2a'], [0.7, '#ffa83a'], [0.4, '#fff0a0']]) { g.beginPath(); g.moveTo(37.4, 13); g.quadraticCurveTo(36 - s, 8 - s * 3, 40, 1.6 + (1 - s) * 4); g.quadraticCurveTo(43 + s, 7, 41.4, 12.6); g.closePath(); g.fillStyle = k; g.fill(); }
    g.beginPath(); g.moveTo(37.4, 13); g.quadraticCurveTo(35, 7, 40, 1.6); g.quadraticCurveTo(44, 7, 41.4, 12.6); g.strokeStyle = OL; g.lineWidth = 0.45; g.stroke();
  }
  if (P.tur === 'gok') for (const [x, y] of [[41, 6], [38, 4.6]]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 1, y + 1.6); g.lineTo(x - 0.2, y + 1.8); g.lineTo(x + 0.8, y + 3.6); g.strokeStyle = '#fff2a0'; g.lineWidth = 0.5; g.stroke(); }
  // uzak bacaklar
  for (const x of [17.6, 27.6]) { kapsul(g, x, 23, x, 30, 1.5); boya(g, koyu, OL, 0.45); }
  // gövde (oturmaya hazır, dikkatli)
  const gv = [12, 18, 17, 14.6, 25, 15, 30, 17.4, 31, 23, 28, 28, 20, 28.6, 14, 26];
  egri(g, gv); boya(g, dai(g, 20, 17, 1, 15, [ton(acik, 0.15), acik, ana, koyu]), OL, 0.6);
  kirp(g, gv, () => {
    kurkCiz(g, 12, 14, 32, 29, `rgba(${rgb(koyu)},0.35)`, 2, 1.4, 0.7, 23);
    egri(g, [12, 22, 16, 21, 22, 25, 22, 30, 12, 30]); g.fillStyle = ak; g.fill();   // ak göğüs/karın
    if (P.tur === 'su') for (const [x, y] of [[20, 18], [24, 20], [27, 17.6]]) { g.beginPath(); g.arc(x, y, 1.1, 0.2, Math.PI - 0.2); g.strokeStyle = 'rgba(220,240,255,0.7)'; g.lineWidth = 0.35; g.stroke(); }   // pul pırıltısı
    if (P.tur === 'gok') for (const [x, y] of [[20, 17], [26, 19]]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 1.4, y + 1); g.lineTo(x + 0.4, y + 1.4); g.lineTo(x + 1.6, y + 2.8); g.strokeStyle = '#fff6c0'; g.lineWidth = 0.45; g.stroke(); }
    if (P.tur === 'od') { elips(g, 23, 16, 7, 2); g.fillStyle = 'rgba(255,200,90,0.45)'; g.fill(); }
  });
  // yakın bacaklar (ince, kara ayak)
  for (const x of [14.4, 25]) {
    egri(g, [x - 1.8, 22, x + 1.8, 22, x + 1.2, 28, x + 1, 30.8, x - 1, 30.8, x - 1.2, 28]); boya(g, govdeBoya(g, x - 2, x + 2, acik), OL, 0.5);
    elips(g, x - 0.5, 31, 1.8, 0.9); boya(g, P.tur ? ton(ana, -0.4) : '#3a2a1c', OL, 0.4);
  }
  // baş
  const bs = [2, 15.6, 5, 12.4, 9.4, 8.6, 14.6, 8.4, 17.6, 11.6, 17, 17, 13, 19.6, 6.4, 18];
  // kulaklar (iri, sivri)
  for (const [x, s, a] of [[13.6, 1, 1], [9.6, 0.92, 0.8]]) {
    g.beginPath(); g.moveTo(x - 2.4, 10); g.quadraticCurveTo(x - 1.4, 3, x + 0.6 * s, 0.6); g.quadraticCurveTo(x + 3, 5, x + 2.8, 10.4); g.closePath();
    boya(g, govdeBoya(g, x - 3, x + 3, a === 1 ? ana : koyu), OL, 0.5);
    g.beginPath(); g.moveTo(x - 1.2, 9.6); g.quadraticCurveTo(x - 0.6, 4.6, x + 0.5 * s, 2.6); g.quadraticCurveTo(x + 1.8, 5.6, x + 1.6, 9.8); g.closePath(); g.fillStyle = P.tur === 'od' ? '#ffd27a' : '#f6dcc8'; g.fill();
    if (P.tur !== 'su') { g.beginPath(); g.moveTo(x - 0.6, 3); g.lineTo(x + 0.6 * s, 0.6); g.lineTo(x + 1.4, 2.6); g.closePath(); g.fillStyle = P.tur === 'od' ? '#7a1a10' : P.uc; g.fill(); }
  }
  egri(g, bs); boya(g, dai(g, 10, 11, 0.5, 9, [ton(acik, 0.22), acik, ana]), OL, 0.6);
  kirp(g, bs, () => {
    egri(g, [2, 16, 7, 15, 12, 16.6, 15, 19.6, 6, 19.6]); g.fillStyle = ak; g.fill();   // ak çene
    elips(g, 11, 10, 3.6, 1.2, -0.2); g.fillStyle = 'rgba(255,250,235,0.4)'; g.fill();
    if (P.tur === 'su') { for (const s of [0, 1]) { g.beginPath(); g.moveTo(14 + s * 1.4, 13); g.quadraticCurveTo(15.6 + s * 1.4, 15, 14 + s * 1.4, 17); g.strokeStyle = 'rgba(30,60,100,0.6)'; g.lineWidth = 0.4; g.stroke(); } }   // solungaç izi
  });
  if (P.tur === 'su') { g.beginPath(); g.moveTo(16, 10); g.quadraticCurveTo(21, 8, 21.6, 13); g.quadraticCurveTo(19, 11.6, 17, 13.4); g.closePath(); boya(g, dog(g, 16, 0, 22, 0, ['#bfe6ff', '#4a90c8']), OL, 0.4); }   // boyun yüzgeci
  if (P.tur === 'gok') { for (const [x, y] of [[16.6, 10], [17.6, 13], [16.6, 16]]) { g.beginPath(); g.moveTo(x - 1, y - 1); g.lineTo(x + 3, y); g.lineTo(x - 1, y + 1.2); g.closePath(); boya(g, '#fff2b0', OL, 0.35); } }   // diken yele
  if (P.tur === 'od') { for (const [x, y] of [[16.4, 9.6], [17.4, 13.4]]) { g.beginPath(); g.moveTo(x - 1, y); g.quadraticCurveTo(x + 2, y - 2.4, x + 3.6, y - 3.4); g.quadraticCurveTo(x + 2.4, y + 0.6, x, y + 2); g.closePath(); boya(g, dog(g, x, y - 3, x, y + 2, ['#ffe08a', '#ff6a2a']), OL, 0.35); } }   // alev yele
  // burun, ağız, göz, bıyık
  elips(g, 2.2, 15, 1.2, 1); boya(g, '#1a120a', null); daire(g, 1.8, 14.6, 0.35); g.fillStyle = 'rgba(255,255,255,0.7)'; g.fill();
  g.beginPath(); g.moveTo(2.6, 16.4); g.quadraticCurveTo(5, 17.6, 7.4, 16.4); g.strokeStyle = '#4a3020'; g.lineWidth = 0.4; g.stroke();
  const iris = { su: '#2a6aa8', gok: '#c89a10', od: '#c84a10' }[P.tur] || '#8a5a14';
  goz(g, 8.6, 12.6, 1.5, iris, -0.6);
  g.beginPath(); g.moveTo(5.4, 12.4); g.lineTo(7.2, 12.8); g.strokeStyle = OL; g.lineWidth = 0.5; g.stroke();   // tilki gözü sürmesi
  for (const d of [-0.5, 0.5]) cizgi(g, 3.4, 15.6 + d, -0.4, 15 + d * 2.4, 'rgba(255,255,255,0.7)', 0.22);
  // tür süsleri
  if (P.tur === 'su') { for (const [x, y, s] of [[4, 3, 0.9], [1, 7, 0.6], [32, 2, 0.7], [41, 26, 0.6]]) damla(g, x, y, s); }
  if (P.tur === 'gok') for (const [x, y, r] of [[3, 4, 0.5], [22, 2, 0.4], [33, 30, 0.4], [1, 24, 0.45]]) kivilcim(g, x, y, r, '#fff0a0');
  if (P.tur === 'od') for (const [x, y, r] of [[36, 2, 0.45], [33, 6, 0.35], [2, 4, 0.4], [26, 10, 0.3]]) kivilcim(g, x, y, r, '#ff9a3a');
  if (!P.tur) { ot(g, 34, 31.4, 0.9); ot(g, 3, 31.4, 0.8); }
}

/* ---------------- Arslancık — 36×33, önden: benekli arslan yavrusu, yelesi yeni çıkan kabarık tutam ---------------- */
export function arslancik(g) {
  const cx = 18, A = '#d8a050', AA = '#f0c878', AK = ton('#d8a050', -0.3), AKC = '#fbf0dc', Y = '#c8783a';
  yerGolgesi(g, cx, 31.6, 11.6, 1.5, 0.3);
  // kuyruk (püsküllü uç)
  g.beginPath(); g.moveTo(25, 28); g.quadraticCurveTo(32, 29, 32, 22); g.quadraticCurveTo(31, 26.6, 25.6, 25.6); g.closePath(); boya(g, govdeBoya(g, 25, 33, A));
  elips(g, 32, 21, 1.4, 2); boya(g, '#6a3a1a', OL, 0.4);
  // gövde (oturan)
  const gv = [9, 30.6, 8.6, 22.4, 11.6, 17.4, cx, 16.2, 24.4, 17.4, 27.4, 22.4, 27, 30.6, cx, 31.6];
  egri(g, gv); boya(g, dai(g, 14, 19, 1, 14, [AA, A, AK]));
  kirp(g, gv, () => {
    egri(g, [13.4, 31, 13, 24, cx, 20, 23, 24, 22.6, 31]); g.fillStyle = AKC; g.fill();
    for (const [x, y] of [[10.6, 21], [11.6, 24.4], [25, 21.4], [24.6, 24.6], [10.4, 27.6], [26, 27.8]]) { daire(g, x, y, 0.75); g.fillStyle = 'rgba(140,90,40,0.45)'; g.fill(); }   // yavru benekleri
  });
  for (const x of [12.6, 23.4]) { kapsul(g, x, 25.4, x, 29.8, 2.4); boya(g, govdeBoya(g, x - 2.4, x + 2.4, AA)); elips(g, x, 30.4, 3, 1.4); boya(g, AKC, OL, 0.45); for (const d of [-1, 0, 1]) cizgi(g, x + d, 30, x + d, 31.4, 'rgba(90,50,20,0.5)', 0.35); }
  // yeni çıkan yele (kabarık tutam, başın ardında)
  for (let i = 0; i < 11; i++) { const a = Math.PI * (0.95 + i * 0.11); const x = cx + Math.cos(a) * 9.4, y = 9.6 + Math.sin(a) * 8.6; elips(g, x, y, 2.6, 2, a); boya(g, dai(g, x, y, 0, 3, [ton(Y, 0.25), Y]), OL, 0.4); }
  // kulaklar
  for (const s of [-1, 1]) { daire(g, cx + s * 6.6, 3.8, 2.6); boya(g, A, OL, 0.5); daire(g, cx + s * 6.6, 4.1, 1.3); g.fillStyle = '#6a3a1a'; g.fill(); }
  // baş
  const bs = [cx - 8.4, 10.6, cx - 7, 3.6, cx, 2.6, cx + 7, 3.6, cx + 8.4, 10.6, cx + 5.6, 16, cx, 17, cx - 5.6, 16];
  egri(g, bs); boya(g, dai(g, cx - 2, 6, 0.5, 11, [AA, A, AK]));
  kirp(g, bs, () => {
    egri(g, [cx - 5.6, 12, cx - 3.6, 9.6, cx, 10.4, cx + 3.6, 9.6, cx + 5.6, 12, cx + 3.6, 16.4, cx, 17.2, cx - 3.6, 16.4]); g.fillStyle = AKC; g.fill();
    for (const s of [-1, 1]) for (const [x, y] of [[4.2, 13.2], [5, 14.6], [4, 15.6]]) { daire(g, cx + s * x, y, 0.32); g.fillStyle = 'rgba(80,50,30,0.6)'; g.fill(); }   // bıyık kökleri
    elips(g, cx, 4.4, 3.4, 1.3); g.fillStyle = 'rgba(255,245,220,0.35)'; g.fill();
  });
  // alında kabarık tutam
  g.beginPath(); g.moveTo(cx - 2, 3); g.quadraticCurveTo(cx - 1, -0.6, cx + 0.6, 2.4); g.quadraticCurveTo(cx + 1.4, 0, cx + 2.4, 3.2); g.strokeStyle = OL; g.lineWidth = 1.3; g.stroke(); g.strokeStyle = Y; g.lineWidth = 0.7; g.stroke();
  goz(g, cx - 3.2, 8.6, 1.6, '#c8902a', 0.15); goz(g, cx + 3.2, 8.6, 1.6, '#c8902a', -0.15);
  g.beginPath(); g.moveTo(cx - 1.4, 11.6); g.lineTo(cx + 1.4, 11.6); g.lineTo(cx, 13); g.closePath(); boya(g, '#8a4a3a', OL, 0.4);
  g.beginPath(); g.moveTo(cx - 2.2, 14.2); g.quadraticCurveTo(cx - 1, 15.2, cx, 13.2); g.quadraticCurveTo(cx + 1, 15.2, cx + 2.2, 14.2); g.strokeStyle = '#6a4a3a'; g.lineWidth = 0.4; g.stroke();
  elips(g, cx + 1, 15.2, 0.9, 0.6); g.fillStyle = '#e88a8a'; g.fill();   // küçük dil (esner gibi)
  for (const s of [-1, 1]) for (const d of [-0.6, 0.6]) cizgi(g, cx + s * 4, 13.4 + d, cx + s * 7.4, 13 + d * 2, 'rgba(255,255,255,0.75)', 0.25);
}

/* ---------------- Arslan soyu — 72×36, sola bakar: ulu kedi gövdesi; yele, kuyruk püskülü. Turan kaplanında çizgi ---------------- */
export function arslan(g, P = { ana: '#c8963e', acik: '#e8c070', karin: '#f4e2bc', yele: '#a8642a', yeleA: '#e0a050', cizgi: null, hale: null, ulu: false }) {
  const { ana, acik, karin } = P, koyu = ton(ana, -0.32);
  g.translate(0.6, 0.3);
  if (P.hale) hale(g, 24, 16, 30, P.hale, 0.38);
  yerGolgesi(g, 38, 34.6, 30, 1.6, 0.32);
  // kuyruk (aşağı kıvrık, uçta püskül)
  g.beginPath(); g.moveTo(60, 15); g.quadraticCurveTo(67.6, 15, 67.6, 22); g.quadraticCurveTo(67.4, 26, 69.4, 27);
  g.strokeStyle = OL; g.lineWidth = 2.4; g.stroke(); g.strokeStyle = acik; g.lineWidth = 1.4; g.stroke();
  if (P.cizgi) for (const t of [0.3, 0.55, 0.8]) { const x = 60 + 7.6 * t, y = 15 + 9 * t * t; cizgi(g, x - 0.4, y - 0.8, x + 0.5, y + 0.8, P.cizgi, 0.8); }
  elips(g, 69.6, 28, 1.9, 2.4, 0.3); boya(g, P.cizgi ? P.cizgi : dai(g, 69, 27, 0, 3, [ton(P.yele, 0.2), P.yele]), OL, 0.45);
  if (P.ulu) kivilcim(g, 70.4, 29.6, 0.45, '#ffd060');
  // uzak bacaklar
  for (const x of [26, 56]) { kapsul(g, x, 22, x - 0.6, 32.6, 2.6); boya(g, govdeBoya(g, x - 3, x + 3, koyu), OL, 0.5); elips(g, x - 1.2, 33.4, 2.8, 1.2); boya(g, koyu, OL, 0.45); }
  // gövde (uzun, kaslı, karın hafif sarkık)
  const gv = [16, 14, 25, 9.6, 33, 10.6, 41, 11.4, 52, 10, 60, 11.4, 62.6, 17, 60, 23.4, 50, 24.4, 40, 23.6, 28, 25.6, 17, 22.4];
  egri(g, gv); boya(g, dai(g, 36, 12, 2, 34, [ton(acik, 0.2), acik, ana, koyu]), OL, 0.65);
  kirp(g, gv, () => {
    elips(g, 40, 25.4, 22, 3.6); g.fillStyle = `rgba(${rgb(karin)},0.8)`; g.fill();
    if (P.cizgi) {   // kaplan çizgileri: sırttan aşağı inen sivri kara vuruşlar
      for (let i = 0; i < 9; i++) { const x = 24 + i * 4.4, u = 7 + (i % 3) * 2.2; g.beginPath(); g.moveTo(x - 1, 10); g.quadraticCurveTo(x + 1.4, 10 + u * 0.5, x + 0.2, 10 + u); g.quadraticCurveTo(x + 0.4, 10 + u * 0.5, x - 2.2, 10); g.closePath(); g.fillStyle = P.cizgi; g.fill(); }
    } else kurkCiz(g, 18, 11, 62, 24, `rgba(${rgb(koyu)},0.25)`, 2.8, 1.6, 0.8, 37);
    elips(g, 52, 16, 6, 5); g.fillStyle = 'rgba(255,240,210,0.18)'; g.fill();   // but kası ışığı
    elips(g, 40, 11.6, 17, 1.6); g.fillStyle = 'rgba(255,248,225,0.35)'; g.fill();
    elips(g, 58, 18, 3, 6); g.fillStyle = 'rgba(30,14,4,0.2)'; g.fill();
  });
  // yakın bacaklar (güçlü, pençe)
  for (const x of [30, 60]) {
    egri(g, [x - 4.4, 16, x + 4, 16, x + 3.4, 27, x + 2.6, 32.6, x - 2.6, 32.6, x - 3.4, 26]); boya(g, govdeBoya(g, x - 4.4, x + 4, acik), OL, 0.55);
    if (P.cizgi) for (const y of [21, 25]) cizgi(g, x + 3, y, x + 0.6, y + 0.8, P.cizgi, 0.7);
    elips(g, x - 1, 33.2, 4, 1.6); boya(g, dai(g, x - 2, 32.6, 0.2, 4, [karin, acik]), OL, 0.5);
    for (const d of [-2.2, -0.6, 1]) cizgi(g, x - 1.4 + d, 33, x - 1.6 + d, 34.4, ton(ana, -0.5), 0.4);
  }
  // yele (başın ardında, sırta dökülen) — kaplanda yanak tüyü
  if (P.yele) {
    egri(g, [4, 8, 8, 2.6, 15, 1.4, 22, 4.6, 25, 12, 24, 20, 19, 25, 11, 25.6, 5.6, 21]); boya(g, dai(g, 14, 9, 1, 15, [ton(P.yeleA, 0.25), P.yeleA, P.yele, ton(P.yele, -0.3)]), OL, 0.6);
    kirp(g, [4, 8, 8, 2.6, 15, 1.4, 22, 4.6, 25, 12, 24, 20, 19, 25, 11, 25.6, 5.6, 21], () => kurkCiz(g, 4, 1, 26, 26, `rgba(${rgb(ton(P.yele, -0.45))},0.5)`, 1.8, 2.2, 0.5, 71));
    const r = rnd(P.ulu ? 59 : 53);   // yele tutamları kenarda taşar
    for (let i = 0; i < 26; i++) {
      const a = -Math.PI * 0.6 + (i / 25) * Math.PI * 1.22, d = 7 + r() * 1.4, x = 13.4 + Math.cos(a) * d, y = 13.6 + Math.sin(a) * d;
      g.save(); g.translate(x, y); g.rotate(a - Math.PI / 2);
      g.beginPath(); g.moveTo(-2.4, -1.4); g.quadraticCurveTo(-0.6, 3.6, 0.6 + (r() - 0.5), 4.8 + r() * 1.4); g.quadraticCurveTo(1.6, 2.6, 2.4, -1.4); g.closePath();
      boya(g, dog(g, 0, -1, 0, 6, [ton(P.yele, 0.3), P.yele, ton(P.yele, -0.3)]), OL, 0.4); g.restore();
    }
    if (P.ulu) for (const [x, y] of [[8, 4.4], [15, 3.4], [22, 5.2], [25.4, 11.6]]) { g.beginPath(); g.moveTo(x - 1.6, y + 1.6); g.quadraticCurveTo(x - 0.6, y - 2, x + 0.4, y - 3); g.quadraticCurveTo(x + 0.4, y - 0.6, x + 1.6, y + 1.6); g.closePath(); boya(g, dog(g, x, y - 3, x, y + 1.6, ['#fff0a0', '#ff8a2a']), OL, 0.35); }   // yele uçlarında alev
  } else {
    for (const s of [0, 1]) { g.beginPath(); g.moveTo(14, 16 + s * 2); g.quadraticCurveTo(18.6, 19 + s * 3, 16.4, 22.6 + s * 1.6); g.quadraticCurveTo(14.6, 20, 12, 19.6); g.closePath(); boya(g, karin, OL, 0.45); }
  }
  // baş (yeleden öne çıkan yüz)
  const bs = [1.4, 13.4, 3.6, 8.4, 9.4, 6.2, 15, 7.6, 17, 13, 15.4, 18.4, 10, 20, 4, 19, 1.4, 16.6];
  // kulak
  g.beginPath(); g.moveTo(11, 7); g.quadraticCurveTo(13, 2.6, 15.4, 4.4); g.quadraticCurveTo(15.6, 7, 14, 8.6); g.closePath(); boya(g, govdeBoya(g, 11, 16, acik), OL, 0.45);
  if (P.cizgi) { daire(g, 13.8, 5.6, 0.9); g.fillStyle = AKBEN; g.fill(); }
  egri(g, bs); boya(g, dai(g, 8, 10, 0.5, 11, [ton(acik, 0.22), acik, ana]), OL, 0.6);
  kirp(g, bs, () => {
    egri(g, [0, 15, 4, 14, 9, 16, 11, 20.6, 2, 20.6]); g.fillStyle = karin; g.fill();   // ak ağız ve çene
    elips(g, 6.4, 8.6, 3.4, 1.2, -0.2); g.fillStyle = 'rgba(255,248,225,0.4)'; g.fill();
    if (P.cizgi) { for (const [x1, y1, x2, y2] of [[9, 6.6, 8.4, 9.4], [11, 7, 10.6, 9.6], [13.6, 9, 11.4, 10.6], [14.4, 12.6, 11.6, 13.4], [14, 15.6, 11.6, 15.4]]) cizgi(g, x1, y1, x2, y2, P.cizgi, 0.75); }
    for (const [x, y] of [[3, 15.2], [3.8, 16.2], [5, 15.6]]) { daire(g, x, y, 0.3); g.fillStyle = 'rgba(80,50,30,0.6)'; g.fill(); }
  });
  // burun, ağız, göz, kaş, bıyık
  g.beginPath(); g.moveTo(0.6, 12.4); g.quadraticCurveTo(2.4, 11.4, 3, 12.8); g.quadraticCurveTo(2, 14.6, 0.8, 14); g.closePath(); boya(g, '#6a3a2a', OL, 0.4);
  g.beginPath(); g.moveTo(1.2, 16.4); g.quadraticCurveTo(4, 18.4, 7.6, 17); g.strokeStyle = '#4a2a1a'; g.lineWidth = 0.5; g.stroke();
  const iris = P.ulu ? '#e0a020' : P.cizgi ? '#b8a020' : '#b8801a';
  if (P.ulu) hale(g, 8.6, 11, 3, '#ffd060', 0.6);
  goz(g, 8.6, 11, 1.5, iris, -0.6);
  g.beginPath(); g.moveTo(6.4, 9.2); g.quadraticCurveTo(8.6, 8.2, 10.8, 9.4); g.strokeStyle = OL; g.lineWidth = 0.6; g.stroke();
  for (const d of [-0.6, 0.4]) cizgi(g, 3, 15.4 + d, -0.6, 14.6 + d * 2.4, 'rgba(255,255,255,0.75)', 0.25);
  if (P.ulu) for (const [x, y, r] of [[3, 3, 0.5], [30, 4, 0.45], [44, 3, 0.4], [70, 8, 0.4], [34, 31, 0.35]]) kivilcim(g, x, y, r, '#ffe080');
  if (!P.ulu && !P.cizgi) { ot(g, 46, 34.6, 1); ot(g, 70, 34.6, 0.9); }
}
const AKBEN = '#fbf3e4';

/* ---------------- Tazı — 60×33, sola koşar: uzun bacaklı av tazısı; püsküllü sarkık kulak, ince bel, kırmızı püsküllü tasma ---------------- */
export function tazi(g) {
  const A = '#c8a070', AA = '#e8cca0', K = ton('#c8a070', -0.3), PU = '#a87848';
  g.translate(0, 0.6);
  yerGolgesi(g, 30, 31.4, 20, 1.3, 0.28);
  // hız çizgileri ve toz
  for (const [y, x0, x1] of [[8, 46, 58], [14, 50, 59], [20, 47, 56]]) cizgi(g, x0, y, x1, y, 'rgba(120,90,60,0.4)', 0.45);
  for (const [x, y, r] of [[52, 29.6, 1.8], [55, 28.6, 1.3], [57.6, 29.8, 1]]) { daire(g, x, y, r); g.fillStyle = 'rgba(200,170,130,0.45)'; g.fill(); }
  // uzak bacaklar: ön ileri, arka geri uzanmış
  g.lineCap = 'round';
  const bacak = (pts, w, renk) => { g.beginPath(); g.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 4) g.quadraticCurveTo(pts[i], pts[i + 1], pts[i + 2], pts[i + 3]); g.strokeStyle = OL; g.lineWidth = w + 0.9; g.stroke(); g.strokeStyle = renk; g.lineWidth = w; g.stroke(); };
  bacak([18, 18, 13, 22, 8.6, 24.6, 6, 26, 3, 25.6], 1.6, K);
  bacak([44, 18, 49, 22, 52, 25, 54, 27, 57.4, 26.4], 1.8, K);
  // kuyruk (uzun, püsküllü kıvrım)
  g.beginPath(); g.moveTo(46, 12); g.quadraticCurveTo(54, 10, 56.6, 14.6); g.quadraticCurveTo(58, 18, 55.6, 19.6); g.strokeStyle = OL; g.lineWidth = 1.8; g.stroke(); g.strokeStyle = A; g.lineWidth = 1; g.stroke();
  for (let i = 0; i < 6; i++) { const t = 0.3 + i * 0.12, x = 46 + (56.6 - 46) * t + 2, y = 12 + 3 * t + 1.4; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - 0.4, y + 1.4, x - 1.4, y + 2.6); g.strokeStyle = PU; g.lineWidth = 0.45; g.stroke(); }
  // gövde: derin göğüs, kalkık bel
  const gv = [12, 13, 18, 9, 28, 9.6, 38, 8.4, 46, 10.4, 47.4, 15, 44, 18.4, 36, 15.6, 28, 16.4, 20, 20, 14, 19];
  egri(g, gv); boya(g, dai(g, 26, 11, 1, 24, [ton(AA, 0.15), AA, A, K]), OL, 0.6);
  kirp(g, gv, () => {
    kurkCiz(g, 12, 9, 48, 21, `rgba(${rgb(K)},0.25)`, 2.4, 1.2, 1, 19);
    elips(g, 30, 9.8, 13, 1.4); g.fillStyle = 'rgba(255,248,225,0.4)'; g.fill();
    elips(g, 18, 18.4, 5, 2.4); g.fillStyle = 'rgba(250,240,220,0.7)'; g.fill();   // açık göğüs
    for (const x of [24, 27, 30]) { g.beginPath(); g.moveTo(x, 11.6); g.quadraticCurveTo(x + 1, 13.6, x, 15.6); g.strokeStyle = 'rgba(80,50,20,0.25)'; g.lineWidth = 0.4; g.stroke(); }   // ince kaburga
  });
  // yakın bacaklar
  bacak([16, 17, 11, 20, 7, 21.6, 4, 22.4, 1.4, 21.8], 2, AA);
  bacak([42, 15, 46, 21, 48.6, 24, 51, 27.4, 55, 28.4], 2.2, AA);
  for (const [x, y] of [[1.4, 21.8], [55, 28.4]]) { elips(g, x, y, 1.6, 0.9); boya(g, A, OL, 0.4); }
  for (const [x, y] of [[49, 19.4], [11, 20]]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - 0.6, y + 1.6, x - 1.6, y + 2.2); g.strokeStyle = PU; g.lineWidth = 0.5; g.stroke(); }   // bacak püskülü
  // boyun ve uzun baş
  g.beginPath(); g.moveTo(13, 14.6); g.quadraticCurveTo(10, 9, 9, 6.4); g.lineTo(13.6, 5.4); g.quadraticCurveTo(15, 9.4, 19, 11); g.closePath(); boya(g, govdeBoya(g, 9, 19, AA), OL, 0.5);
  // tasma: kırmızı püskül, gümüş halka (bozkır tazısının süsü)
  g.save(); g.translate(11.6, 9.6); g.rotate(-0.5); kutu(g, -3, -0.9, 6, 1.8, 0.8); boya(g, dog(g, 0, -0.9, 0, 0.9, ['#d84a3a', '#8a1a12']), OL, 0.4); daire(g, 0, 1.4, 0.7); boya(g, '#e0e4ea', OL, 0.3); g.restore();
  for (const d of [0, 0.7, 1.4]) { g.beginPath(); g.moveTo(12, 11.2); g.quadraticCurveTo(12.6 + d, 13, 12 + d, 14.6); g.strokeStyle = '#c83a2a'; g.lineWidth = 0.4; g.stroke(); }
  const bs = [0, 6, 2.6, 4, 7.6, 2, 12, 2.6, 14, 5.4, 12, 8, 6, 7.6, 1, 7.4];
  egri(g, bs); boya(g, dai(g, 8, 3.6, 0.4, 8, [ton(AA, 0.2), AA, A]), OL, 0.55);
  // sarkık püsküllü kulak (rüzgârda geriye)
  g.beginPath(); g.moveTo(10.6, 3.2); g.quadraticCurveTo(15.4, 2, 18.6, 4.6); g.quadraticCurveTo(19.6, 7.4, 17, 8.6); g.quadraticCurveTo(14, 7, 11.4, 5.4); g.closePath(); boya(g, dog(g, 10, 0, 20, 0, [A, PU]), OL, 0.45);
  for (let i = 0; i < 4; i++) { const x = 15 + i * 1.2; g.beginPath(); g.moveTo(x, 7 + i * 0.3); g.quadraticCurveTo(x + 0.8, 8.6, x + 1.4, 9.6); g.strokeStyle = PU; g.lineWidth = 0.4; g.stroke(); }
  elips(g, 0.6, 5.6, 1, 0.8); boya(g, '#2a1a10', null);
  g.beginPath(); g.moveTo(0.8, 6.8); g.quadraticCurveTo(3, 7.8, 5.4, 7.2); g.strokeStyle = '#5a3a20'; g.lineWidth = 0.4; g.stroke();
  goz(g, 7.6, 4, 1.1, '#5a3a14', -0.6);
}

/* ---------------- Ceylan — 42×42, sola bakar: lir boynuzlu ceylan; kum sırt, koyu yan şerit, ak karın ve sağrı ---------------- */
export function ceylan(g) {
  const A = '#c8955a', AA = '#e0b880', K = '#3a2a1c', AK = '#fbf3e4', BY = '#4a3828';
  g.translate(0, 0.4);
  hale(g, 20, 22, 18, '#fff2c0', 0.25);
  yerGolgesi(g, 22, 40.4, 13, 1.2, 0.28);
  ot(g, 4, 40.4, 1); ot(g, 38, 40.4, 0.9); ot(g, 31, 40.6, 0.6);
  // uzak bacaklar (ince)
  for (const x of [17.4, 31.6]) { g.beginPath(); g.moveTo(x - 1, 27); g.lineTo(x - 0.4, 39.6); g.lineTo(x + 0.6, 39.6); g.lineTo(x + 1, 27); g.closePath(); boya(g, ton(A, -0.3), OL, 0.4); }
  // gövde
  const gv = [13, 21, 18, 18, 27, 18.4, 33.6, 19, 36, 22.6, 34.6, 28, 27, 29.4, 18, 29, 13.6, 26.6];
  egri(g, gv); boya(g, dai(g, 24, 19, 1, 16, [ton(AA, 0.15), AA, A, ton(A, -0.25)]), OL, 0.6);
  kirp(g, gv, () => {
    egri(g, [12, 25, 20, 24.2, 30, 24.6, 37, 25, 36, 31, 12, 31]); g.fillStyle = AK; g.fill();   // ak karın
    g.beginPath(); g.moveTo(13, 24.6); g.quadraticCurveTo(24, 23, 35, 24.4); g.strokeStyle = 'rgba(70,40,20,0.7)'; g.lineWidth = 1; g.stroke();   // koyu yan şerit
    elips(g, 35, 22, 2.6, 3.6); g.fillStyle = AK; g.fill();   // ak sağrı
    kurkCiz(g, 13, 18, 36, 24, 'rgba(110,70,30,0.22)', 2.2, 1, 0.9, 27);
    elips(g, 24, 18.8, 9, 1.1); g.fillStyle = 'rgba(255,248,230,0.4)'; g.fill();
  });
  elips(g, 36.4, 21.4, 0.8, 1.8, 0.3); boya(g, K, OL, 0.35);   // kara kısa kuyruk
  // yakın bacaklar (ince, düğümlü diz, sivri toynak)
  for (const x of [19.4, 33]) {
    g.beginPath(); g.moveTo(x - 1.8, 24); g.quadraticCurveTo(x - 1.4, 30, x - 0.6, 32); g.lineTo(x - 0.5, 39.6); g.lineTo(x + 0.8, 39.6); g.lineTo(x + 1, 32); g.quadraticCurveTo(x + 1.8, 29, x + 2, 24); g.closePath();
    boya(g, govdeBoya(g, x - 2, x + 2, AA), OL, 0.45); daire(g, x + 0.2, 32, 0.7); g.fillStyle = 'rgba(80,50,20,0.4)'; g.fill();
    g.beginPath(); g.moveTo(x - 0.8, 39.2); g.lineTo(x + 1, 39.2); g.lineTo(x + 0.4, 40.8); g.closePath(); boya(g, '#2a1a0c', OL, 0.3);
  }
  // uzun boyun
  g.beginPath(); g.moveTo(13.4, 23); g.quadraticCurveTo(10, 16, 9.6, 11); g.lineTo(14.4, 10.6); g.quadraticCurveTo(15, 16, 19, 19); g.closePath(); boya(g, govdeBoya(g, 9, 19, AA), OL, 0.5);
  g.save(); g.beginPath(); g.moveTo(13.4, 23); g.quadraticCurveTo(10, 16, 9.6, 11); g.lineTo(11.4, 11); g.quadraticCurveTo(11.6, 17, 15, 22.6); g.closePath(); g.fillStyle = 'rgba(255,248,235,0.6)'; g.fill(); g.restore();   // ak boğaz
  // lir boynuzlar (halkalı, kıvrık uç)
  for (const [dx, a] of [[1.6, 0.7], [0, 1]]) {   // önce uzak boynuz, soluk
    g.globalAlpha = a; const x = 11.6 + dx;
    const yol = () => { g.beginPath(); g.moveTo(x, 7.6); g.bezierCurveTo(x + 4.4, 5.4, x + 3.2, 2, x + 1.2, 1); g.quadraticCurveTo(x - 0.4, 0.2, x - 1.2, 0.8); };
    yol(); g.strokeStyle = OL; g.lineWidth = 2.1; g.lineCap = 'round'; g.stroke(); yol(); g.strokeStyle = BY; g.lineWidth = 1.3; g.stroke();
    for (const [hx, hy] of [[x + 1.3, 6.4], [x + 2.4, 5.2], [x + 2.9, 3.9], [x + 2.6, 2.6]]) cizgi(g, hx - 0.7, hy - 0.2, hx + 0.6, hy + 0.3, 'rgba(210,190,150,0.75)', 0.3);
    g.globalAlpha = 1;
  }
  // kulaklar
  g.beginPath(); g.moveTo(13.6, 7.6); g.quadraticCurveTo(17.6, 5, 18.6, 6.2); g.quadraticCurveTo(16.6, 8.8, 14, 9.4); g.closePath(); boya(g, govdeBoya(g, 13, 19, AA), OL, 0.45);
  // baş (ince, uzun namlu)
  const bs = [2.4, 11.6, 4.4, 8.4, 9, 6.8, 14, 7.6, 15, 10.6, 12, 12.6, 6.4, 13.4, 3, 13.2];
  egri(g, bs); boya(g, dai(g, 9, 8.6, 0.5, 8, [ton(AA, 0.2), AA, A]), OL, 0.55);
  kirp(g, bs, () => {
    g.beginPath(); g.moveTo(14, 8.4); g.quadraticCurveTo(8, 8.6, 3, 11); g.strokeStyle = 'rgba(255,250,240,0.85)'; g.lineWidth = 1; g.stroke();   // ak yüz çizgisi
    g.beginPath(); g.moveTo(11, 10); g.quadraticCurveTo(7, 10.6, 3.6, 12.2); g.strokeStyle = 'rgba(90,50,20,0.55)'; g.lineWidth = 0.7; g.stroke();   // koyu yanak çizgisi
  });
  elips(g, 2.8, 12.2, 0.9, 0.7); boya(g, '#2a1a0c', null);
  goz(g, 9.4, 9.4, 1.2, '#2a1408', -0.6);
  for (const [x, y] of [[3, 3], [24, 6], [40, 14]]) kivilcim(g, x, y, 0.35, '#fff0b0');
}

/* ---------------- Kulan — 42×33, sağa bakar: yaban eşeği; kum gövde, ak karın/namlu, kara sırt çizgisi, dik yele ---------------- */
export function kulan(g) {
  const A = '#c8a070', AA = '#e0c49a', K = ton('#c8a070', -0.32), AK = '#f6eee0', S = '#4a3020';
  g.translate(0, 0.3);
  yerGolgesi(g, 21, 31.4, 15, 1.3, 0.3);
  for (const [x, y, r] of [[3, 29.6, 1.6], [6, 30.4, 1.1], [1, 27.6, 0.9]]) { daire(g, x, y, r); g.fillStyle = 'rgba(210,180,140,0.45)'; g.fill(); }   // toz
  // kuyruk (solda, kara püskül)
  g.beginPath(); g.moveTo(8.6, 12); g.quadraticCurveTo(6, 14, 6.4, 19); g.strokeStyle = OL; g.lineWidth = 1.4; g.stroke(); g.strokeStyle = A; g.lineWidth = 0.7; g.stroke();
  g.beginPath(); g.moveTo(6.6, 18); g.quadraticCurveTo(5, 21, 5.4, 23.6); g.quadraticCurveTo(7, 22, 7.6, 18.6); g.closePath(); boya(g, S, OL, 0.35);
  // uzak bacaklar
  for (const x of [12, 27]) { g.beginPath(); g.moveTo(x - 1.4, 19); g.lineTo(x - 0.8, 30); g.lineTo(x + 0.9, 30); g.lineTo(x + 1.4, 19); g.closePath(); boya(g, ton(A, -0.3), OL, 0.4); kutu(g, x - 1.1, 29.4, 2.2, 1.6, 0.4); boya(g, '#2a1a0c', OL, 0.3); }
  // gövde
  const gv = [8.6, 13, 13, 9.6, 22, 9.4, 29, 10, 32, 13.6, 30, 19.6, 22, 20.6, 13, 20.4, 8.6, 18];
  egri(g, gv); boya(g, dai(g, 20, 11, 1, 16, [ton(AA, 0.15), AA, A, K]), OL, 0.6);
  kirp(g, gv, () => {
    egri(g, [8, 17, 15, 15.6, 24, 16, 32, 15.4, 32, 22, 8, 22]); g.fillStyle = AK; g.fill();   // ak karın
    g.beginPath(); g.moveTo(9, 10.4); g.quadraticCurveTo(20, 9, 30, 10.4); g.strokeStyle = S; g.lineWidth = 0.9; g.stroke();   // kara sırt çizgisi
    kurkCiz(g, 8, 10, 32, 16, 'rgba(110,70,30,0.22)', 2.2, 1, 0.8, 41);
    elips(g, 10, 14, 2.6, 3.6); g.fillStyle = 'rgba(250,240,225,0.7)'; g.fill();   // açık sağrı
  });
  // yakın bacaklar (ak alt bacak)
  for (const x of [14.4, 29]) {
    g.beginPath(); g.moveTo(x - 2, 16); g.quadraticCurveTo(x - 1.6, 22, x - 1, 24); g.lineTo(x - 0.8, 30); g.lineTo(x + 1, 30); g.lineTo(x + 1.2, 24); g.quadraticCurveTo(x + 2, 21, x + 2.2, 16); g.closePath();
    boya(g, dog(g, 0, 16, 0, 30, [A, AA, AK]), OL, 0.45);
    kutu(g, x - 1.3, 29.4, 2.6, 1.8, 0.5); boya(g, '#2a1a0c', OL, 0.3);
  }
  // boyun, dik yele, baş
  g.beginPath(); g.moveTo(28, 15); g.quadraticCurveTo(31, 10, 33, 6); g.lineTo(37, 7.4); g.quadraticCurveTo(35, 12, 32, 17); g.closePath(); boya(g, govdeBoya(g, 28, 37, AA), OL, 0.5);
  g.beginPath(); g.moveTo(27, 11); for (let i = 0; i <= 8; i++) { const t = i / 8, x = 27 + 6.6 * t, y = 11 - 5.6 * t; g.lineTo(x + (i % 2 ? -0.6 : 0.4), y - (i % 2 ? 1.6 : 0.8)); } g.lineTo(34, 6.4); g.lineTo(28.6, 12); g.closePath(); boya(g, dog(g, 27, 0, 34, 0, [S, '#6a4a30']), OL, 0.4);
  // kulaklar (uzun)
  for (const [dx, a] of [[0, 0.8], [1.2, 1]]) { g.globalAlpha = a; g.beginPath(); g.moveTo(33.4 + dx, 5.4); g.quadraticCurveTo(32 + dx, 1, 33.6 + dx, -0.2); g.quadraticCurveTo(35.6 + dx, 2.4, 35.2 + dx, 5.8); g.closePath(); boya(g, govdeBoya(g, 32, 36, AA), OL, 0.4); daire(g, 33.8 + dx, 0.6, 0.5); g.fillStyle = S; g.fill(); g.globalAlpha = 1; }
  const bs = [32.4, 6.6, 36, 4.4, 39, 6, 41, 10.4, 41.2, 13.4, 38.6, 14.6, 36, 13, 33.6, 10];
  egri(g, bs); boya(g, dai(g, 36, 7, 0.4, 8, [ton(AA, 0.2), AA, A]), OL, 0.55);
  kirp(g, bs, () => { elips(g, 39.8, 12.8, 2.8, 2.4); g.fillStyle = AK; g.fill(); });   // ak namlu
  elips(g, 40.6, 11.6, 0.5, 0.7); g.fillStyle = '#2a1a0c'; g.fill();
  g.beginPath(); g.moveTo(41, 13.6); g.quadraticCurveTo(40, 14.4, 38.8, 14); g.strokeStyle = '#5a3a20'; g.lineWidth = 0.35; g.stroke();
  goz(g, 36.4, 7.6, 1.05, '#2a1408', 0.6);
  elips(g, 36.4, 7.6, 1.6, 1.4); g.strokeStyle = 'rgba(250,240,225,0.6)'; g.lineWidth = 0.4; g.stroke();   // açık göz halkası
}

/* ---------------- Argali — 60×36, sola bakar: dağ koçlarının ulusu; kalın sarmal boynuz, ak yaka ve sağrı ---------------- */
export function argali(g) {
  const A = '#9a6a3a', AA = '#c08a50', K = ton('#9a6a3a', -0.3), AK = '#ece6da', BY = '#d0b07a';
  g.translate(0.6, 0.3);
  yerGolgesi(g, 32, 34.4, 24, 1.5, 0.32);
  // kaya ve kar parçası (dağ)
  egri(g, [40, 34.6, 44, 31, 50, 30, 56, 31.4, 59.4, 34.6]); boya(g, dog(g, 0, 30, 0, 35, ['#a8a8b0', '#6a6a74']), OL, 0.45);
  egri(g, [44.6, 31.4, 50, 30.2, 55, 31.4, 51, 32]); g.fillStyle = '#ffffff'; g.fill();
  // uzak bacaklar
  for (const x of [23, 48]) { kapsul(g, x, 22, x - 0.4, 32, 1.8); boya(g, ton(AK, -0.25), OL, 0.45); kutu(g, x - 1.8, 31.4, 3, 1.8, 0.5); boya(g, '#2a1a0c', OL, 0.3); }
  // gövde (iri, kalın postlu)
  const gv = [16, 14, 24, 10.4, 36, 10, 48, 10.4, 54, 13, 55, 19, 52, 24.6, 40, 25.4, 28, 25.6, 18, 23];
  egri(g, gv); boya(g, dai(g, 34, 13, 2, 28, [ton(AA, 0.15), AA, A, K]), OL, 0.65);
  kirp(g, gv, () => {
    kurkCiz(g, 16, 10, 56, 27, `rgba(${rgb(K)},0.35)`, 2.4, 1.8, 0.6, 61);
    egri(g, [16, 22, 30, 21.6, 46, 22.6, 56, 21, 56, 28, 16, 28]); g.fillStyle = 'rgba(236,230,218,0.9)'; g.fill();   // açık karın
    elips(g, 53, 16, 3.6, 6); g.fillStyle = AK; g.fill();   // ak sağrı
    elips(g, 34, 11, 15, 1.4); g.fillStyle = 'rgba(255,240,210,0.3)'; g.fill();
  });
  elips(g, 55.6, 14.4, 1, 1.6, 0.4); boya(g, AK, OL, 0.35);
  // yakın bacaklar (ak alt bacak)
  for (const x of [26, 51]) {
    egri(g, [x - 3, 18, x + 3, 18, x + 2.4, 25, x + 1.6, 31.4, x - 1.6, 31.4, x - 2.4, 25]); boya(g, dog(g, 0, 18, 0, 32, [A, ton(AK, -0.1), AK]), OL, 0.5);
    kutu(g, x - 2, 31, 3.6, 2, 0.6); boya(g, '#2a1a0c', OL, 0.3); cizgi(g, x - 0.2, 31.2, x - 0.2, 33, '#5a4030', 0.3);
  }
  // ak yaka (boyun altı)
  g.beginPath(); g.moveTo(12, 14); g.quadraticCurveTo(10.6, 20, 14, 24.6); g.quadraticCurveTo(18, 23, 20.6, 19); g.quadraticCurveTo(19, 13, 16, 11); g.closePath(); boya(g, dog(g, 12, 0, 21, 0, [AK, ton(AK, -0.12)]), OL, 0.5);
  kirp(g, [12, 14, 10.6, 20, 14, 24.6, 20.6, 19, 16, 11], () => kurkCiz(g, 10, 11, 22, 26, 'rgba(150,140,120,0.5)', 1.6, 1.6, 0.2, 9));
  // baş
  const bs = [1.4, 12.4, 3.4, 8.4, 8.4, 6, 13.4, 6.6, 16, 10.6, 14, 14.4, 7, 15.6, 2.4, 14.6];
  egri(g, bs); boya(g, dai(g, 9, 8, 0.4, 9, [ton(AA, 0.2), AA, A]), OL, 0.55);
  kirp(g, bs, () => { elips(g, 3.6, 13.2, 3, 2.2); g.fillStyle = AK; g.fill(); });   // ak burun ucu
  elips(g, 1.8, 12, 0.9, 0.7); boya(g, '#2a1a0c', null);
  goz(g, 8.4, 9.4, 1.1, '#b8801a', -0.5);
  // sarmal boynuz: kulağın ardından kalın kıvrılıp öne döner (halka boğumlu)
  const sp = []; for (let i = 0; i <= 40; i++) { const t = i / 40, a = -2.1 + t * 5.2, r = 9.4 - t * 4.6; sp.push([14.6 + Math.cos(a) * r * 1.05, 11.6 + Math.sin(a) * r]); }
  for (let i = 0; i < sp.length - 1; i++) { const w = 4.2 - (i / sp.length) * 3; cizgi(g, sp[i][0], sp[i][1], sp[i + 1][0], sp[i + 1][1], OL, w + 1); }
  for (let i = 0; i < sp.length - 1; i++) { const w = 4.2 - (i / sp.length) * 3; cizgi(g, sp[i][0], sp[i][1], sp[i + 1][0], sp[i + 1][1], i % 4 < 2 ? BY : ton(BY, -0.12), w); }
  for (let i = 2; i < sp.length - 2; i += 3) { const [x, y] = sp[i], [x2, y2] = sp[i + 1], nx = -(y2 - y), ny = x2 - x, L = Math.hypot(nx, ny) || 1, w = (4.2 - (i / sp.length) * 3) * 0.45; cizgi(g, x - nx / L * w, y - ny / L * w, x + nx / L * w, y + ny / L * w, 'rgba(110,80,40,0.55)', 0.35); }   // boğumlar
  for (let i = 0; i < sp.length - 1; i += 2) cizgi(g, sp[i][0] - 0.5, sp[i][1] - 0.6, sp[i + 1][0] - 0.5, sp[i + 1][1] - 0.6, 'rgba(255,248,225,0.5)', 0.4);   // parıltı
  // kulak (boynuzun altında)
  g.beginPath(); g.moveTo(13, 9); g.quadraticCurveTo(16.4, 9, 17.6, 11); g.quadraticCurveTo(15.4, 12, 13.4, 11.4); g.closePath(); boya(g, AA, OL, 0.4);
  for (const [x, y] of [[50, 27.6], [57, 29]]) kivilcim(g, x, y, 0.3, '#ffffff');   // kar zerresi
  for (const [x, y] of [[36, 3], [44, 5.6], [28, 4]]) { daire(g, x, y, 0.4); g.fillStyle = 'rgba(255,255,255,0.85)'; g.fill(); }
}

const OTUKEN = {
  fidancik, ulucinar, karsak, arslancik, arslan, tazi, ceylan, kulan, argali,
  // taşla dönüşen karsaklar (aynı gövde, kendi süsleriyle)
  sukarsagi: (g) => karsak(g, { ana: '#3f7fb5', acik: '#7fb8e0', ak: '#dfe9f2', uc: '#1a3a5a', tur: 'su' }),
  gokkarsagi: (g) => karsak(g, { ana: '#e0a83a', acik: '#f6d37a', ak: '#ffffff', uc: '#8a5a10', tur: 'gok' }),
  odkarsagi: (g) => karsak(g, { ana: '#c94a35', acik: '#f6804a', ak: '#f6d37a', uc: '#5a1a10', tur: 'od' }),
  // arslan gövdesi: Ulu Arslan (kızıl alev yele, altın hale), Turan Kaplanı (yelesiz, kara çizgili)
  uluarslan: (g) => arslan(g, { ana: '#e0a83a', acik: '#f6d37a', karin: '#fff2cc', yele: '#a8322a', yeleA: '#e0602a', cizgi: null, hale: '#ffd060', ulu: true }),
  turankaplani: (g) => arslan(g, { ana: '#e07a2a', acik: '#f0a050', karin: '#fbf3e4', yele: null, cizgi: '#2b2b33', hale: null, ulu: false }),
};
const ucte = (ciz) => (g) => { g.scale(1 / 3, 1 / 3); ciz(g); };
for (const [id, f] of Object.entries(OTUKEN)) hdKaydet('y_' + id, ucte(f));
