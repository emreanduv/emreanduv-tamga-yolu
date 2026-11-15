// Tamga Yolu 2D — 1. bölüm yapıları HD (Çizim planı B0b): yurt, otağ, ev, otacı yurdu, pazar, tamga otağı.
// Ölçüler grafik.js BINA_OLCU ile aynı (W = gen×16, H = yuk×16+8), kapı alt ortada 16×16 (giriş noktası değişmez).
import { OL, ton, daire, elips, kutu, kapsul, cokgen, boya, dog, dai, cizgi, tohum } from './kalem.js';
import { hdKaydet } from '../netlik.js';

const ALTIN = '#e0a83a';

function kapiAhsap(g, x, y, renk, kemer = false) {
  // 16×16 kapı yeri: çerçeve, oymalı iki kanat, altın tokmak
  if (kemer) { g.beginPath(); g.moveTo(x - 1, y + 16); g.lineTo(x - 1, y + 4); g.arc(x + 8, y + 4, 9, Math.PI, 0); g.lineTo(x + 17, y + 16); g.closePath(); }
  else kutu(g, x - 1.2, y - 1.2, 18.4, 17.4, 1);
  boya(g, dog(g, 0, y - 1, 0, y + 16, ['#b07a40', '#7a4e26']), OL, 0.5);
  if (kemer) { g.beginPath(); g.moveTo(x + 0.6, y + 16); g.lineTo(x + 0.6, y + 4.4); g.arc(x + 8, y + 4.4, 7.4, Math.PI, 0); g.lineTo(x + 15.4, y + 16); g.closePath(); }
  else kutu(g, x + 0.4, y + 0.4, 15.2, 15.6, 0.6);
  boya(g, dog(g, x, 0, x + 16, 0, [ton(renk, 0.15), renk, ton(renk, -0.25)]), OL, 0.4);
  cizgi(g, x + 8, y + (kemer ? -2.6 : 0.6), x + 8, y + 16, ton(renk, -0.45), 0.5);
  for (const kx of [x + 4, x + 12]) { cokgen(g, [kx, y + 5.4, kx + 1.8, y + 8, kx, y + 10.6, kx - 1.8, y + 8]); g.strokeStyle = ALTIN; g.lineWidth = 0.55; g.stroke(); }
  for (const kx of [x + 6.8, x + 9.2]) { daire(g, kx, y + 9, 0.7); boya(g, dai(g, kx - 0.2, y + 8.8, 0, 0.8, ['#fff2c0', '#c9932e']), OL, 0.25); }
}

// Keçe yurt (otağ, ev, otacı, pazar aynı gövde; süsleri farklı)
function yurt(g, W, H, o) {
  const duvarY = 8 + H * 0.42, cx = W / 2;
  elips(g, cx, H - 1, W / 2 + 1, 2.6); g.fillStyle = 'rgba(30,40,10,0.35)'; g.fill();
  // duvar (kerege üstü keçe)
  kutu(g, 1, duvarY - 1, W - 2, H - duvarY, 2); boya(g, dog(g, 1, 0, W - 1, 0, [ton(o.kece, -0.12), ton(o.kece, 0.06), o.kece, ton(o.kece, -0.2)]), OL, 0.6);
  for (let x = 6; x < W - 4; x += 7) cizgi(g, x, duvarY + 5, x + 0.3, H - 3, 'rgba(120,96,60,0.22)', 0.4);
  g.fillStyle = 'rgba(80,60,30,0.22)'; g.fillRect(1.4, H - 5, W - 2.8, 3.6);
  // kubbe
  g.beginPath(); g.moveTo(1, duvarY + 1); g.bezierCurveTo(1, 9, W * 0.22, 5.4, cx, 5.2); g.bezierCurveTo(W * 0.78, 5.4, W - 1, 9, W - 1, duvarY + 1); g.closePath();
  boya(g, dai(g, cx - W * 0.18, 9, 2, W * 0.62, [ton(o.kece, 0.14), o.kece, ton(o.kece, -0.22)]), OL, 0.6);
  // uuk kaburgaları (tonoya doğru)
  g.save(); g.clip();
  for (let i = 1; i < 8; i++) { const x = (W * i) / 8; g.beginPath(); g.moveTo(cx + (x - cx) * 0.08, 6); g.quadraticCurveTo(cx + (x - cx) * 0.75, 8, x, duvarY + 1); g.strokeStyle = 'rgba(150,120,80,0.35)'; g.lineWidth = 0.45; g.stroke(); }
  // kubbeyi saran ip kuşak
  for (const t of [0.42, 0.72]) { const y = 5.2 + (duvarY - 5.2) * t; g.beginPath(); g.moveTo(0, y + 2); g.quadraticCurveTo(cx, y - 2.4, W, y + 2); g.strokeStyle = ton(o.bant, -0.15); g.lineWidth = 1; g.stroke(); g.strokeStyle = 'rgba(255,240,200,0.35)'; g.lineWidth = 0.3; g.stroke(); }
  g.restore();
  // dokuma kuşak (duvar başı)
  kutu(g, 0.6, duvarY - 0.6, W - 1.2, 4.6, 1); boya(g, dog(g, 0, duvarY, 0, duvarY + 4, [ton(o.bant, 0.15), o.bant, ton(o.bant, -0.3)]), OL, 0.45);
  for (let x = 4; x < W - 3; x += 6) { cokgen(g, [x, duvarY + 0.4, x + 1.6, duvarY + 1.7, x, duvarY + 3, x - 1.6, duvarY + 1.7]); boya(g, ALTIN, null); }
  // tono (tepe halkası)
  elips(g, cx, 6, 4.4, 1.9); boya(g, dog(g, 0, 4, 0, 8, ['#c89050', '#7a4e26']), OL, 0.45);
  elips(g, cx, 5.6, 2.8, 1); g.fillStyle = '#3a2410'; g.fill();
  for (const a of [-1, 0, 1]) cizgi(g, cx + a * 2.4, 5.4, cx - a * 0.4, 6, '#c89050', 0.4);
  kapiAhsap(g, cx - 8, H - 16, o.kapi);
}

function tug(g, x, y, yer) {
  // yer: direğin dibi (otağın yanında toprağa dikili)
  elips(g, x, yer, 2.4, 0.7); g.fillStyle = 'rgba(30,40,10,0.35)'; g.fill();
  cizgi(g, x, yer, x, y - 3, OL, 1.1); cizgi(g, x, yer, x, y - 3, '#8a5a2e', 0.6);
  daire(g, x, y - 3.6, 1); boya(g, dai(g, x - 0.3, y - 3.9, 0, 1.1, ['#fff2c0', '#c9932e']), OL, 0.3);
  g.beginPath(); g.moveTo(x - 1.6, y - 2.2); g.quadraticCurveTo(x - 3, y + 2, x - 1.4, y + 5); g.lineTo(x + 1.4, y + 5); g.quadraticCurveTo(x + 3, y + 2, x + 1.6, y - 2.2); g.closePath();
  boya(g, dog(g, 0, y - 2, 0, y + 5, ['#3a3430', '#1a1410']), OL, 0.35);   // at kılı (tuğ)
  g.beginPath(); g.moveTo(x, y - 2); g.lineTo(x + 9, y - 0.6); g.quadraticCurveTo(x + 7, y + 1, x + 9, y + 2.6); g.lineTo(x, y + 2.2); g.closePath();
  boya(g, dog(g, x, 0, x + 9, 0, ['#c94a35', '#a8322a']), OL, 0.4);   // sancak
}
function otOrgu(g, x, y) {   // otacının kapı yanında kuruyan ot demeti ve saksı
  kutu(g, x - 3, y + 3, 6, 5, 1.4); boya(g, dog(g, 0, y + 3, 0, y + 8, ['#c87a4a', '#8a4a2a']), OL, 0.4);
  for (let i = 0; i < 5; i++) { const a = -0.9 + i * 0.45; g.beginPath(); g.moveTo(x, y + 3.4); g.quadraticCurveTo(x + Math.sin(a) * 3, y - 1, x + Math.sin(a) * 4.4, y - 3 + Math.abs(a) * 2); g.strokeStyle = i % 2 ? '#5f8f3a' : '#77a64f'; g.lineWidth = 1; g.stroke(); }
  for (const [dx, dy] of [[-2.4, -1], [2.6, -1.6], [0.2, -3.2]]) { daire(g, x + dx, y + dy, 0.75); g.fillStyle = '#e0a83a'; g.fill(); }
}
function pazarTente(g, W, H) {
  const y = H - 25;
  for (let i = 0; i < W; i += 8) { g.beginPath(); g.moveTo(i, y); g.lineTo(i + 8, y); g.lineTo(i + 8, y + 5); g.quadraticCurveTo(i + 4, y + 7.4, i, y + 5); g.closePath(); boya(g, (i / 8) % 2 ? '#e9e6dc' : '#3f7fb5', OL, 0.4); }
  for (const [x, renk] of [[9, '#e0a83a'], [W - 11, '#a8322a']]) {
    elips(g, x, H - 7, 5, 3); boya(g, dog(g, 0, H - 10, 0, H - 4, ['#c89050', '#7a4e26']), OL, 0.45);   // sepet
    for (const [dx, dy] of [[-2.2, -9], [0.4, -9.6], [2.6, -8.8], [-0.8, -10.8], [1.6, -10.6]]) { daire(g, x + dx, H + dy + 1, 1.3); boya(g, dai(g, x + dx - 0.4, H + dy + 0.6, 0, 1.4, [ton(renk, 0.35), renk, ton(renk, -0.3)]), OL, 0.3); }
  }
}
function duman(g, x, y) { for (let i = 0; i < 3; i++) { daire(g, x + i * 1.6, y - i * 2.6, 1.3 + i * 0.5); g.fillStyle = `rgba(235,235,230,${0.5 - i * 0.13})`; g.fill(); } }

// Tamga otağı: taş gövde, ahşap saçak, mazgallar, iki sancak, altın tamga
function tamgaOtagi(g, W, H) {
  const gy = 24, cx = W / 2;
  elips(g, cx, H - 1, W / 2 + 1, 2.6); g.fillStyle = 'rgba(30,40,10,0.35)'; g.fill();
  kutu(g, 0.6, gy - 1, W - 1.2, H - gy, 1); boya(g, dog(g, 0, 0, W, 0, ['#b49a74', '#c8b088', '#a88c64']), OL, 0.6);
  const r = tohum(5);
  for (let j = gy + 0.4, s = 0; j < H - 2; j += 5.6, s++) {
    for (let i = (s % 2 ? -5 : 0); i < W; i += 10) {
      kutu(g, Math.max(1.2, i + 0.6), j, Math.min(9, W - 1.2 - (i + 0.6)), 5, 0.8);
      g.fillStyle = `rgba(${r() < 0.5 ? '255,245,220' : '90,70,40'},${0.06 + r() * 0.1})`; g.fill();
      g.strokeStyle = 'rgba(110,86,54,0.55)'; g.lineWidth = 0.4; g.stroke();
    }
  }
  // saçak ve mazgallar
  for (let i = 1; i < W - 4; i += 8) { kutu(g, i, gy - 13, 5, 5.4, 0.6); boya(g, dog(g, 0, gy - 13, 0, gy - 7.6, ['#d0b890', '#a88c64']), OL, 0.45); }
  kutu(g, -0.4, gy - 8.6, W + 0.8, 7.6, 1); boya(g, dog(g, 0, gy - 8.6, 0, gy - 1, ['#c89050', '#a0703a', '#6b4423']), OL, 0.55);
  for (let i = 4; i < W; i += 6) cizgi(g, i, gy - 7.8, i, gy - 1.8, 'rgba(70,40,18,0.4)', 0.35);
  // sancaklar
  for (const x of [6, W - 14]) {
    g.beginPath(); g.moveTo(x, gy); g.lineTo(x + 8, gy); g.lineTo(x + 8, gy + 19); g.lineTo(x + 4, gy + 16.6); g.lineTo(x, gy + 19); g.closePath();
    boya(g, dog(g, x, 0, x + 8, 0, ['#c94a35', '#a8322a', '#7a2018']), OL, 0.45);
    cizgi(g, x + 0.6, gy + 18, x + 4, gy + 15.8, ALTIN, 0.6); cizgi(g, x + 4, gy + 15.8, x + 7.4, gy + 18, ALTIN, 0.6);
    g.beginPath(); g.moveTo(x + 2.4, gy + 5); g.lineTo(x + 4, gy + 9); g.lineTo(x + 5.6, gy + 5); g.moveTo(x + 4, gy + 9); g.lineTo(x + 4, gy + 5.6); g.strokeStyle = ALTIN; g.lineWidth = 0.7; g.stroke();
  }
  // ortada büyük tamga (altın, kabartma)
  daire(g, cx, gy + 9, 5.4); boya(g, dai(g, cx - 1.4, gy + 7.6, 0.5, 6, ['#8a6a40', '#5a4024']), OL, 0.45);
  g.beginPath(); g.moveTo(cx - 2.8, gy + 6.2); g.lineTo(cx, gy + 12); g.lineTo(cx + 2.8, gy + 6.2); g.moveTo(cx, gy + 12); g.lineTo(cx, gy + 7.2);
  g.strokeStyle = '#fff2c0'; g.lineWidth = 1.3; g.stroke(); g.strokeStyle = ALTIN; g.lineWidth = 0.8; g.stroke();
  kapiAhsap(g, cx - 8, H - 16, '#6b4423', true);
}

const OLCU = { yurt: [5, 3], otag: [7, 4], ev: [5, 3], otaci: [5, 4], pazar: [5, 3], tamga: [7, 4] };
const YURTLAR = {
  yurt: { kece: '#efe6d0', bant: '#a8322a', kapi: '#a8322a' },
  otag: { kece: '#efe6d0', bant: '#2f5f8f', kapi: '#2f5f8f', tug: true },
  ev: { kece: '#d8c8a0', bant: '#4f9a3a', kapi: '#a8322a', duman: true },
  otaci: { kece: '#efe6d0', bant: '#4f9a3a', kapi: '#3f6b2a', ot: true },
  pazar: { kece: '#efe6d0', bant: '#3f7fb5', kapi: '#a8322a', tente: true },
};
for (const [tur, o] of Object.entries(YURTLAR)) {
  const [w, h] = OLCU[tur], W = w * 16, H = h * 16 + 8;
  hdKaydet('bina:' + tur, (g) => {
    yurt(g, W, H, o);
    if (o.tug) tug(g, W - 5, 6, H - 1);
    if (o.duman) duman(g, W / 2 + 1, 3);
    if (o.ot) { otOrgu(g, 10, H - 14); otOrgu(g, W - 10, H - 14); }
    if (o.tente) pazarTente(g, W, H);
  });
}
hdKaydet('bina:tamga', (g) => tamgaOtagi(g, 112, 72));
