// Netlik (yüksek çözünürlük) — Mr. Anduv! görsel kalite tabanı, Kasım 2026 (Kurt Yolu `src/netlik.js` ile aynı fikir).
// Klasik motor 240×GH "mantıksal" pikselde çizer. Eskiden tuval 3 kat (720 px) üretilip CSS ile büyütülüyordu; telefonda
// yazılar ve çizimler bulanık/kaba görünüyordu. Şimdi tuval, ekrandaki GERÇEK piksel sayısında (CSS genişliği × dpr)
// kurulur, bütün çizim bir ölçek dönüşümüyle (S) yapılır: oyun mantığı, koordinatlar, çarpışma hiç değişmez.
//
// Yüksek çözünürlüklü doku (hdKalip): eski piksel kalıbı (ör. 12×16 tuval) aynen yerinde kalır, ölçüsü (width/height)
// oyunun her yerinde kullanılmaya devam eder. Yanına `__hd` olarak DR katı büyük bir vektör çizimi asılır; drawImage
// yaması kalıp çizilirken onu yumuşatmayla (LINEAR) çizer. Böylece kalıbın anahtarı ve mantıksal ölçüsü aynı kalır.

export const DR = 6;   // HD dokunun mantıksal piksel başına gerçek pikseli (savaş ekranındaki büyütmelere de yetsin)

export const NET = { S: 3 };   // tuvalin mantıksal piksel başına gerçek pikseli (motor her boyutlanmada günceller)

// Tuvali ekrandaki gerçek ölçüsüne göre kur; ölçek döndürür
export function tuvalBoyutla(el, gw, gh) {
  const dpr = window.devicePixelRatio || 1;
  const r = el.getBoundingClientRect();
  const cssW = r.width > 10 ? r.width : Math.min(innerWidth, 720);
  const S = Math.max(1, Math.min(6, (cssW * dpr) / gw));
  const w = Math.round(gw * S), h = Math.round(gh * S);
  if (el.width !== w) el.width = w;
  if (el.height !== h) el.height = h;
  NET.S = w / gw;
  return NET.S;
}

// ---- HD kayıt defteri: anahtar → (g, w, h) çizici. Çizici mantıksal ölçüde, kalıbın kendi kutusunda çizer. ----
const HD = new Map();
export function hdKaydet(anahtar, ciz) { HD.set(anahtar, ciz); }
export function hdVar(anahtar) { return HD.has(anahtar); }

// Bir piksel kalıbına HD çizimini as (kalip() üretirken çağırır)
export function hdAs(c, anahtar, ayna = false) {
  const ciz = HD.get(anahtar);
  if (!ciz) return c;
  const w = c.width, h = c.height;
  const hd = document.createElement('canvas');
  hd.width = Math.ceil(w * DR); hd.height = Math.ceil(h * DR);
  const g = hd.getContext('2d');
  g.setTransform(DR, 0, 0, DR, 0, 0);
  if (ayna) { g.translate(w, 0); g.scale(-1, 1); }
  g.lineJoin = 'round'; g.lineCap = 'round';
  try { ciz(g, w, h); c.__hd = hd; } catch (e) { console.error('HD çizim hatası', anahtar, e); }
  return c;
}

// drawImage yaması: __hd taşıyan kalıp, kendi yerine yüksek çözünürlüklü çizimiyle ve yumuşatmayla çizilir.
// 3, 5 ve 9 bağımsız değişkenli biçimlerin hepsi desteklenir (kaynak dikdörtgeni DR ile çarpılır).
let yamali = false;
export function netlikKur() {
  if (yamali) return; yamali = true;
  const P = CanvasRenderingContext2D.prototype, asil = P.drawImage;
  P.drawImage = function (im, a, b, c, d, e, f, g, h) {
    const hd = im && im.__hd;
    if (!hd) return asil.apply(this, arguments);
    const n = arguments.length, eski = this.imageSmoothingEnabled;
    this.imageSmoothingEnabled = true;
    try { this.imageSmoothingQuality = 'high'; } catch (x) { /* */ }
    if (n === 3) {
      // karolar yan yana dizilir: yumuşatmalı kenarlarda ince dikiş görünmesin diye bir gerçek piksel taşır
      const t = im.__tasma ? 1.1 / NET.S : 0;
      asil.call(this, hd, a, b, im.width + t, im.height + t);
    }
    else if (n === 5) asil.call(this, hd, a, b, c, d);
    else asil.call(this, hd, a * DR, b * DR, c * DR, d * DR, e, f, g, h);
    this.imageSmoothingEnabled = eski;
  };
}
