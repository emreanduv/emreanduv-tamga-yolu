// Tamga Yolu 2D — taş yapılar HD (Çizim planı B4): Kaşgar kalesi, kümbet, şifahane, bedesten ve Altay kurganı.
// Ölçüler grafik.js BINA_OLCU ile aynı (W = gen×16, H = yuk×16+8), kapı alt ortada 16×16 (giriş noktası değişmez).
import { OL, ton, daire, elips, kutu, cokgen, egri, boya, dog, dai, cizgi, tohum } from './kalem.js';
import { hdKaydet } from '../netlik.js';

const ALTIN = '#e0a83a';

// Taş örgü: sıra sıra kesme taş, her taşta ışık/gölge
function tasOrgu(g, x0, y0, w, h, tas, s = 3, sira = 5) {
  g.save(); g.beginPath(); g.rect(x0, y0, w, h); g.clip();
  g.fillStyle = tas; g.fillRect(x0, y0, w, h);
  const r = tohum(s);
  for (let y = y0, j = 0; y < y0 + h; y += sira, j++) {
    for (let x = x0 - (j % 2 ? 5 : 0); x < x0 + w; x += 10) {
      const t = ton(tas, (r() - 0.5) * 0.14);
      kutu(g, x + 0.3, y + 0.3, 9.4, sira - 0.6, 0.8); g.fillStyle = t; g.fill();
      cizgi(g, x + 0.9, y + 0.7, x + 9, y + 0.7, 'rgba(255,250,235,0.35)', 0.35);
      cizgi(g, x + 0.9, y + sira - 0.5, x + 9, y + sira - 0.5, 'rgba(40,28,16,0.35)', 0.35);
    }
  }
  g.restore();
}
function kemerKapi(g, cx, ky, ic = '#3a2a1c', cerceve = '#8a7a60') {
  // 16×16 kemerli kapı: taş söve, iki kanat, altın tokmaklar
  g.beginPath(); g.moveTo(cx - 9.6, ky + 16); g.lineTo(cx - 9.6, ky + 2); g.arc(cx, ky + 2, 9.6, Math.PI, 0); g.lineTo(cx + 9.6, ky + 16); g.closePath();
  boya(g, dog(g, cx - 10, 0, cx + 10, 0, [ton(cerceve, 0.2), cerceve, ton(cerceve, -0.3)]), OL, 0.55);
  g.beginPath(); g.moveTo(cx - 8, ky + 16); g.lineTo(cx - 8, ky + 2); g.arc(cx, ky + 2, 8, Math.PI, 0); g.lineTo(cx + 8, ky + 16); g.closePath();
  boya(g, dog(g, cx - 8, 0, cx + 8, 0, [ton(ic, 0.15), ic, ton(ic, -0.3)]), OL, 0.4);
  cizgi(g, cx, ky - 5.6, cx, ky + 16, ton(ic, -0.5), 0.5);
  for (const y of [ky + 4, ky + 10]) cizgi(g, cx - 7.4, y, cx + 7.4, y, 'rgba(0,0,0,0.3)', 0.4);
  for (const kx of [cx - 2, cx + 2]) { daire(g, kx, ky + 8, 0.7); boya(g, dai(g, kx - 0.2, ky + 7.8, 0, 0.8, ['#fff2c0', '#c9932e']), OL, 0.25); }
  // kilit taşı
  cokgen(g, [cx - 1.4, ky - 7.4, cx + 1.4, ky - 7.4, cx + 1, ky - 5, cx - 1, ky - 5]); boya(g, ton(cerceve, 0.25), OL, 0.3);
}
function hale(g, x, y, r, renk) {
  g.save(); g.globalCompositeOperation = 'lighter'; daire(g, x, y, r); g.fillStyle = dai(g, x, y, 0, r, [renk, 'rgba(255,140,40,0)']); g.fill(); g.restore();
}
function mesale(g, x, y) {
  hale(g, x, y - 2, 7, 'rgba(255,170,70,0.5)');
  kutu(g, x - 0.6, y, 1.2, 4, 0.3); boya(g, '#5a3a1c', OL, 0.3);
  g.beginPath(); g.moveTo(x - 1.4, y + 0.2); g.quadraticCurveTo(x - 1.6, y - 2.4, x, y - 4.4); g.quadraticCurveTo(x + 1.6, y - 2.4, x + 1.4, y + 0.2); g.closePath();
  boya(g, dog(g, 0, y - 4.4, 0, y, ['#fff2a0', '#f6b04a', '#e0602a']), '#a8321a', 0.3);
}
function yerGol(g, W, H) { elips(g, W / 2, H - 1, W / 2 + 1, 2.6); g.fillStyle = 'rgba(30,30,14,0.35)'; g.fill(); }

// ---- Kaşgar kalesi (7×5): iki kule, mazgallı sur, kapı kulesi ----
function kale(g, W, H) {
  yerGol(g, W, H);
  const tas = '#7a726a', govdeY = 26;
  // sur
  tasOrgu(g, 18, govdeY, W - 36, H - govdeY - 1, tas, 7);
  kutu(g, 18, govdeY, W - 36, H - govdeY - 1, 0); g.strokeStyle = OL; g.lineWidth = 0.6; g.stroke();
  for (let x = 20; x < W - 20; x += 8) { kutu(g, x, govdeY - 5, 5, 5.4, 0.6); boya(g, dog(g, 0, govdeY - 5, 0, govdeY, [ton(tas, 0.2), tas]), OL, 0.45); }
  g.fillStyle = 'rgba(0,0,0,0.22)'; g.fillRect(18, govdeY, W - 36, 2);
  // kuleler
  for (const tx of [1, W - 21]) {
    tasOrgu(g, tx, 14, 20, H - 15, ton(tas, -0.05), 11 + tx);
    g.fillStyle = dog(g, tx, 0, tx + 20, 0, ['rgba(255,240,220,0.18)', 'rgba(0,0,0,0)', 'rgba(0,0,0,0.3)']); g.fillRect(tx, 14, 20, H - 15);
    kutu(g, tx, 14, 20, H - 15, 0); g.strokeStyle = OL; g.lineWidth = 0.6; g.stroke();
    for (let i = 0; i < 4; i++) { kutu(g, tx - 1 + i * 5.6, 7, 4.2, 7.4, 0.6); boya(g, dog(g, 0, 7, 0, 14, [ton(tas, 0.22), ton(tas, -0.05)]), OL, 0.45); }
    kutu(g, tx - 1.4, 13.4, 22.8, 2, 0.6); boya(g, ton(tas, -0.2), OL, 0.4);
    // mazgal (ok deliği) ve sancak
    for (const y of [22, 40]) { kutu(g, tx + 8.8, y, 2.4, 7, 1.2); boya(g, '#1a1410', OL, 0.3); }
    cizgi(g, tx + 10, 7, tx + 10, 0.4, OL, 0.9);
    g.beginPath(); g.moveTo(tx + 10.4, 1); g.quadraticCurveTo(tx + 15, 1.6, tx + 18.6, 3); g.quadraticCurveTo(tx + 15, 4.2, tx + 10.4, 5.2); g.closePath();
    boya(g, dog(g, tx + 10, 0, tx + 19, 0, ['#4a4a52', '#2b2b33']), OL, 0.35);
    cizgi(g, tx + 11.6, 3, tx + 16, 3.1, '#a8322a', 0.6);
  }
  // kapı kulesi
  const cx = W / 2;
  tasOrgu(g, cx - 14, 30, 28, H - 31, ton(tas, 0.05), 23);
  kutu(g, cx - 14, 30, 28, H - 31, 0); g.strokeStyle = OL; g.lineWidth = 0.55; g.stroke();
  for (let i = 0; i < 4; i++) { kutu(g, cx - 14 + i * 7.4, 25, 5.4, 5.6, 0.6); boya(g, dog(g, 0, 25, 0, 30.6, [ton(tas, 0.25), tas]), OL, 0.4); }
  // kemer üstünde taş kabartma kuşak
  kutu(g, cx - 12, 46, 24, 3, 0.6); boya(g, dog(g, 0, 46, 0, 49, ['#c8b088', '#8a7a60']), OL, 0.35);
  for (let x = cx - 10; x < cx + 11; x += 4) { cokgen(g, [x, 46.6, x + 1.2, 47.5, x, 48.4, x - 1.2, 47.5]); g.fillStyle = '#5a4a36'; g.fill(); }
  kemerKapi(g, cx, H - 16, '#2a1e16', '#9a8e80');
  // demir parmaklık izi (kapı kilitli kale)
  g.save(); g.beginPath(); g.moveTo(cx - 8, H); g.lineTo(cx - 8, H - 14); g.arc(cx, H - 14, 8, Math.PI, 0); g.lineTo(cx + 8, H); g.clip();
  for (let x = cx - 6; x <= cx + 6; x += 3) cizgi(g, x, H - 22, x, H, 'rgba(20,20,24,0.45)', 0.45);
  g.restore();
  mesale(g, cx - 14.6, H - 20); mesale(g, cx + 14.6, H - 20);
}

// ---- Kümbet (3×3): sekizgen gövde, külah çatı ----
function kumbet(g, W, H) {
  yerGol(g, W, H);
  const cx = W / 2, govY = 19;
  // gövde (sekizgen: dört yüz görünür)
  const yuz = [[2, 10, -0.2], [10, cx, 0.08], [cx, W - 10, -0.06], [W - 10, W - 2, -0.32]];
  for (const [a, b, t] of yuz) { kutu(g, a, govY, b - a, H - govY - 1, 0); boya(g, ton('#d8c8a8', t), null); }
  for (let y = govY + 6, j = 0; y < H - 2; y += 6, j++) {
    cizgi(g, 2, y, W - 2, y, 'rgba(90,70,40,0.45)', 0.4); cizgi(g, 2, y + 0.6, W - 2, y + 0.6, 'rgba(255,250,235,0.3)', 0.3);
    for (const [a, b] of yuz) { const m = (a + b) / 2 + (j % 2 ? 0 : (b - a) / 4); cizgi(g, m, y - 6 + 0.4, m, y - 0.4, 'rgba(90,70,40,0.35)', 0.35); }
  }
  for (const [a] of yuz.slice(1)) cizgi(g, a, govY, a, H - 1, 'rgba(60,40,20,0.55)', 0.45);
  kutu(g, 2, govY, W - 4, H - govY - 1, 0); g.strokeStyle = OL; g.lineWidth = 0.55; g.stroke();
  // mukarnas korniş
  kutu(g, 1, govY - 1.4, W - 2, 3.4, 0.4); boya(g, dog(g, 0, govY - 1.4, 0, govY + 2, ['#efe2c4', '#b8a278']), OL, 0.4);
  for (let x = 3; x < W - 2; x += 3) { g.beginPath(); g.arc(x, govY + 2, 1.3, Math.PI, 0); g.fillStyle = 'rgba(80,60,30,0.5)'; g.fill(); }
  // külah: çini sıralı mavi
  g.beginPath(); g.moveTo(cx, 0.6); g.quadraticCurveTo(cx + 6, 8, W - 1.6, govY - 1); g.lineTo(1.6, govY - 1); g.quadraticCurveTo(cx - 6, 8, cx, 0.6); g.closePath();
  boya(g, dog(g, 1, 0, W - 1, 0, ['#2a5a8a', '#4f8fc5', '#3f7fb5', '#1f4a72']), OL, 0.6);
  g.save(); g.clip();
  for (let y = 4; y < govY; y += 3) { g.beginPath(); for (let x = -2; x < W + 2; x += 3) { g.moveTo(x, y); g.quadraticCurveTo(x + 1.5, y + 1.6, x + 3, y); } g.strokeStyle = 'rgba(20,40,70,0.45)'; g.lineWidth = 0.35; g.stroke(); }
  for (let x = 3; x < W; x += 7) cizgi(g, cx + (x - cx) * 0.08, 1, x, govY, 'rgba(160,210,250,0.3)', 0.35);
  g.restore();
  g.beginPath(); g.moveTo(cx - 2, 3); g.quadraticCurveTo(cx - 9, 10, cx - 14, govY - 2); g.strokeStyle = 'rgba(200,235,255,0.55)'; g.lineWidth = 0.8; g.stroke();
  // taç kapı: sivri kemer, yazı kuşağı (okunmaz süs), küçük kapı
  kutu(g, cx - 8, H - 21, 16, 20, 0.4); boya(g, dog(g, 0, H - 21, 0, H, ['#e8dcc0', '#c8b490']), OL, 0.45);
  for (let x = cx - 6.6; x < cx + 6; x += 2.2) { g.beginPath(); g.moveTo(x, H - 19.2); g.quadraticCurveTo(x + 0.6, H - 20, x + 1.1, H - 19.2); g.lineTo(x + 1.1, H - 18.4); g.strokeStyle = '#6a5034'; g.lineWidth = 0.3; g.stroke(); }
  g.beginPath(); g.moveTo(cx - 5, H); g.lineTo(cx - 5, H - 9); g.quadraticCurveTo(cx - 5, H - 14, cx, H - 16); g.quadraticCurveTo(cx + 5, H - 14, cx + 5, H - 9); g.lineTo(cx + 5, H); g.closePath();
  boya(g, dog(g, cx - 5, 0, cx + 5, 0, ['#5a4028', '#3a2a1c', '#24180e']), OL, 0.4);
  cizgi(g, cx, H - 15, cx, H, '#1a120a', 0.4);
}

// ---- Altay kurganı (7×4): toprak höyük, balballar, geyik taşı, taş eşikli giriş ----
function kurgan(g, W, H) {
  yerGol(g, W, H);
  const cx = W / 2;
  g.beginPath(); g.moveTo(0.6, H - 0.6); g.bezierCurveTo(4, H - 34, cx - 26, 6, cx, 6); g.bezierCurveTo(cx + 26, 6, W - 4, H - 34, W - 0.6, H - 0.6); g.closePath();
  boya(g, dog(g, 0, 0, W, 0, ['#8a6a46', '#7a5a3a', '#5a4026']), OL, 0.6);
  // çimen örtüsü ve taş halka
  g.save(); g.clip();
  g.beginPath(); g.moveTo(8, H - 12); g.bezierCurveTo(12, H - 36, cx - 20, 4, cx, 4); g.bezierCurveTo(cx + 20, 4, W - 12, H - 36, W - 8, H - 12); g.quadraticCurveTo(cx, H - 18, 8, H - 12); g.closePath();
  g.fillStyle = dog(g, 0, 4, 0, H - 12, ['#8fc060', '#5f8f3a', '#4a7a2c']); g.fill();
  const r = tohum(71);
  for (let i = 0; i < 40; i++) { const x = 12 + r() * (W - 24), y = 10 + r() * (H - 26); g.beginPath(); g.moveTo(x - 0.6, y); g.lineTo(x, y - 1.6); g.lineTo(x + 0.6, y); g.strokeStyle = r() < 0.5 ? 'rgba(40,80,20,0.55)' : 'rgba(190,230,140,0.5)'; g.lineWidth = 0.35; g.stroke(); }
  for (let x = 6; x < W - 4; x += 5.5) { const y = H - 6 - Math.sin((x / W) * Math.PI) * 6; elips(g, x, y, 2.2, 1.4); boya(g, dog(g, 0, y - 1.4, 0, y + 1.4, ['#b8b8b0', '#7a7a72']), OL, 0.3); }
  g.restore();
  elips(g, cx - 18, 18, 14, 3, -0.35); g.fillStyle = 'rgba(255,255,220,0.18)'; g.fill();
  // balbal ve geyik taşı
  const dikili = (bx, bw, bh, geyik) => {
    elips(g, bx + bw / 2 + 1, H - 1, bw * 0.8, 1); g.fillStyle = 'rgba(20,20,10,0.4)'; g.fill();
    g.beginPath(); g.moveTo(bx, H - 1); g.lineTo(bx + 0.4, H - bh + 2); g.quadraticCurveTo(bx + bw / 2, H - bh - 1.4, bx + bw - 0.4, H - bh + 2); g.lineTo(bx + bw, H - 1); g.closePath();
    boya(g, dog(g, bx, 0, bx + bw, 0, ['#b4b4ac', '#8a8a80', '#5e5e56']), OL, 0.45);
    if (geyik) {   // geyik taşı: uçan geyik kabartması (Altay ve Moğolistan geyik taşları)
      g.strokeStyle = '#4a4a44'; g.lineWidth = 0.4;
      for (let k = 0; k < 2; k++) { const y = H - bh + 6 + k * 7; g.beginPath(); g.moveTo(bx + 1.2, y + 2); g.quadraticCurveTo(bx + bw / 2, y - 0.6, bx + bw - 1.2, y + 1); g.moveTo(bx + bw - 2, y + 0.8); g.lineTo(bx + bw - 1.4, y - 1.6); g.moveTo(bx + bw - 2.6, y + 1); g.quadraticCurveTo(bx + 2, y - 2.6, bx + 1.4, y - 2); g.stroke(); }
    } else {   // balbal: el ve yüz çizgisi
      g.strokeStyle = '#4a4a44'; g.lineWidth = 0.4;
      g.beginPath(); g.moveTo(bx + 1.4, H - bh + 5); g.lineTo(bx + 1.8, H - bh + 4); g.moveTo(bx + bw - 1.4, H - bh + 5); g.lineTo(bx + bw - 1.8, H - bh + 4); g.moveTo(bx + 1.6, H - bh + 7.4); g.quadraticCurveTo(bx + bw / 2, H - bh + 8.4, bx + bw - 1.6, H - bh + 7.4); g.moveTo(bx + bw / 2, H - bh + 11); g.lineTo(bx + bw / 2 + 1.8, H - bh + 13); g.stroke();
    }
    cizgi(g, bx + 1, H - bh + 2.6, bx + 1.2, H - 2, 'rgba(255,255,250,0.35)', 0.5);
  };
  dikili(4, 6, 22, false); dikili(14, 6, 18, true); dikili(W - 20, 6, 18, true); dikili(W - 10, 6, 22, false);
  // giriş: iki dikme ve üst taş
  for (const x of [cx - 11, cx + 8]) { kutu(g, x, H - 19, 3.4, 18.4, 0.6); boya(g, dog(g, x, 0, x + 3.4, 0, ['#b0b0a8', '#7a7a72']), OL, 0.45); }
  kutu(g, cx - 12.6, H - 22.4, 25.2, 4, 0.8); boya(g, dog(g, 0, H - 22.4, 0, H - 18.4, ['#c4c4bc', '#8a8a80']), OL, 0.5);
  kutu(g, cx - 7.6, H - 18.4, 15.2, 17.8, 0.4); g.fillStyle = dai(g, cx, H - 4, 0.5, 18, ['#3a2f52', '#1a1426', '#0a0810']); g.fill();
  for (const [x, y] of [[cx - 3, H - 12], [cx + 2.4, H - 8], [cx - 1, H - 5]]) { daire(g, x, y, 0.35); g.fillStyle = 'rgba(200,180,255,0.7)'; g.fill(); }
}

// ---- Şifahane (5×4): kubbe, çini pencereler, taç kapı ----
function sifa(g, W, H) {
  yerGol(g, W, H);
  const cx = W / 2, govdeY = 24;
  tasOrgu(g, 1, govdeY, W - 2, H - govdeY - 1, '#e8e0d0', 41);
  g.fillStyle = dog(g, 1, 0, W - 1, 0, ['rgba(0,0,0,0.12)', 'rgba(0,0,0,0)', 'rgba(0,0,0,0.25)']); g.fillRect(1, govdeY, W - 2, H - govdeY - 1);
  kutu(g, 1, govdeY, W - 2, H - govdeY - 1, 0); g.strokeStyle = OL; g.lineWidth = 0.55; g.stroke();
  // kasnak ve kubbe
  kutu(g, cx - 19, govdeY - 4, 38, 4.4, 0.6); boya(g, dog(g, 0, govdeY - 4, 0, govdeY, ['#f2ead8', '#c8bca0']), OL, 0.45);
  g.beginPath(); g.arc(cx, govdeY - 3.6, 18, Math.PI, 0); g.closePath();
  boya(g, dai(g, cx - 7, govdeY - 14, 1, 22, ['#8fc4ec', '#3f7fb5', '#22507a']), OL, 0.6);
  g.save(); g.beginPath(); g.arc(cx, govdeY - 3.6, 18, Math.PI, 0); g.clip();
  for (let a = -2.6; a <= -0.5; a += 0.42) cizgi(g, cx, govdeY - 21.6, cx + Math.cos(a) * 26, govdeY - 3.6 - Math.sin(-a) * 0, 'rgba(20,50,80,0.3)', 0.35);
  g.restore();
  elips(g, cx - 7, govdeY - 13, 4, 2.4, -0.6); g.fillStyle = 'rgba(230,248,255,0.55)'; g.fill();
  // alem: sade altın top (işaret yok)
  cizgi(g, cx, govdeY - 21.4, cx, govdeY - 26, OL, 0.9);
  daire(g, cx, govdeY - 26.4, 1.6); boya(g, dai(g, cx - 0.4, govdeY - 26.8, 0, 1.8, ['#fff2c0', ALTIN, '#9a6a1e']), OL, 0.35);
  // çini kuşak
  kutu(g, 2, govdeY + 1, W - 4, 3, 0); boya(g, '#2f5f8f', null);
  for (let x = 3; x < W - 3; x += 4) { cokgen(g, [x + 1, govdeY + 1.4, x + 2, govdeY + 2.5, x + 1, govdeY + 3.6, x, govdeY + 2.5]); g.fillStyle = '#e9f2fa'; g.fill(); }
  cizgi(g, 2, govdeY + 4, W - 2, govdeY + 4, OL, 0.35);
  // sivri kemerli çini pencereler
  for (const px of [12, W - 12]) {
    g.beginPath(); g.moveTo(px - 5, govdeY + 21); g.lineTo(px - 5, govdeY + 12); g.quadraticCurveTo(px - 5, govdeY + 7, px, govdeY + 5.4); g.quadraticCurveTo(px + 5, govdeY + 7, px + 5, govdeY + 12); g.lineTo(px + 5, govdeY + 21); g.closePath();
    boya(g, '#c8bca0', OL, 0.5);
    g.beginPath(); g.moveTo(px - 3.8, govdeY + 20); g.lineTo(px - 3.8, govdeY + 12); g.quadraticCurveTo(px - 3.8, govdeY + 8.4, px, govdeY + 7); g.quadraticCurveTo(px + 3.8, govdeY + 8.4, px + 3.8, govdeY + 12); g.lineTo(px + 3.8, govdeY + 20); g.closePath();
    boya(g, dog(g, 0, govdeY + 7, 0, govdeY + 20, ['#4f8fc5', '#2f5f8f']), OL, 0.35);
    g.save(); g.clip();
    for (let y = govdeY + 8; y < govdeY + 21; y += 3) for (let x = px - 4; x < px + 5; x += 3) { cokgen(g, [x, y - 1.2, x + 1.2, y, x, y + 1.2, x - 1.2, y]); g.fillStyle = (x + y) % 2 ? '#9ad0f0' : '#e9f2fa'; g.fill(); }
    g.restore();
    hale(g, px, govdeY + 15, 5, 'rgba(255,220,140,0.18)');
  }
  // taç kapı
  kutu(g, cx - 12, govdeY + 6, 24, H - govdeY - 7, 0.6); boya(g, dog(g, 0, govdeY + 6, 0, H, ['#f2ead8', '#d8ccb0']), OL, 0.5);
  kutu(g, cx - 10.6, govdeY + 7.4, 21.2, 2.4, 0.4); boya(g, '#2f5f8f', null);
  for (let x = cx - 9.4; x < cx + 9; x += 2.4) { g.beginPath(); g.arc(x + 1.2, govdeY + 10, 1.1, Math.PI, 0); g.fillStyle = 'rgba(90,70,40,0.5)'; g.fill(); }
  kemerKapi(g, cx, H - 16, '#5a3a20', '#a89878');
}

// ---- Bedesten (5×3): üç kurşun kubbe, dükkân kemerleri ----
function bedesten(g, W, H) {
  yerGol(g, W, H);
  const govdeY = 18;
  tasOrgu(g, 1, govdeY, W - 2, H - govdeY - 1, '#d8c8a8', 53);
  kutu(g, 1, govdeY, W - 2, H - govdeY - 1, 0); g.strokeStyle = OL; g.lineWidth = 0.55; g.stroke();
  for (let i = 0; i < 3; i++) {
    const cx = 14 + i * 26;
    kutu(g, cx - 11.6, govdeY - 2.4, 23.2, 2.8, 0.5); boya(g, '#c8bca0', OL, 0.4);
    g.beginPath(); g.arc(cx, govdeY - 2.2, 10.6, Math.PI, 0); g.closePath();
    boya(g, dai(g, cx - 4, govdeY - 8, 0.5, 13, ['#d4dae2', '#8a909a', '#5a6068']), OL, 0.55);
    g.save(); g.beginPath(); g.arc(cx, govdeY - 2.2, 10.6, Math.PI, 0); g.clip();
    for (const a of [-2.4, -1.9, -1.57, -1.24, -0.74]) cizgi(g, cx, govdeY - 12.8, cx + Math.cos(a) * 14, govdeY - 2.2, 'rgba(40,44,52,0.3)', 0.3);
    g.restore();
    elips(g, cx - 4, govdeY - 8, 2.6, 1.4, -0.6); g.fillStyle = 'rgba(255,255,255,0.5)'; g.fill();
    daire(g, cx, govdeY - 13.4, 1); boya(g, dai(g, cx - 0.3, govdeY - 13.7, 0, 1.2, ['#fff2c0', ALTIN]), OL, 0.3);
  }
  // mavi-beyaz kuşak
  kutu(g, 2, govdeY + 2, W - 4, 4, 0); boya(g, '#3f7fb5', null);
  for (let x = 2; x < W - 2; x += 8) { kutu(g, x, govdeY + 2, 4, 4, 0); g.fillStyle = '#e9e6dc'; g.fill(); cokgen(g, [x + 2, govdeY + 2.6, x + 3.2, govdeY + 4, x + 2, govdeY + 5.4, x + 0.8, govdeY + 4]); g.fillStyle = '#3f7fb5'; g.fill(); }
  cizgi(g, 2, govdeY + 6, W - 2, govdeY + 6, OL, 0.35); cizgi(g, 2, govdeY + 2, W - 2, govdeY + 2, OL, 0.35);
  // dükkân kemerleri: yan yana iki dükkân, tezgâhta kumaş topları ve bakır
  for (const dx of [6, W - 26]) {
    g.beginPath(); g.moveTo(dx + 1, H - 2); g.lineTo(dx + 1, H - 16); g.quadraticCurveTo(dx + 1, H - 26, dx + 10, H - 26.6); g.quadraticCurveTo(dx + 19, H - 26, dx + 19, H - 16); g.lineTo(dx + 19, H - 2); g.closePath();
    boya(g, dai(g, dx + 10, H - 8, 1, 16, ['#5a3a20', '#3a2414', '#24160c']), OL, 0.45);
    kutu(g, dx + 1.6, H - 8, 16.8, 2, 0.4); boya(g, '#8a5a2e', OL, 0.3);
    const top = [['#a8322a', '#e0a83a'], ['#2f5f8f', '#e9e6dc'], ['#3f6b2a', '#e0a83a']];
    top.forEach(([c, s], k) => { const x = dx + 4.6 + k * 5.2; elips(g, x, H - 10, 2.2, 2.2); boya(g, dai(g, x - 0.6, H - 10.6, 0, 2.4, [ton(c, 0.25), c, ton(c, -0.3)]), OL, 0.3); cizgi(g, x - 1.8, H - 10, x + 1.8, H - 10, s, 0.4); });
    hale(g, dx + 10, H - 16, 6, 'rgba(255,190,90,0.22)');
    g.beginPath(); g.moveTo(dx + 6, H - 21); g.lineTo(dx + 14, H - 21); g.strokeStyle = '#3a2a1c'; g.lineWidth = 0.35; g.stroke();
    for (const [x, c] of [[dx + 7.4, '#c87a4a'], [dx + 12.6, '#e0a83a']]) { cizgi(g, x, H - 21, x, H - 19, '#3a2a1c', 0.3); elips(g, x, H - 17.8, 1.4, 1.3); boya(g, c, OL, 0.25); }
  }
  kemerKapi(g, W / 2, H - 16, '#6b4423', '#a89878');
}

const OLCU = { kale: [7, 5], kumbet: [3, 3], kurgan: [7, 4], sifa: [5, 4], bedesten: [5, 3] };
const CIZ = { kale, kumbet, kurgan, sifa, bedesten };
for (const [tur, [w, h]] of Object.entries(OLCU)) hdKaydet('bina:' + tur, (g) => CIZ[tur](g, w * 16, h * 16 + 8));
