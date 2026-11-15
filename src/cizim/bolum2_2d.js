// Tamga Yolu 2D — 2. bölüm yabanileri HD (Çizim planı B3): Ergenekon, Ergenekon Vadisi, Demirci Obası.
// Örsçük, Karabasan, Kalkancık, Körük İyesi, Leylek, Malaklıcık, Tiftikçik, Kızıl Geyik, Kaplancık, Kangal;
// aynı kalıbı paylaşanlar kendi paletleriyle: Malaklı ve Akbaş (Kangal gövdesi), Ak Geyik (Kızıl Geyik gövdesi).
// Kutular eski piksel kalıbının 3 katı; yön eski kalıpla aynı (savaşta yoldaş aynalanır).
import { OL, ton, daire, elips, kutu, kapsul, cokgen, egri, boya, dog, dai, cizgi, goz, yerGolgesi } from './kalem.js';
import { hdKaydet } from '../netlik.js';

const govdeBoya = (g, x0, x1, c) => dog(g, x0, 0, x1, 0, [ton(c, 0.18), c, ton(c, -0.25)]);
const rgb = (h) => `${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)}`;
// Hale: aynı rengin saydamına söner (GELISIM G42)
const hale = (g, x, y, r, renk, a = 0.55) => { daire(g, x, y, r); g.fillStyle = dai(g, x, y, 0, r, [`rgba(${rgb(renk)},${a})`, `rgba(${rgb(renk)},${a * 0.35})`, `rgba(${rgb(renk)},0)`]); g.fill(); };
const kivilcim = (g, x, y, r, renk = '#ffd27a') => { hale(g, x, y, r * 2.6, renk, 0.5); daire(g, x, y, r); g.fillStyle = '#fff6d8'; g.fill(); };
function rnd(s) { return () => ((s = (s * 16807) % 2147483647) / 2147483647); }
// Kürk çizgileri (kısa eğik tüy vuruşları), bir kırpma içinde
function kurkCiz(g, x0, y0, x1, y1, renk, adim = 2.2, boy = 1.6, egim = 0.5, tohum = 7) {
  const r = rnd(tohum); g.strokeStyle = renk; g.lineWidth = 0.35; g.lineCap = 'round';
  for (let y = y0; y < y1; y += adim * 0.8) for (let x = x0 + (Math.round(y) % 2) * adim * 0.5; x < x1; x += adim) {
    const jx = x + (r() - 0.5) * adim * 0.6, jy = y + (r() - 0.5) * adim * 0.5;
    g.beginPath(); g.moveTo(jx, jy); g.quadraticCurveTo(jx + egim * boy * 0.4, jy + boy * 0.5, jx + egim * boy, jy + boy); g.stroke();
  }
}
// Kaş: kızgın/kararlı ifade
function kas(g, x, y, s, w = 1.6, renk = OL, egim = 0.6) { g.beginPath(); g.moveTo(x - s * w, y - egim); g.lineTo(x + s * w * 0.4, y + egim * 0.4); g.strokeStyle = renk; g.lineWidth = 0.7; g.stroke(); }

/* Örsçük — 45×30, boynuzu sağda: dövülmüş çelik örs, üst yüzünde kızgın demir lekesi, belinde kararlı bir yüz, kıvılcımlar */
export function orscuk(g) {
  const C = '#6e737c', A = '#a9afb8', K = '#3a3d44';
  g.translate(0, 1.2);
  yerGolgesi(g, 19, 28.4, 17, 1.4, 0.34);
  // taban (geniş, iki ayaklı)
  egri(g, [3, 28, 4.4, 24, 11, 21.6, 27, 21.6, 33.6, 24, 35, 28, 30, 28.4, 26, 26.2, 12, 26.2, 8, 28.4]); boya(g, dog(g, 0, 21, 0, 28.6, [A, C, K]), OL, 0.6);
  // bel (iki yanı içe kavisli)
  g.beginPath(); g.moveTo(9.6, 9); g.lineTo(28.4, 9); g.quadraticCurveTo(24.4, 15, 27.6, 22.4); g.lineTo(10.4, 22.4); g.quadraticCurveTo(13.6, 15, 9.6, 9); g.closePath();
  boya(g, dog(g, 9, 0, 29, 0, [K, C, A, C, K]), OL, 0.6);
  // üst blok + boynuz
  g.beginPath(); g.moveTo(1, 3.2); g.lineTo(31, 3.2); g.quadraticCurveTo(39, 3.6, 44.4, 5.4); g.quadraticCurveTo(38.6, 8.6, 32, 9.4); g.lineTo(2.6, 9.4); g.quadraticCurveTo(0.4, 7, 1, 3.2); g.closePath();
  boya(g, dog(g, 0, 3, 0, 9.6, [ton(A, 0.25), A, C, K]), OL, 0.6);
  // sert parlak üst yüz, çekiç izleri
  g.beginPath(); g.moveTo(1.6, 3.4); g.lineTo(31, 3.4); g.quadraticCurveTo(38, 3.8, 43.4, 5.2); g.lineTo(31, 5); g.lineTo(1.8, 5); g.closePath(); g.fillStyle = 'rgba(255,255,255,0.35)'; g.fill();
  for (const [x, y] of [[6, 6.8], [11, 7.4], [25, 6.6], [35, 6.6]]) { elips(g, x, y, 1.1, 0.5); g.fillStyle = 'rgba(30,30,36,0.28)'; g.fill(); }
  daire(g, 6.4, 4.2, 0.9); g.fillStyle = OL; g.fill(); // sert delik
  // üstte kızgın demir lekesi (ışık + hale)
  hale(g, 18, 3.6, 7, '#ff8a3a', 0.5);
  elips(g, 18, 3.9, 4.4, 1.2); g.fillStyle = dai(g, 18, 3.9, 0, 4.4, ['#fff2b0', '#ffb04a', '#e0502a', 'rgba(160,40,20,0)']); g.fill();
  // yüz: kararlı kaşlar, iri gözler, sıkı ağız
  goz(g, 15.6, 13.6, 1.7, '#e07a2a', 0.2); goz(g, 22.4, 13.6, 1.7, '#e07a2a', -0.2);
  kas(g, 15.6, 11.2, 1, 1.8); kas(g, 22.4, 11.2, -1, 1.8);
  g.beginPath(); g.moveTo(16.6, 18.2); g.quadraticCurveTo(19, 17.2, 21.4, 18.2); g.strokeStyle = OL; g.lineWidth = 0.6; g.stroke();
  elips(g, 12.8, 16.6, 1.1, 0.6); g.fillStyle = 'rgba(255,140,90,0.35)'; g.fill(); elips(g, 25.2, 16.6, 1.1, 0.6); g.fill();
  // bel yansıması
  g.beginPath(); g.moveTo(25.6, 10.4); g.quadraticCurveTo(23.6, 15, 25.6, 20.6); g.strokeStyle = 'rgba(255,255,255,0.4)'; g.lineWidth = 0.6; g.stroke();
  // kıvılcımlar (yukarı saçılan)
  for (const [x, y, r] of [[21, 1.2, 0.4], [14.6, 0.8, 0.35], [24.4, -0.2, 0.3], [11.6, 1.6, 0.25], [27, 1.6, 0.3]]) kivilcim(g, x, y, r);
  for (const [x1, y1, x2, y2] of [[19, 2.6, 20.6, 0.4], [17, 2.6, 15, 0.6]]) cizgi(g, x1, y1, x2, y2, 'rgba(255,200,90,0.8)', 0.35);
}

/* Karabasan — 36×36, önden: çökük omuzlu kara gölge, ucu altın kulaklar, kor kırmızı gözler, aşağıda dağılan duman */
export function karabasan(g, P = { ana: '#2b2b33', koyu: '#121218', kulak: '#f6d37a', goz: '#ff4a3a', hale: '#8a6ad8' }) {
  const cx = 18; g.translate(0, 0.8);
  hale(g, cx, 17, 17, P.hale, 0.28);
  yerGolgesi(g, cx, 34.6, 10, 1.4, 0.28);
  // dağılan duman kuyrukları
  for (const [x, l, s] of [[10, 34, -1], [15, 35.4, 1], [21, 35, -1], [26, 33.6, 1]]) {
    g.beginPath(); g.moveTo(x - 2.6, 25); g.quadraticCurveTo(x + s * 2, l - 4, x + s * 1.2, l); g.quadraticCurveTo(x - s * 0.6, l - 4, x + 2.6, 25); g.closePath();
    boya(g, dog(g, 0, 25, 0, l, [P.ana, `rgba(${rgb(P.koyu)},0.2)`]), null);
  }
  // uzun ince kollar, pençeler (çöken gölge)
  for (const s of [-1, 1]) {
    g.beginPath(); g.moveTo(cx + s * 8, 14); g.quadraticCurveTo(cx + s * 15, 17, cx + s * 15.6, 25.4); g.strokeStyle = OL; g.lineWidth = 3.2; g.stroke();
    g.strokeStyle = P.ana; g.lineWidth = 2.1; g.stroke();
    for (const d of [-1.2, 0, 1.2]) { g.beginPath(); g.moveTo(cx + s * 15.6, 25); g.quadraticCurveTo(cx + s * (15.8 + d * 0.4), 27, cx + s * (15 + d), 28.4); g.strokeStyle = OL; g.lineWidth = 0.7; g.stroke(); }
  }
  // gövde: öne eğik damla
  const gv = [cx, 3.4, cx + 8.4, 7, cx + 10, 15, cx + 9, 23, cx + 6, 27.4, cx, 28.4, cx - 6, 27.4, cx - 9, 23, cx - 10, 15, cx - 8.4, 7];
  egri(g, gv); boya(g, dai(g, cx - 3, 9, 0.5, 20, [ton(P.ana, 0.22), P.ana, P.koyu]), OL, 0.6);
  g.save(); egri(g, gv); g.clip(); kurkCiz(g, cx - 10, 6, cx + 10, 28, 'rgba(160,140,220,0.18)', 2.4, 2, 0.2, 13);
  elips(g, cx - 3, 8, 5, 2.4, -0.3); g.fillStyle = 'rgba(200,190,255,0.12)'; g.fill(); g.restore();
  // kulaklar (uçları altın)
  for (const s of [-1, 1]) {
    g.beginPath(); g.moveTo(cx + s * 4, 6); g.quadraticCurveTo(cx + s * 8.6, 0.6, cx + s * 10, -0.2); g.quadraticCurveTo(cx + s * 9.4, 4, cx + s * 8, 8.4); g.closePath(); boya(g, dog(g, 0, 0, 0, 8, [P.kulak, P.ana]), OL, 0.5);
  }
  // yüz: kor gözler, hilal ağız
  for (const s of [-1, 1]) {
    hale(g, cx + s * 3.4, 12.6, 3.6, P.goz, 0.55);
    elips(g, cx + s * 3.4, 12.6, 1.8, 1.2, s * 0.3); g.fillStyle = dai(g, cx + s * 3.4, 12.6, 0, 1.8, ['#fff0c0', P.goz, ton(P.goz, -0.4)]); g.fill();
    g.beginPath(); g.moveTo(cx + s * 1.2, 10.2); g.lineTo(cx + s * 5.6, 11); g.strokeStyle = OL; g.lineWidth = 0.7; g.stroke();
  }
  g.beginPath(); g.moveTo(cx - 3, 17.4); g.quadraticCurveTo(cx, 19.4, cx + 3, 17.4); g.strokeStyle = 'rgba(255,120,100,0.6)'; g.lineWidth = 0.5; g.stroke();
  // uçuşan karanlık zerreleri
  for (const [x, y, r] of [[4, 8, 0.8], [31, 6, 0.7], [33, 18, 0.5], [3, 21, 0.6], [29, 29, 0.5]]) { daire(g, x, y, r); g.fillStyle = `rgba(${rgb(P.hale)},0.6)`; g.fill(); }
}

/* Kalkancık — 36×36, önden: yuvarlak demir kalkan, çivili kenar, ortada tunç göbek, tamga oyması, kalkanın arkasından iki ayak */
export function kalkancik(g) {
  const cx = 18, cy = 16.4, R = 14.4, C = '#8a919c', A = '#c8ced6', T = '#c9a24a';
  yerGolgesi(g, cx, 34.6, 11, 1.5, 0.32);
  // ayaklar (kalkanın altından)
  for (const s of [-1, 1]) { kapsul(g, cx + s * 4.4, 28, cx + s * 4.8, 32.6, 1.9); boya(g, govdeBoya(g, cx + s * 4.4 - 2, cx + s * 4.4 + 2, '#4a4f58'), OL, 0.5); elips(g, cx + s * 5.4, 33.4, 2.8, 1.2); boya(g, '#3a3d44', OL, 0.45); }
  // kenar halkası
  daire(g, cx, cy, R); boya(g, dai(g, cx - 5, cy - 6, 1, R + 2, [ton(A, 0.3), A, C, ton(C, -0.35)]), OL, 0.7);
  daire(g, cx, cy, R - 2.6); boya(g, dai(g, cx - 4, cy - 5, 1, R, [ton(C, 0.35), C, ton(C, -0.3)]), OL, 0.5);
  // kenar çivileri
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; const x = cx + Math.cos(a) * (R - 1.3), y = cy + Math.sin(a) * (R - 1.3); daire(g, x, y, 0.6); boya(g, dai(g, x - 0.2, y - 0.2, 0, 0.7, ['#fff', T, ton(T, -0.4)]), null); }
  // tamga oyması (Kayı tamgası benzeri ok-yay: iki kol, ortada dikme) — iç yüzde ince altın çizgi
  g.save(); g.strokeStyle = 'rgba(232,200,110,0.75)'; g.lineWidth = 0.55;
  g.beginPath(); g.arc(cx, cy, R - 4.6, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
  g.beginPath(); g.arc(cx, cy, R - 4.6, Math.PI * 0.1, Math.PI * 0.9); g.stroke(); g.restore();
  // tunç göbek ve üstündeki yüz
  daire(g, cx, cy + 0.4, 6.4); boya(g, dai(g, cx - 2.2, cy - 2, 0.4, 7, ['#f8e2a0', T, ton(T, -0.4)]), OL, 0.6);
  goz(g, cx - 2.4, cy - 0.4, 1.45, '#3a6aa8', 0.2); goz(g, cx + 2.4, cy - 0.4, 1.45, '#3a6aa8', -0.2);
  // küçük gaga-ağız (eski kalıptaki turuncu)
  g.beginPath(); g.moveTo(cx - 1.3, cy + 2.6); g.lineTo(cx + 1.3, cy + 2.6); g.lineTo(cx, cy + 3.8); g.closePath(); boya(g, '#e0902a', OL, 0.4);
  // parlak yansıma, çizikler
  g.save(); daire(g, cx, cy, R); g.clip();
  g.beginPath(); g.moveTo(cx - 11, cy - 2); g.quadraticCurveTo(cx - 9, cy - 10, cx - 1, cy - 12.4); g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 1.1; g.stroke();
  cizgi(g, cx + 6, cy + 6, cx + 9, cy + 4, 'rgba(40,40,48,0.4)', 0.35); cizgi(g, cx - 8, cy + 7, cx - 6, cy + 9.4, 'rgba(40,40,48,0.4)', 0.35);
  g.restore();
  kivilcim(g, cx - 9.4, cy - 9.6, 0.5, '#ffffff');
}

/* Körük İyesi — 36×33, burnu sağda: pileli deri körük gövde, ahşap kollar, demir burun, tepesinde alev perçemi, burundan kıvılcım */
export function korukiyesi(g) {
  const D = '#7a4a26', DA = '#a8703a', AH = '#c08a4a';
  g.translate(2.2, 1); g.scale(0.94, 0.94);
  yerGolgesi(g, 16, 31.6, 13, 1.5, 0.3);
  // ayaklar
  for (const x of [11, 20]) { kapsul(g, x, 26, x, 30, 1.6); boya(g, govdeBoya(g, x - 2, x + 2, '#5a3418'), OL, 0.45); elips(g, x + 0.6, 30.6, 2.4, 1); boya(g, '#3a2414', OL, 0.4); }
  // demir burun (sağa)
  g.beginPath(); g.moveTo(25, 15.4); g.lineTo(33.6, 17.2); g.lineTo(33.6, 19.6); g.lineTo(25, 21.4); g.closePath(); boya(g, dog(g, 0, 15, 0, 22, ['#c8ced6', '#6e737c', '#3a3d44']), OL, 0.55);
  elips(g, 33.8, 18.4, 0.7, 1.3); g.fillStyle = OL; g.fill();
  // pileli deri gövde
  const gv = [3, 18, 5, 9.6, 12, 6.6, 20, 7, 26.4, 11, 27.6, 18.4, 25.6, 25.4, 18, 28.4, 10, 28, 4.4, 25];
  egri(g, gv); boya(g, dai(g, 11, 11, 1, 18, [ton(DA, 0.2), DA, D, ton(D, -0.35)]), OL, 0.6);
  g.save(); egri(g, gv); g.clip();
  for (let i = 0; i < 6; i++) { const y = 9 + i * 3.4; g.beginPath(); g.moveTo(2, y); g.quadraticCurveTo(15, y + 1.8, 28, y); g.strokeStyle = 'rgba(40,20,8,0.45)'; g.lineWidth = 0.55; g.stroke(); g.beginPath(); g.moveTo(2, y + 0.8); g.quadraticCurveTo(15, y + 2.6, 28, y + 0.8); g.strokeStyle = 'rgba(255,220,170,0.25)'; g.lineWidth = 0.4; g.stroke(); }
  elips(g, 10, 11, 5, 2.2, -0.3); g.fillStyle = 'rgba(255,230,190,0.2)'; g.fill(); g.restore();
  // ahşap kollar (üst ve alt tahta, pirinç çivi)
  for (const [y, a] of [[8.4, -0.12], [26.8, 0.1]]) { g.save(); g.translate(14, y); g.rotate(a); kutu(g, -13, -1.2, 25, 2.4, 1.1); boya(g, dog(g, 0, -1.2, 0, 1.2, [ton(AH, 0.25), AH, ton(AH, -0.3)]), OL, 0.5); for (const x of [-10, 8]) { daire(g, x, 0, 0.5); g.fillStyle = '#e0c060'; g.fill(); } g.restore(); }
  // tutamaklar (sola)
  for (const y of [8, 27.4]) { kapsul(g, -0.4, y, 2, y, 1); boya(g, AH, OL, 0.4); }
  // yüz
  goz(g, 12, 15.4, 1.6, '#2a1408', 0.3); goz(g, 18.4, 15.4, 1.6, '#2a1408', 0.3);
  g.beginPath(); g.ellipse(15.4, 20.4, 1.6, 1.2, 0, 0, 6.2832); boya(g, '#3a1408', OL, 0.4); // üfleyen ağız
  elips(g, 9.6, 18.6, 1.2, 0.6); g.fillStyle = 'rgba(255,120,80,0.35)'; g.fill(); elips(g, 21, 18.6, 1.2, 0.6); g.fill();
  // tepede alev perçemi
  hale(g, 15, 4, 6.4, '#ff9a3a', 0.45);
  g.beginPath(); g.moveTo(10.4, 8); g.quadraticCurveTo(9.6, 3.6, 12.4, 1.4); g.quadraticCurveTo(12.6, 4, 14, 4.2); g.quadraticCurveTo(14, 0.6, 16.6, -0.6); g.quadraticCurveTo(16.4, 3, 18.2, 3.6); g.quadraticCurveTo(19.6, 2.4, 20, 1); g.quadraticCurveTo(21.6, 4.6, 19.8, 8); g.closePath();
  boya(g, dog(g, 0, -0.6, 0, 8, ['#fff2a0', '#ffb040', '#e0502a']), OL, 0.45);
  g.beginPath(); g.moveTo(13.4, 7.6); g.quadraticCurveTo(13.6, 5, 15.6, 3.6); g.quadraticCurveTo(15.6, 6, 17.4, 7.6); g.closePath(); g.fillStyle = '#fff6c8'; g.fill();
  // burundan çıkan sıcak hava ve kıvılcımlar
  for (const [x, y, r] of [[34.8, 15.8, 0.35], [34.8, 21, 0.3], [34, 14.2, 0.28]]) kivilcim(g, x, y, r);
  for (const d of [-1.4, 0, 1.4]) { g.beginPath(); g.moveTo(34.2, 18.4 + d * 0.6); g.quadraticCurveTo(35, 18.4 + d * 1.6, 35.8, 18.4 + d * 2.4); g.strokeStyle = 'rgba(255,190,110,0.6)'; g.lineWidth = 0.35; g.stroke(); }
}

/* Leylek — 42×45, sağa bakar: ak gövde, kara uçuş tüyleri, uzun kırmızı gaga ve bacaklar */
export function leylek(g) {
  const AK = '#f4f1ea', KA = '#1e1e24', KI = '#e04a3a';
  yerGolgesi(g, 22, 43.6, 11, 1.4, 0.3);
  // bacaklar (ince, diz kıvrımlı)
  for (const [x, d] of [[19.6, 0], [24.4, 0.6]]) {
    g.beginPath(); g.moveTo(x, 28); g.lineTo(x + 0.4 + d, 35.4); g.lineTo(x - 0.2 + d, 42.6); g.strokeStyle = OL; g.lineWidth = 1.7; g.stroke(); g.strokeStyle = KI; g.lineWidth = 1; g.stroke();
    daire(g, x + 0.4 + d, 35.4, 0.8); boya(g, ton(KI, -0.15), OL, 0.35);
    for (const a of [-1, 0, 1]) cizgi(g, x - 0.2 + d, 42.6, x - 0.2 + d + a * 2.2 + 0.6, 43.4, OL, 0.9);
    for (const a of [-1, 0, 1]) cizgi(g, x - 0.2 + d, 42.6, x - 0.2 + d + a * 2.2 + 0.6, 43.4, KI, 0.45);
  }
  // kuyruk ve gövde (yatay damla)
  g.beginPath(); g.moveTo(9, 22); g.lineTo(2, 25.6); g.lineTo(4, 27.6); g.lineTo(11, 25.6); g.closePath(); boya(g, dog(g, 2, 0, 11, 0, [ton(AK, -0.12), AK]), OL, 0.5);
  const gv = [6, 23, 12, 17, 22, 16.4, 30, 19, 31.4, 24, 26, 28.6, 16, 29, 9, 27];
  egri(g, gv); boya(g, dai(g, 20, 19, 1, 14, ['#ffffff', AK, ton(AK, -0.18)]), OL, 0.6);
  // kara uçuş tüyleri (kanat arka yarısı)
  g.save(); egri(g, gv); g.clip();
  g.beginPath(); g.moveTo(4, 21); g.quadraticCurveTo(14, 18.4, 22, 22.6); g.quadraticCurveTo(14, 30, 4, 30); g.closePath(); g.fillStyle = dog(g, 4, 0, 22, 0, [KA, ton(KA, 0.2)]); g.fill();
  for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(7 + i * 3, 22.4 + i * 0.2); g.quadraticCurveTo(9 + i * 3, 25, 6 + i * 3, 28); g.strokeStyle = 'rgba(160,170,190,0.45)'; g.lineWidth = 0.35; g.stroke(); }
  elips(g, 22, 18.6, 6, 1.6, -0.1); g.fillStyle = 'rgba(255,255,255,0.7)'; g.fill();
  g.restore();
  // uzun boyun (S kıvrımı) ve baş
  g.beginPath(); g.moveTo(25.6, 18.6); g.quadraticCurveTo(30.4, 14, 27.6, 9.6); g.quadraticCurveTo(25.6, 6, 28.6, 3.4); g.lineTo(32.6, 4.2); g.quadraticCurveTo(30.4, 7.2, 31.6, 10.4); g.quadraticCurveTo(34, 16.4, 29.6, 20.6); g.closePath();
  boya(g, dog(g, 25, 0, 34, 0, ['#ffffff', AK, ton(AK, -0.15)]), OL, 0.55);
  elips(g, 30.6, 4.6, 3, 2.6); boya(g, dai(g, 29.6, 3.6, 0.4, 3.4, ['#ffffff', AK, ton(AK, -0.12)]), OL, 0.55);
  // gaga (uzun, sağa)
  g.beginPath(); g.moveTo(32.4, 3.4); g.lineTo(41.8, 6); g.lineTo(32.6, 6.4); g.closePath(); boya(g, dog(g, 0, 3.4, 0, 6.4, ['#ff8a6a', KI, ton(KI, -0.3)]), OL, 0.5);
  cizgi(g, 33, 5, 41, 5.9, 'rgba(90,20,10,0.6)', 0.3);
  // göz ve göz çevresi kara
  elips(g, 30.6, 4.2, 1.2, 1); g.fillStyle = '#2a2a30'; g.fill();
  daire(g, 30.8, 4.1, 0.55); g.fillStyle = '#0d0805'; g.fill(); daire(g, 30.6, 3.9, 0.22); g.fillStyle = '#fff'; g.fill();
  // ağzında bir dal (yuva yapar; uğur getirir)
  cizgi(g, 36, 6.2, 39.8, 9.4, '#8a5a2e', 0.6); cizgi(g, 38, 7.8, 39, 7, '#6a8a3a', 0.45);
}

/* Malaklıcık — 33×33, önden oturan yavru: kahve post, kara maske, yere değen sarkık kulaklar, iri pençeler */
export function malaklicik(g, P = { ana: '#8a5a2e', acik: '#b07a42', maske: '#1a120a', gogus: '#c89a62' }) {
  const cx = 16.5, { ana, acik, maske, gogus } = P;
  yerGolgesi(g, cx, 31.8, 12, 1.6, 0.32);
  // kuyruk
  g.beginPath(); g.moveTo(24.6, 27); g.quadraticCurveTo(31, 26, 30.6, 19.6); g.quadraticCurveTo(29, 23.4, 25, 24); g.closePath(); boya(g, govdeBoya(g, 25, 31, ana));
  // gövde
  egri(g, [7.6, 30.6, 7.4, 22, 10.6, 16.4, 16.5, 15.2, 22.4, 16.4, 25.6, 22, 25.4, 30.6, 16.5, 31.6]); boya(g, dai(g, 13, 19, 1, 14, [ton(acik, 0.2), acik, ton(ana, -0.2)]));
  egri(g, [12.4, 30.4, 12.2, 23.6, 16.5, 19.4, 20.8, 23.6, 20.6, 30.4, 16.5, 31]); boya(g, dog(g, 0, 20, 0, 31, [gogus, ton(gogus, -0.12)]), null);
  // iri pençeler (gövdesinden önce büyür)
  for (const x of [11, 22]) { kapsul(g, x, 24.6, x, 29.4, 2.6); boya(g, govdeBoya(g, x - 2.6, x + 2.6, acik)); elips(g, x, 30.4, 3.6, 1.8); boya(g, dai(g, x - 1, 29.8, 0.3, 3.6, [ton(acik, 0.2), acik, ana]), OL, 0.5); for (const d of [-1.2, 0, 1.2]) cizgi(g, x + d, 30.2, x + d, 32, ton(ana, -0.4), 0.4); }
  // baş
  egri(g, [cx - 7.4, 10.4, cx - 6.4, 3.2, cx, 2.2, cx + 6.4, 3.2, cx + 7.4, 10.4, cx + 4.6, 16, cx, 17, cx - 4.6, 16]); boya(g, dai(g, cx - 2, 6, 0.5, 10, [ton(acik, 0.25), acik, ana]));
  // kırışık alın
  for (const y of [4.6, 5.8]) { g.beginPath(); g.moveTo(cx - 2.4, y); g.quadraticCurveTo(cx, y - 0.6, cx + 2.4, y); g.strokeStyle = 'rgba(60,30,10,0.4)'; g.lineWidth = 0.35; g.stroke(); }
  egri(g, [cx - 4.8, 11, cx - 2.8, 8.2, cx + 2.8, 8.2, cx + 4.8, 11, cx + 3.4, 16, cx, 17, cx - 3.4, 16]); boya(g, dog(g, 0, 8, 0, 17, [ton(maske, 0.2), maske]), null);
  // sarkık uzun kulaklar (neredeyse yere)
  for (const s of [-1, 1]) {
    g.beginPath(); g.moveTo(cx + s * 5, 3.8); g.quadraticCurveTo(cx + s * 11.4, 4, cx + s * 11.6, 15); g.quadraticCurveTo(cx + s * 11.8, 23, cx + s * 9.6, 25.4); g.quadraticCurveTo(cx + s * 7.4, 22, cx + s * 7.4, 12); g.closePath();
    boya(g, dog(g, cx + s * 6, 0, cx + s * 12, 0, [ton(maske, 0.28), ton(maske, 0.12), maske]), OL, 0.5);
    g.beginPath(); g.moveTo(cx + s * 8.6, 7); g.quadraticCurveTo(cx + s * 10, 14, cx + s * 9.4, 22); g.strokeStyle = 'rgba(255,220,180,0.18)'; g.lineWidth = 0.5; g.stroke();
  }
  goz(g, cx - 3.1, 9.2, 1.35, '#6a3a14'); goz(g, cx + 3.1, 9.2, 1.35, '#6a3a14');
  elips(g, cx, 12.8, 1.7, 1.15); boya(g, dai(g, cx - 0.4, 12.4, 0, 1.7, ['#5a5a5a', '#0e0a08']), null);
  g.beginPath(); g.moveTo(cx - 2.6, 14.6); g.quadraticCurveTo(cx - 1.2, 15.8, cx, 14.4); g.quadraticCurveTo(cx + 1.2, 15.8, cx + 2.6, 14.6); g.strokeStyle = '#6a4a3a'; g.lineWidth = 0.45; g.stroke();
}

/* Tiftikçik — 36×30, önden: ipek gibi kıvırcık ak tiftik, filizlenen boynuz, sarkık kulak, pembe burun */
export function tiftikcik(g) {
  const cx = 18, W = '#f6f0dc', D = '#e0d0a8', L = '#a0703a';
  yerGolgesi(g, cx, 28.8, 11, 1.4, 0.3);
  // bacaklar ve toynaklar
  for (const x of [12, 16.4, 20, 24]) { kapsul(g, x, 22, x, 26.6, 1.3); boya(g, govdeBoya(g, x - 1.3, x + 1.3, D), OL, 0.45); kutu(g, x - 1.4, 26.4, 2.8, 1.6, 0.6); boya(g, '#5a3a20', OL, 0.4); cizgi(g, x, 26.5, x, 28, '#2a1a0c', 0.3); }
  // kıvırcık tiftik gövde: lüle lüle
  const r = rnd(5);
  const govdeL = []; for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; govdeL.push([cx + Math.cos(a) * 9.4, 16.4 + Math.sin(a) * 6.2]); }
  for (const [x, y] of govdeL) { daire(g, x, y, 2.4); boya(g, dai(g, x - 0.8, y - 0.8, 0.2, 2.6, ['#ffffff', W, D]), OL, 0.45); }
  elips(g, cx, 16.4, 9.4, 6.2); g.fillStyle = dai(g, cx - 3, 13, 1, 10, ['#ffffff', W, ton(D, -0.05)]); g.fill();
  for (let i = 0; i < 22; i++) { const x = cx - 8 + r() * 16, y = 11.6 + r() * 9.4; g.beginPath(); g.arc(x, y, 1 + r() * 0.6, 0.4, 5); g.strokeStyle = 'rgba(160,130,80,0.35)'; g.lineWidth = 0.35; g.stroke(); }
  // baş
  for (const s of [-1, 1]) {   // sarkık kulaklar
    g.beginPath(); g.moveTo(cx + s * 3.6, 6.4); g.quadraticCurveTo(cx + s * 9.4, 6.6, cx + s * 9.6, 11); g.quadraticCurveTo(cx + s * 7, 11.4, cx + s * 4.2, 9); g.closePath(); boya(g, dog(g, 0, 6, 0, 11.4, [W, D]), OL, 0.5);
    elips(g, cx + s * 7, 9.2, 1.6, 0.6, s * 0.3); g.fillStyle = 'rgba(240,160,160,0.45)'; g.fill();
  }
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 1.6, 3.4); g.quadraticCurveTo(cx + s * 2.6, 0.2, cx + s * 4.2, 0.4); g.quadraticCurveTo(cx + s * 3, 1.6, cx + s * 3.2, 3.6); g.closePath(); boya(g, dog(g, 0, 0, 0, 3.6, [ton(L, 0.3), L]), OL, 0.4); } // filiz boynuz
  egri(g, [cx - 4.6, 6, cx - 3.6, 2.4, cx, 1.8, cx + 3.6, 2.4, cx + 4.6, 6, cx + 3, 12, cx, 13.4, cx - 3, 12]); boya(g, dai(g, cx - 1.4, 4.6, 0.4, 8, ['#ffffff', W, D]), OL, 0.55);
  // perçem lülesi
  for (const [x, y] of [[cx - 1.6, 2.8], [cx, 2.2], [cx + 1.6, 2.8]]) { daire(g, x, y, 1.3); boya(g, '#ffffff', OL, 0.35); }
  goz(g, cx - 2.2, 6.6, 1.2, '#7a5a20', 0); goz(g, cx + 2.2, 6.6, 1.2, '#7a5a20', 0);
  elips(g, cx, 11, 2.2, 1.6); boya(g, dog(g, 0, 9.4, 0, 12.6, ['#f8c8c0', '#e8a0a0']), OL, 0.4);
  for (const s of [-1, 1]) { elips(g, cx + s * 0.8, 10.8, 0.4, 0.3); g.fillStyle = '#7a3a3a'; g.fill(); }
  g.beginPath(); g.moveTo(cx - 0.9, 12); g.quadraticCurveTo(cx, 12.6, cx + 0.9, 12); g.strokeStyle = '#7a3a3a'; g.lineWidth = 0.35; g.stroke();
  // ipeksi parıltı
  for (const [x, y] of [[cx - 6, 12.6], [cx + 6.4, 14.6]]) kivilcim(g, x, y, 0.3, '#fff8e0');
}

/* Kızıl Geyik (Maral) — 42×42, sola bakar: dallı boynuzlar, kızıl post, açık sağrı, ince bacaklar */
export function maral(g, P = { ana: '#a0522d', acik: '#c87a48', karin: '#e8c8a0', boynuz: '#b88a50', hale: null }) {
  const { ana, acik, karin, boynuz } = P, koyu = ton(ana, -0.35);
  g.translate(0, 0.9);
  if (P.hale) hale(g, 22, 20, 22, P.hale, 0.4);
  yerGolgesi(g, 23, 40.4, 15, 1.2, 0.3);
  // uzak bacaklar
  for (const x of [16, 33]) { g.beginPath(); g.moveTo(x - 1.4, 27); g.lineTo(x - 0.6, 39.4); g.lineTo(x + 0.8, 39.4); g.lineTo(x + 1.4, 27); g.closePath(); boya(g, koyu, OL, 0.45); }
  // gövde
  const gv = [12.6, 20, 18, 17, 28, 17.4, 36, 18.6, 39, 23, 37, 28.6, 28, 30, 18, 29.6, 13, 27];
  egri(g, gv); boya(g, dai(g, 24, 19, 1, 18, [ton(acik, 0.18), acik, ana, koyu]), OL, 0.6);
  g.save(); egri(g, gv); g.clip();
  egri(g, [14, 28, 24, 25.4, 36, 27, 34, 32, 18, 32]); g.fillStyle = `rgba(${rgb(karin)},0.7)`; g.fill();
  kurkCiz(g, 13, 17, 39, 29, 'rgba(60,24,8,0.25)', 2.4, 1.4, 0.8, 21);
  elips(g, 36.4, 22, 3.4, 4); g.fillStyle = karin; g.fill();   // açık sağrı
  g.restore();
  elips(g, 39.6, 20.8, 1, 1.6, 0.4); boya(g, karin, OL, 0.4);   // kısa kuyruk
  // yakın bacaklar, toynak
  for (const x of [18.4, 35]) {
    g.beginPath(); g.moveTo(x - 2, 25); g.quadraticCurveTo(x - 1.6, 31, x - 0.8, 33); g.lineTo(x - 0.6, 39.6); g.lineTo(x + 1, 39.6); g.lineTo(x + 1.2, 33); g.quadraticCurveTo(x + 2, 30, x + 2.2, 25); g.closePath();
    boya(g, govdeBoya(g, x - 2, x + 2, ana), OL, 0.5); kutu(g, x - 1, 39, 2.4, 1.6, 0.4); boya(g, '#2a1a0c', OL, 0.35);
  }
  // boyun ve baş
  g.beginPath(); g.moveTo(13, 22); g.quadraticCurveTo(9, 15, 9.4, 10.4); g.lineTo(15, 10); g.quadraticCurveTo(15.6, 15, 19.6, 18.6); g.closePath(); boya(g, govdeBoya(g, 9, 19, acik), OL, 0.55);
  g.save(); g.beginPath(); g.moveTo(13, 22); g.quadraticCurveTo(9, 15, 9.4, 10.4); g.lineTo(12, 10.4); g.quadraticCurveTo(12, 15, 15, 21); g.closePath(); g.fillStyle = 'rgba(70,30,10,0.35)'; g.fill(); g.restore(); // boyun yelesi
  // kulak
  g.beginPath(); g.moveTo(13.6, 8.4); g.quadraticCurveTo(17.6, 5.6, 18.6, 7); g.quadraticCurveTo(16.6, 9.4, 14, 10); g.closePath(); boya(g, govdeBoya(g, 13, 19, acik), OL, 0.45);
  egri(g, [2, 12.4, 4, 9, 9, 7.4, 14, 8, 15.4, 11.6, 12, 13.8, 6, 14.4, 2.6, 14.2]); boya(g, dai(g, 9, 9, 0.5, 8, [ton(acik, 0.2), acik, ana]), OL, 0.55);
  elips(g, 2.6, 13, 1.4, 1.1); boya(g, '#2a1a0c', null);
  goz(g, 8.6, 10.2, 1.1, '#2a1408', -0.5);
  // boynuzlar (dallı, göğe)
  const dal = (pts, w) => { g.beginPath(); g.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 4) g.quadraticCurveTo(pts[i], pts[i + 1], pts[i + 2], pts[i + 3]); g.strokeStyle = OL; g.lineWidth = w + 0.8; g.stroke(); g.strokeStyle = boynuz; g.lineWidth = w; g.stroke(); };
  for (const [ox, s] of [[12.6, 1], [10.4, -1]]) {
    const k = s > 0 ? 1 : 0.85;
    dal([ox, 8, ox + s * 1.4 * k, 4, ox + s * 3 * k, 0.8], 1.1);
    dal([ox + s * 0.6, 5.6, ox - s * 2 * k, 4.2, ox - s * 3.6 * k, 2.6], 0.7);
    dal([ox + s * 1.6 * k, 3.2, ox + s * 4 * k, 3, ox + s * 5.6 * k, 1.2], 0.7);
    dal([ox + s * 2.6 * k, 1.4, ox + s * 2.4 * k, -0.2, ox + s * 1.6 * k, -0.6], 0.55);
  }
  if (P.hale) for (const [x, y] of [[6, 2], [20, 3], [37, 12], [4, 26], [40, 34], [28, 8]]) kivilcim(g, x, y, 0.4, P.hale);
}

/* Kaplancık — 36×33, önden: turuncu kaplan yavrusu, kara çizgiler, ak yanaklar, yuvarlak kulaklar */
export function kaplancik(g) {
  const cx = 18, T = '#e07a2a', TA = '#f0a050', TK = '#b8561a', AK = '#fbf3e4', S = '#1e130b';
  yerGolgesi(g, cx, 31.6, 11.6, 1.5, 0.3);
  // kuyruk (oynamayan, pusuda)
  g.beginPath(); g.moveTo(25, 28); g.quadraticCurveTo(33, 28.6, 32.6, 21); g.quadraticCurveTo(32.4, 26, 25.6, 25.6); g.closePath(); boya(g, govdeBoya(g, 25, 33, T));
  for (const x of [28, 30.6]) cizgi(g, x, 25.6, x + 0.4, 28, S, 0.6);
  daire(g, 32.6, 21.4, 1.1); g.fillStyle = S; g.fill();
  // gövde
  const gv = [9, 30.6, 8.6, 22.4, 11.6, 17.4, cx, 16.2, 24.4, 17.4, 27.4, 22.4, 27, 30.6, cx, 31.6];
  egri(g, gv); boya(g, dai(g, 14, 19, 1, 14, [TA, T, TK]));
  g.save(); egri(g, gv); g.clip();
  for (const [x, y, a] of [[10, 21, 0.5], [9.6, 25, 0.3], [26, 21, -0.5], [26.4, 25, -0.3]]) { g.beginPath(); g.moveTo(x - 2, y); g.quadraticCurveTo(x + a * 4, y + 0.8, x + 2.4, y + a * 2); g.strokeStyle = S; g.lineWidth = 0.9; g.stroke(); }
  egri(g, [13.4, 31, 13, 24, cx, 20, 23, 24, 22.6, 31]); g.fillStyle = AK; g.fill();
  g.restore();
  for (const x of [12.6, 23.4]) { kapsul(g, x, 25.4, x, 29.8, 2.4); boya(g, govdeBoya(g, x - 2.4, x + 2.4, TA)); elips(g, x, 30.4, 3, 1.4); boya(g, AK, OL, 0.45); for (const d of [-1, 0, 1]) cizgi(g, x + d, 30, x + d, 31.4, 'rgba(60,30,10,0.5)', 0.35); }
  // kulaklar
  for (const s of [-1, 1]) { daire(g, cx + s * 6.4, 4, 2.8); boya(g, T, OL, 0.5); daire(g, cx + s * 6.4, 4.3, 1.5); g.fillStyle = S; g.fill(); daire(g, cx + s * 6.6, 4.6, 0.6); g.fillStyle = AK; g.fill(); }
  // baş
  const bs = [cx - 8.4, 10.6, cx - 7, 3.6, cx, 2.6, cx + 7, 3.6, cx + 8.4, 10.6, cx + 5.6, 16, cx, 17, cx - 5.6, 16];
  egri(g, bs); boya(g, dai(g, cx - 2, 6, 0.5, 11, [TA, T, TK]));
  g.save(); egri(g, bs); g.clip();
  for (const [x1, y1, x2, y2] of [[cx, 3, cx, 6.6], [cx - 2, 3.4, cx - 1.4, 5.8], [cx + 2, 3.4, cx + 1.4, 5.8]]) cizgi(g, x1, y1, x2, y2, S, 0.7);   // alın çizgileri
  for (const s of [-1, 1]) for (const y of [8.6, 11]) { g.beginPath(); g.moveTo(cx + s * 9, y); g.quadraticCurveTo(cx + s * 7, y + 0.4, cx + s * 6, y + 1.2); g.strokeStyle = S; g.lineWidth = 0.75; g.stroke(); }
  egri(g, [cx - 5.6, 12, cx - 3.6, 9.6, cx, 10.4, cx + 3.6, 9.6, cx + 5.6, 12, cx + 3.6, 16.4, cx, 17.2, cx - 3.6, 16.4]); g.fillStyle = AK; g.fill();   // ak ağız/yanak
  for (const s of [-1, 1]) { elips(g, cx + s * 3.4, 7.4, 2.2, 0.9); g.fillStyle = AK; g.fill(); }   // göz üstü ak
  g.restore();
  goz(g, cx - 3.2, 8.6, 1.4, '#a8a020', 0.15); goz(g, cx + 3.2, 8.6, 1.4, '#a8a020', -0.15);
  g.beginPath(); g.moveTo(cx - 1.3, 11.6); g.lineTo(cx + 1.3, 11.6); g.lineTo(cx, 13); g.closePath(); boya(g, '#e08a8a', OL, 0.4);
  g.beginPath(); g.moveTo(cx - 2.2, 14.2); g.quadraticCurveTo(cx - 1, 15.2, cx, 13.2); g.quadraticCurveTo(cx + 1, 15.2, cx + 2.2, 14.2); g.strokeStyle = '#6a4a3a'; g.lineWidth = 0.4; g.stroke();
  for (const s of [-1, 1]) for (const d of [-0.6, 0.6]) cizgi(g, cx + s * 4, 13.4 + d, cx + s * 7.4, 13 + d * 2, 'rgba(255,255,255,0.7)', 0.25);   // bıyık
}

/* Kangal — 81×39, sola bakar: kum rengi iri bekçi, kara maske ve kulaklar, kıvrık kuyruk, demir çivili tasma */
export function kangal(g, P = { ana: '#c8b088', acik: '#e8d8b0', maske: '#1a120a', tasma: true, uzunKulak: false, ak: false }) {
  const { ana, acik, maske } = P, koyu = ton(ana, -0.3);
  g.translate(1.2, 0.6);
  yerGolgesi(g, 42, 37.6, 32, 1.8, 0.32);
  // uzak bacaklar
  for (const x of [21, 60]) { kapsul(g, x, 21, x - 0.4, 35, 2.8); boya(g, govdeBoya(g, x - 3, x + 3, koyu), OL, 0.5); }
  // kıvrık kuyruk (sırtın üstüne)
  g.beginPath(); g.moveTo(68, 15); g.quadraticCurveTo(77, 13, 77.6, 6.6); g.quadraticCurveTo(76.4, 2.6, 72.4, 4.4); g.quadraticCurveTo(75, 6, 73.6, 9); g.quadraticCurveTo(71, 12, 67, 12); g.closePath();
  boya(g, dai(g, 74, 6, 0.5, 8, [acik, ana, koyu]), OL, 0.55);
  g.save(); g.clip(); kurkCiz(g, 66, 2, 79, 16, 'rgba(60,40,20,0.3)', 1.6, 1.2, 0.6, 9); g.restore();
  // gövde (geniş göğüs, derin karın)
  const gv = [15, 15.6, 22, 10, 34, 8.6, 48, 9, 62, 9.4, 70, 11.6, 71.4, 18, 68, 23.6, 56, 25, 40, 25.6, 26, 26.4, 17, 23.6];
  egri(g, gv); boya(g, dai(g, 36, 13, 2, 40, [ton(acik, 0.2), acik, ana, koyu]), OL, 0.65);
  g.save(); egri(g, gv); g.clip();
  kurkCiz(g, 14, 10, 72, 30, 'rgba(70,50,24,0.28)', 2.6, 1.8, 0.8, 31);
  elips(g, 44, 26.4, 26, 4); g.fillStyle = 'rgba(40,24,10,0.22)'; g.fill();
  elips(g, 42, 11.6, 20, 2, 0); g.fillStyle = 'rgba(255,248,230,0.35)'; g.fill();
  if (!P.ak) { elips(g, 46, 13, 14, 3.4); g.fillStyle = 'rgba(90,70,40,0.18)'; g.fill(); }   // sırtta hafif koyu eyer
  g.restore();
  // yakın bacaklar (güçlü, düz)
  for (const x of [28, 64]) {
    egri(g, [x - 3.8, 18, x + 3.8, 18, x + 3.4, 29, x + 2.8, 35.6, x - 2.8, 35.6, x - 3.4, 29]); boya(g, govdeBoya(g, x - 4, x + 4, acik), OL, 0.55);
    elips(g, x - 0.8, 36, 3.8, 1.5); boya(g, dai(g, x - 1.6, 35.6, 0.2, 3.8, [acik, ton(ana, -0.1)]), OL, 0.5);
    for (const d of [-2, -0.6, 0.8]) cizgi(g, x - 1.4 + d, 35.8, x - 1.6 + d, 37.2, ton(ana, -0.45), 0.4);
  }
  // boyun (kalın, göğse iner) ve baş
  egri(g, [10.6, 21, 8.6, 12, 12, 6.6, 20, 7.4, 24, 14, 22, 22.6, 16, 24.6]); boya(g, govdeBoya(g, 9, 24, acik), OL, 0.55);
  g.save(); egri(g, [10.6, 21, 8.6, 12, 12, 6.6, 20, 7.4, 24, 14, 22, 22.6, 16, 24.6]); g.clip(); kurkCiz(g, 8, 6, 25, 25, 'rgba(70,50,24,0.25)', 2.2, 1.6, 0.4, 17); g.restore();
  if (P.tasma) {   // demir çivili tasma (çoban köpeğini kurda karşı korur)
    g.save(); g.translate(16.6, 16); g.rotate(0.42); kutu(g, -7.4, -1.5, 14.8, 3, 1.3); boya(g, dog(g, 0, -1.5, 0, 1.5, ['#9a6a3a', '#5a3418']), OL, 0.5);
    for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(i * 2.8 - 0.85, -1.3); g.lineTo(i * 2.8, -3.4); g.lineTo(i * 2.8 + 0.85, -1.3); g.closePath(); boya(g, dog(g, 0, -3.4, 0, -1.3, ['#f0f2f6', '#8a919c']), OL, 0.35); }
    daire(g, 0, 0, 0.7); g.fillStyle = '#e0c060'; g.fill(); g.restore();
  }
  // kafatası (iri, geniş alın)
  elips(g, 12.4, 7.4, 6.8, 5.8, -0.1); boya(g, dai(g, 11, 4.6, 0.5, 8, [ton(acik, 0.22), acik, ana]), OL, 0.6);
  // namlu (uzun, hafif sarkık dudak)
  const nm = [0.2, 7.6, 2.4, 5.4, 8.6, 5, 10.6, 8.4, 10, 13, 6.4, 15, 1.6, 14.2, 0, 11.6];
  egri(g, nm); boya(g, dai(g, 4, 7, 0.5, 9, [ton(acik, 0.18), acik, ana]), OL, 0.6);
  // kara maske: namlu ve göz çevresi
  if (maske) {
    g.save(); egri(g, nm); g.clip(); g.fillStyle = dog(g, 0, 5, 0, 15, [ton(maske, 0.25), maske]); g.fillRect(-1, 4, 12, 12); g.restore();
    elips(g, 9.2, 6.8, 2.6, 2, -0.3); g.fillStyle = `rgba(${rgb(maske)},0.85)`; g.fill();
  }
  // alın ışığı, kaş kırışığı
  elips(g, 13, 3.6, 3.4, 1.4, -0.1); g.fillStyle = 'rgba(255,248,230,0.35)'; g.fill();
  // kulak (sarkık üçgen, kara)
  const kL = P.uzunKulak ? 15.4 : 12.4;
  g.beginPath(); g.moveTo(12.8, 3.2); g.quadraticCurveTo(17.6, 2.4, 18.6, 5.6); g.quadraticCurveTo(18.2, kL - 2, 16, kL); g.quadraticCurveTo(13, kL - 3, 12.8, 3.2); g.closePath();
  boya(g, dog(g, 12, 0, 19, 0, [ton(maske || '#c8c0b0', 0.3), maske || ton(acik, -0.1)]), OL, 0.5);
  // burun, ağız, göz
  elips(g, 1, 8, 1.9, 1.6); boya(g, dai(g, 0.6, 7.6, 0, 2, ['#6a6a6a', '#0e0a08']), null);
  daire(g, 0.5, 7.4, 0.45); g.fillStyle = 'rgba(255,255,255,0.7)'; g.fill();
  g.beginPath(); g.moveTo(1.2, 10.4); g.quadraticCurveTo(4, 13, 8.4, 11.8); g.strokeStyle = maske ? '#4a3a30' : '#6a5a4a'; g.lineWidth = 0.5; g.stroke();
  goz(g, 9.2, 6.6, 1.3, '#7a4a14', -0.6);
  g.beginPath(); g.moveTo(7.4, 4.8); g.quadraticCurveTo(9.2, 4, 11, 4.8); g.strokeStyle = maske ? 'rgba(255,230,190,0.5)' : ton(ana, -0.3); g.lineWidth = 0.5; g.stroke();
}

const BOLUM2 = {
  orscuk, karabasan, kalkancik, korukiyesi, leylek, malaklicik, tiftikcik, maral, kaplancik, kangal,
  // aynı gövdeyi paylaşanlar, kendi paletleriyle
  malakli: (g) => kangal(g, { ana: '#8a5a2e', acik: '#b07a42', maske: '#1a120a', tasma: true, uzunKulak: true }),
  akbas: (g) => kangal(g, { ana: '#dcd8cc', acik: '#f8f6f0', maske: null, tasma: false, ak: true }),
  akgeyik: (g) => maral(g, { ana: '#d8d6cc', acik: '#f8f6f0', karin: '#ffffff', boynuz: '#e8c870', hale: '#fff0b0' }),
};
const ucte = (ciz) => (g) => { g.scale(1 / 3, 1 / 3); ciz(g); };
for (const [id, f] of Object.entries(BOLUM2)) hdKaydet('y_' + id, ucte(f));
