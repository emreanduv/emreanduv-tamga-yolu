// Açılış: Yellow'daki Viridian ve Viridian Ormanı'nın karşılıkları
// Bozkır Yolu → Yeşil Oba (Dede Korkut'un emaneti, kilitli tamga otağı) → Kayın Ormanı → Orhun Obası
import { G } from './motor.js';
import { D, kaydet, esyaEkle, esyaKullan } from './durum.js';
import { SES } from './ses.js';
import { HARITA } from './haritalar.js';

const b = () => D().bayrak;

Object.assign(HARITA, {
  yesilOba: {
    ad: 'YEŞİL OBA', muzik: 'oba', kenar: '#',
    karo: [
      '##########:###########',
      '##########:###########',
      '#.........:..........#',
      '#.........:..........#',
      '#.........:..........#',
      '#.........:..........#',
      '#..::::::::::::::::..#',
      '#..T......::.........#',
      '#.........::.........#',
      '#.........::.........#',
      '#.........::.........#',
      '#.........::.........#',
      ':::::::::::::::::::..#',
      '#.........::.........#',
      '#.~~~~....::.........#',
      '#.~~~~....::.........#',
      '#.........::...::::..#',
      '#.........::.........#',
      '#.........::.........#',
      '##########::##########',
    ],
    binalar: [
      { tur: 'tamga', x: 13, y: 2, hedef: 'odIc', hx: 6, hy: 12, kilit: () => !b().tamga7, kilitSoz: 'TAMGA OTAĞI\nKapı kilitli. Otağın beyi uzun zamandır ortalarda görünmüyor...' },
      { tur: 'otaci', x: 3, y: 8, hedef: 'sifaIc', hx: 4, hy: 6 },
      { tur: 'pazar', x: 14, y: 9, hedef: 'bedestenIc', hx: 4, hy: 5 },
      { tur: 'ev', x: 14, y: 13, hedef: 'evIc4', hx: 3, hy: 5 },
    ],
    tabela: { '3,7': 'YEŞİL OBA\nBozkırın yeşil kalan tek köşesi.' },
    gecis: [
      { x: 10, y: 19, hedef: 'kayinYolu', hy: 1, yon: 'asagi' }, { x: 11, y: 19, hedef: 'kayinYolu', hy: 1, yon: 'asagi' },
      { x: 10, y: 0, hedef: 'kayinOrmani', hy: 28, yon: 'yukari' },
      { x: 0, y: 12, hedef: 'kurultayYolu', hx: 16, hy: 22, yon: 'sol' },
    ],
    kisiler: [
      { id: 'yasliyol', kisi: 'yasli', x: 10, y: 2, yon: 'asagi', gorunur: () => !b().bitig,
        soz: ['YAŞLI: Hıh! Kımızımı içmeden kimseyi geçirmem!', 'YAŞLI: Hem bu ormanda yabani yoldaşlar var. Elinde Bitig olmayan giremez!'] },
      { id: 'yasliyol2', kisi: 'yasli', x: 12, y: 3, yon: 'asagi', gorunur: () => !!b().bitig, konus: async () => {
        await G.soyle('YAŞLI: Kımızım bitti, keyfim yerinde! Sana yoldaş yakalamayı anlatayım mı?');
        await G.soyle('YAŞLI: Önce yabaniyi biraz hırpala. Canı azaldıkça kement daha kolay tutar.');
        await G.soyle('YAŞLI: Uyuyan ya da zehirlenen yoldaş da kemente daha kolay gelir. Hadi, ormana!');
      } },
      { id: 'ycocuk', kisi: 'cocuk', x: 7, y: 4, gez: true, soz: () => (b().tamga8 ? 'Otağın beyi Karaçor muymuş? Hiç inanamadım! Ama artık gitmiş, iyi ki gitmiş!' : b().tamga7 ? 'Otağın kapısı açılmış! İçeriden kor kokusu geliyor...' : 'Şu kilitli otağ kimin biliyor musun? Kimse bilmiyor! Kapısı hep kapalı.') },
      { id: 'ykiz', kisi: 'kiz', x: 18, y: 17, gez: true, soz: 'Kuzeydeki Kayın Ormanı\'nda arıcılar yaşar. Yoldaşları küçük ama inatçıdır!' },
    ],
  },

  kayinOrmani: {
    ad: 'KAYIN ORMANI', muzik: 'yol', kenar: '#',
    karo: [
      '##########::########',
      '#########.::.#######',
      '#"""""....::...""""#',
      '#"""""....::...""""#',
      '#..####...::...###.#',
      '#..#..#.......".#..#',
      '#.##..####..#""".#.#',
      '#.....#""#..#"""...#',
      '#####.#""#..######.#',
      '#"""#...........#..#',
      '#"""#.###.####..#.##',
      '#.......#.#""#....##',
      '###.#####.#""#.##..#',
      '#""""""#..#..#.#"""#',
      '#""""""#..#..#.#"""#',
      '#........##..#.....#',
      '#.######....##.###.#',
      '#.#"""""#.........##',
      '#.#"""""#.####.#####',
      '#.....#...#""#.....#',
      '#####.#.###""#####.#',
      '#""""...#........""#',
      '#""""####.####.#"""#',
      '#.........#"""...""#',
      '#.#######.#""""#####',
      '#.#"""""#........."#',
      '#...""""#.#####.#..#',
      '####......#....#...#',
      '#########.::.#######',
      '##########::########'
,
    ],
    tabela: {},
    gecis: [
      { x: 10, y: 29, hedef: 'yesilOba', hx: 10, hy: 1, yon: 'asagi' }, { x: 11, y: 29, hedef: 'yesilOba', hx: 10, hy: 1, yon: 'asagi' },
      { x: 10, y: 0, hedef: 'sogut', hy: 20, yon: 'yukari' }, { x: 11, y: 0, hedef: 'sogut', hy: 20, yon: 'yukari' },
    ],
    yabani: [['ipekcik', 3, 5, 35], ['koza', 4, 6, 15], ['balarisi', 3, 5, 20], ['iye', 3, 5, 15], ['dogancik', 4, 5, 10], ['vankedisi', 4, 6, 5], ['baykuscuk', 3, 5, 6], ['atesbocegi', 3, 5, 8], ['sulun', 4, 6, 5]],
    esyalar: [
      { id: 'o1', x: 1, y: 2, esya: 'ot' },
      { id: 'o2', x: 18, y: 19, esya: 'kement', n: 2 },
      { id: 'o3', x: 4, y: 13, esya: 'tutsu' },
    ],
    kisiler: [
      { id: 'arici1', kisi: 'arici', ad: 'ARICI ALTAN', x: 9, y: 17, yon: 'sag', soz: 'ARICI ALTAN: İpekçikler çabuk büyür. Koza olunca sabret, kelebek çıkar!',
        egitici: { gorus: 4, para: 60, takim: [['ipekcik', 4], ['balarisi', 4]], once: 'ARICI ALTAN: Kovanlarıma yaklaşma! Önce benimle dövüş!', yenilgi: 'ARICI ALTAN: Arılarım kaçtı!' } },
      { id: 'arici2', kisi: 'arici', ad: 'ARICI DOĞU', x: 14, y: 9, yon: 'sol', soz: 'ARICI DOĞU: Koza sertleşmekten başka bir şey bilmez ama çok dayanıklıdır.',
        egitici: { gorus: 4, para: 70, takim: [['koza', 6]], once: 'ARICI DOĞU: Ormanın bekçisi benim! Geç bakalım!', yenilgi: 'ARICI DOĞU: Kozam bile dayanamadı.' } },
      { id: 'arici3', kisi: 'arici', ad: 'ARICI TOLGA', x: 1, y: 19, yon: 'sag', soz: 'ARICI TOLGA: Ormanın kuzeyinde Orhun Obası var. Basat oradadır.',
        egitici: { gorus: 4, para: 80, takim: [['ipekcik', 4], ['ipekcik', 4], ['koza', 5]], once: 'ARICI TOLGA: Üç ipekçiğim var, üçü de seni yener!', yenilgi: 'ARICI TOLGA: Hepsi kozaya çekildi...' } },
    ],
  },
  evIc4: {
    ad: 'EV', ic: true, muzik: 'ic', kenar: '_',
    karo: ['wwwwwwww', 'wwwwwwww', 'szzzzozz', 'zzkkkkzz', 'zzkkkkzy', 'zzkkkkzz', 'zzzezzzz'],
    kisiler: [
      { id: 'ycocuk2', kisi: 'cocuk', x: 2, y: 4, gez: true, soz: 'Abim diyor ki: yoldaşın sana ne kadar bağlıysa savaşta o kadar direnirmiş!' },
      { id: 'yana', kisi: 'ana', x: 5, y: 3, yon: 'asagi', soz: 'Bayılan yoldaş Bitig\'i doldurmana yaramaz. Otacı Ana\'ya uğramayı unutma, yavrum.' },
    ],
  },
});
