// Tamga Yolu 2D — 1. bölüm dışındaki karolar HD (Çizim planı B4): köprü, mağara zemini/duvarı, merdiven deliği, ip merdiven,
// demir kapı, fidan, çömlek, basamak, yel kapısı, kuyu. Anahtar 'karo:<harf>' (grafik.js karolariUret), 16×16 mantıksal piksel,
// eski renkler korunur. Karo yan yana dizildiği için zemin düz boyanır (dikey degrade karo sırasında bant yapar, B0a dersi).
import { OL, ton, daire, elips, kutu, cokgen, egri, boya, dog, dai, cizgi, tohum } from './kalem.js';
import { hdKaydet } from '../netlik.js';

const OLK = 0.4;
const K = {};

function cim(g, s) {
  g.fillStyle = '#88c070'; g.fillRect(0, 0, 16, 16);
  const r = tohum(s);
  for (let i = 0; i < 6; i++) {
    const x = 2 + r() * 12, y = 3 + r() * 11;
    g.strokeStyle = '#5f9a46'; g.lineWidth = 0.42; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x - 0.9, y); g.quadraticCurveTo(x - 1, y - 1, x - 1.5, y - 1.7); g.moveTo(x, y); g.lineTo(x + 0.1, y - 2); g.moveTo(x + 0.9, y); g.quadraticCurveTo(x + 1, y - 1, x + 1.5, y - 1.5); g.stroke();
  }
  for (let i = 0; i < 4; i++) { daire(g, 1.5 + r() * 13, 1.5 + r() * 13, 0.35); g.fillStyle = 'rgba(255,255,220,0.35)'; g.fill(); }
}

// ---- mağara ----
function magZemin(g, s = 5) {
  g.fillStyle = '#5a4a3a'; g.fillRect(0, 0, 16, 16);
  const r = tohum(s);
  // yassı taşlar: üstten ışık, alttan gölge
  for (let i = 0; i < 5; i++) {
    const x = 2 + r() * 12, y = 2 + r() * 12, w = 1.2 + r() * 1.2, h = 0.6 + r() * 0.5;
    elips(g, x, y + 0.35, w, h); g.fillStyle = 'rgba(30,22,14,0.55)'; g.fill();
    elips(g, x, y, w, h); g.fillStyle = r() < 0.5 ? '#6e5c48' : '#665440'; g.fill();
    elips(g, x - w * 0.25, y - h * 0.35, w * 0.5, h * 0.3); g.fillStyle = 'rgba(200,170,130,0.35)'; g.fill();
  }
  for (let i = 0; i < 9; i++) { daire(g, 1 + r() * 14, 1 + r() * 14, 0.2 + r() * 0.15); g.fillStyle = r() < 0.5 ? '#46392c' : '#7a6650'; g.fill(); }
  // ince çatlak
  g.beginPath(); const cx = 3 + r() * 10; g.moveTo(cx, 1.5); g.lineTo(cx + 1, 4); g.lineTo(cx + 0.4, 6.2); g.strokeStyle = 'rgba(30,22,14,0.5)'; g.lineWidth = 0.3; g.stroke();
}
K['g'] = (g) => magZemin(g);
K['W'] = (g) => {   // mağara duvarı: üst üste binmiş iri kayalar
  g.fillStyle = '#2e241c'; g.fillRect(0, 0, 16, 16);
  const kaya = (pts, c) => { egri(g, pts); boya(g, c, 'rgba(14,10,6,0.9)', 0.4); };
  kaya([0, 0, 8, -0.5, 8.6, 4, 7, 7.4, 0, 7.6], dai(g, 3, 2, 0.5, 8, ['#6a5844', '#46392c', '#2e241c']));
  kaya([7.4, -0.4, 16.4, 0, 16.4, 6, 12, 8.6, 8.2, 6.6], dai(g, 11, 1.6, 0.5, 8, ['#5e4e3c', '#3e3226', '#2a2018']));
  kaya([-0.4, 7.4, 5.6, 6.8, 9, 10, 8.4, 16.4, -0.4, 16.4], dai(g, 3, 9, 0.5, 8, ['#5a4a3a', '#3e3226', '#241c14']));
  kaya([8.2, 9.4, 12, 7.8, 16.4, 8.4, 16.4, 16.4, 8.6, 16.4], dai(g, 12, 10, 0.5, 8, ['#66543f', '#46392c', '#2a2018']));
  // ışık sırtı ve nemli parıltı
  for (const [x, y, w] of [[2.2, 1.6, 2.6], [10.4, 1.4, 2.4], [1.6, 8.8, 2], [10.6, 9.6, 2.2]]) { g.beginPath(); g.moveTo(x, y + 0.5); g.quadraticCurveTo(x + w / 2, y - 0.3, x + w, y + 0.4); g.strokeStyle = 'rgba(210,180,140,0.35)'; g.lineWidth = 0.45; g.stroke(); }
  for (const [x, y] of [[6, 4.4], [13.4, 12.6]]) { daire(g, x, y, 0.32); g.fillStyle = 'rgba(190,220,255,0.7)'; g.fill(); }
  g.fillStyle = 'rgba(10,6,2,0.55)'; g.fillRect(0, 15, 16, 1);
};
K['L'] = (g) => {   // merdiven deliği (aşağı/yukarı kat)
  magZemin(g, 9);
  kutu(g, 1.6, 1.8, 12.8, 12.8, 2); boya(g, dog(g, 0, 1.8, 0, 14.6, ['#6e5c48', '#46392c']), OL, 0.5);
  kutu(g, 2.8, 3, 10.4, 10.4, 1.4); g.fillStyle = dai(g, 8, 9, 0.5, 8, ['#000000', '#0c0806', '#22180e']); g.fill();
  // ahşap merdivenin uçları
  for (const x of [5, 11]) { kutu(g, x - 0.7, 2.2, 1.4, 11.2, 0.4); boya(g, dog(g, 0, 2, 0, 13.4, ['#c08a50', '#7a5230', '#2a1a10']), OL, 0.3); }
  for (let i = 0; i < 4; i++) { const y = 4 + i * 2.6, k = 1 - i * 0.22; kutu(g, 5, y, 6, 0.9, 0.3); g.fillStyle = `rgba(${Math.round(176 * k)},${Math.round(122 * k)},${Math.round(64 * k)},1)`; g.fill(); }
  cizgi(g, 3, 3.1, 13, 3.1, 'rgba(230,200,150,0.35)', 0.35);
};
K['U'] = (g) => {   // ip merdiven
  magZemin(g, 13);
  elips(g, 8, 15.4, 5, 0.7); g.fillStyle = 'rgba(14,10,6,0.45)'; g.fill();
  for (const x of [4.8, 11.2]) { g.beginPath(); g.moveTo(x, -0.5); g.quadraticCurveTo(x + 0.3, 8, x, 16.5); g.strokeStyle = OL; g.lineWidth = 1.3; g.stroke(); g.strokeStyle = '#8a6a40'; g.lineWidth = 0.8; g.stroke(); }
  for (let y = 1.4; y < 16; y += 3) {
    kutu(g, 4.2, y, 7.6, 1.3, 0.5); boya(g, dog(g, 0, y, 0, y + 1.3, ['#d8a060', '#a0703a', '#6b4423']), OL, 0.3);
    for (const x of [4.8, 11.2]) { daire(g, x, y + 0.65, 0.6); boya(g, '#c8a878', OL, 0.25); }
  }
};
K['D'] = (g) => {   // demir kapı: perçinli levhalar, kızıl kuşak
  g.fillStyle = '#2a2a30'; g.fillRect(0, 0, 16, 16);
  for (const y of [0.6, 8.6]) {
    kutu(g, 0.8, y, 14.4, 6.8, 0.8); boya(g, dog(g, 0, y, 0, y + 6.8, ['#9aa0aa', '#6a7078', '#454a52']), OL, OLK);
    kutu(g, 1.6, y + 0.6, 12.8, 1, 0.5); g.fillStyle = 'rgba(255,255,255,0.28)'; g.fill();
    for (const x of [3, 13]) { daire(g, x, y + 3.6, 0.65); boya(g, dai(g, x - 0.2, y + 3.4, 0, 0.8, ['#f0f0f8', '#8a909a']), OL, 0.25); }
    cizgi(g, 8, y + 1.4, 8, y + 6, 'rgba(30,30,36,0.45)', 0.35);
  }
  kutu(g, 0, 7, 16, 1.8, 0.2); boya(g, dog(g, 0, 7, 0, 8.8, ['#d0503a', '#a8322a', '#6b1a14']), OL, 0.3);
  // halka tokmak
  g.beginPath(); g.arc(8, 11.6, 1.3, 0, 6.2832); g.strokeStyle = OL; g.lineWidth = 0.9; g.stroke(); g.strokeStyle = '#e0a83a'; g.lineWidth = 0.5; g.stroke();
  daire(g, 8, 10.3, 0.5); boya(g, '#c9932e', OL, 0.25);
};

// ---- dış ----
K['b'] = (g) => {   // köprü: enine tahtalar, çivili (köprü 2+ karo geniş; kenar halatı karoya konmaz, ortada çift çizgi olurdu)
  g.fillStyle = '#5a3a1c'; g.fillRect(0, 0, 16, 16);
  for (let i = 0; i < 4; i++) {
    const y = i * 4 + 0.3, s = (i * 37) % 5 * 0.1;
    g.fillStyle = dog(g, 0, y, 0, y + 3.3, [ton('#b07a40', 0.1 + s * 0.2), '#a06c38', '#7a5028']); g.fillRect(0, y, 16, 3.3);
    cizgi(g, 0, y + 3.35, 16, y + 3.35, 'rgba(40,24,10,0.85)', 0.4);
    g.beginPath(); g.moveTo(2.4, y + 1.4); g.quadraticCurveTo(6, y + 1 + s, 9.4, y + 1.6); g.moveTo(10.2, y + 2.3); g.lineTo(13.6, y + 2.1); g.strokeStyle = 'rgba(80,46,20,0.45)'; g.lineWidth = 0.3; g.stroke();
    for (const x of [2, 14]) { daire(g, x, y + 1.6, 0.35); g.fillStyle = '#3a2a1c'; g.fill(); }
    cizgi(g, 0, y + 0.5, 16, y + 0.5, 'rgba(255,225,170,0.35)', 0.3);
  }
};
K['f'] = (g) => {   // fidan (kesilebilir): genç dişbudak, kazığa bağlı
  cim(g, 53);
  elips(g, 8.4, 14.6, 4.2, 0.9); g.fillStyle = 'rgba(20,40,10,0.35)'; g.fill();
  g.beginPath(); g.moveTo(7.3, 14.8); g.quadraticCurveTo(7.8, 11.6, 7.6, 9); g.lineTo(8.6, 9); g.quadraticCurveTo(8.6, 11.8, 9, 14.8); g.closePath(); boya(g, dog(g, 7, 0, 9, 0, ['#9a6a3a', '#6b4423']), OL, OLK);
  cizgi(g, 8, 11, 6, 9.6, '#6b4423', 0.5); cizgi(g, 8.2, 10.4, 10.2, 8.8, '#6b4423', 0.5);
  const kume = (x, y, r, c) => { daire(g, x, y, r); boya(g, dai(g, x - r * 0.35, y - r * 0.4, r * 0.1, r * 1.1, [ton(c, 0.3), c, ton(c, -0.25)]), OL, OLK); };
  kume(5.6, 8.4, 2.6, '#3f7a2c'); kume(10.6, 8, 2.6, '#3f7a2c'); kume(8, 6.4, 3.4, '#5fa040'); kume(6.4, 4.6, 2.2, '#7cba4a'); kume(9.8, 4.2, 2.2, '#7cba4a');
  for (const [x, y] of [[6.2, 3.8], [9.4, 3.4], [7.8, 5.4]]) { elips(g, x, y, 0.8, 0.45, -0.4); g.fillStyle = 'rgba(230,255,190,0.5)'; g.fill(); }
  // kazık ve bağ
  kutu(g, 10.6, 9.6, 0.9, 5.2, 0.3); boya(g, '#a07040', OL, 0.3);
  cizgi(g, 8.6, 12, 10.6, 11.6, '#e0c070', 0.45);
};
K['i'] = (g) => {   // kuyu: taş bilezik, ahşap çıkrık
  cim(g, 59);
  elips(g, 8.4, 14, 6, 1.2); g.fillStyle = 'rgba(20,40,10,0.35)'; g.fill();
  elips(g, 8, 11, 5.4, 3.4); boya(g, dog(g, 0, 7.6, 0, 14.4, ['#b4b4aa', '#8a8a80', '#5a5a54']), OL, OLK);
  elips(g, 8, 10.2, 3.8, 2.2); g.fillStyle = dai(g, 8, 10.6, 0.3, 4, ['#0e1a26', '#1c2c3c', '#3a3a36']); g.fill();
  elips(g, 7.4, 10.4, 1.4, 0.5); g.fillStyle = 'rgba(140,190,240,0.5)'; g.fill();
  for (const x of [3.4, 12.6]) { kutu(g, x - 0.6, 3, 1.2, 8, 0.3); boya(g, dog(g, x - 0.6, 0, x + 0.6, 0, ['#a0703a', '#6b4423']), OL, 0.3); }
  kutu(g, 3, 3.4, 10, 1.2, 0.5); boya(g, '#8a5a2e', OL, 0.3);
  cizgi(g, 8, 4.6, 8, 8.2, '#c8a878', 0.35); kutu(g, 7.1, 7.8, 1.8, 1.6, 0.3); boya(g, '#a8322a', OL, 0.25);
};

// ---- iç (taş döşemeli) ----
function tasDoseme(g) {
  g.fillStyle = '#3a3a40'; g.fillRect(0, 0, 16, 16);
  for (const [x, y, w, h] of [[0.4, 0.4, 7.2, 6.8], [8.4, 0.4, 7.2, 6.8], [0.4, 8, 3.6, 7.6], [4.6, 8, 7, 7.6], [12.2, 8, 3.4, 7.6]]) {
    kutu(g, x, y, w, h, 0.8); boya(g, dog(g, x, y, x + w, y + h, ['#6a6a74', '#55555e', '#44444c']), null);
    cizgi(g, x + 0.6, y + 0.5, x + w - 0.6, y + 0.5, 'rgba(255,255,255,0.18)', 0.3);
  }
}
K['p'] = (g) => {   // çömlek
  tasDoseme(g);
  elips(g, 8.4, 14.8, 5.6, 1.1); g.fillStyle = 'rgba(10,10,14,0.45)'; g.fill();
  g.beginPath(); g.moveTo(5.6, 3.6); g.lineTo(10.4, 3.6); g.quadraticCurveTo(9.6, 5, 11.4, 6.6); g.quadraticCurveTo(14.4, 9, 12.4, 13.2); g.quadraticCurveTo(8, 15.6, 3.6, 13.2); g.quadraticCurveTo(1.6, 9, 4.6, 6.6); g.quadraticCurveTo(6.4, 5, 5.6, 3.6); g.closePath();
  boya(g, dai(g, 6.4, 8, 0.5, 8, ['#e09a66', '#b8693a', '#7a3a1c']), OL, 0.5);
  elips(g, 8, 3.6, 2.6, 0.9); boya(g, dog(g, 0, 2.8, 0, 4.4, ['#c87a4a', '#8a4a24']), OL, 0.4);
  elips(g, 8, 3.5, 1.7, 0.5); g.fillStyle = '#2a140a'; g.fill();
  // altın kuşak ve dalga deseni
  g.save(); g.beginPath(); g.moveTo(5.6, 3.6); g.lineTo(10.4, 3.6); g.quadraticCurveTo(9.6, 5, 11.4, 6.6); g.quadraticCurveTo(14.4, 9, 12.4, 13.2); g.quadraticCurveTo(8, 15.6, 3.6, 13.2); g.quadraticCurveTo(1.6, 9, 4.6, 6.6); g.quadraticCurveTo(6.4, 5, 5.6, 3.6); g.clip();
  g.fillStyle = '#e0a83a'; g.fillRect(0, 9.4, 16, 1.2);
  g.beginPath(); for (let x = 3; x < 13; x += 2) { g.moveTo(x, 12); g.quadraticCurveTo(x + 0.5, 11.2, x + 1, 12); g.quadraticCurveTo(x + 1.5, 12.8, x + 2, 12); } g.strokeStyle = '#5a2a12'; g.lineWidth = 0.35; g.stroke();
  for (let x = 3.4; x < 13; x += 2.2) { cokgen(g, [x, 7.8, x + 0.7, 8.6, x, 9.2, x - 0.7, 8.6]); g.fillStyle = '#f3e6c8'; g.fill(); }
  g.restore();
  elips(g, 5.6, 7.4, 0.8, 1.8, 0.3); g.fillStyle = 'rgba(255,230,200,0.45)'; g.fill();
};
K['n'] = (g) => {   // basamak (merdiven): ahşap basamaklar, ön yüz gölgede
  g.fillStyle = '#c8a070'; g.fillRect(0, 0, 16, 16);
  for (let j = 0; j < 4; j++) {
    const y = j * 4;
    g.fillStyle = dog(g, 0, y, 0, y + 1.6, ['#d8a868', j % 2 ? '#a0703a' : '#b07a40']); g.fillRect(0.6, y, 14.8, 1.8);
    g.fillStyle = dog(g, 0, y + 1.8, 0, y + 4, [j % 2 ? '#7a5028' : '#8a5a2e', '#4a2e18']); g.fillRect(0.6, y + 1.8, 14.8, 2.2);
    cizgi(g, 0.6, y + 0.25, 15.4, y + 0.25, 'rgba(255,235,190,0.55)', 0.35);
    cizgi(g, 0.6, y + 1.8, 15.4, y + 1.8, 'rgba(40,22,8,0.7)', 0.3);
    for (const x of [2.6, 13.4]) { daire(g, x, y + 0.9, 0.3); g.fillStyle = '#3a2410'; g.fill(); }
    g.beginPath(); g.moveTo(4 + j * 2, y + 0.9); g.quadraticCurveTo(7 + j, y + 0.6, 10 + j, y + 1); g.strokeStyle = 'rgba(90,54,24,0.4)'; g.lineWidth = 0.25; g.stroke();
  }
};
K['q'] = (g) => {   // yel kapısı: taşa oyulmuş halka içinde dönen yel
  tasDoseme(g);
  elips(g, 8, 9, 7, 5); boya(g, dog(g, 0, 4, 0, 14, ['#8a8a94', '#55555e']), OL, 0.5);
  elips(g, 8, 9, 5.8, 3.9); g.fillStyle = dai(g, 8, 9, 0.3, 6, ['#f0e4ff', '#a888e0', '#4a2f7a']); g.fill();
  g.save(); elips(g, 8, 9, 5.8, 3.9); g.clip(); g.lineCap = 'round';
  for (let i = 0; i < 3; i++) { g.beginPath(); for (let a = 0; a < 5.5; a += 0.2) { const r = 0.6 + a * 0.95; const x = 8 + Math.cos(a + i * 2.09) * r, y = 9 + Math.sin(a + i * 2.09) * r * 0.66; a === 0 ? g.moveTo(x, y) : g.lineTo(x, y); } g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 0.4; g.stroke(); }
  g.restore();
  g.save(); g.globalCompositeOperation = 'lighter'; elips(g, 8, 8.6, 4, 2.8); g.fillStyle = dai(g, 8, 8.6, 0, 4, ['rgba(220,200,255,0.55)', 'rgba(160,120,240,0)']); g.fill(); g.restore();
  for (const [x, y] of [[4.4, 5.6], [11.8, 6], [12.4, 11.6], [3.6, 12]]) { daire(g, x, y, 0.35); g.fillStyle = 'rgba(240,230,255,0.9)'; g.fill(); }
  cizgi(g, 2.4, 6.6, 4, 5.4, 'rgba(255,255,255,0.35)', 0.35);
};

for (const [k, f] of Object.entries(K)) hdKaydet('karo:' + k, f);
