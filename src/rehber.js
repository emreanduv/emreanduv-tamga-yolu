/* Tamga Yolu — oyuncu rehberi ve test ekibinin önerileri (Kurt Yolu 1.1 ile aynı paket, oyunun kendi piksel arayüzüyle):
   - yeni bir şeyle ilk karşılaşınca kısa ipucu kartı (ANLADIM / REHBERİ ATLA),
   - Nasıl Oynanır (başlık ekranı ve MENÜ → AYARLAR): bütün ipuçları, görülmeyenler • ile işaretli,
   - AYARLAR: ses, puan ver (yalnız telefonda), arkadaşına öner, bize yaz, verilerimi sil.
   Hiçbir veri toplanmaz: puan ve paylaşım telefonun / mağazanın kendi ekranlarıyla yapılır. */
import { Capacitor } from '@capacitor/core';
import { Share } from '@capacitor/share';
import { InAppReview } from '@capacitor-community/in-app-review';
import { G, GIRIS } from './motor.js';
import { D, kaydiKapat } from './durum.js';
import { SES, konusmaAcik, konusmaDegistir, muzikAcik, muzikDegistir, efektAcik, efektDegistir } from './ses.js';
import { temaAl, temaSirada } from './grafik.js';
import { bulutSil } from './bulut.js';
import pkg from '../package.json';
import { tamAlinabilir, tamSurumEkrani, geriYukle } from './tamsurum.js';
import { dilAl, dilAyarla } from './dil.js';

export const SURUM = pkg.version;
const ANAHTAR = 'tamga-yolu-rehber', PUAN = 'tamga-yolu-puan';
const PLAY = 'https://play.google.com/store/apps/details?id=com.anduv.tamgayolu';
const APP_STORE_ID = ''; // App Store Connect → Uygulama Bilgileri → Apple ID (bilinince yazılır)
const APPSTORE = APP_STORE_ID ? `https://apps.apple.com/app/id${APP_STORE_ID}` : 'https://apps.apple.com/tr/search?term=Tamga%20Yolu';

const oku = (k, v) => { try { return JSON.parse(localStorage.getItem(k)) ?? v; } catch { return v; } };
const yaz = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* depolama yok */ } };
export const platform = () => { try { return Capacitor.getPlatform(); } catch { return 'web'; } };
export const mobil = () => ['ios', 'android'].includes(platform());
const magaza = () => (platform() === 'ios' ? APPSTORE : PLAY);

// [başlık, sayfalar]
export const IPUCU = {
  yuru: ['YÜRÜMEK VE KONUŞMAK', ['Yön tuşlarıyla yürü. A ile konuş, tabelaya ve eşyaya bak. B basılıyken koşarsın.', 'MENÜ ile yoldaşlarını, heybeni ve Bitig\'i açarsın. Oyun her kapıda kendiliğinden kaydedilir; MENÜ → KAYDET ile de kaydedebilirsin.']],
  muzik: ['KENDİ MÜZİĞİN', ["Spotify ya da YouTube dinlerken oynamak mı istiyorsun? Oyunun ezgisi susar, efektler müziğinle birlikte çalar.", "AYARLAR → MÜZİK: KAPALI seç; efektler ve konuşmalar sürer."]],
  hedef: ['YOLUNU BUL', ['Nereye gideceğini bilemezsen MENÜ → YOL sıradaki hedefini söyler.', 'Kasabalarda insanlarla konuş: çoğu sana bir sonraki adımı fısıldar.']],
  savas: ['DÖVÜŞ', ['SALDIR ile hamle seç. Her hamlenin bir tipi var: GÖK yeli, YEL odu, OD göğü yener.', '"ÇOK ETKİLİ" yazısına dikkat et. Canı azalan yoldaşını DEĞİŞ ile geri çek, HEYBE\'den kımız ya da şifalı ot ver.']],
  kement: ['YOLDAŞ YAKALAMAK', ['Yabani bir yoldaşı önce biraz hırpala, sonra HEYBE → KEMENT at. Canı azaldıkça kement daha kolay tutar.', 'Uyuyan ya da zehirlenen yoldaş daha kolay gelir. Takımda en çok altı yoldaş olur; fazlası ağıla gider.']],
  otaci: ['OTACI YURDU VE AĞIL', ['Yeşil şeritli yurtta Otacı Ana yoldaşlarını karşılıksız iyileştirir. Bayılırsan son uğradığın Otacı yurdunda gözünü açarsın.', 'Yurdun iki yanındaki sandıklar ağıla açılır: yoldaş bırakır, yoldaş alırsın.']],
  tamga: ['TAMGALAR', ['Sekiz tamga beyi var. Her tamga yeni yollar açar.', 'Sekiz tamgayı toplayan Kurultay\'a gider; orada dört bilge ve kurultayın başı bekler.']],
  ogreti: ['ÖĞRETİ TAŞLARI', ['Öğreti taşı bir yoldaşa yeni bir hamle öğretir. HEYBE\'den kullan. Her taş bir kez kullanılır.', 'Yoldaş, kendi tipindeki ve BOZ hamleleri öğrenebilir.']],
  yol: ['YOL BİLGİLERİ', ['KES: yolu kapatan fidanlara bakıp A\'ya bas. BİNEK AT: açık havada HEYBE\'den kullan, hızlanırsın.', 'YÜZ: suya bakıp A\'ya bas, sal kurarsın. KARTAL TÜYÜ: YEL ya da GÖK yoldaşınla uğradığın obalara uçarsın.']],
  basamak: ['KORKUT\'UN YOLU', ['Dede Korkut\'un otağından 1923 basamaklı yola çıkarsın. Her 25 basamakta bir yiğit, her 100 basamakta eski bir tanıdık bekler.', 'Her katın sahanlığında bir otacı var. Bazı basamaklarda efsaneler yolunu keser.']],
};
const SIRA = ['yuru', 'hedef', 'savas', 'kement', 'otaci', 'tamga', 'ogreti', 'yol', 'basamak', 'muzik'];
// Her ipucunun ne zaman çıkacağı (savaş ipucu dövüşün hemen önünde ayrıca çağrılır)
const KOSUL = {
  yuru: () => true,
  hedef: () => !!D().bayrak.bitig,
  kement: () => !!D().heybe.kement,
  otaci: () => !!D().bayrak.bitig,
  tamga: () => D().tamgalar.some(Boolean),
  ogreti: () => Object.keys(D().heybe).some((k) => k.startsWith('og_')),
  yol: () => ['kes', 'binek', 'yuz', 'tuy'].some((k) => D().heybe[k]),
  basamak: () => !!D().bayrak.yolAnlatti,
  muzik: () => !!(window.SesKurtarici && SesKurtarici.disMuzik && SesKurtarici.disMuzik()),
};

// Rehber açık mı (ipucu kartları, hedef şeridi ve A ipucu buna bağlı)
export function rehberAcik() { return !durum().kapali; }
export function durum() { return oku(ANAHTAR, null) || { gor: {}, kapali: false }; }
const kaydetR = (d) => yaz(ANAHTAR, d);

async function kartGoster(k) {
  const [baslik, sayfa] = IPUCU[k];
  SES.tik();
  for (const s of sayfa) await G.soyle(`${baslik}\n${s}`);
}

// İlk kez karşılaşılan şeyin ipucu kartı. Gösterildiyse true döner.
export async function ipucu(k) {
  const d = durum();
  if (d.kapali || d.gor[k]) return false;
  d.gor[k] = 1; kaydetR(d);
  await kartGoster(k);
  const c = await G.sor('REHBER', ['ANLADIM', 'REHBERİ ATLA'], { vazgec: 0 });
  if (c === 1) { const d2 = durum(); d2.kapali = true; kaydetR(d2); await G.soyle('Rehber kapandı. MENÜ → AYARLAR → NASIL OYNANIR ile istediğin an bakabilirsin.'); }
  return true;
}

// Dünyada boşta kalınca: koşulu tutan ilk görülmemiş ipucu, sonra puan sorusu
export async function bostaKontrol() {
  const d = durum();
  if (!d.kapali) for (const k of SIRA) if (!d.gor[k] && KOSUL[k] && KOSUL[k]()) { await ipucu(k); return true; }
  // her yeni tamga bir başarı anı: bildirim izni ikinci tamgadan sonra kibarca sorulur (G109)
  const tn = (D().tamgalar || []).filter(Boolean).length;
  if (window._bilTamga != null && tn > window._bilTamga && window.BildirimOrtak) (window.BildirimOrtak.basari(), window.Titresim && Titresim.basari());
  window._bilTamga = tn;
  return puanSor();
}
export function bekleyenVar() {
  const d = durum();
  if (!d.kapali && SIRA.some((k) => !d.gor[k] && KOSUL[k] && KOSUL[k]())) return true;
  return puanAni() != null;
}

export async function nasilOynanir() {
  for (;;) {
    const d = durum();
    const l = SIRA.map((k) => (d.gor[k] ? '' : '•') + IPUCU[k][0]);
    const ek = [d.kapali ? 'REHBERİ AÇ' : 'GERİ', ...(d.kapali ? ['GERİ'] : [])];
    const i = await G.secim([...l, 'LİSANSLAR', ...ek], 4, 0);
    if (i === SIRA.length) { await G.soyle('LİSANSLAR VE KAYNAKLAR: Çizimler, müzik ve hikâye Mr. Anduv!. Dede Korkut’un sözleri geliştiricinin kendi sesinden yapay zekâ seslendirmesi (ElevenLabs). Yazı tipi Press Start 2P (CodeMan38, SIL Open Font License 1.1). Capacitor (MIT Lisansı). Bir Mr. Anduv! yapımıdır.'); continue; }
    if (i > SIRA.length) { const j = i - 1; if (d.kapali && j === SIRA.length) { const d2 = durum(); d2.kapali = false; kaydetR(d2); await G.soyle('Rehber yeniden açıldı.'); continue; } return; }
    if (i < SIRA.length) { const k = SIRA[i]; const d2 = durum(); d2.gor[k] = 1; kaydetR(d2); await kartGoster(k); continue; }
    if (d.kapali && i === SIRA.length) { const d2 = durum(); d2.kapali = false; kaydetR(d2); await G.soyle('Rehber yeniden açıldı.'); continue; }
    return;
  }
}

// ---- puan: yalnız telefonda; 1. ve 4. tamgada ve şampiyonlukta, en çok iki kez ----
function puanAni() {
  if (!mobil()) return null;
  const p = oku(PUAN, { n: 0, tamam: false, son: '' }), b = D().bayrak;
  if (p.tamam || p.n >= 2) return null;
  const an = b.sampiyon ? 'sampiyon' : b.tamga4 ? 'tamga4' : b.tamga1 ? 'tamga1' : null;
  return an && an !== p.son ? an : null;
}
export async function puanSor() {
  const an = puanAni();
  if (!an) return false;
  const p = oku(PUAN, { n: 0, tamam: false, son: '' }); p.son = an; p.n++; yaz(PUAN, p);
  const c = await G.sor('Tamga Yolu hoşuna gidiyor mu? Mağazada birkaç yıldız, başka yolculara yol gösterir.', ['PUAN VER', 'ÖNERİM VAR', 'SONRA']);
  if (c === 0) await puanVer(); else if (c === 1) bizeYaz();
  return true;
}
export async function puanVer() {
  const p = oku(PUAN, { n: 0, tamam: false, son: '' }); p.tamam = true; yaz(PUAN, p);
  try { if (mobil()) { await InAppReview.requestReview(); return; } } catch { /* mağaza bağlantısına düş */ }
  try { window.open(magaza(), '_blank'); } catch { location.href = magaza(); }
}

export async function paylas() {
  const metin = 'Tamga Yolu: Dede Korkut\'un yanından yoldaşınla yola çık, sekiz tamgayı topla, Kurultay\'ın başına geç!';
  const url = magaza();
  try {
    if (mobil()) { await Share.share({ title: 'Tamga Yolu', text: metin, url, dialogTitle: 'Arkadaşına öner' }); return; }
    if (navigator.share) { await navigator.share({ title: 'Tamga Yolu', text: metin, url }); return; }
  } catch (e) { if (/cancel|abort/i.test(e?.message || e?.name || '')) return; }
  try { await navigator.clipboard.writeText(metin + ' ' + url); await G.soyle('Bağlantı kopyalandı. İstediğin yere yapıştır.'); } catch { await G.soyle(url); }
}

export function ilerleme() {
  const d = D(), b = d.bayrak || {};
  return `tamga ${d.tamgalar.filter(Boolean).length}/8, bitig ${Object.keys(d.bitig.yakalanan).length}, ${b.sampiyon ? 'şampiyon' : 'yolda'}${b.basKat ? `, basamak katı ${b.basKat}` : ''}${b.yol1923 ? ', 1923 tamam' : ''}`;
}
export function bizeYaz() {
  const konu = `Tamga Yolu – Görüş ve öneri (${SURUM}, ${platform()})`;
  const govde = `Merhaba, oyunla ilgili görüşüm:\n\n\n— Tamga Yolu ${SURUM} · ${platform()} · ${ilerleme()}`;
  location.href = 'mailto:emreanduvart@gmail.com?subject=' + encodeURIComponent(konu) + '&body=' + encodeURIComponent(govde);
}

export async function verileriSil() {
  const c = await G.sor('Kayıt, ayarlar ve rehber silinsin mi? Bu geri alınamaz!', ['HAYIR', 'EVET, SİL'], { vazgec: 0 });   // geri tuşu hiçbir zaman SİL demez
  if (c !== 1) return;
  const c2 = await G.sor('Emin misin? Bütün yoldaşların ve tamgaların gider.', ['HAYIR', 'SİL'], { vazgec: 0 });
  if (c2 !== 1) return;
  kaydiKapat();
  await bulutSil();
  try { for (const k of Object.keys(localStorage)) if (k.startsWith('tamga') || k === 'mranduv_ses_ayar') localStorage.removeItem(k); } catch { /* */ }
  try { window.GrafikAyar && window.GrafikAyar.ayarla('oto'); } catch { /* */ }
  try { sessionStorage.clear(); } catch { /* */ }
  await G.soyle('Bütün veriler silindi. Oyun baştan açılıyor.');
  location.reload();
}

export async function ayarlar() {
  for (;;) {
    const TEMA_AD = { sistem: 'TEMA: SİSTEM', aydinlik: 'TEMA: AYDINLIK', koyu: 'TEMA: KOYU' };
    const l = [[SES.acikMi() ? 'SES: AÇIK' : 'SES: KAPALI', async () => SES.degistir()],
      [konusmaAcik() ? 'KONUŞMALAR: AÇIK' : 'KONUŞMALAR: KAPALI', async () => konusmaDegistir()],
      [TEMA_AD[temaAl()], async () => temaSirada()], ['NASIL OYNANIR', nasilOynanir]];
    // Müzik / Ses efektleri / Konuşmalar ayrı ayrı (G150): Spotify dinleyen MÜZİK: KAPALI der, efektler sürer
    if (window.SesAyar) l.splice(1, 0, [muzikAcik() ? 'MÜZİK: AÇIK' : 'MÜZİK: KAPALI', async () => muzikDegistir()],
      [efektAcik() ? 'SES EFEKTLERİ: AÇIK' : 'SES EFEKTLERİ: KAPALI', async () => efektDegistir()]);
    l.push([dilAl() === 'tr' ? 'DİL: TÜRKÇE' : 'LANGUAGE: ENGLISH', async () => dilAyarla(dilAl() === 'tr' ? 'en' : 'tr')]);
    const GA = window.GrafikAyar;   // G152: GRAFİK: OTOMATİK (ORTA) / DÜŞÜK / ORTA / YÜKSEK
    if (GA) { GA.kur({ dil: dilAl, kendiliginden: false }); l.push([GA.etiket().toLocaleUpperCase(dilAl() === 'en' ? 'en-US' : 'tr-TR'), async () => { GA.dongu(); }]); }
    if (tamAlinabilir()) l.push(['TAM SÜRÜM', async () => { await tamSurumEkrani(); }], ['SATIN ALIMI GERİ YÜKLE', async () => { await G.soyle((await geriYukle()) ? 'Tam Sürüm geri yüklendi.' : 'Bu hesapta bir satın alma bulunamadı.'); }]);
    if (mobil()) l.push(['PUAN VER', puanVer]);
    const BO = window.BildirimOrtak;
    if (BO && BO.var()) l.push([(dilAl() === 'en' ? 'NOTIFICATIONS: ' : 'BİLDİRİMLER: ') + (BO.acikMi() ? (dilAl() === 'en' ? 'ON' : 'AÇIK') : (dilAl() === 'en' ? 'OFF' : 'KAPALI')), async () => BO.degistir()]);
    if (window.Vitrin && window.Vitrin.liste().length) l.push(['DİĞER OYUNLARIMIZ', () => window.Vitrin.ac()]);
    l.push(['ARKADAŞINA ÖNER', paylas], ['BİZE YAZ', async () => bizeYaz()], ['VERİLERİMİ SİL', verileriSil], [`GERİ  (${SURUM})`, null]);
    const i = await G.secim(l.map((x) => x[0]), 4, 0);
    if (!l[i][1]) return;
    await l[i][1]();
  }
}
