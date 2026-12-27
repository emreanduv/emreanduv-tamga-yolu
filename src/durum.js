// Oyun durumu ve cihazda kayıt (Claude sürümünde bulut yedeğiyle)
import { hesapla } from './veri.js';
import { bulutYaz } from './bulut.js';

export const ANAHTAR = 'tamga-yolu-kayit-v1';

export const yeniDurum = () => ({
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
// Kayıt açılabiliyorsa durumu, yoksa null verir. Aynı metin bir kez çözülür: başlık ekranı kayıt var mı diye sürekli bakar.
let cozulen = null, acilir = false;
function coz() {
  const s = localStorage.getItem(ANAHTAR);
  if (!s) return null;
  const k = JSON.parse(s);
  if (!k || !Array.isArray(k.takim)) return null;
  const d = { ...yeniDurum(), ...k };
  [...d.takim, ...d.agil].forEach(hesapla);
  return d;
}
export function yukle() {
  try {
    const d = coz();
    if (!d) return false;
    durum = d;
    return true;
  } catch (e) { return false; }
}
// Bozuk kayıt "var" sayılmaz: DEVAM görünüyor, basınca hiçbir şey olmuyordu
export function kayitVar() {
  try {
    const s = localStorage.getItem(ANAHTAR);
    if (s !== cozulen) { cozulen = s; acilir = false; acilir = !!coz(); }
    return acilir;
  } catch (e) { return false; }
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
import { HAMLE } from './veri.js';
const HAMLE_PP = (id) => HAMLE[id].pp;
