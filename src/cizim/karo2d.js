// Tamga Yolu 2D — 1. bölüm karoları HD (Çizim planı B0a). Her karo 16×16 mantıksal pikselde, eski renk paleti korunarak.
// Anahtar: 'karo:<harf>' (grafik.js karolariUret). Karo yan yana dizildiği için kenarı kesen süs yok; zemin dokusu
// karonun içinde kalır, ağaç/kaya/çit gibi nesneler kendi zeminiyle birlikte çizilir (eski karolar da böyleydi).
import { OL, ton, daire, elips, kutu, kapsul, cokgen, egri, boya, dog, dai, cizgi, tohum } from './kalem.js';
import { hdKaydet } from '../netlik.js';

const R = {
  cim: '#88c070', cimK: '#6aa850', cimA: '#a8d888', ot: '#4e9a3a', otK: '#2f6b24', otA: '#7cc05a',
  yol: '#e0c890', yolK: '#c8a870', su: '#4a90d0', suA: '#90c8f0', suK: '#3070b0',
  agac: '#2f7a3a', agacA: '#4fa050', agacK: '#1d4f26', govde: '#6b4423', cit: '#a0703a', citK: '#6b4423',
  kaya: '#8a8a80', ucurum: '#b07848', zemin: '#c8a070', duvar: '#e8d8b0', kilim: '#a8322a', kilimA: '#e0a83a',
};
const OLK = 0.4;   // karolarda kontur ince (16 px karoya göre)

// ---- zemin dokuları ----
function cim(g, s = 7) {
  g.fillStyle = R.cim; g.fillRect(0, 0, 16, 16);   // düz zemin: karo sınırında bant/dikiş olmasın
  const r = tohum(s);
  for (let i = 0; i < 7; i++) {   // ot öbekleri (kenardan uzak)
    const x = 2 + r() * 12, y = 3 + r() * 11;
    g.strokeStyle = ton(R.cimK, -0.08); g.lineWidth = 0.42; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x - 0.9, y); g.quadraticCurveTo(x - 1, y - 1, x - 1.5, y - 1.7); g.moveTo(x, y); g.lineTo(x + 0.1, y - 2); g.moveTo(x + 0.9, y); g.quadraticCurveTo(x + 1, y - 1, x + 1.5, y - 1.5); g.stroke();
    cizgi(g, x + 0.1, y - 0.4, x + 0.15, y - 1.7, ton(R.cimA, 0.1), 0.25);
  }
  for (let i = 0; i < 5; i++) { daire(g, 1.5 + r() * 13, 1.5 + r() * 13, 0.35); g.fillStyle = 'rgba(255,255,220,0.35)'; g.fill(); }
}
function cicek(g, x, y, renk, r = 1) {
  for (let i = 0; i < 5; i++) { const a = i * 1.2566 - 1.57; elips(g, x + Math.cos(a) * 0.9 * r, y + Math.sin(a) * 0.9 * r, 0.75 * r, 0.55 * r, a); boya(g, renk, ton(renk, -0.4), 0.18); }
  daire(g, x, y, 0.5 * r); boya(g, dai(g, x - 0.2, y - 0.2, 0, 0.6, ['#fff3a0', '#e0a83a']), null);
}
function yol(g) {
  g.fillStyle = R.yol; g.fillRect(0, 0, 16, 16);
  const r = tohum(19);
  for (let i = 0; i < 6; i++) { const x = 2 + r() * 12, y = 2 + r() * 12; elips(g, x, y, 0.8 + r() * 0.5, 0.5 + r() * 0.3); boya(g, ton(R.yolK, r() * 0.2 - 0.1), ton(R.yolK, -0.3), 0.2); elips(g, x - 0.2, y - 0.2, 0.35, 0.2); g.fillStyle = 'rgba(255,250,230,0.55)'; g.fill(); }
  for (let i = 0; i < 10; i++) { daire(g, 1 + r() * 14, 1 + r() * 14, 0.22); g.fillStyle = ton(R.yolK, -0.15); g.fill(); }
}

// ---- karolar ----
const K = {};
K['.'] = (g) => cim(g);
K[','] = (g) => { cim(g, 11); cicek(g, 4, 4, '#f6f2ea'); cicek(g, 11.5, 5, '#e04a3a'); cicek(g, 6.5, 11.5, '#f6d37a'); cicek(g, 12.5, 12, '#f6f2ea', 0.85); };
for (const f of [0, 1]) K['"' + f] = (g) => {
  g.fillStyle = ton(R.ot, -0.06); g.fillRect(0, 0, 16, 16);
  // iki sıra uzun ot: arkadaki koyu, öndeki açık; uçlar rüzgârda iki kare arasında sallanır
  for (const [y0, koyu] of [[8.4, true], [16.2, false], [8.4, false]]) {
    if (koyu && y0 !== 8.4) continue;
    for (let i = 0; i < 6; i++) {
      const x = 1.4 + i * 2.65 + (koyu ? 1.3 : 0), h = 6.2 + ((i * 7) % 3) * 0.7, sw = (f ? 0.7 : -0.5) * (i % 2 ? 1 : 0.6);
      g.beginPath(); g.moveTo(x - 1.1, y0); g.quadraticCurveTo(x - 0.6, y0 - h * 0.6, x + sw, y0 - h); g.quadraticCurveTo(x + 0.4, y0 - h * 0.5, x + 1.1, y0); g.closePath();
      const c = koyu ? R.otK : (i % 2 ? R.ot : ton(R.ot, 0.08));
      boya(g, dog(g, 0, y0 - h, 0, y0, [koyu ? ton(c, 0.15) : R.otA, c, ton(c, -0.25)]), koyu ? null : ton(R.otK, -0.3), 0.25);
    }
  }
};
K[':'] = (g) => yol(g);
K['#'] = (g) => {
  cim(g, 23);
  elips(g, 8.4, 14.6, 6, 1.4); g.fillStyle = 'rgba(20,40,10,0.35)'; g.fill();
  g.beginPath(); g.moveTo(6.4, 15.4); g.quadraticCurveTo(7.2, 12, 6.9, 9); g.lineTo(9.3, 9); g.quadraticCurveTo(8.9, 12, 9.8, 15.4); g.closePath();
  boya(g, dog(g, 6, 0, 10, 0, ['#8a5a30', R.govde, '#4a2e18']), OL, OLK);
  // taç: üç katmanlı yaprak kümesi
  const kume = (x, y, r, c) => { daire(g, x, y, r); boya(g, dai(g, x - r * 0.35, y - r * 0.4, r * 0.1, r * 1.1, [ton(c, 0.25), c, ton(c, -0.25)]), OL, OLK); };
  kume(4.4, 7.6, 3.6, R.agacK); kume(11.6, 7.6, 3.6, R.agacK); kume(8, 9.2, 4, R.agac);
  kume(5.4, 5.2, 3.4, R.agac); kume(10.6, 5, 3.4, R.agac); kume(8, 3.6, 3.2, R.agacA);
  for (const [x, y] of [[6.6, 2.8], [9.6, 3], [4.6, 4.6], [11.6, 4.4]]) { elips(g, x, y, 0.9, 0.5, -0.4); g.fillStyle = 'rgba(220,255,190,0.45)'; g.fill(); }
};
for (const f of [0, 1]) K['~' + f] = (g) => {
  g.fillStyle = R.su; g.fillRect(0, 0, 16, 16);
  g.lineCap = 'round';
  for (const [x, y, w] of [[2, 3.5, 5], [9, 7.5, 5.4], [3.5, 12, 5], [10.5, 13.5, 3.6]]) {
    const xx = x + (f ? 1.2 : 0);
    g.beginPath(); g.moveTo(xx, y); g.quadraticCurveTo(xx + w / 2, y - 1.1, xx + w, y); g.strokeStyle = R.suA; g.lineWidth = 0.7; g.stroke();
    g.beginPath(); g.moveTo(xx + 0.6, y + 0.9); g.quadraticCurveTo(xx + w / 2, y + 0.1, xx + w - 0.4, y + 0.9); g.strokeStyle = 'rgba(48,112,176,0.7)'; g.lineWidth = 0.45; g.stroke();
  }
  daire(g, f ? 12 : 5, f ? 3 : 9.6, 0.45); g.fillStyle = 'rgba(255,255,255,0.85)'; g.fill();
};
K['='] = (g) => {
  cim(g, 31);
  for (const y of [4.6, 9.6]) { kutu(g, 0, y, 16, 1.8, 0.5); boya(g, dog(g, 0, y, 0, y + 1.8, ['#c89050', R.cit, R.citK]), null); cizgi(g, 0, y + 1.8, 16, y + 1.8, ton(R.citK, -0.3), 0.3); cizgi(g, 0, y, 16, y, ton(R.citK, -0.3), 0.3); }
  for (const x of [3, 11]) {
    elips(g, x + 0.3, 14.2, 2.2, 0.6); g.fillStyle = 'rgba(20,40,10,0.3)'; g.fill();
    g.beginPath(); g.moveTo(x - 1.4, 14); g.lineTo(x - 1.4, 2.6); g.lineTo(x, 1.4); g.lineTo(x + 1.4, 2.6); g.lineTo(x + 1.4, 14); g.closePath();
    boya(g, dog(g, x - 1.4, 0, x + 1.4, 0, ['#c89050', R.cit, R.citK]), OL, OLK);
    cizgi(g, x - 0.3, 3, x - 0.4, 13, 'rgba(70,40,20,0.45)', 0.25);
  }
};
K['T'] = (g) => {
  cim(g, 37);
  elips(g, 8, 14.6, 4, 0.8); g.fillStyle = 'rgba(20,40,10,0.32)'; g.fill();
  kutu(g, 7, 8.4, 2, 6.4, 0.4); boya(g, dog(g, 7, 0, 9, 0, ['#8a5a30', R.citK]), OL, OLK);
  kutu(g, 1.4, 2.2, 13.2, 7.4, 1); boya(g, dog(g, 0, 2.2, 0, 9.6, ['#d8a060', R.cit, '#7a4e26']), OL, OLK);
  for (const y of [4.2, 6.4]) cizgi(g, 2.4, y, 13.6, y + 0.2, 'rgba(90,50,20,0.35)', 0.25);
  for (const x of [2.6, 13.4]) { daire(g, x, 3.4, 0.35); g.fillStyle = '#e0c070'; g.fill(); }
  // tamga oyması
  g.beginPath(); g.moveTo(6.2, 4); g.lineTo(8, 7.6); g.lineTo(9.8, 4); g.moveTo(8, 7.6); g.lineTo(8, 4.6); g.strokeStyle = '#3a2410'; g.lineWidth = 0.55; g.stroke();
};
K['r'] = (g) => {
  cim(g, 41);
  elips(g, 8.6, 13.6, 7, 1.6); g.fillStyle = 'rgba(20,40,10,0.35)'; g.fill();
  egri(g, [2, 12.6, 1.8, 8, 4.4, 4.6, 9, 3.6, 13, 5.4, 14.6, 9.6, 13.8, 13.2, 8, 14]);
  boya(g, dai(g, 6, 6, 0.5, 10, ['#c8c8c0', R.kaya, '#55554e']), OL, OLK);
  g.beginPath(); g.moveTo(8.6, 4); g.lineTo(7.6, 8.4); g.lineTo(10.2, 11.6); g.strokeStyle = 'rgba(40,40,36,0.45)'; g.lineWidth = 0.4; g.stroke();
  elips(g, 6, 6, 2, 0.9, -0.4); g.fillStyle = 'rgba(255,255,250,0.45)'; g.fill();
  daire(g, 11.6, 11, 0.6); g.fillStyle = '#7aa850'; g.fill();   // yosun
};
K['v'] = (g) => {   // basamak: yalnız aşağı atlanan toprak set
  cim(g, 43);
  g.fillStyle = dog(g, 0, 9, 0, 14, ['#d0a070', R.ucurum, '#7a5030']); g.fillRect(0, 9.6, 16, 4.4);
  g.beginPath(); g.moveTo(0, 9.6); for (let x = 0; x <= 16; x += 2) g.quadraticCurveTo(x + 1, 8.6, x + 2, 9.6); g.lineTo(16, 10.4); g.lineTo(0, 10.4); g.closePath(); boya(g, R.cimK, null);
  cizgi(g, 0, 10.4, 16, 10.4, '#e8c090', 0.4); cizgi(g, 0, 14, 16, 14, 'rgba(40,24,10,0.7)', 0.5);
  g.fillStyle = 'rgba(30,20,8,0.25)'; g.fillRect(0, 14, 16, 1.2);
};
K['^'] = (g) => {   // yar (kızıl kaya duvarı)
  g.fillStyle = R.ucurum; g.fillRect(0, 0, 16, 16);
  for (const [y, a] of [[3.4, 0.3], [7.8, -0.2], [12.2, 0.25]]) { g.beginPath(); g.moveTo(0, y); g.quadraticCurveTo(8, y + a * 3, 16, y); g.strokeStyle = 'rgba(90,50,24,0.5)'; g.lineWidth = 0.45; g.stroke(); g.beginPath(); g.moveTo(0, y - 0.6); g.quadraticCurveTo(8, y - 0.6 + a * 3, 16, y - 0.6); g.strokeStyle = 'rgba(240,190,140,0.4)'; g.lineWidth = 0.35; g.stroke(); }
  g.beginPath(); g.moveTo(5, 4); g.lineTo(6, 6.2); g.lineTo(5.4, 7.6); g.moveTo(11, 8.6); g.lineTo(10.2, 10.8); g.lineTo(11.2, 12); g.strokeStyle = 'rgba(60,30,14,0.55)'; g.lineWidth = 0.4; g.stroke();
  for (const [x, y] of [[2.4, 1.4], [13, 5.6], [7.6, 14.4]]) { elips(g, x, y, 1, 0.5); g.fillStyle = 'rgba(255,215,170,0.35)'; g.fill(); }
};
K['M'] = (g) => {
  K['^'](g);
  g.beginPath(); g.moveTo(1.4, 16); g.lineTo(1.4, 9); g.quadraticCurveTo(1.6, 3, 8, 2.8); g.quadraticCurveTo(14.4, 3, 14.6, 9); g.lineTo(14.6, 16); g.closePath();
  boya(g, '#5a3a22', OL, OLK);
  g.beginPath(); g.moveTo(2.6, 16); g.lineTo(2.6, 9.4); g.quadraticCurveTo(2.8, 4.4, 8, 4.2); g.quadraticCurveTo(13.2, 4.4, 13.4, 9.4); g.lineTo(13.4, 16); g.closePath();
  g.fillStyle = dai(g, 8, 13, 0.5, 11, ['#0e0a08', '#1a120a', '#2e1e12']); g.fill();
};
K['Y'] = (g) => {   // dikili taş (yazıt)
  cim(g, 47);
  elips(g, 8.6, 15, 5, 0.9); g.fillStyle = 'rgba(20,40,10,0.35)'; g.fill();
  g.beginPath(); g.moveTo(4.4, 15.2); g.lineTo(4.6, 3.4); g.quadraticCurveTo(8, 0.4, 11.4, 3.4); g.lineTo(11.6, 15.2); g.closePath();
  boya(g, dog(g, 4.4, 0, 11.6, 0, ['#c0c0b8', '#9a9a92', '#6a6a62']), OL, OLK);
  cizgi(g, 5.6, 4, 5.8, 14.4, 'rgba(255,255,250,0.35)', 0.5);
  // oyma işaretler (dikey satır)
  g.strokeStyle = '#4a4a44'; g.lineWidth = 0.45; g.lineCap = 'round';
  for (let i = 0; i < 4; i++) { const y = 4.6 + i * 2.5; g.beginPath(); g.moveTo(7.2, y); g.lineTo(8.6, y + 0.8); g.lineTo(7.2, y + 1.6); g.moveTo(9.6, y); g.lineTo(9.6, y + 1.7); g.stroke(); }
  daire(g, 10.4, 12.6, 0.7); g.fillStyle = '#7aa850'; g.fill();
};

// ---- iç mekân ----
const zeminTah = (g) => {
  g.fillStyle = R.zemin; g.fillRect(0, 0, 16, 16);
  for (const y of [5.3, 10.6]) cizgi(g, 0, y, 16, y, 'rgba(110,70,30,0.55)', 0.4);
  for (const [x, y0, y1] of [[6, 0, 5.3], [12, 5.3, 10.6], [4, 10.6, 16]]) cizgi(g, x, y0, x, y1, 'rgba(110,70,30,0.5)', 0.35);
  for (const [x, y] of [[2.6, 2.4], [9, 8], [10, 13.4]]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 1.6, y - 0.4, x + 3.2, y); g.strokeStyle = 'rgba(255,230,190,0.35)'; g.lineWidth = 0.3; g.stroke(); }
};
K['z'] = zeminTah;
K['k'] = (g) => {   // kilim: kırmızı zemin, elibelinde/göz motifli baklava
  g.fillStyle = R.kilim; g.fillRect(0, 0, 16, 16);
  cokgen(g, [8, 1.6, 14.4, 8, 8, 14.4, 1.6, 8]); boya(g, R.kilimA, '#6b1a14', 0.35);
  cokgen(g, [8, 4.4, 11.6, 8, 8, 11.6, 4.4, 8]); boya(g, '#2f5f8f', '#6b1a14', 0.3);
  cokgen(g, [8, 6.4, 9.6, 8, 8, 9.6, 6.4, 8]); boya(g, '#f3e6c8', null);
  for (const [x, y] of [[0, 0], [16, 0], [0, 16], [16, 16]]) { cokgen(g, [x, y - 2.2, x + 2.2, y, x, y + 2.2, x - 2.2, y]); boya(g, R.kilimA, null); }
  for (const [x, y] of [[8, 0.4], [8, 15.6], [0.4, 8], [15.6, 8]]) { daire(g, x, y, 0.55); g.fillStyle = '#f3e6c8'; g.fill(); }
};
K['w'] = (g) => {   // keçe duvar, kerege kafesi, dokuma kuşak
  g.fillStyle = dog(g, 0, 0, 0, 16, ['#f2e6c4', R.duvar, '#cdb88c']); g.fillRect(0, 0, 16, 16);
  g.save(); g.beginPath(); g.rect(0, 6, 16, 7); g.clip();
  g.strokeStyle = 'rgba(140,90,46,0.75)'; g.lineWidth = 0.55;
  for (let x = -16; x < 24; x += 4) { g.beginPath(); g.moveTo(x, 6); g.lineTo(x + 7, 13); g.moveTo(x + 7, 6); g.lineTo(x, 13); g.stroke(); }
  g.restore();
  g.fillStyle = dog(g, 0, 2.4, 0, 5.8, ['#c94a35', R.kilim, '#6b1a14']); g.fillRect(0, 2.4, 16, 3.4);
  for (let x = 1; x < 16; x += 4) { cokgen(g, [x + 1, 2.9, x + 2, 4.1, x + 1, 5.3, x, 4.1]); boya(g, R.kilimA, null); }
  g.fillStyle = dog(g, 0, 13, 0, 16, ['#b89868', '#8a6a40']); g.fillRect(0, 13, 16, 3);
  cizgi(g, 0, 13, 16, 13, 'rgba(90,60,30,0.6)', 0.4);
};
K['m'] = (g) => {   // alçak sofra
  zeminTah(g);
  elips(g, 8, 13.4, 7, 1.4); g.fillStyle = 'rgba(40,20,6,0.3)'; g.fill();
  for (const x of [3, 13]) { kutu(g, x - 0.9, 9.6, 1.8, 3.8, 0.4); boya(g, '#5a3a1c', OL, OLK); }
  kutu(g, 1, 3.6, 14, 6.6, 1.4); boya(g, dog(g, 0, 3.6, 0, 10.2, ['#c88a50', '#9a6634', '#6e4420']), OL, OLK);
  kutu(g, 1.6, 4, 12.8, 1.2, 0.6); g.fillStyle = 'rgba(255,230,190,0.35)'; g.fill();
  daire(g, 5.4, 6.8, 1.6); boya(g, dai(g, 5, 6.4, 0, 1.8, ['#f2e6c8', '#c8b088']), OL, 0.3);   // tas
  elips(g, 10.6, 7, 2, 1.2); boya(g, '#e0c070', OL, 0.3);   // ekmek
};
K['o'] = (g) => {   // ocak: taş halka, alev, hale
  zeminTah(g);
  g.save(); g.globalCompositeOperation = 'lighter'; daire(g, 8, 8, 8); g.fillStyle = dai(g, 8, 8, 0, 8, ['rgba(255,170,70,0.55)', 'rgba(255,140,40,0)']); g.fill(); g.restore();
  for (let i = 0; i < 8; i++) { const a = i * 0.785; elips(g, 8 + Math.cos(a) * 5, 10 + Math.sin(a) * 3.4, 1.7, 1.3); boya(g, dai(g, 7.6 + Math.cos(a) * 5, 9.6 + Math.sin(a) * 3.4, 0, 2, ['#b0b0a8', '#6a6a62']), OL, OLK); }
  elips(g, 8, 10.4, 3.8, 2.2); g.fillStyle = '#2a1a10'; g.fill();
  g.beginPath(); g.moveTo(4.8, 10.6); g.quadraticCurveTo(4.6, 6, 7, 3.2); g.quadraticCurveTo(7.4, 6, 8.4, 5.4); g.quadraticCurveTo(9, 3.4, 10.6, 2.6); g.quadraticCurveTo(10.4, 5.6, 11.4, 7); g.quadraticCurveTo(11.6, 9.6, 11.2, 10.6); g.closePath();
  boya(g, dog(g, 0, 2.6, 0, 10.6, ['#fff2a0', '#f6b04a', '#e0602a']), '#a8321a', 0.3);
  g.beginPath(); g.moveTo(6.8, 10.4); g.quadraticCurveTo(7, 7.4, 8.4, 6.6); g.quadraticCurveTo(9.6, 8, 9.4, 10.4); g.closePath(); g.fillStyle = '#fffbe0'; g.fill();
};
K['s'] = (g) => {   // sandık
  zeminTah(g);
  elips(g, 8, 14.4, 7, 1.2); g.fillStyle = 'rgba(40,20,6,0.32)'; g.fill();
  kutu(g, 1.4, 6.2, 13.2, 8.2, 0.8); boya(g, dog(g, 0, 6, 0, 14.4, ['#b07a40', '#8a5a2e', '#5a3a1c']), OL, OLK);
  g.beginPath(); g.moveTo(1.4, 7.4); g.quadraticCurveTo(8, 2.6, 14.6, 7.4); g.closePath(); boya(g, dog(g, 0, 3.6, 0, 7.4, ['#c88a50', '#9a6634']), OL, OLK);
  for (const x of [3.6, 12.4]) { kutu(g, x - 0.7, 4.6, 1.4, 9.8, 0.3); boya(g, dog(g, x - 0.7, 0, x + 0.7, 0, ['#f6d37a', '#c9932e']), OL, 0.3); }
  kutu(g, 6.8, 7.6, 2.4, 2.8, 0.5); boya(g, dog(g, 0, 7.6, 0, 10.4, ['#fff2c0', '#c9932e']), OL, 0.3);
  daire(g, 8, 9, 0.4); g.fillStyle = '#3a2410'; g.fill();
};
K['y'] = (g) => {   // döşek
  zeminTah(g);
  kutu(g, 1, 1.2, 14, 13.8, 2); boya(g, dog(g, 0, 1, 0, 15, ['#5a9ad0', '#3f7fb5', '#2a5a8a']), OL, OLK);
  kutu(g, 2.2, 2, 11.6, 4.2, 1.6); boya(g, dog(g, 0, 2, 0, 6.2, ['#ffffff', '#e9e6dc', '#c8c2b2']), OL, 0.3);
  for (let i = 0; i < 3; i++) { cokgen(g, [8, 7.6 + i * 2.4, 10, 8.8 + i * 2.4, 8, 10 + i * 2.4, 6, 8.8 + i * 2.4]); boya(g, i % 2 ? '#e0a83a' : '#dfe9f2', null); }
  cizgi(g, 1.6, 7, 14.4, 7, 'rgba(255,255,255,0.4)', 0.35);
};
K['e'] = (g) => {   // çıkış eşiği
  zeminTah(g);
  kutu(g, 1.4, 3.4, 13.2, 9.2, 1); boya(g, dog(g, 0, 3, 0, 12.6, ['#c94a35', '#8a2a1e']), OL, OLK);
  kutu(g, 2.6, 4.6, 10.8, 6.8, 0.6); g.strokeStyle = R.kilimA; g.lineWidth = 0.5; g.stroke();
  cokgen(g, [8, 5.6, 10.6, 8, 8, 10.4, 5.4, 8]); boya(g, R.kilimA, null);
};
K['c'] = (g) => {   // tezgâh / taş sekisi
  g.fillStyle = dog(g, 0, 0, 0, 16, ['#9a9a90', '#7a7a70']); g.fillRect(0, 0, 16, 16);
  kutu(g, 0.4, 0.6, 15.2, 14.8, 1); boya(g, dog(g, 0, 0, 0, 15, ['#b4b4aa', '#8a8a80', '#6a6a62']), OL, OLK);
  kutu(g, 1.2, 1.2, 13.6, 2.4, 0.8); g.fillStyle = 'rgba(255,255,250,0.35)'; g.fill();
  cizgi(g, 5, 4.6, 6.6, 10, 'rgba(50,50,46,0.35)', 0.3);
};
K['x'] = (g) => {   // taş döşeme
  g.fillStyle = '#3a3a40'; g.fillRect(0, 0, 16, 16);
  for (const [x, y, w, h] of [[0.4, 0.4, 7.2, 6.8], [8.4, 0.4, 7.2, 6.8], [0.4, 8, 3.6, 7.6], [4.6, 8, 7, 7.6], [12.2, 8, 3.4, 7.6]]) {
    kutu(g, x, y, w, h, 0.8); boya(g, dog(g, x, y, x + w, y + h, ['#6a6a74', '#55555e', '#44444c']), null);
    cizgi(g, x + 0.6, y + 0.5, x + w - 0.6, y + 0.5, 'rgba(255,255,255,0.18)', 0.3);
  }
};

for (const [k, f] of Object.entries(K)) hdKaydet('karo:' + k, f);
