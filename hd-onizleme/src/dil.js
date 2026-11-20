// Dil: HD önizlemenin kendi metinleri + klasik oyunun sözlüğü (../../src/dil-en.json).
import { dilAyarla as klasikDil, t as klasikT } from '../../src/dil.js';

const SOZ = {
  tr: {
    alt: 'HD ÖNİZLEME', basla: 'BAŞLA',
    ipucu: 'Yürü: çubuk / WASD · Konuş: A / Boşluk · Menü: B / Esc',
    korkut: ['<b>DEDE KORKUT:</b> Hoş geldin yiğit. Bu oba, yolun başladığı yerdir.', '<b>DEDE KORKUT:</b> Bozbörü seni seçti. Kurt, yolunu bilenle yürür.', '<b>DEDE KORKUT:</b> Doğudaki uzun otlara gir; yabaniler orada gezer. Haydi, yolun açık olsun!'],
    tug: '<b>TUĞ:</b> Rüzgârda dalgalanan obanın nişanı.', ates: '<b>OCAK:</b> Kımız kokusu, çıtırdayan odun… Ocak hiç sönmez.',
    yabani: (a) => `Yabani bir <b>${a}</b> çıktı!`, git: (a) => `Haydi <b>${a}</b>!`,
    kullandi: (a, h) => `<b>${a}</b> ${h} kullandı!`, etkili: 'Çok etkili!', azEtkili: 'Pek etkili olmadı…',
    bayildi: (a, b, xp) => `<b>${a}</b> bayıldı! ${b} ${xp} deneyim kazandı.`,
    son: 'Bu yalnız küçük bir önizleme. Tamga Yolu böyle görünebilir!', sv: 'Sv',
  },
  en: {
    alt: 'HD PREVIEW', basla: 'START',
    ipucu: 'Move: stick / WASD · Talk: A / Space · Menu: B / Esc',
    korkut: ['<b>DEDE KORKUT:</b> Welcome, young hero. This camp is where your road begins.', '<b>DEDE KORKUT:</b> Bozbörü has chosen you. A wolf walks with one who knows the way.', '<b>DEDE KORKUT:</b> Go into the tall grass to the east; the wild ones roam there. Go, may your road be open!'],
    tug: '<b>TUĞ:</b> The camp\'s standard, waving in the wind.', ates: '<b>HEARTH:</b> The smell of kumis, crackling wood… this fire never goes out.',
    yabani: (a) => `A wild <b>${a}</b> appeared!`, git: (a) => `Go, <b>${a}</b>!`,
    kullandi: (a, h) => `<b>${a}</b> used ${h}!`, etkili: 'It\'s super effective!', azEtkili: 'It\'s not very effective…',
    bayildi: (a, b, xp) => `The wild <b>${a}</b> fainted! ${b} gained ${xp} experience.`,
    son: 'This is just a small preview of how Tamga Yolu could look!', sv: 'Lv',
  },
};

export let dil = 'tr';
try { dil = localStorage.getItem('mranduv.dil') || 'tr'; } catch (e) { /* */ }
export function dilAyarla(d) { dil = d; klasikDil(d); try { localStorage.setItem('mranduv.dil', d); } catch (e) { /* */ } document.documentElement.lang = d; sabitYazilar(); }
// index.html'deki sabit yazılar (sekme adı, MENÜ ve BİTİG düğmeleri): dil seçilince ve oyunda dil değişince
function sabitYazilar() {
  const en = dil === 'en', y = (id, s) => { const e = document.getElementById(id); if (e) e.textContent = s; };
  document.title = en ? 'Tamga Yolu · HD preview' : 'Tamga Yolu · HD önizleme';
  y('menuDug', en ? 'MENU' : 'MENÜ'); y('bitigAc', en ? 'BITIG' : 'BİTİG');
}
export const T = () => SOZ[dil];
// Klasik oyunun Türkçe metnini (yaratık/hamle/yer adı) seçili dile çevirir: klasik çevirmenle aynı
// (desenler, satır satır, İngilizcede İ → I: "İtil Limanı" → "Itil Harbor").
export const cevir = (s) => (dil === 'en' ? klasikT(s) : s);

// Dövüş metinleri (klasik oyunun dövüş cümleleri; İngilizcesi klasik sözlükle aynı).
import { YARATIK, HAMLE, ESYA, TIP } from '../../src/veri.js';
const b = (s) => `<b>${s}</b>`;
const STAT = { tr: { atk: 'saldırısı', def: 'savunması', hiz: 'hızı' }, en: { atk: 'Attack', def: 'Defense', hiz: 'Speed' } };
const DURUM = {
  tr: { zehir: 'zehirlendi!', yanik: 'yandı!', felc: 'felç oldu! Kolay kolay kıpırdayamaz!', donma: 'dondu!', sersem: 'sersemledi!' },
  en: { zehir: 'was poisoned!', yanik: 'was burned!', felc: 'is paralyzed! It may be unable to move!', donma: 'was frozen solid!', sersem: 'became confused!' },
};
export const DURUM_KISA = { tr: { zehir: 'ZHR', yanik: 'YNK', felc: 'FLÇ', donma: 'DON', uyku: 'UYK' }, en: { zehir: 'PSN', yanik: 'BRN', felc: 'PAR', donma: 'FRZ', uyku: 'SLP' } };
const MS = {
  tr: {
    ad: (m) => YARATIK[m.id].ad, yabaniAd: (m) => 'Yabani ' + YARATIK[m.id].ad,
    hamle: (id) => HAMLE[id].ad, esya: (id) => ESYA[id].ad, tip: (t) => TIP[t].ad,
    sv: 'Sv', ipucu: '<b>İPUCU:</b> SAVAŞ ile dört hamleden birini seç. Yabaninin canı azalınca HEYBE → KEMENT at; can ne kadar azsa yakalamak o kadar kolay.',
    savas: 'SAVAŞ', heybe: 'HEYBE', degis: 'DEĞİŞ', kac: 'KAÇ', geri: 'GERİ', neYapsin: (a) => `${b(a)} ne yapsın?`,
    kimCiksin: 'Kim çıksın?', heybeBos: 'Heyben boş.',
    yabaniCikti: (a) => `Yabani ${b(a)} çıktı!`, git: (a) => `Haydi ${b(a)}!`, don: (a) => `${b(a)}, dön!`,
    kullandi: (a, h) => `${b(a)}, ${h} kullandı!`, iskaladi: 'Ama ıskaladı!', kritik: 'Kritik vuruş!',
    etkili: 'Çok etkili!', azEtkili: 'Pek etkili olmadı…', hicEtkilenmedi: (a) => `${b(a)} hiç etkilenmedi!`,
    hicbirSey: 'Ama hiçbir şey olmadı!', birSeyOlmadi: 'Ama bir şey olmadı!', canDolu: 'Canı zaten dolu!',
    dustu: (a, k) => `${b(a)} ${STAT.tr[k]} düştü!`, dusmez: (a, k) => `${b(a)} ${STAT.tr[k]} daha fazla düşmez!`,
    yukseldi: (a, k) => `${b(a)} ${STAT.tr[k]} yükseldi!`, yukselmez: (a, k) => `${b(a)} ${STAT.tr[k]} daha fazla yükselmez!`,
    durumOldu: (a, d) => `${b(a)} ${DURUM.tr[d]}`, uyudu: (a) => `${b(a)} uykuya daldı!`,
    uyandi: (a) => `${b(a)} uyandı!`, uykuda: (a) => `${b(a)} derin uykuda…`, cozuldu: (a) => `${b(a)} çözüldü!`,
    donmus: (a) => `${b(a)} donmuş, kıpırdayamıyor!`, felcKipirdayamaz: (a) => `${b(a)} felç! Kıpırdayamıyor!`,
    kendineGeldi: (a) => `${b(a)} kendine geldi!`, sersemlemis: (a) => `${b(a)} sersemlemiş!`, kendineVurdu: 'Şaşırıp kendine vurdu!',
    atesleCozuldu: (a) => `${b(a)} ateşle çözüldü!`, aciCekiyor: (a, d) => `${b(a)} ${d === 'zehir' ? 'zehirden' : 'yanıktan'} acı çekiyor!`,
    bayildi: (a) => `${b(a)} bayıldı!`, xpKazandi: (a, x) => `${b(a)} ${x} deneyim kazandı!`,
    seviyeAtladi: (a, l) => `${b(a)} ${l}. seviyeye yükseldi!`, ogrendi: (a, h) => `${b(a)} ${h} öğrendi!`,
    ogrenemedi: (a, h) => `${b(a)} ${h} öğrenmek istiyor ama dört hamlesi dolu.`,
    firlatti: (e) => `Temür, ${e} fırlattı!`, yakaladin: (a) => `Yakaladın! ${b(a)} artık yoldaşın!`,
    kurtuldu: ['Eyvah! Kementten kurtuldu!', 'Az kalsın! Ama sıyrıldı!', 'Neredeyse yakalıyordun!', 'Hay aksi! Çok yaklaştın!'],
    sivistin: 'Sıvıştın!', kacamadin: 'Kaçamadın!', ppYok: 'Bu hamlenin gücü kalmadı!', etkisiz: 'Bir etkisi olmaz.',
    iyilesti: (a) => `${b(a)} iyileşti!`, zatenSavasta: (a) => `${b(a)} zaten savaşta!`, bayilanSavasamaz: 'Bayılan yoldaş savaşamaz!',
    gozKarardi: 'Temür\'ün gözleri karardı… Dede Korkut seni obaya taşıdı.', korkutSifa: 'Dede Korkut kopuzunu çaldı. Yoldaşların dinçleşti!',
  },
  en: {
    ad: (m) => cevir(YARATIK[m.id].ad), yabaniAd: (m) => 'Wild ' + cevir(YARATIK[m.id].ad),
    hamle: (id) => cevir(HAMLE[id].ad), esya: (id) => cevir(ESYA[id].ad), tip: (t) => cevir(TIP[t].ad),
    sv: 'Lv', ipucu: '<b>TIP:</b> Pick one of four moves with FIGHT. When the wild one is weak, use BAG → LASSO; the lower its health, the easier the catch.',
    savas: 'FIGHT', heybe: 'BAG', degis: 'SWITCH', kac: 'RUN', geri: 'BACK', neYapsin: (a) => `What will ${b(a)} do?`,
    kimCiksin: 'Who goes out?', heybeBos: 'Your bag is empty.',
    yabaniCikti: (a) => `A wild ${b(a)} appeared!`, git: (a) => `Go, ${b(a)}!`, don: (a) => `${b(a)}, come back!`,
    kullandi: (a, h) => `${b(a)} used ${h}!`, iskaladi: 'But it missed!', kritik: 'Critical hit!',
    etkili: 'It\'s super effective!', azEtkili: 'It\'s not very effective…', hicEtkilenmedi: (a) => `It doesn\'t affect ${b(a)}…`,
    hicbirSey: 'But nothing happened!', birSeyOlmadi: 'But it failed!', canDolu: 'Its health is already full!',
    dustu: (a, k) => `${b(a)}\'s ${STAT.en[k]} fell!`, dusmez: (a, k) => `${b(a)}\'s ${STAT.en[k]} won\'t go any lower!`,
    yukseldi: (a, k) => `${b(a)}\'s ${STAT.en[k]} rose!`, yukselmez: (a, k) => `${b(a)}\'s ${STAT.en[k]} won\'t go any higher!`,
    durumOldu: (a, d) => `${b(a)} ${DURUM.en[d]}`, uyudu: (a) => `${b(a)} fell asleep!`,
    uyandi: (a) => `${b(a)} woke up!`, uykuda: (a) => `${b(a)} is fast asleep…`, cozuldu: (a) => `${b(a)} thawed out!`,
    donmus: (a) => `${b(a)} is frozen solid!`, felcKipirdayamaz: (a) => `${b(a)} is paralyzed! It can\'t move!`,
    kendineGeldi: (a) => `${b(a)} snapped out of confusion!`, sersemlemis: (a) => `${b(a)} is confused!`, kendineVurdu: 'It hurt itself in its confusion!',
    atesleCozuldu: (a) => `The fire thawed ${b(a)}!`, aciCekiyor: (a, d) => `${b(a)} is hurt by its ${d === 'zehir' ? 'poison' : 'burn'}!`,
    bayildi: (a) => `${b(a)} fainted!`, xpKazandi: (a, x) => `${b(a)} gained ${x} experience!`,
    seviyeAtladi: (a, l) => `${b(a)} grew to level ${l}!`, ogrendi: (a, h) => `${b(a)} learned ${h}!`,
    ogrenemedi: (a, h) => `${b(a)} wants to learn ${h}, but already knows four moves.`,
    firlatti: (e) => `Temür threw a ${e}!`, yakaladin: (a) => `Gotcha! ${b(a)} is now your companion!`,
    kurtuldu: ['Oh no! It broke free!', 'Argh! Almost had it!', 'So close!', 'Shoot! It was so close, too!'],
    sivistin: 'Got away safely!', kacamadin: 'You couldn\'t get away!', ppYok: 'There\'s no power left for this move!', etkisiz: 'It won\'t have any effect.',
    iyilesti: (a) => `${b(a)} recovered!`, zatenSavasta: (a) => `${b(a)} is already out!`, bayilanSavasamaz: 'A fainted companion can\'t fight!',
    gozKarardi: 'Everything went dark… Dede Korkut carried you back to camp.', korkutSifa: 'Dede Korkut played his kopuz. Your companions are full of life again!',
  },
};
export const M = () => MS[dil];
export const durumKisa = (d) => DURUM_KISA[dil][d] || '';
