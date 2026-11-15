// Tamga Yolu 2D — savaş ekranı arka planı (Çizim planı B0f). Eskiden düz krem zemin + çizgiler ve iki yeşil halkaydı;
// telefonda dik tutulunca üstte boş bir krem şerit kalıyordu. Şimdi bölgeye göre katmanlı vektör manzara:
// bozkır (gök, karlı uzak dağlar, tepeler, uzakta yurtlar), orman (kayın gövdeleri, ışık huzmeleri), Kızılkaya (kızıl yarlar),
// kıyı (göl/deniz), iç mekân (keçe duvar, kerege kafes, kilim), mağara (taş, meşale ışığı).
// Manzara uzayan görüşün tamamına (üst şerit dahil) çizilir; yaratıkların durduğu yerler (178,84) ve (62,160) eskisiyle aynı.
// Durağan katman gerçek pikselde bir kez çizilip saklanır; bulut, zerre, yaprak her karede hafifçe oynar.
import { OL, ton, daire, elips, egri, boya, dog, dai, cizgi, tohum } from './kalem.js';
import { NET } from '../netlik.js';

const UST = 174;   // alt yazı kutusunun başladığı yer: manzara buraya kadar
const rgb = (h) => `${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)}`;
const hale = (g, x, y, r, renk, a = 0.5) => { daire(g, x, y, r); g.fillStyle = dai(g, x, y, 0, r, [`rgba(${rgb(renk)},${a})`, `rgba(${rgb(renk)},${a * 0.35})`, `rgba(${rgb(renk)},0)`]); g.fill(); };

// Bulut: üst üste binen yumuşak yuvarlaklar, altı hafif gölgeli
function bulut(g, x, y, w, a = 0.92) {
  const r = tohum(Math.round(x * 7 + y * 13) || 3);
  g.save();
  g.beginPath();
  const n = 5;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n, cx = x - w / 2 + w * (0.12 + t * 0.76), rr = w * (0.13 + 0.12 * Math.sin(Math.PI * t)) * (0.85 + r() * 0.3);
    g.moveTo(cx + rr, y - rr * 0.55); g.arc(cx, y - rr * 0.55, rr, 0, 6.2832);
  }
  g.moveTo(x - w / 2 + 3, y); g.arc(x - w / 2 + 3, y - 1.5, 3, Math.PI / 2, Math.PI * 1.5); g.lineTo(x + w / 2 - 3, y - 4.5); g.arc(x + w / 2 - 3, y - 1.5, 3, -Math.PI / 2, Math.PI / 2); g.closePath();
  g.fillStyle = dog(g, 0, y - w / 4, 0, y + 2, [`rgba(255,255,255,${a})`, `rgba(236,240,246,${a})`, `rgba(206,214,230,${a})`]); g.fill();
  g.restore();
}

// Uzak dağ sırası: tepe noktalarından kırık çizgi, istenirse kar başlığı
function daglar(g, y0, taban, tepeler, renk, kar) {
  g.beginPath(); g.moveTo(-2, taban);
  for (const [x, y] of tepeler) g.lineTo(x, y0 + y);
  g.lineTo(244, taban); g.closePath();
  g.fillStyle = dog(g, 0, y0, 0, taban, [ton(renk, 0.12), renk, ton(renk, -0.08)]); g.fill();
  if (!kar) return;
  g.save(); g.clip();
  for (let i = 1; i < tepeler.length - 1; i++) {
    const [x, y] = tepeler[i], [xa, ya] = tepeler[i - 1], [xb, yb] = tepeler[i + 1];
    if (y > tepeler[i - 1][1] || y > tepeler[i + 1][1]) continue;   // yalnız zirvelere
    const d = 5;
    g.beginPath(); g.moveTo(x, y0 + y);
    g.lineTo(x + (xa - x) * 0.3, y0 + y + (ya - y) * 0.3 + 0.6);
    g.lineTo(x - 1.2, y0 + y + d * 0.55); g.lineTo(x + 0.6, y0 + y + d * 0.35);
    g.lineTo(x + (xb - x) * 0.3, y0 + y + (yb - y) * 0.3 + 0.8); g.closePath();
    g.fillStyle = 'rgba(248,250,255,0.9)'; g.fill();
  }
  g.restore();
}

// Tepe kuşağı: yumuşak dalgalı üst kenar
function tepeler(g, y, genlik, renk, renk2, faz = 0) {
  g.beginPath(); g.moveTo(-2, UST);
  for (let x = -2; x <= 244; x += 4) g.lineTo(x, y + Math.sin(x / 31 + faz) * genlik + Math.sin(x / 13 + faz * 2) * genlik * 0.3);
  g.lineTo(244, UST); g.closePath();
  g.fillStyle = dog(g, 0, y - genlik, 0, y + 30, [renk, renk2]); g.fill();
}

// Uzakta küçük yurt silueti (bozkırın sesi)
function uzakYurt(g, x, y, s, renk) {
  g.beginPath(); g.moveTo(x - 5 * s, y); g.lineTo(x - 5 * s, y - 3 * s); g.quadraticCurveTo(x, y - 7 * s, x + 5 * s, y - 3 * s); g.lineTo(x + 5 * s, y); g.closePath();
  g.fillStyle = renk; g.fill();
  g.fillStyle = 'rgba(60,40,20,0.35)'; g.fillRect(x - 0.8 * s, y - 2.4 * s, 1.6 * s, 2.4 * s);
  cizgi(g, x, y - 6.4 * s, x + 0.4 * s, y - 8 * s, 'rgba(230,230,230,0.5)', 0.5 * s);   // tütün
}

// Çimen tutamları ve küçük çiçekler (zemine doku)
function cimen(g, y0, y1, renk, cicekler, sd = 5) {
  const r = tohum(sd);
  for (let i = 0; i < 150; i++) {
    const y = y0 + Math.pow(r(), 0.8) * (y1 - y0), x = r() * 244, k = 0.4 + (y - y0) / (y1 - y0) * 0.9;
    g.strokeStyle = r() < 0.5 ? renk : ton(renk, 0.18); g.lineWidth = 0.35 * k + 0.15;
    for (const a of [-0.5, 0, 0.45]) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + a * 1.2 * k, y - 1.6 * k, x + a * 2.2 * k, y - 3 * k); g.stroke(); }
    if (cicekler && r() < 0.12) { daire(g, x + 0.6, y - 2.6 * k, 0.7 * k); g.fillStyle = cicekler[Math.floor(r() * cicekler.length)]; g.fill(); daire(g, x + 0.6, y - 2.6 * k, 0.28 * k); g.fillStyle = '#f6d37a'; g.fill(); }
  }
}

// Yaratığın bastığı yer: gölgeli, ışıklı kenarlı alan (bölgeye göre çim, taş, kilim…)
function basamak(g, x, y, rx, ry, tur) {
  // altındaki yumuşak gölge
  elips(g, x + 2, y + ry * 0.55, rx * 1.04, ry * 1.1); g.fillStyle = 'rgba(30,18,6,0.22)'; g.fill();
  if (tur === 'kilim') {
    elips(g, x, y, rx, ry); boya(g, dog(g, 0, y - ry, 0, y + ry, ['#b8402e', '#8e2a20']), OL, 0.6);
    elips(g, x, y, rx - 3, ry - 2); g.strokeStyle = '#f2c060'; g.lineWidth = 0.8; g.stroke();
    elips(g, x, y, rx - 7, ry - 4.4); g.fillStyle = '#2a4a6a'; g.fill();
    // göz motifleri (elibelinde benzeri baklava)
    for (let i = -2; i <= 2; i++) {
      const cx = x + i * (rx - 10) / 2.4;
      g.beginPath(); g.moveTo(cx, y - ry * 0.32); g.lineTo(cx + 3.2, y); g.lineTo(cx, y + ry * 0.32); g.lineTo(cx - 3.2, y); g.closePath();
      g.fillStyle = i % 2 ? '#f2c060' : '#e8e0c8'; g.fill();
    }
    for (let a = 0; a < 6.28; a += 0.21) cizgi(g, x + Math.cos(a) * rx, y + Math.sin(a) * ry, x + Math.cos(a) * (rx + 1.6), y + Math.sin(a) * (ry + 1), '#e8d8b0', 0.4);   // saçak
    return;
  }
  const P = {
    cim: ['#b6d888', '#8ab85c', '#6a9a44'], orman: ['#9ac070', '#6e9a4a', '#4a7434'],
    kaya: ['#d89a6a', '#b06a42', '#8a4a2e'], kiyi: ['#e8d8a8', '#cdb880', '#a8935e'], magara: ['#8a8a92', '#6a6a72', '#4a4a52'],
  }[tur] || ['#b6d888', '#8ab85c', '#6a9a44'];
  elips(g, x, y, rx, ry); g.fillStyle = dai(g, x - rx * 0.25, y - ry * 0.5, 1, rx * 1.1, [P[0], P[1], P[2]], x, y); g.fill();
  // ön kenar kalınlığı (hafif kabarık)
  g.save(); elips(g, x, y, rx, ry); g.clip();
  elips(g, x, y - ry * 0.3, rx * 0.96, ry * 0.86); g.strokeStyle = 'rgba(255,255,230,0.35)'; g.lineWidth = 1.2; g.stroke();
  g.restore();
  g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0.15, Math.PI - 0.15); g.strokeStyle = `rgba(${rgb(ton(P[2], -0.3))},0.7)`; g.lineWidth = 0.9; g.stroke();
  const r = tohum(Math.round(x * 3 + y));
  if (tur === 'kaya' || tur === 'magara') {
    for (let i = 0; i < 9; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 0.8; elips(g, x + Math.cos(a) * rx * d, y + Math.sin(a) * ry * d, 1 + r() * 1.6, 0.6 + r() * 0.8); boya(g, ton(P[1], 0.1 + r() * 0.15), `rgba(${rgb(P[2])},0.8)`, 0.3); }
  } else if (tur === 'kiyi') {
    for (let i = 0; i < 14; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 0.85; daire(g, x + Math.cos(a) * rx * d, y + Math.sin(a) * ry * d, 0.35); g.fillStyle = 'rgba(120,96,60,0.5)'; g.fill(); }
  } else {
    // kenarda çimen saçağı
    g.strokeStyle = ton(P[2], tur === 'orman' ? -0.1 : 0); g.lineWidth = 0.4;
    for (let a = 0.1; a < Math.PI - 0.1; a += 0.09) {
      const ex = x + Math.cos(a) * rx, ey = y + Math.sin(a) * ry;
      g.beginPath(); g.moveTo(ex, ey); g.lineTo(ex + (r() - 0.5) * 1.2, ey - 1.4 - r() * 1.6); g.stroke();
    }
    if (tur === 'orman') for (let i = 0; i < 7; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 0.8; elips(g, x + Math.cos(a) * rx * d, y + Math.sin(a) * ry * d, 1.2, 0.6, r() * 3); g.fillStyle = ['#c88a3a', '#a8642a', '#d8b050'][i % 3]; g.fill(); }
  }
}

// ---- BÖLGELER (g: mantıksal piksel; üst -ofs'tan UST'e kadar) ----
function bozkir(g, ofs, kiyi) {
  const ust = -ofs;
  g.fillStyle = dog(g, 0, ust, 0, 66, ['#5f9bd0', '#8ec0e2', '#cfe6ef', '#f4e6c4']); g.fillRect(0, ust, 240, 66 - ust);
  hale(g, 204, Math.min(16, ust + 26), 46, '#fff4d0', 0.55);   // güneş ışığı
  daire(g, 204, Math.min(16, ust + 26), 7); g.fillStyle = dai(g, 204, Math.min(16, ust + 26), 0, 7, ['#fffef4', '#fff2c0']); g.fill();
  if (ofs > 30) { bulut(g, 60, ust + ofs * 0.3, 54, 0.85); bulut(g, 150, ust + ofs * 0.62, 40, 0.8); }
  bulut(g, 30, 30, 38, 0.75); bulut(g, 120, 18, 30, 0.6);
  for (const [x, y, s] of [[96, ust + ofs * 0.5 + 6, 1.2], [108, ust + ofs * 0.5 + 12, 0.9], [170, 36, 0.7]]) {   // süzülen kartallar
    g.beginPath(); g.moveTo(x - 4 * s, y - 0.6 * s); g.quadraticCurveTo(x - 2 * s, y - 2 * s, x, y); g.quadraticCurveTo(x + 2 * s, y - 2 * s, x + 4 * s, y - 0.6 * s);
    g.strokeStyle = 'rgba(50,40,40,0.6)'; g.lineWidth = 0.7 * s; g.stroke();
  }
  daglar(g, 30, 64, [[-2, 24], [18, 14], [34, 20], [52, 6], [70, 18], [88, 12], [104, 22], [130, 9], [152, 20], [176, 4], [196, 16], [220, 10], [244, 20]], '#8ea4c4', true);
  daglar(g, 42, 66, [[-2, 18], [24, 12], [50, 18], [80, 10], [110, 16], [140, 12], [170, 18], [200, 11], [244, 16]], '#9fb4a8', false);
  if (kiyi) {
    g.fillStyle = dog(g, 0, 58, 0, 74, ['#7ab8d8', '#4a8ab8']); g.fillRect(0, 58, 240, 18);
    for (let i = 0; i < 18; i++) cizgi(g, (i * 37) % 236, 61 + (i * 7) % 12, (i * 37) % 236 + 6, 61 + (i * 7) % 12, 'rgba(255,255,255,0.55)', 0.5);
    tepeler(g, 74, 1.5, '#e8d8a8', '#d4c08c', 0.6);
    cimen(g, 120, UST, '#a89a68', null, 9);
    return;
  }
  tepeler(g, 60, 3, '#a8c880', '#9ac070', 0.4);
  for (const [x, y, s] of [[22, 61.4, 0.8], [36, 62, 0.65], [214, 60.6, 0.75]]) uzakYurt(g, x, y, s, '#ece4d0');
  tepeler(g, 70, 2.2, '#9ec674', '#86b45a', 1.7);
  cimen(g, 72, UST, '#5f8a3c', ['#ffffff', '#e86a5a', '#f2c060', '#b890e0'], 5);
}

function orman(g, ofs) {
  const ust = -ofs;
  g.fillStyle = dog(g, 0, ust, 0, 80, ['#2e4a2a', '#4a6e3a', '#9ab870', '#cfe0a0']); g.fillRect(0, ust, 240, 80 - ust);
  hale(g, 150, 30, 70, '#fff8d0', 0.45);
  const r = tohum(17);
  // uzak gövdeler (sisli), yakın gövdeler (kayın: düz gri-gümüş kabuk)
  for (const [k, renk, kal] of [[0.55, '#8a9a80', 4], [1, '#7d8478', 7]]) {
    for (let i = 0; i < (k < 1 ? 11 : 6); i++) {
      const x = (i + r() * 0.6) * (k < 1 ? 23 : 44) - 6, w = kal + r() * kal * 0.6, alt = k < 1 ? 70 : 76;
      g.fillStyle = dog(g, x, 0, x + w, 0, [ton(renk, 0.2), renk, ton(renk, -0.3)]); g.fillRect(x, ust, w, alt - ust);
      if (k === 1) for (let j = 0; j < 6; j++) { const yy = ust + r() * (alt - ust); cizgi(g, x + 1, yy, x + w - 1, yy + 0.6, 'rgba(60,60,50,0.35)', 0.4); }
      g.fillStyle = 'rgba(40,60,30,0.25)'; g.fillRect(x + w * 0.65, ust, w * 0.35, alt - ust);
    }
    g.fillStyle = `rgba(190,220,160,${k < 1 ? 0.35 : 0.12})`; g.fillRect(0, ust, 240, 80 - ust);   // sis
  }
  // yaprak örtüsü (üstte, şeridi kaplar)
  for (let i = 0; i < 26; i++) { const x = r() * 250 - 5, y = ust + r() * Math.min(26, ofs * 0.5 + 10); elips(g, x, y, 14 + r() * 12, 7 + r() * 5); g.fillStyle = ['#2e5a2a', '#3a6a32', '#4a7a3a'][i % 3]; g.fill(); }
  // ışık huzmeleri
  g.save(); g.globalCompositeOperation = 'lighter';
  for (const [x, w] of [[120, 14], [160, 9], [196, 18], [70, 8]]) {
    g.beginPath(); g.moveTo(x, ust); g.lineTo(x + w, ust); g.lineTo(x + w - 46, UST); g.lineTo(x - 30, UST); g.closePath();
    g.fillStyle = dog(g, 0, ust, 0, UST, ['rgba(255,250,200,0.16)', 'rgba(255,250,200,0.05)', 'rgba(255,250,200,0)']); g.fill();
  }
  g.restore();
  tepeler(g, 74, 1.4, '#7aa050', '#5e8a3e', 0.9);
  // eğrelti
  for (const [x, y, s] of [[8, 82, 1], [232, 86, 1.1], [120, 78, 0.7], [210, 120, 0.9], [14, 128, 1]]) {
    for (let a = -1.2; a <= 1.2; a += 0.4) { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.sin(a) * 6 * s, y - 5 * s, x + Math.sin(a) * 10 * s, y - 3 * s + Math.abs(a) * 4 * s); g.strokeStyle = '#3a6a2a'; g.lineWidth = 1.1 * s; g.stroke(); }
  }
  cimen(g, 76, UST, '#3e6a2a', ['#ffffff', '#f2c060'], 11);
}

function kaya(g, ofs) {
  const ust = -ofs;
  g.fillStyle = dog(g, 0, ust, 0, 66, ['#6a9ac8', '#b8cce0', '#f6dcb0', '#f4c890']); g.fillRect(0, ust, 240, 66 - ust);
  hale(g, 40, Math.min(20, ust + 28), 50, '#fff0c8', 0.5);
  if (ofs > 30) bulut(g, 160, ust + ofs * 0.45, 46, 0.7);
  bulut(g, 120, 22, 34, 0.55);
  // uzak kızıl masa dağları
  const masa = (y0, renk, sd) => {
    const r = tohum(sd); g.beginPath(); g.moveTo(-2, 70); let x = -2;
    while (x < 244) { const h = 6 + r() * 20, w = 14 + r() * 26; g.lineTo(x + 2, y0 + 30 - h); g.lineTo(x + w - 2, y0 + 30 - h - r() * 2); g.lineTo(x + w, y0 + 30 - h * 0.3); x += w; }
    g.lineTo(244, 70); g.closePath(); g.fillStyle = dog(g, 0, y0, 0, 70, [ton(renk, 0.15), renk]); g.fill();
    g.save(); g.clip(); for (let yy = y0; yy < 70; yy += 4) cizgi(g, -2, yy, 244, yy + 1, 'rgba(120,40,20,0.18)', 0.6); g.restore();   // katman çizgileri
  };
  masa(22, '#d4906a', 21); masa(36, '#b8603e', 33);
  tepeler(g, 66, 2, '#d8a070', '#c4865a', 0.3);
  // yakın kaya yarı (sol üst ve sağ)
  egri(g, [-6, 40, 6, 24, 18, 30, 24, 60, 30, 90, -6, 96]); boya(g, dog(g, -6, 0, 30, 0, ['#9a4a2e', '#c06a42', '#8a3e26']), OL, 0.5);
  egri(g, [240, 30, 228, 40, 222, 70, 226, 100, 246, 104]); boya(g, dog(g, 220, 0, 246, 0, ['#c06a42', '#8a3e26']), OL, 0.5);
  const r = tohum(41);
  for (let i = 0; i < 40; i++) { const x = r() * 240, y = 72 + r() * (UST - 72); elips(g, x, y, 0.8 + r() * 1.4, 0.5 + r() * 0.6); g.fillStyle = r() < 0.5 ? '#a85a38' : '#e0aa7a'; g.fill(); }
  // kuru ot
  for (const [x, y] of [[30, 108], [214, 126], [120, 74], [96, 140]]) for (let a = -0.6; a <= 0.6; a += 0.3) cizgi(g, x, y, x + Math.sin(a) * 5, y - 5 + Math.abs(a) * 2, '#c8a050', 0.6);
}

function ic(g, ofs) {
  const ust = -ofs;
  // keçe duvar
  g.fillStyle = dog(g, 0, ust, 0, 80, ['#5a3a20', '#a8784a', '#e0c08a']); g.fillRect(0, ust, 240, 80 - ust);
  // kerege (çapraz kafes)
  g.save(); g.beginPath(); g.rect(0, Math.max(ust, 14), 240, 80 - Math.max(ust, 14)); g.clip();
  for (let x = -100; x < 340; x += 12) { cizgi(g, x, 14, x + 66, 80, 'rgba(120,70,30,0.55)', 1.2); cizgi(g, x, 80, x + 66, 14, 'rgba(120,70,30,0.55)', 1.2); }
  for (let x = -100; x < 340; x += 12) { for (let k = 0; k < 6; k++) { const yy = 14 + k * 11 + 5.5; daire(g, x + (yy - 14) * 66 / 66 + 0.0, yy, 0.6); g.fillStyle = 'rgba(70,40,20,0.6)'; g.fill(); } }
  g.restore();
  // üstte uyk (çatı sırıkları) ve tündük ışığı
  if (ofs > 8) {
    g.fillStyle = dog(g, 0, ust, 0, 14, ['#3a2414', '#6a4424']); g.fillRect(0, ust, 240, 14 - ust);
    for (let i = -6; i <= 6; i++) cizgi(g, 120 + i * 4, ust - 2, 120 + i * 30, 16, '#b07a44', 1.4);
    hale(g, 120, ust + 6, 60, '#fff0c0', 0.4);
    // tündük: çatının ortasındaki ışık halkası ve çaprazı
    daire(g, 120, ust + 2, 15); boya(g, dai(g, 120, ust + 2, 2, 15, ['#fffbe8', '#fff0c0', '#e8c890']), '#5a3a1c', 1.6);
    for (const a of [0.6, 1.2, 1.94, 2.54]) cizgi(g, 120 + Math.cos(a) * 15, ust + 2 + Math.sin(a) * 15, 120 - Math.cos(a) * 15, ust + 2 - Math.sin(a) * 15, '#8a5a2a', 1.1);
  }
  // duvar halısı ve şerit
  g.fillStyle = '#9a2a20'; g.fillRect(0, 14, 240, 3); g.fillStyle = '#f2c060'; for (let x = 2; x < 240; x += 8) { g.beginPath(); g.moveTo(x, 15.5); g.lineTo(x + 2, 14.2); g.lineTo(x + 4, 15.5); g.lineTo(x + 2, 16.8); g.closePath(); g.fill(); }
  // asılı kandil ışığı
  hale(g, 30, 34, 40, '#ffd890', 0.5); cizgi(g, 30, 14, 30, 30, '#4a3020', 0.6);
  elips(g, 30, 32, 3.4, 2.2); boya(g, dog(g, 0, 30, 0, 34, ['#e8b040', '#a87020']), OL, 0.45); daire(g, 30, 29.4, 1.1); g.fillStyle = '#fff4c0'; g.fill();
  // taban: keçe/ahşap
  g.fillStyle = dog(g, 0, 78, 0, UST, ['#b88a58', '#8a6038']); g.fillRect(0, 78, 240, UST - 78);
  for (let y = 84; y < UST; y += 9) cizgi(g, 0, y, 240, y, 'rgba(70,40,20,0.25)', 0.5);
  elips(g, 120, 79, 140, 4); g.fillStyle = 'rgba(40,20,8,0.3)'; g.fill();   // duvar dibi gölgesi
}

function magara(g, ofs) {
  const ust = -ofs;
  g.fillStyle = dog(g, 0, ust, 0, UST, ['#1a1a20', '#33333c', '#4a4850']); g.fillRect(0, ust, 240, UST - ust);
  const r = tohum(7);
  for (let i = 0; i < 30; i++) { const x = r() * 240, y = ust + r() * (80 - ust); elips(g, x, y, 8 + r() * 18, 5 + r() * 8, r()); g.fillStyle = `rgba(${90 + r() * 30},${90 + r() * 30},${100 + r() * 30},0.25)`; g.fill(); }
  for (let i = 0; i < 9; i++) { const x = 10 + i * 27 + r() * 8; g.beginPath(); g.moveTo(x - 4, ust); g.lineTo(x, ust + 10 + r() * 14); g.lineTo(x + 4, ust); g.closePath(); g.fillStyle = '#2a2a32'; g.fill(); }   // sarkıt
  hale(g, 220, 40, 60, '#ff9a40', 0.4); hale(g, 220, 40, 14, '#ffd080', 0.6);   // meşale
  cizgi(g, 220, 44, 222, 58, '#5a3a1c', 1.6);
  tepeler(g, 76, 2.5, '#55545c', '#3e3d44', 1.1);
}

const BOLGE = { bozkir: (g, o) => bozkir(g, o), kiyi: (g, o) => bozkir(g, o, true), orman, kaya, ic, magara };
const BASAMAK = { bozkir: 'cim', kiyi: 'kiyi', orman: 'orman', kaya: 'kaya', ic: 'kilim', magara: 'magara' };

const onbellek = new Map();
function katman(bolge, ofs) {
  const S = NET.S, k = `${bolge}|${ofs}|${S.toFixed(3)}`;
  let c = onbellek.get(k);
  if (c) return c;
  if (onbellek.size > 8) onbellek.clear();
  c = document.createElement('canvas');
  c.width = Math.ceil(240 * S); c.height = Math.ceil((UST + ofs) * S);
  const g = c.getContext('2d');
  g.setTransform(S, 0, 0, S, 0, ofs * S);
  g.lineJoin = 'round'; g.lineCap = 'round';
  try {
    (BOLGE[bolge] || BOLGE.bozkir)(g, ofs);
    basamak(g, 178, 84, 50, 11, BASAMAK[bolge]);
    basamak(g, 62, 160, 58, 12, BASAMAK[bolge]);
  } catch (e) { console.error('savaş zemini', e); }
  onbellek.set(k, c);
  return c;
}

// Haritadan bölge seçimi
export function savasBolgesi(h, ad = '') {
  if (!h) return 'bozkir';
  if (h.magara || h.kenar === 'W') return 'magara';
  if (h.ic) return 'ic';
  if (/orman/i.test(ad) || /ORMAN/.test(h.ad || '')) return 'orman';
  if (h.kenar === '^') return 'kaya';
  if (h.kenar === '~') return 'kiyi';
  return 'bozkir';
}

// Savaşın ciz()'i içinde çağrılır (motor alta hizalı çizerken ctx ofs kadar aşağı kaydırılmış olur)
export function savasZemini(ctx, bolge, ofs, kare) {
  const c = katman(bolge, ofs);
  const eski = ctx.imageSmoothingEnabled;
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(c, 0, -ofs, 240, UST + ofs);
  // canlı katman: süzülen zerreler (polen, toz, yaprak, kandil tozu)
  const Z = { bozkir: ['255,255,240', 0.5], kiyi: ['255,255,255', 0.5], orman: ['255,248,190', 0.8], kaya: ['250,220,180', 0.5], ic: ['255,226,160', 0.6], magara: ['255,170,90', 0.7] }[bolge] || ['255,255,240', 0.5];
  for (let i = 0; i < 14; i++) {
    const t = kare * (0.15 + (i % 5) * 0.04) + i * 97;
    const x = (i * 53 + t * 0.6) % 250 - 5, y = -ofs + ((i * 71 + Math.sin(t / 40 + i) * 12 + t * 0.15) % (UST + ofs - 30)) + 4;
    const a = Z[1] * (0.4 + 0.6 * Math.abs(Math.sin(t / 30 + i)));
    ctx.fillStyle = `rgba(${Z[0]},${a.toFixed(3)})`;
    ctx.beginPath(); ctx.arc(x, y, bolge === 'orman' && i % 3 === 0 ? 0.9 : 0.6, 0, 6.2832); ctx.fill();
  }
  if (bolge === 'orman') {   // düşen yaprak
    for (let i = 0; i < 3; i++) {
      const t = (kare * 0.35 + i * 120) % (UST + ofs + 20), x = 40 + i * 80 + Math.sin(t / 18 + i) * 14, y = -ofs - 10 + t;
      ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t / 10 + i) * 1.2);
      ctx.fillStyle = ['#c88a3a', '#d8b050', '#a8642a'][i]; ctx.beginPath(); ctx.ellipse(0, 0, 1.8, 0.8, 0, 0, 6.2832); ctx.fill(); ctx.restore();
    }
  }
  ctx.imageSmoothingEnabled = eski;
}
