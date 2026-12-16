// 3. bölüm: İdil (Yellow'daki Cerulean bölgesi)
// Kayıkçı → Beş Yiğit Köprüsü (Nugget Köprüsü) → İdil Obası (SU tamgası, Aysu Hatun) → Kıyı Yolu → Bilge Kayra'nın evi (Bill)
import { G } from './motor.js';
import { D, kaydet, esyaEkle } from './durum.js';
import { SES, muzik, vox } from './ses.js';
import { YARATIK, yeniYoldas } from './veri.js';
import { HARITA, bolumSonu, rakipTur } from './haritalar.js';
import { kalip } from './grafik.js';

const b = () => D().bayrak;
const evrimli = { bozboru: 'gokboru', aktay: 'yagiz', atmaca: 'sungur', arslancik: 'arslan' };
const BALIK = [['balikcik', 5, 10, 70], ['suiyesi', 10, 15, 20], ['tosbaga', 10, 14, 10]];

// Demirci Obası'na kayıkçı
HARITA.demirciObasi.tabela['17,16'] = 'GÜNEY: İDİL\nKayıkçı ırmağın öte yakasına geçirir.';
HARITA.demirciObasi.kisiler.push({ id: 'kayikci', kisi: 'kayikci', ad: 'KAYIKÇI', x: 12, y: 16, yon: 'asagi', konus: async (w) => {
  if (!b().tamga2) { await G.soyle('KAYIKÇI: Irmak bu mevsim çok azgın. Kayan Usta\'nın tamgasını taşıyan yiğidi geçiririm ancak!'); return; }
  const c = await G.sor('KAYIKÇI: İdil yakasına geçelim mi?', ['EVET', 'HAYIR']);
  if (c !== 0) return;
  SES.kapi(); await w.isinla('idilKoprusu', 10, 1, 'asagi');
} });

Object.assign(HARITA, {
  idilKoprusu: {
    ad: 'BEŞ YİĞİT KÖPRÜSÜ', muzik: 'yol', kenar: '~',
    karo: [
      '####################',
      '#........::.......##',
      '#..T.....::.......##',
      '~~~~~~~~~~bb~~~~~~~~',
      '~~~~~~~~~~bb~~~~~~~~',
      '~~~~~~~~~~bb~~~~~~~~',
      '~~~~~~~~~~bb~~~~~~~~',
      '~~~~~~~~~~bb~~~~~~~~',
      '~~~~~~~~~~bb~~~~~~~~',
      '~~~~~~~~~~bb~~~~~~~~',
      '~~~~~~~~~~bb~~~~~~~~',
      '~~~~~~~~~~bb~~~~~~~~',
      '~~~~~~~~~~bb~~~~~~~~',
      '~~~~~~~~~~bb~~~~~~~~',
      '~~~~~~~~~~bb~~~~~~~~',
      '~~~~~~~~~~bb~~~~~~~~',
      '~~~~~~~~~~bb~~~~~~~~',
      '~~~~~~~~~~bb~~~~~~~~',
      '#.........::.......#',
      '#.""""....::..""""##',
      '#.""""....::..""""##',
      '#.........::.......#',
      '#....r....::...,...#',
      '##########::########'
    ],
    tabela: { '3,2': 'BEŞ YİĞİT KÖPRÜSÜ\nBeş yiğidi geçen ödülünü alır!' },
    balik: BALIK,
    gecis: [{ x: 10, y: 23, hedef: 'idilObasi', hy: 1, yon: 'asagi' }, { x: 11, y: 23, hedef: 'idilObasi', hy: 1, yon: 'asagi' }],
    yabani: [['akturna', 13, 15, 15], ['leylek', 13, 15, 15], ['suiyesi', 13, 15, 15], ['dogancik', 13, 15, 15], ['balarisi', 13, 15, 12], ['vankedisi', 14, 15, 10], ['ipekcik', 12, 14, 10], ['koza', 12, 14, 8], ['kuzucuk', 12, 14, 10], ['kazcik', 12, 14, 12], ['turnacik', 13, 15, 12], ['marti', 13, 15, 10]],
    kisiler: [
      { id: 'kayikci2', kisi: 'kayikci', ad: 'KAYIKÇI', x: 13, y: 1, yon: 'asagi', konus: async (w) => {
        const c = await G.sor('KAYIKÇI: Demirci Obası\'na dönelim mi?', ['EVET', 'HAYIR']);
        if (c === 0) { SES.kapi(); await w.isinla('demirciObasi', 12, 15, 'asagi'); }
      } },
      { id: 'tarhan4', kisi: 'tarhan', ad: 'TARHAN', x: 15, y: 1, yon: 'asagi', gorunur: () => !b().rakip4Bitti,
        soz: 'TARHAN: Bir dahaki sefere göreceksin!',
        egitici: { gorus: 0, para: 600, takim: [], once: ['TARHAN: Yine mi sen! Ben köprüyü çoktan geçtim, dönüp seni bekledim!', 'TARHAN: Bu sefer yenersem kimse beni durduramaz!'], yenilgi: 'TARHAN: Hıh! Bitig\'imde senden çok yoldaş var ama!',
          kazaninca: async (w) => {
            b().rakip4Bitti = true;
            await G.soyle('TARHAN: İdil Obası\'nın kuzeyinde Bilge Kayra diye birinin evi var. Bitig konusunda çok bilgiliymiş. Ben gidiyorum!');
            await w.yuru('tarhan4', ['sag', 'sag']); w.gizle('tarhan4');
          } } },
      { id: 'yigit1', kisi: 'avci', ad: 'YİĞİT ALPER', x: 10, y: 6, yon: 'sag', soz: 'YİĞİT ALPER: Beş yiğidin ilkiydim. Gerisi daha güçlü!',
        egitici: { gorus: 1, para: 180, takim: [['dogancik', 14], ['kangalcik', 14]], once: 'YİĞİT ALPER: Köprüden geçmek isteyen beş yiğidi yenmeli! İlki benim!', yenilgi: 'YİĞİT ALPER: Bir yiğit düştü!' } },
      { id: 'yigit2', kisi: 'kiz', ad: 'YİĞİT AYBARS', x: 11, y: 8, yon: 'sol', soz: 'YİĞİT AYBARS: İkinci yiğit de düştü. Devam!',
        egitici: { gorus: 1, para: 190, takim: [['balarisi', 14], ['ipekkelebegi', 15]], once: 'YİĞİT AYBARS: İkinci yiğit benim!', yenilgi: 'YİĞİT AYBARS: İki yiğit düştü!' } },
      { id: 'yigit3', kisi: 'er', ad: 'YİĞİT TUĞRUL', x: 10, y: 10, yon: 'sag', soz: 'YİĞİT TUĞRUL: Üçüncüyü de geçtin!',
        egitici: { gorus: 1, para: 200, takim: [['kayaiyesi', 15], ['demircin', 15]], once: 'YİĞİT TUĞRUL: Üçüncü yiğidin kalkanı sağlamdır!', yenilgi: 'YİĞİT TUĞRUL: Üç yiğit düştü!' } },
      { id: 'yigit4', kisi: 'kiz', ad: 'YİĞİT SAVAŞ', x: 11, y: 12, yon: 'sol', soz: 'YİĞİT SAVAŞ: Az kaldı, sonuncusu en çetini!',
        egitici: { gorus: 1, para: 210, takim: [['vankedisi', 16]], once: 'YİĞİT SAVAŞ: Dördüncü yiğit benim!', yenilgi: 'YİĞİT SAVAŞ: Dört yiğit düştü!' } },
      { id: 'yigit5', kisi: 'avci', ad: 'YİĞİT KORAY', x: 10, y: 14, yon: 'sag', soz: 'YİĞİT KORAY: Beş yiğidi de geçtin. Köprünün sonundaki adam ödülünü verecek!',
        egitici: { gorus: 1, para: 230, takim: [['suiyesi', 15], ['akturna', 16]], once: 'YİĞİT KORAY: Sonuncu ve en güçlü yiğit benim!', yenilgi: 'YİĞİT KORAY: Beş yiğidi de yendin!' } },
      { id: 'karakopru', kisi: 'oncu', ad: 'KARA TÜMEN ERİ', x: 12, y: 18, yon: 'sol', soz: 'KARA TÜMEN ERİ: ...',
        egitici: { gorus: 2, para: 400, takim: [['albasti', 15], ['yarasa', 16]],
          once: ['ADAM: Tebrikler! Beş yiğidi yendin! Ödülün bu ALTIN KÜLÇE...', 'ADAM: Seni gözüm tuttu. Kara Tümen\'e katılmaya ne dersin? Hayır mı?!', 'KARA TÜMEN ERİ: O zaman zorla katılırsın!'],
          yenilgi: 'KARA TÜMEN ERİ: Olamaz! Böyle güçlü birini kaçırdık!',
          kazaninca: async () => {
            esyaEkle('kulce', 1); SES.esya();
            await G.soyle(`KARA TÜMEN ERİ: Al külçeni de git! ${D().ad}, ALTIN KÜLÇE aldı!`);
            await G.soyle('Pazarda iyi para eder...'); kaydet();
          } } },
    ],
    tetik: [{ y: 3, kosul: () => !b().rakip4Bitti, f: async (w) => rakip4(w) }],
  },

  idilObasi: {
    ad: 'İDİL OBASI', muzik: 'oba', kenar: '#',
    karo: [
      '##########::############',
      '##########::############',
      '#.........::...........#',
      '#.........::...........#',
      '#.........::...........#',
      '#.........::...........#',
      '#..::::::::::::::::::..#',
      '#.T.......::...........#',
      '#.........::...........#',
      '#.........::...........#',
      '#.........::...........#',
      '#.........::...........#',
      '#..::::::::::::::::::..#',
      '#.........::...........#',
      '#.~~~~~~..::...........#',
      '#.~~~~~~..::...........#',
      '#.~~~~~~..::...........#',
      '#.........::...::::....#',
      '#.........::...........#',
      '#.,.......::.......,...#',
      '#.........::...........#',
      '##########::############'
    ],
    binalar: [
      { tur: 'tamga', x: 13, y: 2, hedef: 'suIc', hx: 5, hy: 12 },
      { tur: 'otaci', x: 3, y: 8, hedef: 'sifaIc', hx: 4, hy: 6 },
      { tur: 'pazar', x: 14, y: 9, hedef: 'bedestenIc', hx: 4, hy: 5 },
      { tur: 'ev', x: 15, y: 13, hedef: 'evIc5', hx: 3, hy: 5 },
    ],
    tabela: { '2,7': 'İDİL OBASI\nIrmağın kıyısında, balıkçıların ve sal ustalarının yurdu.' },
    balik: BALIK,
    gecis: [
      { x: 10, y: 21, hedef: 'idilKoprusu', hy: 22, yon: 'yukari' }, { x: 11, y: 21, hedef: 'idilKoprusu', hy: 22, yon: 'yukari' },
      { x: 10, y: 0, hedef: 'kiyiYolu', hy: 14, yon: 'yukari' }, { x: 11, y: 0, hedef: 'kiyiYolu', hy: 14, yon: 'yukari' },
    ],
    kisiler: [
      { id: 'balikci', kisi: 'kayikci', ad: 'BALIKÇI', x: 8, y: 15, yon: 'sol', konus: async () => {
        if (!D().heybe.olta) {
          await G.soyle('BALIKÇI: Balık tutmayı sever misin? Ben bayılırım! Al şu eski oltayı.');
          esyaEkle('olta', 1); b().olta = true; SES.esya();
          await G.soyle(`${D().ad}, ESKİ OLTA aldı!`);
          await G.soyle('BALIKÇI: Suya dönük dur, menüden heybeyi aç, oltayı kullan. Bakalım ne vuracak!'); kaydet();
        } else await G.soyle('BALIKÇI: İdil\'in balıkları çok cins! Bazen çok ilginç şeyler vurur...');
      } },
      { id: 'balikcik_sat', kisi: 'satici', ad: 'SATICI', x: 8, y: 18, yon: 'yukari', konus: async () => {
        if (b().balikcikAlindi) { await G.soyle('SATICI: Sana sattığım BALIKÇIK nasıl? Para iade yok ha!'); return; }
        const c = await G.sor('SATICI: Psst! Sana müthiş bir yoldaş satayım: BALIKÇIK! Sadece 500 akçe. Ne dersin?', ['EVET', 'HAYIR']);
        if (c !== 0) { await G.soyle('SATICI: Sen bilirsin. Böyle fırsat bir daha gelmez!'); return; }
        if (D().akce < 500) { await G.soyle('SATICI: Akçen yetmiyor! Sonra gel.'); return; }
        D().akce -= 500; b().balikcikAlindi = true;
        const m = yeniYoldas('balikcik', 5); D().bitig.gorulen.balikcik = true; D().bitig.yakalanan.balikcik = true;
        if (D().takim.length < 6) D().takim.push(m); else D().agil.push(m);
        SES.yakalandi(); await G.soyle(`${D().ad}, BALIKÇIK aldı!`); kaydet();
      } },
      { id: 'icocuk', kisi: 'cocuk', x: 6, y: 4, gez: true, soz: 'Aysu Hatun suyun yoldaşlarıyla savaşır. GÖK ve AĞAÇ hamleleri onlara işler!' },
      { id: 'isal', kisi: 'ahi', ad: 'SAL USTASI', x: 20, y: 18, gez: true, soz: 'SAL USTASI: Sal yapmak kolay değil. Önce SU tamgasını al, sonra sana öğreteyim derim... Ama daha ağaç kurumadı!' },
    ],
  },

  evIc5: {
    ad: 'EV', ic: true, muzik: 'ic', kenar: '_',
    karo: ['wwwwwwww', 'wwwwwwww', 'zozzzzsz', 'zzkkkkzz', 'zzkkkkzy', 'zzkkkkzz', 'zzzezzzz'],
    kisiler: [
      { id: 'haberci', kisi: 'asik', ad: 'HABERCİ', x: 5, y: 3, yon: 'asagi', konus: async () => {
        const k = b().besikKalan;
        if (!k || b().yavruHediye) { await G.soyle('HABERCİ: Dede Korkut\'a selamını iletirim, yiğit!'); return; }
        await G.soyle('HABERCİ: Sen Ak Oba\'dan gelen yiğit misin? Dede Korkut beni sana yolladı.');
        await G.soyle(`HABERCİ: Otağda kalan ${YARATIK[k].ad} seni özlemiş. Dede "En iyi ona bakar" dedi.`);
        const c = await G.sor(`${YARATIK[k].ad} yanına alınsın mı?`, ['EVET', 'HAYIR']);
        if (c !== 0) { await G.soyle('HABERCİ: Fikrini değiştirirsen buradayım.'); return; }
        const m = yeniYoldas(k, 10); b().yavruHediye = true;
        D().bitig.gorulen[k] = true; D().bitig.yakalanan[k] = true;
        if (D().takim.length < 6) D().takim.push(m); else { D().agil.push(m); await G.soyle('Takımın dolu. Ağıla gönderildi.'); }
        SES.yakalandi(); await G.soyle(`${D().ad}, ${YARATIK[k].ad} ile yoldaş oldu!`); kaydet();
      } },
    ],
  },

  suIc: {
    ad: 'SU TAMGA OTAĞI', ic: true, muzik: 'ic', kenar: '_',
    karo: [
      'wwwwwwwwwww',
      'wwwwwwwwwww',
      'xxxxxxxxxxx',
      'x~~~~x~~~~x',
      'x~~~~x~~~~x',
      'xxxxxxxxxxx',
      'x~~xxxxx~~x',
      'x~~xxxxx~~x',
      'xxxxxxxxxxx',
      'x~~~~x~~~~x',
      'x~~~~x~~~~x',
      'xxxxxxxxxxx',
      'xxxxxxxxxxx',
      'xxxxxexxxxx',
    ],
    kisiler: [
      { id: 'yuzucu1', kisi: 'avci', ad: 'YÜZÜCÜ BATU', x: 4, y: 8, yon: 'sag', soz: 'YÜZÜCÜ BATU: Aysu Hatun\'un İdil kızı çok güçlü!',
        egitici: { gorus: 1, para: 300, takim: [['balikcik', 16], ['suiyesi', 17]], once: 'YÜZÜCÜ BATU: Suya girmeden önce ısınalım!', yenilgi: 'YÜZÜCÜ BATU: Boğuldum!' } },
      { id: 'yuzucu2', kisi: 'kiz', ad: 'YÜZÜCÜ DENİZ', x: 6, y: 5, yon: 'sol', soz: 'YÜZÜCÜ DENİZ: GÖK hamleleri suda yankılanır!',
        egitici: { gorus: 1, para: 320, takim: [['akturna', 17], ['vankedisi', 17]], once: 'YÜZÜCÜ DENİZ: Aysu Hatun\'a giden yol benden geçer!', yenilgi: 'YÜZÜCÜ DENİZ: Sırılsıklam oldum!' } },
      { id: 'aysu', kisi: 'aysu', ad: 'AYSU HATUN', x: 5, y: 2, yon: 'asagi',
        soz: () => 'AYSU HATUN: Su yumuşaktır ama taşı deler. Sabırlı ol, yiğit.',
        egitici: { gorus: 0, tamga: true, para: 2100,
          takim: [['suiyesi', 18, ['dalga', 'gozdag', 'suserp']], ['vankedisi', 19, ['dalga', 'mirla', 'tirmala']], ['alkarisi', 21, ['dalga', 'ninni', 'golgepence']]],
          once: ['AYSU HATUN: Ben Aysu. İdil\'in sularıyla büyüdüm.', 'AYSU HATUN: Atalar, her şeyin sudan doğduğunu anlatır. Bakalım sen dalgalara dayanabilecek misin?'],
          yenilgi: 'AYSU HATUN: Vay! Akıntıya karşı yüzmeyi biliyormuşsun!',
          kazaninca: async () => {
            D().tamgalar[2] = 'su'; setTimeout(() => vox('tamga'), 1500); b().tamga3 = true;
            SES.yakalandi();
            await G.soyle('AYSU HATUN: Al bu SU TAMGASI\'nı. İdil seni hep hatırlayacak.');
            await G.soyle(`${D().ad}, SU TAMGASI'nı aldı!`);
            esyaEkle('og_dalga', 1); SES.esya();
            await G.soyle('AYSU HATUN: Bu da ÖĞRETİ: DALGA. Su tipi bir yoldaşına öğret!');
            kaydet();
            await bolumSonu({ baslik: 'ÜÇÜNCÜ YOL SONU', s1: `${D().ad} SU TAMGASI'nı aldı`, s2: 've Beş Yiğit Köprüsü\'nü aştı.', sonraki: 'Kıyıdaki Bilge Kayra\'yı bul, sonra Kara Tümen\'in gemisi.', tamga: 3 });
          } } },
    ],
  },

  kiyiYolu: {
    ad: 'KIYI YOLU', muzik: 'yol', kenar: '#',
    karo: [
      '####################',
      '#..................#',
      '#..""".......""""..#',
      '#..""".........."".#',
      '#.....~~~~.........#',
      '#.....~~~~..T......#',
      '#...........""""...#',
      '#.."""".....""""...#',
      '#..""""............#',
      '#.........::.......#',
      '#.r.......::....r..#',
      '#.........::.......#',
      '#..""""...::.""""..#',
      '#..""""...::.""""..#',
      '#.........::.......#',
      '##########::########'
    ],
    binalar: [{ tur: 'ev', x: 8, y: 1, hedef: 'bilgeIc', hx: 3, hy: 5 }],
    tabela: { '12,5': 'BİLGE KAYRA\'NIN EVİ\nBitig ve yoldaşlar üzerine çalışır.' },
    balik: BALIK,
    gecis: [{ x: 10, y: 15, hedef: 'idilObasi', hy: 1, yon: 'asagi' }, { x: 11, y: 15, hedef: 'idilObasi', hy: 1, yon: 'asagi' }],
    yabani: [['akturna', 14, 16, 15], ['batakcin', 14, 16, 12], ['leylek', 14, 16, 15], ['suiyesi', 14, 16, 15], ['dogancik', 14, 16, 15], ['ipekkelebegi', 15, 16, 6], ['kangalcik', 14, 16, 12], ['vankedisi', 15, 16, 10], ['baykuscuk', 14, 16, 8], ['ankarakedisi', 14, 16, 6], ['kelaynak', 15, 16, 4], ['kunduz', 14, 16, 8], ['flamingo', 15, 16, 4]],
    kisiler: [
      { id: 'kiyi1', kisi: 'avci', ad: 'GEZGİN UMUT', x: 13, y: 11, yon: 'sol', soz: 'GEZGİN UMUT: Bilge Kayra\'nın evine git, Bitig\'ini görmek ister!',
        egitici: { gorus: 3, para: 260, takim: [['leylek', 16], ['dogancik', 17]], once: 'GEZGİN UMUT: Kıyıda gezen yolcu, bir dövüş eder misin?', yenilgi: 'GEZGİN UMUT: İyi dövüştün!' } },
      { id: 'kiyi2', kisi: 'kiz', ad: 'GEZGİN NİL', x: 7, y: 9, yon: 'sag', soz: 'GEZGİN NİL: Bilge Kayra garip deneyler yapıyor diyorlar...',
        egitici: { gorus: 3, para: 270, takim: [['batakcin', 17], ['vankedisi', 17]], once: 'GEZGİN NİL: Hey! Yoldaşlarımı tanımak ister misin?', yenilgi: 'GEZGİN NİL: Yoldaşların çok güçlü!' } },
    ],
  },

  bilgeIc: {
    ad: 'BİLGE KAYRA\'NIN EVİ', ic: true, muzik: 'ic', kenar: '_',
    karo: ['wwwwwwww', 'wwwwwwww', 'czzzzzzc', 'zzkkkkzz', 'zzkkkkzz', 'zzkkkkzz', 'zzzezzzz'],
    kisiler: [
      { id: 'bilgeTos', kisi: 'y:tosbaga', ad: 'TOSBAĞA', x: 4, y: 3, yon: 'asagi', sabitYon: true, gorunur: () => !b().bilgeAyrildi, konus: async () => {
        await G.soyle('TOSBAĞA: Hey! Bana öyle bakma, ben gerçekten insanım! Ben Bilge Kayra!');
        await G.soyle('TOSBAĞA: Ayırma taşıyla bir deney yapıyordum, bir Tosbağa\'yla birleşip kaldım!');
        await G.soyle('TOSBAĞA: Ben öbür taşa girince sen sağdaki ayırma taşına dokun. Olur mu?');
        b().bilgeIstek = true; kaydet();
      } },
      { id: 'bilge', kisi: 'kervanci', ad: 'BİLGE KAYRA', x: 4, y: 3, yon: 'asagi', gorunur: () => !!b().bilgeAyrildi, konus: async () => {
        if (!D().heybe.gemibelgesi && !b().belgeVerildi) {
          await G.soyle('BİLGE KAYRA: Sağ ol yiğit! Sayende yeniden insanım.');
          await G.soyle('BİLGE KAYRA: Karşılığında bunu al. Kara Tümen\'in İdil\'deki büyük gemisinde şölen var; bu belgeyle binebilirsin.');
          esyaEkle('gemibelgesi', 1); b().belgeVerildi = true; SES.esya();
          await G.soyle(`${D().ad}, GEMİ BELGESİ aldı!`);
          await G.soyle('BİLGE KAYRA: Gemide neler döndüğünü bir öğren. Bu Kara Tümen\'in işi hiç hayra alamet değil...'); kaydet();
        } else await G.soyle('BİLGE KAYRA: Ağıl sandıklarını ben icat ettim! Yoldaşlarını her otacı yurdundan saklayabilirsin.');
      } },
    ],
    ciz(ctx, kx, ky) {
      for (const x of [0, 7]) { const p = x * 16 - kx, q = 2 * 16 - ky; ctx.fillStyle = '#7fb8e0'; ctx.fillRect(p + 4, q + 2, 8, 10); ctx.fillStyle = '#1a120a'; ctx.fillRect(p + 6, q + 4, 4, 4); }
    },
    etkilesim: {
      '7,2': async (w) => {
        if (b().bilgeAyrildi) { await G.soyle('Ayırma taşı sessizce parlıyor.'); return; }
        if (!b().bilgeIstek) { await G.soyle('Garip bir taş. Üstünde parlayan çizgiler var. Dokunmaya cesaret edemedin.'); return; }
        await G.soyle('Ayırma taşına dokundun...'); SES.karsilasma();
        for (let i = 0; i < 4; i++) { G.karanlik = 0.7; await G.bekle(6); G.karanlik = 0; await G.bekle(6); }
        b().bilgeAyrildi = true; w.gizle('bilgeTos'); w.goster('bilge'); kaydet();
        await G.soyle('Işıklar söndü... Taşın arkasından bir adam çıktı!');
      },
      '0,2': async () => { await G.soyle('Ayırma taşı. Bilge Kayra\'nın icadı.'); },
    },
  },
});

async function rakip4(w) {
  const t = w.kisi('tarhan4');
  if (!t) return;
  muzik(null);
  await w.unlemGoster('tarhan4');
  while (t.y < w.p.y - 1) await w.yuru('tarhan4', ['asagi']);
  while (t.x !== w.p.x) await w.yuru('tarhan4', [t.x < w.p.x ? 'sag' : 'sol']);
  t.yon = 'asagi'; w.p.yon = 'yukari';
  HARITA.idilKoprusu.kisiler.find((k) => k.id === 'tarhan4').egitici.takim = [['dogancik', 17], ['kangalcik', 16], ['ipekkelebegi', 16], [evrimli[rakipTur()], 20]];
  await w.egiticiDovus(t);
}
