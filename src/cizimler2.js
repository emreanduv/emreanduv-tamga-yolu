// Tamga Yolu'nun kendi piksel çizimleri (Kurt Yolu paletiyle: cizimler.js içindeki P)
import { YAVRU, KURT, AT, AKTURNA, KARAKUS, TEMUR, SAKALLI } from './cizimler.js';

export const ARSLANCIK = [
  '............',
  '..kk....kk..',
  '.kDDkkkkDDk.',
  '.kDddddddDk.',
  'kFDdeddedDFk',
  'kFDddnnddDFk',
  '.kFDdkkdDFk.',
  '..kFDDDDFk..',
  '..kDDDDDDk..',
  '..kDdkkdDk..',
  '..kk....kk..',
];

export const ARSLAN = [
  '..kkkk................',
  '.kFOFFk...............',
  'kFOFOFFk..............',
  'kFOdeFFk..............',
  'kFOddnFkkkkkkkkkkkkk..',
  'kFOddddDDDDDDDDDDDDDk.',
  '.kFOFdDDDDDDDDDDDDDDkk',
  '..kFFDDDDDDDDDDDDDDk.kFk',
  '...kDDDDDDDDDDDDDDk...k',
  '...kDk.kDk....kDk.kDk..',
  '...kDk.kDk....kDk.kDk..',
  '...kkk.kkk....kkk.kkk..',
];
export const ULU_ARSLAN_R = { D: '#e0a83a', d: '#f6d37a', F: '#a8322a', O: '#e0602a' };

export const KANGAL_R = { g: '#c8b088', G: '#e8d8b0', w: '#1a120a', n: '#1a120a' };
export const KANGALCIK = YAVRU;
export const KANGAL = KURT;

export const VANKEDISI = [
  '.k.......k.',
  'kwk.....kwk',
  'kwwkkkkkwwk',
  'kwwwwwwwwwk',
  'kwBwwwwwzwk',
  'kwwwwUwwwwk',
  '.kwwwwwwwk.',
  '..kwwwwwwkkk',
  '..kwwwwwwwwk',
  '..kwk..kwkk.',
  '..kk....kk..',
];

// Leylek: turnanın kalıbı, kara kanatlar ve kızıl gaga
export const LEYLEK = AKTURNA.map((r, i) => (i >= 7 && i <= 9 ? r.replace(/w{3}/, 'xxx') : r));
export const LEYLEK_R = { u: '#e9e6dc', z: '#e04a3a' };

export const HUDHUD = [
  '..k.k.k.....',
  '..OkOkO.....',
  '...OOOO.....',
  '...kOOek....',
  '...kOOOkzzz.',
  '..kOOOOk....',
  '.kwkwkOOk...',
  'kwkwkwOOOk..',
  '.kkkkkkkk...',
  '....k.k.....',
  '....z.z.....',
];

export const BOZAYI = [
  '..kk....kk....',
  '.khHk..kHhk...',
  '.khhhkkhhhk...',
  'khhehhhhehhk..',
  'khhhhnnhhhhkkk',
  '.khhhhhhhhhhhhk',
  '.kHhhhhhhhhhhhk',
  '..khhhhhhhhhhk.',
  '..khhk.kk.khhk.',
  '..khhk....khhk.',
  '..kkkk....kkkk.',
];

export const PARS = [
  '.kk.................',
  'kDDk................',
  'kDeDk...............',
  'knDDDkkkkkkkkkkk....',
  '.kDDDDkDDDkDDDDk....',
  '..kDkDDDDkDDDkDDkkk.',
  '..kDDDDkDDDDkDDDk.Dk',
  '...kDDDDDDDDDDDk...k',
  '...kDk.kDk.kDk.kDk..',
  '...kkk.kkk.kkk.kkk..',
];

export const BALARISI = [
  '..ww..ww..',
  '.wwwkkwww.',
  '..wwkkww..',
  '..kzzkzk..',
  '.kzkzzkzk.',
  'kzzkzzkzzk',
  '.kzkzzkzk.',
  '..kkkkkk..',
  '....kk....',
  '.....k....',
];

export const KARAKONCOLOS = [
  '....kkkk....',
  '...kiAiAk...',
  '..kAAiAAAk..',
  '..kAwAAwAk..',
  '..kAeAAeAk..',
  '..kAAuuAAk..',
  '.kAAAAAAAAk.',
  'kAAkAAAAkAAk',
  'kAk.kAAk.kAk',
  'kAk.kAAk.kAk',
  '.k.kAAAAk.k.',
  '...kAk.kAk..',
  '...kAk.kAk..',
  '...kkk.kkk..',
];

export const TOSBAGA = [
  '....kkkkk......',
  '...kVvVvVk.....',
  '..kVvoVovVk....',
  '.kVoVvVvVoVk...',
  'kvVvVvVvVvVkkk.',
  'kvvvvvvvvvvkesk',
  '.kkkkkkkkkkkssk',
  '..kck....kck...',
  '..kk......kk...',
];

export const AKGEYIK = [
  '.T.T....T.T...',
  '.TTk....kTT...',
  '..TTk..kTT....',
  '...kTkkTk.....',
  '....kwwk......',
  '...kwewwk.....',
  '...knwwwk.....',
  '....kwwwkkkkk.',
  '....kwwwwwwwwk',
  '....kwwwwwwwwk',
  '.....kwwwwwwk.',
  '.....kwk..kwk.',
  '.....kwk..kwk.',
  '.....kzk..kzk.',
];

export const ANKA = [
  'kk............kk',
  'kvk...k..k...kvk',
  'kvVk.kzkkzk.kVvk',
  '.kvVkkVVVVkkVvk.',
  '..kvVVVeVVVVvk..',
  '...kvVVzzVVvk...',
  '....kvVVVVvk....',
  '.....kfVVfk.....',
  '....kfFkkFfk....',
  '...kfFk..kFfk...',
  '...kFk....kFk...',
  '....k......k....',
];

export const HUMA = KARAKUS;
export const HUMA_R = { x: '#e0a83a', X: '#f6d37a', z: '#ffffff', e: '#a8322a' };

export const ESEK = AT.map((r, i) => (i === 0 ? '.........k.k..' : i === 1 ? '.........kEkE.' : r));
export const ESEK_R = { E: '#8a909a', n: '#e9e6dc' };

// ---- kişiler ----
// Sarıklı, ak sakallı hoca
export const HOCA = SAKALLI.map((r, i) => (i === 0 ? '...kkkkkk...' : i === 1 ? '..khHhHhHk..' : i === 2 ? '..khhhhhhk..' : r));
// Uzun külahlı derviş
export const DERVIS = TEMUR.map((r, i) => (i === 0 ? '....kkkk....' : i === 1 ? '....khhk....' : i === 2 ? '...khhhhk...' : r));

// ---- 2. bölüm: demir yaratıkları ----
export const KALKANCIK = [
  '...kkkkkk...',
  '..kNNNNNNk..',
  '.kNMMMMMMNk.',
  'kNMNNNNNNMNk',
  'kNMNeNNeNMNk',
  'kNMNNNNNNMNk',
  'kNMNNyyNNMNk',
  'kNMNNNNNNMNk',
  '.kNMMMMMMNk.',
  '..kNNNNNNk..',
  '...kkkkkk...',
  '...kk..kk...',
];
export const ORSCUK = [
  'kkkkkkkkkkkk...',
  'kNNNNNNNNNNNkk.',
  'kMMMMMMMMMMMMNk',
  '.kMMeMMMeMMMkk.',
  '..kMMMMMMMMk...',
  '...kkMMMMkk....',
  '....kMMMMk.....',
  '...kMMMMMMk....',
  '..kMMMMMMMMk...',
  '..kkkkkkkkkk...',
];
export const KORUKIYESI = [
  '....ff......',
  '...fFFf.....',
  '..kkkkkkk...',
  '.kTTTTTTTk..',
  'kTTeTTTeTTkM',
  'kTTTTTTTTTkM',
  'kTTTTuuTTTkM',
  '.kTTTTTTTk..',
  '..kkTTTTk...',
  '...kTTTk....',
  '....kkk.....',
];

// ---- İpek yolu: tırtıl, koza, kelebek ----
export const IPEKCIK = [
  '............',
  '.........kk.',
  '..kkkkkkkVVk',
  '.kVvkVvkVevk',
  'kVvVkvVkVVVk',
  'kvvvkvvkvvkk',
  '.kzk.kzk.kk.',
  '..k...k.....',
];
export const KOZA = [
  '...kk...',
  '..kwwk..',
  '.kwiwwk.',
  '.kwwiwk.',
  'kwiwwiwk',
  'kweweiwk',
  'kwwiwwwk',
  '.kwwiwk.',
  '.kiwwwk.',
  '..kwwk..',
  '...kk...',
];
export const IPEKKELEBEGI = [
  'kk..........kk',
  'kpPk......kPpk',
  'kpwPk.kk.kPwpk',
  'kpwwPkekkPwwpk',
  '.kpwwPkkPwwpk.',
  '..kppPkkPppk..',
  '.kpwwPkkPwwpk.',
  'kpwwPk..kPwwpk',
  'kppk......kppk',
  '.kk........kk.',
];

// ---- İdil: işe yaramaz balık ve onun dönüştüğü ejder ----
export const BALIKCIK = [
  '....kkkk.....',
  '..kkUUUUkk.kk',
  '.kUUzUUUUUkUk',
  'kUUezUUUUUUUk',
  'kUnUUUzzUUkUk',
  '.kUUUzzzzUk.k',
  '..kkUUUUkk...',
  '....kkkk.....',
];
export const IDILEJDERI = [
  '..kk..............',
  '.kBBk.kk..........',
  'kBzBBkCBk.........',
  'kBeBBBCBk.........',
  'kUUBBBBk..........',
  '.kkkBBBk..kkkk....',
  '...kCBBBkkBBBBk...',
  '...kCCBBBBBCCBBk..',
  '....kCCBBBBBBCBk..',
  '.....kkCBBBBBBBk..',
  '.......kkkCCBBBk..',
  '..........kBBBk.kk',
  '...........kBBBkBk',
  '............kkkkk.',
];

// ---- 4. bölüm: gök yaratıkları ----
export const SIMSEKCIK = [
  '....kk....',
  '...kzzk...',
  '.kkzyyzkk.',
  'kzyyyyyyzk',
  'kzyeyyeyzk',
  'kzyyuuyyzk',
  '.kzyyyyzk.',
  '..kzkkzk..',
  '..kz..zk..',
  '...k..k...',
];
export const YILDIRIMIYESI = [
  '......k.......',
  '.....kzk...k..',
  '..k.kzyzk.kzk.',
  '.kzkzyyyzkzyk.',
  '.kzyyyyyyyyzk.',
  'kzyyByyyyByyzk',
  'kzyyeyyyyeyyzk',
  'kzyyyyyyyyyyzk',
  '.kzyyykkyyyzk.',
  '..kzyyyyyyzk..',
  '.kzkzyyyyzkzk.',
  'kzk.kzyyzk.kzk',
  'kk...kzzk...kk',
  '......kk......',
];
export const BULUTCUK = [
  '....kkkk......',
  '..kkiiiikkkk..',
  '.kiiiiiiiiiik.',
  'kiiiIiiiiIiiik',
  'kiiieiiiieiiik',
  'kIiiiiuuiiiiIk',
  '.kIIiiiiiiIIk.',
  '..kkIIIIIIkk..',
  '....kz..zk....',
];

// ---- 5. bölüm: Ötüken ----
export const FIDANCIK = [
  '...kk.kk...',
  '..kVVkVVk..',
  '..kVvVvVk..',
  '...kVVVk...',
  '....kTk....',
  '..kkTTTkk..',
  '.kTTTTTTTk.',
  '.kTeTTTeTk.',
  '.kTTTuTTTk.',
  '..kTTTTTk..',
  '..kk...kk..',
];
export const ULUCINAR = [
  '...kkkkkkkk...',
  '..kVVvVVvVVk..',
  '.kVvVVoVVvVVk.',
  'kVVoVvVVvVoVVk',
  'kVvVVVoVVVVvVk',
  '.kVVvVVVvVVVk.',
  '..kkkTTTTkkk..',
  '....kTTTTk....',
  '...kTeTTeTk...',
  '...kTTTTTTk...',
  '...kTTuuTTk...',
  '..kTTTTTTTTk..',
  '.kTk.kTTk.kTk.',
  'kTk..kTTk..kTk',
  'kk...kkkk...kk',
];
export const KARSAK = [
  'kk.......kk...',
  'kDk.....kDk...',
  'kDdkkkkkdDk...',
  'kDDDDDDDDDk...',
  'kDeDDDDDeDk...',
  '.kDDnDDDDk....',
  '..kwwwDDDDkkk.',
  '..kDDDDDDDDDdk',
  '..kDDDDDDDDkdk',
  '..kDk.kDk..kk.',
  '..kk..kk......',
];
export const SU_KARSAK_R = { D: '#3f7fb5', d: '#7fb8e0', w: '#dfe9f2' };
export const GOK_KARSAK_R = { D: '#e0a83a', d: '#f6d37a', w: '#ffffff' };
export const OD_KARSAK_R = { D: '#c94a35', d: '#f6b04a', w: '#f6d37a' };

// ---- 8. bölüm: Ergenekon taşlarından canlanan kadim yoldaşlar, Karaçor'un alaz kurdu ----
export const TASKANAT = [
  'k..............k',
  'gk............kg',
  'Ggk..kkkkk...kgG',
  'GGgkkgGGGGGkkgGG',
  '.GgggGGeGGwwkgG.',
  '..kgggGGGGkwkg..',
  '...kgggGGGgkk...',
  '....kgggggggk...',
  '.....kgk.kgk....',
  '.....kk..kk.....',
];
export const TASKANAT_R = { g: '#8a7a96', G: '#b8a8c4', w: '#e9e6dc' };
export const PULCUK = [
  '....kkkk....',
  '..kkdddDkk..',
  '.kdDDkkDDdk.',
  'kdDkkddkkDdk',
  'kDkdDkkDdkDk',
  'kDkdkzzkdkDk',
  'kDDkddddkDDk',
  '.kBBkkkkBBk.',
  'kBeBBBBBBeBk',
  '.kBkBkkBkBk.',
  '..k.k..k.k..',
];
export const KAYAKABUK_R = { d: '#8d8d86', D: '#45454f', B: '#2a5a8a', z: '#e04a3a' };
export const ALAZKURT_R = { g: '#2b2b33', G: '#45454f', w: '#e0602a', e: '#f6b04a', n: '#f6b04a' };

// ---- Başlangıç yoldaşları: al tay (OD) ve atmaca (YEL) soyları ----
export const ATMACA = [
  '....kkkk....',
  '...kTTTTk...',
  '..kTTTTwek..',
  '..kTTTwwwzk.',
  '..kTTTTwkk..',
  '.kTTTTwwwk..',
  '.kTkTwwgwk..',
  'kTTkTwgwwk..',
  'kTTkTwwgwk..',
  'kTkkTTwwk...',
  '.k.kkkzzk...',
  '......kzk...',
];
export const SUNGUR_R = { x: '#e9e6dc', X: '#9aa0a8' };
export const TUGRUL = [
  'kk......kk......kk',
  'kTk....kzzk....kTk',
  'kTTk..kTTTTk..kTTk',
  '.kTTkkTTeTTTkkTTk.',
  '.kTTTTTTTzzTTTTTk.',
  '..kTTTTTwwwTTTTk..',
  '...kTTTwwwwwTTk...',
  '....kkTwwwwwTk....',
  '......kTwwwTk.....',
  '.....kTkTTTkTk....',
  '....kTk.kzk.kTk...',
  '........kzk.......',
];
export const TUGRUL_R = { T: '#c8902a', w: '#f3e6c8' };
export const ALTAY_R = { E: '#c0682e', e: '#7a3418' };
export const ULU_AT = [
  '...........kkk..',
  '..........kNEEk.',
  '.........kNEEeEk',
  '........kNNEEEEn',
  '.......kNNEEEk..',
  '.kk...kNNEEEk...',
  'kNNkkkEEEEEEk...',
  'kNEEEEEEEEEEk...',
  'kNkEEEEEEEEEk...',
  '.k.kEEEEEEEEk...',
  '...kEk.kEk.kEk..',
  '...kEk.kEk.kEk..',
  '...kzk.kzk.kzk..',
];
export const YAGIZ_R = { E: '#6a3a20', e: '#3a1e10', n: '#2a1408', N: '#f6b04a', z: '#3a2a1c' };
export const KIRAT_R = { E: '#c8c8c0', e: '#2b2b33', n: '#5a5a5a', N: '#e0602a', z: '#3a2a1c' };

// ---- Bozkırın yeni yoldaşları (0.20) ----
// Malaklı: kangalın kalıbı, koyu bal rengi kürk ve kara maske
export const MALAKLI_R = { g: '#8a5a2e', G: '#b07a42', w: '#1a120a', n: '#1a120a' };

export const BAYKUSCUK = [
  '..k.....k..',
  '.kgk...kgk.',
  '.kgGkkkGgk.',
  'kgzzGgGzzgk',
  'kzeezgzeezk',
  'kgzzGlGzzgk',
  '.kgGGGGGgk.',
  '.kgGwGwGgk.',
  '..kgGGGgk..',
  '...klklk...',
];

export const BOZBAYKUS = [
  '..kk......kk..',
  '..kgk....kgk..',
  '..kgGkkkkGgk..',
  '.kgzzzGGzzzgk.',
  '.kzzeezGzeezzk',
  '.kgzzzlLzzzgk.',
  'kggGGGlLGGGggk',
  'kgGGwGwGwGwGgk',
  'kgGGGwGwGwGGgk',
  '.kgGGGGGGGGgk.',
  '..kgGGGGGGgk..',
  '...kgkllkgk...',
  '....kk..kk....',
];

export const KUZUCUK = [
  '..kkk.kkk...',
  '.kwwwkwwwk..',
  'kwwwwwwwwwk.',
  'kwkedddekwk.',
  'kwwkdndkwwk.',
  '.kwwkkkwwwwk',
  '.kwwwwwwwwwk',
  '.kwwwwwwwwwk',
  '..kdk..kdk..',
  '..kk....kk..',
];

export const KOCBASI = [
  '.kkkk...............',
  'kllLLk..............',
  'klkkLLk.............',
  'klkdkLk.............',
  'kLlkdddkkkkkkkkkk...',
  '.kkdeddwwwwwwwwwwk..',
  '..kdddwwwwwwwwwwwwk.',
  '..kndkwwwwwwwwwwwwk.',
  '...kkwwwwwwwwwwwwk..',
  '....kwwwwwwwwwwwwk..',
  '....kdk.kdk.kdk.kdk.',
  '....kkk.kkk.kkk.kkk.',
];

export const TAZI = [
  '..kk................',
  '.kdDk...............',
  'kddeDk..............',
  'nddDDDkkkkkkkkkkk.k.',
  'kkkDDDDDDDDDDDDDDkdk',
  '...kDDDDDDDDDDDDDkk.',
  '....kkDDDDDDDDDDk...',
  '.....kdk.kkkk.kdk...',
  '....kdk.......kdk...',
  '...kdk.........kdk..',
  '...kk...........kk..',
];

// ---- Anadolu ve bozkırın yeni yoldaşları (0.21) ----
export const TIFTIKCIK = KUZUCUK.map((r, i) => (i === 0 ? '..lk...kl...' : r));
export const TIFTIK_R = { w: '#f6f0dc', d: '#e8d8b0', l: '#a0703a' };
export const ANKARAKECISI = [
  '....kkkk............',
  '...klLlLk...........',
  '..kLlkkLk...........',
  '..kddk.kk...........',
  '.kdddkkkkkkkkkkkk...',
  '.kdedwwwwwwwwwwwwk..',
  '..kdddwwwwwwwwwwwwk.',
  '..kndkwwwwwwwwwwwwk.',
  '...kwwwwwwwwwwwwwk..',
  '....kwwwwwwwwwwwwk..',
  '....kwkwkwkwkwkwkw..',
  '....kdk.kdk.kdk.kdk.',
  '....kkk.kkk.kkk.kkk.',
];
export const KAZCIK = [
  '...kkk....',
  '..kwwek...',
  '..kwwwkFF.',
  '...kwwk...',
  '.kkkwwk...',
  'kwwwwwwk..',
  'kwwwwwwwk.',
  '.kwwwwwk..',
  '..kkkkk...',
  '...F.F....',
];
export const KARSKAZI = [
  '.....kkk......',
  '....kwwek.....',
  '....kwwwkFFf..',
  '.....kwwk.....',
  '.....kwwk.....',
  '..kkkkwwk.....',
  '.kGgGgwwwk....',
  'kwGgGgwwwwk...',
  'kwwGgGwwwwwk..',
  '.kwwwwwwwwk...',
  '..kkkkkkkk....',
  '....kf.kf.....',
  '....ff.ff.....',
];
export const ANKARAKEDISI = [
  '.k.......k...',
  'kwk.....kwk..',
  'kwwkkkkkwwk..',
  'kwwwwwwwwwk..',
  'kwVwwwwwVwk..',
  'kwwwwUwwwwk.k',
  '.kwwwwwwwk.kwk',
  '..kwwwwwwkkwwk',
  '..kwwwwwwwwwk.',
  '..kwk..kwkk...',
  '..kk....kk....',
];
export const ANKARAKEDISI_R = { w: '#ffffff' };
export const CEYLAN_R = { w: '#c8955a', T: '#3a2a1c', z: '#1a120a' };
export const SARLIK = [
  '.k...k..............',
  'kq...qk.............',
  'kqk.kqk.............',
  '.kqkqk..............',
  '.khhhkkkkkkkkkkk....',
  'khehhhhhhhhhhhhhk...',
  'khhhhHhHhHhHhHhhk...',
  'knhhkHhHhHhHhHhhhk..',
  '.kkkhhhhhhhhhhhhhk..',
  '...khhhhhhhhhhhhhk..',
  '...khkhkhkhkhkhkhk..',
  '....kck.kck.kck.kck.',
  '....kkk.kkk.kkk.kkk.',
];
export const KELAYNAK_R = { w: '#2b2b33', u: '#c94a35', z: '#a8322a', e: '#f6d37a' };
export const HAMSI_R = { U: '#7a9ab8', z: '#dfe9f2' };
export const KARABASAN_R = { A: '#2b2b33', a: '#1a120a', U: '#f6d37a', j: '#a8322a' };
export const CEYLAN = AKGEYIK.map((r, i) => (['....T..T......', '...T..T.......', '...kT.kT......', '....kTTk......'][i] || r));

// ---- Günümüzün efsaneleri ve simgeleri (0.22) ----
export const VANCANAVARI = [
  '.......kk.............',
  '......kxXk............',
  '.....kxeXk............',
  '.....kxXXkz...........',
  '......kxk.............',
  '......kxk...kk........',
  '......kxk..kxxk...kk..',
  '.....kxXk.kxXXk..kxk..',
  'BBBBBkxXkBkxXXkBBkxkBB',
  'CBCBCBkkBCBkkkBCBkkCBC',
  'BCBCBCBCBCBCBCBCBCBCBC',
];
export const VANCANAVARI_R = { x: '#1f3a3a', X: '#2f5a52', z: '#e04a3a' };
export const INCIKEFALI_R = { U: '#b8c4cc', z: '#f6b04a' };
export const AKBAS_R = { g: '#e9e6dc', G: '#ffffff', w: '#e9e6dc', n: '#1a120a' };

// ---- 114'e tamamlayan yoldaşlar (0.24) ----
export const KIRPI = [
  '...k.k.k....',
  '..kGkGkGk...',
  '.kGgGgGgGk..',
  'kGgGgGgGgGk.',
  'kgGgGgGgGgGk',
  'kdedgGgGgGgk',
  'kndddkkkkkk.',
  '.kkdk..kdk..',
  '...k....k...',
];
export const TAVSAN = [
  '..kk.kk.....',
  '.kwk.kwk....',
  '.kwk.kwk....',
  '.kwwkwwk....',
  'kwwwwwwwk...',
  'kwewwwwwwk..',
  'kwwnwwwwwwk.',
  '.kwwwwwwwwwk',
  '.kwwwwwwwwk.',
  '..kwk.kwkk..',
  '..kk...kk...',
];
export const YUNUS = [
  '.........kk.......',
  '........kIk.......',
  '....kkkkIIkkk.....',
  '..kkIIIIIIIIIkk...',
  '.kIIIIIIIIIIIIIk.k',
  'kIeIIIIIIIIIIIIkkIk',
  'kkiiiiIIIIIIIIIIIk.',
  '.k.kiiiiiiIIIkkk.kIk',
  '....kkkkkkkk......k',
];
