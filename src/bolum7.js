// 7. bölüm: Kaşgar (Yellow'daki Saffron City, Silph Co. ve Sabrina)
// Susamış nöbetçi → Kaşgar (geçiş çağı: Darüşşifa, bedesten, kümbet; Hoca, Derviş, Ahi Usta) → Kara Tümen kalesi → YEL otağı
import { G } from './motor.js';
import { D, kaydet, esyaEkle, esyaKullan } from './durum.js';
import { SES, muzik, vox } from './ses.js';
import { yeniYoldas } from './veri.js';
import { HARITA, bolumSonu, rakipTur } from './haritalar.js';
import { SONRAKI_KISILER } from './ileri.js';

const b = () => D().bayrak;
const evrimli = { bozboru: 'gokboru', aktay: 'yagiz', atmaca: 'sungur', arslancik: 'arslan' };
const sonEvrim = { bozboru: 'akboru', aktay: 'kirat', atmaca: 'tugrul', arslancik: 'uluarslan' };

// Sürek Yolu'nun doğusunda Kaşgar kapısı; susamış nöbetçi
const sy = HARITA.surekYolu;
sy.karo[12] = sy.karo[12].slice(0, 19) + ':';
sy.gecis.push({ x: 19, y: 12, hedef: 'kasgar', hx: 1, hy: 11, yon: 'sag' });
sy.kisiler.push({ id: 'nobetci', kisi: 'er', ad: 'NÖBETÇİ', x: 18, y: 11, yon: 'asagi', soz: () => (b().kasgarGecit ? 'NÖBETÇİ: Kımız için sağ ol! Kaşgar yolu açık.' : 'NÖBETÇİ: Of, susuzluktan ölüyorum...') });
sy.tetik.push({ x: 18, y: 12, kosul: () => !b().kasgarGecit, f: async (w) => {
  await G.soyle('NÖBETÇİ: Dur! Kaşgar yolu kapalı... Of, öyle susadım ki!');
  if (!D().heybe.kimiz) { await G.soyle('NÖBETÇİ: Bir yudum kımız bulsam... Sen de bulursan getir.'); await w.oyuncuYuru(['sol']); return; }
  const c = await G.sor('NÖBETÇİ: O heybedeki kımız mı? Bana verir misin?', ['EVET', 'HAYIR']);
  if (c !== 0) { await w.oyuncuYuru(['sol']); return; }
  esyaKullan('kimiz'); b().kasgarGecit = true; SES.esya(); kaydet();
  await G.soyle('NÖBETÇİ: Oh be! Can geldi! Geç bakalım, Kaşgar seni bekler. Ama dikkat et, şehri Kara Tümen bastı!');
} });

const SON = SONRAKI_KISILER;
const kisi = (id, ek) => ({ ...SON.find((k) => k.id === id), ...ek });

Object.assign(HARITA, {
  kasgar: {
    ad: 'KAŞGAR', muzik: 'oba', kenar: '#',
    karo: [
      '##########################',
      '#...........::...........#',
      '#...........::...........#',
      '#...........::...........#',
      '#...........::...........#',
      '#.....:.....::...........#',
      '#.::::::::::::::::::::::.#',
      '#T..........::...........#',
      '#...........::...........#',
      '#...........::...........#',
      '#...........::...........#',
      ':::::::::::::::::::::::::#',
      '#...........::...........#',
      '#...........::...........#',
      '#...........::...........#',
      '#...........::...........#',
      '#.:::::::::.::::::::::::.#',
      '#...........::...........#',
      '#,,,........::.,,,,,,,,..#',
      '#,,,........::.,,,,,,,,..#',
      '#,,,........::.,,,,,,,,..#',
      '##########################'
    ],
    binalar: [
      { tur: 'tamga', x: 3, y: 1, hedef: 'yelIc', hx: 2, hy: 10, kilit: () => !b().karacor2, kilitSoz: 'YEL TAMGA OTAĞI\nKara Tümen kapıyı zincirlemiş. Kaşgar kurtulmadıkça açılmaz.' },
      { tur: 'kale', x: 15, y: 1, hedef: 'kale1', hx: 6, hy: 10 },
      { tur: 'sifa', x: 2, y: 7, hedef: 'sifaIc', hx: 4, hy: 6 },
      { tur: 'bedesten', x: 16, y: 8, hedef: 'bedestenIc', hx: 4, hy: 5 },
      { tur: 'ev', x: 3, y: 12, hedef: 'ahiEvi', hx: 3, hy: 5 },
      { tur: 'kumbet', x: 20, y: 12, hedef: 'ahiEvi', hx: 3, hy: 5, kilit: () => true, kilitSoz: 'Taş bir kümbet. Kapısında eski bir yazıt var: "Ölüm bir yolculuktur, iz bırakan unutulmaz."' },
    ],
    tabela: { '1,7': 'KAŞGAR\nİpek Yolu\'nun kavşağında, bilginlerin ve kervanların şehri.' },
    gecis: [{ x: 0, y: 11, hedef: 'surekYolu', hx: 18, hy: 12, yon: 'sol' }],
    kisiler: [
      kisi('hoca', { x: 9, y: 18 }),
      kisi('hocaesek', { x: 10, y: 18 }),
      kisi('dervis', { x: 16, y: 17 }),
      { id: 'kkt1', kisi: 'oncu', ad: 'KARA TÜMEN ERİ', x: 11, y: 8, yon: 'asagi', gorunur: () => !b().karacor2, soz: 'KARA TÜMEN ERİ: Kaşgar artık Karaçor Han\'ın! Kale de, kervanlar da!' },
      { id: 'kkt2', kisi: 'oncu', ad: 'KARA TÜMEN ERİ', x: 20, y: 17, yon: 'sol', gorunur: () => !b().karacor2, soz: 'KARA TÜMEN ERİ: Kalenin üst katına kimse çıkamaz. Anahtar bizde!' },
      { id: 'kcocuk', kisi: 'cocuk', x: 7, y: 9, gez: true, soz: () => (b().karacor2 ? 'Kaşgar kurtuldu! Şahin Bey\'in otağı da açıldı!' : 'Kara Tümen geldiğinden beri kimse sokağa çıkamıyor...') },
      { id: 'kbilgin', kisi: 'kervanci', ad: 'BİLGİN', x: 21, y: 9, gez: true, soz: 'BİLGİN: Bu şehirde yazılan sözlükler bütün boyların dilini bir araya getirir. Bilgi de yoldaş gibidir, paylaştıkça çoğalır.' },
    ],
  },

  ahiEvi: {
    ad: 'AHİ USTANIN EVİ', ic: true, muzik: 'ic', kenar: '_',
    karo: ['wwwwwwww', 'wwwwwwww', 'zozzmzsz', 'zzkkkkzz', 'zzkkkkzz', 'zzkkkkzz', 'zzzezzzz'],
    kisiler: [kisi('ahi', { x: 5, y: 4 }), { id: 'cirakk', kisi: 'cocuk', x: 2, y: 4, gez: true, soz: 'Ustam der ki: Ahi olan elini, dilini, belini tutar!' }],
  },

  kale1: {
    ad: 'KARA TÜMEN KALESİ', ic: true, muzik: 'magara', kenar: '_',
    karo: [
      'WWWWWWWWWWWWWW',
      'WWWWWWWWWWWWWW',
      'xxxxxxxxxxxxnx',
      'xccxxxxxxxccxx',
      'xxxxxxxxxxxxxx',
      'xxxxccccxxxxxx',
      'xxxxxxxxxxxxxx',
      'xcccxxxxxcccxx',
      'xxxxxxxxxxxxxx',
      'xxxxxxxxxxxxxx',
      'xxxxxxxxxxxxxx',
      'xxxxxxexxxxxxx'
    ],
    gecis: [{ x: 12, y: 2, hedef: 'kale2', hx: 11, hy: 2, yon: 'sol' }],
    kisiler: [
      { id: 'kl1', kisi: 'oncu', ad: 'KARA TÜMEN ERİ', x: 3, y: 4, yon: 'sag', soz: 'KARA TÜMEN ERİ: Yukarı çıksan da kapılar kilitli!',
        egitici: { gorus: 5, para: 700, takim: [['albasti', 34], ['orscuk', 35]], once: 'KARA TÜMEN ERİ: Kaleye izinsiz girilmez!', yenilgi: 'KARA TÜMEN ERİ: Kale düşüyor mu?' } },
      { id: 'kl2', kisi: 'oncu', ad: 'KARA TÜMEN ERİ', x: 11, y: 8, yon: 'sol', soz: 'KARA TÜMEN ERİ: Han üst katta, Kaşgar Hanı\'nı rehin tutuyor.',
        egitici: { gorus: 4, para: 720, takim: [['pars', 35], ['erlikgolgesi', 35]], once: 'KARA TÜMEN ERİ: Defol buradan!', yenilgi: 'KARA TÜMEN ERİ: Defol dedik ama...' } },
    ],
  },
  kale2: {
    ad: 'KARA TÜMEN KALESİ - 2. KAT', ic: true, muzik: 'magara', kenar: '_',
    karo: [
      'WWWWWWWWWWWWWW',
      'WWWWWWWWWWWWWW',
      'xnxcxxxxxxxxnx',
      'xxxcxxxxxxxxxx',
      'cDccxxxcccxxxx',
      'xxxxxxxxxxxxxx',
      'xxccccxxxxccxx',
      'xxxxxxxxxxxxxx',
      'xxxxxxccccxxxx',
      'xxxxxxxxxxxxxx',
      'xxxxxxxxxxxxxx'
    ],
    dinamik: { D: () => (D().heybe.demiranahtar ? 'x' : 'D') },
    gecis: [{ x: 12, y: 2, hedef: 'kale1', hx: 11, hy: 2, yon: 'sol' }, { x: 1, y: 2, hedef: 'kale3', hx: 2, hy: 2, yon: 'sag' }],
    esyalar: [{ id: 'anahtar', x: 0, y: 10, esya: 'demiranahtar' }, { id: 'k2b', x: 13, y: 10, esya: 'kimiz', n: 2 }],
    kisiler: [
      { id: 'kl3', kisi: 'oncu', ad: 'KARA TÜMEN ERİ', x: 6, y: 7, yon: 'asagi', soz: 'KARA TÜMEN ERİ: Anahtarı nereye koymuştum ben?',
        egitici: { gorus: 2, para: 740, takim: [['karakoncolos', 36], ['bozayi', 36]], once: 'KARA TÜMEN ERİ: Burası yasak bölge!', yenilgi: 'KARA TÜMEN ERİ: Anahtarı da bulursa yandık!' } },
      { id: 'tarhan6', kisi: 'tarhan', ad: 'TARHAN', x: 8, y: 3, yon: 'sol', gorunur: () => !b().rakip6Bitti, soz: '...',
        egitici: { gorus: 4, para: 1000, get takim() { return [['karakus', 38], ['kangal', 37], ['ipekkelebegi', 36], ['karsak', 37], [sonEvrim[rakipTur()], 41]]; }, once: ['TARHAN: Sen de mi buradasın? Ben Karaçor\'u yenmeye geldim!', 'TARHAN: Ama önce sen! Kimin daha güçlü olduğunu görelim!'], yenilgi: 'TARHAN: Ne? Yine mi?',
          kazaninca: async (w) => {
            b().rakip6Bitti = true;
            await G.soyle('TARHAN: Peki... Karaçor\'u sen yen bakalım. Ben Kurultay\'a hazırlanacağım. Orada görüşürüz!');
            await G.karart(0.2); w.gizle('tarhan6'); await G.ac(0.2);
          } } },
    ],
  },
  kale3: {
    ad: 'KARA TÜMEN KALESİ - ÜST KAT', ic: true, muzik: 'magara', kenar: '_',
    karo: [
      'WWWWWWWWWWWW',
      'WWWWWWWWWWWW',
      'xnxxxxxxxxxx',
      'xxxxxxxxxxxx',
      'xxxxxxxxxxxx',
      'xxcxxxxxxcxx',
      'xxxxxxxxxxxx',
      'xxxxxxxxxxxx',
      'xxxxxxxxxxxx'
    ],
    gecis: [{ x: 1, y: 2, hedef: 'kale2', hx: 2, hy: 2, yon: 'sag' }],
    kisiler: [
      { id: 'kasgarhani', kisi: 'kaptan', ad: 'KAŞGAR HANI', x: 9, y: 2, yon: 'asagi', konus: async () => {
        if (!b().karacor2) { await G.soyle('KAŞGAR HANI: Karaçor beni kendi şehrimde rehin tuttu... Kurtar bizi yiğit!'); return; }
        if (b().hanHediye) { await G.soyle('KAŞGAR HANI: Kaşgar sana minnettar. İpek Yolu her zaman sana açık!'); return; }
        await G.soyle('KAŞGAR HANI: Şehrimi kurtardın! Kervanlarımızdan biri uzak kuzeyden bir yoldaş getirmişti.');
        await G.soyle('KAŞGAR HANI: O, senin gibi bir yiğitle yolculuk etmeli. Al onu!');
        const m = yeniYoldas('kariyesi', 32); b().hanHediye = true;
        D().bitig.gorulen.kariyesi = true; D().bitig.yakalanan.kariyesi = true;
        if (D().takim.length < 6) D().takim.push(m); else { D().agil.push(m); await G.soyle('Takımın dolu. Ağıla gönderildi.'); }
        SES.yakalandi(); await G.soyle(`${D().ad}, KAR İYESİ aldı!`); kaydet();
      } },
      { id: 'kbasbug', kisi: 'oncu', ad: 'KARA TÜMEN BAŞBUĞU', x: 4, y: 4, yon: 'sol', gorunur: () => !b().karacor2, soz: '...',
        egitici: { gorus: 2, para: 900, takim: [['kumejderi', 37], ['albasti', 37], ['orscuk', 38]], once: 'KARA TÜMEN BAŞBUĞU: Ergenekon\'da, Ötüken\'de... Hep sen! Bu son!', yenilgi: 'KARA TÜMEN BAŞBUĞU: Han\'ım, ben elimden geleni yaptım!' } },
      { id: 'karacor2', kisi: 'karacor', ad: 'KARAÇOR HAN', x: 6, y: 3, yon: 'asagi', gorunur: () => !b().karacor2, soz: '...',
        egitici: { gorus: 0, para: 3000, takim: [['bozayi', 37], ['kumejderi', 37], ['kangal', 38], ['yelbegen', 41]],
          once: ['KARAÇOR HAN: Yine mi sen!', 'KARAÇOR HAN: Kaşgar\'ın kervanları, bilginleri, kitapları... Hepsi Kara Tümen\'in olacaktı!', 'KARAÇOR HAN: Bu sefer seni ezeceğim!'],
          yenilgi: 'KARAÇOR HAN: Olamaz... İkinci kez!',
          kazaninca: async (w) => {
            await G.soyle('KARAÇOR HAN: Kaşgar\'ı bırakıyorum. Ama oyun bitmedi. Gerçek gücümü otağımda göreceksin...');
            await G.karart(0.2); b().karacor2 = true; w.gizle('karacor2'); w.gizle('kbasbug'); await G.ac(0.2);
            muzik('oba');
            await G.soyle('Kara Tümen kaleyi terk etti! Kaşgar kurtuldu!'); kaydet();
          } } },
    ],
  },

  yelIc: {
    ad: 'YEL TAMGA OTAĞI', ic: true, muzik: 'ic', kenar: '_',
    karo: [
      'wwwwwwwwwwwww',
      'wwwwwwwwwwwww',
      'xxxxcxxxxcxxx',
      'xqxxcxxqxcxxx',
      'xxxxcxxxxcxxx',
      'xxxxcxxxxcxxx',
      'xxxxcqxxxcxxx',
      'xxxxcxxxxcxxx',
      'xxxxcxxxxcxxx',
      'xxxxcxxxxcxxx',
      'xxxxcxxxxcxxx',
      'xxexcxxxxcxxx'
    ],
    gecis: [
      { x: 1, y: 3, hedef: 'yelIc', hx: 6, hy: 9, yon: 'yukari' },
      { x: 7, y: 3, hedef: 'yelIc', hx: 11, hy: 9, yon: 'yukari' },
      { x: 5, y: 6, hedef: 'yelIc', hx: 2, hy: 9, yon: 'yukari' },
    ],
    kisiler: [
      { id: 'yel1', kisi: 'kiz', ad: 'RÜZGÂR SEDA', x: 7, y: 6, yon: 'sol', soz: 'RÜZGÂR SEDA: Mor taşlar seni başka odaya savurur. Doğrusunu bulmak sana kalmış!',
        egitici: { gorus: 1, para: 760, takim: [['bulutcuk', 38], ['karakus', 38]], once: 'RÜZGÂR SEDA: Yel kimseye yön sormaz!', yenilgi: 'RÜZGÂR SEDA: Rüzgârım dindi.' } },
      { id: 'yel2', kisi: 'avci', ad: 'RÜZGÂR ATA', x: 10, y: 6, yon: 'sag', soz: 'RÜZGÂR ATA: Şahin Bey yukarıda. Hazır mısın?',
        egitici: { gorus: 1, para: 780, takim: [['leylek', 39], ['yelati', 39]], once: 'RÜZGÂR ATA: Bey\'in kapısını ben beklerim!', yenilgi: 'RÜZGÂR ATA: Geç bakalım.' } },
      { id: 'sahin', kisi: 'kervanci', ad: 'ŞAHİN BEY', x: 11, y: 2, yon: 'asagi',
        soz: () => 'ŞAHİN BEY: Yel nereden eserse essin, şahin yolunu bulur.',
        egitici: { gorus: 0, tamga: true, para: 4200,
          takim: [['bulutcuk', 40, ['basdondur', 'kasirga', 'gokpence']], ['karakus', 41, ['pike', 'kasirga', 'kafa']], ['yelati', 41, ['kasirga', 'dortnala', 'basdondur', 'kafa']], ['hudhud', 43, ['nur', 'gaga', 'tac', 'kanat']]],
          once: ['ŞAHİN BEY: Kaşgar\'ı Karaçor\'dan sen mi kurtardın? Demek yelin önüne geçebiliyorsun.', 'ŞAHİN BEY: Bakalım fırtınaya da dayanabilecek misin!'],
          yenilgi: 'ŞAHİN BEY: Rüzgâr seni de taşıyamadı. Takdir ettim!',
          kazaninca: async () => {
            D().tamgalar[6] = 'yel'; setTimeout(() => vox('tamga'), 1500); b().tamga7 = true; SES.yakalandi();
            await G.soyle('ŞAHİN BEY: Al bu YEL TAMGASI\'nı. Artık yedi tamgan var.');
            await G.soyle(`${D().ad}, YEL TAMGASI'nı aldı!`);
            esyaEkle('og_yildirim', 1); SES.esya();
            await G.soyle('ŞAHİN BEY: Son tamga Yeşil Oba\'daki kilitli otağda. Onun beyi kim, biliyor musun? Karaçor Han!'); kaydet();
            await bolumSonu({ baslik: 'YEDİNCİ YOL SONU', s1: `${D().ad} YEL TAMGASI'nı aldı`, s2: 've Kaşgar\'ı Kara Tümen\'den kurtardı.', sonraki: 'Sırada Yeşil Oba ve son tamga: OD!', tamga: 7 });
          } } },
    ],
  },
});
