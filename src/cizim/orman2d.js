// Tamga Yolu 2D — Kayın Ormanı yabanileri HD (Çizim planı B0d): İpekçik, Koza, Van Kedisi, Baykuşçuk, Ateş Böceği.
// (İye ve Sülün dusman2d.js'te.) Kutular eski piksel kalıbının 3 katı; yön eski kalıpla aynı (savaşta yoldaş aynalanır).
import { OL, ton, daire, elips, kapsul, cokgen, egri, boya, dog, dai, cizgi, goz, yerGolgesi } from './kalem.js';
import { hdKaydet } from '../netlik.js';

const govdeBoya = (g, x0, x1, c) => dog(g, x0, 0, x1, 0, [ton(c, 0.18), c, ton(c, -0.25)]);
const rgb = (h) => `${parseInt(h.slice(1, 3), 16)},${parseInt(h.slice(3, 5), 16)},${parseInt(h.slice(5, 7), 16)}`;
// Hale: aynı rengin saydamına söner (rgba(0,0,0,0)'a sönen degrade gri hale yapar — GELISIM G42)
const hale = (g, x, y, r, renk, a = 0.55) => { daire(g, x, y, r); g.fillStyle = dai(g, x, y, 0, r, [`rgba(${rgb(renk)},${a})`, `rgba(${rgb(renk)},${a * 0.35})`, `rgba(${rgb(renk)},0)`]); g.fill(); };

/* İpekçik — 36×24, sağa bakar: boğumlu yeşil tırtıl, dut yaprağının üstünde, baş sağda */
export function ipekcik(g) {
  const V = '#77a64f', v = '#4e7d3a';
  yerGolgesi(g, 17, 22.4, 15, 1.3, 0.25);
  // dut yaprağı (altta)
  egri(g, [2, 20.6, 8, 17.6, 18, 17, 28, 17.4, 34.6, 19.8, 28, 22.6, 18, 23.2, 8, 22.8]); boya(g, dog(g, 0, 17, 0, 23, ['#5a8f3a', '#3f6b2a']), OL, 0.45);
  cizgi(g, 3, 20.6, 33.4, 19.8, 'rgba(200,230,150,0.6)', 0.35);
  for (const x of [9, 15, 21, 27]) { cizgi(g, x, 20.4, x + 2.6, 18, 'rgba(200,230,150,0.45)', 0.28); cizgi(g, x, 20.4, x + 2.6, 22.4, 'rgba(200,230,150,0.45)', 0.28); }
  // ayakçıklar
  for (const x of [6.6, 10.6, 14.6, 18.6, 22.6, 26.6]) { elips(g, x, 18.2, 1.1, 0.9); boya(g, '#f6d37a', OL, 0.35); }
  // boğumlar: arkadan öne, hafif kambur (tırtıl yürüyüşü)
  const B = [[5, 14, 3.6], [9, 12.6, 4], [13, 11.4, 4.3], [17, 11.2, 4.4], [21, 12, 4.3], [25, 12.8, 4.1]];
  for (const [x, y, r] of B) {
    elips(g, x, y + 1.6, r, r * 1.05); boya(g, dai(g, x - 1.2, y - 0.6, 0.4, r * 1.3, [ton(V, 0.35), V, v]), OL, 0.5);
    elips(g, x - 1, y - 0.4, r * 0.45, r * 0.25, -0.3); g.fillStyle = 'rgba(240,255,220,0.5)'; g.fill();
    daire(g, x + 0.6, y + 2.6, 0.75); g.fillStyle = '#2f5a24'; g.fill();          // nefes beneği
  }
  // sırt dikencikleri (yumuşak)
  for (const [x, y, r] of B) { g.beginPath(); g.moveTo(x - 0.6, y - r + 1.8); g.quadraticCurveTo(x - 0.2, y - r - 0.6, x + 0.8, y - r + 0.4); g.strokeStyle = v; g.lineWidth = 0.7; g.stroke(); }
  // baş (sağda)
  daire(g, 30, 12.4, 4.6); boya(g, dai(g, 28.8, 10.8, 0.4, 5.6, [ton(V, 0.4), V, v]), OL, 0.55);
  elips(g, 30.6, 15, 2.6, 1.4); g.fillStyle = ton(V, 0.35); g.fill();
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(29.4 + s * 1.4, 8.4); g.quadraticCurveTo(29 + s * 2.2, 5.4, 30.4 + s * 3, 4.6); g.strokeStyle = OL; g.lineWidth = 0.55; g.stroke(); daire(g, 30.4 + s * 3, 4.6, 0.65); g.fillStyle = '#f6d37a'; g.fill(); }
  goz(g, 31.2, 11.6, 1.45, '#1a120a', 1);
  g.beginPath(); g.moveTo(31.4, 14.6); g.quadraticCurveTo(32.8, 15.6, 33.8, 14.2); g.strokeStyle = '#2f5a24'; g.lineWidth = 0.45; g.stroke();
  elips(g, 28.4, 14.2, 0.9, 0.55); g.fillStyle = 'rgba(240,120,120,0.45)'; g.fill();  // yanak
  // ağzından süzülen ipek ipliği
  g.beginPath(); g.moveTo(33.6, 15); g.bezierCurveTo(35.4, 16.4, 34.4, 18.6, 35.2, 20); g.strokeStyle = 'rgba(255,255,250,0.85)'; g.lineWidth = 0.3; g.stroke();
}

/* Koza — 24×33, önden: ipek ipliğinden sarılmış ak koza, dala ince iple asılı, aralıktan bakan gözler */
export function koza(g) {
  const cx = 12, W = '#e9e6dc';
  yerGolgesi(g, cx, 31.8, 7, 1.1, 0.2);
  hale(g, cx, 17, 12, '#fff6dc', 0.35);
  // asıldığı ipek iplikleri
  for (const d of [-1.4, 0, 1.4]) cizgi(g, cx + d * 0.4, 0, cx + d, 4.4, 'rgba(240,236,224,0.9)', 0.4);
  // gövde
  egri(g, [cx, 3.2, cx + 5.6, 5.4, cx + 8.4, 12, cx + 8.6, 19, cx + 7, 26, cx + 3.6, 30.4, cx, 31.2, cx - 3.6, 30.4, cx - 7, 26, cx - 8.6, 19, cx - 8.4, 12, cx - 5.6, 5.4]);
  boya(g, dai(g, cx - 3, 11, 1, 18, ['#ffffff', W, '#bfb8a6']), OL, 0.6);
  g.save(); egri(g, [cx, 3.2, cx + 5.6, 5.4, cx + 8.4, 12, cx + 8.6, 19, cx + 7, 26, cx + 3.6, 30.4, cx, 31.2, cx - 3.6, 30.4, cx - 7, 26, cx - 8.6, 19, cx - 8.4, 12, cx - 5.6, 5.4]); g.clip();
  // sarılı iplik: çapraz eğri sıralar
  for (let i = -8; i < 16; i++) {
    const y = 2 + i * 2.1; g.beginPath(); g.moveTo(cx - 10, y); g.quadraticCurveTo(cx, y + 4.6, cx + 10, y + 1.2);
    g.strokeStyle = i % 2 ? 'rgba(169,195,216,0.55)' : 'rgba(255,255,255,0.7)'; g.lineWidth = i % 2 ? 0.45 : 0.35; g.stroke();
  }
  for (let i = -4; i < 12; i++) { const y = i * 2.8; g.beginPath(); g.moveTo(cx + 10, y); g.quadraticCurveTo(cx, y + 5, cx - 10, y + 2.4); g.strokeStyle = 'rgba(150,140,120,0.22)'; g.lineWidth = 0.35; g.stroke(); }
  // yan gölge ve ışık
  elips(g, cx + 6, 20, 3.6, 11); g.fillStyle = 'rgba(120,110,90,0.18)'; g.fill();
  elips(g, cx - 4, 10.6, 2, 4.6, 0.2); g.fillStyle = 'rgba(255,255,255,0.55)'; g.fill();
  g.restore();
  // göz aralığı (iplikler aralanmış, içinden bakan gözler)
  egri(g, [cx - 6.4, 16, cx - 2.4, 13, cx + 2.4, 13, cx + 6.4, 16, cx + 2.4, 19.2, cx - 2.4, 19.2]); boya(g, dog(g, 0, 13, 0, 19.2, ['#2a1e14', '#5a4030']), OL, 0.45);
  goz(g, cx - 2.5, 16.1, 1.85, '#5a7a2a', 0.5); goz(g, cx + 2.5, 16.1, 1.85, '#5a7a2a', -0.5);
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 6.6, 15.4); g.quadraticCurveTo(cx + s * 1, 11.6, cx - s * 4.4, 13.4); g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 0.5; g.stroke(); }
  // uçuşan ipek tozu
  for (const [x, y, r] of [[3, 8, 0.5], [21, 11, 0.45], [2.4, 22, 0.4], [21.6, 25, 0.5], [19, 4, 0.35]]) { daire(g, x, y, r); g.fillStyle = 'rgba(255,252,236,0.9)'; g.fill(); }
}

/* Van Kedisi — 36×33, önden oturan: kar ak post, bir göz gök mavisi öbürü kehribar, kuyruk sağda kızıl halkalı */
export function vankedisi(g) {
  const cx = 16, W = '#f4f1ea', golge = '#cfc8b8', kizil = '#c8803a';
  yerGolgesi(g, 18.5, 31.8, 14, 1.4, 0.28);
  // kuyruk (sağda kıvrık, gür, kızıl halkalı — Van kedisinin imzası)
  g.beginPath(); g.moveTo(23, 29.6); g.bezierCurveTo(31, 31.4, 35.4, 27, 34.4, 20.6); g.quadraticCurveTo(33.6, 18.4, 31.4, 19.4); g.bezierCurveTo(32.4, 24.8, 29, 26.4, 23.4, 25.6); g.closePath();
  boya(g, dog(g, 23, 0, 35, 0, [W, ton(W, -0.06)]));
  g.save(); g.clip(); for (const [x, w] of [[27.6, 1.8], [31.2, 2], [33.8, 3]]) { g.beginPath(); g.moveTo(x, 15); g.lineTo(x + w, 15); g.lineTo(x + w - 1.6, 33); g.lineTo(x - 1.6, 33); g.closePath(); g.fillStyle = kizil; g.fill(); } g.restore();
  g.beginPath(); g.moveTo(23, 29.6); g.bezierCurveTo(31, 31.4, 35.4, 27, 34.4, 20.6); g.quadraticCurveTo(33.6, 18.4, 31.4, 19.4); g.bezierCurveTo(32.4, 24.8, 29, 26.4, 23.4, 25.6); g.closePath(); g.strokeStyle = OL; g.lineWidth = 0.55; g.stroke();
  // gövde
  egri(g, [8, 31, 7, 22, 10, 16.4, 16, 15.2, 22, 16.4, 25, 22, 24, 31, 16, 32]); boya(g, dai(g, 13, 19, 1, 15, ['#ffffff', W, golge]));
  for (const x of [11.8, 20.2]) { elips(g, x, 30, 2.9, 1.9); boya(g, W, OL, 0.45); for (const d of [-1, 0, 1]) cizgi(g, x + d * 1.1, 29.4, x + d * 1.1, 30.6, 'rgba(150,140,120,0.7)', 0.3); }
  for (const [x, y] of [[10, 20], [21.6, 20], [11, 24.6], [20.8, 24.6]]) { g.beginPath(); g.arc(x, y, 1.6, 0.6, 2.6); g.strokeStyle = 'rgba(170,160,140,0.55)'; g.lineWidth = 0.4; g.stroke(); }   // tüy kabarıklığı
  // kulaklar (içi pembe, uçta tüy püskülü)
  for (const s of [-1, 1]) {
    g.beginPath(); g.moveTo(cx + s * 2.6, 4.6); g.lineTo(cx + s * 7.6, 0.6); g.lineTo(cx + s * 7.8, 7.6); g.closePath(); boya(g, govdeBoya(g, cx - 8, cx + 8, W), OL, 0.5);
    cokgen(g, [cx + s * 4, 4.8, cx + s * 6.8, 2.4, cx + s * 6.9, 6.4]); g.fillStyle = '#eaa8a8'; g.fill();
    cizgi(g, cx + s * 7.6, 0.8, cx + s * 8, 0.2, 'rgba(255,255,255,0.9)', 0.35);
  }
  // baş
  egri(g, [cx - 8, 10.6, cx - 6.6, 3.8, cx, 3, cx + 6.6, 3.8, cx + 8, 10.6, cx + 5, 15.8, cx, 16.6, cx - 5, 15.8]); boya(g, dai(g, cx - 2, 6.4, 0.5, 10.6, ['#ffffff', W, golge]));
  // yanak tüyleri
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 7.6, 11); g.lineTo(cx + s * 8.6, 12.6); g.lineTo(cx + s * 7, 13); g.lineTo(cx + s * 7.6, 14.4); g.lineTo(cx + s * 5.6, 14.6); g.strokeStyle = OL; g.lineWidth = 0.45; g.stroke(); }
  // gözler: sol gök mavisi, sağ kehribar
  for (const [s, ic, dis, hal] of [[-1, '#9ad4ff', '#2f6fb5', '#7fb8e0'], [1, '#ffe08a', '#d08a1a', '#f6c04a']]) {
    hale(g, cx + s * 3.2, 9.2, 2.6, hal, 0.4);
    elips(g, cx + s * 3.2, 9.2, 1.7, 1.6); boya(g, dai(g, cx + s * 3.2, 8.7, 0, 1.7, [ic, dis]), OL, 0.4);
    elips(g, cx + s * 3.2, 9.3, 0.5, 1.3); g.fillStyle = '#0e0a08'; g.fill();
    daire(g, cx + s * 3.2 - 0.5, 8.5, 0.38); g.fillStyle = '#fff'; g.fill();
  }
  cokgen(g, [cx - 0.9, 11.9, cx + 0.9, 11.9, cx, 12.9]); g.fillStyle = '#e07a8a'; g.fill();
  g.beginPath(); g.moveTo(cx, 12.9); g.lineTo(cx, 13.6); g.quadraticCurveTo(cx - 1, 14.4, cx - 1.6, 13.8); g.moveTo(cx, 13.6); g.quadraticCurveTo(cx + 1, 14.4, cx + 1.6, 13.8); g.strokeStyle = '#8a6a5a'; g.lineWidth = 0.4; g.stroke();
  for (const s of [-1, 1]) for (const d of [-0.6, 0.6]) cizgi(g, cx + s * 3, 13.2 + d, cx + s * 7.8, 12.6 + d * 2.2, 'rgba(120,110,100,0.6)', 0.28);
  // alında kızıl leke (Van kedilerinde kulak arası)
  elips(g, cx, 4.6, 2.2, 1.1); g.fillStyle = 'rgba(200,128,58,0.75)'; g.fill();
  // su damlacıkları (göl sever)
  for (const [x, y] of [[3.4, 14], [28.4, 12.6]]) { egri(g, [x, y - 1.6, x + 0.9, y + 0.2, x, y + 1, x - 0.9, y + 0.2]); boya(g, dai(g, x - 0.3, y, 0, 1.3, ['#dff2ff', '#7fb8e0']), 'rgba(47,95,143,0.8)', 0.3); }
}

/* Baykuşçuk — 33×30, önden: boz tüylü yavru baykuş, iri sarı gözler, kulak tüyleri, dala tünemiş */
export function baykuscuk(g) {
  const cx = 16.5, gr = '#8d8d86', Gr = '#b4b2a8';
  yerGolgesi(g, cx, 29.2, 10, 1.2, 0.22);
  // dal
  kapsul(g, 3, 26.6, 30, 26.2, 1.6); boya(g, dog(g, 0, 24.6, 0, 28.4, ['#8a5a2e', '#5a3a20']), OL, 0.5);
  cizgi(g, 6, 26, 12, 25.8, 'rgba(255,220,170,0.4)', 0.35); cizgi(g, 22, 25.8, 28, 25.6, 'rgba(255,220,170,0.4)', 0.35);
  egri(g, [27, 25, 29.6, 22.4, 31.6, 22.2, 30, 24.6]); boya(g, '#5a8f3a', OL, 0.35);   // yaprak
  // gövde
  egri(g, [cx - 9, 16, cx - 9.4, 8.6, cx, 4.6, cx + 9.4, 8.6, cx + 9, 16, cx + 7, 24, cx, 26.4, cx - 7, 24]); boya(g, dai(g, cx - 3, 9, 1, 17, [ton(Gr, 0.2), gr, ton(gr, -0.3)]));
  // kanatlar
  for (const s of [-1, 1]) { egri(g, [cx + s * 6.6, 13, cx + s * 9.6, 15, cx + s * 9.6, 21, cx + s * 7, 24.6, cx + s * 5.6, 19]); boya(g, govdeBoya(g, cx - 10, cx + 10, ton(gr, -0.12)), OL, 0.45);
    for (const y of [17, 19.6, 22]) { g.beginPath(); g.arc(cx + s * 8, y, 1.2, s > 0 ? 1.6 : 0, s > 0 ? 3.6 : 1.6); g.strokeStyle = 'rgba(40,36,30,0.4)'; g.lineWidth = 0.35; g.stroke(); } }
  // ak göğüs, ok başı benekler
  egri(g, [cx - 4.6, 17, cx, 14.6, cx + 4.6, 17, cx + 4.2, 23, cx, 25.4, cx - 4.2, 23]); boya(g, dog(g, 0, 14.6, 0, 25.4, ['#f4f1ea', '#d8d2c2']), null);
  for (const [x, y] of [[-2, 18], [2, 18], [0, 20.4], [-2.2, 22.6], [2.2, 22.6]]) { g.beginPath(); g.moveTo(cx + x - 0.8, y - 0.4); g.lineTo(cx + x, y + 0.6); g.lineTo(cx + x + 0.8, y - 0.4); g.strokeStyle = '#5c5b56'; g.lineWidth = 0.45; g.stroke(); }
  // kulak tüyleri
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 3.4, 5.6); g.quadraticCurveTo(cx + s * 7, 0.6, cx + s * 8.6, 0.8); g.quadraticCurveTo(cx + s * 8.4, 4.4, cx + s * 7.6, 7.6); g.closePath(); boya(g, dog(g, 0, 0.8, 0, 7.6, [ton(gr, -0.25), gr]), OL, 0.45); }
  // yüz diskleri
  for (const s of [-1, 1]) {
    daire(g, cx + s * 3.6, 10.6, 3.8); boya(g, dai(g, cx + s * 3.6, 10.6, 1, 3.8, ['#f4f1ea', Gr, ton(gr, -0.1)]), 'rgba(30,19,11,0.55)', 0.4);
    hale(g, cx + s * 3.6, 10.6, 3.4, '#f6d37a', 0.3);
    daire(g, cx + s * 3.6, 10.6, 2.3); boya(g, dai(g, cx + s * 3.6, 10, 0, 2.3, ['#fff2a8', '#f6c04a', '#c88a1a']), OL, 0.45);
    daire(g, cx + s * 3.6 + s * 0.2, 10.8, 1.2); g.fillStyle = '#0e0a08'; g.fill();
    daire(g, cx + s * 3.6 - 0.5, 10, 0.45); g.fillStyle = '#fff'; g.fill();
    g.beginPath(); g.moveTo(cx + s * 1, 7.4); g.quadraticCurveTo(cx + s * 3.6, 6, cx + s * 6.6, 7.6); g.strokeStyle = ton(gr, -0.45); g.lineWidth = 0.7; g.stroke();   // kaş
  }
  // gaga (tunç)
  cokgen(g, [cx - 1.2, 12.6, cx + 1.2, 12.6, cx, 15.6]); boya(g, dog(g, 0, 12.6, 0, 15.6, ['#e0c070', '#8a6a2a']), OL, 0.4);
  // pençeler
  for (const s of [-1, 1]) for (const d of [-0.9, 0, 0.9]) { g.beginPath(); g.moveTo(cx + s * 2.6 + d, 24.4); g.quadraticCurveTo(cx + s * 2.6 + d * 1.4, 26.2, cx + s * 2.6 + d * 1.6, 27); g.strokeStyle = '#c9a24a'; g.lineWidth = 0.75; g.stroke(); }
}

/* Ateş Böceği — 30×30, sırttan: kızıl boyunluk, açık kanat kınları, karnında yanan fener, etrafta ışık zerreleri */
export function atesbocegi(g) {
  const cx = 15, kin = '#3a2a1c', isik = '#f6d37a';
  yerGolgesi(g, cx, 28.8, 7, 1.1, 0.2);
  hale(g, cx, 22, 11, '#f6e27a', 0.55);
  // saydam uçuş kanatları (arkada)
  for (const s of [-1, 1]) { elips(g, cx + s * 7.4, 10.6, 6, 3.2, s * -0.55); boya(g, 'rgba(230,235,245,0.45)', 'rgba(30,19,11,0.6)', 0.4);
    g.beginPath(); g.moveTo(cx + s * 2.6, 11); g.quadraticCurveTo(cx + s * 7, 9, cx + s * 12, 8.2); g.strokeStyle = 'rgba(80,90,110,0.45)'; g.lineWidth = 0.3; g.stroke(); }
  // bacaklar
  for (const [y, a] of [[11.6, -0.6], [14.6, 0], [17.4, 0.6]]) for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * 3, y); g.quadraticCurveTo(cx + s * 5.6, y + a, cx + s * 6.6, y + 2 + a * 2); g.strokeStyle = OL; g.lineWidth = 0.7; g.stroke(); }
  // yanan karın (fener)
  elips(g, cx, 21.8, 4, 5.2); boya(g, dai(g, cx, 22.6, 0.3, 5.6, ['#ffffe0', '#fff08a', isik, '#d8a030']), OL, 0.5);
  for (const y of [19.6, 22, 24.4]) { g.beginPath(); g.moveTo(cx - 3.6, y); g.quadraticCurveTo(cx, y + 1, cx + 3.6, y); g.strokeStyle = 'rgba(200,140,30,0.55)'; g.lineWidth = 0.35; g.stroke(); }
  elips(g, cx - 1.4, 20.6, 1.2, 0.7, -0.4); g.fillStyle = 'rgba(255,255,255,0.8)'; g.fill();
  // kanat kınları (koyu, hafif açık)
  for (const s of [-1, 1]) { egri(g, [cx + s * 0.4, 9.4, cx + s * 4, 9.6, cx + s * 5, 14, cx + s * 4.4, 19.4, cx + s * 2.2, 20.4, cx + s * 0.8, 15]); boya(g, govdeBoya(g, cx - 5, cx + 5, kin), OL, 0.5);
    cizgi(g, cx + s * 2.2, 10.6, cx + s * 3.2, 18.4, 'rgba(255,220,160,0.3)', 0.4);
    cizgi(g, cx + s * 4.4, 11, cx + s * 4.4, 17, 'rgba(240,200,120,0.55)', 0.35); }   // kın kenarındaki sarı şerit
  // boyunluk (kızıl kalkan) ve baş
  egri(g, [cx - 4, 9.6, cx - 3.4, 6.4, cx, 5.4, cx + 3.4, 6.4, cx + 4, 9.6, cx, 10.4]); boya(g, dai(g, cx - 1, 7, 0.3, 4.6, ['#f08a5a', '#c94a35', '#7a2020']), OL, 0.5);
  daire(g, cx - 1.2, 7.6, 0.8); g.fillStyle = 'rgba(30,18,10,0.6)'; g.fill(); daire(g, cx + 1.2, 7.6, 0.8); g.fill();
  daire(g, cx, 4.6, 2.2); boya(g, dai(g, cx - 0.6, 4, 0.2, 2.4, ['#4a3a2a', '#1a120a']), OL, 0.4);
  for (const s of [-1, 1]) { goz(g, cx + s * 1.2, 4.4, 0.75, '#1a120a'); g.beginPath(); g.moveTo(cx + s * 0.8, 2.8); g.quadraticCurveTo(cx + s * 2.6, 0.4, cx + s * 4.8, 1); g.strokeStyle = OL; g.lineWidth = 0.5; g.stroke(); daire(g, cx + s * 4.8, 1, 0.5); g.fillStyle = isik; g.fill(); }
  // ışık zerreleri
  for (const [x, y, r] of [[4, 22, 0.8], [26, 20, 0.9], [7, 27, 0.55], [24.4, 27, 0.6], [3, 15, 0.5], [27, 13.6, 0.5]]) { hale(g, x, y, r * 2.6, '#fff08a', 0.6); daire(g, x, y, r * 0.55); g.fillStyle = '#fffbe0'; g.fill(); }
}

const ucte = (ciz) => (g) => { g.scale(1 / 3, 1 / 3); ciz(g); };
const ORMAN = { ipekcik, koza, vankedisi, baykuscuk, atesbocegi };
for (const [id, f] of Object.entries(ORMAN)) hdKaydet('y_' + id, ucte(f));
