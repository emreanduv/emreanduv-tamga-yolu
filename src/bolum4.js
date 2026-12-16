// 4. bölüm: İtil Limanı (Yellow'daki Vermilion, S.S. Anne ve Lt. Surge)
// İdil Obası → Yeraltı Yolu → İtil Limanı → Kara Tümen'in gemisi (KES) → fidan kesilir → GÖK tamga otağı (çömlek bulmacası)
import { G } from './motor.js';
import { D, kaydet, esyaEkle } from './durum.js';
import { SES, muzik, vox } from './ses.js';
import { YARATIK } from './veri.js';
import { HARITA, bolumSonu, rakipTur } from './haritalar.js';
import { kalip } from './grafik.js';

const b = () => D().bayrak;
const evrimli = { bozboru: 'gokboru', aktay: 'yagiz', atmaca: 'sungur', arslancik: 'arslan' };

// İdil Obası'na yeraltı geçidi; kıyı ve köprüye gök yaratıkları
HARITA.idilObasi.karo[19] = HARITA.idilObasi.karo[19].slice(0, 22) + 'M' + HARITA.idilObasi.karo[19].slice(23);
HARITA.idilObasi.gecis.push({ x: 22, y: 19, hedef: 'yeraltiYolu', hx: 2, hy: 1, yon: 'asagi' });
HARITA.idilObasi.tabela['2,7'] = 'İDİL OBASI\nGüneydoğu köşesinde İtil Limanı\'na inen yeraltı yolu var.';
HARITA.kiyiYolu.yabani.push(['simsekcik', 14, 16, 12], ['bulutcuk', 15, 16, 8]);
HARITA.idilKoprusu.yabani.push(['simsekcik', 13, 15, 10]);

Object.assign(HARITA, {
  yeraltiYolu: {
    ad: 'YERALTI YOLU', muzik: 'magara', kenar: 'W', karanlik: true,
    karo: [
      'WWWWW',
      'WUggW',
      'WgggW',
      'WgggW',
      'WgggW',
      'WgggW',
      'WgggW',
      'WgggW',
      'WgggW',
      'WgggW',
      'WgggW',
      'WgggW',
      'WgggW',
      'WgggW',
      'WgggW',
      'WgggW',
      'WgggW',
      'WgggW',
      'WgggW',
      'WgggW',
      'WgggW',
      'WgggW',
      'WgggW',
      'WgggW',
      'WgggW',
      'WgggW',
      'WggLW',
      'WWWWW'
    ],
    gecis: [
      { x: 1, y: 1, hedef: 'idilObasi', hx: 21, hy: 19, yon: 'sol' },
      { x: 3, y: 26, hedef: 'itilLimani', hx: 11, hy: 2, yon: 'asagi' },
    ],
    esyalar: [{ id: 'y1', x: 3, y: 10, esya: 'ot', n: 2 }, { id: 'y2', x: 1, y: 20, esya: 'kimiz' }],
    kisiler: [{ id: 'yolcu', kisi: 'kervanci', x: 2, y: 14, gez: true, soz: 'Bu yolu kervancılar kazmış. Yer altından İtil\'e inmek, dağı dolanmaktan iyidir!' }],
  },

  itilLimani: {
    ad: 'İTİL LİMANI', muzik: 'oba', kenar: '~',
    karo: [
      '########################',
      '###########M############',
      '#..........:...........#',
      '#..........:...........#',
      '#..........:...........#',
      '#..........:...........#',
      '#..:::::::::::::f::....#',
      '#.T........::..........#',
      '#..........::..........#',
      '#..........::..........#',
      '#..........::..........#',
      '#..........::..........#',
      '#..::::::::::::::::::..#',
      '#..........::..........#',
      '#..........::..........#',
      '#..........::..........#',
      '#..::::::::::::::::::..#',
      '#..........::..........#',
      '~~~~~~~~~~bb~~~~~~~~~~~~',
      '~~~~~~~~~~bb~~~~~~~~~~~~',
      '~~~~~~~~~~bb~~~~~~~~~~~~',
      '~~~~~~~~~~bb~~~~~~~~~~~~'
    ],
    binalar: [
      { tur: 'tamga', x: 13, y: 2, hedef: 'gokIc', hx: 5, hy: 12 },
      { tur: 'otaci', x: 3, y: 8, hedef: 'sifaIc', hx: 4, hy: 6 },
      { tur: 'pazar', x: 14, y: 9, hedef: 'bedestenIc', hx: 4, hy: 5 },
      { tur: 'ev', x: 14, y: 13, hedef: 'atOcagi', hx: 3, hy: 5 },
      { tur: 'yurt', x: 3, y: 13, hedef: 'evIc7', hx: 3, hy: 5 },
    ],
    tabela: { '2,7': 'İTİL LİMANI\nİdil\'in ağzında, gemilerin ve tüccarların buluştuğu liman.' },
    gecis: [
      { x: 11, y: 1, hedef: 'yeraltiYolu', hx: 2, hy: 25, yon: 'yukari' },
      { x: 10, y: 21, hedef: 'gemiIc', hx: 9, hy: 9, yon: 'yukari', kosul: () => !b().gemiGitti, donus: { harita: 'itilLimani', x: 10, y: 20, yon: 'asagi' } },
      { x: 11, y: 21, hedef: 'gemiIc', hx: 9, hy: 9, yon: 'yukari', kosul: () => !b().gemiGitti, donus: { harita: 'itilLimani', x: 11, y: 20, yon: 'asagi' } },
    ],
    balik: [['balikcik', 5, 10, 60], ['hamsi', 8, 14, 40], ['incikefali', 8, 14, 25], ['suiyesi', 12, 16, 25], ['tosbaga', 12, 15, 15], ['alabalik', 8, 14, 25], ['yunus', 12, 16, 8]],
    kisiler: [
      { id: 'iskeleci', kisi: 'denizci', ad: 'DENİZCİ', x: 12, y: 17, yon: 'sol', soz: () => (b().gemiGitti ? 'DENİZCİ: Büyük gemi demir aldı, gitti. Yine gelir mi bilinmez.' : 'DENİZCİ: Kara Tümen\'in gemisinde şölen var. Davetiyesi olan biner!') },
      { id: 'lcocuk', kisi: 'cocuk', x: 6, y: 4, gez: true, soz: 'Toygar Bey\'in otağının önünde bir fidan bitmiş. Kesmeyi bilen yok ki girsin!' },
      { id: 'lyasli', kisi: 'yasli', x: 20, y: 14, gez: true, soz: 'Toygar Bey GÖK tipi yoldaşlarla savaşır. OD ve KARA hamleleri ona iyi gelir derler.' },
    ],
    tetik: [
      { y: 20, kosul: () => !D().heybe.gemibelgesi && !b().gemiGitti, f: async (w) => {
        await G.soyle('DENİZCİ: Hop! Davetiyen var mı? Yoksa gemiye binemezsin!');
        await w.oyuncuYuru(['yukari']);
      } },
    ],
    async girince() {
      if (b().kesAlindi && !b().gemiGitti) {
        b().gemiGitti = true; kaydet();
        muzik(null); SES.karsilasma();
        await G.soyle('Arkanda bir boru sesi duyuldu... Kara Tümen\'in büyük gemisi demir aldı ve İdil\'in ağzından uzaklaştı!');
        muzik('oba');
      }
    },
    ciz(ctx, kx, ky) {
      if (b().gemiGitti) return;
      const x0 = 2 * 16 - kx, y0 = 19 * 16 - ky + 6;
      ctx.fillStyle = '#1a120a'; ctx.fillRect(x0, y0, 8 * 16, 40); ctx.fillRect(x0 + 13 * 16, y0, 8 * 16, 40);
      ctx.fillStyle = '#6b4423'; ctx.fillRect(x0 + 1, y0 + 1, 8 * 16 - 2, 38); ctx.fillRect(x0 + 13 * 16 + 1, y0 + 1, 8 * 16 - 2, 38);
      ctx.fillStyle = '#2b2b33'; ctx.fillRect(x0 + 1, y0 + 1, 8 * 16 - 2, 6); ctx.fillRect(x0 + 13 * 16 + 1, y0 + 1, 8 * 16 - 2, 6);
      for (let i = 0; i < 6; i++) { ctx.fillStyle = '#f6d37a'; ctx.fillRect(x0 + 10 + i * 20, y0 + 16, 6, 6); ctx.fillRect(x0 + 13 * 16 + 10 + i * 20, y0 + 16, 6, 6); }
      ctx.fillStyle = '#5a3a1c'; ctx.fillRect(x0 + 60, y0 - 50, 4, 52); ctx.fillRect(x0 + 13 * 16 + 60, y0 - 50, 4, 52);
      ctx.fillStyle = '#2b2b33'; ctx.fillRect(x0 + 64, y0 - 48, 30, 22); ctx.fillRect(x0 + 13 * 16 + 64, y0 - 48, 30, 22);
      ctx.fillStyle = '#a8322a'; ctx.fillRect(x0 + 72, y0 - 42, 14, 10); ctx.fillRect(x0 + 13 * 16 + 72, y0 - 42, 14, 10);
    },
  },

  gemiIc: {
    ad: 'KARA TÜMEN\'İN GEMİSİ', ic: true, muzik: 'ic', kenar: '_',
    karo: [
      'wwwwwwwwwwwwwwwwwwww',
      'wwwwwwwwwwwwwwwwwwww',
      'zkkkzzzzzzzzzzzzkkkz',
      'zkkkzzzzzzzzzzzzkykz',
      'zzzzzzzzzzzzzzzzzzzz',
      'mmzzzzmmzzzzmmzzzzzz',
      'zzzzzzzzzzzzzzzzzzzz',
      'zzzzzzzzzzzzzzzzzzzz',
      'zkkkzzzzzzzzzzzkkkkz',
      'zzzzzzzzzzzzzzzzzzzz',
      'zzzzzzzzzezzzzzzzzzz'
    ],
    kisiler: [
      { id: 'denizci1', kisi: 'denizci', ad: 'DENİZCİ YAMAN', x: 2, y: 7, yon: 'sag', soz: 'DENİZCİ YAMAN: Kaptan güverte altında yatıyor. Deniz tutmuş!',
        egitici: { gorus: 4, para: 350, takim: [['balikcik', 18], ['suiyesi', 19]], once: 'DENİZCİ YAMAN: Gemide kim olduğumuzu göstereyim!', yenilgi: 'DENİZCİ YAMAN: Batıyorum!' } },
      { id: 'denizci2', kisi: 'denizci', ad: 'DENİZCİ ÖZGÜR', x: 12, y: 2, yon: 'asagi', soz: 'DENİZCİ ÖZGÜR: Bu gemi ne taşıyor bilmiyorum... Kara Tümen\'ciler sandıkları açtırmıyor.',
        egitici: { gorus: 2, para: 360, takim: [['akturna', 19], ['tosbaga', 19]], once: 'DENİZCİ ÖZGÜR: Güvertede dövüşmeden geçilmez!', yenilgi: 'DENİZCİ ÖZGÜR: Dalgalar seni sever!' } },
      { id: 'konuk', kisi: 'yasli', ad: 'ŞÖLEN KONUĞU', x: 15, y: 6, yon: 'sol', soz: 'ŞÖLEN KONUĞU: Kara Tümen şölenle gönül kazanmaya çalışıyor. Ben yemeklere geldim, ha ha!',
        egitici: { gorus: 3, para: 500, takim: [['kangal', 20]], once: 'ŞÖLEN KONUĞU: Yemekten sonra bir dövüş iyi gelir!', yenilgi: 'ŞÖLEN KONUĞU: Midem ağrıdı!' } },
      { id: 'kaptan', kisi: 'kaptan', ad: 'KAPTAN', x: 18, y: 3, yon: 'sol', konus: async (w) => {
        if (b().kesAlindi) { await G.soyle('KAPTAN: Sayende iyiyim! KES bilgisini iyi kullan.'); return; }
        await G.soyle('KAPTAN: Ooof... Deniz tuttu... Midem...');
        await G.soyle(`${D().ad}, kaptanın sırtını ovdu... Ovdu... Ovdu...`);
        await G.bekle(40);
        await G.soyle('KAPTAN: Oh! Açıldım! Çok sağ ol yiğit. Karşılığında sana atalarımın bir bilgisini öğreteyim: KES!');
        esyaEkle('kes', 1); b().kesAlindi = true; SES.esya();
        await G.soyle(`${D().ad}, KES BİLGİSİ aldı!`);
        await G.soyle('KAPTAN: Yolu kapatan fidanları kesebilirsin artık. Gemi birazdan kalkıyor, sen in!'); kaydet();
        w.goster('tarhan5'); // gemiye girerken (KES'ten önce) görünmüyordu; inerken Tarhan'ın beşinci dövüşü çıksın
      } },
      { id: 'tarhan5', kisi: 'tarhan', ad: 'TARHAN', x: 9, y: 6, yon: 'asagi', gorunur: () => b().kesAlindi && !b().rakip5Bitti, soz: 'TARHAN: ...',
        egitici: { gorus: 0, para: 700, takim: [], once: ['TARHAN: Sen de mi şölene geldin? Ben kaptanı görmeye geldim ama...', 'TARHAN: Neyse, madem buradasın, dövüşelim!'], yenilgi: 'TARHAN: Hıh! Gemide ayağım kaydı!',
          kazaninca: async (w) => {
            b().rakip5Bitti = true;
            await G.soyle('TARHAN: Ben Toygar Bey\'i çoktan yendim, bil bakalım! Hoşça kal!');
            await G.karart(0.2); w.gizle('tarhan5'); await G.ac(0.2);
          } } },
    ],
    tetik: [{ y: 9, kosul: () => b().kesAlindi && !b().rakip5Bitti, f: async (w) => rakip5(w) }],
  },

  atOcagi: {
    ad: 'AT SEVERLER OCAĞI', ic: true, muzik: 'ic', kenar: '_',
    karo: ['wwwwwwww', 'wwwwwwww', 'zzzzzzsz', 'zzkkkkzz', 'zzkkkkzz', 'zzkkkkzz', 'zzzezzzz'],
    kisiler: [
      { id: 'ocakbasi', kisi: 'yasli', ad: 'OCAK BAŞI', x: 2, y: 3, yon: 'asagi', konus: async () => {
        if (b().binekAlindi) { await G.soyle('OCAK BAŞI: Atın nasıl? Ona iyi bak, o da seni uzaklara taşısın!'); return; }
        const c = await G.sor('OCAK BAŞI: Ben At Severler Ocağı\'nın başıyım! Benim Aktay\'ımı dinlemek ister misin?', ['EVET', 'HAYIR']);
        if (c !== 0) { await G.soyle('OCAK BAŞI: Peki... Yine gel ama!'); return; }
        await G.soyle('OCAK BAŞI: Benim Aktay\'ım dünyanın en güzel atıdır. Yelesi ipek, toynağı çelik!');
        await G.soyle('OCAK BAŞI: Bir gün yedi ovayı bir solukta geçti. Yorulmadı bile!');
        await G.soyle('OCAK BAŞI: Uzun bir masaldı ama sabırla dinledin. Al şu BİNEK AT\'ı, sana yakışır!');
        esyaEkle('binek', 1); b().binekAlindi = true; SES.esya();
        await G.soyle(`${D().ad}, BİNEK AT aldı!`);
        await G.soyle('OCAK BAŞI: Açık havada heybeden kullan. Ata binince yollar kısalır!'); kaydet();
      } },
      { id: 'tay1', kisi: 'y:aktay', x: 5, y: 4, gez: true, konus: async () => { SES.tik(); await G.soyle('ALTAY neşeyle kişnedi! Burnundan bir kıvılcım uçuştu.'); } },
      { id: 'tay2', kisi: 'y:yelati', x: 3, y: 5, gez: true, konus: async () => { SES.tik(); await G.soyle('YELATI yelesini savurdu.'); } },
    ],
  },

  evIc7: {
    ad: 'YURT', ic: true, muzik: 'ic', kenar: '_',
    karo: ['wwwwwwww', 'wwwwwwww', 'zozzzzsz', 'zzkkkkzz', 'yzkkkkzz', 'zzkkkkzz', 'zzzezzzz'],
    kisiler: [
      { id: 'tuccarl', kisi: 'kervanci', ad: 'TÜCCAR', x: 5, y: 3, yon: 'asagi', soz: ['TÜCCAR: İtil\'den gemiler uzak denizlere açılır. Kara Tümen de son zamanlarda çok gemi kiraladı...', 'TÜCCAR: Duydum ki Karaçor Han bütün yoldaşları toplayıp bir orduya çevirmek istiyormuş!'] },
    ],
  },

  gokIc: {
    ad: 'GÖK TAMGA OTAĞI', ic: true, muzik: 'ic', kenar: '_',
    karo: [
      'wwwwwwwwwww',
      'wwwwwwwwwww',
      'xxxxxxxxxxx',
      'xxxxxxxxxxx',
      'DDDDDDDDDDD',
      'xxxxxxxxxxx',
      'xpxpxpxpxpx',
      'xxxxxxxxxxx',
      'xpxpxpxpxpx',
      'xxxxxxxxxxx',
      'xpxpxpxpxpx',
      'xxxxxxxxxxx',
      'xxxxxxxxxxx',
      'xxxxxexxxxx'
    ],
    dinamik: { D: () => (b().gokAcik ? 'x' : 'D') },
    kisiler: [
      { id: 'gokci1', kisi: 'er', ad: 'ER ALPER', x: 0, y: 7, yon: 'sag', soz: 'ER ALPER: Çömleklerin birinde kilit düğmesi var. İkincisi hep yanındaki çömlektedir!',
        egitici: { gorus: 4, para: 400, takim: [['simsekcik', 20], ['simsekcik', 21]], once: 'ER ALPER: Toygar Bey\'in otağına hoş geldin! Çarpılmaya hazır mısın?', yenilgi: 'ER ALPER: Çarpıldım!' } },
      { id: 'gokci2', kisi: 'er', ad: 'ER BORA', x: 10, y: 11, yon: 'sol', soz: 'ER BORA: Yanlış çömleği açarsan kilitler sıfırlanır!',
        egitici: { gorus: 4, para: 420, takim: [['bulutcuk', 21]], once: 'ER BORA: Bulutlar bile Toygar Bey\'in emrinde!', yenilgi: 'ER BORA: Bulutum dağıldı.' } },
      { id: 'toygar', kisi: 'er', ad: 'TOYGAR BEY', x: 5, y: 2, yon: 'asagi',
        soz: () => 'TOYGAR BEY: Gök gürlediğinde benim yoldaşlarımı hatırla, yiğit!',
        egitici: { gorus: 0, tamga: true, para: 2400,
          takim: [['simsekcik', 21, ['gokpence', 'gokcarp', 'sertles']], ['bulutcuk', 22, ['gokpence', 'basdondur', 'kanat']], ['yildirimiyesi', 24, ['yildirim', 'gokcarp', 'gokpence']]],
          once: ['TOYGAR BEY: Ben Toygar! Göğün gürültüsünü yoldaşlarımla taşırım.', 'TOYGAR BEY: Bu otağa kadar gelebildiysen kılıcın keskin demek. Bakalım yüreğin de öyle mi!'],
          yenilgi: 'TOYGAR BEY: Hah! Yıldırım bile seni durduramadı!',
          kazaninca: async () => {
            D().tamgalar[3] = 'gok'; setTimeout(() => vox('tamga'), 1500); b().tamga4 = true;
            SES.yakalandi();
            await G.soyle('TOYGAR BEY: Al bu GÖK TAMGASI\'nı. Göğün altındaki her yol sana açık olsun.');
            await G.soyle(`${D().ad}, GÖK TAMGASI'nı aldı!`);
            esyaEkle('og_yildirim', 1); SES.esya();
            await G.soyle('TOYGAR BEY: Bu da ÖĞRETİ: YILDIRIM. Gökten inen en büyük güç!'); kaydet();
            await bolumSonu({ baslik: 'DÖRDÜNCÜ YOL SONU', s1: `${D().ad} GÖK TAMGASI'nı aldı`, s2: 've Kara Tümen\'in gemisine girdi.', sonraki: 'Sırada Ötüken Ormanı ve AĞAÇ tamgası var.', tamga: 4 });
          } } },
    ],
    etkilesim: {},
    ciz(ctx, kx, ky) {
      if (!b().gokAcik) return;
      ctx.fillStyle = 'rgba(246,211,122,0.25)'; ctx.fillRect(0 - kx, 4 * 16 - ky, 11 * 16, 16);
    },
  },
});

// Çömlek bulmacası: önce gizli kilit düğmesini bul, ikinci düğme hep onun yanındaki çömlektedir
const COMLEK = [];
for (const y of [6, 8, 10]) for (const x of [1, 3, 5, 7, 9]) COMLEK.push([x, y]);
const komsu = (i) => COMLEK.map((c, j) => j).filter((j) => Math.abs(COMLEK[j][0] - COMLEK[i][0]) + Math.abs(COMLEK[j][1] - COMLEK[i][1]) === 2);
function karistir() { b().gok1 = Math.floor(Math.random() * COMLEK.length); const k = komsu(b().gok1); b().gok2 = k[Math.floor(Math.random() * k.length)]; b().gok1Bulundu = false; }
COMLEK.forEach(([x, y], i) => {
  HARITA.gokIc.etkilesim[`${x},${y}`] = async () => {
    if (b().gokAcik) { await G.soyle('Boş bir çömlek. Kilitler zaten açık.'); return; }
    if (b().gok1 == null) karistir();
    if (!b().gok1Bulundu) {
      if (i === b().gok1) { b().gok1Bulundu = true; SES.esya(); await G.soyle('Çömleğin dibinde bir düğme var! Birinci kilit açıldı!'); }
      else await G.soyle('Çömlekte bir şey yok. Sadece eski bir kemik...');
      return;
    }
    if (i === b().gok2) { b().gokAcik = true; SES.yakalandi(); kaydet(); await G.soyle('İkinci düğme! Gök kapısı açıldı!'); return; }
    if (i === b().gok1) { await G.soyle('Birinci kilit zaten açık.'); return; }
    karistir(); SES.carpisma();
    await G.soyle('Çömlekte bir şey yok... Hay aksi! Kilitler sıfırlandı!');
  };
});

async function rakip5(w) {
  const t = w.kisi('tarhan5');
  if (!t) return;
  muzik(null);
  await w.unlemGoster('tarhan5');
  while (t.y < w.p.y - 1) await w.yuru('tarhan5', ['asagi']);
  while (t.x !== w.p.x) await w.yuru('tarhan5', [t.x < w.p.x ? 'sag' : 'sol']);
  t.yon = 'asagi'; w.p.yon = 'yukari';
  HARITA.gemiIc.kisiler.find((k) => k.id === 'tarhan5').egitici.takim = [['karakus', 19], ['kangal', 18], ['ipekkelebegi', 18], [evrimli[rakipTur()], 22]];
  await w.egiticiDovus(t);
}
