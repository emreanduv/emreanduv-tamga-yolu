// Dil: HD önizlemenin kendi metinleri + klasik oyunun sözlüğü (../../src/dil-en.json).
import EN from '../../src/dil-en.json';

const SOZ = {
  tr: {
    alt: 'HD ÖNİZLEME', basla: 'BAŞLA',
    ipucu: 'Yürü: çubuk / WASD · Konuş: A / Boşluk · Uzun otlara gir',
    korkut: ['<b>DEDE KORKUT:</b> Hoş geldin yiğit. Bu oba, yolun başladığı yerdir.', '<b>DEDE KORKUT:</b> Bozbörü seni seçti. Kurt, yolunu bilenle yürür.', '<b>DEDE KORKUT:</b> Doğudaki uzun otlara gir; yabaniler orada gezer. Haydi, yolun açık olsun!'],
    tug: '<b>TUĞ:</b> Rüzgârda dalgalanan obanın nişanı.', ates: '<b>OCAK:</b> Kımız kokusu, çıtırdayan odun… Ocak hiç sönmez.',
    yabani: (a) => `Yabani bir <b>${a}</b> çıktı!`, git: (a) => `Haydi <b>${a}</b>!`,
    kullandi: (a, h) => `<b>${a}</b> ${h} kullandı!`, etkili: 'Çok etkili!', azEtkili: 'Pek etkili olmadı…',
    bayildi: (a, b, xp) => `<b>${a}</b> bayıldı! ${b} ${xp} deneyim kazandı.`,
    son: 'Bu yalnız küçük bir önizleme. Tamga Yolu böyle görünebilir!', sv: 'Sv',
  },
  en: {
    alt: 'HD PREVIEW', basla: 'START',
    ipucu: 'Move: stick / WASD · Talk: A / Space · Walk into the tall grass',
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
export function dilAyarla(d) { dil = d; try { localStorage.setItem('mranduv.dil', d); } catch (e) { /* */ } document.documentElement.lang = d; }
export const T = () => SOZ[dil];
// Klasik oyunun Türkçe metnini (yaratık/hamle adı) seçili dile çevirir.
export const cevir = (s) => (dil === 'en' ? EN[s] ?? s : s);
