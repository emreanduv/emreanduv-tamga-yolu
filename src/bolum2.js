// 2. bölüm: Ergenekon mağarası → Ergenekon Vadisi → Demirci Obası (DEMİR tamgası)
import { G } from './motor.js';
import { D, kaydet, esyaEkle } from './durum.js';
import { SES, muzik, vox } from './ses.js';
import { kalip } from './grafik.js';
import { HARITA, bolumSonu, rakipTur } from './haritalar.js';

const b = () => D().bayrak;
const evrimli = { bozboru: 'gokboru', aktay: 'yagiz', atmaca: 'sungur', arslancik: 'arslan' };

Object.assign(HARITA, {
  ergenekon1: {
    ad: 'ERGENEKON', muzik: 'magara', kenar: 'W', magara: true, karanlik: true,
    karo: [
      'WWWWWWWWWWWWWWWWWWWW',
      'WggggggWWWWWggggggLW',
      'WgWWWWgWWWWWgWWWWWWW',
      'WgWggggggggggWgggggW',
      'WgWgWWWWWWWWgWgWWWgW',
      'WgggWgggggggggggWWgW',
      'WWWgWgWWWWWWWWWgWggW',
      'WgggggWggggggWWgWgWW',
      'WgWWWWWgWWWWggggggWW',
      'WggggWWgWggWWWWWWgWW',
      'WWWWWgggWggggggggggW',
      'WgggWWWgWWWWWWgWWWgW',
      'WgWggggggggWggggWggW',
      'WgWgWWWWWWgWgWWWWgWW',
      'WgggWggggWgggWggggWW',
      'WWWWWgWWgWWWWWgWWWWW',
      'WWWWWggggggggggWWWWW',
      'WWWWWWWWWWgWWWWWWWWW',
    ],
    gecis: [
      { x: 10, y: 17, hedef: 'kizilkaya', hy: 2, yon: 'asagi' },
      { x: 18, y: 1, hedef: 'ergenekon2', hx: 2, hy: 1, yon: 'sag' },
    ],
    yabani: [['yarasa', 8, 11, 40], ['kayaiyesi', 8, 11, 25], ['demircin', 9, 11, 15], ['karakoncolos', 10, 11, 8], ['orscuk', 10, 12, 7], ['pars', 10, 11, 5], ['karabasan', 10, 11, 3]],
    esyalar: [
      { id: 'e1a', x: 1, y: 14, esya: 'kimiz' },
      { id: 'e1b', x: 18, y: 6, esya: 'akement', n: 2 },
      { id: 'e1c', x: 1, y: 9, esya: 'dirilt' },
    ],
    kisiler: [
      { id: 'kt1', kisi: 'oncu', ad: 'KARA TÜMEN ERİ', x: 6, y: 12, yon: 'sag', soz: 'KARA TÜMEN ERİ: Başbuğumuz aşağıda. Ona yetişemezsin!',
        egitici: { gorus: 4, para: 300, takim: [['yarasa', 10], ['kayaiyesi', 11]], once: 'KARA TÜMEN ERİ: Bu mağara artık Kara Tümen\'in! Defol!', yenilgi: 'KARA TÜMEN ERİ: Başbuğ beni affetmez...' } },
      { id: 'madenci', kisi: 'ahi', ad: 'MADENCİ', x: 11, y: 3, yon: 'sag', soz: ['MADENCİ: Kara Tümen\'ciler aşağı kata indi. Dağın kalbindeki taşlaşmış yumurtaları arıyorlar!', 'MADENCİ: Merdiven kuzeydoğu köşede. Karanlıkta yolunu şaşırma.'] },
      { id: 'kt2', kisi: 'oncu', ad: 'KARA TÜMEN ERİ', x: 17, y: 10, yon: 'yukari', soz: 'KARA TÜMEN ERİ: Karaçor Han bütün yoldaşları toplayınca bozkırın tek hâkimi o olacak!',
        egitici: { gorus: 3, para: 300, takim: [['albasti', 11], ['yarasa', 11]], once: 'KARA TÜMEN ERİ: Yoldaşlarını bize ver, canını kurtar!', yenilgi: 'KARA TÜMEN ERİ: Bu yiğit bizden güçlü...' } },
    ],
  },

  ergenekon2: {
    ad: 'ERGENEKON DERİNLERİ', muzik: 'magara', kenar: 'W', magara: true, karanlik: true,
    karo: [
      'WWWWWWWWWWWWWWWWWWWW',
      'WUggggggWWWWgggggggW',
      'WgggggggWWWWgWWWWWgW',
      'WWWWWWgggggggWgggWgW',
      'WgggggggWWWWgWgWgWgW',
      'WgWWWWWgWggggggWgggW',
      'WgWggggggggggggWWWgW',
      'WgWgWWWWgggWWWWggggW',
      'WgggWggggggggWWgWWWW',
      'WWWWWggWWWWggggggggW',
      'WggggggWggWWWWWWWWgW',
      'WgWWWWgggggggggggggW',
      'WgggggWWWcDDcWWWWWWW',
      'WWWWWWWWWWggWWWWWWWW',
      'WWWWWWWWWWggWWWWWWWW',
      'WWWWWWWWWWggWWWWWWWW',
    ],
    dinamik: { D: () => (b().ergenekonAcik ? 'g' : 'D') },
    gecis: [
      { x: 1, y: 1, hedef: 'ergenekon1', hx: 17, hy: 1, yon: 'sol' },
      { x: 10, y: 15, hedef: 'ergenekonVadi', hy: 1, yon: 'asagi' }, { x: 11, y: 15, hedef: 'ergenekonVadi', hy: 1, yon: 'asagi' },
    ],
    yabani: [['yarasa', 9, 12, 30], ['kayaiyesi', 9, 12, 20], ['demircin', 10, 12, 18], ['orscuk', 10, 12, 12], ['karakoncolos', 10, 12, 10], ['kalkancik', 11, 12, 6], ['kumejderi', 12, 12, 2]],
    esyalar: [{ id: 'e2a', x: 18, y: 1, esya: 'ot', n: 3 }],
    kisiler: [
      { id: 'kt3', kisi: 'oncu', ad: 'KARA TÜMEN ERİ', x: 12, y: 5, yon: 'sol', soz: 'KARA TÜMEN ERİ: Başbuğ demir duvarın önünde. Seni bekliyor!',
        egitici: { gorus: 4, para: 320, takim: [['orscuk', 11], ['yarasa', 12]], once: 'KARA TÜMEN ERİ: Derinlere inen geri çıkamaz!', yenilgi: 'KARA TÜMEN ERİ: Çıkabilirmişsin...' } },
      { id: 'basbug', kisi: 'oncu', ad: 'KARA TÜMEN BAŞBUĞU', x: 10, y: 11, yon: 'sol', gorunur: () => !b().ergenekonAcik,
        soz: '...',
        egitici: { gorus: 4, para: 600, takim: [['albasti', 12], ['orscuk', 13], ['karakoncolos', 14]],
          once: ['KARA TÜMEN BAŞBUĞU: Demek Kızılkaya\'daki erlerimizi yenen sensin.', 'KARA TÜMEN BAŞBUĞU: Bu taşlaşmış yumurtalar Karaçor Han\'ın hazinesine gidecek. Kimse dokunamaz!'],
          yenilgi: 'KARA TÜMEN BAŞBUĞU: Olamaz... Yenildim!',
          kazaninca: async (w) => {
            await G.soyle('KARA TÜMEN BAŞBUĞU: Taşları da alamadık, dağdan da çıkamadık! Çekilin!');
            await G.karart(0.2); w.gizle('basbug'); await G.ac(0.2);
            muzik(null);
            await G.soyle('Birden dağın içinden çekiç sesleri yükseldi... Körükler öttü, öttü!');
            SES.karsilasma();
            for (let i = 0; i < 4; i++) { G.karanlik = 0.5; await G.bekle(6); G.karanlik = 0; await G.bekle(6); }
            b().ergenekonAcik = true; kaydet();
            await G.soyle('Demir duvar kıpkırmızı kızardı ve eridi! Ergenekon\'dan dışarı bir yol açıldı!');
            await G.soyle('Bir demircinin sesi yankılandı: "Atalar gibi biz de dağı erittik! Taşlardan birini al, yiğit!"');
            muzik('magara');
          } } },
    ],
    ciz(ctx, kx, ky) {
      if (b().fosil) return;
      const k = { kanattasi: [9, '#a9c3d8', '#e0a83a'], pultasi: [12, '#77a64f', '#3f6b2a'] };
      for (const [id, [x, a, c]] of Object.entries(k)) {
        const im = kalip('fosil_' + id, ['..kkkk..', '.kabbak.', 'kabbcbak', 'kbbcbbbk', 'kbcbbbck', '.kbbbbk.', '..kkkk..'], { a, b: a, c });
        ctx.drawImage(im, x * 16 - kx + 4, 12 * 16 - ky + 3);
      }
    },
    etkilesim: {
      '9,12': (w) => fosilSec(w, 'kanattasi'),
      '12,12': (w) => fosilSec(w, 'pultasi'),
    },
  },

  ergenekonVadi: {
    ad: 'ERGENEKON VADİSİ', muzik: 'yol', kenar: '^',
    karo: [
      '^^^^^^^^^^::^^^^^^^^',
      '^^^^^^^^^.::.^^^^^^^',
      '#.........::.......#',
      '#.""""....::.."""".#',
      '#.""""....::.."""".#',
      '#.........::....r..#',
      '#..r......::.......#',
      '###vvvvv..::..vvvv##',
      '#.........::.......#',
      '#.""""....::...~~~.#',
      '#.""""....::...~~~.#',
      '#.""""....::.......#',
      '#.........::..,....#',
      '####......::.....###',
      '#""""""...::.......#',
      '#""""""...::.."""".#',
      '#.........::.."""".#',
      '#...T.....::.......#',
      '#.........::.......#',
      '##########::########',
    ],
    tabela: { '4,17': 'ERGENEKON VADİSİ\nGüney: Demirci Obası\nKuzey: Ergenekon' },
    gecis: [
      { x: 10, y: 0, hedef: 'ergenekon2', hy: 14, yon: 'yukari' }, { x: 11, y: 0, hedef: 'ergenekon2', hy: 14, yon: 'yukari' },
      { x: 10, y: 19, hedef: 'demirciObasi', hy: 1, yon: 'asagi' }, { x: 11, y: 19, hedef: 'demirciObasi', hy: 1, yon: 'asagi' },
    ],
    yabani: [['dogancik', 11, 13, 20], ['kalkancik', 11, 13, 15], ['korukiyesi', 11, 13, 15], ['bozayi', 12, 14, 12], ['leylek', 11, 13, 10], ['pars', 12, 14, 8], ['tosbaga', 11, 13, 8], ['kangalcik', 11, 13, 10], ['malaklicik', 11, 13, 7], ['tiftikcik', 11, 13, 8], ['kumejderi', 13, 14, 2], ['maral', 12, 14, 5], ['kaplancik', 11, 13, 5]],
    esyalar: [{ id: 'v1', x: 18, y: 3, esya: 'kimiz' }, { id: 'v2', x: 1, y: 16, esya: 'akement', n: 2 }],
    kisiler: [
      { id: 'cobanv', kisi: 'avci', ad: 'ÇOBAN KORAY', x: 13, y: 8, yon: 'sol', soz: 'ÇOBAN KORAY: Kangalım sürüyü kurttan bile korur. Ama seninki kurtla dost!',
        egitici: { gorus: 4, para: 260, takim: [['kangalcik', 12], ['kangalcik', 13]], once: 'ÇOBAN KORAY: Sürüme yaklaşan önce kangallarımla tanışır!', yenilgi: 'ÇOBAN KORAY: Kangallarım bile seni sevdi.' } },
      { id: 'kizv', kisi: 'kiz', ad: 'AVCI BÖRTE', x: 6, y: 12, yon: 'sag', soz: 'AVCI BÖRTE: PARS gece avlanır. Uzun otlarda gözlerini görürsen hemen kementini hazırla!',
        egitici: { gorus: 4, para: 280, takim: [['pars', 13], ['dogancik', 13]], once: 'AVCI BÖRTE: Sessiz ol! Avımı kaçırıyorsun... Neyse, sen de olursun!', yenilgi: 'AVCI BÖRTE: Av avcıyı yendi!' } },
      { id: 'tarhan3', kisi: 'tarhan', ad: 'TARHAN', x: 11, y: 18, yon: 'yukari', gorunur: () => b().ergenekonAcik && !b().rakip3Bitti,
        soz: 'TARHAN: Bir dahaki sefere göreceksin!',
        egitici: { gorus: 0, para: 500, takim: [], once: ['TARHAN: Hey! Sen de mi çıktın Ergenekon\'dan?', 'TARHAN: Demir duvarı sen erittin diyorlar. İnanmıyorum!', 'TARHAN: Göster bakalım ne kadar güçlendin!'], yenilgi: 'TARHAN: Of! Yine sen kazandın!',
          kazaninca: async (w) => {
            b().rakip3Bitti = true;
            await G.soyle('TARHAN: Demirci Obası\'ndaki Kayan Usta\'nın tamgasını ben de alacağım. Bekle beni!');
            await w.yuru('tarhan3', ['asagi']); w.gizle('tarhan3');
          } } },
    ],
    tetik: [{ y: 13, kosul: () => b().ergenekonAcik && !b().rakip3Bitti, f: async (w) => rakip3(w) }],
  },

  demirciObasi: {
    ad: 'DEMİRCİ OBASI', muzik: 'oba', kenar: '#',
    karo: [
      '##########::##########',
      '##########::##########',
      '#.........::.........#',
      '#.........::.........#',
      '#.........::.........#',
      '#.........::.........#',
      '#..::::::::::::::::..#',
      '#.T.......::.........#',
      '#.........::.........#',
      '#.........::.........#',
      '#.........::.........#',
      '#.........::.........#',
      '#..::::::::::::::::..#',
      '#.........::.........#',
      '#.........::.........#',
      '#.........::.........#',
      '#..::::::::......T...#',
      '##########~~##########',
    ],
    binalar: [
      { tur: 'tamga', x: 13, y: 2, hedef: 'demirIc', hx: 5, hy: 12 },
      { tur: 'otaci', x: 3, y: 8, hedef: 'sifaIc', hx: 4, hy: 6 },
      { tur: 'pazar', x: 14, y: 9, hedef: 'bedestenIc', hx: 4, hy: 5 },
      { tur: 'ev', x: 3, y: 13, hedef: 'evIc3', hx: 3, hy: 5 },
    ],
    tabela: {
      '2,7': 'DEMİRCİ OBASI\nErgenekon\'dan çıkanların ilk yurdu. Örslerin sesi hiç dinmez.',
      '17,16': 'GÜNEY: İDİL KIYISI\nIrmağı geçmek için sal gerek.',
    },
    gecis: [{ x: 10, y: 0, hedef: 'ergenekonVadi', hy: 18, yon: 'yukari' }, { x: 11, y: 0, hedef: 'ergenekonVadi', hy: 18, yon: 'yukari' }],
    kisiler: [
      { id: 'dcocuk', kisi: 'cocuk', x: 8, y: 4, gez: true, soz: 'Kayan Usta\'nın yoldaşları DEMİR tipi! Demir ateşte erir, yer de demiri gömer, diyorlar.' },
      { id: 'dkadin', kisi: 'nine', x: 18, y: 14, gez: true, soz: 'Irmağın öte yakası İdil\'e çıkar. Ama sal yapmayı bilen kalmadı...' },
      { id: 'dozan', kisi: 'asik', x: 8, y: 14, yon: 'asagi', konus: async () => {
        await G.soyle('OZAN: Ergenekon boyunu dinler misin?'); SES.turku(); muzik(null);
        await G.soyle('♪ Dört yüz yıl kaldılar dağın koynunda, çoğaldılar, sığmadılar...');
        await G.soyle('♪ Yetmiş körük öttü, demir dağ eridi, bozkurt yol gösterdi!');
        await G.bekle(40); muzik('oba');
      } },
    ],
  },

  evIc3: {
    ad: 'EV', ic: true, muzik: 'ic', kenar: '_',
    karo: ['wwwwwwww', 'wwwwwwww', 'zozzzzsz', 'zzkkkkzz', 'yzkkkkzz', 'zzkkkkzz', 'zzzezzzz'],
    kisiler: [
      { id: 'ninee', kisi: 'nine', x: 5, y: 3, yon: 'asagi', konus: async () => {
        await G.soyle('NİNE: Atalarımız bir savaşta yenilip dağlarla çevrili bu vadiye sığınmış.');
        await G.soyle('NİNE: Dört yüz yıl çoğalmışlar, sığmaz olmuşlar. Bir demirci dağdaki demiri eritmeyi önermiş.');
        await G.soyle('NİNE: Yetmiş körük yakmışlar, dağ erimiş. Önlerine bir bozkurt düşmüş, yolu o göstermiş.');
        if (!b().nineKement) {
          await G.soyle('NİNE: Sen de yol açan bir yiğitsin. Al şunları!');
          esyaEkle('akement', 3); b().nineKement = true; SES.esya();
          await G.soyle(`${D().ad}, 3 AK KEMENT aldı!`); kaydet();
        }
      } },
    ],
  },

  demirIc: {
    ad: 'DEMİR TAMGA OTAĞI', ic: true, muzik: 'ic', kenar: '_',
    karo: [
      'wwwwwwwwwww',
      'wwwwwwwwwww',
      'oxxxxxxxxxo',
      'xxxxxxxxxxx',
      'xoxxoxoxxox',
      'xxxxxxxxxxx',
      'xxxxxxxxxxx',
      'cxxxxxxxxxc',
      'xxxxxxxxxxx',
      'xoxxoxoxxox',
      'xxxxxxxxxxx',
      'xxxxxxxxxxx',
      'xxxxxxxxxxx',
      'xxxxxexxxxx',
    ],
    kisiler: [
      { id: 'cirak', kisi: 'ahi', ad: 'ÇIRAK BAYBORA', x: 9, y: 10, yon: 'sol', soz: 'ÇIRAK BAYBORA: Ustamın Örsçüğü taş gibi serttir. Ateşle yumuşat!',
        egitici: { gorus: 5, para: 300, takim: [['demircin', 13], ['korukiyesi', 13]], once: 'ÇIRAK BAYBORA: Önce çırakla dövüşeceksin!', yenilgi: 'ÇIRAK BAYBORA: Daha çok örs dövmem lazım...' } },
      { id: 'kalfa', kisi: 'er', ad: 'KALFA ALPAGU', x: 1, y: 6, yon: 'sag', soz: 'KALFA ALPAGU: Kalkancık\'a ok işlemez ama yer sarsıntısına dayanamaz!',
        egitici: { gorus: 5, para: 320, takim: [['kalkancik', 14], ['demircin', 14]], once: 'KALFA ALPAGU: Kalfayı geçmeden ustaya varılmaz!', yenilgi: 'KALFA ALPAGU: Usta seni bekliyor.' } },
      { id: 'kayan', kisi: 'ahi', ad: 'DEMİRCİ KAYAN', x: 5, y: 2, yon: 'asagi',
        soz: () => 'DEMİRCİ KAYAN: Güneyde İdil akar. Orada suyun yoldaşları seni sınayacak. Sal yapmayı öğrenmen gerek!',
        egitici: { gorus: 0, tamga: true, para: 1600,
          takim: [['demircin', 16, ['demirkafa', 'kalkan', 'carp']], ['kalkancik', 16, ['demirkafa', 'kalkan', 'carp']], ['orscuk', 18, ['ors', 'sertles', 'kayaat']]],
          once: ['DEMİRCİ KAYAN: Ben Demirci Kayan. Atalarım Ergenekon\'un demir dağını eritenlerin soyundandır.', 'DEMİRCİ KAYAN: Demir sabırla dövülür. Bakalım sen ateşe dayanabilecek misin?'],
          yenilgi: 'DEMİRCİ KAYAN: Hah! Demiri eriten ateş senin yüreğindeymiş!',
          kazaninca: async () => {
            D().tamgalar[1] = 'demir'; setTimeout(() => vox('tamga'), 1500); b().tamga2 = true;
            SES.yakalandi();
            await G.soyle('DEMİRCİ KAYAN: Al bu DEMİR TAMGASI\'nı. Ocağımda senin için dövdüm.');
            await G.soyle(`${D().ad}, DEMİR TAMGASI'nı aldı!`);
            esyaEkle('og_demir', 1); SES.esya();
            await G.soyle('DEMİRCİ KAYAN: Bir de ÖĞRETİ: DEMİR KAFA al. Ocakta dövülmüş bir hamledir!');
            await G.soyle('DEMİRCİ KAYAN: İdil\'in suyu derin, akıntısı serttir. Sal yapmayı bilen birini bul.');
            kaydet();
            await bolumSonu({ baslik: 'İKİNCİ YOL SONU', s1: `${D().ad} DEMİR TAMGASI'nı aldı`, s2: 've Ergenekon\'dan yol açtı.', sonraki: 'Sırada İdil Kıyısı ve SU tamgası var.', tamga: 2 });
          } } },
    ],
  },
});

async function fosilSec(w, id) {
  const ad = id === 'kanattasi' ? 'KANAT TAŞI' : 'PUL TAŞI';
  if (b().fosil) { await G.soyle('Taşın kaidesi boş. Öbür taşı demirciler saklamaya götürdü.'); return; }
  if (!b().ergenekonAcik) { await G.soyle('Kara Tümen başbuğu taşların önünde nöbet tutuyor. Önce onu geçmelisin!'); return; }
  await G.soyle(id === 'kanattasi' ? 'Taşlaşmış bir yumurta. Üstünde kanat izleri var.' : 'Taşlaşmış bir yumurta. Pul pul parlıyor.');
  const c = await G.sor(`${ad} alınsın mı?`, ['EVET', 'HAYIR']);
  if (c !== 0) return;
  b().fosil = id; esyaEkle(id, 1); SES.esya();
  await G.soyle(`${D().ad}, ${ad} aldı!`);
  await G.soyle('Bilgeler bu taşlaşmış yumurtayı canlandırabilir mi acaba?');
  kaydet();
}

async function rakip3(w) {
  const t = w.kisi('tarhan3');
  if (!t) return;
  muzik(null);
  await w.unlemGoster('tarhan3');
  while (t.y > w.p.y + 1) await w.yuru('tarhan3', ['yukari']);
  while (t.x !== w.p.x) await w.yuru('tarhan3', [t.x < w.p.x ? 'sag' : 'sol']);
  t.yon = 'yukari'; w.p.yon = 'asagi';
  HARITA.ergenekonVadi.kisiler.find((k) => k.id === 'tarhan3').egitici.takim = [['dogancik', 15], ['kangalcik', 14], [evrimli[rakipTur()], 18]];
  await w.egiticiDovus(t);
}
