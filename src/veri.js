// Tamga Yolu — tipler, hamleler, yaratıklar ve eşyalar
import * as C from './cizimler.js';
import * as C2 from './cizimler2.js';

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
  od:    { agac: 2, demir: 2, gok: 2, su: 0.5, yer: 0.5, od: 0.5 },   // od göğü tutuşturur
  su:    { od: 2, yer: 2, su: 0.5, agac: 0.5 },
  agac:  { su: 2, yer: 2, od: 0.5, yel: 0.5, agac: 0.5, demir: 0.5 },
  yer:   { od: 2, demir: 2, agac: 0.5, yel: 0.5 },
  yel:   { agac: 2, kara: 2, od: 2, demir: 0.5, yer: 0.5 },          // yel odu söndürür
  demir: { kara: 2, yel: 2, od: 0.5, su: 0.5, demir: 0.5 },   // kötü ruhlar demirden korkar
  gok:   { kara: 2, yel: 2, demir: 0.5, gok: 0.5 },
  kara:  { gok: 2, boz: 2, od: 0.5, kara: 0.5, demir: 0.5 },  // ateş ve demir kötülüğü kovar
};
// Birinci nesildeki gibi: fiziksel tipler SALDIRI/SAVUNMA, özel tipler ÖZEL istatistiğini kullanır
export const OZEL_TIP = new Set(['od', 'su', 'agac', 'gok']);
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
  gokpence:   { ad: 'GÖK PENÇE',     tip: 'gok',   guc: 50, isabet: 100, pp: 25, etki: { felc: 0.1 } },
  gokcarp:    { ad: 'GÖK ÇARPMASI',  tip: 'gok',   guc: 0,  isabet: 90,  pp: 20, etki: { felc: 1 } },
  basdondur:  { ad: 'BAŞ DÖNDÜRME',  tip: 'yel',   guc: 0,  isabet: 75,  pp: 10, etki: { sersem: 1 } },
  korsacma:   { ad: 'KOR SAÇMA',     tip: 'od',    guc: 0,  isabet: 75,  pp: 15, etki: { yanik: 1 } },
  aykurt:     { ad: 'AY ULUMASI',    tip: 'gok',   guc: 80, isabet: 100, pp: 15 },
  gokgurultu: { ad: 'GÖK GÜRÜLTÜSÜ', tip: 'gok',   guc: 100, isabet: 85, pp: 10, etki: { felc: 0.3 } },
  yeltoynak:  { ad: 'YEL TOYNAK',    tip: 'yel',   guc: 45, isabet: 100, pp: 25 },
  kanat:      { ad: 'KANAT ÇIRP',    tip: 'yel',   guc: 40, isabet: 100, pp: 35 },
  pike:       { ad: 'PİKE',          tip: 'yel',   guc: 70, isabet: 95,  pp: 15 },
  kasirga:    { ad: 'KASIRGA',       tip: 'yel',   guc: 80, isabet: 95,  pp: 15, etki: { sersem: 0.2 } },
  gokkanat:   { ad: 'GÖK KANAT',     tip: 'gok',   guc: 90, isabet: 100, pp: 10 },
  yaprak:     { ad: 'YAPRAK OKU',    tip: 'agac',  guc: 45, isabet: 100, pp: 25 },
  kok:        { ad: 'KÖK SARMAL',    tip: 'agac',  guc: 60, isabet: 95,  pp: 20 },
  tohum:      { ad: 'ŞİFA TOHUMU',   tip: 'agac',  guc: 0,  isabet: 100, pp: 10, etki: { sifa: 0.5 } },
  suserp:     { ad: 'SU SERPME',     tip: 'su',    guc: 40, isabet: 100, pp: 25 },
  dalga:      { ad: 'DALGA',         tip: 'su',    guc: 75, isabet: 100, pp: 15 },
  kayaat:     { ad: 'KAYA FIRLAT',   tip: 'yer',   guc: 50, isabet: 90,  pp: 20 },
  sertles:    { ad: 'SERTLEŞ',       tip: 'yer',   guc: 0,  isabet: 100, pp: 30, etki: { kDef: 1 } },
  sarsinti:   { ad: 'YER SARSINTISI',tip: 'yer',   guc: 90, isabet: 100, pp: 10 },
  kivilcim:   { ad: 'KIVILCIM',      tip: 'od',    guc: 40, isabet: 100, pp: 25, etki: { yanik: 0.1 } },
  alev:       { ad: 'ALEV DİLİ',     tip: 'od',    guc: 75, isabet: 100, pp: 15, etki: { yanik: 0.1 } },
  demirkafa:  { ad: 'DEMİR KAFA',    tip: 'demir', guc: 60, isabet: 100, pp: 20 },
  kalkan:     { ad: 'KALKAN',        tip: 'demir', guc: 0,  isabet: 100, pp: 15, etki: { kDef: 2 } },
  golgepence: { ad: 'GÖLGE PENÇE',   tip: 'kara',  guc: 50, isabet: 100, pp: 25 },
  isirik:     { ad: 'ISIRIK',        tip: 'kara',  guc: 60, isabet: 100, pp: 25 },
  ninni:      { ad: 'NİNNİ',         tip: 'kara',  guc: 0,  isabet: 60,  pp: 15, etki: { uyku: true } },
  zehirdis:   { ad: 'ZEHİRLİ DİŞ',   tip: 'kara',  guc: 35, isabet: 100, pp: 25, etki: { zehir: 0.3 } },
  gozdag:     { ad: 'GÖZ DAĞI',      tip: 'kara',  guc: 0,  isabet: 100, pp: 30, etki: { dDef: -1 } },
  kukre:      { ad: 'KÜKREME',       tip: 'boz',   guc: 0,  isabet: 100, pp: 40, etki: { dAtk: -1 } },
  korpence:   { ad: 'KOR PENÇE',     tip: 'od',    guc: 55, isabet: 100, pp: 25 },
  gunes:      { ad: 'GÜNEŞ YELESİ',  tip: 'od',    guc: 95, isabet: 90,  pp: 10 },
  havla:      { ad: 'HAVLAMA',       tip: 'boz',   guc: 0,  isabet: 100, pp: 40, etki: { dAtk: -1 } },
  bekci:      { ad: 'BEKÇİ DİŞİ',    tip: 'yer',   guc: 60, isabet: 100, pp: 20 },
  mirla:      { ad: 'MIRLAMA',       tip: 'boz',   guc: 0,  isabet: 100, pp: 10, etki: { sifa: 0.5 } },
  gaga:       { ad: 'GAGA DARBESİ',  tip: 'yel',   guc: 60, isabet: 100, pp: 20 },
  tac:        { ad: 'TAÇ AÇMA',      tip: 'gok',   guc: 0,  isabet: 100, pp: 30, etki: { dDef: -1 } },
  kucak:      { ad: 'AYI KUCAĞI',    tip: 'boz',   guc: 75, isabet: 90,  pp: 15 },
  sicra:      { ad: 'SIÇRAYIŞ',      tip: 'boz',   guc: 55, isabet: 100, pp: 20, once: true },
  igne:       { ad: 'İĞNE',          tip: 'agac',  guc: 35, isabet: 100, pp: 30, etki: { zehir: 0.3 } },
  bal:        { ad: 'BAL SUNMA',     tip: 'agac',  guc: 0,  isabet: 100, pp: 10, etki: { sifa: 0.5 } },
  ayaz:       { ad: 'AYAZ',          tip: 'su',    guc: 65, isabet: 100, pp: 20, etki: { donma: 0.15 } },
  boynuz:     { ad: 'BOYNUZ',        tip: 'boz',   guc: 65, isabet: 100, pp: 20 },
  nur:        { ad: 'NUR IŞIĞI',     tip: 'gok',   guc: 90, isabet: 100, pp: 10 },
  kafalev:    { ad: 'KAF ALEVİ',     tip: 'od',    guc: 100, isabet: 90, pp: 10 },
  tekme:      { ad: 'ÇİFTE TEKME',   tip: 'boz',   guc: 60, isabet: 95,  pp: 20 },
  ipek:       { ad: 'İPEK AĞI',      tip: 'agac',  guc: 0,  isabet: 95,  pp: 40, etki: { dHiz: -1 } },
  tozlar:     { ad: 'ÇİÇEK TOZU',    tip: 'agac',  guc: 0,  isabet: 75,  pp: 15, etki: { uyku: true } },
  cirpin:     { ad: 'ÇIRPINMA',      tip: 'boz',   guc: 0,  isabet: 100, pp: 40, etki: { bos: true } },
  ejderofke:  { ad: 'EJDER ÖFKESİ',  tip: 'su',    guc: 90, isabet: 90,  pp: 10 },
  yildirim:   { ad: 'YILDIRIM',      tip: 'gok',   guc: 95, isabet: 100, pp: 15, etki: { felc: 0.1 } },
  zehirsac:   { ad: 'ZEHİR SAÇMA',   tip: 'kara',  guc: 0,  isabet: 85,  pp: 10, etki: { zehir: 1 } },
  korukufle:  { ad: 'KÖRÜK ÜFLE',    tip: 'od',    guc: 60, isabet: 100, pp: 20 },
  ors:        { ad: 'ÖRS DARBESİ',   tip: 'demir', guc: 80, isabet: 90,  pp: 15 },
  // ---- öğrenme listelerini dolduran yeni hamleler ----
  atil:       { ad: 'ATILIŞ',        tip: 'boz',   guc: 40, isabet: 100, pp: 30, once: true },
  govde:      { ad: 'GÖVDE ÇARPMASI', tip: 'boz',  guc: 85, isabet: 100, pp: 15, etki: { felc: 0.3 } },
  kudret:     { ad: 'KUDRET',        tip: 'boz',   guc: 110, isabet: 90, pp: 5 },
  simsek:     { ad: 'ŞİMŞEK',        tip: 'gok',   guc: 40, isabet: 100, pp: 30, etki: { felc: 0.1 } },
  gokdeler:   { ad: 'GÖK DELEN',     tip: 'gok',   guc: 65, isabet: 100, pp: 20 },
  toz:        { ad: 'TOZ BULUTU',    tip: 'yel',   guc: 0,  isabet: 100, pp: 20, etki: { dHiz: -1 } },
  firtina:    { ad: 'FIRTINA',       tip: 'yel',   guc: 95, isabet: 90,  pp: 10 },
  kor:        { ad: 'KOR ATEŞİ',     tip: 'od',    guc: 60, isabet: 100, pp: 20, etki: { yanik: 0.2 } },
  yangin:     { ad: 'YANGIN',        tip: 'od',    guc: 110, isabet: 85, pp: 5, etki: { yanik: 0.1 } },
  sarmasik:   { ad: 'SARMAŞIK',      tip: 'agac',  guc: 55, isabet: 100, pp: 25 },
  yaprakfirtina: { ad: 'YAPRAK FIRTINASI', tip: 'agac', guc: 90, isabet: 100, pp: 10 },
  uykuotu:    { ad: 'UYKU OTU',      tip: 'agac',  guc: 0,  isabet: 75,  pp: 15, etki: { uyku: 1 } },
  kopuk:      { ad: 'KÖPÜK',         tip: 'su',    guc: 30, isabet: 100, pp: 30, etki: { dHiz: -1 } },
  sel:        { ad: 'SEL',           tip: 'su',    guc: 110, isabet: 85, pp: 5 },
  camur:      { ad: 'ÇAMUR ATMA',    tip: 'yer',   guc: 55, isabet: 100, pp: 15 },
  kayakirma:  { ad: 'KAYA KIRMA',    tip: 'yer',   guc: 75, isabet: 90,  pp: 15 },
  celikkanat: { ad: 'ÇELİK KANAT',   tip: 'demir', guc: 70, isabet: 90,  pp: 25 },
  demirkuyruk:{ ad: 'DEMİR KUYRUK',  tip: 'demir', guc: 100, isabet: 75, pp: 15 },
  gece:       { ad: 'GECE KARASI',   tip: 'kara',  guc: 65, isabet: 100, pp: 15 },
  golgetop:   { ad: 'GÖLGE TOPU',    tip: 'kara',  guc: 80, isabet: 100, pp: 15 },
};

// ---- YARATIKLAR ----
// t: tipler, s: [can, saldırı, savunma, hız], y: yakalama (3–255), xp: ödül tabanı
// h: [[seviye, hamle]...], ev: [seviye, sonraki], c: çizim, r: renk değişimi
const AK = { g: '#dfe6ef', G: '#ffffff', k: '#3a4250', w: '#ffffff' };
const YELAT_R = { E: '#8a909a', e: '#5a5f66' };
export const YARATIK = {
  bozboru:   { no: 1, ad: 'BOZBÖRÜ', t: ['gok'], s: [45, 52, 43, 60], y: 45, xp: 64, c: C.YAVRU,
    ev: [16, 'gokboru'], h: [[1, 'tirmala'], [1, 'hirla'], [8, 'gokpence'], [11, 'gokcarp'], [12, 'isirik'], [15, 'ulu'], [20, 'aykurt'], [30, 'gokgurultu']],
    b: 'Yolunu kaybedenleri bozkırda bulup obaya döndürdüğü anlatılır. Sahibinden bir adım geri kalmaz.' },
  gokboru:   { no: 2, ad: 'GÖKBÖRÜ', t: ['gok'], s: [65, 72, 58, 78], y: 45, xp: 142, c: C.KURT,
    ev: [32, 'akboru'], h: [[1, 'tirmala'], [1, 'gokpence'], [12, 'isirik'], [15, 'ulu'], [20, 'aykurt'], [30, 'gokgurultu']],
    b: 'Tüyleri gök rengine çalar. Uluduğunda en uzak obadaki yoldaşlar bile başını kaldırır.' },
  akboru:    { no: 3, ad: 'AKBÖRÜ', t: ['gok', 'boz'], s: [85, 95, 76, 96], y: 45, xp: 220, c: C.KURT, r: AK,
    h: [[1, 'gokpence'], [1, 'aykurt'], [30, 'gokgurultu'], [40, 'kafa']],
    b: 'Yol göstericilerin en ulusu. Ak kürkü karanlıkta ay gibi parlar.' },
  aktay:     { no: 4, ad: 'ALTAY', t: ['od'], s: [44, 54, 42, 62], y: 45, xp: 64, c: C.AT, r: C2.ALTAY_R,
    ev: [16, 'yagiz'], h: [[1, 'carp'], [1, 'kisner'], [8, 'kivilcim'], [12, 'dortnala'], [14, 'korsacma'], [17, 'korpence'], [22, 'alev'], [30, 'gunes']],
    b: 'Al donlu bir tay. Kişnediğinde burnundan kıvılcım saçar. Doğduğu gün ayağa kalkar, sahibini bir daha bırakmaz.' },
  yagiz:     { no: 5, ad: 'YAĞIZ', t: ['od'], s: [64, 76, 58, 80], y: 45, xp: 142, c: C2.ULU_AT, r: C2.YAGIZ_R,
    ev: [32, 'kirat'], h: [[1, 'carp'], [1, 'kivilcim'], [12, 'dortnala'], [17, 'korpence'], [22, 'alev'], [30, 'gunes']],
    b: 'Kara donlu, ateş yeleli at. Dörtnala kalktığında toynaklarından kıvılcım sıçrar.' },
  kirat:     { no: 6, ad: 'KIRAT', t: ['od', 'boz'], s: [84, 98, 76, 98], y: 45, xp: 220, c: C2.ULU_AT, r: C2.KIRAT_R,
    h: [[1, 'alev'], [1, 'dortnala'], [30, 'gunes'], [40, 'kafa']],
    b: 'Dağların ardından gelen kır at. Yiğidini kırk gün kırk gece taşıdığı, bir sıçrayışta derin vadileri aştığı anlatılır.' },
  atmaca:    { ad: 'ATMACA', t: ['yel'], s: [40, 52, 40, 66], y: 45, xp: 64, c: C2.ATMACA,
    ev: [16, 'sungur'], h: [[1, 'gaga'], [1, 'hirla'], [8, 'kanat'], [12, 'pike'], [15, 'basdondur'], [20, 'kasirga'], [28, 'kafa']],
    b: 'Avcının eldiveninden havalanıp yine ona döner. Gözü öyle keskindir ki sahibinin yüzünü dağın ardından tanır.' },
  sungur:    { ad: 'SUNGUR', t: ['yel'], s: [62, 74, 56, 86], y: 45, xp: 142, c: C.KARAKUS, r: C2.SUNGUR_R,
    ev: [32, 'tugrul'], h: [[1, 'gaga'], [1, 'kanat'], [12, 'pike'], [15, 'basdondur'], [20, 'kasirga'], [28, 'kafa']],
    b: 'Ak tüylü avcı kuş. Boyların sancağında, beylerin kolunda durur.' },
  tugrul:    { ad: 'TUĞRUL', t: ['yel', 'gok'], s: [82, 96, 72, 104], y: 45, xp: 220, c: C2.TUGRUL, r: C2.TUGRUL_R,
    h: [[1, 'pike'], [1, 'kasirga'], [32, 'gokkanat'], [40, 'kafa']],
    b: 'Boyların ongun kuşu. Kanatlarını açtığında gölgesi yedi obayı birden örter.' },
  yelati:    { no: 7, ad: 'YELATI', t: ['yel'], s: [64, 70, 60, 80], y: 120, xp: 142, c: C.AT, r: YELAT_R,
    ev: [32, 'tulpar'], h: [[1, 'carp'], [1, 'yeltoynak'], [12, 'dortnala'], [20, 'kasirga'], [28, 'kafa']],
    b: 'Yelesi rüzgârda dalgalanınca ıslık sesi çıkar. Bir günde yedi ova aşar. Sürek alanlarında sürüyle koşar.' },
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
  kayaiyesi: { no: 11, ad: 'KAYA İYESİ', t: ['yer'], s: [40, 70, 80, 20, 30], y: 190, xp: 60, c: C.KAYAIYESI,
    ev: [25, 'tepegoz'], h: [[1, 'carp'], [1, 'sertles'], [8, 'kayaat'], [20, 'kafa'], [28, 'sarsinti']],
    b: 'Dağ yamaçlarında taş gibi uyur. Üzerine basan yolcuyu bir silkinmede yere serer.' },
  tepegoz:   { no: 12, ad: 'TEPEGÖZ', t: ['yer', 'boz'], s: [80, 100, 90, 30, 40], y: 45, xp: 175, c: C.TEPEGOZ,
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
  kumejderi: { no: 22, ad: 'KUM EJDERİ', t: ['yer'], s: [65, 80, 70, 50, 45], y: 60, xp: 160, c: C.KUMEJDERI,
    h: [[1, 'kayaat'], [1, 'isirik'], [30, 'sarsinti']],
    b: 'Kızgın kumların altında yüzer gibi ilerler. Kuyuların yerini yalnız o bilir.' },
  evren:     { no: 23, ad: 'EVREN', t: ['od', 'gok'], s: [80, 100, 80, 80], y: 3, xp: 270, c: C.EVREN,
    h: [[1, 'alev'], [1, 'gokpence'], [1, 'gokgurultu']],
    b: 'Yeri göğü saran büyük ejder. Görenin pek azı başkasına anlatabilmiştir.' },
  bugra:     { no: 24, ad: 'BUĞRA', t: ['boz'], s: [75, 70, 60, 35, 40], y: 90, xp: 120, c: C.BUGRA,
    h: [[1, 'carp'], [1, 'sertles'], [16, 'kafa']],
    b: 'Kervanların en güçlü erkek devesi. Bir hafta susuz yürür, yükünü hiç bırakmaz.' },
  yelbegen:  { no: 25, ad: 'YELBEGEN', t: ['kara', 'yer'], s: [90, 105, 80, 40], y: 15, xp: 230, c: C.YELBEGEN,
    h: [[1, 'kayaat'], [1, 'golgepence'], [1, 'sarsinti']],
    b: 'Yedi başlı dev. Başlarından biri uyusa öbürleri nöbet tutar.' },

  arslancik: { ad: 'ARSLANCIK', t: ['od'], s: [42, 56, 40, 62], y: 45, xp: 64, c: C2.ARSLANCIK,
    ev: [16, 'arslan'], h: [[1, 'tirmala'], [1, 'kukre'], [8, 'kivilcim'], [12, 'isirik'], [14, 'korsacma'], [17, 'korpence'], [22, 'alev'], [30, 'gunes']],
    b: 'Yelesi daha yeni çıkmaya başlar. Kükremeye çalışınca ağzından kıvılcım saçılır.' },
  arslan:    { ad: 'ARSLAN', t: ['od'], s: [62, 78, 56, 78], y: 45, xp: 142, c: C2.ARSLAN,
    ev: [32, 'uluarslan'], h: [[1, 'tirmala'], [1, 'kivilcim'], [12, 'isirik'], [17, 'korpence'], [22, 'alev'], [30, 'gunes']],
    b: 'Kapı taşlarına, kale burçlarına kazınan yiğitlik işareti. Yelesi güneş gibi parlar.' },
  uluarslan: { ad: 'ULU ARSLAN', t: ['od', 'gok'], s: [82, 100, 74, 94], y: 45, xp: 220, c: C2.ARSLAN, r: C2.ULU_ARSLAN_R,
    h: [[1, 'korpence'], [1, 'alev'], [30, 'gunes'], [40, 'kafa']],
    b: 'Sırtında güneşi taşıdığı söylenir. Kükremesi yedi vadide yankılanır.' },
  kangalcik: { ad: 'KANGALCIK', t: ['boz'], s: [50, 50, 50, 45], y: 120, xp: 60, c: C2.KANGALCIK, r: C2.KANGAL_R,
    ev: [20, 'kangal'], h: [[1, 'carp'], [1, 'havla'], [9, 'isirik'], [15, 'bekci']],
    b: 'Sürünün en küçük bekçisi. Daha yavruyken kurda bile kafa tutar.' },
  kangal:    { ad: 'KANGAL', t: ['boz', 'yer'], s: [80, 80, 75, 60], y: 60, xp: 160, c: C2.KANGAL, r: C2.KANGAL_R,
    h: [[1, 'isirik'], [1, 'havla'], [15, 'bekci'], [26, 'kafa']],
    b: 'Kara maskeli büyük bekçi. Sürüye yaklaşanı uzaktan sezer, bir kez havlar, ikinciye gerek kalmaz.' },
  vankedisi: { ad: 'VAN KEDİSİ', t: ['su', 'boz'], s: [45, 50, 40, 70], y: 120, xp: 75, c: C2.VANKEDISI,
    h: [[1, 'tirmala'], [1, 'suserp'], [10, 'mirla'], [16, 'dalga']],
    b: 'Bir gözü gök mavisi, öbürü kehribar. Kediler sudan kaçar ama o gölde yüzmeye bayılır.' },
  leylek:    { ad: 'LEYLEK', t: ['yel', 'su'], s: [55, 55, 50, 55], y: 120, xp: 90, c: C2.LEYLEK, r: C2.LEYLEK_R,
    h: [[1, 'kanat'], [1, 'gaga'], [14, 'suserp'], [22, 'kasirga']],
    b: 'Her yıl uzak diyarlara gidip döner. Damına yuva yaptığı eve uğur getirdiğine inanılır.' },
  hudhud:    { ad: 'HÜDHÜD', t: ['yel', 'gok'], s: [50, 55, 45, 75], y: 45, xp: 120, c: C2.HUDHUD,
    h: [[1, 'kanat'], [1, 'tac'], [12, 'gaga'], [20, 'nur']],
    b: 'Tepeliği taç gibi açılan haberci kuş. Kuşları uzak bir dağa, büyük bir buluşmaya götürdüğü anlatılır.' },
  bozayi:    { ad: 'BOZAYI', t: ['yer', 'boz'], s: [75, 75, 60, 35, 40], y: 90, xp: 130, c: C2.BOZAYI,
    h: [[1, 'carp'], [1, 'hirla'], [10, 'kucak'], [18, 'kayaat']],
    b: 'Dağların yalnız gezgini. Kışı uyuyarak geçirir, baharda balın kokusuna uyanır.' },
  pars:      { ad: 'PARS', t: ['kara', 'boz'], s: [55, 75, 45, 85], y: 75, xp: 130, c: C2.PARS,
    h: [[1, 'tirmala'], [1, 'gozdag'], [10, 'sicra'], [18, 'golgepence']],
    b: 'Anadolu dağlarının benekli kedisi. Kayalıklarda gölge gibi süzülür; onu görmek nasip işidir.' },
  balarisi:  { ad: 'BALARISI', t: ['agac', 'yel'], s: [35, 45, 35, 70], y: 190, xp: 50, c: C2.BALARISI,
    h: [[1, 'igne'], [1, 'kanat'], [10, 'bal']],
    b: 'Çiçekten çiçeğe koşar. Kovanına zarar gelmedikçe kimseyi sokmaz.' },
  karakoncolos: { ad: 'KARAKONCOLOS', t: ['kara', 'su'], s: [60, 65, 55, 50], y: 75, xp: 120, c: C2.KARAKONCOLOS,
    h: [[1, 'golgepence'], [1, 'gozdag'], [12, 'ayaz'], [20, 'ninni']],
    b: 'Zemheri gecelerinde kapıları çalar. Sorusuna doğru cevap vereni rahat bırakır.' },
  tosbaga:   { ad: 'TOSBAĞA', t: ['su', 'yer'], s: [60, 45, 90, 20], y: 150, xp: 80, c: C2.TOSBAGA,
    h: [[1, 'carp'], [1, 'kalkan'], [10, 'suserp'], [20, 'dalga']],
    b: 'Yavaş ama hiç durmadan yürür. Sırtındaki desenlerin eski bir haritayı gösterdiği söylenir.' },
  esek:      { ad: 'EŞEK', t: ['boz'], s: [60, 55, 55, 40, 40], y: 190, xp: 60, c: C2.ESEK, r: C2.ESEK_R,
    h: [[1, 'carp'], [1, 'sertles'], [12, 'tekme']],
    b: 'İnatçı ama çok sadık. Sahibinin her yolculuğunu ondan iyi bilir.' },
  ipekcik:   { ad: 'İPEKÇİK', t: ['agac'], s: [45, 30, 35, 45], y: 255, xp: 39, c: C2.IPEKCIK,
    ev: [7, 'koza'], h: [[1, 'carp'], [1, 'ipek']],
    b: 'Dut yapraklarıyla beslenir. Ördüğü ipek, kervanlarla dünyanın öbür ucuna kadar gider.' },
  koza:      { ad: 'KOZA', t: ['agac'], s: [50, 20, 55, 30], y: 120, xp: 72, c: C2.KOZA,
    ev: [10, 'ipekkelebegi'], h: [[1, 'sertles']],
    b: 'İpek ipliğinden örülmüş sert bir kabuk. İçinde sabırla bekler, hiç kıpırdamaz.' },
  ipekkelebegi: { ad: 'İPEK KELEBEĞİ', t: ['agac', 'yel'], s: [60, 45, 50, 70], y: 45, xp: 160, c: C2.IPEKKELEBEGI,
    h: [[1, 'kanat'], [10, 'tozlar'], [10, 'yaprak'], [14, 'ipek'], [20, 'kasirga']],
    b: 'Kanatları ipek gibi parlar. Uçtuğu yere bereket getirdiğine inanılır.' },
  balikcik:  { ad: 'BALIKÇIK', t: ['su'], s: [20, 10, 55, 80, 20], y: 255, xp: 20, c: C2.BALIKCIK,
    ev: [20, 'idilejderi'], h: [[1, 'cirpin'], [15, 'carp']],
    b: 'Dünyanın en işe yaramaz yoldaşı diye bilinir. Bütün gün çırpınır durur. Ama sabredene büyük bir sır saklar.' },
  idilejderi: { ad: 'İDİL EJDERİ', t: ['su', 'yel'], s: [95, 125, 79, 81, 100], y: 45, xp: 214, c: C2.IDILEJDERI,
    h: [[1, 'isirik'], [20, 'ejderofke'], [25, 'gozdag'], [32, 'dalga'], [41, 'kasirga']],
    b: 'Irmağın en derin yerinde uyur. Öfkelenince taşkınlar koparır; balıkçılar onun bir zamanlar küçücük bir balık olduğuna inanmaz.' },
  simsekcik: { ad: 'ŞİMŞEKÇİK', t: ['gok'], s: [40, 45, 40, 90, 60], y: 190, xp: 66, c: C2.SIMSEKCIK,
    ev: [24, 'yildirimiyesi'], h: [[1, 'carp'], [1, 'gokcarp'], [9, 'gokpence'], [17, 'sertles'], [26, 'yildirim']],
    b: 'Fırtınalı gecelerde gökten düşen kıvılcımdan doğar. Tüyleri hep diken dikendir.' },
  yildirimiyesi: { ad: 'YILDIRIM İYESİ', t: ['gok'], s: [60, 70, 60, 105, 85], y: 75, xp: 150, c: C2.YILDIRIMIYESI,
    h: [[1, 'gokpence'], [1, 'gokcarp'], [26, 'yildirim'], [35, 'gokgurultu']],
    b: 'Kam davullarının sesine benzer bir gürültüyle gelir. Dokunduğu demir günlerce titrer.' },
  bulutcuk:  { ad: 'BULUTÇUK', t: ['gok', 'yel'], s: [50, 40, 50, 70, 70], y: 150, xp: 90, c: C2.BULUTCUK,
    h: [[1, 'kanat'], [1, 'gokcarp'], [14, 'gokpence'], [22, 'basdondur'], [30, 'kasirga']],
    b: 'Yaz göğünde tek başına dolaşan küçük bir bulut. Kızınca içinden çatırtılar gelir.' },
  fidancik:  { ad: 'FİDANCIK', t: ['agac'], s: [45, 50, 55, 30, 75], y: 255, xp: 64, c: C2.FIDANCIK,
    ev: [21, 'ulucinar'], h: [[1, 'yaprak'], [1, 'sertles'], [12, 'tozlar'], [17, 'kok'], [24, 'tohum']],
    b: 'Ötüken ormanının toprağından fışkırır. Gece olunca köklerini çıkarıp dolaşır.' },
  ulucinar:  { ad: 'ULU ÇINAR', t: ['agac'], s: [80, 75, 85, 40, 95], y: 45, xp: 184, c: C2.ULUCINAR,
    h: [[1, 'yaprak'], [1, 'kok'], [24, 'tohum'], [30, 'sarsinti']],
    b: 'Yüzlerce yıllık bir çınarın ruhu. Gölgesinde dinlenen yolcunun yorgunluğu geçer.' },
  karsak:    { ad: 'KARSAK', t: ['boz'], s: [55, 55, 50, 55, 65], y: 45, xp: 92, c: C2.KARSAK,
    tas: { tas_su: 'sukarsagi', tas_gok: 'gokkarsagi', tas_od: 'odkarsagi' }, h: [[1, 'carp'], [1, 'tirmala'], [8, 'isirik'], [16, 'kafa']],
    b: 'Bozkırın sarı tilkisi. Hangi taşa dokunursa onun gücünü alıp bambaşka bir şeye dönüşür.' },
  sukarsagi: { ad: 'SU KARSAĞI', t: ['su'], s: [130, 65, 60, 65, 110], y: 45, xp: 196, c: C2.KARSAK, r: C2.SU_KARSAK_R,
    h: [[1, 'suserp'], [1, 'carp'], [16, 'dalga'], [36, 'ayaz']],
    b: 'Suya girince görünmez olur. Tüyleri yağmur kokar.' },
  gokkarsagi: { ad: 'GÖK KARSAĞI', t: ['gok'], s: [65, 65, 60, 130, 110], y: 45, xp: 197, c: C2.KARSAK, r: C2.GOK_KARSAK_R,
    h: [[1, 'gokcarp'], [1, 'carp'], [16, 'gokpence'], [36, 'yildirim']],
    b: 'Tüyleri iğne gibi dikilir. Koşarken arkasında şimşek izleri kalır.' },
  odkarsagi: { ad: 'OD KARSAĞI', t: ['od'], s: [65, 130, 60, 65, 110], y: 45, xp: 198, c: C2.KARSAK, r: C2.OD_KARSAK_R,
    h: [[1, 'kivilcim'], [1, 'carp'], [16, 'korpence'], [36, 'alev']],
    b: 'Yelesi ocak közü gibi yanar. Kış gecelerinde obaları ısıttığı anlatılır.' },
  erlikgolgesi: { ad: 'ERLİK GÖLGESİ', t: ['kara'], s: [45, 50, 45, 95, 100], y: 45, xp: 126, c: C.GOLGE,
    h: [[1, 'golgepence'], [1, 'gozdag'], [20, 'ninni'], [28, 'zehirsac'], [35, 'isirik']],
    b: 'Yer altı dünyasından sızan bir gölge. Kurganlarda dolaşır, sıcak bir nefes duyunca kaybolur.' },
  kalkancik: { ad: 'KALKANCIK', t: ['demir'], s: [50, 40, 95, 30], y: 150, xp: 90, c: C2.KALKANCIK,
    h: [[1, 'carp'], [1, 'kalkan'], [12, 'demirkafa'], [20, 'kafa']],
    b: 'Ergenekon\'un ocaklarında bir kalkanın kendi kendine canlanmasıyla doğduğu anlatılır. Ok işlemez.' },
  orscuk:    { ad: 'ÖRSÇÜK', t: ['demir', 'yer'], s: [60, 75, 85, 25], y: 90, xp: 130, c: C2.ORSCUK,
    h: [[1, 'carp'], [1, 'sertles'], [12, 'demirkafa'], [18, 'ors']],
    b: 'Yaşlı bir örsün ruhu. Üstünde ne kadar çok demir dövülmüşse o kadar güçlü olur.' },
  korukiyesi: { ad: 'KÖRÜK İYESİ', t: ['od', 'yel'], s: [50, 60, 45, 65], y: 120, xp: 100, c: C2.KORUKIYESI,
    h: [[1, 'kivilcim'], [1, 'kanat'], [12, 'korukufle'], [20, 'alev']],
    b: 'Demirci ocaklarını üfleyen ruh. Yetmiş körüğün bir arada öttüğü gün dağın eridiği anlatılır.' },
  akgeyik:   { ad: 'AK GEYİK', t: ['agac', 'gok'], s: [80, 80, 75, 95], y: 3, xp: 250, c: C2.AKGEYIK,
    h: [[1, 'yaprak'], [1, 'boynuz'], [1, 'nur']],
    b: 'Kaybolan yolculara görünür, onları yurduna kadar götürür, sonra ormanda kaybolur.' },
  // ---- bozkırın yeni yoldaşları ----
  malaklicik: { ad: 'MALAKLICIK', t: ['boz'], s: [55, 55, 55, 35], y: 120, xp: 62, c: C2.KANGALCIK, r: C2.MALAKLI_R,
    ev: [22, 'malakli'], h: [[1, 'carp'], [1, 'havla'], [9, 'isirik'], [16, 'sertles']],
    b: 'Kulakları yere değecek kadar sarkık bir yavru. Ayakları gövdesinden önce büyür.' },
  malakli:   { ad: 'MALAKLI', t: ['boz', 'demir'], s: [90, 85, 85, 45], y: 60, xp: 170, c: C2.KANGAL, r: C2.MALAKLI_R,
    h: [[1, 'isirik'], [1, 'havla'], [16, 'sertles'], [22, 'demirkuyruk'], [30, 'govde']],
    b: 'Aksaray bozkırının iri bekçisi. Çenesi demir gibidir; sürüye dadanan kurt o yoldan bir daha geçmez.' },
  baykuscuk: { ad: 'BAYKUŞÇUK', t: ['kara', 'yel'], s: [40, 40, 40, 50], y: 150, xp: 55, c: C2.BAYKUSCUK,
    ev: [20, 'bozbaykus'], h: [[1, 'gaga'], [1, 'ninni'], [10, 'golgepence']],
    b: 'Gündüz dalda uyuklar, gece gözlerini açar. Başını neredeyse tam arkasına çevirebilir.' },
  bozbaykus: { ad: 'BOZ BAYKUŞ', t: ['kara', 'yel'], s: [70, 70, 65, 75], y: 75, xp: 150, c: C2.BOZBAYKUS,
    h: [[1, 'gaga'], [1, 'ninni'], [20, 'golgepence'], [28, 'golgetop']],
    b: 'Kamların gece yoldaşı. Tüyü beşiğin başına asılırsa yavruya kötü göz değmezmiş.' },
  kuzucuk:   { ad: 'KUZUCUK', t: ['boz'], s: [45, 40, 50, 40], y: 190, xp: 50, c: C2.KUZUCUK,
    ev: [18, 'kocbasi'], h: [[1, 'carp'], [1, 'sertles'], [12, 'kafa']],
    b: 'Yünü kar gibi ak. Sürüden ayrılırsa melemesi yamaçlarda yankılanır.' },
  kocbasi:   { ad: 'KOÇBAŞI', t: ['boz', 'yer'], s: [75, 85, 80, 55], y: 75, xp: 155, c: C2.KOCBASI,
    h: [[1, 'kafa'], [1, 'sertles'], [18, 'sarsinti'], [26, 'kayakirma']],
    b: 'Kıvrık boynuzları kalkan gibidir. Eski mezar taşlarına koç başı oyulması ondanmış.' },
  tazi:      { ad: 'TAZI', t: ['yel', 'boz'], s: [55, 70, 45, 105], y: 75, xp: 120, c: C2.TAZI,
    h: [[1, 'atil'], [1, 'isirik'], [12, 'toz'], [20, 'pike']],
    b: 'Bozkırın en hızlı avcısı. Sahibinin atıyla yarışır, tavşanı atın önünde yakalar.' },
  // ---- Anadolu ve bozkırın yeni yoldaşları ----
  tiftikcik: { ad: 'TİFTİKÇİK', t: ['boz'], s: [45, 45, 45, 50], y: 190, xp: 52, c: C2.TIFTIKCIK, r: C2.TIFTIK_R,
    ev: [20, 'ankarakecisi'], h: [[1, 'carp'], [1, 'sertles'], [10, 'kafa']],
    b: 'Yaylaların oyuncu yavrusu. Daha boynuzları çıkmadan yünü ipek gibidir.' },
  ankarakecisi: { ad: 'ANKARA KEÇİSİ', t: ['boz', 'agac'], s: [75, 75, 70, 70], y: 75, xp: 150, c: C2.ANKARAKECISI, r: C2.TIFTIK_R,
    h: [[1, 'kafa'], [1, 'sertles'], [20, 'sarmasik'], [28, 'kudret']],
    b: 'Tiftiği ipekten yumuşaktır. Bir zamanlar bu yünden dokunan kumaşlar kervanlarla uzak diyarlara giderdi.' },
  kazcik:    { ad: 'KAZCIK', t: ['su'], s: [40, 40, 40, 40], y: 190, xp: 50, c: C2.KAZCIK,
    ev: [18, 'karskazi'], h: [[1, 'gaga'], [1, 'cirpin'], [9, 'kopuk']],
    b: 'Paytak paytak yürür ama kaçarken kimse yetişemez.' },
  karskazi:  { ad: 'KARS KAZI', t: ['su', 'yel'], s: [75, 70, 70, 65], y: 75, xp: 150, c: C2.KARSKAZI,
    h: [[1, 'gaga'], [1, 'kopuk'], [18, 'suserp'], [26, 'kanat']],
    b: 'Kars ovasının sert kışına dayanan iri ak kaz. Sürüsünü çoban gibi gözler, yabancıyı tıslayarak kovar.' },
  ankarakedisi: { ad: 'ANKARA KEDİSİ', t: ['boz'], s: [50, 55, 40, 80], y: 120, xp: 80, c: C2.ANKARAKEDISI, r: C2.ANKARAKEDISI_R,
    h: [[1, 'tirmala'], [1, 'mirla'], [12, 'atil']],
    b: 'Kar beyazı, ipek tüylü. Kuyruğunu bayrak gibi dik taşır; nereye gitse herkes ona bakar.' },
  ceylan:    { ad: 'CEYLAN', t: ['yel', 'agac'], s: [55, 60, 50, 100], y: 90, xp: 115, c: C2.CEYLAN, r: C2.CEYLAN_R,
    h: [[1, 'atil'], [1, 'toz'], [14, 'pike']],
    b: 'Bozkırda rüzgârdan hızlı koşar. Ozanlar en güzel gözleri hep ona benzetir.' },
  sarlik:    { ad: 'SARLIK', t: ['boz', 'su'], s: [95, 80, 85, 35], y: 60, xp: 165, c: C2.SARLIK,
    h: [[1, 'carp'], [1, 'sertles'], [16, 'ayaz'], [24, 'govde']],
    b: 'Altay dağlarının tüylü öküzü. Karlı geçitlerde kervanlara yol açar.' },
  kelaynak:  { ad: 'KELAYNAK', t: ['yel', 'kara'], s: [55, 65, 50, 70], y: 45, xp: 130, c: C.AKTURNA, r: C2.KELAYNAK_R,
    h: [[1, 'gaga'], [1, 'kanat'], [12, 'golgepence']],
    b: 'Fırat kıyısında yaşar. Göç zamanı yolcuların yolunu gösterdiğine inanılır.' },
  hamsi:     { ad: 'HAMSİ', t: ['su'], s: [30, 30, 30, 90], y: 255, xp: 30, c: C2.BALIKCIK, r: C2.HAMSI_R,
    h: [[1, 'cirpin'], [1, 'kopuk']],
    b: 'Karadeniz\'in gümüş balığı. Tek başına küçüktür ama sürüsü denizi kaynatır.' },
  karabasan: { ad: 'KARABASAN', t: ['kara'], s: [60, 70, 55, 70], y: 45, xp: 140, c: C.GOLGE, r: C2.KARABASAN_R,
    h: [[1, 'ninni'], [1, 'golgepence'], [20, 'golgetop']],
    b: 'Uyuyanın göğsüne çöken kara gölge. Bir dua, bir ninni duyunca kaçıp gider.' },
  // ---- günümüzün efsaneleri ve simgeleri ----
  akbas:     { ad: 'AKBAŞ', t: ['boz', 'gok'], s: [80, 75, 75, 70], y: 60, xp: 160, c: C.KURT, r: C2.AKBAS_R,
    h: [[1, 'isirik'], [1, 'havla'], [14, 'bekci'], [24, 'simsek']],
    b: 'Ak başlı çoban köpeği. Gece karanlığında bile sürüsünün başında bir fener gibi parlar.' },
  incikefali: { ad: 'İNCİ KEFALİ', t: ['su'], s: [45, 50, 40, 85], y: 190, xp: 60, c: C2.BALIKCIK, r: C2.INCIKEFALI_R,
    h: [[1, 'cirpin'], [1, 'kopuk'], [12, 'suserp']],
    b: 'Sodalı gölde yaşayabilen tek balık. Her bahar suyun tersine, doğduğu dereye geri yüzer.' },
  vancanavari: { ad: 'VAN GÖLÜ CANAVARI', t: ['su', 'kara'], s: [95, 95, 80, 70], y: 10, xp: 260, c: C2.VANCANAVARI, r: C2.VANCANAVARI_R,
    h: [[1, 'dalga'], [1, 'golgepence'], [30, 'ejderofke'], [45, 'sel']],
    b: 'Gölün ortasında bir görünüp bir kaybolur. Gördüm diyen çok, kanıtlayan yok.' },
  // ---- 114'e tamamlayan yoldaşlar ----
  maral: { ad: 'KIZIL GEYİK', t: ['agac', 'boz'], s: [70, 75, 65, 90], y: 60, xp: 150, c: C2.AKGEYIK, r: { w: '#a0522d' },
    h: [[1, 'atil'], [1, 'toz'], [18, 'sarmasik'], [30, 'govde']], b: 'Yazıtlı taşlara kazınan geyik. Boynuzlarını göğe kaldırınca dalları yıldızlara değermiş.' },
  kaplancik: { ad: 'KAPLANCIK', t: ['boz', 'kara'], s: [50, 60, 45, 65], y: 90, xp: 62, c: C2.ARSLANCIK, r: { D: '#e07a2a', d: '#f0a050', F: '#c85a1a' }, ev: [24, 'turankaplani'],
    h: [[1, 'tirmala'], [1, 'hirla'], [10, 'isirik']], b: 'Sazlıkta pusuya yatmayı öğrenen çizgili yavru. Kuyruğunu oynatmadan bekleyebilir.' },
  turankaplani: { ad: 'TURAN KAPLANI', t: ['boz', 'kara'], s: [90, 100, 75, 85], y: 45, xp: 180, c: C2.ARSLAN, r: { D: '#e07a2a', d: '#f0a050', F: '#2b2b33', O: '#e07a2a' },
    h: [[1, 'isirik'], [1, 'hirla'], [24, 'golgepence'], [34, 'kudret']], b: 'Bir zamanlar Hazar\'dan Ağrı\'ya kadar dolaşırdı. Bugün yalnız eski anlatılarda yaşıyor.' },
  gulyabani: { ad: 'GULYABANİ', t: ['kara', 'yer'], s: [75, 80, 70, 55], y: 45, xp: 150, c: C2.KARAKONCOLOS, r: { A: '#3f5a3a', i: '#c8d0a0', u: '#e0a83a' },
    h: [[1, 'golgepence'], [1, 'sarsinti'], [22, 'camur'], [32, 'gece']], b: 'Issız yollarda yolcuyu şaşırtan çöl ve harabe hayaleti. Yolunu bilen yolcudan korkar.' },
  burkut: { ad: 'BÜRKÜT', t: ['yel', 'boz'], s: [70, 85, 60, 85], y: 45, xp: 155, c: C.BOZDOGAN, r: { T: '#5a3a20' },
    h: [[1, 'gaga'], [1, 'pike'], [20, 'celikkanat'], [32, 'firtina']], b: 'Altay\'da kartalcıların koluna konan dev kartal. Kurt avına bile çıkar.' },
  kulan: { ad: 'KULAN', t: ['boz', 'yel'], s: [65, 65, 60, 95], y: 90, xp: 130, c: C2.ESEK, r: { E: '#c8a070' },
    h: [[1, 'atil'], [1, 'carp'], [16, 'toz'], [26, 'govde']], b: 'Bozkırın yaban eşeği. Sürüsüyle ufka doğru koşunca toz bulutu günlerce dinmez.' },
  argali: { ad: 'ARGALİ', t: ['yer', 'boz'], s: [80, 85, 85, 60], y: 60, xp: 160, c: C2.KOCBASI, r: { w: '#b8893e', d: '#e9e6dc' },
    h: [[1, 'kafa'], [1, 'sertles'], [20, 'kayakirma'], [30, 'kudret']], b: 'Altay\'ın dev yaban koçu. Kıvrık boynuzları bir yiğidin kolundan kalındır.' },
  irbis: { ad: 'İRBİS', t: ['su', 'kara'], s: [75, 85, 65, 95], y: 30, xp: 170, c: C2.PARS, r: { D: '#d8d8d0' },
    h: [[1, 'tirmala'], [1, 'ayaz'], [22, 'golgepence'], [34, 'gece']], b: 'Karlı dağların gri benekli kedisi. Kayalara karışır, nefes alışını bile duyamazsın.' },
  ahalteke: { ad: 'AHALTEKE', t: ['yel', 'gok'], s: [70, 80, 60, 110], y: 45, xp: 175, c: C.AT, r: { E: '#e0b050', n: '#c9a24a' },
    h: [[1, 'atil'], [1, 'kisner'], [20, 'simsek'], [32, 'gokdeler']], b: 'Kumların altın atı. Güneşte tüyü maden gibi parlar, çölde günlerce susuz koşar.' },
  alabalik: { ad: 'ALABALIK', t: ['su'], s: [50, 55, 50, 75], y: 190, xp: 60, c: C2.BALIKCIK, r: { U: '#8aa07a', z: '#e04a3a' },
    h: [[1, 'cirpin'], [1, 'kopuk'], [12, 'suserp']], b: 'Soğuk dağ derelerinin benekli balığı. Şelaleye karşı bile yüzer.' },
  mersin: { ad: 'MERSİN', t: ['su', 'yer'], s: [85, 70, 85, 45], y: 60, xp: 150, c: C2.BALIKCIK, r: { U: '#5a5f66', z: '#9aa0a8' },
    h: [[1, 'kopuk'], [1, 'sertles'], [24, 'camur'], [34, 'sel']], b: 'İdil\'in dibindeki kadim dev balık. Yüz yıl yaşadığı söylenir.' },
  kunduz: { ad: 'KUNDUZ', t: ['su', 'yer'], s: [60, 60, 70, 50], y: 120, xp: 100, c: C2.BOZAYI, r: { h: '#5a3a20', H: '#7a5230' },
    h: [[1, 'isirik'], [1, 'sertles'], [14, 'suserp'], [24, 'kayakirma']], b: 'Dere ağzına dallardan bent kurar. Ustalığını gören ahşap ustaları ona hayran kalır.' },
  gelinbocegi: { ad: 'GELİN BÖCEĞİ', t: ['agac'], s: [40, 40, 50, 60], y: 190, xp: 50, c: C2.BALARISI, r: { w: '#c8d0e0', z: '#e04a3a' },
    h: [[1, 'sarmasik'], [1, 'kopuk'], [10, 'uykuotu']], b: 'Eline konarsa uğur getirir derler. Kanatlarındaki benekleri sayan yaşını bilir.' },
  atesbocegi: { ad: 'ATEŞ BÖCEĞİ', t: ['od', 'agac'], s: [45, 50, 45, 75], y: 150, xp: 60, c: C2.BALARISI, r: { w: '#3a2a1c', z: '#f6d37a' },
    h: [[1, 'kor'], [1, 'simsek'], [14, 'sarmasik']], b: 'Yaz gecelerinde çayırları fenerle doldurur. Çocuklar onun ışığıyla masal dinler.' },
  guvercin: { ad: 'GÜVERCİN', t: ['yel', 'boz'], s: [55, 50, 50, 75], y: 190, xp: 60, c: C.BOZDOGAN, r: { T: '#8d8d86', z: '#b4b2a8' },
    h: [[1, 'gaga'], [1, 'kanat'], [14, 'atil']], b: 'Avlulu cami bahçelerinin sakin konuğu. Yem atana kanat çırparak teşekkür eder.' },
  tekir: { ad: 'TEKİR', t: ['boz'], s: [50, 55, 45, 85], y: 190, xp: 60, c: C2.ANKARAKEDISI, r: { w: '#b8893e' },
    h: [[1, 'tirmala'], [1, 'mirla'], [12, 'atil']], b: 'Şehrin sokaklarının sahibi. Her kapının önünde ona ayrılmış bir kap su vardır.' },
  marti: { ad: 'MARTI', t: ['su', 'yel'], s: [55, 60, 50, 70], y: 190, xp: 62, c: C2.LEYLEK, r: { u: '#f6b04a', x: '#8d8d86' },
    h: [[1, 'gaga'], [1, 'kanat'], [12, 'kopuk']], b: 'Vapurun peşinden gelir, havada simit kapar. Boğaz\'ın sesi onun çığlığıdır.' },
  kirpi: { ad: 'KİRPİ', t: ['agac', 'boz'], s: [55, 50, 75, 40], y: 190, xp: 58, c: C2.KIRPI,
    h: [[1, 'carp'], [1, 'sertles'], [12, 'sarmasik']], b: 'Bahçelerin gece bekçisi. Tehlike görünce dikenli bir top olur.' },
  caretta: { ad: 'CARETTA', t: ['su'], s: [75, 60, 90, 40], y: 45, xp: 150, c: C2.TOSBAGA, r: { V: '#b8893e', v: '#8a5a2e', o: '#6b4423' },
    h: [[1, 'kopuk'], [1, 'sertles'], [20, 'suserp'], [30, 'dalga']], b: 'Doğduğu kumsala dönüp yumurtlar. Yavruları ayın ışığına doğru denize koşar.' },
  flamingo: { ad: 'FLAMİNGO', t: ['yel', 'su'], s: [60, 60, 55, 75], y: 90, xp: 120, c: C2.LEYLEK, r: { w: '#f4a0b0', z: '#f4a0b0', u: '#1a120a' },
    h: [[1, 'gaga'], [1, 'kanat'], [16, 'kopuk'], [26, 'pike']], b: 'Tuz gölünün pembe kuşu. Binlercesi birden havalanınca göl kızıla boyanır.' },
  ankaratavsani: { ad: 'ANKARA TAVŞANI', t: ['boz'], s: [50, 45, 45, 85], y: 190, xp: 55, c: C2.TAVSAN,
    h: [[1, 'atil'], [1, 'carp'], [10, 'toz']], b: 'Yünü buluttan yumuşaktır. Kulaklarını dikince bütün çayırı dinler.' },
  turnacik: { ad: 'TURNACIK', t: ['su', 'yel'], s: [45, 45, 45, 55], y: 190, xp: 50, c: C2.KAZCIK, r: { w: '#b4b2a8' }, ev: [20, 'akturna'],
    h: [[1, 'gaga'], [1, 'cirpin'], [9, 'kopuk']], b: 'Uzun bacaklı gri yavru. Daha uçmayı bilmeden sürünün türküsünü öğrenir.' },
  yunus: { ad: 'YUNUS', t: ['su'], s: [70, 70, 60, 95], y: 60, xp: 150, c: C2.YUNUS,
    h: [[1, 'kopuk'], [1, 'atil'], [18, 'suserp'], [30, 'dalga']], b: 'Karadeniz\'in neşeli dalgıcı. Balıkçı teknelerinin önünde dalgalara takla atar.' },
  sulun: { ad: 'SÜLÜN', t: ['yel', 'agac'], s: [55, 60, 50, 70], y: 120, xp: 80, c: C.BOZDOGAN, r: { T: '#a8322a', z: '#4e7d3a' },
    h: [[1, 'gaga'], [1, 'kanat'], [14, 'sarmasik']], b: 'Karadeniz ormanlarının renkli kuşu. Kuyruğu bir kilim kadar desenlidir.' },
  kuzgun: { ad: 'KUZGUN', t: ['kara', 'yel'], s: [60, 70, 55, 75], y: 90, xp: 120, c: C.BOZDOGAN, r: { T: '#2b2b33', z: '#45454f' },
    h: [[1, 'gaga'], [1, 'kanat'], [16, 'golgepence'], [26, 'gece']], b: 'Ozanların türkülerinde haber getiren kara kuş. Gözünden hiçbir şey kaçmaz.' },
  anka:      { ad: 'ZÜMRÜDÜANKA', t: ['od', 'gok'], s: [100, 105, 90, 95], y: 3, xp: 300, c: C2.ANKA,
    h: [[1, 'gokkanat'], [1, 'kafalev'], [1, 'nur']],
    b: 'Dünyanın öbür ucundaki Kaf Dağı\'nda yaşar. Ona ulaşan yolcu aradığını kendinde bulur.' },
  huma:      { ad: 'HÜMA', t: ['gok', 'yel'], s: [100, 95, 95, 100], y: 3, xp: 300, c: C2.HUMA, r: C2.HUMA_R,
    h: [[1, 'gokkanat'], [1, 'kasirga'], [1, 'nur']],
    b: 'Hiç konmadan uçan altın kanatlı kuş. Gölgesi kimin üstüne düşerse onun bahtı açılır.' },
  taskanat:  { ad: 'TAŞKANAT', t: ['yer', 'yel'], s: [80, 105, 65, 130, 60], y: 45, xp: 202, c: C2.TASKANAT, r: C2.TASKANAT_R,
    h: [[1, 'kanat'], [1, 'isirik'], [33, 'pike'], [38, 'kayaat'], [45, 'sarsinti']],
    b: 'Ergenekon dağı erimeden önce göklerde uçarmış. Taşlaşmış yumurtasından bilginlerin sabrıyla yeniden doğdu.' },
  pulcuk:    { ad: 'PULCUK', t: ['yer', 'su'], s: [35, 80, 100, 35, 55], y: 45, xp: 99, c: C2.PULCUK,
    ev: [40, 'kayakabuk'], h: [[1, 'suserp'], [1, 'sertles'], [34, 'kayaat'], [39, 'dalga']],
    b: 'Dağların deniz olduğu çağdan kalma. Kabuğundaki halkaları sayan, dünyanın yaşını bilirmiş.' },
  kayakabuk: { ad: 'KAYA KABUK', t: ['yer', 'su'], s: [70, 115, 125, 55, 70], y: 45, xp: 199, c: C2.PULCUK, r: C2.KAYAKABUK_R,
    h: [[1, 'suserp'], [1, 'kayaat'], [40, 'dalga'], [46, 'sarsinti']],
    b: 'Kabuğu kaya kadar sert, pençesi kılıç kadar keskin. Kadim denizlerin bekçisi olduğu anlatılır.' },
  alazkurt:  { ad: 'ALAZ KURT', t: ['od', 'kara'], s: [80, 105, 70, 95, 90], y: 25, xp: 210, c: C.KURT, r: C2.ALAZKURT_R,
    h: [[1, 'isirik'], [1, 'korpence'], [30, 'alev'], [40, 'golgepence'], [48, 'gunes']],
    b: 'Gözlerinde kor yanan kara kurt. Yolunu kaybetmiş bir börünün öfkesinden doğduğu söylenir.' },
};

// ---- Öğrenme listelerini doldur (Yellow'daki gibi: her tür seviye atladıkça 7 kadar yeni hamle öğrenir) ----
// Elle yazılmış hamleler aynen kalır; eksikler türün kendi tiplerinden (az da BOZ'dan), güçsüzden güçlüye, boş seviyelere eklenir.
(function ogrenmeDoldur() {
  const EFS = ['evren', 'akgeyik', 'anka', 'huma', 'alazkurt'];
  const HEDEF = 7;
  for (const [id, Y] of Object.entries(YARATIK)) {
    const bilinen = new Set(Y.h.map(([, h]) => h));
    const sonra = Y.h.filter(([l]) => l > 1);
    let eksik = HEDEF - sonra.length;
    if (eksik <= 0) continue;
    const havuz = Object.entries(HAMLE)
      .filter(([h, H]) => !bilinen.has(h) && !H.bos && (Y.t.includes(H.tip) || H.tip === 'boz'))
      .sort((a, b) => (Y.t.includes(b[1].tip) - Y.t.includes(a[1].tip)) || ((a[1].guc || 30) - (b[1].guc || 30)));
    // önce kendi tipinden, BOZ en çok iki tane
    let boz = Y.t.includes('boz') ? 99 : 2;
    const sec = [];
    for (const [h, H] of havuz) { if (sec.length >= eksik) break; if (H.tip === 'boz' && !Y.t.includes('boz')) { if (boz-- <= 0) continue; } sec.push([h, H]); }
    sec.sort((a, b) => (a[1].guc || 30) - (b[1].guc || 30));
    const [ilk, son] = EFS.includes(id) ? [55, 95] : [7, 50];
    const dolu = new Set(Y.h.map(([l]) => l));
    const adim = (son - ilk) / Math.max(1, sec.length);
    sec.forEach(([h], i) => {
      let l = Math.round(ilk + adim * (i + 0.5));
      while (dolu.has(l)) l++;
      dolu.add(l); Y.h.push([l, h]);
    });
    Y.h.sort((a, b) => a[0] - b[0]);
  }
})();

// Bitig sırası: önce üç yol arkadaşı, sonra yollarda rastlananlar, en sonda efsaneler
const SIRA = ['bozboru', 'gokboru', 'akboru', 'aktay', 'yagiz', 'kirat', 'atmaca', 'sungur', 'tugrul', 'yelati', 'tulpar', 'arslancik', 'arslan', 'uluarslan',
  'dogancik', 'karakus', 'ipekcik', 'koza', 'ipekkelebegi', 'balarisi', 'fidancik', 'ulucinar', 'karsak', 'sukarsagi', 'gokkarsagi', 'odkarsagi', 'iye', 'suiyesi', 'vankedisi', 'leylek', 'hudhud', 'kangalcik', 'kangal', 'akbas', 'malaklicik', 'malakli', 'kuzucuk', 'kocbasi', 'tazi', 'baykuscuk', 'bozbaykus', 'tiftikcik', 'ankarakecisi', 'ankarakedisi', 'ceylan', 'sarlik', 'kazcik', 'karskazi', 'kelaynak', 'hamsi', 'incikefali', 'karabasan', 'maral', 'kaplancik', 'turankaplani', 'gulyabani', 'burkut', 'kulan', 'argali', 'irbis', 'ahalteke', 'alabalik', 'mersin', 'kunduz', 'gelinbocegi', 'atesbocegi', 'guvercin', 'tekir', 'marti', 'kirpi', 'caretta', 'flamingo', 'ankaratavsani', 'turnacik', 'yunus', 'sulun', 'kuzgun', 'esek',
  'alkarisi', 'kayaiyesi', 'tepegoz', 'demircin', 'odiyesi', 'yarasa', 'bozayi', 'pars', 'tosbaga', 'karakoncolos',
  'albasti', 'erlikgolgesi', 'kalkancik', 'orscuk', 'korukiyesi', 'balikcik', 'idilejderi', 'simsekcik', 'yildirimiyesi', 'bulutcuk', 'akturna', 'batakcin', 'kariyesi', 'kumejderi', 'bugra', 'sahmeran', 'yelbegen', 'taskanat', 'pulcuk', 'kayakabuk', 'vancanavari', 'alazkurt', 'evren', 'akgeyik', 'anka', 'huma'];
SIRA.forEach((id, i) => { YARATIK[id].no = i + 1; });
export const BITIG_SIRA = SIRA;

// ---- EŞYALAR ----
export const ESYA = {
  kement:  { ad: 'KEMENT',          fiyat: 200, a: 'Yabani yoldaşı yakalar.', savasta: true, kement: 1 },
  akement: { ad: 'AK KEMENT',       fiyat: 600, a: 'Kementten daha güçlü.', savasta: true, kement: 1.5 },
  ot:      { ad: 'ŞİFALI OT',       fiyat: 100, a: 'Canı 20 yeniler.', savasta: true, can: 20 },
  kimiz:   { ad: 'KIMIZ',           fiyat: 300, a: 'Canı 50 yeniler.', savasta: true, can: 50 },
  tutsu:   { ad: 'ARDIÇ TÜTSÜSÜ',   fiyat: 150, a: 'Uykuyu ve zehri giderir.', savasta: true, arin: true },
  dirilt:  { ad: 'DİRİLİK SUYU',    fiyat: 800, a: 'Bayılan yoldaşı yarı canla kaldırır.', savasta: true, dirilt: true },
  og_kayaat:  { ad: 'ÖĞRETİ: KAYA FIRLAT',  fiyat: 1500, ogret: 'kayaat',    a: 'Bir yoldaşa KAYA FIRLAT öğretir. Bir kez kullanılır.' },
  og_demir:   { ad: 'ÖĞRETİ: DEMİR KAFA',   fiyat: 2000, ogret: 'demirkafa', a: 'Bir yoldaşa DEMİR KAFA öğretir. Bir kez kullanılır.' },
  og_kafa:    { ad: 'ÖĞRETİ: KAFA ATMA',    fiyat: 2500, ogret: 'kafa',      a: 'Bir yoldaşa KAFA ATMA öğretir. Bir kez kullanılır.' },
  og_gokcarp: { ad: 'ÖĞRETİ: GÖK ÇARPMASI', fiyat: 1500, ogret: 'gokcarp',   a: 'Rakibi felç eder. Bir kez kullanılır.' },
  og_sertles: { ad: 'ÖĞRETİ: SERTLEŞ',      fiyat: 1000, ogret: 'sertles',   a: 'Savunmayı yükseltir. Bir kez kullanılır.' },
  og_dalga:   { ad: 'ÖĞRETİ: DALGA',        fiyat: 2000, ogret: 'dalga',     a: 'Bir yoldaşa DALGA öğretir. Bir kez kullanılır.' },
  kulce:      { ad: 'ALTIN KÜLÇE',          fiyat: 10000, a: 'Pırıl pırıl bir altın külçe. Pazarda iyi para eder.' },
  olta:       { ad: 'ESKİ OLTA',            fiyat: 0, anahtar: true, olta: true, a: 'Suya bakarken kullanılır. Bakalım ne vuracak?' },
  gemibelgesi: { ad: 'GEMİ BELGESİ',        fiyat: 0, anahtar: true, a: 'Kara Tümen\'in büyük gemisindeki şölene davetiye. Bilge Kayra verdi.' },
  og_yildirim: { ad: 'ÖĞRETİ: YILDIRIM',    fiyat: 3000, ogret: 'yildirim',  a: 'Bir yoldaşa YILDIRIM öğretir. Bir kez kullanılır.' },
  kes:        { ad: 'KES BİLGİSİ',          fiyat: 0, anahtar: true, a: 'Yolu kapatan fidanları kesmeyi öğretir. Fidana bakıp A tuşuna bas.' },
  binek:      { ad: 'BİNEK AT',             fiyat: 0, anahtar: true, binek: true, a: 'Açık havada heybeden kullanınca ata binersin, yine kullanınca inersin.' },
  tas_su:     { ad: 'SU TAŞI',              fiyat: 2100, tasi: true, a: 'Bazı yoldaşları dönüştürür. Mavi mavi parlar.' },
  tas_gok:    { ad: 'GÖK TAŞI',             fiyat: 2100, tasi: true, a: 'Bazı yoldaşları dönüştürür. İçinde şimşek çakar.' },
  tas_od:     { ad: 'OD TAŞI',              fiyat: 2100, tasi: true, a: 'Bazı yoldaşları dönüştürür. Dokununca ılık.' },
  og_kok:     { ad: 'ÖĞRETİ: KÖK SARMAL',   fiyat: 2000, ogret: 'kok',       a: 'Bir yoldaşa KÖK SARMAL öğretir. Bir kez kullanılır.' },
  ayna:       { ad: 'KAM AYNASI',           fiyat: 0, anahtar: true, a: 'Kamların bakır aynası. Gözle görülmeyen ruhları gösterir.' },
  og_zehir:   { ad: 'ÖĞRETİ: ZEHİR SAÇMA',  fiyat: 2500, ogret: 'zehirsac',  a: 'Rakibi kesin zehirler. Bir kez kullanılır.' },
  demiranahtar: { ad: 'DEMİR ANAHTAR',      fiyat: 0, anahtar: true, a: 'Kara Tümen kalesinin demir kapılarını açar.' },
  kopuz:      { ad: 'ESKİ KOPUZ',           fiyat: 0, anahtar: true, a: 'Ruh Ata\'nın kopuzu. Çalınca uyuyan her şey uyanır.' },
  yuz:        { ad: 'YÜZ BİLGİSİ',          fiyat: 0, anahtar: true, a: 'Sal kurup suda yüzmeyi öğretir. Suya bakıp A tuşuna bas.' },
  kopuzteli: { ad: 'KOPUZ TELİ',    fiyat: 0, anahtar: true, a: 'Dede Korkut\'un yaptırdığı yeni kopuz telleri. Ona götürülmeli.' },
  kanattasi: { ad: 'KANAT TAŞI',    fiyat: 0, anahtar: true, a: 'Ergenekon\'da bulunan taşlaşmış bir yumurta. İçinde kanat izleri var. Bilgeler canlandırabilir mi?' },
  balkaymak: { ad: 'BALLI KAYMAK',  fiyat: 1200, a: 'Canı 200 yeniler.', savasta: true, can: 200 },
  derman:    { ad: 'DERMAN',        fiyat: 2500, a: 'Canı tümüyle yeniler.', savasta: true, can: 999 },
  tuy:       { ad: 'KARTAL TÜYÜ',   fiyat: 0, anahtar: true, ucus: true, a: 'Açık havada kullanınca YEL ya da GÖK tipi yoldaşın seni uğradığın obalara uçurur.' },
  og_sarsinti: { ad: 'ÖĞRETİ: YER SARSINTISI', fiyat: 4000, ogret: 'sarsinti', a: 'Bir yoldaşa YER SARSINTISI öğretir. Bir kez kullanılır.' },
  pultasi:   { ad: 'PUL TAŞI',      fiyat: 0, anahtar: true, a: 'Ergenekon\'da bulunan taşlaşmış bir yumurta. Pul pul parlıyor. Bilgeler canlandırabilir mi?' },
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
  const bo = d.s[4] ?? Math.round((ba + bs) / 2 + (d.t.some((t) => OZEL_TIP.has(t)) ? 10 : -5));
  m.ozel = f(bo);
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

// Öğreti taşıyla öğrenilebilir mi: hamlenin tipi yoldaşın tiplerinden biriyse ya da BOZ ise
export function ogrenebilir(m, hamleId) {
  const t = HAMLE[hamleId].tip;
  const yakin = { yer: ['demir'], demir: ['yer'], gok: ['yel'], yel: ['gok'] };
  return t === 'boz' || YARATIK[m.id].t.some((x) => x === t || (yakin[x] || []).includes(t));
}
