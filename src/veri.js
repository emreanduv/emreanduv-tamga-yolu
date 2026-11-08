// Tamga Yolu — tipler, hamleler, yaratıklar ve eşyalar
import * as C from './cizimler.js';

// ---- TİPLER ----
export const TIP = {
  boz:   { ad: 'BOZ',   renk: '#a89a80' },
  od:    { ad: 'OD',    renk: '#e0602a' },
  su:    { ad: 'SU',    renk: '#3f7fb5' },
  agac:  { ad: 'AĞAÇ',  renk: '#5f8f3a' },
  yer:   { ad: 'YER',   renk: '#a0703a' },
  yel:   { ad: 'YEL',   renk: '#8fc0c8' },
  demir: { ad: 'DEMİR', renk: '#8a909a' },
  gok:   { ad: 'GÖK',   renk: '#5a8fd8' },
  kara:  { ad: 'KARA',  renk: '#6a4a9a' },
};

// saldıran → savunan: çarpan (yazılmayan 1)
const T = {
  boz:   { demir: 0.5, kara: 0.5 },
  od:    { agac: 2, demir: 2, su: 0.5, yer: 0.5, od: 0.5 },
  su:    { od: 2, yer: 2, su: 0.5, agac: 0.5 },
  agac:  { su: 2, yer: 2, od: 0.5, yel: 0.5, agac: 0.5, demir: 0.5 },
  yer:   { od: 2, demir: 2, agac: 0.5, yel: 0.5 },
  yel:   { agac: 2, kara: 2, demir: 0.5, yer: 0.5 },
  demir: { kara: 2, yel: 2, od: 0.5, su: 0.5, demir: 0.5 },   // kötü ruhlar demirden korkar
  gok:   { kara: 2, yel: 2, demir: 0.5, gok: 0.5 },
  kara:  { gok: 2, boz: 2, od: 0.5, kara: 0.5, demir: 0.5 },  // ateş ve demir kötülüğü kovar
};
export function etki(saldiri, tipler) {
  return tipler.reduce((c, t) => c * ((T[saldiri] && T[saldiri][t]) ?? 1), 1);
}

// ---- HAMLELER ----
// guc 0 = durum hamlesi. etki: dAtk/dDef (rakip kademe), kAtk/kDef (kendi kademe), uyku, zehir, sifa
export const HAMLE = {
  carp:       { ad: 'ÇARPMA',        tip: 'boz',   guc: 40, isabet: 100, pp: 35 },
  tirmala:    { ad: 'TIRMALA',       tip: 'boz',   guc: 40, isabet: 100, pp: 35 },
  kafa:       { ad: 'KAFA ATMA',     tip: 'boz',   guc: 70, isabet: 100, pp: 15 },
  dortnala:   { ad: 'DÖRTNALA',      tip: 'boz',   guc: 65, isabet: 100, pp: 20, once: true },
  hirla:      { ad: 'HIRLAMA',       tip: 'boz',   guc: 0,  isabet: 100, pp: 40, etki: { dAtk: -1 } },
  kisner:     { ad: 'KİŞNEME',       tip: 'boz',   guc: 0,  isabet: 100, pp: 40, etki: { dAtk: -1 } },
  ulu:        { ad: 'ULUMA',         tip: 'gok',   guc: 0,  isabet: 100, pp: 30, etki: { kAtk: 1 } },
  gokpence:   { ad: 'GÖK PENÇE',     tip: 'gok',   guc: 50, isabet: 100, pp: 25 },
  aykurt:     { ad: 'AY ULUMASI',    tip: 'gok',   guc: 80, isabet: 100, pp: 15 },
  gokgurultu: { ad: 'GÖK GÜRÜLTÜSÜ', tip: 'gok',   guc: 100, isabet: 85, pp: 10 },
  yeltoynak:  { ad: 'YEL TOYNAK',    tip: 'yel',   guc: 45, isabet: 100, pp: 25 },
  kanat:      { ad: 'KANAT ÇIRP',    tip: 'yel',   guc: 40, isabet: 100, pp: 35 },
  pike:       { ad: 'PİKE',          tip: 'yel',   guc: 70, isabet: 95,  pp: 15 },
  kasirga:    { ad: 'KASIRGA',       tip: 'yel',   guc: 80, isabet: 95,  pp: 15 },
  gokkanat:   { ad: 'GÖK KANAT',     tip: 'gok',   guc: 90, isabet: 100, pp: 10 },
  yaprak:     { ad: 'YAPRAK OKU',    tip: 'agac',  guc: 45, isabet: 100, pp: 25 },
  kok:        { ad: 'KÖK SARMAL',    tip: 'agac',  guc: 60, isabet: 95,  pp: 20 },
  tohum:      { ad: 'ŞİFA TOHUMU',   tip: 'agac',  guc: 0,  isabet: 100, pp: 10, etki: { sifa: 0.5 } },
  suserp:     { ad: 'SU SERPME',     tip: 'su',    guc: 40, isabet: 100, pp: 25 },
  dalga:      { ad: 'DALGA',         tip: 'su',    guc: 75, isabet: 100, pp: 15 },
  kayaat:     { ad: 'KAYA FIRLAT',   tip: 'yer',   guc: 50, isabet: 90,  pp: 20 },
  sertles:    { ad: 'SERTLEŞ',       tip: 'yer',   guc: 0,  isabet: 100, pp: 30, etki: { kDef: 1 } },
  sarsinti:   { ad: 'YER SARSINTISI',tip: 'yer',   guc: 90, isabet: 100, pp: 10 },
  kivilcim:   { ad: 'KIVILCIM',      tip: 'od',    guc: 40, isabet: 100, pp: 25 },
  alev:       { ad: 'ALEV DİLİ',     tip: 'od',    guc: 75, isabet: 100, pp: 15 },
  demirkafa:  { ad: 'DEMİR KAFA',    tip: 'demir', guc: 60, isabet: 100, pp: 20 },
  kalkan:     { ad: 'KALKAN',        tip: 'demir', guc: 0,  isabet: 100, pp: 15, etki: { kDef: 2 } },
  golgepence: { ad: 'GÖLGE PENÇE',   tip: 'kara',  guc: 50, isabet: 100, pp: 25 },
  isirik:     { ad: 'ISIRIK',        tip: 'kara',  guc: 60, isabet: 100, pp: 25 },
  ninni:      { ad: 'NİNNİ',         tip: 'kara',  guc: 0,  isabet: 60,  pp: 15, etki: { uyku: true } },
  zehirdis:   { ad: 'ZEHİRLİ DİŞ',   tip: 'kara',  guc: 35, isabet: 100, pp: 25, etki: { zehir: 0.3 } },
  gozdag:     { ad: 'GÖZ DAĞI',      tip: 'kara',  guc: 0,  isabet: 100, pp: 30, etki: { dDef: -1 } },
};

// ---- YARATIKLAR ----
// t: tipler, s: [can, saldırı, savunma, hız], y: yakalama (3–255), xp: ödül tabanı
// h: [[seviye, hamle]...], ev: [seviye, sonraki], c: çizim, r: renk değişimi
const AK = { g: '#dfe6ef', G: '#ffffff', k: '#3a4250', w: '#ffffff' };
const YELAT_R = { E: '#8a909a', e: '#5a5f66' };
export const YARATIK = {
  bozboru:   { no: 1, ad: 'BOZBÖRÜ', t: ['gok'], s: [45, 52, 43, 60], y: 45, xp: 64, c: C.YAVRU,
    ev: [16, 'gokboru'], h: [[1, 'tirmala'], [1, 'hirla'], [8, 'gokpence'], [12, 'isirik'], [15, 'ulu'], [20, 'aykurt'], [30, 'gokgurultu']],
    b: 'Yolunu kaybedenleri bozkırda bulup obaya döndürdüğü anlatılır. Sahibinden bir adım geri kalmaz.' },
  gokboru:   { no: 2, ad: 'GÖKBÖRÜ', t: ['gok'], s: [65, 72, 58, 78], y: 45, xp: 142, c: C.KURT,
    ev: [32, 'akboru'], h: [[1, 'tirmala'], [1, 'gokpence'], [12, 'isirik'], [15, 'ulu'], [20, 'aykurt'], [30, 'gokgurultu']],
    b: 'Tüyleri gök rengine çalar. Uluduğunda en uzak obadaki yoldaşlar bile başını kaldırır.' },
  akboru:    { no: 3, ad: 'AKBÖRÜ', t: ['gok', 'boz'], s: [85, 95, 76, 96], y: 45, xp: 220, c: C.KURT, r: AK,
    h: [[1, 'gokpence'], [1, 'aykurt'], [30, 'gokgurultu'], [40, 'kafa']],
    b: 'Yol göstericilerin en ulusu. Ak kürkü karanlıkta ay gibi parlar.' },
  aktay:     { no: 4, ad: 'AKTAY', t: ['yel'], s: [44, 50, 45, 62], y: 45, xp: 64, c: C.AT,
    ev: [16, 'yelati'], h: [[1, 'carp'], [1, 'kisner'], [8, 'yeltoynak'], [12, 'dortnala'], [20, 'kasirga'], [28, 'kafa']],
    b: 'Doğduğu gün ayağa kalkar, üçüncü gün rüzgârla yarışır. Sahibine sadakati dillere destandır.' },
  yelati:    { no: 5, ad: 'YELATI', t: ['yel'], s: [64, 70, 60, 80], y: 45, xp: 142, c: C.AT, r: YELAT_R,
    ev: [32, 'tulpar'], h: [[1, 'carp'], [1, 'yeltoynak'], [12, 'dortnala'], [20, 'kasirga'], [28, 'kafa']],
    b: 'Yelesi rüzgârda dalgalanınca ıslık sesi çıkar. Bir günde yedi ova aşar.' },
  tulpar:    { no: 6, ad: 'TULPAR', t: ['yel', 'gok'], s: [84, 92, 78, 100], y: 45, xp: 220, c: C.TULPAR,
    h: [[1, 'yeltoynak'], [1, 'kasirga'], [32, 'gokkanat'], [40, 'kafa']],
    b: 'Kanatlı at. Yalnız yürekli olanı sırtına alır ve göğün katlarına uçurur.' },
  dogancik:  { no: 7, ad: 'DOĞANCIK', t: ['yel', 'boz'], s: [40, 45, 35, 56], y: 255, xp: 50, c: C.BOZDOGAN,
    ev: [18, 'karakus'], h: [[1, 'kanat'], [1, 'hirla'], [9, 'carp'], [14, 'pike'], [22, 'kasirga']],
    b: 'Avcıların omzunda gezer. Çok uzaklardaki tavşanı bile görür.' },
  karakus:   { no: 8, ad: 'KARAKUŞ', t: ['yel', 'boz'], s: [63, 66, 55, 80], y: 120, xp: 150, c: C.KARAKUS,
    h: [[1, 'kanat'], [1, 'pike'], [22, 'kasirga'], [30, 'kafa']],
    b: 'Kanatlarını açınca gölgesi bütün bir obayı örter. Yiğitleri yer altından yeryüzüne taşıdığı söylenir.' },
  iye:       { no: 9, ad: 'ORMAN İYESİ', t: ['agac'], s: [50, 45, 55, 30], y: 190, xp: 64, c: C.IYE,
    h: [[1, 'carp'], [1, 'yaprak'], [10, 'tohum'], [15, 'kok'], [24, 'sertles']],
    b: 'Yaşlı ağaçların ruhu. Ormana saygı gösterenin yolunu açar, baltalayanınkini kapatır.' },
  suiyesi:   { no: 10, ad: 'SU İYESİ', t: ['su'], s: [48, 48, 50, 45], y: 190, xp: 64, c: C.SUIYESI,
    h: [[1, 'carp'], [1, 'suserp'], [12, 'gozdag'], [18, 'dalga']],
    b: 'Pınarların ve derelerin bekçisi. Suyu bulandıranı çabuk unutmaz.' },
  kayaiyesi: { no: 11, ad: 'KAYA İYESİ', t: ['yer'], s: [40, 70, 80, 20], y: 190, xp: 60, c: C.KAYAIYESI,
    ev: [25, 'tepegoz'], h: [[1, 'carp'], [1, 'sertles'], [8, 'kayaat'], [20, 'kafa'], [28, 'sarsinti']],
    b: 'Dağ yamaçlarında taş gibi uyur. Üzerine basan yolcuyu bir silkinmede yere serer.' },
  tepegoz:   { no: 12, ad: 'TEPEGÖZ', t: ['yer', 'boz'], s: [80, 100, 90, 30], y: 45, xp: 175, c: C.TEPEGOZ,
    h: [[1, 'kayaat'], [1, 'kafa'], [28, 'sarsinti']],
    b: 'Alnının ortasında tek gözü olan dev. Gözündeki yara iyileşirse yumuşar derler.' },
  alkarisi:  { no: 13, ad: 'ALKARISI', t: ['kara', 'su'], s: [45, 50, 40, 55], y: 90, xp: 90, c: C.ALKARISI,
    h: [[1, 'suserp'], [1, 'ninni'], [10, 'golgepence'], [18, 'dalga']],
    b: 'Saçları yosun gibi su kenarı ruhu. Demirden korkar; demir taşıyanın yanına sokulamaz.' },
  yarasa:    { no: 14, ad: 'KÖRYARASA', t: ['kara', 'yel'], s: [40, 45, 35, 55], y: 255, xp: 49, c: C.YARASA,
    h: [[1, 'kanat'], [1, 'zehirdis'], [12, 'golgepence']],
    b: 'Mağaraların karanlığında sürüyle uçar. Gözleri görmez ama hiçbir duvara çarpmaz.' },
  demircin:  { no: 15, ad: 'DEMİRCİN', t: ['demir'], s: [45, 60, 70, 35], y: 150, xp: 80, c: C.DEMIRCIN,
    h: [[1, 'carp'], [1, 'kalkan'], [10, 'demirkafa'], [22, 'kafa']],
    b: 'Ocakların başında doğar. Örsün sesini duyunca neşeyle zıplar.' },
  odiyesi:   { no: 16, ad: 'OD İYESİ', t: ['od'], s: [40, 60, 40, 60], y: 150, xp: 80, c: C.ODIYESI,
    h: [[1, 'kivilcim'], [1, 'hirla'], [14, 'alev']],
    b: 'Ocağın ateşini bekler. Ocağı söndürülen evden küsüp gider.' },
  akturna:   { no: 17, ad: 'AKTURNA', t: ['su', 'yel'], s: [55, 55, 50, 60], y: 120, xp: 100, c: C.AKTURNA,
    h: [[1, 'kanat'], [1, 'suserp'], [16, 'dalga'], [24, 'kasirga']],
    b: 'Göç yollarında haber taşır. Türkülerde sılayı özleyenin dertlerini dinler.' },
  batakcin:  { no: 18, ad: 'BATAKÇIN', t: ['kara', 'su'], s: [55, 60, 55, 40], y: 120, xp: 100, c: C.BATAKCIN,
    h: [[1, 'golgepence'], [1, 'suserp'], [18, 'dalga']],
    b: 'Sazlıkların ve batakların ruhu. Sisli gecelerde yolcuyu yanlış yöne çağırır.' },
  albasti:   { no: 19, ad: 'ALBASTI', t: ['kara'], s: [50, 65, 45, 65], y: 75, xp: 110, c: C.ALBASTI,
    h: [[1, 'golgepence'], [1, 'gozdag'], [14, 'ninni'], [20, 'isirik']],
    b: 'Gecenin en karanlık saatinde dolaşır. Ocak ateşi ve demir onu uzak tutar.' },
  sahmeran:  { no: 20, ad: 'ŞAHMERAN', t: ['agac', 'kara'], s: [70, 70, 65, 60], y: 25, xp: 180, c: C.SAHMERAN,
    h: [[1, 'tohum'], [1, 'zehirdis'], [1, 'kok']],
    b: 'Yılanların bilge şahı. Bütün otların şifasını bilir; sırrını saklayana bilgisini verir.' },
  kariyesi:  { no: 21, ad: 'KAR İYESİ', t: ['su'], s: [55, 55, 60, 50], y: 120, xp: 100, c: C.KARIYESI,
    h: [[1, 'suserp'], [1, 'sertles'], [20, 'dalga']],
    b: 'Tipinin içinden çıkar. Dağın sessizliğini bozmayan yolcuya yol açar.' },
  kumejderi: { no: 22, ad: 'KUM EJDERİ', t: ['yer'], s: [65, 80, 70, 50], y: 60, xp: 160, c: C.KUMEJDERI,
    h: [[1, 'kayaat'], [1, 'isirik'], [30, 'sarsinti']],
    b: 'Kızgın kumların altında yüzer gibi ilerler. Kuyuların yerini yalnız o bilir.' },
  evren:     { no: 23, ad: 'EVREN', t: ['od', 'gok'], s: [80, 100, 80, 80], y: 3, xp: 270, c: C.EVREN,
    h: [[1, 'alev'], [1, 'gokpence'], [1, 'gokgurultu']],
    b: 'Yeri göğü saran büyük ejder. Görenin pek azı başkasına anlatabilmiştir.' },
  bugra:     { no: 24, ad: 'BUĞRA', t: ['boz'], s: [75, 70, 60, 35], y: 90, xp: 120, c: C.BUGRA,
    h: [[1, 'carp'], [1, 'sertles'], [16, 'kafa']],
    b: 'Kervanların en güçlü erkek devesi. Bir hafta susuz yürür, yükünü hiç bırakmaz.' },
  yelbegen:  { no: 25, ad: 'YELBEGEN', t: ['kara', 'yer'], s: [90, 105, 80, 40], y: 15, xp: 230, c: C.YELBEGEN,
    h: [[1, 'kayaat'], [1, 'golgepence'], [1, 'sarsinti']],
    b: 'Yedi başlı dev. Başlarından biri uyusa öbürleri nöbet tutar.' },
};
export const BITIG_SIRA = Object.keys(YARATIK).sort((a, b) => YARATIK[a].no - YARATIK[b].no);

// ---- EŞYALAR ----
export const ESYA = {
  kement:  { ad: 'KEMENT',          fiyat: 200, a: 'Yabani yoldaşı yakalar.', savasta: true, kement: 1 },
  akement: { ad: 'AK KEMENT',       fiyat: 600, a: 'Kementten daha güçlü.', savasta: true, kement: 1.5 },
  ot:      { ad: 'ŞİFALI OT',       fiyat: 100, a: 'Canı 20 yeniler.', savasta: true, can: 20 },
  kimiz:   { ad: 'KIMIZ',           fiyat: 300, a: 'Canı 50 yeniler.', savasta: true, can: 50 },
  tutsu:   { ad: 'ARDIÇ TÜTSÜSÜ',   fiyat: 150, a: 'Uykuyu ve zehri giderir.', savasta: true, arin: true },
  dirilt:  { ad: 'DİRİLİK SUYU',    fiyat: 800, a: 'Bayılan yoldaşı yarı canla kaldırır.', savasta: true, dirilt: true },
};

// ---- YOLDAŞ NESNESİ ----
export const xpSeviye = (lv) => lv * lv * lv;

export function hesapla(m) {
  const d = YARATIK[m.id];
  const [bc, ba, bs, bh] = d.s;
  const f = (b) => Math.floor((b * 2 * m.lv) / 100) + 5;
  const eskiMax = m.maxCan || 0;
  m.maxCan = Math.floor((bc * 2 * m.lv) / 100) + m.lv + 10;
  m.atk = f(ba); m.def = f(bs); m.hiz = f(bh);
  if (m.can == null) m.can = m.maxCan;
  else if (eskiMax && m.can > 0) m.can = Math.min(m.maxCan, m.can + (m.maxCan - eskiMax));
  return m;
}

export function yeniYoldas(id, lv) {
  const d = YARATIK[id];
  const ogrendi = d.h.filter(([l]) => l <= lv).map(([, h]) => h);
  const son4 = [...new Set(ogrendi)].slice(-4);
  const m = { id, lv, xp: xpSeviye(lv), can: null, durum: null, hamle: son4.map((h) => ({ id: h, pp: HAMLE[h].pp })) };
  return hesapla(m);
}

export const ad = (m) => YARATIK[m.id].ad;
