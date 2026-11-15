// Tamga Yolu 2D — ortak kadronun (Kurt Yolu `cizim/kadro.js`) eski piksel kalıplara HD olarak asılması (Çizim planı B2).
// Anahtarlar ve ölçüler aynı: kişi 12×16, Dede Korkut 13×16, Bozbörü yavrusu 11×11, Gökbörü/Akbörü 27×13.
// Ortak kadro 3 kat büyük kutuda çizer (36×48…), burada 1/3 ölçekle kalıbın kutusuna oturur.
import * as K from './kadro.js';
import { hdKaydet } from '../netlik.js';

const T = K.TEMUR_P;
const kisi = (o) => ({ ...T, yay: false, biyik: null, sakal: null, ...o });
// Oba halkı ve yol arkadaşları: eski piksel renkleri (grafik.js KISI_RENK) korunarak giysi/başlık seçildi
export const KISI_P = {
  temur: T,
  aybike: { ...T, kaftan: '#2f6f6a', sapka: 'none', sac: '#2a1a12', gomlek: '#f3e6c8' },
  tarhan: kisi({ kaftan: '#5a3a80', kenar: '#c9a24a', kusak: '#c9a24a', sapkaRenk: '#5a3a80', kurkRenk: '#c9a24a', biyik: '#3a2414' }),
  ana: kisi({ kaftan: '#8a2a4a', kenar: '#e0a83a', sapka: 'yazma', sapkaRenk: '#e9e6dc', sac: '#4a3020' }),
  basat: kisi({ kaftan: '#3f6b2a', kenar: '#c9a24a', kusak: '#c9a24a', sapkaRenk: '#3f6b2a', kurkRenk: '#c9a24a', biyik: '#3a2414', yay: true }),
  avci: kisi({ kaftan: '#6b4423', kenar: '#a0703a', kusak: '#3a2a1c', sapkaRenk: '#5a4030', kurkRenk: '#3a2a1c', yay: true }),
  kiz: kisi({ kaftan: '#b8892e', kenar: '#a8322a', kusak: '#a8322a', sapka: 'yazma', sapkaRenk: '#a8322a', sac: '#2a1a12' }),
  yasli: kisi({ kaftan: '#5a5f66', kenar: '#c8c8d0', kusak: '#8a909a', sapka: 'kece', sapkaRenk: '#efe8d8', sac: '#dfe6ef', sakal: '#eef2f6' }),
  satici: kisi({ kaftan: '#2f5f8f', kenar: '#e0a83a', sapka: 'takke', sapkaRenk: '#2f5f8f', sac: '#1a120a', biyik: '#1a120a' }),
  sifaci: kisi({ kaftan: '#e9e6dc', kenar: '#3f7fb5', kusak: '#3f7fb5', sapka: 'takke', sapkaRenk: '#3f7fb5', sac: '#3a2a1c' }),
  cocuk: kisi({ kaftan: '#c94a35', kenar: '#e0a83a', sapka: 'none', sac: '#6b4423' }),
  er: kisi({ kaftan: '#a8322a', kenar: '#2b2b33', kusak: '#8d8d86', salvar: '#2b2b33', sapkaRenk: '#2b2b33', kurkRenk: '#1a120a', biyik: '#1a120a', yay: true }),
  hoca: kisi({ kaftan: '#3f6b2a', kenar: '#e0a83a', sapka: 'kece', sapkaRenk: '#f4f1ea', sac: '#e9e6dc', sakal: '#f4f1ea' }),
  dervis: kisi({ kaftan: '#e9e6dc', kenar: '#8a5a2e', kusak: '#8a5a2e', sapka: 'kece', sapkaRenk: '#a0703a', sac: '#5a3a1c', sakal: '#6b4423' }),
  asik: kisi({ kaftan: '#2f5f8f', kenar: '#c9a24a', kusak: '#c9a24a', sapkaRenk: '#2f5f8f', kurkRenk: '#3a2a1c', biyik: '#1a120a' }),
  nine: kisi({ kaftan: '#5a3a80', kenar: '#e0a83a', sapka: 'yazma', sapkaRenk: '#a8322a', sac: '#c8c8d0' }),
  ahi: kisi({ kaftan: '#6b4423', kenar: '#e9e6dc', kusak: '#e9e6dc', sapka: 'takke', sapkaRenk: '#5a5f66', sac: '#8a909a', sakal: '#c8c8d0' }),
  arici: kisi({ kaftan: '#e0a83a', kenar: '#1a120a', kusak: '#1a120a', sapka: 'takke', sapkaRenk: '#1a120a', sac: '#1a120a' }),
  aysu: kisi({ kaftan: '#2f5f8f', kenar: '#dfe9f2', kusak: '#dfe9f2', sapka: 'none', sac: '#1a120a' }),
  kayikci: kisi({ kaftan: '#5a3a1c', kenar: '#3f7fb5', kusak: '#3f7fb5', sapka: 'takke', sapkaRenk: '#3f7fb5', sac: '#e9e6dc', sakal: '#e9e6dc' }),
  denizci: kisi({ kaftan: '#e9e6dc', kenar: '#3f7fb5', kusak: '#3f7fb5', sapka: 'takke', sapkaRenk: '#2f5f8f', sac: '#3a2a1c' }),
  kaptan: kisi({ kaftan: '#1a2a4a', kenar: '#e0a83a', kusak: '#e0a83a', sapka: 'kece', sapkaRenk: '#2f3f6a', sac: '#e9e6dc', sakal: '#f4f1ea' }),
  kam: kisi({ kaftan: '#3a2f52', kenar: '#e0a83a', kusak: '#e0a83a', sapkaRenk: '#3a2f52', kurkRenk: '#5a3a1c', sac: '#1a120a' }),
  keloglan: kisi({ kaftan: '#c94a35', kenar: '#4e7d3a', kusak: '#4e7d3a', salvar: '#4e7d3a', sapka: 'kel', sac: '#e8b98a' }),
  hacivat: kisi({ kaftan: '#3f6b2a', kenar: '#e0a83a', kusak: '#e0a83a', sapka: 'kece', sapkaRenk: '#5a8f3a', sac: '#1a120a', sakal: '#1a120a' }),
  karagoz: kisi({ kaftan: '#a8322a', kenar: '#e0a83a', kusak: '#e0a83a', sapka: 'kece', sapkaRenk: '#c94a35', sac: '#1a120a', sakal: '#1a120a' }),
  koroglu: kisi({ kaftan: '#2b2b33', kenar: '#c9a24a', kusak: '#c9a24a', sapkaRenk: '#a8322a', kurkRenk: '#1a120a', biyik: '#1a120a', yay: true }),
  kervanci: kisi({ kaftan: '#b8893e', kenar: '#a8322a', kusak: '#a8322a', sapka: 'takke', sapkaRenk: '#3f7fb5', sac: '#3a2a1c', biyik: '#3a2a1c' }),
};

const ucte = (ciz) => (g) => { g.scale(1 / 3, 1 / 3); ciz(g); };

for (const [tur, p] of Object.entries(KISI_P)) {
  for (const a of [0, 1, 2]) {
    const ek = a ? String(a) : '';
    hdKaydet(`k_${tur}_asagi${ek}`, ucte((g) => K.insan(g, { ...p, adim: a })));
    hdKaydet(`k_${tur}_yukari${ek}`, ucte((g) => K.insan(g, { ...p, arka: true, adim: a })));
    hdKaydet(`k_${tur}_yan${ek}`, ucte((g) => K.insanYan(g, p, a)));
  }
}
hdKaydet('korkut', ucte((g) => K.korkut(g)));
hdKaydet('y_bozboru', ucte((g) => K.yavru(g)));
// Gökbörü ve Akbörü (Bozbörü'nün büyümüş hâli): eski kalıbın renk değişimine göre kurt paleti
const KURT_RENK = {
  gokboru: { sirt: '#8d8d86', acik: '#b4b2a8', ak: '#ece8dc', koyu: '#5c5b56', goz: '#e0a020' },
  akboru: { sirt: '#dfe6ef', acik: '#ffffff', ak: '#ffffff', koyu: '#8a94a2', goz: '#e0a020' },
};
for (const [id, k] of Object.entries(KURT_RENK)) hdKaydet('y_' + id, ucte((g) => K.kurt(g, k)));
