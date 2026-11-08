// Haritalar, kişiler ve hikâye akışı (1. bölüm: Ak Oba → Kayın Yolu → Söğüt Obası → Kızılkaya Yolu)
// Karolar: . çimen  , çiçek  " uzun ot  : yol  # ağaç  ~ su  = çit  r kaya  v basamak (yalnız aşağı atlanır)
//          ^ yar  M mağara  T tabela  b köprü | iç: w duvar z zemin k kilim e çıkış m masa o ocak s sandık y döşek c tezgâh/taş x taş zemin
import { G, GIRIS } from './motor.js';
import { D, kaydet, esyaEkle, hepsiniIyilestir, yakala, gor } from './durum.js';
import { YARATIK, yeniYoldas } from './veri.js';
import { SES, muzik } from './ses.js';
import { kalip, yaz, kutu, GW, GH } from './grafik.js';
import { bedesten } from './menuler.js';

const b = () => D().bayrak;
const KARSI = { bozboru: 'arslancik', aktay: 'bozboru', arslancik: 'aktay' };
const rakipTur = () => KARSI[D().yoldasTur] || 'arslancik';
const BESIK = { bozboru: 4, arslancik: 5, aktay: 6 };

export const HARITA = {
  // ---------------- AK OBA ----------------
  yurtIc: {
    ad: 'YURDUN', ic: true, muzik: 'ic', kenar: '_',
    karo: [
      'wwwwwwww',
      'wwwwwwww',
      'zozzzzsz',
      'zzkkkkzz',
      'yzkkkkzz',
      'zzkkkkzz',
      'zzzezzzz',
    ],
    kisiler: [
      { id: 'ana', kisi: 'ana', x: 2, y: 2, yon: 'asagi', konus: async () => {
        if (!b().yoldas) { await G.soyle('ANAN: Dede Korkut seni sordu. Otağına uğra, yavrum.'); return; }
        await G.soyle('ANAN: Yorulmuşsunuz. Biraz dinlenin.');
        G.karanlik = 0.6; SES.sifa(); hepsiniIyilestir(); await G.bekle(60); G.karanlik = 0;
        await G.soyle('ANAN: Hepiniz dipdiri oldunuz! Haydi, yolun açık olsun.');
        D().sonOcak = { harita: 'yurtIc', x: 3, y: 5, donus: { harita: 'akOba', x: 4, y: 7, yon: 'asagi' } };
        kaydet();
      } },
    ],
  },

  akOba: {
    ad: 'AK OBA', muzik: 'oba', kenar: '#',
    karo: [
      '##########::########',
      '##########::########',
      '#..,......::.....,.#',
      '#.........::.......#',
      '#.........::.......#',
      '#.........::.......#',
      '#.........::.......#',
      '#...:::::::::::::..#',
      '#..T.......:.....,.#',
      '#..........:.......#',
      '#.,........:.......#',
      '#..===.....:.......#',
      '#..=,,.....:.......#',
      '#..=,,.....:.......#',
      '#.......::::::::...#',
      '#~~~~~~~~~~~~~~~~~~#',
      '#~~~~~~~~~~~~~~~~~~#',
      '####################',
    ],
    binalar: [
      { tur: 'yurt', x: 2, y: 4, hedef: 'yurtIc', hx: 3, hy: 5 },
      { tur: 'ev', x: 13, y: 4, hedef: 'tarhanIc', hx: 3, hy: 5 },
      { tur: 'otag', x: 12, y: 10, hedef: 'otagIc', hx: 5, hy: 7 },
    ],
    tabela: { '3,8': 'AK OBA\nGöğün altında ilk yolun başladığı yer.' },
    gecis: [
      { x: 10, y: 0, hedef: 'kayinYolu', hy: 28, yon: 'yukari' },
      { x: 11, y: 0, hedef: 'kayinYolu', hy: 28, yon: 'yukari' },
    ],
    kisiler: [
      { id: 'oba1', kisi: 'yasli', x: 7, y: 10, gez: true, soz: 'Yoldaşı olmayan yiğit, kanadı olmayan kuş gibidir derler.' },
      { id: 'asik', kisi: 'asik', x: 8, y: 3, yon: 'asagi', konus: async () => {
        await G.soyle('AŞIK: Dur hele, bir türkü çalayım sana.');
        SES.turku(); muzik(null);
        await G.soyle('♪ Yol uzundur, gönül birdir, yoldaşınla aşılır...');
        await G.soyle('♪ Kurt da gelir, at da gelir, seven ile paylaşılır!');
        await G.bekle(60); muzik('oba');
        await G.soyle('AŞIK: Türkümü beğendiysen yolda başkalarına da söyle!');
      } },
      { id: 'oba2', kisi: 'cocuk', x: 16, y: 8, gez: true, soz: () => (b().yoldas ? 'Vay! Senin de yoldaşın var artık! Peşinden hiç ayrılmıyor!' : 'Uzun otlara yoldaşsız girme! Yabani yoldaşlar saldırır!') },
    ],
    tetik: [
      { y: 2, kosul: () => !b().yoldas, f: async (w) => {
        muzik(null);
        await G.soyle('???: Hey! Dur bakalım, yiğit!');
        await G.soyle('???: Yoldaşsız uzun otlara girilmez! Benimle gel.');
        SES.kapi();
        await w.isinla('otagIc', 5, 7, 'yukari');
        await HARITA.otagIc.anlat(w);
      } },
    ],
  },

  tarhanIc: {
    ad: 'TARHAN\'IN EVİ', ic: true, muzik: 'ic', kenar: '_',
    karo: [
      'wwwwwwww',
      'wwwwwwww',
      'szzzzozz',
      'zzkkkkzz',
      'zzkkkkzy',
      'zzkkkkzz',
      'zzzezzzz',
    ],
    kisiler: [
      { id: 'abla', kisi: 'kiz', x: 5, y: 4, gez: true, soz: () => (b().yoldas ? 'Tarhan durmadan senden bahsediyor. Seni yenmeden rahat etmeyecek!' : 'Tarhan dedesinin otağına koştu. Yoldaş alacakmış!') },
    ],
  },

  otagIc: {
    ad: 'DEDE KORKUT\'UN OTAĞI', ic: true, muzik: 'ic', kenar: '_',
    karo: [
      'wwwwwwwwwww',
      'wwwwwwwwwww',
      'zszzzzzzzsz',
      'zzzzmmmzzzz',
      'zzzzzzzzzzz',
      'zzkkkkkkkzz',
      'zzkkkkkkkzz',
      'zzkkkkkkkzz',
      'zzzzzezzzzz',
    ],
    kisiler: [
      { id: 'korkut', kisi: 'korkut', x: 5, y: 2, yon: 'asagi', sabitYon: false, konus: async () => {
        if (!b().yoldas) await G.soyle('DEDE KORKUT: Masada üç yavru var. Hangisi seninle yürüyecek? Yanına git, bak.');
        else if (!b().bitig) await G.soyle('DEDE KORKUT: Tarhan seni bekliyor gibi...');
        else {
          const n = Object.keys(D().bitig.yakalanan).length;
          await G.soyle(`DEDE KORKUT: Bitig'ine ${n} yoldaş yazılmış. ${n < 6 ? 'Daha çok yol var önünde!' : n < 12 ? 'Güzel gidiyorsun, yiğit!' : 'Maşallah! Benden bile çok yoldaş tanıyorsun!'}`);
        }
      } },
      { id: 'tarhan', kisi: 'tarhan', x: 4, y: 5, yon: 'yukari', gorunur: () => !b().tarhanGitti, soz: 'TARHAN: Hıh! Benim yoldaşım seninkinden güçlü olacak, görürsün!',
        egitici: { ad: 'TARHAN', gorus: 0, aktif: () => b().yoldas, kaybedilebilir: true, para: 70, takim: [], once: 'TARHAN: Dur bakalım! Yoldaşlarımızı bir deneyelim!', yenilgi: 'TARHAN: Ne? Şans eseri kazandın!' } },
    ],
    async anlat(w) {
      muzik('ic');
      await G.soyle('DEDE KORKUT: Ben Dede Korkut. Bu obanın ozanıyım.');
      await G.soyle('DEDE KORKUT: Bu diyarda kimse tek başına yol yürümez. Her yiğidin bir yoldaşı olur.');
      await G.soyle('TARHAN: Dede! Ben ne zamandır bekliyorum!');
      await G.soyle(`DEDE KORKUT: Sabret, Tarhan. Önce ${D().ad} seçecek.`);
      await G.soyle('DEDE KORKUT: Masada üç yavru var: bir kurt yavrusu, bir arslan yavrusu ve bir tay.');
      await G.soyle('DEDE KORKUT: Gök yeli yönetir, yel odu söndürür, od da göğü tutuşturur. Her birinin ötekine üstünlüğü var.');
      await G.soyle('DEDE KORKUT: Hangisi gönlüne yatarsa yanına git ve seç.');
    },
    ciz(ctx, kx, ky) {
      for (const [id, x] of Object.entries(BESIK)) {
        if (b().yoldas && id !== b().besikKalan) continue;
        const im = kalip('y_' + id, YARATIK[id].c);
        const s = 12 / Math.max(im.width, im.height);
        ctx.drawImage(im, x * 16 - kx + 2, 3 * 16 - ky + 1, im.width * s, im.height * s);
      }
    },
    etkilesim: {
      '4,3': (w) => yoldasSec(w, 'bozboru'),
      '5,3': (w) => yoldasSec(w, 'arslancik'),
      '6,3': (w) => yoldasSec(w, 'aktay'),
    },
    tetik: [
      { kosul: () => b().yoldas && !D().yenilen.tarhan, f: async (w) => {
        const p = w.p;
        if (p.y < 6) return;
        const t = w.kisi('tarhan');
        t.yon = t.x < p.x ? 'sag' : t.x > p.x ? 'sol' : t.y < p.y ? 'asagi' : 'yukari';
        w.p.yon = { sag: 'sol', sol: 'sag', asagi: 'yukari', yukari: 'asagi' }[t.yon];
        HARITA.otagIc.kisiler[1].egitici.takim = [[rakipTur(), 5]];
        await w.egiticiDovus(t);
      } },
    ],
  },

  // ---------------- KAYIN YOLU ----------------
  kayinYolu: {
    ad: 'KAYIN YOLU', muzik: 'yol', kenar: '#',
    karo: [
      '##########::########',
      '#########.::.#######',
      '####......::......##',
      '###""""...::..""""##',
      '###""""...::.."""".#',
      '###.......::.......#',
      '##..r.....::...r...#',
      '##vvvvvvvv::vvvvvvv#',
      '##........::.......#',
      '##.~~~~...::..""""##',
      '##.~~~~...::..""""##',
      '##.~~~~...::..""""##',
      '##........::.......#',
      '#####.....::....####',
      '#""""""...::.......#',
      '#""""""...::...,...#',
      '#""""""...::.......#',
      '#.........::..=====#',
      '#....T....::.......#',
      '###.......::...""""#',
      '###.......::...""""#',
      '##..r.....::...""""#',
      '##vvvvvvvv::vvvvvvv#',
      '#.........::.......#',
      '#.""""....::....,..#',
      '#.""""....::.......#',
      '#.""""....::..r....#',
      '#.........::.......#',
      '#########.::.#######',
      '##########::########',
    ],
    tabela: { '5,18': 'KAYIN YOLU\nKuzey: Söğüt Obası\nGüney: Ak Oba' },
    gecis: [
      { x: 10, y: 29, hedef: 'akOba', hy: 1, yon: 'asagi' }, { x: 11, y: 29, hedef: 'akOba', hy: 1, yon: 'asagi' },
      { x: 10, y: 0, hedef: 'sogut', hy: 20, yon: 'yukari' }, { x: 11, y: 0, hedef: 'sogut', hy: 20, yon: 'yukari' },
    ],
    yabani: [['dogancik', 2, 4, 30], ['iye', 2, 4, 18], ['balarisi', 2, 4, 14], ['suiyesi', 3, 5, 14], ['vankedisi', 3, 5, 8], ['alkarisi', 3, 5, 7], ['leylek', 3, 5, 5], ['kangalcik', 4, 5, 5], ['esek', 3, 4, 3], ['hudhud', 5, 5, 1]],
    esyalar: [
      { id: 'r1a', x: 18, y: 4, esya: 'ot' },
      { id: 'r1b', x: 1, y: 23, esya: 'kement', n: 2 },
      { id: 'r1c', x: 3, y: 12, esya: 'tutsu' },
    ],
    kisiler: [
      { id: 'avci1', kisi: 'avci', ad: 'AVCI ERDEM', x: 14, y: 12, yon: 'sol', soz: 'AVCI ERDEM: Yabani yoldaşı önce yor, canı azalınca kement at. Böylesi daha kolay.',
        egitici: { gorus: 4, para: 80, takim: [['dogancik', 4], ['dogancik', 5]], once: 'AVCI ERDEM: Avcı gözünden kimse kaçamaz! Yoldaşını göster!', yenilgi: 'AVCI ERDEM: Doğancıklarım bile seni göremedi!' } },
      { id: 'kiz1', kisi: 'kiz', ad: 'KIMIZCI AYÇA', x: 7, y: 23, yon: 'sag', soz: 'KIMIZCI AYÇA: SU yoldaşları YER tipine karşı çok güçlüdür. Bunu unutma!',
        egitici: { gorus: 4, para: 100, takim: [['suiyesi', 5], ['iye', 5]], once: 'KIMIZCI AYÇA: Kımızımı içmeden geçmek yok! Önce bir savaşalım!', yenilgi: 'KIMIZCI AYÇA: Peki peki, kımız da senin olsun!' } },
      { id: 'dervis', kisi: 'dervis', x: 16, y: 8, yon: 'asagi', konus: async () => {
        if (!b().dervisTutsu) {
          await G.soyle('DERVİŞ: Yolda olan yorulmaz evlat. Yoldaşını incitmeyen hiç yalnız kalmaz.');
          await G.soyle('DERVİŞ: Al şu ardıç tütsülerini. Uyuyan uyanır, zehirlenen ferahlar.');
          esyaEkle('tutsu', 2); b().dervisTutsu = true; SES.esya();
          await G.soyle(`${D().ad}, 2 ARDIÇ TÜTSÜSÜ aldı!`); kaydet();
        } else await G.soyle('DERVİŞ: Ağacın meyvesi dalındadır, yiğidin meyvesi yoldaşındadır.');
      } },
      { id: 'yasli1', kisi: 'yasli', x: 6, y: 18, yon: 'asagi', konus: async () => {
        if (!b().yasliOt) {
          await G.soyle('YAŞLI ÇOBAN: Yolun uzun, yiğit. Al şu şifalı otları, yoldaşın yorulursa işine yarar.');
          esyaEkle('ot', 2); b().yasliOt = true; SES.esya();
          await G.soyle(`${D().ad}, 2 ŞİFALI OT aldı!`);
          kaydet();
        } else await G.soyle('YAŞLI ÇOBAN: Yükselen yoldaş yeni hamleler öğrenir, bazen de bambaşka bir şeye dönüşür...');
      } },
    ],
  },

  // ---------------- SÖĞÜT OBASI ----------------
  sogut: {
    ad: 'SÖĞÜT OBASI', muzik: 'oba', kenar: '#',
    karo: [
      '##########:#############',
      '##########:#############',
      '#.........:............#',
      '#.........:............#',
      '#.........:............#',
      '#.........:.........T..#',
      '#..::::::::::::::::::..#',
      '#.........::........T..#',
      '#.........::...........#',
      '#.........::...........#',
      '#.........::...........#',
      '#.........::...........#',
      '#..::::::::::::::::::..#',
      '#.........::...........#',
      '#.T.......::......,....#',
      '#.........::...........#',
      '#.........::...........#',
      '#.........::...........#',
      '#..::::::::::::::::....#',
      '#.,.......::.....,.....#',
      '##########::############',
      '##########::############',
    ],
    binalar: [
      { tur: 'tamga', x: 13, y: 2, hedef: 'tamgaIc', hx: 5, hy: 12 },
      { tur: 'sifa', x: 4, y: 8, hedef: 'sifaIc', hx: 4, hy: 6 },
      { tur: 'bedesten', x: 14, y: 9, hedef: 'bedestenIc', hx: 4, hy: 5 },
      { tur: 'ev', x: 2, y: 15, hedef: 'evIc1', hx: 3, hy: 5 },
      { tur: 'ev', x: 14, y: 15, hedef: 'evIc2', hx: 3, hy: 5 },
    ],
    tabela: {
      '2,14': 'SÖĞÜT OBASI\nSöğütlerin gölgesinde yorgun yolcuların konak yeri.',
      '20,5': 'BASAT\'IN TAMGA OTAĞI\nYer gibi sağlam, kaya gibi sert!',
      '20,7': 'MR. ANDUV!\nKURT YOLU · MALAZGİRT AKINCILARI · KAPTAN MECİT',
    },
    gecis: [
      { x: 10, y: 21, hedef: 'kayinYolu', hy: 1, yon: 'asagi' }, { x: 11, y: 21, hedef: 'kayinYolu', hy: 1, yon: 'asagi' },
      { x: 10, y: 0, hedef: 'kizilkaya', hy: 20, yon: 'yukari' },
    ],
    kisiler: [
      { id: 'muhafiz', kisi: 'er', x: 10, y: 2, yon: 'asagi', gorunur: () => !b().tamga1, soz: 'MUHAFIZ: Kızılkaya Yolu tehlikeli. Basat\'ın tamgası olmayanı geçiremem.' },
      { id: 'cocuk2', kisi: 'cocuk', x: 8, y: 13, gez: true, soz: 'Basat\'ın yoldaşları YER tipi! SU ya da AĞAÇ hamleleriyle git, diyorlar.' },
      { id: 'hoca', kisi: 'hoca', ad: 'HOCA', x: 13, y: 14, yon: 'asagi', konus: async () => {
        if (!b().hocaKement) {
          await G.soyle('HOCA: Gel evlat gel! Bir gün göle maya çalıyordum. Görenler "Ya tutmazsa?" dediler.');
          await G.soyle('HOCA: Ben de "Ya tutarsa!" dedim. Kementini de öyle at. Ya tutarsa!');
          esyaEkle('kement', 3); b().hocaKement = true; SES.esya();
          await G.soyle(`${D().ad}, 3 KEMENT aldı!`); kaydet(); return;
        }
        const l = [
          'HOCA: Eşeğe ters bindim diye gülerler. Ben hem gittiğim yolu görürüm, hem geldiğim yolu unutmam!',
          'HOCA: Komşuya kazan verdim, yanında küçük bir kazanla geri getirdi. Yoldaşına iyi bakarsan sana fazlasıyla döner!',
          'HOCA: Düğüne eski kaftanla gittim, kimse yüzüme bakmadı. Kürkle gittim, baş köşeye oturttular. Ye kürküm ye! Yoldaşlar ise kürke değil yüreğe bakar.',
          'HOCA: Kazan ölürse ölür evlat! Ama yoldaşın bayılırsa Darüşşifa\'ya koş.',
        ];
        await G.soyle(l[Math.floor(Math.random() * l.length)]);
      } },
      { id: 'hocaesek', kisi: 'y:esek', x: 14, y: 14, yon: 'sol', sabitYon: true, konus: async () => { SES.anirma(); await G.soyle('Hoca\'nın eşeği sana ters ters baktı ve anırdı! Aİİİ-AAA!'); } },
      { id: 'nine', kisi: 'nine', x: 20, y: 13, gez: true, soz: 'Mavi kubbeli yapı Darüşşifa. Şifacı yoldaşlarını karşılıksız iyileştirir.' },
      { id: 'tuccar', kisi: 'satici', x: 7, y: 4, gez: true, soz: 'Takımda en çok altı yoldaş olur. Fazlası Ak Oba\'daki ağıla gider.' },
    ],
  },

  sifaIc: {
    ad: 'DARÜŞŞİFA', ic: true, muzik: 'ic', kenar: '_',
    karo: [
      'wwwwwwwww',
      'wwwwwwwww',
      'szzzzzzzs',
      'zcccccccz',
      'zzzzzzzzz',
      'zkkkkkkkz',
      'zkkkkkkkz',
      'zzzzezzzz',
    ],
    kisiler: [
      { id: 'sifaci', kisi: 'sifaci', x: 4, y: 2, yon: 'asagi', konus: async () => {
        const c = await G.sor('ŞİFACI: Darüşşifa\'ya hoş geldin! Yoldaşlarını iyileştirelim mi?', ['EVET', 'HAYIR']);
        if (c !== 0) { await G.soyle('ŞİFACI: Yolun açık olsun!'); return; }
        await G.soyle('ŞİFACI: Biraz bekle...');
        SES.sifa(); for (let i = 0; i < 4; i++) { G.karanlik = 0.4; await G.bekle(8); G.karanlik = 0; await G.bekle(8); }
        hepsiniIyilestir();
        D().sonOcak = { harita: 'sifaIc', x: 4, y: 6, donus: { harita: 'sogut', x: 6, y: 12, yon: 'asagi' } };
        kaydet();
        await G.soyle('ŞİFACI: Yoldaşların sapasağlam! Yine gel.');
      } },
      { id: 'sifa2', kisi: 'yasli', x: 1, y: 5, gez: true, soz: 'Bayılırsan son uğradığın Darüşşifa\'da gözünü açarsın. Ama akçenin yarısı yolda kalır!' },
    ],
  },

  bedestenIc: {
    ad: 'BEDESTEN', ic: true, muzik: 'ic', kenar: '_',
    karo: [
      'wwwwwwwww',
      'wwwwwwwww',
      'zzzzzzzss',
      'cccczzzzz',
      'zzzzzzzzz',
      'zzzzzzzzz',
      'zzzzezzzz',
    ],
    kisiler: [
      { id: 'satici', kisi: 'satici', x: 1, y: 2, yon: 'asagi', konus: () => bedesten(['kement', 'ot', 'tutsu', 'kimiz', 'dirilt']) },
      { id: 'musteri', kisi: 'avci', x: 6, y: 4, gez: true, soz: 'Kement ne kadar çok olursa o kadar iyi! Her yoldaş ilk atışta yakalanmaz.' },
    ],
  },

  evIc1: {
    ad: 'EV', ic: true, muzik: 'ic', kenar: '_',
    karo: ['wwwwwwww', 'wwwwwwww', 'zozzzzsz', 'zzkkkkzz', 'zzkkkkzy', 'zzkkkkzz', 'zzzezzzz'],
    kisiler: [
      { id: 'kadin', kisi: 'ana', x: 5, y: 3, gez: true, konus: async () => {
        if (!b().kimizHediye) {
          await G.soyle('KADIN: Yolcu musun? Al şu kımızı, taze yaptım. Yoldaşın içerse canlanır!');
          esyaEkle('kimiz', 1); b().kimizHediye = true; SES.esya();
          await G.soyle(`${D().ad}, KIMIZ aldı!`); kaydet();
        } else await G.soyle('KADIN: Kımız iyi geldi mi? Söğüt\'ün kımızı meşhurdur!');
      } },
    ],
  },
  evIc2: {
    ad: 'EV', ic: true, muzik: 'ic', kenar: '_',
    karo: ['wwwwwwww', 'wwwwwwww', 'szzzzozz', 'zzkkkkzz', 'yzkkkkzz', 'zzkkkkzz', 'zzzezzzz'],
    kisiler: [
      { id: 'ahi', kisi: 'ahi', x: 5, y: 4, yon: 'asagi', konus: async () => {
        if (!b().ahiSu) {
          await G.soyle('AHİ USTA: Elin açık, kapın açık, sofran açık olsun. Bu üçünü tutan yiğit hiçbir yolda aç kalmaz.');
          await G.soyle('AHİ USTA: Kara Tümen\'e karşı yola çıkanı eli boş göndermeyiz. Al bunu.');
          esyaEkle('dirilt', 1); b().ahiSu = true; SES.esya();
          await G.soyle(`${D().ad}, DİRİLİK SUYU aldı!`); kaydet();
        } else await G.soyle('AHİ USTA: Dilin, elin, belin doğru olsun. Gerisi kendiliğinden gelir.');
      } },
      { id: 'adam', kisi: 'satici', x: 2, y: 3, gez: true, soz: ['ADAM: Kara Tümen diye bir çete türedi. Yoldaşları zorla topluyorlarmış.', 'ADAM: Başlarında Karaçor Han varmış. Kızılkaya\'daki mağarada görülmüşler...'] },
    ],
  },

  tamgaIc: {
    ad: 'TAMGA OTAĞI', ic: true, muzik: 'ic', kenar: '_',
    karo: [
      'wwwwwwwwwww',
      'wwwwwwwwwww',
      'xxxxxxxxxxx',
      'xxxxxxxxxxx',
      'xxcccxcccxx',
      'xxxxxxxxxxx',
      'xxxxxxxxxxx',
      'cxxxxxxxxxc',
      'xxxxxxxxxxx',
      'xxcccxcccxx',
      'xxxxxxxxxxx',
      'xxxxxxxxxxx',
      'xxxxxxxxxxx',
      'xxxxxexxxxx',
    ],
    kisiler: [
      { id: 'toygar', kisi: 'er', ad: 'ER TOYGAR', x: 1, y: 7, yon: 'sag', soz: 'ER TOYGAR: Basat bey kayalar gibi sağlamdır. Ama her kaya suyla aşınır...',
        egitici: { gorus: 5, para: 160, takim: [['kayaiyesi', 8], ['dogancik', 8]], once: 'ER TOYGAR: Basat bey\'e ulaşmak için önce beni geçmelisin!', yenilgi: 'ER TOYGAR: Hmm... Yeteneklisin.' } },
      { id: 'basat', kisi: 'basat', ad: 'BASAT', x: 5, y: 2, yon: 'asagi',
        soz: () => 'BASAT: Tamgamı taşıyan yiğidin önü açıktır. Kızılkaya Yolu\'nda Kara Tümen\'e dikkat et!',
        egitici: { gorus: 0, tamga: true, para: 1000,
          takim: [['kayaiyesi', 9, ['carp', 'sertles', 'kayaat']], ['tepegoz', 10, ['carp', 'sertles', 'kayaat']]],
          once: ['BASAT: Ben Basat! Tepegöz\'ü yenen yiğidin ta kendisi!', 'BASAT: Sonra onunla dost olduk. Şimdi o benim yoldaşım.', 'BASAT: Yer kadar sağlam olmayanı tamgaya layık görmem. Göster bakalım!'],
          yenilgi: 'BASAT: Hah! Kaya bile senin önünde eğildi!',
          kazaninca: async () => {
            D().tamgalar[0] = 'yer'; b().tamga1 = true;
            SES.yakalandi();
            await G.soyle(`BASAT: Al bu YER TAMGASI\'nı. Artık ${D().ad}, Basat\'ın onayını taşıyor!`);
            await G.soyle(`${D().ad}, YER TAMGASI\'nı aldı!`);
            await G.soyle('BASAT: Kuzeydeki muhafıza tamganı göster. Kızılkaya Yolu sana açık.');
            await G.soyle('BASAT: Toplam sekiz tamga var. Hepsini toplayan Kurultay\'a çağrılır derler...');
          } } },
    ],
  },

  // ---------------- KIZILKAYA YOLU ----------------
  kizilkaya: {
    ad: 'KIZILKAYA YOLU', muzik: 'yol', kenar: '^',
    karo: [
      '^^^^^^^^^^^^^^^^^^^^',
      '^^^^^^^^^^M^^^^^^^^^',
      '^^^^^^^^^.:.^^^^^^^^',
      '#.........:.......##',
      '#.""""....:..""""..#',
      '#.""""....:..""""..#',
      '#.""""....:..""""..#',
      '#.........:.....r..#',
      '##vvvvvv..:..vvvvvv#',
      '#.........:........#',
      '#..r......:..~~~~..#',
      '#.""""....:..~~~~..#',
      '#.""""....:........#',
      '#.""""....:..,.....#',
      '#.........:....T...#',
      '####......:....#####',
      '#""""""...:........#',
      '#""""""...:..""""..#',
      '#.........:..""""..#',
      '#..r......:........#',
      '#.........:........#',
      '##########:#########',
    ],
    tabela: { '15,14': 'KIZILKAYA YOLU\nKuzeyde: Ergenekon Mağarası' },
    gecis: [{ x: 10, y: 21, hedef: 'sogut', hy: 1, yon: 'asagi' }],
    yabani: [['kayaiyesi', 6, 9, 24], ['demircin', 6, 8, 14], ['odiyesi', 6, 8, 14], ['yarasa', 7, 9, 14], ['dogancik', 6, 8, 8], ['bozayi', 7, 9, 8], ['tosbaga', 6, 8, 6], ['pars', 8, 9, 5], ['karakoncolos', 8, 9, 4], ['albasti', 8, 9, 3], ['sahmeran', 9, 9, 1]],
    esyalar: [
      { id: 'r2a', x: 2, y: 7, esya: 'kimiz' },
      { id: 'r2b', x: 18, y: 13, esya: 'akement', n: 2 },
    ],
    kisiler: [
      { id: 'avci2', kisi: 'avci', ad: 'TAŞÇI BORA', x: 7, y: 9, yon: 'sag', soz: 'TAŞÇI BORA: DEMİR tipi yoldaşlar KARA ruhlara karşı çok güçlüdür. Kötü ruhlar demirden korkar!',
        egitici: { gorus: 4, para: 180, takim: [['kayaiyesi', 9], ['demircin', 10]], once: 'TAŞÇI BORA: Kızılkaya\'da kayadan sert ne var? Benim yoldaşlarım!', yenilgi: 'TAŞÇI BORA: Kayalarım çatladı...' } },
      { id: 'kervanci', kisi: 'kervanci', ad: 'KERVANCI DURSUN', x: 16, y: 9, yon: 'sol', soz: 'KERVANCI DURSUN: Kervan yolda düzülür derler. Yoldaşların da yolda güçlenir!',
        egitici: { gorus: 6, para: 220, takim: [['kangalcik', 10], ['bugra', 11]], once: 'KERVANCI DURSUN: Kervanımın bekçileriyle bir tanış bakalım!', yenilgi: 'KERVANCI DURSUN: Kervanı durdurdun be yiğit!' } },
      { id: 'kiz2', kisi: 'kiz', ad: 'OCAKÇI SELİN', x: 12, y: 18, yon: 'sol', soz: 'OCAKÇI SELİN: OD İYESİ ocağı bekler. Onu yakalayan soğukta üşümez!',
        egitici: { gorus: 2, para: 200, takim: [['odiyesi', 10], ['odiyesi', 11]], once: 'OCAKÇI SELİN: Ocağımın ateşine dayanabilir misin?', yenilgi: 'OCAKÇI SELİN: Ateşim söndü!' } },
      { id: 'tarhan2', kisi: 'tarhan', ad: 'TARHAN', x: 10, y: 3, yon: 'asagi', gorunur: () => b().tamga1 && !b().rakip2Bitti,
        soz: 'TARHAN: Bir dahaki sefere göreceksin!',
        egitici: { gorus: 0, para: 300, takim: [], once: ['TARHAN: Sen de mi tamga aldın? Ben senden önce aldım!', 'TARHAN: Şimdi kimin daha güçlü olduğunu görelim!'], yenilgi: 'TARHAN: Ne?! Yine mi!',
          kazaninca: async (w) => {
            b().rakip2Bitti = true;
            await G.soyle('TARHAN: Hıh. Dedem hep "yoldaşına güvenen kazanır" der. Belki de haklıdır...');
            await G.soyle('TARHAN: Ben mağaranın ötesine bakacağım. Kaybolma sakın!');
            await w.yuru('tarhan2', ['yukari', 'yukari']);
            w.gizle('tarhan2');
          } } },
      { id: 'kara1', kisi: 'oncu', ad: 'KARA TÜMEN ERİ', x: 10, y: 2, yon: 'asagi', gorunur: () => !b().bolum1,
        soz: '...',
        egitici: { gorus: 2, para: 400, takim: [['yarasa', 10], ['albasti', 12]],
          once: ['KARA TÜMEN ERİ: Dur! Burası Kara Tümen\'in!', 'KARA TÜMEN ERİ: Karaçor Han\'ın buyruğuyla bu mağaradaki bütün yoldaşları topluyoruz!', 'KARA TÜMEN ERİ: Seninkileri de alırım!'],
          yenilgi: 'KARA TÜMEN ERİ: Olamaz! Han bunu duyarsa...',
          kazaninca: async (w) => {
            await G.soyle('KARA TÜMEN ERİ: Bu iş burada bitmez! Karaçor Han seni bulacak!');
            await w.yuru('kara1', ['yukari']);
            w.gizle('kara1');
            b().bolum1 = true;
            muzik(null);
            await G.soyle('Tam o sırada gökte altın kanatlı bir kuş süzüldü...');
            await G.soyle('Gölgesi bir anlığına omzuna düştü. Bu HÜMA kuşuydu! Gölgesi kime düşerse onun bahtı açılırmış.');
            gor('huma'); kaydet();
            await bolumSonu();
          } } },
    ],
    tetik: [
      { y: 15, kosul: () => b().tamga1 && !b().rakip2Bitti, f: async (w) => rakip2(w) },
      { x: 10, y: 1, f: async (w) => {
        await G.soyle('Mağaranın içi zifiri karanlık. Derinden demir sesleri geliyor...');
        await G.soyle('Ergenekon\'a girmek için yolun bir sonraki bölümünü beklemelisin.');
        await w.oyuncuYuru(['asagi']);
      } },
    ],
  },
};

// ---- Senaryo parçaları ----
async function yoldasSec(w, id) {
  if (b().yoldas) {
    if (id === b().besikKalan) await G.soyle(`${YARATIK[id].ad} kopuzun yanında mışıl mışıl uyuyor. Dede Korkut ona göz kulak oluyor.`);
    else await G.soyle('Burası boş. Bu yavru yeni sahibiyle gitti.');
    return;
  }
  const Y = YARATIK[id];
  const tanit = {
    bozboru: 'Bir kurt yavrusu. Gözleri gök gibi parlıyor. GÖK tipi BOZBÖRÜ!',
    arslancik: 'Bir arslan yavrusu. Kükremeye çalışınca kıvılcım saçıyor. OD tipi ARSLANCIK!',
    aktay: 'Bir tay. Yerinde duramıyor, rüzgâr gibi. YEL tipi AKTAY!',
  }[id];
  await G.soyle(tanit);
  const c = await G.sor(`${Y.ad} seninle yürüsün mü?`, ['EVET', 'HAYIR']);
  if (c !== 0) return;
  const m = yeniYoldas(id, 5);
  D().takim.push(m); D().yoldasTur = id; yakala(id); b().yoldas = true;
  w.f.x = w.p.x; w.f.y = w.p.y + 1; w.f.yon = 'yukari';
  SES.yakalandi();
  await G.soyle(`${D().ad}, ${Y.ad} ile yoldaş oldu!`);
  await G.soyle(`${Y.ad} sevinçle sana koştu!`);
  const diger = rakipTur();
  b().besikKalan = Object.keys(BESIK).find((k) => k !== id && k !== diger);
  await G.soyle(`TARHAN: O zaman ben de ${YARATIK[diger].ad} alırım! Seninkini yener o!`);
  const t = w.kisi('tarhan');
  const hx = BESIK[diger];
  const yol = [];
  for (let x = t.x; x < hx; x++) yol.push('sag');
  for (let x = t.x; x > hx; x--) yol.push('sol');
  await w.yuru('tarhan', [...yol, 'yukari']);
  t.yon = 'yukari';
  await G.soyle(`TARHAN, ${YARATIK[diger].ad} ile yoldaş oldu!`);
  D().bitig.gorulen[diger] = true;
  await G.soyle('DEDE KORKUT: Kalan yavruyu ben büyütürüm. Belki bir gün yolunuz kesişir.');
  await G.soyle('DEDE KORKUT: Yoldaşına iyi bak. O seni, sen onu korursun.');
  kaydet();
}

// Rakip savaşından sonra Dede Korkut'un hediyeleri (otağın tetiğinden çağrılır)
HARITA.otagIc.kisiler[1].egitici.kazaninca = async (w, sonuc) => {
  await G.soyle(sonuc === 'kazandi' ? 'TARHAN: Hıh! Bir dahakine göreceksin!' : 'TARHAN: Ha! Gördün mü? Benim yoldaşım daha güçlü!');
  await G.soyle('TARHAN: Ben önden gidiyorum. Hoşça kal, dede!');
  await G.karart(0.2);
  w.gizle('tarhan'); b().tarhanGitti = true; SES.kapi();
  await G.ac(0.2);
  await G.soyle(`DEDE KORKUT: ${D().ad}, bir dakika gel buraya.`);
  await G.soyle('DEDE KORKUT: Al bu BİTİG\'i. Gördüğün her yoldaş buna yazılır. Yoldaş edindiklerinin bilgisi de...');
  b().bitig = true; SES.esya();
  await G.soyle(`${D().ad}, BİTİG aldı!`);
  await G.soyle('DEDE KORKUT: Bunlar da KEMENT. Yabani yoldaşa atarsan seninle gelir. Önce biraz yormayı unutma!');
  esyaEkle('kement', 5); SES.esya();
  await G.soyle(`${D().ad}, 5 KEMENT aldı!`);
  await G.soyle('DEDE KORKUT: Kuzeyde, Kayın Yolu\'nun ötesinde Söğüt Obası var. Orada Basat\'ın tamgasını kazan.');
  await G.soyle('DEDE KORKUT: Sekiz tamgayı toplayan yiğidin adını ben koyarım, türküsünü ben söylerim!');
  D().sonOcak = { harita: 'yurtIc', x: 3, y: 5, donus: { harita: 'akOba', x: 4, y: 7, yon: 'asagi' } };
  kaydet();
};

async function rakip2(w) {
  const t = w.kisi('tarhan2');
  if (!t) return;
  muzik(null);
  await w.unlemGoster('tarhan2');
  while (t.y < w.p.y - 1) await w.yuru('tarhan2', ['asagi']);
  while (t.x !== w.p.x) await w.yuru('tarhan2', [t.x < w.p.x ? 'sag' : 'sol']);
  t.yon = 'asagi'; w.p.yon = 'yukari';
  const R = rakipTur();
  HARITA.kizilkaya.kisiler[2].egitici.takim = [['dogancik', 11], [R, 13]];
  await w.egiticiDovus(t);
}

function bolumSonu() {
  return new Promise((r) => {
    muzik('zafer');
    let t = 0;
    const s = {
      opak: true,
      ciz(ctx) {
        ctx.fillStyle = '#120d08'; ctx.fillRect(0, 0, GW, GH);
        const im = kalip('tamgaB', [
          '.kkkkk.', 'kzlllzk', 'klzlzlk', 'kllzllk', 'klzlzlk', 'kzlllzk', '.kkkkk.']);
        ctx.drawImage(im, GW / 2 - 21, 30, 42, 42);
        yaz(ctx, 'BİRİNCİ YOL SONU', GW / 2, 88, '#f6d37a', 8, 'center');
        yaz(ctx, `${D().ad} ilk tamgasını aldı`, GW / 2, 110, '#f3e6c8', 7, 'center');
        yaz(ctx, `ve Kara Tümen\'i durdurdu.`, GW / 2, 122, '#f3e6c8', 7, 'center');
        yaz(ctx, `Bitig: ${Object.keys(D().bitig.yakalanan).length} / ${Object.keys(YARATIK).length}`, GW / 2, 144, '#e0a83a', 7, 'center');
        yaz(ctx, 'Ergenekon yolu yakında açılıyor.', GW / 2, 166, '#f3e6c8', 6, 'center');
        if (t > 90 && (t >> 4) % 2) yaz(ctx, 'A: DEVAM', GW / 2, 196, '#e0a83a', 7, 'center');
      },
    };
    s.guncelle = () => { t++; if (t > 90 && GIRIS.basildi.a) { G.cikar(s); muzik('yol'); r(); } };
    G.ekle(s);
  });
}
