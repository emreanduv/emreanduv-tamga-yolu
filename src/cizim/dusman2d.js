// Tamga Yolu 2D — Kurt Yolu ortak yaratık/düşman çizimlerinin (cizim/dusman.js) eski kalıplara asılması (Çizim planı B0c–B0e).
// Tamga Yolu'nun piksel kalıpları Kurt Yolu ile ortak (cizimler.js), kutular aynı: çizim 3 kat kutuda, burada 1/3 ölçek.
import { DUSMAN, kusHD, KUS_P } from './dusman.js';
import * as K from './kadro.js';
import { hdKaydet } from '../netlik.js';

const ucte = (ciz) => (g) => { g.scale(1 / 3, 1 / 3); ciz(g); };
// YARATIK kimliği → ortak çizim
const ESLE = {
  tulpar: 'tulpar', dogancik: 'bozdogan', karakus: 'karakus', iye: 'iye', suiyesi: 'suiyesi', kayaiyesi: 'kayaiyesi',
  tepegoz: 'tepegoz', alkarisi: 'alkarisi', yarasa: 'yarasa', demircin: 'demircin', odiyesi: 'odiyesi', akturna: 'akturna',
  batakcin: 'batakcin', albasti: 'albasti', sahmeran: 'sahmeran', kariyesi: 'kariyesi', kumejderi: 'kumejderi', evren: 'evren',
  yelbegen: 'yelbegen', erlikgolgesi: 'golge',
};
for (const [id, ad] of Object.entries(ESLE)) hdKaydet('y_' + id, ucte(DUSMAN[ad]));

// Aynı kuş gövdesinden türler (eski kalıbın renk değişimi yerine kendi paletleri)
const B = KUS_P.bozdogan;
const KUSLAR = {
  guvercin: { ...B, ana: '#8d8d86', acik: '#b4b2a8', koyu: '#5c5b56', gogus: '#b8b0bc', bas: '#5f7486', goz: '#e0602a', ayak: '#d8766a', hale: '210,210,230', benek: 'rgba(60,60,64,0.35)', yanak: '#4a6a7a', kuyrukBant: '#3a3a40' },
  sulun: { ...B, ana: '#a8322a', acik: '#d0603a', koyu: '#5a1a14', gogus: '#d08a3a', bas: '#2f6f4a', goz: '#f6c04a', ayak: '#8a8a80', hale: '240,140,80', benek: 'rgba(60,20,10,0.45)', yanak: '#e04a3a', kuyrukBant: '#5a3a1c' },
  kuzgun: { ...KUS_P.karakus, ana: '#2b2b33', acik: '#4a4a5c', koyu: '#101014', gogus: '#3a3a46', bas: '#22222a', goz: '#e9e6dc', ayak: '#3a3a40', hale: '120,120,190' },
  burkut: { ...B, ana: '#5a3a20', acik: '#8a6234', koyu: '#2a1a0c', gogus: '#6b4423', bas: '#c9a24a', goz: '#f6c04a', ayak: '#e0b048', hale: '240,200,120', benek: 'rgba(30,16,6,0.5)', yanak: '#3a2414', kuyrukBant: '#2a1a0c' },
  sungur: { ...KUS_P.karakus, ana: '#e9e6dc', acik: '#ffffff', koyu: '#9aa0a8', gogus: '#f4f1ea', bas: '#d8d8d0', goz: '#f6c04a', ayak: '#e0a83a', hale: '220,230,255', benek: 'rgba(60,60,70,0.45)' },
};
for (const [id, p] of Object.entries(KUSLAR)) hdKaydet('y_' + id, ucte((g) => kusHD(g, p)));

// Yoldaşlarda yol kişileri: Kara Tümen eri (öncü) önden ortak çizim, arkadan/yandan aynı palet ve miğfer biçimli külah
const TUMEN = { ...K.TEMUR_P, kaftan: '#3a3a46', kenar: '#a9aeb8', kusak: '#8a2222', salvar: '#26262c', cizme: '#3a2a20', yay: false, gomlek: '#7a2020', biyik: '#1a120a', sac: '#1a120a', sapka: 'kece', sapkaRenk: '#9aa0a8' };
for (const a of [0, 1, 2]) {
  const ek = a ? String(a) : '';
  hdKaydet(`k_oncu_asagi${ek}`, ucte(DUSMAN.oncu));
  hdKaydet(`k_oncu_yukari${ek}`, ucte((g) => K.insan(g, { ...TUMEN, arka: true, adim: a })));
  hdKaydet(`k_oncu_yan${ek}`, ucte((g) => K.insanYan(g, TUMEN, a)));
}
hdKaydet('karacor', ucte(DUSMAN.karacor));
