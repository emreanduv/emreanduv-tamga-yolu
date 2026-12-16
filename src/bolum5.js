// 5. bölüm: Kaya Tüneli → Balballar Ovası → Sekizinci Yol → Ötüken (Yellow'daki Rock Tunnel, Lavender, Route 8 ve Celadon)
import { G } from './motor.js';
import { D, kaydet, esyaEkle } from './durum.js';
import { SES, muzik, vox } from './ses.js';
import { YARATIK, yeniYoldas } from './veri.js';
import { HARITA, bolumSonu } from './haritalar.js';
import { bedesten } from './menuler.js';
import { kutu, yaz } from './grafik.js';

const b = () => D().bayrak;

// İtil Limanı'nın doğusundan Kaya Tüneli'ne
HARITA.itilLimani.karo[12] = HARITA.itilLimani.karo[12].slice(0, 23) + ':';
HARITA.itilLimani.gecis.push({ x: 23, y: 12, hedef: 'kayaTuneli', hx: 1, hy: 9, yon: 'sag' });

Object.assign(HARITA, {
  kayaTuneli: {
    ad: 'KAYA TÜNELİ', muzik: 'magara', kenar: 'W', magara: true, karanlik: true,
    karo: [
      'WWWWWWWWWWWWWWWWWWWWWW',
      'WWgggggWWWWgggggggWWWW',
      'WWgWWWgWWWWgWWWWWgWWWW',
      'WWgWggggggggWgggWggggg',
      'WWgWgWWWWWWgWgWgWWWWWW',
      'WWgggWggggWgggWggggWWW',
      'WWWWWWgWWgWWWWWWWWgWWW',
      'WgggggggWgggggggggggWW',
      'WgWWWWWWWWWWWWgWWWWgWW',
      'ggWggggggggWWWgWggggWW',
      'WWWgWWWWWWgWWWgWgWWWWW',
      'WWWggggWWWggggggggWWWW',
      'WWWWWWgggggWWWWWWWWWWW',
      'WWWWWWWWWWWWWWWWWWWWWW'
    ],
    gecis: [
      { x: 0, y: 9, hedef: 'itilLimani', hx: 22, hy: 12, yon: 'sol' },
      { x: 21, y: 3, hedef: 'balballar', hx: 10, hy: 1, yon: 'asagi' },
    ],
    yabani: [['yarasa', 22, 25, 30], ['kayaiyesi', 22, 25, 25], ['orscuk', 23, 26, 15], ['demircin', 22, 25, 12], ['kumejderi', 24, 26, 8], ['karakoncolos', 23, 26, 10], ['karabasan', 23, 26, 6], ['gulyabani', 23, 26, 6]],
    esyalar: [{ id: 'kt1', x: 6, y: 12, esya: 'kimiz' }, { id: 'kt2', x: 19, y: 7, esya: 'dirilt' }],
    kisiler: [
      { id: 'dagci1', kisi: 'avci', ad: 'DAĞCI ORHAN', x: 7, y: 7, yon: 'sag', soz: 'DAĞCI ORHAN: Bu tünelde ışık yok. Duvarı elinle yoklayarak yürü!',
        egitici: { gorus: 4, para: 500, takim: [['kayaiyesi', 23], ['orscuk', 24]], once: 'DAĞCI ORHAN: Karanlıkta bile seni gördüm!', yenilgi: 'DAĞCI ORHAN: Karanlık bana yaramadı.' } },
      { id: 'dagci2', kisi: 'kiz', ad: 'DAĞCI EBRU', x: 13, y: 11, yon: 'sol', soz: 'DAĞCI EBRU: Tünelin öbür ucu Balballar Ovası. Orada kurganlar var...',
        egitici: { gorus: 3, para: 520, takim: [['yarasa', 24], ['karakoncolos', 24]], once: 'DAĞCI EBRU: Tünelde kaybolanların yoldaşlarını ben bulurum!', yenilgi: 'DAĞCI EBRU: Yolunu kendin buldun!' } },
    ],
  },

  balballar: {
    ad: 'BALBALLAR OVASI', muzik: 'ic', kenar: '#',
    karo: [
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
      ':::::::::::::::::::..#',
      '#"".......::.........#',
      '#"".......::.........#',
      '#"".......::.........#',
      '#"".......::.........#',
      '#..::::::::::::::::..#',
      '######################'
    ],
    binalar: [
      { tur: 'kurgan', x: 13, y: 1, hedef: 'tamgaIc', hx: 5, hy: 12, kilit: () => true,
        kilitSoz: 'Kurganın girişini kara bir sis sarmış. İçeride bir şeyler kıpırdıyor ama gözle göremiyorsun...' },
      { tur: 'otaci', x: 3, y: 6, hedef: 'sifaIc', hx: 4, hy: 6 },
      { tur: 'pazar', x: 14, y: 8, hedef: 'bedestenIc', hx: 4, hy: 5 },
      { tur: 'ev', x: 3, y: 13, hedef: 'ruhEvi', hx: 3, hy: 5 },
      { tur: 'tamga', x: 13, y: 12, hedef: 'tamgaIc', hx: 5, hy: 12, kilit: () => true, kilitSoz: 'KARA TAMGA OTAĞI\nKapı kapalı. "Bey kurgana gitti, dönmedi" yazıyor.' },
    ],
    tabela: { '2,6': 'BALBALLAR OVASI\nAtaların balbal taşları burada nöbet tutar.' },
    gecis: [
      { x: 10, y: 0, hedef: 'kayaTuneli', hx: 20, hy: 3, yon: 'sol' }, { x: 11, y: 0, hedef: 'kayaTuneli', hx: 20, hy: 3, yon: 'sol' },
      { x: 0, y: 11, hedef: 'sekizinciYol', hx: 22, hy: 6, yon: 'sol' },
    ],
    kisiler: [
      { id: 'bcocuk', kisi: 'cocuk', x: 7, y: 3, gez: true, soz: 'Kurgandan geceleri ağlama sesleri geliyor... Kam aynası olan sisin ardını görürmüş!' },
      { id: 'bnine', kisi: 'nine', x: 20, y: 9, gez: true, soz: 'Ruh Ata yoldaşı ölen çocuklara bakardı. Kurgana gitti, bir daha dönmedi...' },
      { id: 'bkam', kisi: 'kam', ad: 'KAM', x: 8, y: 9, yon: 'asagi', soz: ['KAM: Kara Tümen kurganı da ele geçirmiş. Ruhları rahat bırakmıyorlar.', 'KAM: Batıdaki Ötüken\'de Karaçor\'un adamları dolaşıyor. Belki kam aynası onlardadır.'] },
    ],
  },

  ruhEvi: {
    ad: 'RUH ATA\'NIN EVİ', ic: true, muzik: 'ic', kenar: '_',
    karo: ['wwwwwwww', 'wwwwwwww', 'zozzzzsz', 'zzkkkkzz', 'yzkkkkzz', 'zzkkkkzz', 'zzzezzzz'],
    kisiler: [
      { id: 'rkiz', kisi: 'kiz', x: 2, y: 3, gez: true, soz: 'Ruh Ata her sabah yoldaşlara su verirdi. Şimdi biz veriyoruz.' },
      { id: 'rboru', kisi: 'y:bozboru', x: 5, y: 4, gez: true, konus: async () => { SES.tik(); await G.soyle('Bir kurt yavrusu kapıya bakıp hüzünle iniledi.'); } },
    ],
  },

  sekizinciYol: {
    ad: 'SEKİZİNCİ YOL', muzik: 'yol', kenar: '#',
    karo: [
      '########################',
      '########################',
      '#."""""....."""""......#',
      '#."""""....."""""......#',
      '#."""""....."""""......#',
      '#..................T...#',
      '::::::::::::::::::::::::',
      '#......................#',
      '#.......""""""...""""..#',
      '#.......""""""...""""..#',
      '#.......""""""...""""..#',
      '########################'
    ],
    tabela: { '19,5': 'SEKİZİNCİ YOL\nBatı: Ötüken  Doğu: Balballar Ovası' },
    gecis: [
      { x: 23, y: 6, hedef: 'balballar', hx: 1, hy: 11, yon: 'sag' },
      { x: 0, y: 6, hedef: 'otuken', hx: 24, hy: 11, yon: 'sol' },
    ],
    yabani: [['fidancik', 22, 24, 20], ['karsak', 22, 23, 5], ['dogancik', 22, 25, 15], ['karakus', 24, 25, 6], ['kangalcik', 22, 24, 12], ['balarisi', 22, 24, 12], ['pars', 23, 25, 10], ['bulutcuk', 23, 25, 10], ['ipekkelebegi', 23, 25, 10], ['arslancik', 21, 23, 4], ['tazi', 22, 24, 6], ['tiftikcik', 21, 23, 8], ['ceylan', 22, 24, 5], ['baykuscuk', 21, 23, 8], ['kulan', 22, 24, 8], ['guvercin', 22, 24, 6], ['tekir', 22, 24, 6]],
    kisiler: [
      { id: 's8a', kisi: 'kiz', ad: 'GEZGİN SELEN', x: 9, y: 5, yon: 'asagi', soz: 'GEZGİN SELEN: Ötüken\'in Büyük Pazar\'ında her şey bulunur!',
        egitici: { gorus: 2, para: 540, takim: [['ipekkelebegi', 23], ['vankedisi', 23]], once: 'GEZGİN SELEN: Hey yolcu! Bir dövüş?', yenilgi: 'GEZGİN SELEN: Seni küçümsedim!' } },
      { id: 's8b', kisi: 'avci', ad: 'AVCI TİMUR', x: 15, y: 7, yon: 'yukari', soz: 'AVCI TİMUR: Karsak çok nadir çıkar. Görürsen kaçırma!',
        egitici: { gorus: 2, para: 560, takim: [['pars', 24], ['karakus', 24]], once: 'AVCI TİMUR: Avımı ürküttün! Hesabını ver!', yenilgi: 'AVCI TİMUR: Bu sefer av ben oldum.' } },
    ],
  },

  otuken: {
    ad: 'ÖTÜKEN', muzik: 'oba', kenar: '#',
    karo: [
      '##########################',
      '#...........::...........#',
      '#...........::...........#',
      '#...........::...........#',
      '#...........::...........#',
      '#::::::::::::::::::::::::#',
      '#.T.........::...........#',
      '#...........::...........#',
      '#...........::...........#',
      '#...........::...........#',
      '#...........::...f.......#',
      '#:::::::::::::::::::::::::',
      '#...........::...........#',
      '#...........::...........#',
      '#...........::...........#',
      '#...........::...........#',
      '#...........::...........#',
      '#::::::::::::::::::::::::#',
      '#.""""".....::...........#',
      '#.""""".....::.....""""".#',
      '#.""""".....::.....""""".#',
      '##########################'
    ],
    binalar: [
      { tur: 'otag', x: 2, y: 1, hedef: 'pazarKat1', hx: 6, hy: 6 },
      { tur: 'ev', x: 16, y: 1, hedef: 'konakIc', hx: 3, hy: 5 },
      { tur: 'yurt', x: 3, y: 7, hedef: 'kopuzEvi', hx: 4, hy: 6 },
      { tur: 'tamga', x: 14, y: 6, hedef: 'agacIc', hx: 5, hy: 12 },
      { tur: 'otaci', x: 3, y: 13, hedef: 'sifaIc', hx: 4, hy: 6 },
    ],
    tabela: { '2,6': 'ÖTÜKEN\nKutlu ormanın eteğinde, bozkırın en büyük pazarı.' },
    gecis: [{ x: 25, y: 11, hedef: 'sekizinciYol', hx: 1, hy: 6, yon: 'sag' }],
    kisiler: [
      { id: 'ococuk', kisi: 'cocuk', x: 9, y: 9, gez: true, soz: 'Kopuz Evi\'nde garip adamlar var. Hep arka duvardaki tabloya bakıyorlar!' },
      { id: 'oyasli', kisi: 'yasli', x: 20, y: 14, gez: true, soz: 'Aygül Hatun AĞAÇ yoldaşlarıyla savaşır. OD ve YEL hamleleri onları zorlar.' },
      { id: 'oavci', kisi: 'kervanci', x: 18, y: 16, gez: true, soz: 'Büyük Pazar\'ın üst katında dönüştüren taşlar satılıyor. Konaktaki Karsak\'a çok yakışır!' },
    ],
  },

  pazarKat1: {
    ad: 'BÜYÜK PAZAR', ic: true, muzik: 'ic', kenar: '_',
    karo: ['wwwwwwwwwwww', 'wwwwwwwwwwww', 'zzzzzzzzzzzn', 'ccczzzzzcccz', 'zzzzzzzzzzzz', 'zzzzzzzzzzzz', 'zzzzzzzzzzzz', 'zzzzzzezzzzz'],
    gecis: [{ x: 11, y: 2, hedef: 'pazarKat2', hx: 10, hy: 2, yon: 'sol' }],
    kisiler: [
      { id: 'pz1', kisi: 'satici', ad: 'PAZARCI', x: 1, y: 2, yon: 'asagi', konus: () => bedesten(['kement', 'akement', 'ot', 'kimiz', 'tutsu', 'dirilt']) },
      { id: 'pz2', kisi: 'satici', ad: 'PAZARCI', x: 9, y: 2, yon: 'asagi', konus: () => bedesten(['og_kafa', 'og_sertles', 'og_gokcarp', 'og_kok']) },
      { id: 'pzm', kisi: 'kiz', x: 5, y: 5, gez: true, soz: 'Üst katta taşlar var. Karsak\'ımı hangisiyle dönüştürsem bilemedim!' },
    ],
  },
  pazarKat2: {
    ad: 'BÜYÜK PAZAR - ÜST KAT', ic: true, muzik: 'ic', kenar: '_',
    karo: ['wwwwwwwwwwww', 'wwwwwwwwwwww', 'zzzzzzzzzzzn', 'ccczzzzzzzzz', 'zzzzzzzzzzzz', 'zzzzzzzzzzzz', 'zzzzzzzzzzzz'],
    gecis: [{ x: 11, y: 2, hedef: 'pazarKat1', hx: 11, hy: 3, yon: 'asagi' }],
    kisiler: [
      { id: 'pz3', kisi: 'satici', ad: 'TAŞÇI', x: 1, y: 2, yon: 'asagi', konus: () => bedesten(['tas_su', 'tas_gok', 'tas_od']) },
      { id: 'pz4', kisi: 'yasli', x: 7, y: 5, gez: true, soz: 'Taşla dönüşen yoldaş bir daha geri dönmez. İyi düşün!' },
    ],
  },

  konakIc: {
    ad: 'KONAK', ic: true, muzik: 'ic', kenar: '_',
    karo: ['wwwwwwww', 'wwwwwwww', 'zszzmzsz', 'zzkkkkzz', 'zzkkkkzz', 'zzkkkkzz', 'zzzezzzz'],
    kisiler: [
      { id: 'konakbey', kisi: 'yasli', ad: 'KONAK BEYİ', x: 2, y: 3, yon: 'asagi', konus: async () => {
        if (b().karsakAlindi) { await G.soyle('KONAK BEYİ: Karsak\'a iyi bak. Hangi taşı seçersen seç, o hep senin yoldaşın olacak.'); return; }
        await G.soyle('KONAK BEYİ: Uzun yıllar yoldaş topladım. Ama artık onlara bakacak gücüm yok.');
        await G.soyle('KONAK BEYİ: Masadaki Karsak\'ı al. Taşlarla dönüşebilen nadir bir yoldaştır.');
        const m = yeniYoldas('karsak', 25); b().karsakAlindi = true;
        D().bitig.gorulen.karsak = true; D().bitig.yakalanan.karsak = true;
        if (D().takim.length < 6) D().takim.push(m); else { D().agil.push(m); await G.soyle('Takımın dolu. Ağıla gönderildi.'); }
        SES.yakalandi(); await G.soyle(`${D().ad}, KARSAK aldı!`); kaydet();
      } },
    ],
  },

  kopuzEvi: {
    ad: 'KOPUZ EVİ', ic: true, muzik: 'ic', kenar: '_',
    karo: ['wwwwwwwwww', 'wwwwwwwwww', 'zzmzzmzzQz', 'zzzzzzzzzz', 'zzmzzmzzzz', 'zzzzzzzzzz', 'zzzzzzzzzz', 'zzzzezzzzz'],
    dinamik: { Q: () => (b().gizliAcik ? 'n' : 's') },
    gecis: [{ x: 8, y: 2, hedef: 'gizliYer1', hx: 2, hy: 2, yon: 'asagi', kosul: () => b().gizliAcik }],
    kisiler: [
      { id: 'kozan', kisi: 'asik', ad: 'OZAN', x: 1, y: 3, yon: 'sag', soz: 'OZAN: Eskiden burada kopuz çalınırdı. Şimdi Kara Tümen\'ciler cirit atıyor.' },
      { id: 'kgozcu', kisi: 'oncu', ad: 'KARA TÜMEN ERİ', x: 7, y: 2, yon: 'asagi', soz: 'KARA TÜMEN ERİ: Arka duvardaki tabloya dokunma sakın! Orada... bir şey yok!',
        egitici: { gorus: 2, para: 500, takim: [['albasti', 23], ['yarasa', 24]], once: 'KARA TÜMEN ERİ: Burada ne arıyorsun? Defol!', yenilgi: 'KARA TÜMEN ERİ: Tabloya bakma ama!' } },
    ],
    etkilesim: {
      '9,1': async () => {
        if (b().gizliAcik) { await G.soyle('Tablonun arkasında bir düğme var.'); return; }
        await G.soyle('Duvarda kopuz çalan bir ozanın tablosu... Arkasında bir düğme var!');
        SES.kapi(); b().gizliAcik = true; kaydet();
        await G.soyle('Tık! Sandıklar kaydı, aşağı inen bir merdiven çıktı!');
      },
    },
    ciz(ctx, kx, ky) {
      const x = 9 * 16 - kx, y = 1 * 16 - ky;
      ctx.fillStyle = '#1a120a'; ctx.fillRect(x + 1, y + 1, 14, 12); ctx.fillStyle = '#c89050'; ctx.fillRect(x + 2, y + 2, 12, 10);
      ctx.fillStyle = '#7a5230'; ctx.fillRect(x + 5, y + 4, 3, 6); ctx.fillStyle = '#a8322a'; ctx.fillRect(x + 9, y + 3, 3, 4);
    },
  },

  gizliYer1: {
    ad: 'GİZLİ YER', ic: true, muzik: 'magara', kenar: '_',
    karo: [
      'WWWWWWWWWWWWWWWW',
      'WWWWWWWWWWWWWWWW',
      'xnxxxxxcxxxxxxxx',
      'xxxxxxxcxxxxxxxx',
      'xxxcccxcxxcccccx',
      'xxxxxxxxxxxxxxxx',
      'cccccxxxxxxxxxxx',
      'xxxxxxcccccxcccc',
      'xxxxxxxxxxxxxxxx',
      'xxcccccccxxxxxxx',
      'xxxxxxxxxxxxxxnx',
      'xxxxxxxxxxxxxxxx',
    ],
    gecis: [
      { x: 1, y: 2, hedef: 'kopuzEvi', hx: 8, hy: 3, yon: 'asagi' },
      { x: 14, y: 10, hedef: 'gizliYer2', hx: 13, hy: 2, yon: 'asagi' },
    ],
    esyalar: [{ id: 'g1', x: 15, y: 2, esya: 'akement', n: 3 }, { id: 'g2', x: 0, y: 11, esya: 'tas_od' }],
    kisiler: [
      { id: 'gz1', kisi: 'oncu', ad: 'KARA TÜMEN ERİ', x: 5, y: 5, yon: 'sag', soz: 'KARA TÜMEN ERİ: Han aşağıda. Ona ulaşamazsın!',
        egitici: { gorus: 4, para: 520, takim: [['yarasa', 23], ['pars', 24]], once: 'KARA TÜMEN ERİ: Gizli yerimizi nasıl buldun?!', yenilgi: 'KARA TÜMEN ERİ: Han beni sürgüne gönderecek!' } },
      { id: 'gz2', kisi: 'oncu', ad: 'KARA TÜMEN ERİ', x: 11, y: 8, yon: 'sol', soz: 'KARA TÜMEN ERİ: Kam aynasını Han kendi saklıyor.',
        egitici: { gorus: 4, para: 540, takim: [['karakoncolos', 24], ['albasti', 24]], once: 'KARA TÜMEN ERİ: Dur! Buradan öteye geçilmez!', yenilgi: 'KARA TÜMEN ERİ: Geçtin işte...' } },
    ],
  },

  gizliYer2: {
    ad: 'GİZLİ YER - DİP', ic: true, muzik: 'magara', kenar: '_',
    karo: [
      'WWWWWWWWWWWWWW',
      'WWWWWWWWWWWWWW',
      'xxxxxxxxxxxxnx',
      'xxxxxxxxxxxxxx',
      'xcccxxxxxxcccx',
      'xxxxxxxxxxxxxx',
      'xxxxxxxxxxxxxx',
      'xxsxxxxxxxxsxx',
      'xxxxxxxxxxxxxx',
    ],
    gecis: [{ x: 12, y: 2, hedef: 'gizliYer1', hx: 13, hy: 10, yon: 'sol' }],
    kisiler: [
      { id: 'gz3', kisi: 'oncu', ad: 'KARA TÜMEN BAŞBUĞU', x: 8, y: 3, yon: 'sag', soz: 'KARA TÜMEN BAŞBUĞU: ...',
        egitici: { gorus: 4, para: 700, takim: [['orscuk', 25], ['kumejderi', 25]], once: 'KARA TÜMEN BAŞBUĞU: Ergenekon\'da seni gördüm! Bu sefer kaçamazsın!', yenilgi: 'KARA TÜMEN BAŞBUĞU: Han\'ım... affet!' } },
      { id: 'karacor1', kisi: 'karacor', ad: 'KARAÇOR HAN', x: 3, y: 6, yon: 'sag', gorunur: () => !b().karacor1,
        soz: '...',
        egitici: { gorus: 0, para: 1500, takim: [['bozayi', 25], ['kumejderi', 26], ['yelbegen', 29]],
          once: ['KARAÇOR HAN: Demek adamlarımı yenen çocuk sensin.', 'KARAÇOR HAN: Ben Karaçor! Bozkırın bütün yoldaşları benim ordumda olacak. Kimse beni durduramaz!', 'KARAÇOR HAN: Sana Kara Tümen\'in gücünü göstereyim!'],
          yenilgi: 'KARAÇOR HAN: Ne!? Bir çocuğa mı yenildim?',
          kazaninca: async (w) => {
            await G.soyle('KARAÇOR HAN: Bu gizli yer artık işime yaramaz. Ama unutma çocuk, Kara Tümen bitmez!');
            await G.soyle('KARAÇOR HAN: Al şu ayna kırıntısını, kurgandaki ruhlarla uğraş. Benim daha büyük işlerim var!');
            await G.karart(0.2); w.gizle('karacor1'); b().karacor1 = true; await G.ac(0.2);
            esyaEkle('ayna', 1); SES.esya();
            await G.soyle(`${D().ad}, KAM AYNASI aldı!`);
            await G.soyle('Kam Aynası ile Balballar kurganındaki ruhları görebilirsin.'); kaydet();
          } } },
    ],
  },

  agacIc: {
    ad: 'AĞAÇ TAMGA OTAĞI', ic: true, muzik: 'ic', kenar: '_',
    karo: [
      'wwwwwwwwwww',
      'wwwwwwwwwww',
      '...........',
      '.,..,.,..,.',
      '##.##f##.##',
      '...........',
      '.,.......,.',
      '###.##f.###',
      '...........',
      '.,.,...,.,.',
      '##f###.####',
      '...........',
      '...........',
      '.....e.....',
    ],
    kisiler: [
      { id: 'ag1', kisi: 'kiz', ad: 'BAHÇIVAN ÇİÇEK', x: 0, y: 8, yon: 'sag', soz: 'BAHÇIVAN ÇİÇEK: Aygül Hatun\'un çınarları çok yaşlıdır, çok da güçlü!',
        egitici: { gorus: 5, para: 560, takim: [['fidancik', 24], ['ipekkelebegi', 24]], once: 'BAHÇIVAN ÇİÇEK: Bahçeye izinsiz girilmez!', yenilgi: 'BAHÇIVAN ÇİÇEK: Çiçeklerim soldu...' } },
      { id: 'ag2', kisi: 'kiz', ad: 'BAHÇIVAN NERGİS', x: 10, y: 5, yon: 'sol', soz: 'BAHÇIVAN NERGİS: Çiçek tozu uyutur, dikkat et!',
        egitici: { gorus: 5, para: 580, takim: [['balarisi', 25], ['fidancik', 25]], once: 'BAHÇIVAN NERGİS: Arılarım seni sevmedi!', yenilgi: 'BAHÇIVAN NERGİS: Kovanım dağıldı!' } },
      { id: 'aygul', kisi: 'aysu', ad: 'AYGÜL HATUN', x: 5, y: 2, yon: 'asagi',
        soz: () => 'AYGÜL HATUN: Ötüken\'in ormanı kutludur. Ağaçlara iyi bak, yiğit.',
        egitici: { gorus: 0, tamga: true, para: 2900,
          takim: [['ipekkelebegi', 27, ['tozlar', 'yaprak', 'kasirga']], ['iye', 28, ['kok', 'tohum', 'yaprak']], ['ulucinar', 30, ['kok', 'tozlar', 'tohum', 'sarsinti']]],
          once: ['AYGÜL HATUN: Hoş geldin. Ben Aygül, Ötüken ormanının bekçisiyim.', 'AYGÜL HATUN: Kutlu orman kimseye kendini kolay açmaz. Bakalım sana açılacak mı?'],
          yenilgi: 'AYGÜL HATUN: Orman sana yol verdi. Ben de vereyim.',
          kazaninca: async () => {
            D().tamgalar[4] = 'agac'; setTimeout(() => vox('tamga'), 1500); b().tamga5 = true;
            SES.yakalandi();
            await G.soyle('AYGÜL HATUN: Al bu AĞAÇ TAMGASI\'nı. Ormanın kökleri gibi sağlam ol.');
            await G.soyle(`${D().ad}, AĞAÇ TAMGASI'nı aldı!`);
            esyaEkle('og_kok', 1); SES.esya();
            await G.soyle('AYGÜL HATUN: Bu da ÖĞRETİ: KÖK SARMAL. Ağaç yoldaşlarına öğret.'); kaydet();
            await bolumSonu({ baslik: 'BEŞİNCİ YOL SONU', s1: `${D().ad} AĞAÇ TAMGASI'nı aldı`, s2: 've Karaçor Han ile yüz yüze geldi.', sonraki: 'Sırada Balballar kurganı ve KARA tamgası var.', tamga: 5 });
          } } },
    ],
  },
});
