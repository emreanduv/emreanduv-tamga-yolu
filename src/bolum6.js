// 6. bölüm: Balballar kurganı (Pokémon Tower), Eski Kopuz, KARA tamgası (Koga), uyuyan Tepegöz (Snorlax), Sürek Avı (Safari) ve YÜZ
import { G } from './motor.js';
import { D, kaydet, esyaEkle } from './durum.js';
import { SES, muzik, vox } from './ses.js';
import { YARATIK } from './veri.js';
import { HARITA, bolumSonu } from './haritalar.js';
import { savas } from './savas.js';

const b = () => D().bayrak;

// Balballar: kurgan Kam Aynası'yla açılır; KARA otağı bey kurtarılınca; güneyde Sürek Yolu
const bb = HARITA.balballar;
bb.binalar[0] = { tur: 'kurgan', x: 13, y: 1, hedef: 'kurgan1', hx: 5, hy: 9, kilit: () => !D().heybe.ayna,
  kilitSoz: 'Kurganın girişini kara bir sis sarmış. İçeride bir şeyler kıpırdıyor ama gözle göremiyorsun...' };
bb.binalar[4] = { tur: 'tamga', x: 13, y: 12, hedef: 'karaIc', hx: 5, hy: 12, kilit: () => !b().ruhAtaKurtuldu, kilitSoz: 'KARA TAMGA OTAĞI\nKapı kapalı. "Bey kurgana gitti, dönmedi" yazıyor.' };
bb.karo[17] = bb.karo[17].slice(0, 10) + '::' + bb.karo[17].slice(12);
bb.gecis.push({ x: 10, y: 17, hedef: 'surekYolu', hy: 1, yon: 'asagi' }, { x: 11, y: 17, hedef: 'surekYolu', hy: 1, yon: 'asagi' });
HARITA.ruhEvi.kisiler.push({ id: 'ruhata', kisi: 'hoca', ad: 'RUH ATA', x: 3, y: 3, yon: 'asagi', gorunur: () => !!b().ruhAtaKurtuldu, konus: async () => {
  if (!D().heybe.kopuz) {
    await G.soyle('RUH ATA: Beni kurgandan kurtardın yiğit. Kara Tümen ruhları rahatsız ediyordu.');
    await G.soyle('RUH ATA: Al bu ESKİ KOPUZ\'u. Telleri dokunduğunda uyuyan her şey uyanır.');
    esyaEkle('kopuz', 1); SES.turku();
    await G.soyle(`${D().ad}, ESKİ KOPUZ aldı!`);
    await G.soyle('RUH ATA: Güneydeki yolda dev bir Tepegöz uyuyormuş. Kopuzu onun başında çal!'); kaydet();
  } else await G.soyle('RUH ATA: Yoldaşlarına iyi bak. Her canın bir ruhu vardır.');
} });

const KURGAN = [['erlikgolgesi', 28, 32, 45], ['yarasa', 28, 31, 25], ['albasti', 29, 32, 20], ['karakoncolos', 29, 32, 10]];

Object.assign(HARITA, {
  kurgan1: {
    ad: 'KURGAN', muzik: 'magara', kenar: '_', ic: true, magara: true, karanlik: true,
    karo: [
      'WWWWWWWWWWWW',
      'WWWWWWWWWWWW',
      'ggggggggggng',
      'gccgggccgggg',
      'gggggggggggg',
      'ggccggggccgg',
      'gggggggggggg',
      'gcggcgggcggg',
      'gggggggggggg',
      'gggggggggggg',
      'gggggegggggg'
    ],
    yabani: KURGAN,
    gecis: [{ x: 10, y: 2, hedef: 'kurgan2', hx: 10, hy: 2, yon: 'sol' }],
    kisiler: [
      { id: 'kgkam', kisi: 'kam', ad: 'KAM ERDOĞAN', x: 2, y: 6, yon: 'sag', soz: 'KAM ERDOĞAN: Aynan olmasa bu gölgeleri göremezdin!',
        egitici: { gorus: 4, para: 600, takim: [['erlikgolgesi', 29], ['albasti', 29]], once: 'KAM ERDOĞAN: Ruhlar seni istemiyor! Git buradan!', yenilgi: 'KAM ERDOĞAN: Ruhlar sana yol verdi.' } },
    ],
  },
  kurgan2: {
    ad: 'KURGAN - ORTA KAT', muzik: 'magara', kenar: '_', ic: true, magara: true, karanlik: true,
    karo: [
      'WWWWWWWWWWWW',
      'WWWWWWWWWWWW',
      'gggggggggggn',
      'gccccgggcccg',
      'gggggggggggg',
      'ggggcccggggg',
      'gccggggggccg',
      'gggggggggggg',
      'gggcccccgggg',
      'gngggggggggg',
      'gggggggggggg'
    ],
    yabani: KURGAN,
    gecis: [{ x: 11, y: 2, hedef: 'kurgan1', hx: 9, hy: 2, yon: 'sol' }, { x: 1, y: 9, hedef: 'kurgan3', hx: 2, hy: 9, yon: 'sag' }],
    esyalar: [{ id: 'kg1', x: 0, y: 4, esya: 'dirilt' }],
    kisiler: [
      { id: 'kgkam2', kisi: 'kam', ad: 'KAM AYŞEN', x: 7, y: 7, yon: 'sol', soz: 'KAM AYŞEN: En üstte bir ana ruh var. Kimseyi geçirmiyor...',
        egitici: { gorus: 4, para: 620, takim: [['erlikgolgesi', 30], ['erlikgolgesi', 30]], once: 'KAM AYŞEN: Gölgelerim seni sarsın!', yenilgi: 'KAM AYŞEN: Gölgelerim dağıldı.' } },
    ],
  },
  kurgan3: {
    ad: 'KURGAN - TEPE', muzik: 'magara', kenar: '_', ic: true, magara: true, karanlik: true,
    karo: [
      'WWWWWWWWWWWW',
      'WWWWWWWWWWWW',
      'xxxxxxxxxxxx',
      'xxcxxxxxxcxx',
      'xxxxxxxxxxxx',
      'xxxxxxxxxxxx',
      'cccccxxccccc',
      'gggggggggggg',
      'gccgggggggcg',
      'gngggggggggg',
      'gggggggggggg'
    ],
    yabani: KURGAN,
    gecis: [{ x: 1, y: 9, hedef: 'kurgan2', hx: 2, hy: 9, yon: 'sag' }],
    kisiler: [
      { id: 'kt_a', kisi: 'oncu', ad: 'KARA TÜMEN ERİ', x: 4, y: 5, yon: 'sag', gorunur: () => !b().ruhAtaKurtuldu, soz: '...',
        egitici: { gorus: 2, para: 600, takim: [['albasti', 30], ['yarasa', 31]], once: 'KARA TÜMEN ERİ: Bu yaşlı inatçı! Kurganın yerini söylemiyor!', yenilgi: 'KARA TÜMEN ERİ: Kaçalım!' } },
      { id: 'kt_b', kisi: 'oncu', ad: 'KARA TÜMEN ERİ', x: 7, y: 5, yon: 'sol', gorunur: () => !b().ruhAtaKurtuldu, soz: '...',
        egitici: { gorus: 2, para: 600, takim: [['pars', 31], ['karakoncolos', 31]], once: 'KARA TÜMEN ERİ: Sen de mi buradasın! Karaçor Han seni sorarsa ne diyeyim?', yenilgi: 'KARA TÜMEN ERİ: Han\'a haber vermeliyim!',
          kazaninca: async (w) => {
            await G.karart(0.2); w.gizle('kt_a'); w.gizle('kt_b'); await G.ac(0.2);
            await G.soyle('RUH ATA: Kurtuldum! Sağ ol yiğit. Karabuğa Bey\'i de bağlamışlardı.');
            await G.soyle('KARABUĞA BEY: Sana bir borcum var. Otağıma gel, seni bekleyeceğim!');
            await G.soyle('RUH ATA: Ben de evime dönüyorum. Bana uğra!');
            b().ruhAtaKurtuldu = true; kaydet();
            await G.karart(0.2); w.gizle('ruhata3'); w.gizle('karabuga3'); await G.ac(0.2);
          } } },
      { id: 'ruhata3', kisi: 'hoca', ad: 'RUH ATA', x: 5, y: 2, yon: 'asagi', gorunur: () => !b().ruhAtaKurtuldu, soz: 'RUH ATA: Yardım et yiğit!' },
      { id: 'karabuga3', kisi: 'er', ad: 'KARABUĞA BEY', x: 6, y: 2, yon: 'asagi', gorunur: () => !b().ruhAtaKurtuldu, soz: 'KARABUĞA BEY: Bağlarımı çöz!' },
    ],
    tetik: [{ y: 7, kosul: () => !b().anaRuh, f: async (w) => {
      muzik(null);
      await G.soyle('Önüne bir gölge dikildi... Kam Aynası titredi! Bu bir ALBASTI RUHU!');
      await G.soyle('ALBASTI RUHU: Gi...t... Bu... kurgandan... gi...t...');
      const s = await savas({ yabani: { id: 'albasti', lv: 32 }, yakalanamaz: true });
      if (s === 'kaybetti') { await w.savasSonu(s); return; }
      b().anaRuh = true; kaydet(); muzik('magara');
      await G.soyle('Ruh sakinleşti... Yavrusunu arayan bir ana ruhmuş. Huzur içinde göğe yükseldi.');
    } }],
  },

  karaIc: {
    ad: 'KARA TAMGA OTAĞI', ic: true, muzik: 'ic', kenar: '_',
    karo: [
      'wwwwwwwwwww',
      'wwwwwwwwwww',
      'xxxxxxxxxxx',
      'xxxxxxxxxxx',
      'xIIIxIxIIIx',
      'xxxIxxxIxxx',
      'IIxIIIIIxII',
      'xxxxxxxxxxx',
      'xIIIIxIIIIx',
      'xxxxIxIxxxx',
      'IIIxIxIxIII',
      'xxxxxxxxxxx',
      'xxxxxxxxxxx',
      'xxxxxexxxxx'
    ],
    kisiler: [
      { id: 'kara1g', kisi: 'er', ad: 'GÖLGE AKIN', x: 1, y: 7, yon: 'sag', soz: 'GÖLGE AKIN: Görünmeyen duvarlara toslamadan geçtin, aferin!',
        egitici: { gorus: 3, para: 640, takim: [['erlikgolgesi', 33], ['yarasa', 33]], once: 'GÖLGE AKIN: Gölgeden doğdum, gölgeye dönerim!', yenilgi: 'GÖLGE AKIN: Gölgem silindi.' } },
      { id: 'kara2g', kisi: 'er', ad: 'GÖLGE SEDEF', x: 9, y: 11, yon: 'sol', soz: 'GÖLGE SEDEF: Bey zehirden korkmaz.',
        egitici: { gorus: 3, para: 660, takim: [['albasti', 34], ['karakoncolos', 34]], once: 'GÖLGE SEDEF: Kimse bu otağa kolay giremez!', yenilgi: 'GÖLGE SEDEF: Kolay girdin...' } },
      { id: 'karabuga', kisi: 'er', ad: 'KARABUĞA BEY', x: 5, y: 2, yon: 'asagi',
        soz: () => 'KARABUĞA BEY: Gölgenin içinde yürüyen, ışığın değerini bilir.',
        egitici: { gorus: 0, tamga: true, para: 3600,
          takim: [['albasti', 36, ['golgepence', 'ninni', 'zehirsac', 'isirik']], ['karakoncolos', 37, ['ayaz', 'golgepence', 'gozdag']], ['erlikgolgesi', 39, ['golgepence', 'zehirsac', 'ninni', 'isirik']]],
          once: ['KARABUĞA BEY: Beni kurgandan kurtardın. Ama otağımda kimseye kolaylık yoktur!', 'KARABUĞA BEY: Kara ruhların gücünü tadına bak!'],
          yenilgi: 'KARABUĞA BEY: Hah! Gölgeler bile senden yana!',
          kazaninca: async () => {
            D().tamgalar[5] = 'kara'; setTimeout(() => vox('tamga'), 1500); b().tamga6 = true; SES.yakalandi();
            await G.soyle('KARABUĞA BEY: Al bu KARA TAMGASI\'nı. Karanlıkta yolunu kaybetmezsin.');
            await G.soyle(`${D().ad}, KARA TAMGASI'nı aldı!`);
            esyaEkle('og_zehir', 1); SES.esya();
            await G.soyle('KARABUĞA BEY: Bu da ÖĞRETİ: ZEHİR SAÇMA.'); kaydet();
            await bolumSonu({ baslik: 'ALTINCI YOL SONU', s1: `${D().ad} KARA TAMGASI'nı aldı`, s2: 've kurgandaki ruhları huzura kavuşturdu.', sonraki: 'Sırada Kaşgar ve YEL tamgası var.', tamga: 6 });
          } } },
    ],
  },

  surekYolu: {
    ad: 'SÜREK YOLU', muzik: 'yol', kenar: '#',
    karo: [
      '##########::########',
      '#"""""""".::.......#',
      '#"""""""".::.......#',
      '#"""""""".::.......#',
      '#"""""""".::.......#',
      '##########:#########',
      '#.........::.......#',
      '#.........::.......#',
      '#.........::.""""""#',
      '#.........::.""""""#',
      '#.........::.""""""#',
      '#.........::.""""""#',
      '#.........::.......#',
      '#.""""""..::.......#',
      '#.""""""..::.......#',
      '#.""""""..::.""""""#',
      '#.""""""..::.""""""#',
      '#.""""""..::.""""""#',
      '#.........::.""""""#',
      '#.........::.""""""#',
      '#.........::.......#',
      '#.........::.......#',
      '#.........::.......#',
      '##########::########'
    ],
    tabela: {},
    gecis: [
      { x: 10, y: 0, hedef: 'balballar', hy: 16, yon: 'yukari' }, { x: 11, y: 0, hedef: 'balballar', hy: 16, yon: 'yukari' },
      { x: 10, y: 23, hedef: 'surekAlani', hx: 11, hy: 18, yon: 'yukari' }, { x: 11, y: 23, hedef: 'surekAlani', hx: 12, hy: 18, yon: 'yukari' },
    ],
    yabani: [['dogancik', 26, 29, 20], ['pars', 27, 29, 15], ['bozayi', 27, 29, 15], ['fidancik', 26, 28, 15], ['kangalcik', 26, 28, 15], ['bulutcuk', 27, 29, 10], ['karakus', 28, 30, 10], ['malaklicik', 26, 28, 10], ['kocbasi', 27, 29, 8], ['ankarakecisi', 27, 29, 6], ['akbas', 27, 29, 6], ['sarlik', 27, 29, 6], ['maral', 26, 29, 8], ['burkut', 27, 29, 5], ['sulun', 26, 28, 6]],
    kisiler: [
      { id: 'tepegozuyku', kisi: 'y:tepegoz', ad: 'TEPEGÖZ', x: 10, y: 5, yon: 'asagi', sabitYon: true, gorunur: () => !b().tepegozUyandi, konus: async (w) => {
        if (!D().heybe.kopuz) { await G.soyle('Dev bir Tepegöz yolun ortasında horul horul uyuyor. Kımıldamıyor bile!'); return; }
        const c = await G.sor('Dev bir Tepegöz uyuyor. ESKİ KOPUZ çalınsın mı?', ['EVET', 'HAYIR']);
        if (c !== 0) return;
        SES.turku(); muzik(null);
        await G.soyle(`${D().ad} kopuzu çaldı... Tepegöz tek gözünü açtı ve öfkeyle ayağa kalktı!`);
        const s = await savas({ yabani: { id: 'tepegoz', lv: 30 } });
        b().tepegozUyandi = true; w.gizle('tepegozuyku'); kaydet();
        await w.savasSonu(s);
        if (s !== 'yakaladi' && s !== 'kaybetti') await G.soyle('Tepegöz homurdanarak dağlara doğru uzaklaştı.');
      } },
      { id: 'surekbekci', kisi: 'avci', ad: 'SÜREK BEKÇİSİ', x: 13, y: 21, yon: 'sol', soz: 'SÜREK BEKÇİSİ: Güneyde sürek avı alanı var. Kendi yoldaşınla değil, kementle, yemle, taşla avlanırsın!' },
    ],
    tetik: [{ y: 22, kosul: () => !D().surek, f: async (w) => {
      const c = await G.sor('SÜREK BEKÇİSİ: Sürek avına girmek 500 akçe. 30 sürek kementi ve 500 adım hakkın olur. Girer misin?', ['EVET', 'HAYIR']);
      if (c === 0 && D().akce >= 500) { D().akce -= 500; D().surek = { kement: 30, adim: 500 }; SES.esya(); await G.soyle('SÜREK BEKÇİSİ: Bol avlar! Yem atarsan kaçmaz ama zor yakalanır; taş atarsan kolay yakalanır ama kaçabilir.'); return; }
      if (c === 0) await G.soyle('SÜREK BEKÇİSİ: Akçen yetmiyor!');
      await w.oyuncuYuru(['yukari']);
    } }],
    girince() { if (D().surek) { D().surek = null; kaydet(); } },
  },

  surekAlani: {
    ad: 'SÜREK AVI', muzik: 'yol', kenar: '#', surek: true, surekCikis: { harita: 'surekYolu', x: 10, y: 21 },
    karo: [
      '########################',
      '#..........::..........#',
      '#."""""""".::."""""""".#',
      '#."""""""".::."""""""".#',
      '#."""""""".::."""""""".#',
      '#."""""""".::."""""""".#',
      '#."""""""".::."""""""".#',
      '#..........::..........#',
      '#.........~bb~.........#',
      '#.........~bb~.........#',
      '#.........~bb~.........#',
      '#."""""""..::..""""""".#',
      '#."""""""..::..""""""".#',
      '#."""""""..::..""""""".#',
      '#."""""""..::..""""""".#',
      '#."""""""..::..""""""".#',
      '#."""""""..::..""""""".#',
      '#..........::..........#',
      '#..........::..........#',
      '###########::###########'
    ],
    binalar: [{ tur: 'ev', x: 2, y: 8, hedef: 'salEvi', hx: 3, hy: 5 }],
    gecis: [{ x: 11, y: 19, hedef: 'surekYolu', hx: 10, hy: 22, yon: 'yukari' }, { x: 12, y: 19, hedef: 'surekYolu', hx: 11, hy: 22, yon: 'yukari' }],
    yabani: [['bugra', 25, 30, 18], ['kangal', 26, 30, 12], ['pars', 26, 30, 14], ['bozayi', 26, 30, 14], ['akturna', 25, 29, 12], ['kumejderi', 27, 30, 10], ['karsak', 25, 28, 8], ['leylek', 25, 29, 10], ['tulpar', 30, 32, 2], ['yelati', 26, 29, 6], ['arslan', 27, 30, 3], ['tazi', 26, 29, 10], ['malakli', 27, 30, 5], ['ceylan', 26, 29, 10], ['kelaynak', 26, 29, 5], ['karskazi', 26, 29, 6], ['ahalteke', 27, 30, 5], ['kulan', 26, 30, 8], ['flamingo', 26, 29, 6], ['kaplancik', 25, 28, 6]],
    balik: [['idilejderi', 20, 25, 20], ['hamsi', 20, 26, 30], ['incikefali', 20, 26, 25], ['vancanavari', 34, 38, 2], ['tosbaga', 22, 28, 40], ['batakcin', 24, 28, 40], ['mersin', 24, 30, 10], ['caretta', 24, 30, 6], ['yunus', 22, 28, 10]],
  },

  salEvi: {
    ad: 'SAL USTASININ EVİ', ic: true, muzik: 'ic', kenar: '_',
    karo: ['wwwwwwww', 'wwwwwwww', 'zsmmzzsz', 'zzkkkkzz', 'zzkkkkzz', 'zzkkkkzz', 'zzzezzzz'],
    kisiler: [
      { id: 'salusta', kisi: 'kayikci', ad: 'SAL USTASI', x: 5, y: 3, yon: 'asagi', konus: async () => {
        if (D().heybe.yuz) { await G.soyle('SAL USTASI: Salın sağlam mı? Akıntıya karşı kürek çek, gerisi kolay!'); return; }
        await G.soyle('SAL USTASI: Buraya kadar gelip beni bulan yiğide atalarımın bilgisini öğretirim.');
        await G.soyle('SAL USTASI: Kütükleri bağla, sala bin, suyu aş! İşte YÜZ bilgisi!');
        esyaEkle('yuz', 1); SES.esya();
        await G.soyle(`${D().ad}, YÜZ BİLGİSİ aldı!`);
        await G.soyle('SAL USTASI: AĞAÇ tamgan varsa suya bakıp A\'ya bas, salını kur. Derin sular artık sana açık!'); kaydet();
      } },
    ],
  },
});
