// Tamga Yolu 2D — Kızılkaya Yolu yabanileri HD (Çizim planı B0e, B0f): Bozayı, Tosbağa, Pars, Karakoncolos, Ankara Tavşanı, Buğra.
// Aynı kalıbı renk değişimiyle paylaşanlara kendi paletleriyle: Caretta (tosbağa kalıbı), İrbis (pars), Gulyabani (karakoncolos).
// (Kaya İyesi, Demircin, Od İyesi, Yarasa, Albastı, Şahmeran, Kuzgun dusman2d.js'te.)
// Kutular eski piksel kalıbının 3 katı; yön eski kalıpla aynı (savaşta yoldaş aynalanır).
import { OL, ton, daire, elips, kapsul, cokgen, egri, boya, dog, dai, cizgi, goz, yerGolgesi } from './kalem.js';
import { hdKaydet } from '../netlik.js';

const govdeBoya = (g, x0, x1, c) => dog(g, x0, 0, x1, 0, [ton(c, 0.18), c, ton(c, -0.25)]);
const rgb = (h) => `${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)}`;
// Hale: aynı rengin saydamına söner (GELISIM G42)
const hale = (g, x, y, r, renk, a = 0.55) => { daire(g, x, y, r); g.fillStyle = dai(g, x, y, 0, r, [`rgba(${rgb(renk)},${a})`, `rgba(${rgb(renk)},${a * 0.35})`, `rgba(${rgb(renk)},0)`]); g.fill(); };

// Tüylü kenar: elips çevresinde n kabarık (yün, bulut) ya da sivri (kaba post) tutam; yol açık kalır, boya() ile doldurulur
function tuylu(g, cx, cy, rx, ry, n, d, sivri = false, a0 = 0) {
  g.beginPath();
  for (let i = 0; i <= n; i++) {
    const a = a0 + (i / n) * Math.PI * 2, x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry;
    if (i === 0) { g.moveTo(x, y); continue; }
    const am = a0 + ((i - 0.5) / n) * Math.PI * 2, k = sivri ? 1 + d * 1.6 : 1 + d;
    const kx = cx + Math.cos(am) * rx * k, ky = cy + Math.sin(am) * ry * k;
    if (sivri) { g.lineTo(kx, ky); g.lineTo(x, y); } else g.quadraticCurveTo(kx, ky, x, y);
  }
  g.closePath();
}
// Kürk çizgileri (kısa eğik tüy vuruşları), bir kırpma içinde
function kurkCiz(g, x0, y0, x1, y1, renk, adim = 2.2, boy = 1.6, egim = 0.5, tohum = 7) {
  let s = tohum; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  g.strokeStyle = renk; g.lineWidth = 0.35; g.lineCap = 'round';
  for (let y = y0; y < y1; y += adim * 0.8) for (let x = x0 + (Math.round(y) % 2) * adim * 0.5; x < x1; x += adim) {
    const jx = x + (r() - 0.5) * adim * 0.6, jy = y + (r() - 0.5) * adim * 0.5;
    g.beginPath(); g.moveTo(jx, jy); g.quadraticCurveTo(jx + egim * boy * 0.4, jy + boy * 0.5, jx + egim * boy, jy + boy); g.stroke();
  }
}

/* Bozayı — 45×33, sola bakar (baş solda, ¾ önden): iri omuz kamburu, açık namlu, krem pençeler */
export function bozayi(g, P = { ana: '#6b4423', acik: '#8a5a2e', namlu: '#c8a070' }) {
  const { ana, acik, namlu } = P, koyu = ton(ana, -0.35);
  yerGolgesi(g, 24, 31.6, 19, 1.8, 0.32);
  // uzak bacaklar (gölgede)
  for (const x of [17, 37]) { kapsul(g, x, 21, x - 0.4, 28.6, 3); boya(g, govdeBoya(g, x - 3, x + 3, koyu), OL, 0.5); }
  // gövde: omuz kamburu solda, sağrı sağda
  const govde = [6, 17, 9, 10, 15, 6.6, 21, 7.4, 29, 7.6, 37, 8.6, 42.6, 13, 43, 20, 39.6, 25.4, 30, 26.6, 20, 26.4, 11, 25];
  egri(g, govde); boya(g, dai(g, 20, 10, 2, 26, [ton(acik, 0.25), acik, ana, koyu]));
  g.save(); egri(g, govde); g.clip();
  kurkCiz(g, 8, 8, 44, 27, 'rgba(40,20,8,0.4)', 2.4, 1.8, 0.7, 11);
  kurkCiz(g, 10, 6, 40, 13, 'rgba(255,220,170,0.35)', 2.6, 1.4, 0.5, 23);
  elips(g, 26, 25, 16, 4); g.fillStyle = 'rgba(30,14,4,0.28)'; g.fill();          // karın gölgesi
  elips(g, 20, 8.6, 9, 2.2, -0.08); g.fillStyle = 'rgba(255,230,190,0.28)'; g.fill(); // sırt ışığı
  g.restore();
  // kısa kuyruk
  elips(g, 43.2, 13.6, 1.7, 1.4); boya(g, ana, OL, 0.45);
  // yakın bacaklar ve pençeler
  for (const x of [11.6, 33]) {
    egri(g, [x - 3.6, 19, x + 3.6, 19, x + 3.8, 26, x + 3.4, 30.6, x - 3.6, 30.6, x - 3.8, 26]); boya(g, govdeBoya(g, x - 4, x + 4, ana), OL, 0.55);
    elips(g, x - 0.4, 30.4, 4.2, 1.5); boya(g, koyu, OL, 0.45);
    for (const d of [-2.8, -1.4, 0, 1.4]) { g.beginPath(); g.moveTo(x - 0.6 + d, 30.6); g.quadraticCurveTo(x - 1.2 + d, 31.8, x - 1.8 + d, 31.9); g.strokeStyle = '#efe2c4'; g.lineWidth = 0.6; g.stroke(); }
  }
  // baş: kulaklar, yuvarlak kafa, öne çıkan açık namlu
  for (const [x, y] of [[5.4, 5.6], [15.2, 4.6]]) { daire(g, x, y, 2.6); boya(g, dai(g, x - 0.6, y - 0.6, 0.3, 3, [acik, ana]), OL, 0.5); daire(g, x, y + 0.3, 1.3); g.fillStyle = ton(namlu, -0.2); g.fill(); }
  egri(g, [2, 12, 3.4, 6.2, 10, 4.4, 16.4, 6, 18.4, 12, 16.4, 17.6, 10, 19.4, 3.6, 17.4]); boya(g, dai(g, 8, 8, 0.6, 12, [ton(acik, 0.25), acik, ana]));
  g.save(); egri(g, [2, 12, 3.4, 6.2, 10, 4.4, 16.4, 6, 18.4, 12, 16.4, 17.6, 10, 19.4, 3.6, 17.4]); g.clip(); kurkCiz(g, 2, 5, 18, 19, 'rgba(40,20,8,0.3)', 2.2, 1.2, 0.4, 5); g.restore();
  egri(g, [-0.6, 14.6, 1, 11.6, 5.4, 11.4, 9.4, 13.4, 8.6, 17.2, 4, 18.2, 0.4, 17]); boya(g, dai(g, 3, 13, 0.4, 7, [ton(namlu, 0.25), namlu, ton(namlu, -0.2)]), OL, 0.5);
  elips(g, 0.9, 13.4, 1.9, 1.4); boya(g, dai(g, 0.4, 13, 0, 2, ['#6a6a6a', '#0e0a08']), null);
  daire(g, 0.4, 12.9, 0.45); g.fillStyle = 'rgba(255,255,255,0.7)'; g.fill();
  g.beginPath(); g.moveTo(1.2, 14.8); g.lineTo(1.6, 16.2); g.quadraticCurveTo(3, 17.2, 5, 16.4); g.strokeStyle = '#3a2414'; g.lineWidth = 0.5; g.stroke();
  goz(g, 6.6, 9.8, 1.15, '#2a1408', -0.6); goz(g, 12, 9.4, 1.25, '#2a1408', -0.6);
  for (const [x, y] of [[6.6, 8.2], [12, 7.8]]) { g.beginPath(); g.moveTo(x - 1.4, y - 0.4); g.quadraticCurveTo(x, y - 1.4, x + 1.4, y - 0.6); g.strokeStyle = koyu; g.lineWidth = 0.6; g.stroke(); }
  // bal kokusu: burnunun önünde uçan arı ve bal damlası
  hale(g, -0.2, 6.2, 2.6, '#f6d37a', 0.45);
  elips(g, -0.2, 6.2, 1.1, 0.8); boya(g, dog(g, -1.2, 0, 0.9, 0, ['#f6d37a', '#2a1e14', '#f6d37a', '#2a1e14']), OL, 0.3);
  for (const s of [-1, 1]) { elips(g, -0.2 + s * 0.6, 5.2, 0.7, 0.45, s * 0.5); g.fillStyle = 'rgba(240,245,255,0.8)'; g.fill(); }
}

/* Tosbağa — 45×27, sağa bakar: kubbe kabuk, altıgen pullar, pul üstünde eski bir haritanın altın yolu */
export function tosbaga(g, P = { kab: '#77a64f', kabK: '#4e7d3a', cizgi: '#3f6b2a', ten: '#a8a060', yuzgec: false }) {
  const { kab, kabK, ten, yuzgec } = P, hat = P.cizgi;
  yerGolgesi(g, 21, 25.6, 18, 1.6, 0.3);
  // bacaklar / yüzgeçler (uzak)
  if (yuzgec) {
    egri(g, [24, 17, 30, 15.6, 38, 18.6, 34, 21, 26, 20.4]); boya(g, dog(g, 0, 15, 0, 21, [ten, ton(ten, -0.3)]), OL, 0.5);
  } else for (const x of [10, 30]) { kapsul(g, x + 1.4, 19, x + 1.8, 23.6, 2.2); boya(g, govdeBoya(g, x, x + 4, ton(ten, -0.25)), OL, 0.45); }
  // kuyruk
  cokgen(g, [4.6, 17.4, 0.6, 19.6, 5, 19.6]); boya(g, ten, OL, 0.45);
  // baş ve boyun (sağda)
  egri(g, [29, 17.6, 33, 14.4, 38, 12.8, 42.6, 13.6, 44.2, 16, 43, 18.8, 38.6, 19.8, 32, 20]); boya(g, dai(g, 40, 14.6, 0.4, 7, [ton(ten, 0.3), ten, ton(ten, -0.25)]));
  for (const [x, y] of [[35, 16.2], [37.6, 17.6], [33.4, 18.4]]) { elips(g, x, y, 1, 0.6); g.fillStyle = 'rgba(60,60,20,0.3)'; g.fill(); }   // pullu boyun
  goz(g, 40.4, 15.2, 1.2, '#3a2a10', 0.5);
  g.beginPath(); g.moveTo(39.2, 13.9); g.quadraticCurveTo(40.4, 13.1, 41.6, 13.9); g.strokeStyle = ton(ten, -0.4); g.lineWidth = 0.45; g.stroke();
  g.beginPath(); g.moveTo(44, 17.2); g.quadraticCurveTo(42, 18.2, 39.4, 17.6); g.strokeStyle = '#3a3010'; g.lineWidth = 0.45; g.stroke();   // ağız (hafif gülümser)
  daire(g, 43.4, 15.4, 0.35); g.fillStyle = '#3a3010'; g.fill();
  // kabuk kenarı (alt göğüs kalkanı) ve kubbe
  egri(g, [2.4, 18.2, 6, 16.4, 20, 16.2, 33.6, 16.6, 35.4, 18.6, 31, 20.6, 18, 21, 5, 20.4]); boya(g, dog(g, 0, 16, 0, 21, ['#e8d8a0', '#b8a060']), OL, 0.5);
  const kubbe = [2.6, 17.6, 4, 9, 11, 3.6, 19, 2.4, 27, 3.6, 33, 9, 34.6, 17, 19, 18.6];
  egri(g, kubbe); boya(g, dai(g, 14, 6, 1, 20, [ton(kab, 0.35), kab, kabK, ton(kabK, -0.3)]), OL, 0.6);
  g.save(); egri(g, kubbe); g.clip();
  // pullar: orta sıra altıgenler, yan pullar, büyüme halkaları
  const alti = (x, y, r) => { g.beginPath(); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + Math.PI / 6; g[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * r * 1.15, y + Math.sin(a) * r * 0.82); } g.closePath(); };
  const PUL = [[18.6, 6.6, 4], [11, 7.6, 3.8], [26.4, 7.6, 3.8], [6, 12.6, 3.6], [14.6, 12.4, 4], [22.8, 12.4, 4], [31, 12.6, 3.6]];
  for (const [x, y, r] of PUL) {
    alti(x, y, r); g.fillStyle = dai(g, x - r * 0.3, y - r * 0.4, 0.2, r * 1.3, [ton(kab, 0.3), kab, ton(kabK, -0.1)]); g.fill();
    g.strokeStyle = hat; g.lineWidth = 0.7; g.stroke();
    alti(x, y, r * 0.6); g.strokeStyle = `rgba(${rgb(hat)},0.45)`; g.lineWidth = 0.35; g.stroke();
  }
  for (let x = 3; x < 35; x += 3.2) cizgi(g, x, 16.6, x + 0.6, 18, `rgba(${rgb(hat)},0.7)`, 0.45);   // kenar pulları
  // eski haritanın yolu (altın noktalı iz, pullar üstünde)
  g.setLineDash([0.9, 0.9]); g.beginPath(); g.moveTo(6.4, 14); g.bezierCurveTo(10, 8.6, 15, 13.6, 18.6, 7.4); g.bezierCurveTo(22, 4, 27, 12.6, 30.4, 10.4);
  g.strokeStyle = 'rgba(246,211,122,0.9)'; g.lineWidth = 0.45; g.stroke(); g.setLineDash([]);
  for (const [x, y] of [[6.4, 14], [18.6, 7.4], [30.4, 10.4]]) { daire(g, x, y, 0.6); g.fillStyle = '#f6d37a'; g.fill(); }
  elips(g, 13, 5.6, 6, 1.8, -0.25); g.fillStyle = 'rgba(255,255,240,0.35)'; g.fill();   // parıltı
  g.restore();
  // yakın bacaklar / yüzgeç
  if (yuzgec) {
    egri(g, [4.4, 18.4, 8.4, 18.2, 9.6, 21.6, 6.4, 24.4, 2.6, 23.2]); boya(g, dog(g, 0, 17, 0, 25.6, [ton(ten, 0.15), ten, ton(ten, -0.3)]), OL, 0.5);
    egri(g, [26, 18.6, 31.4, 17.8, 38.6, 21.6, 41.6, 25, 36.6, 24.8, 29.4, 22.4]); boya(g, dog(g, 0, 18, 0, 25.4, [ton(ten, 0.15), ten, ton(ten, -0.3)]), OL, 0.5);
    for (const [x, y] of [[6.2, 21], [32, 21.2], [35.6, 22.8]]) { daire(g, x, y, 0.7); g.fillStyle = 'rgba(60,40,20,0.35)'; g.fill(); }
  } else for (const x of [7, 26.6]) {
    egri(g, [x, 19, x + 4.6, 19, x + 4.8, 23.6, x + 3.8, 25.2, x + 0.6, 25.2, x - 0.4, 23.4]); boya(g, govdeBoya(g, x, x + 5, ten), OL, 0.5);
    for (const d of [0.8, 2.2, 3.6]) { g.beginPath(); g.moveTo(x + d, 25.1); g.lineTo(x + d + 0.3, 26); g.strokeStyle = '#efe2c4'; g.lineWidth = 0.5; g.stroke(); }
    for (const [dx, dy] of [[1.4, 21], [3.2, 22.4]]) { daire(g, x + dx, dy, 0.55); g.fillStyle = 'rgba(60,60,20,0.3)'; g.fill(); }
  }
  // su damlacıkları (su türü)
  for (const [x, y] of [[38.6, 6.6], [42.4, 9.4]]) { egri(g, [x, y - 1.4, x + 0.8, y + 0.2, x, y + 0.9, x - 0.8, y + 0.2]); boya(g, dai(g, x - 0.3, y, 0, 1.2, ['#dff2ff', '#7fb8e0']), 'rgba(47,95,143,0.8)', 0.3); }
}

/* Pars — 60×30, sola bakar: Anadolu parsı, sinsi sinsi yürür; gül benekler, yeşil-sarı parlayan gözler, uzun kuyruk */
export function pars(g, P = { ana: '#c9963e', acik: '#e6c27a', karin: '#f4ead2', benek: '#2a1a0c', goz: '#d8e060', hale: '#e8f080' }) {
  const { ana, acik, karin, benek } = P, koyu = ton(ana, -0.3);
  yerGolgesi(g, 30, 28.6, 25, 1.6, 0.3);
  // uzun kuyruk (sağda, ucu kıvrık)
  const kuyruk = () => { g.beginPath(); g.moveTo(45, 12.6); g.bezierCurveTo(51, 14, 55, 18, 56.4, 23); g.quadraticCurveTo(57.4, 26.6, 59.2, 25.6); g.quadraticCurveTo(59.8, 22.4, 58.6, 21.6); g.bezierCurveTo(58, 16, 52.6, 11, 45.6, 9.4); g.closePath(); };
  kuyruk(); boya(g, dog(g, 45, 9, 50, 20, [acik, ana, koyu]), OL, 0.55);
  g.save(); kuyruk(); g.clip(); for (const [x, y] of [[48.4, 12.2], [52, 14.6], [54.6, 18.4], [56.6, 22], [58.4, 24.6]]) { daire(g, x, y, 1.1); g.fillStyle = benek; g.fill(); } g.restore();
  // uzak bacaklar
  for (const x of [17, 42]) { kapsul(g, x, 18, x + 0.4, 26.6, 2); boya(g, govdeBoya(g, x - 2, x + 2, koyu), OL, 0.45); }
  // gövde: alçak, uzun, kambursuz
  const govde = [10, 13, 15, 8.6, 25, 8, 36, 8.2, 45, 10, 47.4, 15, 44.4, 20.4, 34, 21.6, 24, 21.6, 15, 20.6, 10.4, 18];
  egri(g, govde); boya(g, dog(g, 0, 8, 0, 22, [ton(acik, 0.15), ana, ton(ana, -0.12)]));
  g.save(); egri(g, govde); g.clip();
  elips(g, 28, 22, 17, 4.4); g.fillStyle = karin; g.fill();                       // açık karın
  // gül benekler: halka hâlinde 4-5 lekecik, ortası koyu ten
  const gul = (x, y, r) => { daire(g, x, y, r * 0.75); g.fillStyle = koyu; g.fill(); for (let i = 0; i < 5; i++) { const a = i * 1.26 + x; daire(g, x + Math.cos(a) * r, y + Math.sin(a) * r * 0.8, r * 0.36); g.fillStyle = benek; g.fill(); } };
  for (const [x, y, r] of [[18, 11.6, 1.6], [23.6, 10.4, 1.7], [29.4, 11, 1.8], [35, 10.6, 1.7], [40.4, 12, 1.6], [20.6, 15.6, 1.6], [26.6, 15, 1.8], [32.6, 15.6, 1.8], [38.6, 16.2, 1.6], [44, 15.4, 1.3], [15, 15, 1.3]]) gul(x, y, r);
  for (const [x, y] of [[22, 19.4], [30, 19.6], [37, 19.6], [16.6, 18.4], [43, 18.6]]) { daire(g, x, y, 0.6); g.fillStyle = benek; g.fill(); }
  elips(g, 30, 9.2, 13, 1.4); g.fillStyle = 'rgba(255,245,215,0.35)'; g.fill();   // sırt ışığı
  g.restore();
  egri(g, govde); g.strokeStyle = OL; g.lineWidth = 0.6; g.stroke();
  // yakın bacaklar (öndeki adım atıyor)
  for (const [x, ileri] of [[12.6, -1.6], [38.4, 0.8]]) {
    egri(g, [x - 2.6, 16, x + 2.6, 16, x + 2.4 + ileri * 0.5, 23, x + 2 + ileri, 27.6, x - 2.2 + ileri, 27.6, x - 2.4 + ileri * 0.5, 22]); boya(g, govdeBoya(g, x - 3, x + 3, ana), OL, 0.5);
    elips(g, x + ileri - 0.4, 27.6, 3, 1.2); boya(g, karin, OL, 0.45);
    for (const [dx, dy] of [[-0.6, 19], [1, 22]]) { daire(g, x + dx, dy, 0.55); g.fillStyle = benek; g.fill(); }
  }
  // baş (solda, alçakta, ileri uzanmış)
  for (const [x, y, e] of [[6.2, 4.6, -0.35], [12, 4.2, 0.3]]) {   // küçük yuvarlak-üçgen kulaklar, arkası kara, ortası ak benek
    g.save(); g.translate(x, y); g.rotate(e);
    egri(g, [-1.9, 1.4, -1.5, -1.4, 0, -2.6, 1.5, -1.4, 1.9, 1.4]); boya(g, dog(g, 0, -2.6, 0, 1.4, [benek, ton(ana, -0.1)]), OL, 0.45);
    egri(g, [-0.9, 1.2, -0.7, -0.6, 0, -1.4, 0.7, -0.6, 0.9, 1.2]); g.fillStyle = ton(karin, -0.05); g.fill();
    g.restore();
  }
  const bas = [1, 10.6, 2.2, 5.6, 7.6, 3.6, 13.4, 4.8, 15.4, 9.4, 13.4, 14, 7, 15, 2, 13.6];
  egri(g, bas); boya(g, dai(g, 8, 7, 0.4, 9, [ton(acik, 0.2), ana, ton(ana, -0.15)]));
  g.save(); egri(g, bas); g.clip();
  egri(g, [-0.6, 11.6, 2.6, 9.6, 7, 11, 7.4, 15, 2, 15.6]); g.fillStyle = karin; g.fill();   // açık ağız-çene
  for (const [x, y, r] of [[9, 5.6, 0.45], [10.8, 6, 0.45], [12.4, 7.8, 0.5], [12.6, 10.6, 0.5], [10.8, 12.4, 0.45], [9.6, 4.8, 0.35]]) { daire(g, x, y, r); g.fillStyle = benek; g.fill(); }
  g.restore();
  egri(g, bas); g.strokeStyle = OL; g.lineWidth = 0.6; g.stroke();
  // gece parlayan gözler (Börte: "gözlerini görürsen...")
  for (const [x, y] of [[4.2, 8.2], [8.6, 7.6]]) {
    hale(g, x, y, 2.6, P.hale, 0.5);
    elips(g, x, y, 1.3, 1); boya(g, dai(g, x, y - 0.2, 0, 1.3, ['#ffffe0', P.goz, ton(P.goz, -0.35)]), OL, 0.35);
    elips(g, x, y, 0.32, 0.85); g.fillStyle = '#0e0a08'; g.fill();
    daire(g, x - 0.4, y - 0.4, 0.28); g.fillStyle = '#fff'; g.fill();
    g.beginPath(); g.moveTo(x + 0.4, y + 1); g.quadraticCurveTo(x - 0.6, y + 2.4, x - 1.4, y + 3.2); g.strokeStyle = benek; g.lineWidth = 0.4; g.stroke();   // gözyaşı çizgisi
  }
  elips(g, 0.9, 10.4, 1.1, 0.8); boya(g, '#c87a6a', OL, 0.35);
  g.beginPath(); g.moveTo(0.9, 11.2); g.lineTo(1.1, 12.4); g.quadraticCurveTo(2.4, 13.4, 3.8, 12.6); g.strokeStyle = '#5a3a20'; g.lineWidth = 0.4; g.stroke();
  for (const d of [-0.7, 0, 0.7]) cizgi(g, 2.4, 11.8 + d * 0.6, -1.6, 11 + d * 1.6, 'rgba(255,255,240,0.75)', 0.25);   // bıyıklar
}

/* Karakoncolos — 36×42, önden: zemheri gecesinin kara-mor kıllı yaratığı, boynuzlu, köz gözlü, sırıtan; omuzlarında kırağı */
export function karakoncolos(g, P = { ana: '#3a2f52', acik: '#6a4a9a', kirag: '#dfe9f2', goz: '#ff4a30', boynuz: '#c8b898', kulak: false, zerre: '#dfe9f2' }) {
  const { ana, acik, kirag } = P, koyu = ton(ana, -0.45), cx = 18;
  yerGolgesi(g, cx, 40.6, 13, 1.8, 0.35);
  hale(g, cx, 18, 18, ton(acik, 0.2), 0.22);
  // ayaklar (kısa, toynaklı)
  for (const s of [-1, 1]) {
    kapsul(g, cx + s * 4.6, 32, cx + s * 4.8, 38, 2.8); boya(g, govdeBoya(g, cx + s * 4.6 - 3, cx + s * 4.6 + 3, koyu), OL, 0.5);
    egri(g, [cx + s * 4.8 - 3.2, 38.4, cx + s * 4.8 + 3.2, 38.4, cx + s * 4.8 + 3, 40.8, cx + s * 4.8 - 3, 40.8]); boya(g, dog(g, 0, 38, 0, 41, ['#4a3a2a', '#1a120a']), OL, 0.45);
    cizgi(g, cx + s * 4.8, 38.6, cx + s * 4.8, 40.6, 'rgba(255,240,220,0.3)', 0.35);
  }
  // uzun sarkık kollar (arkada kalan omuz bağları)
  for (const s of [-1, 1]) {
    g.beginPath(); g.moveTo(cx + s * 9, 15); g.bezierCurveTo(cx + s * 15.4, 18, cx + s * 16.6, 25, cx + s * 15.6, 31); g.lineTo(cx + s * 11.6, 31.4); g.bezierCurveTo(cx + s * 12, 26, cx + s * 10.4, 22, cx + s * 7, 20); g.closePath();
    boya(g, govdeBoya(g, cx - 17, cx + 17, ton(ana, -0.1)), OL, 0.55);
    for (const d of [-1.6, 0, 1.6]) { g.beginPath(); g.moveTo(cx + s * 13.6 + d, 31); g.quadraticCurveTo(cx + s * 13.8 + d * 1.3, 33.4, cx + s * 13 + d * 1.5, 34.4); g.strokeStyle = '#efe2c4'; g.lineWidth = 0.75; g.stroke(); }   // pençe tırnakları
  }
  // boynuzlar ya da sivri kulaklar
  for (const s of [-1, 1]) {
    if (P.kulak) { cokgen(g, [cx + s * 5, 7, cx + s * 12.6, -0.4, cx + s * 9.4, 9.4]); boya(g, govdeBoya(g, cx - 13, cx + 13, ana), OL, 0.5); cokgen(g, [cx + s * 6.6, 7.2, cx + s * 11, 2.4, cx + s * 9, 8]); g.fillStyle = ton(P.goz, -0.4); g.fill(); continue; }
    g.beginPath(); g.moveTo(cx + s * 4.4, 6.4); g.bezierCurveTo(cx + s * 7, 1, cx + s * 11.6, 0.6, cx + s * 12.6, 3.6); g.quadraticCurveTo(cx + s * 10, 2.6, cx + s * 8.4, 5); g.quadraticCurveTo(cx + s * 7.6, 6.4, cx + s * 7.6, 8); g.closePath();
    boya(g, dog(g, 0, 1, 0, 8, [ton(P.boynuz, 0.25), P.boynuz, ton(P.boynuz, -0.35)]), OL, 0.5);
    for (const t of [0.35, 0.6]) { const x = cx + s * (5 + t * 6.4), y = 5.6 - t * 3; cizgi(g, x, y, x + s * 0.8, y + 1.6, 'rgba(60,40,20,0.45)', 0.35); }
  }
  // gövde ve baş tek parça: kaba sivri tutamlı post
  tuylu(g, cx, 19, 11.6, 14.6, 30, 0.07, true, -Math.PI / 2);
  boya(g, dai(g, cx - 3, 12, 1, 19, [acik, ana, koyu]), OL, 0.55);
  g.save(); tuylu(g, cx, 19, 11.6, 14.6, 30, 0.07, true, -Math.PI / 2); g.clip();
  kurkCiz(g, 6, 5, 31, 34, 'rgba(20,12,30,0.5)', 2.2, 2, 0.3, 17);
  kurkCiz(g, 8, 5, 26, 20, `rgba(${rgb(ton(acik, 0.3))},0.4)`, 2.4, 1.6, -0.3, 29);
  // kırağı: başın tepesi ve omuzlar
  for (const [x, y, rx, ry] of [[cx, 5.8, 6.4, 2.4], [cx - 9, 14.4, 3.6, 2], [cx + 9, 14.4, 3.6, 2]]) { tuylu(g, x, y, rx, ry, 9, 0.18, false); g.fillStyle = dog(g, 0, y - ry, 0, y + ry, ['#ffffff', kirag, `rgba(${rgb(kirag)},0.5)`]); g.fill(); }
  g.restore();
  // buz sarkıtları (kırağının altından)
  if (!P.kulak) for (const [x, y, b] of [[cx - 10.6, 16, 2.2], [cx - 8.4, 16.2, 1.4], [cx + 8.6, 16.2, 1.6], [cx + 10.4, 16, 2.4], [cx - 2.4, 8, 1.2], [cx + 2.8, 8, 1.4]]) { cokgen(g, [x - 0.55, y, x + 0.55, y, x, y + b]); boya(g, 'rgba(223,233,242,0.9)', 'rgba(47,95,143,0.6)', 0.25); }
  // yüz: göz çukuru gölgesi, köz gözler, sırıtış
  elips(g, cx, 13.4, 7.6, 3.4); g.fillStyle = 'rgba(14,8,20,0.55)'; g.fill();
  for (const s of [-1, 1]) {
    const x = cx + s * 3.6, y = 13.2;
    hale(g, x, y, 4, P.goz, 0.55);
    egri(g, [x - 2, y + 0.4, x - 1, y - 1.1, x + 1.2, y - 0.9, x + 2, y + 0.6, x, y + 1.3]); boya(g, dai(g, x, y, 0, 2, ['#fff4c0', P.goz, ton(P.goz, -0.4)]), OL, 0.4);
    elips(g, x + s * 0.2, y + 0.1, 0.4, 0.9); g.fillStyle = '#1a0806'; g.fill();
    g.beginPath(); g.moveTo(x - s * 2.6, y - 2.6); g.lineTo(x + s * 2.2, y - 1.4); g.strokeStyle = koyu; g.lineWidth = 1; g.stroke();   // çatık kaş
  }
  egri(g, [cx - 6.4, 18.4, cx, 19.6, cx + 6.4, 18.4, cx + 4.6, 22.6, cx, 23.6, cx - 4.6, 22.6]); boya(g, dog(g, 0, 18, 0, 24, ['#1a0806', '#4a1414']), OL, 0.5);
  for (let i = 0; i < 6; i++) { const x = cx - 5 + i * 2; cokgen(g, [x - 0.8, 18.9 + Math.abs(i - 2.5) * 0.2, x + 0.8, 18.9 + Math.abs(i - 2.5) * 0.2, x, 20.8]); boya(g, '#f4f0e0', 'rgba(30,19,11,0.5)', 0.2); }
  for (const s of [-1, 1]) { cokgen(g, [cx + s * 2.4 - 0.7, 23.2, cx + s * 2.4 + 0.7, 23.2, cx + s * 2.4, 21.4]); boya(g, '#f4f0e0', 'rgba(30,19,11,0.5)', 0.2); }
  elips(g, cx, 22.4, 1.8, 0.7); g.fillStyle = '#b84a5a'; g.fill();
  // ayaz: soğuk soluk ve kar taneleri (Gulyabani'de yeşil ışık zerreleri)
  for (const [x, y, r] of [[2.4, 6, 1.4], [33.4, 9, 1.2], [1.6, 26, 1], [34.4, 24, 1.3], [5, 35, 0.9], [31, 36.6, 0.9]]) {
    if (P.kulak) { hale(g, x, y, r * 1.8, P.zerre, 0.6); daire(g, x, y, r * 0.4); g.fillStyle = '#fbffe0'; g.fill(); continue; }
    g.strokeStyle = 'rgba(240,248,255,0.95)'; g.lineWidth = 0.35;
    for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; g.beginPath(); g.moveTo(x - Math.cos(a) * r, y - Math.sin(a) * r); g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); g.stroke(); }
    daire(g, x, y, r * 0.25); g.fillStyle = '#fff'; g.fill();
  }
}

/* Ankara Tavşanı — 36×33, sola bakar: buluttan yumuşak ak yün, dik kulaklar uçta püsküllü, pembe burun */
export function ankaratavsani(g) {
  const W = '#f7f4ee', golge = '#d6cfc0';
  yerGolgesi(g, 19, 31.8, 15, 1.6, 0.26);
  hale(g, 19, 19, 17, '#fffaf0', 0.35);
  // arka ayak
  elips(g, 25.6, 30.2, 5, 1.8); boya(g, dog(g, 0, 28.4, 0, 32, [W, golge]), OL, 0.45);
  // yün gövde (kabarık bulut)
  tuylu(g, 21.4, 20.4, 12.2, 10, 22, 0.1, false, 0.2); boya(g, dai(g, 17, 14, 1, 16, ['#ffffff', W, golge]), OL, 0.5);
  g.save(); tuylu(g, 21.4, 20.4, 12.2, 10, 22, 0.1, false, 0.2); g.clip();
  // kıvırcık yün halkaları
  for (let y = 12; y < 31; y += 2.6) for (let x = 10 + (y % 5.2 ? 1.3 : 0); x < 34; x += 2.6) { g.beginPath(); g.arc(x, y, 1, 0.4, 3.6); g.strokeStyle = 'rgba(150,140,120,0.35)'; g.lineWidth = 0.3; g.stroke(); }
  elips(g, 22, 29, 13, 3); g.fillStyle = 'rgba(120,110,90,0.18)'; g.fill();
  elips(g, 18, 13.6, 7, 2.6, -0.2); g.fillStyle = 'rgba(255,255,255,0.6)'; g.fill();
  g.restore();
  // ponpon kuyruk
  tuylu(g, 33.4, 19, 2.6, 2.4, 8, 0.2); boya(g, dai(g, 33, 18.4, 0.3, 3, ['#ffffff', W]), OL, 0.4);
  // ön patiler
  for (const x of [8.6, 13]) { elips(g, x, 30.2, 2.4, 1.5); boya(g, dog(g, 0, 28.8, 0, 31.8, [W, golge]), OL, 0.45); for (const d of [-0.8, 0.8]) cizgi(g, x + d, 29.8, x + d - 0.2, 31.2, 'rgba(150,140,120,0.6)', 0.28); }
  // kulaklar (dik, içi pembe, uçta yün püskülü)
  for (const [x, eg, ar] of [[8.4, -0.18, 0], [12.4, 0.12, 1]]) {
    g.save(); g.translate(x, 9); g.rotate(eg);
    egri(g, [-2.2, 0, -2.4, -5, -1.4, -8.6, 0, -9.4, 1.4, -8.6, 2.4, -5, 2.2, 0]); boya(g, dog(g, -2.4, 0, 2.4, 0, ar ? [W, golge] : ['#ffffff', W]), OL, 0.45);
    egri(g, [-1, -0.8, -1.2, -4.8, -0.6, -7.6, 0.6, -7.6, 1.2, -4.8, 1, -0.8]); g.fillStyle = dog(g, 0, -8, 0, 0, ['#f4c0c0', '#e8a0a8']); g.fill();
    for (const d of [-1, 0, 1]) cizgi(g, d * 0.6, -9, d * 1.4, -11.2, 'rgba(255,255,255,0.95)', 0.5);   // püskül
    for (const d of [-1, 1]) cizgi(g, d * 2.2, -5, d * 3.4, -6, 'rgba(255,255,255,0.9)', 0.4);
    g.restore();
  }
  // baş (yün yüzlü)
  tuylu(g, 10, 15.2, 7, 6.2, 16, 0.1, false, 0.3); boya(g, dai(g, 8, 12.6, 0.5, 8, ['#ffffff', W, golge]), OL, 0.5);
  for (const [x, y] of [[13, 19.6], [15.6, 16]]) { g.beginPath(); g.arc(x, y, 1.1, 0.6, 3.4); g.strokeStyle = 'rgba(150,140,120,0.4)'; g.lineWidth = 0.3; g.stroke(); }   // yanak yünü
  goz(g, 7.4, 13.8, 1.55, '#4a2414', -0.8);
  g.beginPath(); g.moveTo(5.6, 12); g.quadraticCurveTo(7.4, 11.2, 9, 12.2); g.strokeStyle = 'rgba(120,110,90,0.6)'; g.lineWidth = 0.35; g.stroke();
  cokgen(g, [3.2, 16.2, 4.6, 16.2, 3.9, 17.1]); boya(g, '#e8909a', OL, 0.3);
  g.beginPath(); g.moveTo(3.9, 17.1); g.lineTo(3.9, 17.8); g.quadraticCurveTo(3.2, 18.6, 2.6, 18.2); g.moveTo(3.9, 17.8); g.quadraticCurveTo(4.6, 18.6, 5.4, 18.2); g.strokeStyle = '#a07a70'; g.lineWidth = 0.35; g.stroke();
  elips(g, 7, 17, 1.2, 0.7); g.fillStyle = 'rgba(240,140,150,0.4)'; g.fill();   // yanak pembesi
  for (const d of [-0.8, 0, 0.8]) cizgi(g, 4.4, 17 + d * 0.4, 0.2, 16.4 + d * 1.4, 'rgba(160,150,130,0.7)', 0.25);
  // çayırdan uçuşan yün tüyleri
  for (const [x, y, r] of [[2, 6, 0.8], [30.6, 8, 0.9], [34.4, 13, 0.6], [1.6, 24, 0.7]]) { tuylu(g, x, y, r, r, 6, 0.3); g.fillStyle = 'rgba(255,255,255,0.85)'; g.fill(); }
}

/* Buğra — 45×30, sağa bakar (baş sağda): iki hörgüçlü kervan devesi; hörgüç ve boyunda koyu kışlık yün,
   iki hörgüç arasında dürülü kilim, kırmızı püsküllü yular, boyunda pirinç çan; ağır kirpikli, sakin göz */
export function bugra(g, P = { ana: '#c09060', acik: '#dcb884', yun: '#7a5232', kilim: '#a8322a' }) {
  const { ana, acik, yun, kilim } = P, koyu = ton(ana, -0.32);
  yerGolgesi(g, 22, 29.2, 19, 1.6, 0.32);
  // uzak bacaklar (gölgede)
  for (const x of [14.4, 30.6]) { kapsul(g, x, 19, x + 0.2, 27.6, 1.5); boya(g, govdeBoya(g, x - 1.5, x + 1.5, koyu), OL, 0.45); elips(g, x + 0.4, 28.2, 2, 0.8); boya(g, ton(koyu, -0.2), OL, 0.35); }
  // kısa püsküllü kuyruk
  g.beginPath(); g.moveTo(5.6, 12.6); g.quadraticCurveTo(3.4, 15, 4.2, 19.4); g.strokeStyle = OL; g.lineWidth = 1.3; g.stroke();
  g.beginPath(); g.moveTo(5.6, 12.6); g.quadraticCurveTo(3.4, 15, 4.2, 19.4); g.strokeStyle = ana; g.lineWidth = 0.8; g.stroke();
  elips(g, 4.2, 20, 1, 1.6); boya(g, yun, OL, 0.35);
  // gövde (iki hörgüç)
  const govde = [5, 21, 4.6, 12, 6.6, 6, 8.6, 0.8, 13.6, 0.8, 15.6, 7.8, 18.2, 7.6, 20.2, 0.6, 25.4, 0.8, 27.6, 8, 31.4, 10.4, 33.6, 18, 27, 22.6, 15, 22.6];
  egri(g, govde); boya(g, dai(g, 16, 8, 1, 22, [ton(acik, 0.2), acik, ana, koyu]));
  g.save(); egri(g, govde); g.clip();
  // hörgüç tepelerinde koyu kışlık yün
  for (const [x, y] of [[11.2, 3.4], [22.8, 3.2]]) { elips(g, x, y, 4.6, 3.8); g.fillStyle = dog(g, 0, y - 4, 0, y + 4, [ton(yun, 0.15), yun, `rgba(${parseInt(yun.slice(1, 3), 16)},${parseInt(yun.slice(3, 5), 16)},${parseInt(yun.slice(5, 7), 16)},0)`]); g.fill(); }
  kurkCiz(g, 7, 0, 28, 8, 'rgba(50,28,12,0.45)', 1.6, 1.4, 0.3, 5);
  elips(g, 19, 22, 16, 3.4); g.fillStyle = 'rgba(30,14,4,0.25)'; g.fill();            // karın gölgesi
  elips(g, 17, 9.4, 9, 1.6); g.fillStyle = 'rgba(255,240,210,0.3)'; g.fill();          // sırt ışığı
  g.restore();
  // hörgüçler arasında dürülü kilim (kervan yükü)
  kapsul(g, 14.6, 9.6, 19, 9.4, 2.4); boya(g, dog(g, 0, 7, 0, 12, [ton(kilim, 0.2), kilim, ton(kilim, -0.3)]), OL, 0.45);
  for (const x of [15.4, 17, 18.6]) cizgi(g, x, 7.4, x, 11.8, '#f2c060', 0.45);
  g.beginPath(); g.moveTo(14.2, 12); g.lineTo(13.8, 18); g.moveTo(19.2, 12); g.lineTo(19.8, 18); g.strokeStyle = '#5a3a1c'; g.lineWidth = 0.5; g.stroke();   // bağ ipi
  // boyun (öne ve yukarı), altında sarkan yün yele
  const boyun = [29.6, 17, 30, 10, 33, 6.4, 36.6, 3.6, 39.4, 5.2, 37.4, 8.6, 35.4, 12.6, 34, 19];
  egri(g, boyun); boya(g, dog(g, 30, 0, 38, 0, [ton(acik, 0.15), ana, koyu]));
  g.beginPath(); g.moveTo(37, 8.8);
  for (let i = 0; i <= 8; i++) { const t = i / 8, x = 37 - t * 3.6, y = 8.8 + t * 9; g.quadraticCurveTo(x + 1.6, y + 0.4, x + 0.4, y + 1.6); }
  g.lineTo(32.6, 16); g.quadraticCurveTo(34.6, 12, 35.6, 9); g.closePath();
  boya(g, dog(g, 32, 0, 38, 0, [ton(yun, 0.2), yun]), OL, 0.4);
  // yakın bacaklar: ince uzun, boğumlu diz, geniş taban
  for (const x of [10.2, 27]) {
    kapsul(g, x, 19, x - 0.2, 24, 1.9); boya(g, govdeBoya(g, x - 2, x + 2, ana), OL, 0.5);
    kapsul(g, x - 0.2, 24, x, 27.8, 1.5); boya(g, govdeBoya(g, x - 1.6, x + 1.6, ana), OL, 0.5);
    elips(g, x - 0.1, 24.2, 1.9, 1.2); boya(g, ton(ana, -0.18), OL, 0.4);   // diz nasırı
    elips(g, x + 0.4, 28.4, 2.4, 0.9); boya(g, dog(g, 0, 27.6, 0, 29.2, [ton(koyu, 0.1), ton(koyu, -0.25)]), OL, 0.4);
  }
  // baş: uzun yüz, küçük kulak, sarkık dudak
  elips(g, 37.6, 2.6, 0.9, 1.4, -0.5); boya(g, koyu, OL, 0.4);
  const bas = [35.6, 4.6, 37.2, 1.2, 41.2, 1.2, 44.6, 3.6, 45, 6.8, 42.8, 8.6, 39, 8.2, 36, 7.2];
  egri(g, bas); boya(g, dai(g, 39.6, 3, 0.4, 6, [ton(acik, 0.2), acik, ana]));
  g.beginPath(); g.moveTo(42.2, 7.2); g.quadraticCurveTo(43.6, 7.4, 44.4, 6.8); g.strokeStyle = '#6a4a30'; g.lineWidth = 0.4; g.stroke();   // ağız yarığı
  g.beginPath(); g.moveTo(43.4, 4.6); g.quadraticCurveTo(44, 4.4, 44.2, 5); g.strokeStyle = '#3a2414'; g.lineWidth = 0.45; g.stroke();   // burun yarığı
  goz(g, 39.4, 3.9, 0.95, '#3a2414', 1);
  g.beginPath(); g.moveTo(38.4, 3.4); g.quadraticCurveTo(39.4, 2.7, 40.4, 3.4); g.lineTo(40.4, 3.7); g.quadraticCurveTo(39.4, 3.2, 38.4, 3.7); g.closePath(); g.fillStyle = ton(ana, -0.1); g.fill();   // ağır göz kapağı
  for (const d of [0, 0.6, 1.2]) cizgi(g, 38.6 + d, 3.5, 38.3 + d * 1.1, 2.7, '#2a1a0e', 0.25);   // uzun kirpikler
  // kırmızı yular ve püsküller
  g.strokeStyle = ton(kilim, -0.1); g.lineWidth = 0.5;
  g.beginPath(); g.moveTo(37.4, 1.8); g.quadraticCurveTo(36.8, 5, 37.8, 7.8); g.moveTo(37.6, 6.2); g.quadraticCurveTo(40.6, 5.6, 43.8, 5.8); g.stroke();
  for (const [x, y] of [[37.9, 8.2]]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x - 0.8, y + 2.4); g.lineTo(x + 0.8, y + 2.4); g.closePath(); g.fillStyle = kilim; g.fill(); daire(g, x, y, 0.5); g.fillStyle = '#f2c060'; g.fill(); }
  // boyunda pirinç çan
  cizgi(g, 34.6, 13.4, 34.4, 15.4, '#5a3a1c', 0.4);
  g.beginPath(); g.moveTo(33.4, 18); g.quadraticCurveTo(33.4, 15.2, 34.4, 15.2); g.quadraticCurveTo(35.4, 15.2, 35.4, 18); g.closePath();
  boya(g, dog(g, 33.4, 0, 35.4, 0, ['#f6d37a', '#c8902a', '#8a5a1a']), OL, 0.4);
  daire(g, 34.4, 18.2, 0.4); g.fillStyle = '#5a3a1a'; g.fill();
  elips(g, 33.9, 16.2, 0.3, 0.7); g.fillStyle = 'rgba(255,255,230,0.8)'; g.fill();
}

const ucte = (ciz) => (g) => { g.scale(1 / 3, 1 / 3); ciz(g); };
const KIZILKAYA = {
  bozayi, tosbaga, pars, karakoncolos, ankaratavsani, bugra,
  // aynı kalıbı paylaşan türler, kendi paletleriyle
  caretta: (g) => tosbaga(g, { kab: '#b8893e', kabK: '#8a5a2e', cizgi: '#5a3a1c', ten: '#c8a878', yuzgec: true }),
  irbis: (g) => pars(g, { ana: '#c8c6be', acik: '#eceae2', karin: '#f8f6f0', benek: '#3a3a40', goz: '#a8d8c0', hale: '#c0f0e0' }),
  gulyabani: (g) => karakoncolos(g, { ana: '#3f5a3a', acik: '#6a8a58', kirag: '#c8d0a0', goz: '#e8ff40', boynuz: '#8a8a6a', kulak: true, zerre: '#d8ff60' }),
};
for (const [id, f] of Object.entries(KIZILKAYA)) hdKaydet('y_' + id, ucte(f));
