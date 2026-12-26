#!/usr/bin/env python3
"""Okunurluk denetimi (G154): menülerde, konuşma kutularında, haritada ve DÖVÜŞTE her yazı, gerçekte üstünde durduğu zemine göre ölçülür.
Normal yazı en az 4,5:1, büyük/kalın en az 3:1 (boy, ekranda göründüğü CSS noktasıdır). Aydınlık ve koyu tema (oyunun kendi TEMA ayarı),
Türkçe ve İngilizce, 390x844 ve 844x390 (dokunmatik kumandalı), 1280x800 (klavye). Oyunda gündüz/gece ayrımı yoktur; bütün açık hava haritaları ve altı dövüş bölgesi gezilir.
İki ölçüm vardır:
- TUVAL: oyunun tuvale çizdiği her yazı (fillText). Yazı rengi, kare bittikten sonra harflerin hemen çevresindeki gerçek noktalarla sütun sütun karşılaştırılır.
  Sonradan üstüne kutu gelen sütun sayılmaz; ekranın kendi yazıları (seçenekler, konuşma satırları, "gerek" listesi) ölçülemezse bulgudur.
- JS: sayfa (DOM) yazıları: kumanda, ipucu, Diğer oyunlarımız, web Tam Sürüm penceresi, ortak/ayarlar.js. Gövde emreanduv/denge araclar/testler/kontrast.py ile ortak.
Kullanım: npx vite build && python3 araclar/testler/kontrast.py [dist klasörü]   (KARE=klasör kareleri yazar; BOY=390x844, DIL=tr, TEMA=koyu tek düzen ölçer).
Sorun varsa ya da bir ekran açılmazsa çıkış 1."""
import base64, collections, json, os, re, sys, threading
from concurrent.futures import ThreadPoolExecutor
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright
KOK = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
WWW = os.path.abspath(sys.argv[1]) if len(sys.argv) > 1 else os.path.join(KOK, "dist")
BOYLAR = [tuple(map(int, b.split("x"))) for b in os.environ.get("BOY", "390x844 844x390 1280x800").split()]
DILLER, TEMALAR = os.environ.get("DIL", "tr en").split(), os.environ.get("TEMA", "aydinlik koyu").split()
EN = json.load(open(os.path.join(KOK, "src/dil-en.json"), encoding="utf-8"))
NOKTASIZ = str.maketrans("İÖÜĞ", "IOUG")   # oyun bu harfleri noktasız yazıp noktasını ayrı çizer
# İngilizcede Türkçe kalan yazı: sözlükte karşılığı olan bir metin ("KEMENT 200") ya da özel ad olmayan Türkçe harfli sözcük ("ANA MENÜ").
# Ortak evrenin adları (yaratık, kişi, yer) İngilizcede de aynı kalır.
_i = lambda y: y.replace("İ", "I").strip(); _soz = lambda y: re.findall(r"[^\W\d_]+", _i(y))
KALIR = {k for y in EN.values() for k in _soz(y)} | set(_soz("TEMÜR AYBİKE TÜRKÇE yapımıdır")) | {k for y in re.findall(r"no: \d+, ad: '([^']+)'", open(os.path.join(KOK, "src/veri.js"), encoding="utf-8").read()) for k in _soz(y)}
_n = lambda y: y.translate(NOKTASIZ).strip(); CEVRILEN = {_n(k) for k, v in EN.items() if _n(k) != _n(v)} - {_n(v) for v in EN.values()}
def turkce_kaldi(y):
    y = re.sub(r"( ×?\d+| :S\d+)$", "", _i(y).lstrip("•"))
    return _n(y) in CEVRILEN or any(re.search("[ÇĞÖŞÜçğıöşü]", k) and not any(a.startswith(k) or a.translate(NOKTASIZ).startswith(k) for a in KALIR) for k in _soz(y))

HAMLE = {t: h for h, t in re.findall(r"^  (\w+): +\{ ad: '[^']+', +tip: '(\w+)', +guc: [1-9]", open(os.path.join(KOK, "src/veri.js"), encoding="utf-8").read(), re.M)}   # her tipten bir vuruş
ADRES = ""
JS = r"""(kok) => {
  const lum = (c) => { const f = (v) => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126*f(c[0]) + .7152*f(c[1]) + .0722*f(c[2]); };
  const oranla = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  const renkler = (s) => [...s.matchAll(/rgba?\(([^)]+)\)/g)].map((m) => { const p = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1]; });
  const kar = (u, a) => [0, 1, 2].map((i) => u[i]*u[3] + a[i]*(1-u[3]));
  const karis = (u, a, o) => [0, 1, 2].map((i) => u[i]*o + a[i]*(1-o));
  const tekil = (l) => l.filter((v, i) => l.findIndex((o) => o.join() === v.join()) === i).slice(0, 48);
  const bol = (s) => { const r = []; let d = 0, b = 0; for (let i = 0; i < s.length; i++) { if (s[i] === "(") d++; else if (s[i] === ")") d--; else if (s[i] === "," && !d) { r.push(s.slice(b, i)); b = i + 1; } } r.push(s.slice(b)); return r.map((x) => x.trim()); };
  const onb = new Map();
  function bilgi(e) {   // öğenin kendi zemin katmanları (alttan üste), saydamlığı, resimli mi
    if (onb.has(e)) return onb.get(e);
    const cs = getComputedStyle(e), kat = [], c = renkler(cs.backgroundColor)[0]; let resim = false;
    if (c && c[3] > 0) kat.push([c]);
    for (const x of bol(cs.backgroundImage).reverse()) {
      if (/gradient/.test(x)) kat.push(renkler(x));
      else if (/^url\(/.test(x) && !/^url\("data:image\/svg/.test(x)) resim = true;   // gömülü SVG yalnız ince süs örgüsü
    }
    const b = { e, kat, kirpar: /^(HTML|BODY)$/.test(e.tagName) || cs.overflowX !== "visible" || cs.overflowY !== "visible", op: +cs.opacity, sabit: cs.position === "fixed", resim, dolu: kat.some((k) => k.every((r) => r[3] >= .99)) };
    onb.set(e, b); return b;
  }
  const gorunur = (e) => { for (let x = e; x; x = x.parentElement) { const s = getComputedStyle(x); if (s.display === "none" || +s.opacity === 0) return false; } return getComputedStyle(e).visibility !== "hidden"; };
  // Üst öğenin zemini, yazı onun kutusundan taşıyorsa (çubuğun altındaki etiket) yazının altında değildir; kaydırılan/kırpan kutudan yazı taşamaz
  const altinda = (b, r) => { const q = b.e.getBoundingClientRect(), x = (r.left + r.right) / 2, y = (r.top + r.bottom) / 2; return b.kirpar || (x >= q.left - 1 && x <= q.right + 1 && y >= q.top - 1 && y <= q.bottom + 1) ? b : { ...b, kat: [], dolu: false, resim: false }; };
  // Ekranı kaplayan pencere perdesi açıkken yalnız pencerenin içi görünür; arkadaki ekran kendi adımında ölçülür
  const perde = [...document.querySelectorAll("body *")].filter((e) => { const r = e.getBoundingClientRect(); return r.width >= innerWidth * .95 && r.height >= innerHeight * .95 && getComputedStyle(e).position === "fixed" && bilgi(e).kat.length && gorunur(e); }).pop();
  function ciftler(zincir, y) {   // [yazı, zemin] renk çiftleri: her katmanın her rengi, üst üste
    const n = zincir.length, m = zincir.findIndex((b) => b.op < 1); let s = 0, taban = [[255, 255, 255]];
    for (let i = 0; i < n && (m < 0 || i < m); i++) if (zincir[i].dolu) s = i;
    zincir.forEach((b, i) => { if (b.sabit && i > s && (m < 0 || i <= m)) { s = i; taban = [[255, 255, 255], [0, 0, 0]]; } });   // sabit katman her şeyin üstüne gelebilir
    const git = (i, p) => {
      let z = [p]; for (const k of zincir[i].kat) z = tekil(z.flatMap((a) => k.map((u) => kar(u, a))));
      let c = i === n - 1 ? z.map((b) => [kar(y, b), b]) : z.flatMap((b) => git(i + 1, b));
      if (zincir[i].op < 1) c = c.map(([t, b]) => [karis(t, p, zincir[i].op), karis(b, p, zincir[i].op)]);
      return c;
    };
    return taban.flatMap((p) => git(s, p));
  }
  const cizimler = [...document.querySelectorAll("img, canvas, video, svg")].filter((e) => !e.parentElement.closest("svg") && gorunur(e)).map((e) => [e, e.getBoundingClientRect()]).filter(([, r]) => r.width > 40 && r.height > 40);
  function cizimUstu(el, r) {   // yazının altında (kardeş) fotoğraf/tuval/çizim var ve arada dolu zemin yok mu
    if (el.closest("svg")) return true;
    for (const [c, q] of cizimler) {
      if (el.contains(c)) continue;
      const en = Math.min(r.right, q.right) - Math.max(r.left, q.left), boy = Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top);
      if (en <= 0 || boy <= 0 || en * boy < r.width * r.height * .25) continue;
      let dolu = false; for (let e = el; e && !e.contains(c); e = e.parentElement) if (altinda(bilgi(e), r).dolu) { dolu = true; break; }
      if (!dolu) return true;
    }
    return false;
  }
  const sorun = [], piksel = [], gorulen = new Set(); let olculen = 0;
  document.querySelectorAll("[data-okz]").forEach((e) => e.removeAttribute("data-okz"));
  function olc(el, t, cs, ek = "") {
    const yazi = t.replace(/\p{Emoji_Presentation}|\p{Emoji}\uFE0F|[\s\u200d]/gu, ""); if (!yazi) return;   // renkli emoji yazı rengini kullanmaz
    const r = el.getBoundingClientRect(); if (r.width < 1 || r.height < 1 || r.right + scrollX <= 0 || !gorunur(el) || (perde && !perde.contains(el)) || (kok && !el.closest(kok))) return;
    const svg = el.closest("svg"), boya = svg ? cs.fill : cs.color, y = renkler(boya)[0];
    const px = parseFloat(cs.fontSize) * (svg && el.getScreenCTM ? el.getScreenCTM().a : 1), esik = px >= 24 || (+cs.fontWeight >= 700 && px >= 18.66) ? 3 : 4.5;
    const k = { yazi: (ek + t).slice(0, 60), esik, renk: boya, sinif: el.tagName.toLowerCase() + "." + (el.getAttribute("class") || "").slice(0, 40) };
    if (!y) { sorun.push({ ...k, oran: 0, zemin: "yazı rengi çözülemedi" }); return; }
    if (y[3] === 0) return;
    olculen++;
    const zincir = []; for (let e = el; e; e = e.parentElement) zincir.unshift(altinda(bilgi(e), r));
    if (cizimUstu(el, r) || zincir.some((b, i) => b.resim && !zincir.slice(i + 1).some((x) => x.dolu))) {
      const op = zincir.reduce((o, b) => o * b.op, 1); el.setAttribute("data-okz", piksel.length); piksel.push({ ...k, y: [y[0], y[1], y[2], y[3] * op] }); return;
    }
    let kotu = null; for (const [a, b] of ciftler(zincir, y)) { const o = oranla(a, b); if (!kotu || o < kotu[0]) kotu = [o, b]; }
    if (kotu[0] < esik) sorun.push({ ...k, oran: +kotu[0].toFixed(2), zemin: `rgb(${kotu[1].map(Math.round)})` });
  }
  const pasif = (el) => { for (let e = el; e; e = e.parentElement) if (e.disabled) return true; return false; };
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = w.nextNode());) {
    const t = n.textContent.trim(), el = n.parentElement;
    if (!t || !el || gorulen.has(el) || /^(SCRIPT|STYLE|OPTION|TITLE|TEXTAREA)$/i.test(el.tagName) || pasif(el)) continue;
    gorulen.add(el); olc(el, t, getComputedStyle(el));
  }
  for (const el of document.querySelectorAll("input, textarea, select")) {
    if (pasif(el) || /^(checkbox|radio|range|color|file|hidden|button)$/.test(el.type)) continue;
    const v = el.tagName === "SELECT" ? el.selectedOptions[0]?.textContent.trim() : el.value;
    if (v) olc(el, v, getComputedStyle(el), "[değer] ");
    if (el.placeholder) { const ps = getComputedStyle(el, "::placeholder"); olc(el, el.placeholder, { color: ps.color, fontSize: ps.fontSize, fontWeight: ps.fontWeight }, "[ipucu] "); }
  }
  for (const el of document.querySelectorAll("body *")) for (const p of ["::before", "::after"]) {
    const cs = getComputedStyle(el, p), m = /^"(.*[\p{L}\p{N}].*)"$/u.exec(cs.content); if (m) olc(el, m[1], cs, `[${p}] `);
  }
  return { olculen, sorun, piksel };
}"""
# yazı bir kez parlak mor (hangi piksellere bastığı), bir kez saydam (altında ne var) çekilir
GIZLE = "[data-okz], [data-okz] * { color: var(--okz) !important; fill: var(--okz) !important; text-shadow: none !important; transition: none !important } :root { --okz: #f0f }"
PIKSEL = r"""async ([cekim, kutular, liste]) => {
  const lum = (c) => { const f = (v) => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126*f(c[0]) + .7152*f(c[1]) + .0722*f(c[2]); };
  const oku = async (k) => { const im = new Image(); im.src = "data:image/png;base64," + k; await im.decode(); const c = document.createElement("canvas"); c.width = im.width; c.height = im.height; const x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(im, 0, 0); return x; };
  const sonuc = [], ac = []; for (const c of cekim) ac.push(await Promise.all(c.map(oku)));
  for (let i = 0; i < liste.length; i++) {
    if (!kutular[i]) { sonuc.push(null); continue; }
    const [n, ...q] = kutular[i], [m, d] = ac[n].map((x) => x.getImageData(...q).data), y = liste[i].y, o = [], mor = (p, j) => Math.abs(p[j] - 255) + p[j+1] + Math.abs(p[j+2] - 255);
    for (let j = 0; j < d.length; j += 4) { if (mor(d, j) - mor(m, j) < 120) continue; const b = [d[j], d[j+1], d[j+2]], a = lum([0,1,2].map((k) => y[k]*y[3] + b[k]*(1-y[3]))), z = lum(b); o.push([(Math.max(a, z) + .05) / (Math.min(a, z) + .05), b]); }
    o.sort((p, q) => p[0] - q[0]); sonuc.push(o[Math.floor(o.length * .1)]);
  }
  return sonuc;
}"""


# Sayfa betiklerinden önce çalışır: sabit tohum, elle ilerleyen saat (her koşu aynı oyunu ölçer), gerçek tuş olayları ve tuval yazı ölçümü.
TUVAL = r"""(() => {
  let tohum = 1923; Math.random = () => { tohum = (tohum + 0x6D2B79F5) >>> 0; let t = tohum; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296 };
  let T = 0, q = []; window.requestAnimationFrame = f => { q.push(f); return q.length }; window.cancelAnimationFrame = () => {}; performance.now = () => T;
  const S = window.__S = {};
  S.kare = async (n = 1) => { for (let i = 0; i < n; i++) { T += 16.7; for (const f of q.splice(0)) f(T); for (let k = 0; k < 12; k++) await null } };   // oyunun async akışı kareler arasında yürür
  S.bas = async (kod) => { dispatchEvent(new KeyboardEvent('keydown', { code: kod })); await S.kare(1); dispatchEvent(new KeyboardEvent('keyup', { code: kod })); await S.kare(1) };
  S.tur = (s = __G.ust()) => !s ? '' : 'satirlar' in s ? 'konuşma' : 'iptal' in s ? 'seçim' : 'dusmanTakim' in s ? 'dövüş' : s.tamEkran && 'kilit' in s ? 'harita' : 'ekran';
  S.dur = async (en = 900) => { let t; for (let i = 0; i < en; i += 2) { const s = __G.ust(); t = S.tur(s);
    if (!__G.karanlik && t === 'konuşma' && s.ayar.tut && s.harf >= s.sayfaSatir().join('').length && (s.sayfa + 1) * 2 < s.satirlar.length) return 'uzun soru';   // sorunun ilk sayfası, A bekler
    if (!__G.karanlik && (t === 'konuşma' ? !s.ayar.tut && s.harf >= s.sayfaSatir().join('').length : t === 'dövüş' ? !!s.mod : t === 'seçim' || (t === 'harita' && !s.kilit) || (t === 'ekran' && s.guncelle && !('n' in s)))) return t; await S.kare(2) } return 'takıldı: ' + t };
  S.sec = async (i) => { const s = __G.ust(); if (S.tur(s) !== 'seçim') throw new Error('seçim kutusu açık değil'); while (s.i !== i) await S.bas('ArrowDown'); await S.bas('KeyZ') };
  let O = null, ustte = false; const P = CanvasRenderingContext2D.prototype, F = P.fillText;
  for (const ad of ['fill', 'stroke', 'fillRect', 'strokeRect', 'drawImage']) { const asil = P[ad]; P[ad] = function () {
    const b = O && ad === 'fillRect' && O.at(-1), a = arguments;   // büyük İ, Ö, Ü'nün noktası, Ğ'nin kavisi yazının hemen ardından, aynı renkte ayrı çizilir: harfin parçasıdır, zemin sayılmaz
    if (b && b.nokta && b.c === this && b.renk === this.fillStyle && a[2] <= 4 && a[3] <= 2) { const m = this.getTransform(); b.nokta.push([m.a * a[0] + m.e - b.X, m.d * a[1] + m.f - b.Y, m.a * a[2], m.d * a[3]]) }
    if (O || !this.canvas.isConnected) return asil.apply(this, a) } }   // ölçülmeyen karelerde oyun ilerler ama çizilmez (yalnız hız için)
  const lin = []; for (let v = 0; v < 256; v++) { const x = v / 255; lin[v] = x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4 }
  const lum = (d, i) => .2126 * lin[d[i]] + .7152 * lin[d[i + 1]] + .0722 * lin[d[i + 2]], oran = (a, b) => (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
  const yuzde = (l, p) => l[Math.min(l.length - 1, Math.floor(l.length * p))];
  const tuval = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c.getContext('2d', { willReadFrequently: true }) };
  P.fillText = function (s, x, y) {
    const c = this; if (!O && c.canvas.isConnected) return; if (!O || !String(s).trim() || !c.canvas.isConnected) return F.call(c, s, x, y);
    const m = c.getTransform(), o = c.measureText(s), dpr = c.canvas.width / c.canvas.clientWidth, boy = parseFloat(c.font.match(/([\d.]+)px/)[1]) * Math.hypot(m.a, m.b), px = boy / dpr;
    const r = Math.max(2, Math.round(Math.min(boy * .15, 3 * dpr))), k = [[x - o.actualBoundingBoxLeft, y - o.actualBoundingBoxAscent], [x + o.actualBoundingBoxRight, y + o.actualBoundingBoxDescent]].map(p => [m.a * p[0] + m.e, m.d * p[1] + m.f]);
    const X = Math.max(0, Math.floor(k[0][0]) - r - 1), Y = Math.max(0, Math.floor(k[0][1]) - r - 1), w = Math.min(c.canvas.width, Math.ceil(k[1][0]) + r + 1) - X, h = Math.min(c.canvas.height, Math.ceil(k[1][1]) + r + 1) - Y;
    if (w < 4 || h < 4) { O.push({ yazi: String(s), disarida: true }); return F.call(c, s, x, y) }
    const mt = tuval(w, h), yt = tuval(w, h); yt.putImageData(c.getImageData(X, Y, w, h), 0, 0);
    for (const t of [mt, yt]) t.setTransform(m.a, m.b, m.c, m.d, m.e - X, m.f - Y);
    mt.font = c.font; mt.textAlign = c.textAlign; mt.textBaseline = c.textBaseline; mt.fillStyle = '#fff'; F.call(mt, s, x, y);
    yt.globalAlpha = c.globalAlpha; yt.fillStyle = c.fillStyle; yt.fillRect(x - 4000, y - 400, 8000, 800);
    F.call(c, s, x, y);
    O.push({ yazi: String(s), ustte, nokta: [], renk: c.fillStyle, px, esik: px >= 24 ? 3 : 4.5, x, y, X, Y, w, h, r, c, dilim: Math.max(8, Math.round(boy)), maske: mt.getImageData(0, 0, w, h).data, boya: yt.getImageData(0, 0, w, h).data, sonra: c.getImageData(X, Y, w, h).data });
  };
  function enKotu(b) {   // kare bitince: sütun sütun (bir harf eni) en kötü karşıtlık; yazının en açık/koyu %10'u × çevrenin en kötü %10'u
    const { w, h, r, dilim, maske: m, boya, sonra } = b, d = b.c.getImageData(b.X, b.Y, w, h).data, yakin = new Uint8Array(w * h); let acik = 0, ortulu = 0, kotu = null;
    const yay = (esik, n, v) => { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (m[(y * w + x) * 4 + 3] > esik) for (let j = Math.max(0, y - n); j <= Math.min(h - 1, y + n); j++) for (let i = Math.max(0, x - n); i <= Math.min(w - 1, x + n); i++) yakin[j * w + i] = v };
    yay(40, r, 1); yay(0, 1, 2);   // harfe bitişik nokta (2) sayılmaz: harfin kendi yumuşak kenarı zemin sanılmasın
    for (const [a, c, e, f] of b.nokta) for (let j = Math.max(0, Math.floor(c) - 1); j <= Math.min(h - 1, Math.ceil(c + f)); j++) for (let i = Math.max(0, Math.floor(a) - 1); i <= Math.min(w - 1, Math.ceil(a + e)); i++) yakin[j * w + i] = 2;
    for (let x0 = 0; x0 < w; x0 += dilim) {
      const y = [], z = []; let degisen = 0, cevre = 0, tum = 0; const farkli = p => Math.abs(d[p] - sonra[p]) + Math.abs(d[p + 1] - sonra[p + 1]) + Math.abs(d[p + 2] - sonra[p + 2]) > 60;
      for (let j = 0; j < h; j++) for (let i = x0; i < Math.min(w, x0 + dilim); i++) { const k = j * w + i, a = m[k * 4 + 3], p = k * 4;
        if (a > 200) { y.push(lum(boya, p)); if (farkli(p)) degisen++ } else if (yakin[k] === 1) { const f = farkli(p); tum++; if (f) cevre++; if (!f || b.ustte) z.push([lum(d, p), p]) } }   // alttaki sahnenin yazısında, üste açılan pencerenin kenarı zemin sayılmaz
      if (y.length < 4 || tum < 6) continue;
      if (degisen / y.length > .08 || cevre / tum > .3) {   // üstüne sonradan kutu açılmış (kutu yazıyla aynı renkse yalnız çevresinden anlaşılır); ölçülmez, ORTULU=1 ile listelenir
        ortulu++; continue } if (z.length < 6) { ortulu++; continue } acik++;
      y.sort((a, b) => a - b);
      for (const t of [yuzde(y, .1), yuzde(y, .9)]) { const l = z.map(([v, p]) => [oran(t, v), p]).sort((a, b) => a[0] - b[0]), e = yuzde(l, .1); if (!kotu || e[0] < kotu[0]) kotu = [e[0], `rgb(${d[e[1]]},${d[e[1] + 1]},${d[e[1] + 2]})`] }
    }
    return { oran: kotu && kotu[0], zemin: kotu && kotu[1], acik, ortulu };
  }
  // Yaratık resmi zemininden ayrılıyor mu: resmin (alfa > 200) zeminine karşı en az 1,5:1 olan noktalarının payı. Resim çizilmeden önceki zemin ölçülür.
  let R = null; const DI = P.drawImage;
  P.drawImage = function (im, x, y, w, h) {
    if (!R || !this.canvas.isConnected || !(w > 10)) return DI.apply(this, arguments);
    const m = this.getTransform(), X = Math.round(m.a * x + m.e), Y = Math.round(m.d * y + m.f), W = Math.round(m.a * w), H = Math.round(m.d * h), once = this.getImageData(X, Y, W, H).data, c = tuval(W, H);
    c.imageSmoothingEnabled = true; DI.call(c, im, 0, 0, W, H); const d = c.getImageData(0, 0, W, H).data; let n = 0, iyi = 0;
    for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200) { n++; if (oran(lum(d, i), lum(once, i)) >= 1.5) iyi++ }
    R.push(n ? iyi / n : 0); return DI.apply(this, arguments) };
  S.resim = async () => { O = []; R = []; try { await S.kare(1) } finally { O = null; const r = R; R = null; return r } };
  const duz = s => String(s).replace(/İ/g, 'I').replace(/Ö/g, 'O').replace(/Ü/g, 'U').replace(/Ğ/g, 'G').trim();   // oyun İ, Ö, Ü, Ğ'yi noktasız harf + nokta olarak çizer
  S.olc = async () => {
    const u = __G.ust(), ciz = u.ciz, oz = Object.hasOwn(u, 'ciz'); u.ciz = function () { ustte = true; try { return ciz.apply(this, arguments) } finally { ustte = false } };
    const L = O = []; try { await S.kare(1) } finally { O = null; if (oz) u.ciz = ciz; else delete u.ciz } (window.__gorulen = window.__gorulen || []).push(...L.map(b => b.yazi)); const s = __G.ust(), tur = S.tur(s);
    const golge = (b, i) => L.slice(i + 1, i + 3).some(o => o.yazi === b.yazi && Math.abs(o.x - b.x) + Math.abs(o.y - b.y) <= 5);   // aynı yazının altına basılan gölgesi
    const liste = L.filter((b, i) => !b.disarida && !golge(b, i)).map(b => ({ yazi: b.yazi, renk: b.renk, px: +b.px.toFixed(1), esik: b.esik, ...enKotu(b) }));
    return { tur, liste, disarida: L.filter(b => b.disarida).map(b => b.yazi), ara: tur === 'seçim' ? s.ara : 16, ham: tur === 'seçim' ? s.s : tur === 'konuşma' ? s.sayfaSatir() : [], gerek: (tur === 'seçim' ? s.s.slice(s.ust || 0, (s.ust || 0) + (s.satir || 99)) : tur === 'konuşma' ? s.sayfaSatir() : []).map(duz).filter(Boolean) };
  };
})();"""


class Olcum:
    def __init__(self, dil, boy, tema):
        self.dil, self.boy, self.tema, self.sorun, self.olculemeyen, self.say = dil, boy, tema, [], [], collections.Counter()
        self.ad = f"{tema} {dil} {boy[0]}x{boy[1]}"

    def olc(self, pg, ekran, en_az, sart, kok=None):
        """sart: görünür olması gereken seçici (ekran/pencere gerçekten açıldı mı). kok: yalnız bu öğenin içi sayılır. en_az: en az kaç yazı."""
        f = pg.main_frame
        pg.wait_for_timeout(120)
        for _ in range(20):   # yavaş makinede pencere geç açılabilir ya da daha belirmekte olabilir: en çok 3 sn beklenir
            if pg.locator(sart).first.is_visible() and (lambda s: s["olculen"] + len(s["piksel"]))(f.evaluate(JS, kok)) >= en_az: break
            pg.wait_for_timeout(150)
        if not pg.locator(sart).first.is_visible():
            self.sorun.append((ekran, dict(yazi="EKRAN AÇILMADI", oran=0, esik=1, renk="", zemin=sart, sinif=""))); return
        if os.environ.get("KARE"):
            pg.screenshot(path=os.path.join(os.environ["KARE"], "".join(c if c.isalnum() else "-" for c in f"{self.ad} {ekran}") + ".png"))
        s = f.evaluate(JS, kok); sorun = s["sorun"]
        if s["piksel"]:
            stil = f.add_style_tag(content=GIZLE); renk = lambda c: f.evaluate("c => document.documentElement.style.setProperty('--okz', c)", c)
            kalan = list(range(len(s["piksel"])))
            for zorla in (False, True):   # önce aynı kaydırma konumundakiler tek çekimi paylaşır; görünmeyen ya da tutmayan (yapışkan başlığın gölgesinde kalmış olabilir) tek tek ortaya kaydırılıp yeniden ölçülür
                cekim, kutular = [], []
                for i in kalan:
                    try:
                        e = f.query_selector(f'[data-okz="{i}"]'); k = e.bounding_box()
                        if zorla or not cekim or k["x"] < 0 or k["y"] < 0 or k["x"] + k["width"] > self.boy[0] or k["y"] + k["height"] > self.boy[1]:
                            e.evaluate("e => e.scrollIntoView({ block: 'center', inline: 'center' })"); k = e.bounding_box(); cift = []
                            for c in ("#f0f", "transparent"): renk(c); cift.append(base64.b64encode(pg.screenshot()).decode())
                            cekim.append(cift)
                        x, y = max(0, int(k["x"])), max(0, int(k["y"])); en, by = min(self.boy[0], int(k["x"] + k["width"]) + 1) - x, min(self.boy[1], int(k["y"] + k["height"]) + 1) - y
                        kutular.append([len(cekim) - 1, x, y, en, by] if en >= 1 and by >= 1 else None)
                    except Exception: kutular.append(None)   # ölçülürken yeniden çizilen öğe
                sonuc = pg.evaluate(PIKSEL, [cekim, kutular, [s["piksel"][i] for i in kalan]])
                for i, r in zip(kalan, sonuc):
                    k = s["piksel"][i]
                    if zorla and r and r[0] < k["esik"]: sorun.append({**k, "oran": round(r[0], 2), "zemin": f"görsel rgb({','.join(map(str, r[1]))})"})
                kalan = [i for i, r in zip(kalan, sonuc) if not r or (not zorla and r[0] < s["piksel"][i]["esik"])]
                if not kalan: break
            for i in kalan: self.olculemeyen.append((ekran, s["piksel"][i]["yazi"]))
            stil.evaluate("e => { e.remove(); document.documentElement.style.removeProperty('--okz') }")
        self.say[ekran] += s["olculen"]
        if s["olculen"] < en_az: sorun.append(dict(yazi="EKRAN ÖLÇÜLEMEDİ", oran=0, esik=en_az, renk="", zemin=f"{s['olculen']} yazı", sinif=""))
        for x in sorun: self.sorun.append((ekran, x))

    def t(self, s): return EN.get(s, s) if self.dil == "en" else s

    def tuval(self, pg, ekran, tur, gerek=(), en_az=1):
        """tur: en üstteki ekranın türü (gerçekten açıldı mı). gerek: ayrıca ölçülmüş olması gereken yazılar (Türkçesi; İngilizcede sözlükten)."""
        s = pg.evaluate("__S.olc()"); liste, sorun = s["liste"], []; duz = lambda y: y.translate(NOKTASIZ).strip()
        if os.environ.get("KARE"): pg.screenshot(path=os.path.join(os.environ["KARE"], "".join(c if c.isalnum() else "-" for c in f"{self.ad} {ekran}") + ".png"))
        if s["tur"] != tur: sorun.append(dict(yazi="EKRAN AÇILMADI", oran=0, esik=1, renk="", zemin=f"beklenen {tur}, açık olan {s['tur']}", sinif="tuval"))
        olculdu = {duz(x["yazi"]) for x in liste if x["acik"]}
        for y in [*s["gerek"], *(duz(self.t(g)) for g in gerek)]:
            if y not in olculdu: sorun.append(dict(yazi=y, oran=0, esik=1, renk="", zemin="ekranda yok ya da örtülü", sinif="tuval"))
        olculen = [x for x in liste if x["oran"] is not None]; self.say[ekran] += len(olculen)
        if len(olculen) < en_az: sorun.append(dict(yazi="EKRAN ÖLÇÜLEMEDİ", oran=0, esik=en_az, renk="", zemin=f"{len(olculen)} yazı", sinif="tuval"))
        if self.dil == "en": sorun += [dict(yazi=y, oran=0, esik=1, renk="", zemin="İngilizcede Türkçe kaldı", sinif="tuval") for y in sorted({y for y in [*s["ham"], *(x["yazi"] for x in liste)] if turkce_kaldi(y)})]
        if s["ara"] < 13: sorun.append(dict(yazi=f"SATIR ARALIĞI {s['ara']}", oran=0, esik=13, renk="", zemin="liste kaymalı, satırlar sıkışmamalı", sinif="tuval"))
        self.olculemeyen += [(ekran, x["yazi"]) for x in liste if x["ortulu"]]   # yazılır, bulgu sayılmaz: üstüne kutu açılan menü olağandır, çakışma gözle ayıklanır
        sorun += [{**x, "oran": round(x["oran"], 2), "sinif": f"tuval {x['px']}px"} for x in olculen if x["oran"] < x["esik"]]
        for x in sorun: self.sorun.append((ekran, x))


# Dolu bir yolculuk: altı yoldaş (her durum etiketi), bütün eşyalar, görülen/yakalanan yaratıklar, sekiz tamgadan altısı
DOLU = r"""(() => { const d = __D(), Y = __T.YARATIK; Object.assign(d, { ad: 'TEMÜR', kisi: 'temur', yoldasTur: 'bozboru', akce: 5200, sure: 7300, tamgalar: [true, true, true, true, true, true] });
  Object.assign(d.bayrak, { yoldas: true, bitig: true, sampiyon: true, yolAnlatti: true });
  for (const [k, y] of Object.entries(Y)) { if (y.no % 7) d.bitig.gorulen[k] = true; if (y.no % 7 && y.no % 2) d.bitig.yakalanan[k] = true }
  const tasli = Object.keys(Y).find(k => Y[k].tas); d.takim = ['bozboru', tasli, 'vancanavari', 'atmaca', 'aktay', 'yarasa'].map((id, i) => __T.yeniYoldas(id, 20 + i));
  ['uyku', 'zehir', 'felc', 'yanik', 'donma'].forEach((x, i) => d.takim[i + 1].durum = x); d.takim[3].can = 0; d.takim[2].can = 5; d.takim[4].can = Math.ceil(d.takim[4].maxCan * .4); d.takim[0].hamle[0].pp = 0 })()"""
HEPSI_GORULDU = "localStorage.setItem('tamga-yolu-rehber', JSON.stringify({ gor: Object.fromEntries('yuru hedef savas kement otaci tamga ogreti yol basamak muzik'.split(' ').map(k => [k, 1])), kapali: false }))"


def oyun(o, b):
    dokun = o.boy[0] < 1000
    ctx = b.new_context(viewport={"width": o.boy[0], "height": o.boy[1]}, device_scale_factor=2 if dokun else 1, has_touch=dokun, is_mobile=dokun, locale="tr-TR", color_scheme="light")
    ctx.route("**/*", lambda r: r.continue_() if r.request.url.startswith((ADRES, "data:", "blob:")) else r.abort())
    ctx.add_init_script(TUVAL + f"\nif (!localStorage.getItem('tamga-yolu-tema')) localStorage.setItem('tamga-yolu-tema', '{o.tema}')")
    pg = ctx.new_page(); ev = pg.evaluate
    pg.on("pageerror", lambda e: o.sorun.append(("sayfa hatası", dict(yazi=str(e)[:200], oran=0, esik=0, renk="", zemin="", sinif=""))))
    pg.goto(ADRES + "/index.html"); pg.wait_for_function("window.__G"); pg.wait_for_timeout(1500); pg.wait_for_function("window.__G")   # ilk açılışta oyun ölçüsünü alıp bir kez kendini yeniler
    kare, bas, sec = (lambda n=1: ev("n => __S.kare(n)", n)), (lambda k: ev("k => __S.bas(k)", k)), (lambda i: (ev("i => __S.sec(i)", i), dur()))
    def dur():   # oyun oyuncudan bir şey bekleyene kadar ilerler
        while (t := ev("__S.dur()")) == "uzun soru": m("sorunun ilk sayfası", "konuşma"); bas(A)
        return t
    A, B, MENU = "KeyZ", "KeyX", "Enter"; m = lambda ad, tur, gerek=(), en_az=1: o.tuval(pg, ad, tur, gerek, en_az)
    def sozler(ad, en=60):   # konuşma bitene kadar her sayfayı ölçer; sonra açılan ekranın türünü döndürür
        for _ in range(en):
            t = dur()
            if t != "konuşma": return t
            m(ad, "konuşma"); bas(A)
        return "bitmedi"
    def kumanda(ad): o.olc(pg, ad, (6 if o.boy[0] < o.boy[1] else 3) if dokun else 1, "#a" if dokun else "#ipucu", "#kabuk")

    kare(20); m("dil sorusu", "ekran", ["DİL", "TÜRKÇE", "ENGLISH", "Bir Mr. Anduv! yapımıdır."])
    if o.dil == "en": bas("ArrowDown")
    bas(A); dur(); kare(25); m("başlık", "ekran", ["TAMGA", "YENİ OYUN", "NASIL OYNANIR", "Bir Mr. Anduv! yapımıdır."]); kumanda("kumanda yazıları")
    ev("mrGeri()"); dur(); m("çıkış sorusu", "seçim", ["Oyundan çıkılsın mı?"]); sec(0)
    bas("ArrowDown"); bas(A); dur(); m("Nasıl Oynanır", "seçim", ["LİSANSLAR"], 12)
    for i in range(11): sec(i); sozler(f"yardım {i + 1}")
    m("Nasıl Oynanır, okunmuş", "seçim", ["GERİ"], 12); bas(B); dur()
    # yeni oyun: Dede Korkut, adını seçme, ilk ipucu kartı, ilk hedef
    ev("localStorage.removeItem('tamga-yolu-rehber')"); bas("ArrowUp"); bas(A)   # yardımda okunan ipucu yeniden çıkmaz; kart da ölçülsün
    if sozler("açılış konuşması") == "seçim": m("açılış: kimsin", "seçim", ["TEMÜR", "AYBİKE"]); sec(0); m("açılış: doğru mu", "seçim"); sec(0)
    sozler("açılış konuşması"); kare(60); sozler("ilk ipucu kartı"); m("ipucu kartı sorusu", "seçim", ["ANLADIM", "REHBERİ ATLA"]); sec(0)
    ev(HEPSI_GORULDU); ev("__G.ust().yukle('akOba', 4, 8, 'asagi')"); kare(3); m("oba, ilk hedef", "harita", ["HEDEF: DEDE KORKUT'UN OTAĞI"]); ev("__G.ust().bolgeYazi = 0")
    for ad, soz in (("kisi", "A: KONUŞ"), ("tabela", "A: BAK")):
        ev("""ad => { const w = __G.ust(), h = w.h, y = ad === 'kisi' ? [w.kisiler[0].x, w.kisiler[0].y] : Object.keys(h.tabela)[0].split(',').map(Number); Object.assign(w.p, { x: y[0], y: y[1] + 1, yon: 'yukari' }); w.f.x = 0; w.f.y = 0; w.kisiler.forEach(k => k.tanim = { ...k.tanim }) }""", ad)
        m("eylem ipucu " + ad, "harita", [soz])
    bas(A); sozler("tabela"); ev(DOLU); ev("__D().tamgalar = []"); kare(40); m("oba, ikinci hedef", "harita", ["HEDEF: ORHUN OBASI, BASAT'I YEN"]); ev("__D().tamgalar = Array(6).fill(true)")
    # bütün açık hava haritaları: bölge adı ve göstergeler
    for ad, isim in ev("Object.entries(__T.HARITA).filter(([k, h]) => h.ad && !h.ic && !/^basamak([2-9]|1[0-8])$/.test(k)).map(([k, h]) => [k, h.ad])"):
        ev("""ad => { const w = __G.ust(), h = __T.HARITA[ad]; let p = [2, 2]; for (let y = h.karo.length >> 1; y < h.karo.length; y++) { const x = [...h.karo[y]].findIndex(c => '.,":'.includes(c)); if (x >= 0) { p = [x, y]; break } } w.yukle(ad, ...p, 'asagi'); w.bolgeYazi = 62 }""", ad)
        m("harita " + ad, "harita", [isim])
    ev("__G.ust().yukle('akOba', 4, 8, 'asagi')"); kare(2)
    menu(o, ev, m, kare, bas, dur, sec, sozler); dovus(o, ev, m, kare, bas, dur, sec, sozler); sonlar(o, ev, m, kare, bas, dur, sec, sozler)
    # başlık: kayıtlı oyun, mağazadaki Tam Sürüm; web'in Tam Sürüm penceresi
    ev("window.__TAM_TEST = 1; localStorage.removeItem('mranduv.tamga-yolu.tam'); __T.kaydet(); __G.sahneler = [__G.ust()]"); kare(2); bas(MENU); dur()
    n = ev("__G.ust().s.length"); sec(n - 3); m("Ayarlar, mağaza sürümü", "seçim", ["TAM SÜRÜM", "SATIN ALIMI GERİ YÜKLE", "VERİLERİMİ SİL"], 13)
    bas(B); dur(); sec(n - 2); m("ana menüye dönüş sorusu", "seçim", ["EVET", "HAYIR"]); sec(0); kare(25); m("başlık, kayıtlı", "ekran", ["DEVAM", "YENİ OYUN", "TAM SÜRÜM"])
    bas("ArrowDown"); bas(A); dur(); m("yeni oyun uyarısı", "seçim", ["EVET", "HAYIR"]); sec(1)
    def magaza(tur):   # satın alma eklentisi gerçek zamanda yanıt verir (web'de taklidi)
        for _ in range(50):
            if dur() == tur: return
            pg.wait_for_timeout(100)
        raise RuntimeError(f"Tam Sürüm penceresi gelmedi: {tur}")
    ev("WebKilit.var = () => false"); bas("ArrowUp"); bas("ArrowUp"); bas(A); magaza("konuşma"); sozler("Tam Sürüm"); magaza("seçim"); m("Tam Sürüm", "seçim", ["SATIN AL", "GERİ YÜKLE", "SONRA"]); sec(1); magaza("konuşma"); m("Tam Sürüm, geri yükleme", "konuşma"); bas(A); magaza("seçim"); sec(0); magaza("konuşma"); m("Tam Sürüm, alındı", "konuşma"); bas(A); dur()
    for ad, ac, kapa, kok, n in (("Diğer oyunlarımız", "Vitrin.ac()", "Vitrin.kapat()", ".vtPerde", 10), ("Tam Sürüm, web", f"WebKilit.ac({{ n: 38, dil: '{o.dil}', ios: '1', play: 'x' }})", "WebKilit.kapat()", ".wkPerde", 6)):
        ev("() => { " + ac + " }"); pg.wait_for_timeout(300); o.olc(pg, ad, n, kok, kok); ev("() => { " + kapa + " }")
    ctx.close()


RESIM_PAY = 0.3   # ölçü: levhasız koyu sayfada yarasa 0,08, kuzgun 0,15; levhayla en düşük yaratık 0,33


def menu(o, ev, m, kare, bas, dur, sec, sozler):
    ev("(() => { const h = __D().heybe; 'kement akement ot kimiz tutsu dirilt og_kafa tas_su tas_gok tas_od olta binek tuy balkaymak derman og_gokcarp kulce'.split(' ').forEach((k, i) => h[k] = i + 1) })()")
    bas("Enter"); dur(); m("MENÜ", "seçim", ["YOLDAŞ", "BİTİG", "HEYBE", "AYARLAR", "ANA MENÜ"], 9)
    sec(0); m("yoldaşlar", "ekran", ["Yoldaşların", "VAN GÖLÜ CANAVARI", "UYK", "ZHR", "YNK", "FLÇ", "DNM"], 20)
    bas("KeyZ"); dur(); m("yoldaş seçenekleri", "seçim", ["ÖZET", "SIRALA"]); sec(0)
    for t in HAMLE:   # her tipten bir yaratığın özeti (tip rozetleri)
        ev("t => { const Y = __T.YARATIK; __D().takim[0].id = Object.keys(Y).find(k => Y[k].t[0] === t) || Object.keys(Y).find(k => Y[k].t.includes(t)) }", t); m("yoldaş özeti", "ekran", ["SALDIRI", "SAVUNMA", "SONRAKİ SV."], 15)
    for k in ev("Object.keys(__T.YARATIK)") if o.tema == "koyu" else []:   # Koyu temada bütün yaratıklar özet sayfasında: koyu resim koyu sayfada kaybolmasın
        ev("k => { __D().takim[0].id = k }", k); p = min(ev("__S.resim()"), default=0)
        if p < RESIM_PAY: o.sorun.append(("yoldaş özeti", dict(yazi="RESİM " + k, oran=round(p, 2), esik=RESIM_PAY, renk="", zemin="yaratık sayfanın renginde kayboluyor", sinif="tuval")))
    ev("__D().takim[0].id = 'bozboru'"); bas("KeyZ"); bas("KeyZ"); dur(); sec(1); bas("ArrowDown"); m("yoldaş taşıma", "ekran", ["Nereye taşınsın?"], 20); bas("KeyX"); bas("KeyX"); dur()
    sec(1); m("Bitig listesi", "ekran", ["BİTİG", "----------"], 18); bas("KeyZ"); m("Bitig, yoldaşın", "ekran", ["YOLDAŞIN"], 5); bas("KeyZ"); bas("ArrowDown"); bas("KeyZ"); m("Bitig, görüldü", "ekran", ["GÖRÜLDÜ"], 5); bas("KeyZ"); bas("KeyX"); dur()
    sec(2); sozler("YOL"); sec(3); m("heybe", "ekran", ["KEMENT", "ŞİFALI OT"], 8)
    for i in range(17): bas("ArrowDown"); m("heybe, liste sonu" if i == 16 else "heybe", "ekran", ["KAPAT", "Heybeyi kapat."] if i == 16 else [], 8)
    bas("ArrowDown"); bas("ArrowDown"); bas("ArrowDown"); bas("KeyZ"); dur(); m("eşya kime", "ekran", [], 15); bas("KeyX"); bas("KeyX"); dur()
    sec(4); m("yiğit kartı", "ekran", ["YİĞİT KARTI", "TAMGALAR"], 6); bas("KeyX"); dur(); sec(5); sozler("kaydetme")
    sec(6); m("Ayarlar", "seçim", ["NASIL OYNANIR", "VERİLERİMİ SİL"], 11)
    i = ev("__G.ust().s.length") - 2; sec(i); m("silme sorusu", "seçim", ["HAYIR"]); sec(1); m("silme sorusu, ikinci", "seçim", ["HAYIR"]); sec(0); bas("KeyX"); dur(); bas("KeyX"); dur()
    # bedesten ve ağıl: oyunun kendi satıcısı ve sandığı
    ev("(() => { const w = __G.ust(); __D().donus = { harita: 'demirciObasi', x: 5, y: 5, yon: 'asagi' }; w.yukle('bedestenIc', 1, 4, 'yukari'); w.kilitli(() => __T.HARITA.bedestenIc.kisiler[0].konus(w)) })()")
    dur(); m("bedesten", "seçim", ["AL", "SAT", "ÇIK"]); sec(0); m("bedesten, mallar", "seçim", ["VAZGEÇ"], 6); sec(0); m("bedesten, kaç tane", "ekran", ["AKÇE"], 4); bas("KeyZ"); dur(); m("bedesten, onay", "seçim", ["EVET"]); sec(1); bas("KeyX"); dur()
    ev("(() => { const h = __D().heybe; window.__h = { ...h }; for (const k of Object.keys(__T.ESYA)) h[k] = h[k] || 7 })()")   # heybe tıka basa: satış listesi kaymalı
    sec(1); m("bedesten, satış", "seçim", [], 8); bas("ArrowUp"); m("bedesten, satış sonu", "seçim", ["VAZGEÇ"], 8); bas("KeyX"); dur(); ev("__D().heybe = window.__h"); sec(2); sozler("bedesten, veda")
    ev("(() => { const w = __G.ust(), d = __D(); d.agil = ['yarasa', 'atmaca', 'aktay'].map(k => __T.yeniYoldas(k, 9)); w.yukle('sifaIc', 1, 4, 'yukari'); w.kilitli(() => __T.HARITA.sifaIc.etkilesim['0,2'](w)) })()")
    sozler("ağıl"); m("ağıl", "seçim", ["YOLDAŞ AL"]); sec(1); m("ağıla kim gitsin", "ekran", ["Kim ağıla gitsin?"], 15); bas("KeyX"); dur(); sec(2)


def dovus(o, ev, m, kare, bas, dur, sec, sozler):
    ac = lambda a: (ev("a => { window.__w = __G.ust(); __T.savas(a) }", a), kare(3)); kapat = lambda: (ev("__G.sahneler = [__w]"), kare(2))
    H = "Object.entries(__T.HARITA)"; bul = lambda k: ev(f"({H}.find(([a, h]) => {k}) || [])[0]")
    bolge = {"mağara": bul("h.magara"), "iç mekân": bul("h.ic && !h.magara"), "orman": bul("/orman/i.test(a) && !h.ic"), "kaya": bul("h.kenar === '^' && !h.ic && !h.magara"), "kıyı": bul("h.kenar === '~' && !h.ic && !h.magara"), "bozkır": "akOba"}
    for ad, harita in bolge.items():
        ev("a => { __G.ust().yukle(a, 3, 3, 'asagi') }", harita); ev("(() => { for (const x of __D().takim) x.durum = null; __D().takim[0].can = 30 })()")
        ac({"yabani": {"id": "vancanavari", "lv": 12}}); kare(60); m(f"dövüş {ad}, mesaj", "dövüş", ["VAN GÖLÜ CANAVARI", "CAN"], 4); dur(); m(f"dövüş {ad}", "dövüş", ["SAVAŞ", "HEYBE", "YOLDAŞ", "KAÇ", "VAN GÖLÜ CANAVARI", "BOZBÖRÜ"], 10)
        if ad != "bozkır": kapat()
    for x in ("uyku", "zehir", "felc", "yanik", "donma"):
        ev("x => { const s = __G.ust(); s.biz.durum = s.dusman.durum = x; s.ekCan.d = s.dusman.can = 2 }", x); m("dövüş, durum etiketi " + x, "dövüş", [{"uyku": "UYK", "zehir": "ZHR", "felc": "FLÇ", "yanik": "YNK", "donma": "DNM"}[x]], 10)
    ev("__G.ust().biz.durum = null"); bas("ArrowRight"); bas("KeyZ"); dur(); m("dövüşte heybe", "ekran", ["KEMENT"], 8); bas("KeyX"); dur(); bas("ArrowLeft"); bas("ArrowDown"); bas("KeyZ"); dur(); m("dövüşte yoldaş değiştirme", "ekran", [], 15); bas("KeyX"); dur(); bas("ArrowUp"); bas("KeyZ"); dur()
    for t, h in HAMLE.items():   # hamle listesi: her tip, her tipten rakibe karşı (ÇOK ETKİLİ / ZAYIF)
        ev("([t, h]) => { const s = __G.ust(); s.biz.hamle = [{ id: h, pp: 5 }, { id: h, pp: 0 }, ...s.biz.hamle.slice(2)]; s.hamleSecili = 0 }", [t, h])
        for r in HAMLE: ev("r => { const Y = __T.YARATIK, s = __G.ust(); s.dusmanTakim[0].id = Object.keys(Y).find(k => Y[k].t[0] === r) || Object.keys(Y).find(k => Y[k].t.includes(r)); __D().bitig.gorulen[s.dusmanTakim[0].id] = true }", r); m("hamle listesi", "dövüş", ["TİP/"], 7)
    if not {o.t("ÇOK ETKİLİ").translate(NOKTASIZ), o.t("ZAYIF")} <= {x for x in ev("[...new Set(window.__gorulen || [])]")}: o.sorun.append(("hamle listesi", dict(yazi="ÇOK ETKİLİ / ZAYIF ölçülmedi", oran=0, esik=1, renk="", zemin="", sinif="")))
    bas("KeyZ"); kare(40); m("dövüş, vuruş mesajı", "dövüş", [], 4); kapat()
    ac({"egitici": {"ad": "TARHAN", "kisi": "tarhan", "para": 100, "takim": [["dogancik", 5]]}}); kare(80); m("dövüş, eğitici", "dövüş", [], 1); kapat()
    ev("__D().surek = { kement: 30, adim: 500 }"); ac({"yabani": {"id": "yarasa", "lv": 9}, "surek": True}); dur(); m("sürek avı", "dövüş", ["KEMENT", "YEM", "TAŞ", "KAÇ"], 6); kapat()


def sonlar(o, ev, m, kare, bas, dur, sec, sozler):
    ac = lambda k: ev("k => { const w = __G.ust(); w.yukle('akOba', 4, 8, 'asagi'); w.kilitli(() => " + k + ") }", 0)
    # dönüşüm (heybeden taşla), bölüm sonu, şeref defteri, jenerik, 1923. basamak: oyunun kendi olayları çağrılır
    ev("(() => { const d = __D(); d.heybe = { tas_su: 3, tas_gok: 3, tas_od: 3 }; d.takim[1].durum = null; d.takim[1].can = 9 })()"); bas("Enter"); dur(); sec(3); bas("KeyZ"); dur(); bas("ArrowDown"); bas("KeyZ"); kare(30); m("dönüşüm", "ekran", [], 1)
    kare(200); m("dönüşüm, sonuç", "ekran", [], 1); kare(120); sozler("dönüşüm sonrası"); ev("__G.sahneler = [__G.sahneler[0]]; __G.sahneler[0].kilit = false")
    bul = "Object.entries(__T.HARITA).flatMap(([a, h]) => (h.kisiler || []).map(k => [a, k]))"
    olay = lambda kisi: ev("k => { const [a, z] = " + bul + ".find(([a, x]) => x.id === k), w = __G.ust(); w.yukle(a, z.x, z.y + 1, 'yukari'); w.kilitli(() => z.egitici.kazaninca(w, 'kazandi')) }", kisi)
    haritaya = lambda: (ev("__G.karanlik = 0; __G.sahneler = [new __T.Dunya()]"), kare(3))
    def gec(istenen):   # A ile ilerler; istenen ekran türü gelmezse gezinti yarıda kalır ve ölçüm kırmızı biter
        for _ in range(60):
            if ev("__S.tur()") == istenen: return
            bas("KeyZ"); kare(5)
        raise RuntimeError(f"beklenen ekran gelmedi: {istenen}")
    ev("__D().bayrak.bolum1 = false"); olay("kara1"); sozler("bölüm sonu"); kare(140); m("bölüm sonu", "ekran", ["BİRİNCİ YOL SONU", "MENÜ → YOL: sıradaki hedef"], 6); haritaya()
    olay("tarhanSon"); sozler("şampiyonluk"); kare(170); m("şeref defteri", "ekran", ["ŞEREF DEFTERİ"], 12); gec("konuşma"); gec("ekran")
    for _ in range(14): kare(110); m("jenerik", "ekran", [], 1)
    haritaya(); olay("korkut1923"); sozler("1923. basamak"); kare(700); m("1923. basamak sonu", "ekran", ["1923", "YOL TAMAM.", "Bir Mr. Anduv! yapımıdır."], 5); haritaya()


def ortak_ayar(o, b):
    """ortak/ayarlar.js bu oyunda yüklenmez ama kaynağı buradadır: iki temada, değişiklik varken ve çıkış sorusunda ölçülür."""
    ctx = b.new_context(viewport={"width": o.boy[0], "height": o.boy[1]}); pg = ctx.new_page(); pg.set_content("<body style='background:" + ("#12201f" if o.tema == "koyu" else "#efe6d2") + "'><main id=k></main>")
    pg.add_script_tag(path=os.path.join(KOK, "ortak/ayarlar.js")); pg.evaluate("""([dil, koyu]) => { let v = '1'; AyarEkrani.ac(document.getElementById('k'), { dil: () => dil, koyu: () => koyu, gruplar: [{ baslik: '🎮 Oyun', satirlar: [{ k: 'a', baslik: 'Deneme', aciklama: 'Açıklama', secenekler: [['1', 'Bir'], ['2', 'İki']], oku: () => v, yaz: x => v = x }, { baslik: 'Sil', aciklama: 'Açıklama', dugmeler: [['Sil', () => {}, 'kirmizi']] }] }] }) }""", [o.dil, o.tema == "koyu"])
    o.olc(pg, "ortak Ayarlar", 7, ".ay-p", "#k"); pg.locator("[data-ay-v='2']").click(); o.olc(pg, "ortak Ayarlar, değişiklik var", 9, ".ay-bt.pri:enabled", "#k")
    pg.evaluate("AyarEkrani.cik(() => {})"); o.olc(pg, "ortak Ayarlar, çıkış sorusu", 4, ".mra-ay-perde .ay-bt.pri", ".mra-ay-perde"); ctx.close()


def kos(is_):
    o = Olcum(*is_)
    with sync_playwright() as p:
        yol = os.environ.get("CHROMIUM", "/opt/pw-browsers/chromium"); b = p.chromium.launch(**({"executable_path": yol} if os.path.isfile(yol) else {}))
        try: oyun(o, b); ortak_ayar(o, b)
        except Exception as e:
            if os.environ.get("HATA"): raise
            o.sorun.append(("gezinti", dict(yazi="GEZİNTİ YARIDA KALDI: " + str(e)[:300], oran=0, esik=1, renk="", zemin="", sinif="")))
        b.close()
    return o


if __name__ == "__main__":
    class Sessiz(SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    srv = ThreadingHTTPServer(("127.0.0.1", 0), partial(Sessiz, directory=WWW)); threading.Thread(target=srv.serve_forever, daemon=True).start()
    ADRES = f"http://127.0.0.1:{srv.server_port}"
    if not os.path.isfile(os.path.join(WWW, "index.html")): sys.exit("dist yok: önce npx vite build")
    if os.environ.get("KARE"): os.makedirs(os.environ["KARE"], exist_ok=True)
    toplam, gorulen = 0, set()
    with ThreadPoolExecutor(int(os.environ.get("ISCI", 2))) as h:
        for o in h.map(kos, [(d, boy, t) for boy in BOYLAR for d in DILLER for t in TEMALAR]):
            toplam += len(o.sorun); print(f"== {o.ad}: {len(o.say)} ekranda {sum(o.say.values())} yazı ölçüldü, {len(o.sorun)} bulgu, {len(set(o.olculemeyen))} yazının üstünde başka kutu var", flush=True)
            if os.environ.get("ORTULU"):
                for e, y in sorted(set(o.olculemeyen)): print(f"   örtülü: {e}: {y}")
            for ekran, x in o.sorun:
                a = (x["yazi"], x["sinif"], x["renk"], x["zemin"], x["oran"] or ekran)
                if a not in gorulen: gorulen.add(a); print(f"   {ekran}: {x['oran']} < {x['esik']}  {x['sinif']}  \"{x['yazi']}\"  {x['renk']} / {x['zemin']}")
    print("okunurluk:", "sorun yok" if not toplam else f"{toplam} bulgu ({len(gorulen)} ayrı)")
    sys.exit(1 if toplam else 0)
