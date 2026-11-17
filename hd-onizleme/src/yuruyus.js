// Yürüyüş (PLAN 7c-2): gerçek hayvan adım sıraları (Muybridge'in at/köpek çekimleri).
// Dört ayaklılar yavaşta dört vuruşlu yürür (sol arka, sol ön, sağ arka, sağ ön), hızlanınca tırısa geçer
// (çapraz çiftler birlikte), at sırtında dörtnal (arka çift, sonra ön çift; gövde öne arkaya yaylanır).
// Bacak sırası kit.js'teki gibi: 0 sağ ön, 1 sol ön, 2 sağ arka, 3 sol arka. Bacağı ayrı oynamayan
// türler (kuş, böcek, iye…) yürürken hafifçe yana yalpalar ve sekerek ilerler.
const SIRA = {
  yuruyus: [0.75, 0.25, 0.5, 0],
  tiris: [0.5, 0, 0, 0.5],
  dortnal: [0.57, 0.45, 0.12, 0],
};
const GENLIK = { yuruyus: 0.36, tiris: 0.5, dortnal: 0.72 };
const ZIPLAMA = { yuruyus: 0.018, tiris: 0.04, dortnal: 0.09 };

// model: kit modeli; faz: adım döngüsü (1 = bir tam döngü); gen: 0..1 (durunca söner).
// Dönüş: gövdenin yerden yükselmesi (çağıran position.y'ye ekler).
export function dortAyak(model, faz, yurus, gen) {
  const u = model.userData, iki = Math.PI * 2;
  if (u.ayak && u.ayak.length === 4) {
    const s = SIRA[yurus], A = GENLIK[yurus] * gen;
    u.ayak.forEach((a, i) => { a.rotation.z = Math.sin((faz + s[i]) * iki) * A; });
    if (yurus === 'dortnal') model.rotation.z = Math.sin(faz * iki) * 0.07 * gen; // gövde yaylanır
    // yürüyüşte iki, tırısta iki (her çapraz basışta), dörtnalda bir kez yükselir
    const kat = yurus === 'dortnal' ? 1 : 2;
    return (1 - Math.cos(faz * iki * kat)) * 0.5 * ZIPLAMA[yurus] * gen;
  }
  // bacaksız ya da iki ayaklı: yalpalama + küçük sekme
  model.rotation.x = Math.sin(faz * iki) * 0.09 * gen;
  return Math.abs(Math.sin(faz * iki)) * 0.035 * gen;
}

// İnsan: gövde iki ayağın yere bastığı anda en alçakta, tek ayak üstünde en yüksekte (faz radyan, bacak()'taki gibi).
export const insanZipla = (faz) => (Math.cos(faz * 2) - 1) * 0.5 * 0.032;
