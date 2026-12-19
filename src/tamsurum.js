/* Tamga Yolu — Tam Sürüm (Mr. Anduv! kuralı G70, Kurt Yolu 1.6 ile aynı düzen; 38 kuralı G146, 19 Aralık 2026)
   Oyun ücretsiz indirilir. 38 kuralı haritalarla sayılır: hikâye sırasındaki ilk 38 harita ücretsiz (birinci yol, Ergenekon,
   DEMİR, SU ve GÖK tamgaları, İdil ve Kara Tümen'in gemisi, Ötüken'e kadar). Sonrası (diğer tamgalar, Kurultay, 1923 basamak) tek seferlik Tam Sürüm ile açılır.
   38'i geçmiş, satın almamış eski oyuncu bulunduğu haritanın üstündeki ilk 38 katında durur (sinir = 38 * max(1, ceil(h / 38)),
   h = haritanın sıra numarası); sınır bir kez hesaplanıp kayda yazılır, sonra büyümez.
   - Kilit oyunun ortasında değil: yeni bir haritanın kapısında çıkar.
   - Her zaman bulunur: başlık ekranında TAM SÜRÜM, Ayarlar'da TAM SÜRÜM ve SATIN ALIMI GERİ YÜKLE (Apple 2.1(b) dersi).
   - Bu sürümden önce birinci yolu bitirmiş test oyuncuları kilitle karşılaşmaz: hediye.
   - Telefon dışında (web önizleme, PWA) kilit yok: satış yalnız mağaza uygulamasında.
   - Hak kaydı 'tamga' ile başlamaz: "Verilerimi sil" oyunu siler, satın alınan hakkı silmez. */
import { NativePurchases } from '@capgo/native-purchases';
import { G } from './motor.js';
import { platform } from './rehber.js';
import { HARITA } from './haritalar.js';

export const URUN = 'com.anduv.tamgayolu.tamsurum';
const ANAHTAR = 'mranduv.tamga-yolu.tam';
// Birinci yolun haritaları (haritalar.js + acilis.js); bunların dışındaki her yer Tam Sürüm'dür
const SERBEST = new Set(['yurtIc', 'akOba', 'tarhanIc', 'otagIc', 'kayinYolu', 'sogut', 'sifaIc', 'bedestenIc', 'evIc1', 'evIc2',
  'tamgaIc', 'kizilkaya', 'yesilOba', 'kayinOrmani', 'evIc4']);

const oku = () => { try { return JSON.parse(localStorage.getItem(ANAHTAR)) || {}; } catch { return {}; } };
const yaz = (v) => { try { localStorage.setItem(ANAHTAR, JSON.stringify(v)); } catch { /* */ } };
const satisVar = () => ['ios', 'android'].includes(platform()) || (typeof window !== 'undefined' && !!window.__TAM_TEST);

// İlk açılışta bir kez: birinci yolu çoktan bitirmiş eski (test) oyuncuya hediye
(function gocEt() {
  const t = oku();
  if (t.goc) return;
  t.goc = 1;
  try {
    const k = JSON.parse(localStorage.getItem('tamga-yolu-kayit-v1') || 'null');
    if (k && (k.bayrak?.bolum1 || (k.harita && !SERBEST.has(k.harita)))) { t.tam = true; t.neden = 'eski-oyuncu'; }
  } catch { /* */ }
  yaz(t);
}());

export const tamMi = () => !satisVar() || !!oku().tam;
// 38 kuralı: haritanın hikâye sıra numarası (1'den), HARITA'ya eklenme sırası = bölüm sırası
const ADIM = 38;
export const haritaNo = (harita) => Object.keys(HARITA).indexOf(harita) + 1;
export function sinir() {
  const t = oku();
  if (!t.sinir38) {
    let h = 1;
    try { const k = JSON.parse(localStorage.getItem('tamga-yolu-kayit-v1') || 'null'); h = Math.max(1, haritaNo(k?.harita)); } catch { /* */ }
    t.sinir38 = ADIM * Math.max(1, Math.ceil(h / ADIM));
    yaz(t);
  }
  return t.sinir38;
}
// Web (başka bilgisayar, Emre 19 Aralık 2026): 38 kuralı web'de de geçerli; satın alma yok, kilit ekranı mağaza ve MrAnduvOS
// bağlantılı (public/web-kilit.js). MrAnduvOS, masaüstü ve Quest'te kilit yok.
export const webKilit = () => typeof window !== 'undefined' && !!(window.WebKilit && window.WebKilit.var()) && !oku().tam;
export const kilitliMi = (harita) => (!tamMi() || webKilit()) && !!harita && !SERBEST.has(harita) && haritaNo(harita) > sinir();
export const tamAlinabilir = () => satisVar() && !oku().tam;
export function tamAc(neden = 'satin') { const t = oku(); t.tam = true; t.neden = t.neden || neden; yaz(t); }

export async function fiyat() {
  if (!satisVar()) return '';
  try {
    const r = await NativePurchases.getProducts({ productIdentifiers: [URUN], productType: 'inapp' });
    return r?.products?.[0]?.priceString || '';
  } catch { return ''; }
}
export async function satinAl() {
  if (!satisVar()) return false;
  try {
    const r = await NativePurchases.purchaseProduct({ productIdentifier: URUN, productType: 'inapp', quantity: 1 });
    if (r && r.transactionId) { tamAc('satin'); return true; }
  } catch { /* vazgeçildi ya da hata */ }
  return false;
}
export async function geriYukle() {
  if (!satisVar()) return false;
  try {
    try { await NativePurchases.restorePurchases(); } catch { /* */ }
    const r = await NativePurchases.getPurchases({ productType: 'inapp' });
    const var_ = (r?.purchases || []).some((p) => p.productIdentifier === URUN
      && (p.purchaseState === undefined || p.purchaseState === 'PURCHASED' || p.purchaseState === '1' || p.purchaseState === 1));
    if (var_) { tamAc('geri-yukle'); return true; }
  } catch { /* */ }
  return false;
}
// Açılışta sessizce: başka cihazda ya da yeniden kurulumda alınmışsa aç
export function sessizKontrol() { if (tamAlinabilir()) setTimeout(() => { geriYukle(); }, 2500); }

// Tam Sürüm ekranı (oyunun kendi diyalog kutusuyla). Açıldıysa true döner.
export async function tamSurumEkrani({ kapida = false } = {}) {
  if (webKilit()) return new Promise((r) => window.WebKilit.ac({ n: sinir(), dil: window.DIL ? window.DIL.kod : 'tr', ios: '6836187844', sonra: () => r(false) }));
  if (tamMi()) return true;
  const f = await fiyat();
  if (kapida) await G.soyle(`İlk ${sinir()} harita ücretsizdi, hepsini gezdin! Yolun devamı Tam Sürüm ile açılır.`);
  await G.soyle('TAM SÜRÜM\nDestanın tamamı: kalan tamgalar, Kurultay ve Korkut\'un 1923 basamaklı yolu. Tek seferlik ödeme, reklam yok.');
  for (;;) {
    const c = await G.sor(f ? `Fiyat: ${f}` : 'Tam Sürüm', ['SATIN AL', 'GERİ YÜKLE', 'SONRA']);
    if (c === 0) {
      if (await satinAl()) { await G.soyle('Teşekkürler! Yolun açık olsun.'); return true; }
      await G.soyle('Satın alma tamamlanmadı.');
    } else if (c === 1) {
      if (await geriYukle()) { await G.soyle('Tam Sürüm geri yüklendi.'); return true; }
      await G.soyle('Bu hesapta bir satın alma bulunamadı.');
    } else return false;
  }
}

if (typeof window !== 'undefined') window.__tam = { tamMi, kilitliMi, sinir, haritaNo, tamAc, oku, sifirla: () => yaz({ goc: 1 }) };
