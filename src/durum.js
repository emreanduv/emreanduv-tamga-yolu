// Oyun durumu ve cihazda kayıt (Claude sürümünde bulut yedeğiyle)
import { hesapla, YARATIK, HAMLE, ESYA } from './veri.js';
import { bulutYaz } from './bulut.js';

export const ANAHTAR = 'tamga-yolu-kayit-v1';

const BICIM = 1;   // kayıt biçimi: eski sürümün açamayacağı bir değişiklikte artırılır

export const yeniDurum = () => ({
  bicim: BICIM,
  ad: 'TEMÜR', kisi: 'temur', rakip: 'TARHAN', yoldasTur: null,
  harita: 'yurtIc', x: 3, y: 4, yon: 'asagi',
  takim: [], agil: [],
  heybe: {}, akce: 500,
  tamgalar: [],
  bitig: { gorulen: {}, yakalanan: {} },
  bayrak: {}, yenilen: {}, alinan: {},
  sonOcak: { harita: 'yurtIc', x: 3, y: 4 },
  sure: 0,
  sevgi: 50, // yoldaşın sana bağlılığı (Bozbörü / Aktay)
});

let durum = yeniDurum();
export const D = () => durum;

// "Verilerimi sil"den sonra sayfa yeniden açılana kadar hiçbir otomatik kayıt yazılmaz: yeniden açılırken gelen
// "arka plana atıldı" olayı bellekteki eski yolculuğu geri yazıyordu, DEVAM silinmemiş gibi duruyordu.
let silindi = false;
export function kaydiKapat() { silindi = true; durum = yeniDurum(); }

export function kaydet() {
  if (silindi) return false;
  durum.kayitZamani = Date.now();
  const json = JSON.stringify(durum);
  bulutYaz(json, durum.kayitZamani);
  try { localStorage.setItem(ANAHTAR, json); return true; } catch (e) { return false; }
}
// Kaydın hâli: 'yok' · 'acilir' · 'yeni' (oyunun daha yeni bir sürümünden: üstüne yazılmaz) · 'bozuk' (kopyası saklanıp yeni oyun başlar).
// Aynı metin bir kez çözülür: başlık ekranı kayıt var mı diye sürekli bakar.
let cozulen = null, hal = 'yok', haritalar = null;
export const haritaBildir = (h) => { haritalar = h; cozulen = null; };   // haritalar.js kendini tanıtır (durum.js onu içe alamaz: döngü)
class YeniSurum extends Error {}
const nesne = (v) => v && typeof v === 'object' && !Array.isArray(v);
const bilinen = (liste, id) => { if (typeof id !== 'string') throw new Error('kayıt bozuk'); if (!Object.hasOwn(liste, id)) throw new YeniSurum(id); };
function coz(s) {
  const k = JSON.parse(s), ilk = yeniDurum();
  if (nesne(k) && k.bicim > BICIM) throw new YeniSurum('biçim');
  if (!nesne(k) || !Array.isArray(k.takim)) throw new Error('kayıt bozuk');
  const d = { ...ilk, ...k };
  // boş (null) kalan bölüm baştaki hâline döner: DEVAM kara ekran veriyordu
  for (const a in ilk) {
    if (ilk[a] === null) continue;
    if (d[a] === null) d[a] = ilk[a];
    else if (Array.isArray(ilk[a]) ? !Array.isArray(d[a]) : nesne(ilk[a]) && !nesne(d[a])) throw new Error('kayıt bozuk');
  }
  for (const a of ['gorulen', 'yakalanan']) if (!nesne(d.bitig[a])) d.bitig = { ...d.bitig, [a]: {} };
  if (d.kisi !== 'aybike') d.kisi = 'temur';
  for (const m of [...d.takim, ...d.agil]) {
    bilinen(YARATIK, m.id); m.hamle.forEach((h) => bilinen(HAMLE, h.id));
    if (!Number.isFinite(hesapla(m).maxCan)) throw new Error('kayıt bozuk');
  }
  Object.keys(d.heybe).forEach((e) => bilinen(ESYA, e));
  if (haritalar) {
    const icinde = (y) => { const h = haritalar[y.harita]; return Number.isInteger(y.x) && Number.isInteger(y.y) && y.y >= 0 && y.y < h.karo.length && y.x >= 0 && y.x < h.karo[0].length; };
    for (const y of [d, d.sonOcak, d.donus, d.sonOcak.donus]) if (y) bilinen(haritalar, y.harita);
    if (!icinde(d.sonOcak)) d.sonOcak = ilk.sonOcak;
    if (!icinde(d)) { d.harita = d.sonOcak.harita; d.x = d.sonOcak.x; d.y = d.sonOcak.y; if (d.sonOcak.donus) d.donus = d.sonOcak.donus; }
  }
  if (!['yukari', 'asagi', 'sol', 'sag'].includes(d.yon)) d.yon = 'asagi';
  d.bicim = BICIM;
  return d;
}
export function kayitHali() {
  let s = null;
  try { s = localStorage.getItem(ANAHTAR); } catch (e) { return 'yok'; }
  if (!s) return 'yok';
  if (s !== cozulen) {
    cozulen = s;
    hal = haliNe(s);
  }
  return hal;
}
export const kayitVar = () => kayitHali() === 'acilir';
export function yukle() {
  try { const d = coz(localStorage.getItem(ANAHTAR)); durum = d; return true; } catch (e) { return false; }
}
const haliNe = (s) => { try { coz(s); return 'acilir'; } catch (e) { return e instanceof YeniSurum ? 'yeni' : 'bozuk'; } };
// Açılamayan kaydın kopyası bu cihazda kalır. Eşitleme de (esitle.js) bu üç yeri kullanır: açılabilen ya da daha yeni sürümden bir yedek ezilmez.
export function bozuguSakla() {
  try {
    const s = localStorage.getItem(ANAHTAR); if (!s) return true;
    const yer = ['·eski', '·eski2', '·eski3'].map((a) => ANAHTAR + a), dolu = yer.map((a) => localStorage.getItem(a));
    if (dolu.includes(s)) return true;
    let i = dolu.findIndex((v) => !v); if (i < 0) i = dolu.findIndex((v) => haliNe(v) === 'bozuk');
    if (i < 0) return false;
    localStorage.setItem(yer[i], s);
    return localStorage.getItem(yer[i]) === s;
  } catch (e) { return false; }
}
// Eşitleme penceresinin (ESITLE_OZET) kayıt özeti: ilerideki kayıt seçili gelir. Bozuk kayıt en geride sayılır; daha yeni sürümünki
// en ileride: eskisi seçilirse o ilerleme bütün cihazlarda geri giderdi, burada ise güncelleyince açılır.
export function kayitOzeti(kayitlar, dil) {
  const s = kayitlar[ANAHTAR], en = dil === 'en'; if (!s) return null;
  const h = haliNe(s);
  if (h === 'bozuk') return { metin: en ? 'Cannot be opened' : 'Açılamıyor', puan: -1 };
  if (h === 'yeni') return { metin: en ? 'From a newer version: update the game' : 'Daha yeni sürümden: oyunu güncelle', puan: 1e9 };
  const d = coz(s), t = d.tamgalar.filter(Boolean).length, y = Object.keys(d.bitig.yakalanan).length, lv = Math.max(0, ...d.takim.map((m) => m.lv));
  return { metin: en ? `Tamgas: ${t} · Companions: ${y}` : `Tamga: ${t} · Yoldaş: ${y}`, puan: t * 1e6 + y * 1e4 + Object.keys(d.bayrak).length * 100 + lv };
}
// YENİ OYUN'dan önce, iki sürümde de (klasik ve HD) aynı sorular. true: başlayabilir
export async function yeniOyunIzni(G) {
  const h = kayitHali();
  if (h === 'yok') return true;
  if (h === 'yeni') { await G.soyle('Kaydın oyunun daha yeni sürümünden. Yolculuğun duruyor: oyunu güncelle, kaldığın yerden sürer.'); return false; }
  if (h === 'bozuk' && bozuguSakla()) { await G.soyle('Eski kayıt açılamadı. Bir kopyasını sakladım, yeni yolculuk başlıyor.'); return true; }
  return await G.sor('Yeni oyun başlarsa eski kayıt silinir. Emin misin?', ['EVET', 'HAYIR'], { bas: 1 }) === 0;
}
export function yeniOyun() { durum = yeniDurum(); }

export function esyaEkle(id, n = 1) { durum.heybe[id] = (durum.heybe[id] || 0) + n; }
export function esyaKullan(id) { if (!durum.heybe[id]) return false; if (--durum.heybe[id] <= 0) delete durum.heybe[id]; return true; }
export function gor(id) { durum.bitig.gorulen[id] = true; }
export function yakala(id) { durum.bitig.gorulen[id] = true; durum.bitig.yakalanan[id] = true; }
export const ayakta = () => durum.takim.filter((m) => m.can > 0);
export function hepsiniIyilestir() {
  for (const m of durum.takim) { hesapla(m); m.can = m.maxCan; m.durum = null; for (const h of m.hamle) h.pp = HAMLE_PP(h.id); }
}
const HAMLE_PP = (id) => HAMLE[id].pp;
