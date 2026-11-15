// Tamga Yolu 2D — 3. bölüm yabanileri HD (Çizim planı B3): su kıyısı, sazlık, ipek yolu.
// Kazcık, Kars Kazı, Turnacık, Martı, Flamingo, Kelaynak, İpek Kelebeği, Ankara Kedisi, Kunduz.
// Kutular eski piksel kalıbının 3 katı; yön eski kalıpla aynı (savaşta yoldaş aynalanır).
import { OL, ton, daire, elips, kutu, kapsul, cokgen, egri, boya, dog, dai, cizgi, goz, yerGolgesi } from './kalem.js';
import { hdKaydet } from '../netlik.js';

const rgb = (h) => `${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)}`;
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
// Kanat tüy sırası: kanadın alt kenarında üst üste binen tüy uçları
function tuySirasi(g, x0, y0, x1, y1, n, boy, renk, kenar = OL) {
  for (let i = n - 1; i >= 0; i--) {
    const t = i / Math.max(1, n - 1), x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t;
    g.beginPath(); g.moveTo(x - boy * 0.5, y - boy * 0.2); g.quadraticCurveTo(x - boy * 0.9, y + boy * 0.7, x - boy * 1.3, y + boy * 0.9);
    g.quadraticCurveTo(x - boy * 0.2, y + boy * 0.8, x + boy * 0.5, y); g.closePath();
    boya(g, dog(g, 0, y - boy * 0.2, 0, y + boy, [ton(renk, 0.15), renk, ton(renk, -0.25)]), kenar, 0.35);
  }
}
// Perdeli ayak (kaz, martı): üç parmak arası perde
function perdeAyak(g, x, y, s, renk) {
  g.beginPath(); g.moveTo(x, y - 0.6); g.lineTo(x + s * 2.8, y + 0.4); g.quadraticCurveTo(x + s * 2.2, y + 1.1, x + s * 1.2, y + 1); g.lineTo(x - s * 0.4, y + 1.2); g.lineTo(x - s * 1.4, y + 0.6); g.closePath();
  boya(g, dog(g, 0, y - 0.6, 0, y + 1.2, [ton(renk, 0.2), renk, ton(renk, -0.3)]), OL, 0.4);
}
const su = (g, x, y, w) => { for (const [d, a] of [[0, 0.55], [2, 0.35]]) { g.beginPath(); g.moveTo(x - w + d, y + d * 0.5); g.quadraticCurveTo(x, y - 1 + d * 0.5, x + w - d, y + d * 0.5); g.strokeStyle = `rgba(110,170,220,${a})`; g.lineWidth = 0.6; g.stroke(); } };

/* Kazcık — 30×30, sağa bakar: paytak ak kaz yavrusu, turuncu gaga ve perdeli ayak, tüy kabarık göğüs */
export function kazcik(g, P = { ana: '#f6f3ec', golge: '#d8d2c4', gaga: '#f29a32', tepe: null }) {
  const { ana, golge, gaga } = P;
  yerGolgesi(g, 13.4, 28.6, 10, 1.3, 0.3);
  for (const [x, s] of [[10, 1], [15.4, 1]]) { cizgi(g, x, 24, x + 0.2, 27.4, OL, 1.4); cizgi(g, x, 24, x + 0.2, 27.4, gaga, 0.8); perdeAyak(g, x + 0.2, 27.6, s, gaga); }
  // kuyruk ucu
  cokgen(g, [3.6, 17.4, 0.6, 15, 1.4, 19.6, 4.6, 20.6]); boya(g, dog(g, 0, 15, 0, 20, [ana, golge]), OL, 0.45);
  // gövde: yuvarlak, öne kabarık
  const gv = [2.6, 19, 5, 14.4, 11, 13.2, 17.6, 14.6, 21, 19, 19.4, 23.6, 13, 25.6, 6.4, 24.4];
  egri(g, gv); boya(g, dai(g, 12, 16.6, 1, 12, ['#ffffff', ana, golge]), OL, 0.6);
  g.save(); egri(g, gv); g.clip(); kurkCiz(g, 3, 15, 21, 25, 'rgba(160,150,130,0.35)', 2, 1.2, -0.3, 3); g.restore();
  // kanat: küçük, tüy uçlu
  g.beginPath(); g.moveTo(6, 17); g.quadraticCurveTo(11, 15, 15, 17.6); g.quadraticCurveTo(12.6, 22.4, 6.6, 22); g.closePath(); boya(g, dog(g, 0, 16, 0, 22, [ana, ton(golge, -0.06)]), OL, 0.45);
  for (const x of [8, 10.4, 12.6]) { g.beginPath(); g.moveTo(x, 18.4); g.quadraticCurveTo(x - 0.4, 20.4, x - 1.6, 21.4); g.strokeStyle = 'rgba(120,110,90,0.5)'; g.lineWidth = 0.35; g.stroke(); }
  // boyun ve baş
  g.beginPath(); g.moveTo(14.6, 15.4); g.quadraticCurveTo(15.6, 10, 15.4, 7.6); g.lineTo(20, 7.4); g.quadraticCurveTo(19.8, 11, 19.4, 16.6); g.closePath(); boya(g, dog(g, 14, 0, 20, 0, ['#ffffff', ana, golge]), OL, 0.5);
  elips(g, 17.6, 5.6, 4.4, 3.8); boya(g, dai(g, 16.4, 4.2, 0.4, 5, ['#ffffff', ana, golge]), OL, 0.55);
  if (P.tepe) { elips(g, 17, 2.2, 2.2, 0.9, -0.2); g.fillStyle = P.tepe; g.fill(); }
  else for (const [x1, y1, x2, y2] of [[16.4, 2, 15.4, 0.4], [17.4, 1.9, 17.6, 0.2]]) { cizgi(g, x1, y1, x2, y2, OL, 0.8); cizgi(g, x1, y1, x2, y2, ana, 0.45); } // kabarık perçem
  // gaga
  g.beginPath(); g.moveTo(20.8, 4.6); g.quadraticCurveTo(25.4, 4.2, 26.6, 6); g.quadraticCurveTo(24.6, 7.8, 20.8, 7.2); g.closePath(); boya(g, dog(g, 0, 4.4, 0, 7.6, [ton(gaga, 0.3), gaga, ton(gaga, -0.25)]), OL, 0.45);
  cizgi(g, 21.2, 6.2, 25.6, 6.2, 'rgba(120,50,10,0.55)', 0.3);
  goz(g, 18.8, 4.8, 1.25, '#2a1a10', 0.6);
  elips(g, 17.2, 7, 1, 0.55); g.fillStyle = 'rgba(255,140,110,0.4)'; g.fill();
  su(g, 13, 29.2, 9);
  for (const [x, y] of [[24.6, 13], [3.4, 11.6]]) { daire(g, x, y, 0.55); g.fillStyle = 'rgba(150,200,240,0.8)'; g.fill(); daire(g, x - 0.2, y - 0.2, 0.2); g.fillStyle = '#fff'; g.fill(); }
}

/* Kars Kazı — 42×39, sağa bakar: iri ak kaz, kanatlarında gri pul deseni, gagada tümsek, göğüs dik (sürü bekçisi) */
export function karskazi(g) {
  const AK = '#f4f1ea', GO = '#cfc8b8', GR = '#8d8d86', GA = '#f08a2a';
  yerGolgesi(g, 18, 37.6, 14, 1.6, 0.32);
  for (const x of [14, 21]) { cizgi(g, x, 31, x + 0.4, 36.4, OL, 1.8); cizgi(g, x, 31, x + 0.4, 36.4, GA, 1.1); perdeAyak(g, x + 0.4, 36.6, 1.25, GA); }
  cokgen(g, [5, 22, 0.6, 19.6, 1.6, 25, 6, 26.6]); boya(g, dog(g, 0, 19, 0, 27, [AK, GO]), OL, 0.5);
  const gv = [3, 24.4, 6.4, 18, 14, 16.4, 22, 17, 27.6, 21, 29, 26, 25, 31, 15, 32.6, 7, 30.6];
  egri(g, gv); boya(g, dai(g, 18, 20, 1, 16, ['#ffffff', AK, GO]), OL, 0.65);
  g.save(); egri(g, gv); g.clip(); kurkCiz(g, 3, 18, 29, 33, 'rgba(150,140,120,0.3)', 2.4, 1.3, -0.3, 11); g.restore();
  // kanat: gri pullu (eski kalıptaki Gg deseni)
  const kn = [5, 21, 12, 18.6, 21, 20.2, 23.4, 24.6, 19, 28.6, 9, 28.4];
  egri(g, kn); boya(g, dog(g, 0, 18, 0, 29, [ton(GR, 0.35), GR, ton(GR, -0.2)]), OL, 0.5);
  g.save(); egri(g, kn); g.clip();
  for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) { const x = 7 + i * 3 + (r % 2) * 1.5, y = 20.4 + r * 2.2; g.beginPath(); g.arc(x, y, 1.6, 0.1, Math.PI - 0.1); g.strokeStyle = 'rgba(245,242,235,0.75)'; g.lineWidth = 0.45; g.stroke(); }
  g.restore();
  tuySirasi(g, 8, 28.2, 20, 27.6, 5, 2.4, ton(GR, -0.15));
  // boyun (dik, uzun) ve baş
  g.beginPath(); g.moveTo(20.4, 19.4); g.quadraticCurveTo(22.6, 12, 22, 7); g.lineTo(27.4, 6.6); g.quadraticCurveTo(26.6, 14, 27, 21.4); g.closePath(); boya(g, dog(g, 20, 0, 28, 0, ['#ffffff', AK, GO]), OL, 0.55);
  for (const y of [10, 13, 16]) { g.beginPath(); g.moveTo(22.4, y); g.quadraticCurveTo(24.6, y + 0.8, 26.8, y); g.strokeStyle = 'rgba(140,130,110,0.4)'; g.lineWidth = 0.35; g.stroke(); }
  elips(g, 25, 5.2, 4.6, 3.8); boya(g, dai(g, 23.8, 3.8, 0.4, 5, ['#ffffff', AK, GO]), OL, 0.55);
  // gaga ve tümsek
  daire(g, 29, 3.2, 1.3); boya(g, dai(g, 28.6, 2.8, 0, 1.4, [ton(GA, 0.3), ton(GA, -0.15)]), OL, 0.4);
  g.beginPath(); g.moveTo(28.2, 3.6); g.quadraticCurveTo(34.6, 3.6, 36, 5.6); g.quadraticCurveTo(33.4, 7.6, 28.4, 7); g.closePath(); boya(g, dog(g, 0, 3.6, 0, 7.4, [ton(GA, 0.3), GA, ton(GA, -0.25)]), OL, 0.5);
  cizgi(g, 28.8, 5.6, 35, 5.7, 'rgba(110,40,10,0.6)', 0.3);
  goz(g, 26, 4.4, 1.3, '#4a6a9a', 0.6);
  g.beginPath(); g.moveTo(24.6, 2.8); g.lineTo(27.4, 3.2); g.strokeStyle = OL; g.lineWidth = 0.55; g.stroke(); // kararlı kaş
  // kar taneleri (Kars kışı)
  for (const [x, y, r] of [[36, 14, 0.9], [33, 24, 0.7], [3, 10, 0.8], [10, 4, 0.6], [39, 30, 0.6]]) {
    g.save(); g.translate(x, y); g.strokeStyle = 'rgba(200,225,250,0.9)'; g.lineWidth = 0.3;
    for (let i = 0; i < 3; i++) { g.rotate(Math.PI / 3); g.beginPath(); g.moveTo(-r, 0); g.lineTo(r, 0); g.stroke(); } g.restore();
  }
}

/* Turnacık — 30×30, sağa bakar: gri tüylü turna yavrusu, uzun bacaklar, tepede kızıl benek, sürünün türküsünü öğrenen açık gaga */
export function turnacik(g) {
  const GR = '#b4b2a8', GK = '#7e7c74', KI = '#d8402e', BC = '#4a4a50';
  yerGolgesi(g, 14, 29, 8, 1.1, 0.28);
  for (const [x, d] of [[12, 0], [15.4, 0.4]]) {
    g.beginPath(); g.moveTo(x, 19.6); g.lineTo(x + 0.4 + d, 24); g.lineTo(x + d, 28.4); g.strokeStyle = OL; g.lineWidth = 1.3; g.stroke(); g.strokeStyle = BC; g.lineWidth = 0.7; g.stroke();
    daire(g, x + 0.4 + d, 24, 0.55); g.fillStyle = BC; g.fill();
    for (const a of [-1, 0, 1]) cizgi(g, x + d, 28.4, x + d + a * 1.6 + 0.4, 28.9, OL, 0.6);
  }
  // kabarık kuyruk tüyleri (turna "pelerini")
  g.beginPath(); g.moveTo(6, 15); g.quadraticCurveTo(1.4, 16, 1.6, 20.6); g.quadraticCurveTo(4, 18.6, 5, 20.4); g.quadraticCurveTo(6.4, 18.4, 8.4, 19.6); g.closePath(); boya(g, dog(g, 0, 15, 0, 21, [GR, GK]), OL, 0.45);
  const gv = [4, 15.4, 8, 11.2, 15, 10.6, 20, 13, 20.6, 17, 17, 20.6, 10, 21, 5.6, 19];
  egri(g, gv); boya(g, dai(g, 13, 13, 1, 11, [ton(GR, 0.35), GR, GK]), OL, 0.55);
  g.save(); egri(g, gv); g.clip(); kurkCiz(g, 4, 11, 21, 21, 'rgba(255,255,255,0.35)', 1.8, 1.2, -0.4, 5); g.restore();
  g.beginPath(); g.moveTo(7, 14); g.quadraticCurveTo(12, 12.4, 16, 14.6); g.quadraticCurveTo(13, 19, 7.4, 18.4); g.closePath(); boya(g, dog(g, 0, 13, 0, 19, [GR, GK]), OL, 0.4);
  for (const x of [9, 11.4, 13.6]) { g.beginPath(); g.moveTo(x, 15); g.quadraticCurveTo(x - 0.3, 16.8, x - 1.4, 17.8); g.strokeStyle = 'rgba(70,68,62,0.5)'; g.lineWidth = 0.3; g.stroke(); }
  // uzun ince boyun, baş
  g.beginPath(); g.moveTo(17, 12.4); g.quadraticCurveTo(19, 8.4, 18.4, 5.4); g.lineTo(21.6, 5); g.quadraticCurveTo(21.6, 9.4, 20.2, 13.4); g.closePath(); boya(g, dog(g, 17, 0, 22, 0, [ton(GR, 0.3), GR, GK]), OL, 0.45);
  elips(g, 20, 3.8, 3, 2.6); boya(g, dai(g, 19.2, 2.8, 0.3, 3.4, [ton(GR, 0.4), GR, GK]), OL, 0.5);
  hale(g, 19.6, 1.6, 2.2, KI, 0.4); elips(g, 19.6, 1.8, 1.5, 0.8); boya(g, dai(g, 19.4, 1.5, 0, 1.6, ['#ff8a6a', KI]), null);
  // açık gaga (ötüyor)
  g.beginPath(); g.moveTo(22.2, 3); g.lineTo(27.6, 1.6); g.lineTo(22.6, 4); g.closePath(); boya(g, dog(g, 0, 1.6, 0, 4, ['#8a8a86', '#3a3a3e']), OL, 0.4);
  g.beginPath(); g.moveTo(22.4, 4.4); g.lineTo(27.2, 5.6); g.lineTo(22.4, 5.2); g.closePath(); boya(g, '#4a4a4e', OL, 0.4);
  goz(g, 20.6, 3.6, 0.95, '#c8901a', 0.6);
  // türkü notaları gibi uçuşan küçük tüyler
  for (const [x, y, a] of [[27, 9, 0.4], [25, 12.6, -0.3], [3, 7.6, 0.6]]) { g.save(); g.translate(x, y); g.rotate(a); elips(g, 0, 0, 1.4, 0.5); boya(g, dog(g, -1.4, 0, 1.4, 0, ['#ffffff', GR]), 'rgba(30,19,11,0.5)', 0.25); cizgi(g, -1.4, 0, 1.3, 0, 'rgba(120,118,110,0.6)', 0.2); g.restore(); }
}

/* Martı — 42×45, sağa bakar: ak baş ve göğüs, gri sırt, kara kanat uçlarında ak benek, sarı gaga (kızıl benekli) ağzında bir parça simit */
export function marti(g) {
  const AK = '#f8f8f4', GR = '#a8b0b8', GK = '#7d858e', KA = '#1e1e24', SA = '#f6c04a', AY = '#e8b07a';
  yerGolgesi(g, 20, 43.4, 11, 1.4, 0.3);
  for (const x of [17, 22.4]) { cizgi(g, x, 32, x + 0.2, 41.8, OL, 1.6); cizgi(g, x, 32, x + 0.2, 41.8, AY, 0.95); perdeAyak(g, x + 0.2, 42, 1.1, AY); }
  // kanat uçları (kara, ak benekli) kuyruğun üstünden uzar
  g.beginPath(); g.moveTo(10, 26); g.lineTo(0.6, 32.4); g.lineTo(2.6, 33.4); g.lineTo(12, 30); g.closePath(); boya(g, dog(g, 0, 26, 0, 33, [ton(KA, 0.2), KA]), OL, 0.5);
  for (const [x, y] of [[3.4, 31.6], [6.4, 29.8]]) { daire(g, x, y, 0.7); g.fillStyle = '#ffffff'; g.fill(); }
  // gövde
  const gv = [6, 27, 10, 21, 18, 19, 27, 20.6, 31, 26, 28, 32.4, 19, 34, 10, 31.6];
  egri(g, gv); boya(g, dai(g, 22, 23, 1, 15, ['#ffffff', AK, ton(AK, -0.14)]), OL, 0.6);
  // gri sırt ve kanat
  const kn = [6.4, 26, 10, 21.4, 18, 20, 25, 22.6, 24, 27.4, 16, 30.4, 9, 29.6];
  egri(g, kn); boya(g, dog(g, 0, 20, 0, 31, [ton(GR, 0.3), GR, GK]), OL, 0.5);
  g.save(); egri(g, kn); g.clip();
  for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(10 + i * 3.4, 23); g.quadraticCurveTo(11 + i * 3.4, 26, 8.6 + i * 3.4, 29.4); g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 0.35; g.stroke(); }
  g.restore();
  tuySirasi(g, 9, 29.6, 20, 29.6, 5, 2.4, GR);
  cizgi(g, 11, 30.4, 22, 30.2, 'rgba(255,255,255,0.8)', 0.45); // kanat ak kenarı
  // baş ve boyun (kalın, yuvarlak)
  g.beginPath(); g.moveTo(22.6, 23); g.quadraticCurveTo(26.4, 17, 26.6, 13.6); g.lineTo(33.4, 13.6); g.quadraticCurveTo(33.6, 19, 29.4, 24.4); g.closePath(); boya(g, dog(g, 23, 0, 34, 0, ['#ffffff', AK, ton(AK, -0.14)]), null);
  g.beginPath(); g.moveTo(23.6, 21.4); g.quadraticCurveTo(26.4, 17, 26.6, 13.6); g.moveTo(33.4, 13.6); g.quadraticCurveTo(33.6, 19, 30.4, 22.6); g.strokeStyle = OL; g.lineWidth = 0.6; g.stroke();
  elips(g, 30, 11.6, 4.6, 4.2); boya(g, dai(g, 28.8, 10, 0.5, 5.4, ['#ffffff', AK, ton(AK, -0.12)]), OL, 0.6);
  elips(g, 28.6, 9.4, 2.4, 1, -0.3); g.fillStyle = 'rgba(255,255,255,0.85)'; g.fill();
  // gaga: sarı, alt çenede kızıl benek
  g.beginPath(); g.moveTo(33.4, 11.2); g.lineTo(39.6, 11.6); g.quadraticCurveTo(40.8, 12.2, 40, 13.2); g.lineTo(33.6, 13.8); g.closePath(); boya(g, dog(g, 0, 11, 0, 14, [ton(SA, 0.3), SA, ton(SA, -0.2)]), OL, 0.45);
  daire(g, 38.6, 13.2, 0.55); g.fillStyle = '#d8402e'; g.fill();
  cizgi(g, 33.8, 12.6, 39.4, 12.6, 'rgba(120,70,10,0.55)', 0.3);
  // gagasının ucundan sarkan simit (susamlı halka)
  g.save(); g.translate(37.2, 16.4); g.rotate(0.25);
  elips(g, 0, 0, 3, 2.6); g.lineWidth = 2.5; g.strokeStyle = OL; g.stroke();
  elips(g, 0, 0, 3, 2.6); g.lineWidth = 1.7; g.strokeStyle = dog(g, 0, -3, 0, 3, ['#d8843a', '#b8642a', '#8a4a1a']); g.stroke();
  g.beginPath(); g.ellipse(0, 0, 3, 2.6, 0, Math.PI * 1.1, Math.PI * 1.7); g.strokeStyle = 'rgba(255,210,140,0.75)'; g.lineWidth = 0.5; g.stroke();
  for (let i = 0; i < 11; i++) { const a = i * 0.57 + 0.2; elips(g, Math.cos(a) * 3, Math.sin(a) * 2.6, 0.32, 0.16, a + 1.57); g.fillStyle = '#fff2c8'; g.fill(); }
  g.restore();
  // göz (sarı halka, keskin bakış)
  goz(g, 31, 10.8, 1.2, '#e8c040', 0.6);
  daire(g, 31, 10.8, 1.3); g.strokeStyle = '#e84a3a'; g.lineWidth = 0.3; g.stroke();
  g.beginPath(); g.moveTo(29.2, 9.2); g.lineTo(32.4, 9.5); g.strokeStyle = 'rgba(30,19,11,0.6)'; g.lineWidth = 0.45; g.stroke();
  // deniz köpüğü
  su(g, 20, 44, 13);
  for (const [x, y] of [[36, 30], [38.6, 26], [4, 16]]) { daire(g, x, y, 0.6); g.fillStyle = 'rgba(170,215,245,0.85)'; g.fill(); }
}

/* Flamingo — 42×45, sağa bakar: tek ayak üstünde pembe kuş, S boyun, aşağı kıvrık uçu kara gaga, kara uçuş tüyleri, tuz gölü yansıması */
export function flamingo(g) {
  const PE = '#f4a0b0', PK = '#e0708a', PA = '#ffd0d8', KA = '#1e1e24';
  // tuz gölü: açık pembe ışıltılı su, yansıma
  elips(g, 21, 43, 14, 2); g.fillStyle = dog(g, 7, 0, 35, 0, ['rgba(255,220,230,0)', 'rgba(255,210,225,0.55)', 'rgba(255,220,230,0)']); g.fill();
  su(g, 21, 43.6, 12);
  // taşıyan bacak + havadaki bacak (4 şeklinde)
  g.beginPath(); g.moveTo(21, 28); g.lineTo(21.4, 35.4); g.lineTo(21, 42.6); g.strokeStyle = OL; g.lineWidth = 1.6; g.stroke(); g.strokeStyle = PK; g.lineWidth = 0.95; g.stroke();
  daire(g, 21.4, 35.4, 0.8); boya(g, ton(PK, -0.1), OL, 0.35);
  g.beginPath(); g.moveTo(18.6, 28.4); g.lineTo(17.6, 33.6); g.lineTo(22, 32.4); g.strokeStyle = OL; g.lineWidth = 1.6; g.stroke(); g.strokeStyle = PK; g.lineWidth = 0.95; g.stroke();
  daire(g, 17.6, 33.6, 0.8); boya(g, ton(PK, -0.1), OL, 0.35);
  for (const a of [-1, 0, 1]) cizgi(g, 21, 42.6, 21 + a * 2 + 0.8, 43.2, OL, 0.8);
  // gövde
  cokgen(g, [8, 21.4, 1.6, 24.6, 4, 26.4, 10, 25]); boya(g, dog(g, 0, 21, 0, 27, [KA, ton(KA, 0.2)]), OL, 0.45);
  const gv = [5, 22.4, 11, 16.6, 21, 15.6, 29, 18.6, 30, 23.4, 25, 28.4, 15, 29, 8, 26.4];
  egri(g, gv); boya(g, dai(g, 20, 19, 1, 14, [PA, PE, PK]), OL, 0.6);
  g.save(); egri(g, gv); g.clip();
  // kara uçuş tüyleri ve kanat örtüsü
  g.beginPath(); g.moveTo(4, 23); g.quadraticCurveTo(10, 22, 14, 26); g.quadraticCurveTo(9, 30, 3, 29); g.closePath(); g.fillStyle = KA; g.fill();
  for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(8 + i * 3, 18.4); g.quadraticCurveTo(10 + i * 3, 22, 7 + i * 3, 25.6); g.strokeStyle = 'rgba(200,60,90,0.45)'; g.lineWidth = 0.4; g.stroke(); }
  elips(g, 20, 17.6, 6.6, 1.6, -0.08); g.fillStyle = 'rgba(255,240,245,0.6)'; g.fill();
  g.restore();
  // S boyun ve baş
  g.beginPath(); g.moveTo(24.6, 18); g.bezierCurveTo(31, 15, 25, 10, 26, 6); g.quadraticCurveTo(27, 2.6, 30.6, 2.4); g.lineTo(31.6, 5.4); g.quadraticCurveTo(29.4, 6, 29.4, 8.4); g.bezierCurveTo(29.6, 12, 35, 16.6, 28.6, 20.6); g.closePath();
  boya(g, dog(g, 24, 0, 32, 0, [PA, PE, PK]), OL, 0.55);
  elips(g, 31.4, 3.8, 3.2, 2.6); boya(g, dai(g, 30.6, 2.8, 0.3, 3.6, [PA, PE, PK]), OL, 0.55);
  // aşağı kıvrık gaga: dip açık, uç kara
  g.beginPath(); g.moveTo(33.6, 2.6); g.quadraticCurveTo(38.6, 2.4, 39.4, 6.4); g.quadraticCurveTo(39.4, 8.6, 38, 9.4); g.quadraticCurveTo(37.4, 6.6, 33.8, 5.8); g.closePath();
  boya(g, dog(g, 33, 0, 40, 0, ['#fff0e8', '#f6d8d0', KA, KA]), OL, 0.45);
  goz(g, 32, 3.4, 0.95, '#f6d040', 0.6);
  // pembe ışık zerreleri (tuz kristali)
  for (const [x, y, r] of [[36, 16, 0.5], [6, 12, 0.45], [34, 34, 0.5], [9, 36, 0.4]]) kivilcim(g, x, y, r, '#ffc0d0');
}

/* Kelaynak — 42×45, sağa bakar: parlak kara tüy (yeşil-mor yanardöner), kel kızıl yüz, aşağı kıvrık uzun kızıl gaga, ensede dağınık tepelik */
export function kelaynak(g) {
  const KA = '#2b2b33', KK = '#15151b', KI = '#c94a35', KZ = '#a8322a';
  yerGolgesi(g, 21, 43.4, 10, 1.4, 0.3);
  for (const [x, d] of [[18.6, 0], [23.4, 0.6]]) {
    g.beginPath(); g.moveTo(x, 29); g.lineTo(x + 0.4 + d, 35.6); g.lineTo(x + d, 42.4); g.strokeStyle = OL; g.lineWidth = 1.6; g.stroke(); g.strokeStyle = KZ; g.lineWidth = 0.95; g.stroke();
    for (const a of [-1, 0, 1]) cizgi(g, x + d, 42.4, x + d + a * 2 + 0.6, 43.2, OL, 0.8);
  }
  // kuyruk
  cokgen(g, [8, 23, 1, 27, 3, 29, 10, 26.6]); boya(g, dog(g, 0, 23, 0, 29, [KA, KK]), OL, 0.45);
  const gv = [5, 24, 10, 18.4, 19, 17, 27.6, 19.6, 29.6, 24.6, 25, 29.6, 15, 30, 8.4, 28];
  egri(g, gv); boya(g, dai(g, 18, 20, 1, 14, [ton(KA, 0.2), KA, KK]), OL, 0.6);
  // yanardöner parıltı (yeşil-mor)
  g.save(); egri(g, gv); g.clip();
  elips(g, 16, 21, 9, 3.4, -0.15); g.fillStyle = dog(g, 7, 0, 25, 0, ['rgba(80,200,140,0)', 'rgba(80,200,140,0.45)', 'rgba(170,90,220,0.45)', 'rgba(170,90,220,0)']); g.fill();
  for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(8 + i * 3, 21); g.quadraticCurveTo(10 + i * 3, 24.6, 7 + i * 3, 28.6); g.strokeStyle = 'rgba(150,230,190,0.35)'; g.lineWidth = 0.35; g.stroke(); }
  g.restore();
  tuySirasi(g, 9, 28.4, 22, 28.8, 6, 2.6, '#33333d');
  // kızıl omuz lekesi (yetişkinlerdeki bakır ışıltı)
  elips(g, 24, 21, 3, 1.6, -0.4); g.fillStyle = 'rgba(200,110,70,0.45)'; g.fill();
  // boyun
  g.beginPath(); g.moveTo(24, 19.4); g.quadraticCurveTo(28, 15, 27, 10.4); g.lineTo(31.6, 9.6); g.quadraticCurveTo(32, 15, 28.6, 21); g.closePath(); boya(g, dog(g, 24, 0, 32, 0, [ton(KA, 0.2), KA, KK]), OL, 0.5);
  // ensede dağınık tepelik
  for (const [x, y, l, a] of [[26.6, 11, 5, 2.6], [27, 9, 5.6, 2.8], [27.6, 7.4, 5, 3.0], [28.4, 6, 4.4, 3.2]]) {
    g.beginPath(); g.moveTo(x + 1, y); g.quadraticCurveTo(x - l * 0.5, y + 0.4, x - l * Math.cos(a - 2.6) * 0.9, y + l * 0.45); g.quadraticCurveTo(x - l * 0.3, y + 1.4, x + 1.2, y + 1.6); g.closePath();
    boya(g, dog(g, x - l, 0, x + 1, 0, [KK, KA]), OL, 0.35);
  }
  // kel kızıl baş
  elips(g, 31.4, 7, 3.6, 3.2); boya(g, dai(g, 30.4, 5.8, 0.3, 4, ['#f08a6a', KI, KZ]), OL, 0.55);
  for (const [x, y] of [[30, 8.6], [32.4, 9], [29.4, 6.6]]) { daire(g, x, y, 0.35); g.fillStyle = 'rgba(120,30,20,0.45)'; g.fill(); } // kırışık doku
  elips(g, 30.4, 5.2, 1.6, 0.8, -0.3); g.fillStyle = 'rgba(255,220,200,0.5)'; g.fill();
  // uzun aşağı kıvrık gaga
  g.beginPath(); g.moveTo(34, 6.6); g.bezierCurveTo(38, 6.8, 41, 9.6, 41.4, 14.4); g.lineTo(40.6, 14.6); g.bezierCurveTo(39.6, 10.8, 37, 8.8, 33.8, 9); g.closePath();
  boya(g, dog(g, 34, 6, 41, 15, ['#e86a50', KI, KZ]), OL, 0.45);
  goz(g, 32.2, 6.4, 1.1, '#e8a020', 0.6);
  // göç yolunu gösteren altın yıldız zerreleri (inanış)
  for (const [x, y, r] of [[38, 22, 0.5], [6, 13, 0.55], [36, 34, 0.45], [14, 6, 0.4]]) kivilcim(g, x, y, r, '#f6d37a');
}

/* İpek Kelebeği — 42×30, önden: krem ipek kanatlar (ince kahve damarlar, hilal lekesi), kabarık tüylü gövde, tüy gibi antenler, ipek iplikleri ve ışık */
export function ipekkelebegi(g) {
  const cx = 21, K = '#f6eedc', KD = '#d8c8a6', KH = '#a88a62', T = '#efe4cc';
  hale(g, cx, 15, 18, '#fff2c0', 0.35);
  // ipek iplikleri (kanat arkasından süzülen)
  for (const [x0, y0, x1, y1, x2, y2] of [[4, 27, 10, 22, 16, 25], [38, 27, 32, 23, 26, 26], [2, 6, 7, 10, 3, 14]]) {
    g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(x1, y1, x2, y2); g.strokeStyle = 'rgba(255,248,225,0.9)'; g.lineWidth = 0.35; g.stroke();
  }
  // kanatlar: üst (büyük, uçları hafif kanca), alt (yuvarlak)
  for (const s of [-1, 1]) {
    g.save(); g.translate(cx, 0); g.scale(s, 1);
    const ust = [1.4, 12, 6, 4, 13, 1, 19.4, 2.2, 18.4, 5, 19.6, 8, 16, 13.6, 7, 15.4];
    egri(g, ust); boya(g, dai(g, 8, 8, 1, 16, ['#fffaf0', K, KD]), OL, 0.55);
    g.save(); egri(g, ust); g.clip();
    for (const [a, b, c, d] of [[2, 11, 12, 4], [2, 12, 15, 8], [2, 13, 15, 12], [4, 14, 9, 14.8]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + c) / 2, (b + d) / 2 - 1, c, d); g.strokeStyle = 'rgba(140,110,70,0.45)'; g.lineWidth = 0.35; g.stroke(); }
    // iki ince kuşak çizgisi ve hilal leke
    g.beginPath(); g.moveTo(5, 5); g.quadraticCurveTo(10, 9, 9, 15); g.strokeStyle = 'rgba(150,115,75,0.55)'; g.lineWidth = 0.5; g.stroke();
    g.beginPath(); g.moveTo(10, 2); g.quadraticCurveTo(15, 7, 17, 12); g.strokeStyle = 'rgba(150,115,75,0.4)'; g.lineWidth = 0.45; g.stroke();
    g.beginPath(); g.arc(12, 8.4, 1.4, 0.4, Math.PI + 0.4); g.strokeStyle = KH; g.lineWidth = 0.6; g.stroke();
    elips(g, 8, 5, 3.4, 1.4, -0.5); g.fillStyle = 'rgba(255,255,255,0.55)'; g.fill();
    g.restore();
    // kanca uç
    g.beginPath(); g.moveTo(18.4, 2.4); g.quadraticCurveTo(20.6, 2.6, 19.8, 4.4); g.strokeStyle = KH; g.lineWidth = 0.6; g.stroke();
    const alt = [1.4, 14.4, 7, 14.6, 14.6, 16.4, 16.6, 21, 13, 26.6, 6, 27.4, 2, 23];
    egri(g, alt); boya(g, dai(g, 6, 18, 1, 13, ['#fffaf0', T, KD]), OL, 0.55);
    g.save(); egri(g, alt); g.clip();
    for (const [a, b, c, d] of [[2, 16, 13, 19], [2, 17, 12, 24], [2, 18, 7, 27]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + c) / 2 + 1, (b + d) / 2, c, d); g.strokeStyle = 'rgba(140,110,70,0.4)'; g.lineWidth = 0.35; g.stroke(); }
    g.beginPath(); g.moveTo(4, 25.4); g.quadraticCurveTo(10, 24.6, 14.4, 21); g.strokeStyle = 'rgba(160,120,80,0.5)'; g.lineWidth = 0.5; g.stroke();
    g.restore();
    g.restore();
    // tüy gibi anten
    g.save(); g.translate(cx, 0); g.scale(s, 1);
    g.beginPath(); g.moveTo(0.8, 6.4); g.quadraticCurveTo(3, 2, 6, 0.6); g.strokeStyle = OL; g.lineWidth = 0.7; g.stroke();
    for (let i = 1; i < 8; i++) { const t = i / 8, x = 0.8 + t * 5.2, y = 6.4 - t * 5.4 - Math.sin(t * Math.PI) * 0.6; cizgi(g, x, y, x + 0.9, y + 1.1, '#8a6a42', 0.35); cizgi(g, x, y, x - 0.7, y - 0.9, '#8a6a42', 0.35); }
    g.restore();
  }
  // kabarık gövde (göğüs + karın halkaları)
  elips(g, cx, 9.6, 2.6, 3); boya(g, dai(g, cx - 0.8, 8.6, 0.3, 3.4, ['#ffffff', T, KD]), OL, 0.5);
  g.save(); elips(g, cx, 9.6, 2.6, 3); g.clip(); kurkCiz(g, cx - 3, 6.6, cx + 3, 12.6, 'rgba(160,130,90,0.4)', 1.1, 0.8, 0.3, 4); g.restore();
  kapsul(g, cx, 12.6, cx, 19.6, 2); boya(g, dog(g, cx - 2, 0, cx + 2, 0, [KD, T, KD]), OL, 0.5);
  for (const y of [14.4, 16.2, 18]) { g.beginPath(); g.moveTo(cx - 1.8, y); g.quadraticCurveTo(cx, y + 0.6, cx + 1.8, y); g.strokeStyle = 'rgba(120,95,60,0.5)'; g.lineWidth = 0.35; g.stroke(); }
  // baş ve kara iri gözler
  daire(g, cx, 6.2, 2); boya(g, dai(g, cx - 0.6, 5.6, 0.2, 2.2, ['#ffffff', T]), OL, 0.45);
  for (const s of [-1, 1]) { daire(g, cx + s * 1.3, 6.4, 0.95); g.fillStyle = dai(g, cx + s * 1.3, 6.2, 0, 1, ['#4a3a2a', '#0e0a06']); g.fill(); daire(g, cx + s * 1.1, 6, 0.3); g.fillStyle = '#fff'; g.fill(); }
  // ışık zerreleri
  for (const [x, y, r] of [[3, 3, 0.45], [39, 4, 0.5], [40, 18, 0.4], [1.6, 20, 0.4], [30, 28.4, 0.4]]) kivilcim(g, x, y, r, '#fff0c0');
}

/* Ankara Kedisi — 42×33, önden oturur: kar beyazı ipek post, bir göz gök mavisi bir göz kehribar, boyunda kabarık yaka, bayrak gibi dik tüylü kuyruk */
export function ankarakedisi(g) {
  const cx = 16.5, AK = '#fbfaf6', GO = '#dcd6cc', PE = '#f2b4b8';
  yerGolgesi(g, 19, 31.8, 14, 1.4, 0.28);
  // dik tüylü kuyruk (sağda, yukarı kıvrık, ucu kıvrık)
  const ky = [23.4, 29, 29, 27.6, 32.6, 22, 32.4, 13, 35.4, 4, 41.8, 5.4, 41.6, 14, 39.8, 23, 34, 30.4, 26, 31.4];
  egri(g, ky); boya(g, dog(g, 30, 0, 42, 0, ['#ffffff', AK, GO]), OL, 0.5);
  g.save(); egri(g, ky); g.clip(); kurkCiz(g, 24, 5, 42, 31, 'rgba(170,160,145,0.45)', 1.6, 1.6, 0.7, 9); g.restore();
  // gövde
  const gv = [8, 31, 7, 22.4, 10, 16, 16.5, 14.6, 23, 16, 26, 22.4, 25, 31, 16.5, 32];
  egri(g, gv); boya(g, dai(g, 13, 19, 1, 14, ['#ffffff', AK, GO]), OL, 0.55);
  g.save(); egri(g, gv); g.clip(); kurkCiz(g, 7, 15, 26, 32, 'rgba(170,160,145,0.4)', 1.8, 1.5, 0.2, 21); g.restore();
  // kabarık yaka (tüy tutamları)
  for (let i = 0; i < 9; i++) { const a = Math.PI * (0.1 + i * 0.1), x = cx + Math.cos(a) * 7.4, y = 15.6 + Math.sin(a) * 2.6; g.beginPath(); g.moveTo(x - 1.6, y - 0.6); g.quadraticCurveTo(x, y + 3.4, x + 1.6, y - 0.6); g.closePath(); boya(g, dog(g, 0, y - 1, 0, y + 3, ['#ffffff', AK]), null); g.beginPath(); g.moveTo(x - 0.6, y); g.quadraticCurveTo(x, y + 2, x + 0.4, y + 2.6); g.strokeStyle = 'rgba(170,160,145,0.55)'; g.lineWidth = 0.3; g.stroke(); }
  // ön patiler
  for (const x of [12.6, 20.4]) { elips(g, x, 30, 2.9, 1.8); boya(g, dai(g, x - 0.6, 29.4, 0.3, 3, ['#ffffff', AK, GO]), OL, 0.45); for (const d of [-1, 0, 1]) cizgi(g, x + d, 29.6, x + d, 31.2, 'rgba(150,140,130,0.6)', 0.3); }
  // kulaklar (içi pembe, tüylü uç)
  for (const s of [-1, 1]) {
    g.beginPath(); g.moveTo(cx + s * 2.4, 4.6); g.lineTo(cx + s * 7.4, 0.2); g.lineTo(cx + s * 8, 7.6); g.closePath(); boya(g, dog(g, cx, 0, cx + s * 8, 0, [AK, GO]), OL, 0.5);
    cokgen(g, [cx + s * 3.8, 4.8, cx + s * 6.8, 2, cx + s * 7, 6.4]); g.fillStyle = dog(g, 0, 2, 0, 6.4, [PE, ton(PE, 0.3)]); g.fill();
    for (const d of [0, 0.8]) cizgi(g, cx + s * (6.4 - d), 5.6, cx + s * (5.4 - d), 3.6, 'rgba(255,255,255,0.9)', 0.3);
    cizgi(g, cx + s * 7.4, 0.2, cx + s * 7.8, -1, 'rgba(240,236,228,0.95)', 0.45); // uç tüyü
  }
  // baş
  const bs = [cx - 8.4, 10.4, cx - 6.8, 3.8, cx, 3, cx + 6.8, 3.8, cx + 8.4, 10.4, cx + 6.4, 15, cx, 16.6, cx - 6.4, 15];
  egri(g, bs); boya(g, dai(g, cx - 2, 6.4, 0.5, 10, ['#ffffff', AK, GO]), OL, 0.55);
  g.save(); egri(g, bs); g.clip(); kurkCiz(g, cx - 9, 10, cx + 9, 17, 'rgba(170,160,145,0.35)', 1.6, 1.2, 0, 4); g.restore();
  // gözler: sol gök mavisi, sağ kehribar (Ankara kedisinin tek gözü mavi tek gözü sarı)
  for (const [s, ic, dis] of [[-1, '#bfe8ff', '#3a8ad8'], [1, '#ffe8a0', '#d8a020']]) {
    elips(g, cx + s * 3.2, 9.2, 1.7, 1.6); boya(g, dai(g, cx + s * 3.2, 8.8, 0, 1.7, [ic, dis]), OL, 0.4);
    elips(g, cx + s * 3.2, 9.3, 0.42, 1.25); g.fillStyle = '#0e0a08'; g.fill();
    daire(g, cx + s * 3.2 - 0.5, 8.6, 0.38); g.fillStyle = '#fff'; g.fill();
    hale(g, cx + s * 3.2, 9.2, 3, dis, 0.18);
  }
  cokgen(g, [cx - 0.9, 11.8, cx + 0.9, 11.8, cx, 12.8]); g.fillStyle = '#e8909a'; g.fill();
  g.beginPath(); g.moveTo(cx, 12.8); g.lineTo(cx, 13.6); g.quadraticCurveTo(cx - 1, 14.4, cx - 1.6, 13.8); g.moveTo(cx, 13.6); g.quadraticCurveTo(cx + 1, 14.4, cx + 1.6, 13.8); g.strokeStyle = '#9a6a6a'; g.lineWidth = 0.4; g.stroke();
  for (const s of [-1, 1]) { elips(g, cx + s * 5, 12.6, 1.2, 0.6); g.fillStyle = 'rgba(255,160,170,0.35)'; g.fill(); }
  for (const s of [-1, 1]) for (const d of [-0.6, 0.6]) cizgi(g, cx + s * 3, 13.2 + d, cx + s * 8, 12.6 + d * 2.2, 'rgba(200,190,180,0.9)', 0.3);
  // ipek parıltısı
  for (const [x, y, r] of [[4, 6, 0.45], [28, 3, 0.4], [3, 24, 0.4]]) kivilcim(g, x, y, r, '#ffffff');
}

/* Kunduz — 45×33, sola bakar: ıslak parlak kahve post, turuncu ön dişler, pullu yassı kürek kuyruk, patilerinde bent dalı */
export function kunduz(g) {
  const H = '#5a3a20', HA = '#7a5230', HK = '#3a2412', KU = '#4a3a34';
  yerGolgesi(g, 22, 31.6, 18, 1.5, 0.3);
  // yassı kürek kuyruk (sağda, pullu)
  g.save(); g.translate(36.4, 25.4); g.rotate(0.12);
  egri(g, [-4, -2.6, 2, -3.4, 7.6, -2.4, 8.4, 0.4, 7.6, 3, 2, 3.4, -4, 2.4]); boya(g, dog(g, 0, -3.4, 0, 3.4, [ton(KU, 0.25), KU, ton(KU, -0.3)]), OL, 0.55);
  g.save(); egri(g, [-4, -2.6, 2, -3.4, 7.6, -2.4, 8.4, 0.4, 7.6, 3, 2, 3.4, -4, 2.4]); g.clip();
  for (let x = -3; x < 9; x += 1.4) for (let y = -3; y < 4; y += 1.4) { g.beginPath(); g.arc(x + (Math.round(y * 10) % 2) * 0.7, y, 0.7, 0, Math.PI); g.strokeStyle = 'rgba(20,14,12,0.45)'; g.lineWidth = 0.25; g.stroke(); }
  elips(g, 2, -1.8, 4, 0.8); g.fillStyle = 'rgba(255,255,255,0.22)'; g.fill();
  g.restore(); g.restore();
  // arka ayak (perdeli)
  elips(g, 30, 29.4, 3.6, 1.6); boya(g, dog(g, 0, 28, 0, 31, [HA, HK]), OL, 0.45);
  // gövde (tombul, sırtı kamburca)
  const gv = [6, 20, 9, 11, 18, 7.4, 28, 9, 34.6, 16, 34, 25, 27, 30, 15, 30.4, 8, 27];
  egri(g, gv); boya(g, dai(g, 18, 12, 1, 20, [ton(HA, 0.2), HA, H, HK]), OL, 0.6);
  g.save(); egri(g, gv); g.clip();
  kurkCiz(g, 6, 8, 35, 31, 'rgba(40,24,10,0.45)', 2, 1.6, 0.5, 17);
  // ıslak parıltı
  g.beginPath(); g.moveTo(12, 10.4); g.quadraticCurveTo(21, 6.6, 30, 10.6); g.strokeStyle = 'rgba(200,230,255,0.45)'; g.lineWidth = 1; g.stroke();
  elips(g, 20, 9.6, 6, 1.2, 0.05); g.fillStyle = 'rgba(255,255,255,0.18)'; g.fill();
  g.restore();
  // baş (sola)
  const bs = [1.2, 15.6, 2.6, 10, 7.6, 7.6, 13, 8.6, 15, 13.6, 12.6, 19, 6, 20.4, 1.6, 19];
  egri(g, bs); boya(g, dai(g, 6, 11, 0.5, 10, [ton(HA, 0.25), HA, H]), OL, 0.55);
  g.save(); egri(g, bs); g.clip(); kurkCiz(g, 1, 8, 15, 21, 'rgba(40,24,10,0.35)', 1.6, 1.1, -0.4, 2); g.restore();
  // kulak
  daire(g, 11.4, 8.4, 1.6); boya(g, dai(g, 11, 8, 0.2, 1.8, [HA, HK]), OL, 0.45);
  // namlu, burun, bıyık
  elips(g, 3, 15.4, 3, 2.4); boya(g, dai(g, 2.6, 14.6, 0.2, 3, [ton(HA, 0.3), HA]), null);
  elips(g, 1.4, 13.8, 1.2, 0.9); boya(g, dai(g, 1.1, 13.5, 0, 1.2, ['#6a5a50', '#120c08']), null);
  for (const d of [-0.7, 0.4, 1.4]) cizgi(g, 3.6, 15.6 + d * 0.6, 7.4, 15 + d * 1.4, 'rgba(240,225,200,0.75)', 0.25);
  // turuncu ön dişler
  kutu(g, 2.2, 17.4, 2.4, 2.8, 0.4); boya(g, dog(g, 0, 17.4, 0, 20.2, ['#ffb84a', '#e07a1a']), OL, 0.4); cizgi(g, 3.4, 17.6, 3.4, 20, 'rgba(90,40,0,0.6)', 0.25);
  goz(g, 7.4, 11.6, 1.2, '#1a0e06', -0.7);
  // ön patiler bir dal tutar (bent dalı, yapraklı)
  g.save(); g.translate(8, 23.6); g.rotate(-0.25);
  kutu(g, -7, -0.9, 18, 1.8, 0.9); boya(g, dog(g, 0, -0.9, 0, 0.9, ['#c8a070', '#8a6a3e', '#5a3e20']), OL, 0.45);
  for (const x of [-4, 2, 7]) { cizgi(g, x, -0.3, x + 0.6, 0.4, 'rgba(60,40,20,0.6)', 0.3); }
  daire(g, -7, 0, 0.9); g.fillStyle = '#e8d0a0'; g.fill(); g.beginPath(); g.arc(-7, 0, 0.5, 0, 6.28); g.strokeStyle = '#a0784a'; g.lineWidth = 0.2; g.stroke(); // kesik uç halkası
  for (const [x, a] of [[4, -0.8], [9, -1.2]]) { g.save(); g.translate(x, -0.8); g.rotate(a); elips(g, 1.6, 0, 1.8, 0.8); boya(g, dog(g, 0, -0.8, 0, 0.8, ['#9ac860', '#5a8a2a']), OL, 0.3); cizgi(g, 0, 0, 3.2, 0, 'rgba(40,70,20,0.6)', 0.2); g.restore(); }
  g.restore();
  for (const x of [8.6, 13.4]) { elips(g, x, 24.4, 2, 1.6); boya(g, dai(g, x - 0.4, 24, 0.2, 2, [HA, H]), OL, 0.45); }
  // damlalar
  for (const [x, y] of [[20, 4.6], [33, 8], [40, 20]]) { g.beginPath(); g.moveTo(x, y - 1.1); g.quadraticCurveTo(x + 0.8, y + 0.2, x, y + 0.7); g.quadraticCurveTo(x - 0.8, y + 0.2, x, y - 1.1); g.fillStyle = 'rgba(150,200,240,0.85)'; g.fill(); }
  su(g, 22, 32.4, 16);
}

const BOLUM3 = {
  kazcik: (g) => kazcik(g), karskazi, turnacik, marti, flamingo, kelaynak, ipekkelebegi, ankarakedisi, kunduz,
};
const ucte = (ciz) => (g) => { g.scale(1 / 3, 1 / 3); ciz(g); };
for (const [id, f] of Object.entries(BOLUM3)) hdKaydet('y_' + id, ucte(f));
