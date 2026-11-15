// Tamga Yolu 2D — ilk yoldaşlar HD (Çizim planı B3'ün ilk parçası): at soyu (Altay, Yelatı, Ahalteke, binek at) ve Atmaca.
// Eski kalıp anahtarları ve ölçüleri aynı: at 14×11 (sağa bakar), Atmaca 12×12 (sağa bakan, tünemiş). Çizim 3 kat kutuda.
import { OL, ton, daire, elips, kutu, kapsul, cokgen, boya, dog, dai, cizgi, goz, yerGolgesi } from './kalem.js';
import { hdKaydet } from '../netlik.js';

/* ---------------- At — kutu 42×33, sağa bakar ---------------- */
export function at(g, govde = '#a0703a', yele = null, nal = '#2a1c12') {
  yele = yele || ton(govde, -0.5);
  const koyu = ton(govde, -0.22);
  yerGolgesi(g, 20, 31.6, 15, 1.6, 0.3);
  // kuyruk
  g.beginPath(); g.moveTo(8.2, 13.2); g.bezierCurveTo(2.4, 14, 1.2, 21, 2.6, 27.6);
  g.quadraticCurveTo(4.6, 24.6, 5.4, 22.6); g.quadraticCurveTo(6, 25.6, 7.6, 27); g.bezierCurveTo(6.8, 21, 8, 17.4, 10.4, 15.6); g.closePath();
  boya(g, dog(g, 0, 13, 0, 28, [ton(yele, 0.25), yele, ton(yele, -0.3)]));
  cizgi(g, 6.6, 15.4, 4, 24.6, ton(yele, 0.35), 0.4);
  // uzaktaki bacaklar (koyu)
  const bacak = (x, renk, ileri = 0) => {
    // üst bacak kalın ve kaslı, incik ince, bilekte eklem
    g.beginPath(); g.moveTo(x - 2.6, 18.4); g.quadraticCurveTo(x - 2.4, 23.4, x + ileri - 1.3, 25.8); g.lineTo(x + ileri + 1.3, 25.8); g.quadraticCurveTo(x + 2.4, 22.4, x + 2.6, 18.4); g.closePath();
    boya(g, dog(g, x - 2.6, 0, x + 2.6, 0, [ton(renk, 0.14), renk, ton(renk, -0.25)]));
    kapsul(g, x + ileri, 25.6, x + ileri, 29.4, 1.1); boya(g, dog(g, x - 1.2, 0, x + 1.2, 0, [ton(renk, 0.1), renk, ton(renk, -0.3)]));
    daire(g, x + ileri, 26, 1.25); boya(g, renk, null);
    kutu(g, x + ileri - 1.7, 29.2, 3.6, 2.2, 0.6); boya(g, dog(g, 0, 29.2, 0, 31.4, [ton(nal, 0.3), nal]), OL, 0.4);
  };
  bacak(14.4, ton(koyu, -0.12), -0.8); bacak(30.6, ton(koyu, -0.12), 0.8);
  // gövde
  elips(g, 19.4, 16.6, 12.6, 6.6); boya(g, dog(g, 0, 10, 0, 23.4, [ton(govde, 0.22), govde, ton(govde, -0.28)]));
  elips(g, 17, 13.6, 7, 1.8); g.fillStyle = 'rgba(255,240,215,0.28)'; g.fill();
  // boyun ve göğüs
  g.beginPath(); g.moveTo(26.2, 12.4); g.quadraticCurveTo(29.6, 6.6, 33.2, 3.4); g.lineTo(37.4, 6.2);
  g.quadraticCurveTo(34.4, 11.4, 33, 18.6); g.quadraticCurveTo(29.4, 21.2, 26.4, 19.6); g.closePath();
  boya(g, dog(g, 26, 0, 37, 0, [ton(govde, 0.15), govde, ton(govde, -0.2)]));
  // baş: alın, uzun burun, yumuşak ağız
  g.beginPath(); g.moveTo(32.4, 3.6); g.quadraticCurveTo(35.6, 0.6, 38, 3.4); g.lineTo(41.2, 9.4);
  g.quadraticCurveTo(41.6, 11.8, 39.4, 12); g.quadraticCurveTo(36.6, 11.8, 35.4, 9.6); g.quadraticCurveTo(33.4, 8.6, 32.4, 3.6); g.closePath();
  boya(g, dai(g, 35.6, 4.2, 0.5, 8, [ton(govde, 0.2), govde, ton(govde, -0.22)]));
  // alında akıtma (beyaz şerit)
  g.beginPath(); g.moveTo(36.4, 2.6); g.quadraticCurveTo(38.6, 6.4, 40.4, 9.8); g.lineTo(39.4, 10.2); g.quadraticCurveTo(37.4, 6.6, 35.8, 3.2); g.closePath(); boya(g, 'rgba(250,246,236,0.92)', null);
  elips(g, 40, 10.4, 0.55, 0.42); g.fillStyle = ton(govde, -0.6); g.fill();   // burun deliği
  cizgi(g, 37.8, 11.6, 40.4, 11.4, ton(govde, -0.5), 0.4);                   // ağız
  // kulaklar
  for (const [x, a] of [[33.6, -0.25], [35.2, 0.1]]) { g.save(); g.translate(x, 2.4); g.rotate(a); cokgen(g, [-1.1, 0.8, 0, -3.4, 1.2, 0.8]); boya(g, a < 0 ? koyu : govde, OL, 0.45); g.restore(); }
  goz(g, 36, 5, 0.95, '#2a1408', 1);
  // yele (boyun boyunca, tırtıklı)
  g.beginPath(); g.moveTo(33.2, 2.2);
  const yeleN = [[31.8, 4.4], [30.8, 5.2], [29.8, 7], [28.8, 7.6], [27.8, 9.6], [26.8, 10.2], [25.8, 12.4]];
  for (const [x, y] of yeleN) g.lineTo(x, y);
  g.quadraticCurveTo(27.6, 11.8, 28.6, 10.4); g.quadraticCurveTo(30.6, 7.8, 32.6, 5.6); g.quadraticCurveTo(34.4, 3.8, 33.2, 2.2); g.closePath();
  boya(g, dog(g, 26, 2, 34, 12, [ton(yele, 0.3), yele]), OL, 0.4);
  cokgen(g, [33.6, 2, 35.4, 1.8, 35, 3.8]); boya(g, yele, null);   // perçem
  // yakındaki bacaklar; kalça ve omuz kası
  bacak(10.2, govde, 0.8); bacak(26.6, govde, -0.6);
  elips(g, 11.2, 16.8, 5, 4.6); boya(g, dai(g, 10, 15, 0.5, 5.4, [ton(govde, 0.2), govde]), null);
  g.beginPath(); g.arc(11.2, 16.8, 5, 0.3, 2.4); g.strokeStyle = ton(govde, -0.35); g.lineWidth = 0.4; g.stroke();
  elips(g, 27.4, 16.4, 3.4, 4.4, -0.2); boya(g, dai(g, 26.6, 15, 0.4, 4.6, [ton(govde, 0.18), govde]), null);
  // yakın bacaklarda ak sekiler (bilek)
  for (const x of [11, 26]) { kutu(g, x - 1.3, 27.8, 2.6, 1.4, 0.5); boya(g, 'rgba(250,246,236,0.9)', null); }
}

/* ---------------- Atmaca — kutu 36×36, sağa bakan, tünemiş ---------------- */
export function atmaca(g, sirt = '#7a5230', gogus = '#f2ece0', cizgiR = '#8a7a66', sari = '#f0c040') {
  yerGolgesi(g, 18, 34.6, 7.5, 1.3, 0.28);
  // kuyruk
  g.beginPath(); g.moveTo(12.6, 25); g.lineTo(9.4, 34); g.quadraticCurveTo(12.6, 35.4, 15.6, 33.8); g.lineTo(17.4, 26.6); g.closePath();
  boya(g, dog(g, 9, 0, 17, 0, [ton(sirt, -0.15), sirt, ton(sirt, 0.1)]));
  for (const y of [28, 30.6, 33]) cizgi(g, 10.6 + (34 - y) * 0.22, y, 15.8 - (34 - y) * 0.1, y - 0.4, ton(sirt, -0.45), 0.6);
  // ayaklar (sarı, pençeli)
  for (const x of [16.4, 20.6]) {
    kapsul(g, x, 27, x, 31.6, 1.05); boya(g, sari, OL, 0.4);
    for (const d of [-1.4, 0, 1.4]) { g.beginPath(); g.moveTo(x, 31.4); g.quadraticCurveTo(x + d * 1.2, 32.4, x + d * 1.5 + 0.4, 33.4); g.strokeStyle = OL; g.lineWidth = 0.75; g.stroke(); }
  }
  // gövde
  elips(g, 18.4, 19.4, 7.8, 9.6, -0.12); boya(g, dog(g, 11, 0, 26, 0, [ton(sirt, -0.1), sirt, ton(sirt, 0.15)]));
  // göğüs: açık zemin, enine çizgiler (atmacanın çizgili göğsü)
  g.save(); elips(g, 20.6, 20.6, 5.4, 8, -0.15); boya(g, dog(g, 0, 12, 0, 29, ['#ffffff', gogus, ton(gogus, -0.12)]), OL, 0.4);
  g.clip();
  for (let y = 14.4; y < 29; y += 1.7) { g.beginPath(); g.moveTo(15.4, y + 0.6); g.quadraticCurveTo(20.6, y - 0.6, 26, y + 0.6); g.strokeStyle = cizgiR; g.lineWidth = 0.5; g.stroke(); }
  g.restore();
  // kanat (yakın taraf, sırtta katlı)
  g.beginPath(); g.moveTo(13.6, 11.6); g.quadraticCurveTo(19.4, 12, 20.4, 18.6); g.quadraticCurveTo(19.8, 25, 15.4, 31); g.quadraticCurveTo(10.6, 25, 10.6, 18.6); g.quadraticCurveTo(10.8, 13.4, 13.6, 11.6); g.closePath();
  boya(g, dog(g, 0, 11, 0, 31, [ton(sirt, 0.12), sirt, ton(sirt, -0.3)]));
  // kanat tüyleri: örtü pulları ve uç tüyleri
  for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(13.4 + i * 2.2, 15.6 + i * 0.5, 1.6, 0.2, Math.PI - 0.2); g.strokeStyle = ton(sirt, 0.32); g.lineWidth = 0.45; g.stroke(); }
  for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(12 + i * 1.8, 20 + i * 0.4); g.quadraticCurveTo(13 + i * 1.3, 26, 14.4 + i * 0.6, 30 - i * 0.6); g.strokeStyle = ton(sirt, -0.42); g.lineWidth = 0.5; g.stroke(); }
  // baş
  daire(g, 21, 9.4, 5.8); boya(g, dai(g, 19.6, 7.6, 0.5, 6.4, [ton(sirt, 0.22), sirt, ton(sirt, -0.22)]));
  // yanak ve boğaz açık
  g.beginPath(); g.moveTo(20.4, 11); g.quadraticCurveTo(25.6, 10, 26.2, 12.4); g.quadraticCurveTo(24.4, 15.6, 19.6, 14.6); g.closePath(); boya(g, gogus, null);
  // kaş çizgisi (koyu), göz (sarı halkalı)
  g.beginPath(); g.moveTo(19.4, 6.8); g.quadraticCurveTo(22.8, 5.6, 25.4, 7.4); g.strokeStyle = ton(sirt, -0.55); g.lineWidth = 0.9; g.stroke();
  daire(g, 23, 8.8, 1.6); boya(g, dai(g, 22.6, 8.4, 0, 1.8, ['#fff3a0', '#f0b020', '#a86a10']), OL, 0.4);
  daire(g, 23.2, 8.9, 0.75); g.fillStyle = '#0d0805'; g.fill();
  daire(g, 22.7, 8.3, 0.35); g.fillStyle = '#ffffff'; g.fill();
  // gaga: sarı ağız derisi, koyu kanca
  g.beginPath(); g.moveTo(25.6, 8.6); g.quadraticCurveTo(28.8, 8.2, 29.6, 11.2); g.quadraticCurveTo(28.8, 12.8, 28.2, 11.6); g.quadraticCurveTo(27.2, 11.6, 25.8, 11.8); g.closePath();
  boya(g, dog(g, 25.6, 8, 29.6, 12, ['#5a5a66', '#2a2a32']), OL, 0.4);
  kutu(g, 25, 8.4, 1.8, 2.8, 0.7); boya(g, sari, OL, 0.35);
}

const ucte = (ciz) => (g) => { g.scale(1 / 3, 1 / 3); ciz(g); };
// at soyu: eski kalıbın renk değişimi (E gövde) korunur
const ATLAR = { aktay: '#c0682e', yelati: '#8a909a', ahalteke: '#e0b050' };
for (const [id, renk] of Object.entries(ATLAR)) hdKaydet('y_' + id, ucte((g) => at(g, renk)));
hdKaydet('binekAt', ucte((g) => at(g, '#a0703a')));
hdKaydet('y_atmaca', ucte((g) => atmaca(g)));
