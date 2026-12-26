// 9. bölüm: Yellow'daki 22. ve 23. yol, Victory Road, Indigo Plateau, Elite Four, şampiyon, Hall of Fame ve jenerik
// Kurultay Yolu (Tarhan 7, tamga bekçisi) → Kurultay Mağarası → Kurultay Otağı → Ozan, Alp, Kam, Bilge → şampiyon Tarhan
import { G, GIRIS } from './motor.js';
import { GW, GH, yaz, sar, kalip } from './grafik.js';
import { D, kaydet, hepsiniIyilestir } from './durum.js';
import { SES, muzik } from './ses.js';
import { YARATIK } from './veri.js';
import { HARITA, rakipTur } from './haritalar.js';
import { agil, bedesten } from './menuler.js';

const b = () => D().bayrak;
const sonEvrim = { bozboru: 'akboru', aktay: 'kirat', atmaca: 'tugrul', arslancik: 'uluarslan' };
const KURULTAY = ['ozan', 'alp', 'kam', 'bilge', 'tarhanSon'];

Object.assign(HARITA, {
  kurultayYolu: {
    ad: 'KURULTAY YOLU', muzik: 'yol', kenar: '#',
    karo: [
      '########M#########',
      '########:#########',
      '#.......:.......##',
      '#.""""..:..""""..#',
      '#.""""..:..""""..#',
      '#.......:........#',
      '#..rr...:...rr...#',
      '#.......:........#',
      '#vvvvvv.:.vvvvvvv#',
      '#.......:........#',
      '#.""""".:.""""...#',
      '#.""""".:.""""...#',
      '#.......:........#',
      '#..""...:...""...#',
      '#..""...:...""...#',
      '#.......:........#',
      '#..T....:....rr..#',
      '#.......:........#',
      '#"""....:....""""#',
      '#"""....:....""""#',
      '#.......:........#',
      '#..rr...:........#',
      '#.......::::::::::',
      '##################',
    ],
    tabela: { '3,16': 'KURULTAY YOLU\nSekiz tamgayı taşıyan yiğit, boyların kurultayına buradan yürür.' },
    gecis: [
      { x: 17, y: 22, hedef: 'yesilOba', hx: 1, hy: 12, yon: 'sag' },
      { x: 8, y: 0, hedef: 'kurultayMagara', hx: 9, hy: 15, yon: 'yukari' },
    ],
    yabani: [['karakus', 38, 42, 25], ['bozayi', 38, 41, 20], ['pars', 38, 41, 20], ['leylek', 38, 41, 15], ['kangal', 39, 42, 10], ['vankedisi', 38, 40, 6], ['arslan', 38, 41, 4], ['malakli', 39, 42, 8], ['bozbaykus', 38, 41, 8], ['kocbasi', 38, 41, 6], ['sarlik', 39, 42, 8], ['akbas', 39, 42, 6], ['karskazi', 38, 41, 6], ['turankaplani', 39, 42, 5], ['irbis', 39, 42, 5], ['argali', 39, 42, 8], ['burkut', 39, 42, 6], ['kuzgun', 38, 41, 8]],
    esyalar: [{ id: 'ky1', x: 16, y: 3, esya: 'balkaymak' }, { id: 'ky2', x: 1, y: 21, esya: 'akement', n: 3 }],
    tetik: [{ y: 17, kosul: () => b().tamga8 && !b().rakip7Bitti, f: async (w) => rakip7(w) }],
    kisiler: [
      { id: 'kbekci', kisi: 'er', ad: 'TAMGA BEKÇİSİ', x: 8, y: 1, yon: 'asagi', gorunur: () => !b().tamga8,
        soz: () => `TAMGA BEKÇİSİ: Kurultay'a ancak sekiz tamgayı taşıyan girer. Senin ${D().tamgalar.filter(Boolean).length} tamgan var. Yolun açık olsun, ama buradan değil!` },
      { id: 'kbekci2', kisi: 'er', ad: 'TAMGA BEKÇİSİ', x: 9, y: 2, yon: 'sol', gorunur: () => !!b().tamga8,
        soz: 'TAMGA BEKÇİSİ: Sekiz tamga! Boylar seni bekliyor yiğit. Mağaranın ardında Kurultay otağı var.' },
      { id: 'tarhan7', kisi: 'tarhan', ad: 'TARHAN', x: 8, y: 16, yon: 'asagi', gorunur: () => false, soz: '...',
        egitici: { gorus: 0, para: 2600, get takim() { return [['karakus', 47], ['kangal', 46], ['idilejderi', 45], ['gokkarsagi', 47], ['ipekkelebegi', 45], [sonEvrim[rakipTur()], 53]]; },
          once: ['TARHAN: Hey! Sen de mi sekiz tamga topladın?', 'TARHAN: Ben Kurultay\'a senden önce gideceğim. Ama önce şunu bir kez daha görelim!'],
          yenilgi: 'TARHAN: Yine mi... Peki, Kurultay\'da hesaplaşırız!',
          kazaninca: async (w) => {
            b().rakip7Bitti = true;
            await G.soyle('TARHAN: Bilgeler kurultayda yeni yiğitleri sınar. Dördünü de yenen, kurultayın başına geçer.');
            await G.soyle('TARHAN: O başta kim oturacak, biliyor musun? Ben! Hadi, orada görüşürüz!');
            await G.karart(0.2); w.gizle('tarhan7'); await G.ac(0.2);
          } } },
      { id: 'kyol1', kisi: 'avci', ad: 'ALP ER', x: 14, y: 12, yon: 'sol', soz: 'ALP ER: Kurultay\'a giden yolda herkes en güçlü yoldaşını getirir.',
        egitici: { gorus: 4, para: 1100, takim: [['bozayi', 43], ['pars', 43], ['kangal', 44]], once: 'ALP ER: Sekiz tamga mı? Görelim bakalım!', yenilgi: 'ALP ER: Hakkını verdin.' } },
      { id: 'kyol2', kisi: 'kiz', ad: 'OKÇU KIZ', x: 2, y: 9, yon: 'sag', soz: 'OKÇU KIZ: Mağarada yolunu kaybetme. Kuzeye, hep kuzeye!',
        egitici: { gorus: 4, para: 1100, takim: [['leylek', 43], ['akturna', 43], ['hudhud', 44]], once: 'OKÇU KIZ: Yayım gergin, yoldaşım hazır!', yenilgi: 'OKÇU KIZ: Okum hedefi şaşırdı.' } },
    ],
  },

  kurultayMagara: {
    ad: 'KURULTAY MAĞARASI', muzik: 'magara', kenar: 'W', magara: true,
    karo: [
      'WWWWWWWWWgWWWWWWWWWW',
      'WgggggggWgWgggggggWW',
      'WgWWWWWgWgWgWWWWWgWW',
      'WgWgggggggggggggWgWW',
      'WgWgWWWWWWWWWWWgWgWW',
      'WgggWgggggggggWgggWW',
      'WWWgWgWWWWWWWgWWWgWW',
      'WgggggWggggggggggggW',
      'WgWWWWWgWWWWWWWWWWgW',
      'WgWggggggggWgggggWgW',
      'WgWgWWWWWWgWgWWWgWgW',
      'WgggWggggggggWgggggW',
      'WWWgWgWWWWWWgWWWWWWW',
      'WgggggWggggggggggggW',
      'WgWWWWWWWgWWWWWWWWgW',
      'WggggggggggggggggggW',
      'WWWWWWWWWgWWWWWWWWWW',
    ],
    gecis: [
      { x: 9, y: 16, hedef: 'kurultayYolu', hx: 8, hy: 1, yon: 'asagi' },
      { x: 9, y: 0, hedef: 'kurultayOnu', hx: 7, hy: 10, yon: 'yukari' },
    ],
    yabani: [['tepegoz', 42, 45, 10], ['orscuk', 41, 44, 20], ['yarasa', 40, 43, 25], ['kayaiyesi', 41, 44, 20], ['karakoncolos', 41, 44, 15], ['kumejderi', 42, 44, 10], ['karabasan', 41, 44, 10], ['gulyabani', 41, 44, 10], ['irbis', 41, 44, 5]],
    esyalar: [{ id: 'km1', x: 1, y: 1, esya: 'derman' }, { id: 'km2', x: 18, y: 9, esya: 'dirilt', n: 2 }, { id: 'km3', x: 1, y: 13, esya: 'balkaymak', n: 2 }],
    kisiler: [
      { id: 'kmg1', kisi: 'ahi', ad: 'USTA YİĞİT', x: 7, y: 13, yon: 'sag', soz: 'USTA YİĞİT: Bu mağara Kurultay\'ın son sınavıdır. Yolun açık olsun.',
        egitici: { gorus: 4, para: 1200, takim: [['orscuk', 45], ['demircin', 44], ['kalkancik', 45]], once: 'USTA YİĞİT: Örs gibi sağlam mısın?', yenilgi: 'USTA YİĞİT: Demir eğildi...' } },
      { id: 'kmg2', kisi: 'kam', ad: 'GENÇ KAM', x: 12, y: 9, yon: 'asagi', soz: 'GENÇ KAM: Ruhlar senin için iyi şeyler fısıldıyor.',
        egitici: { gorus: 2, para: 1200, takim: [['erlikgolgesi', 45], ['albasti', 46]], once: 'GENÇ KAM: Davulum seni çağırdı!', yenilgi: 'GENÇ KAM: Davulun sesi kesildi.' } },
      { id: 'kmg3', kisi: 'asik', ad: 'GEZGİN OZAN', x: 15, y: 3, yon: 'sol', soz: 'GEZGİN OZAN: Kurultayda yeni destanlar yazılır. Belki biri senin destanındır.',
        egitici: { gorus: 5, para: 1200, takim: [['akturna', 45], ['sukarsagi', 46]], once: 'GEZGİN OZAN: Sazımın teli gergin, sözüm hazır!', yenilgi: 'GEZGİN OZAN: Bu türkü sana yazılacak.' } },
    ],
  },

  kurultayOnu: {
    ad: 'KURULTAY', muzik: 'kurultay', kenar: '#',
    karo: [
      '##############',
      '#,,..........#',
      '#,...........#',
      '#............#',
      '#............#',
      '#............#',
      '#......:.....#',
      '#..T...:...,,#',
      '#......:...,,#',
      '#,,....:.....#',
      '#,,....:.....#',
      '#######:######',
    ],
    binalar: [{ tur: 'otag', x: 4, y: 2, hedef: 'kurultayIc', hx: 5, hy: 6 }],
    tabela: { '3,7': 'KURULTAY OTAĞI\nBoyların bilgeleri burada toplanır. Dördünü yenen kurultayın başına geçer.' },
    gecis: [{ x: 7, y: 11, hedef: 'kurultayMagara', hx: 9, hy: 1, yon: 'asagi' }],
  },

  kurultayIc: {
    ad: 'KURULTAY OTAĞI', ic: true, muzik: 'kurultay', kenar: '_',
    etkilesim: { '0,2': () => agil(), '10,2': () => agil() },
    karo: [
      'wwwwwwwwwww',
      'wwwwwwwwwww',
      'szzzznzzzzs',
      'zccczzzcccz',
      'zzzzzzzzzzz',
      'zkkkkkkkkkz',
      'zkkkkkkkkkz',
      'zzzzzezzzzz',
    ],
    girince: async () => { for (const id of KURULTAY) delete D().yenilen[id]; },
    gecis: [{ x: 5, y: 2, hedef: 'ozanIc', hx: 4, hy: 8, yon: 'yukari' }],
    kisiler: [
      { id: 'kotaci', kisi: 'sifaci', ad: 'OTACI ANA', x: 2, y: 2, yon: 'asagi', konus: async () => {
        const c = await G.sor('OTACI ANA: Kurultaya hoş geldin yavrum! Yoldaşlarını iyileştirelim mi?', ['EVET', 'HAYIR']);
        if (c !== 0) { await G.soyle('OTACI ANA: Yolun açık olsun!'); return; }
        SES.sifa(); for (let i = 0; i < 4; i++) { G.karanlik = 0.4; await G.bekle(8); G.karanlik = 0; await G.bekle(8); }
        hepsiniIyilestir();
        D().sonOcak = { harita: 'kurultayIc', x: 5, y: 6, donus: { harita: 'kurultayOnu', x: 7, y: 6, yon: 'asagi' } };
        kaydet();
        await G.soyle('OTACI ANA: Yoldaşların sapasağlam! Bilgelerin karşısına dimdik çık.');
      } },
      { id: 'kpazar', kisi: 'satici', ad: 'PAZARCI', x: 8, y: 2, yon: 'asagi', konus: () => bedesten(['akement', 'balkaymak', 'derman', 'dirilt', 'tutsu', 'kimiz']) },
      { id: 'kbekci3', kisi: 'er', ad: 'KURULTAY BEKÇİSİ', x: 6, y: 4, yon: 'sol', soz: ['KURULTAY BEKÇİSİ: Dört bilgenin odası birbirine açılır. Bir kez girdin mi geri dönemezsin!', 'KURULTAY BEKÇİSİ: Yenilirsen her şeye baştan başlarsın. Hazırlığını iyi yap.'] },
    ],
  },
});

// ---- Dört bilge ve şampiyon: her biri ayrı oda, kapı yenilince açılır ----
function oda(id, ad, zemin, sonraki, kisi) {
  const s = zemin.repeat(9);
  HARITA[id] = {
    ad, ic: true, muzik: 'kurultay', kenar: '_',
    karo: ['wwwwwwwww', 'wwwwwwwww', zemin.repeat(4) + 'n' + zemin.repeat(4), s, s, s, s, s, s],
    gecis: sonraki ? [{ x: 4, y: 2, hedef: sonraki, hx: 4, hy: 8, yon: 'yukari', kosul: () => !!D().yenilen[kisi.id] }] : [],
    etkilesim: { '4,2': async () => { if (!D().yenilen[kisi.id]) await G.soyle('Kapı kapalı. Önce bu odanın bilgesini yenmelisin.'); } },
    kisiler: [{ x: 3, y: 3, yon: 'asagi', ...kisi }],
  };
}
const dovus = (takim, once, yenilgi, sonra, para) => ({ gorus: 0, para, takim, once, yenilgi, kazaninca: sonra ? async () => { for (const t of [].concat(sonra)) await G.soyle(t); } : undefined });

oda('ozanIc', 'OZANIN ODASI', 'k', 'alpIc', { id: 'ozan', kisi: 'asik', ad: 'OZAN',
  soz: () => (D().yenilen.ozan ? 'OZAN: Kapı açıldı. Sözün yolu da yiğidin yolu gibi ileri gider.' : 'OZAN: ...'),
  egitici: dovus([['kariyesi', 53], ['akturna', 53], ['tosbaga', 54], ['sukarsagi', 54], ['kariyesi', 56]],
    ['OZAN: Kurultaya hoş geldin! Ben Ozan. Kopuzumla boyların destanlarını söylerim.', 'OZAN: Ama önce senin destanın ne kadar sağlam, görelim!'],
    'OZAN: Bu dövüşü türküye yakacağım!', 'OZAN: Kapı açık. İleride Alp seni bekliyor.', 5600) });
oda('alpIc', 'ALPIN ODASI', 'x', 'kamIc', { id: 'alp', kisi: 'er', ad: 'ALP',
  soz: () => (D().yenilen.alp ? 'ALP: Yiğidi yiğit yener. Yolun açık.' : 'ALP: ...'),
  egitici: dovus([['orscuk', 53], ['kangal', 55], ['bozayi', 55], ['tepegoz', 56], ['orscuk', 58]],
    ['ALP: Ben Alp! Sabahtan akşama yoldaşlarımla güreşir, dağları omuzlarım.', 'ALP: Bilek mi güçlü, yürek mi? Gel görelim!'],
    'ALP: Bileğim büküldü ama yüreğim seni alkışlıyor!', 'ALP: Sıradaki Kam. Ruhlarla konuşur, dikkatli ol!', 5800) });
oda('kamIc', 'KAMIN ODASI', 'g', 'bilgeIcK', { id: 'kam', kisi: 'kam', ad: 'KAM',
  soz: () => (D().yenilen.kam ? 'KAM: Ruhlar sana yol verdi. Git.' : 'KAM: ...'),
  egitici: dovus([['erlikgolgesi', 56], ['albasti', 56], ['karakoncolos', 55], ['batakcin', 58], ['erlikgolgesi', 60]],
    ['KAM: Davulumun sesini duydun mu? Yer altı da gök üstü de bu sesi tanır.', 'KAM: Yoldaşının ruhu seninkine ne kadar bağlı, şimdi göreceğiz!'],
    'KAM: Ruhlar senden yana... Davulum sustu.', 'KAM: Son bilge seni bekliyor. Gökyüzünün dilini o bilir.', 6000) });
oda('bilgeIcK', 'BİLGENİN ODASI', 'z', 'sampiyonIc', { id: 'bilge', kisi: 'yasli', ad: 'BİLGE',
  soz: () => (D().yenilen.bilge ? 'BİLGE: Kurultayın başı seni bekliyor. Kim olduğunu biliyorsun.' : 'BİLGE: ...'),
  egitici: dovus([['idilejderi', 58], ['yildirimiyesi', 58], ['bulutcuk', 58], ['gokkarsagi', 60], ['tulpar', 62]],
    ['BİLGE: Ben bilgelerin sonuncusuyum. Göğün ve yelin yolunu bilirim.', 'BİLGE: Bilgi yük değildir yiğit. Ama yoldaşsız bilgi yalnızlıktır. Bakalım sen hangisini taşıyorsun!'],
    'BİLGE: Bilge olan, yenildiğini de bilir. Yenildim.', ['BİLGE: Dört bilgeyi de geçtin. Ama kurultayın başında oturan biri var.', 'BİLGE: Git ve onunla yüzleş.'], 6200) });

oda('sampiyonIc', 'KURULTAYIN BAŞI', 'x', null, { id: 'tarhanSon', kisi: 'tarhan', ad: 'TARHAN',
  soz: () => (b().sampiyon ? 'TARHAN: Bir dahaki sefere ben kazanacağım! Ama... iyi dövüştün.' : 'TARHAN: ...'),
  egitici: { gorus: 0, para: 9000,
    get takim() { return [['karakus', 61], ['kangal', 59], ['idilejderi', 61], ['gokkarsagi', 61], ['ipekkelebegi', 59], [sonEvrim[rakipTur()], 65]]; },
    get once() { return [`TARHAN: Hey ${D().ad}! Sonunda geldin!`, 'TARHAN: Dört bilgeyi senden önce ben yendim. Kurultayın başında artık ben oturuyorum!', 'TARHAN: Ak Oba\'dan beri hep bir adım önümdeydin. Bugün bitti! Bozkırın en güçlü yiğidi kim, şimdi görecekler!']; },
    yenilgi: 'TARHAN: Hayır! Ben... ben kaybettim mi? Kurultayın başına yine sen geçtin...',
    kazaninca: async (w) => sampiyonluk(w) } });
HARITA.serefIc = {
  ad: 'ŞEREF ODASI', ic: true, muzik: 'kurultay', kenar: '_',
  karo: ['wwwwwwwww', 'wwwwwwwww', 'zzzzszzzz', 'zkkkkkkkz', 'zkkkkkkkz', 'zkkkkkkkz', 'zzzzzzzzz'],
  kisiler: [{ id: 'korkutSeref', kisi: 'korkut', ad: 'DEDE KORKUT', x: 5, y: 3, yon: 'sol', soz: 'DEDE KORKUT: ...' }],
};

// ---- Yol üstünde Tarhan ----
async function rakip7(w) {
  w.goster('tarhan7');
  const t = w.kisi('tarhan7'), p = w.p;
  t.x = p.x; t.y = p.y - 1;
  if (!w.gecilir(t.x, t.y, true)) { t.y = p.y + 1; t.yon = 'yukari'; p.yon = 'asagi'; } else { t.yon = 'asagi'; p.yon = 'yukari'; }
  muzik(null);
  await w.unlemGoster('tarhan7');
  await w.egiticiDovus(t);
}

// ---- Şampiyonluk, Şeref Defteri, jenerik ----
async function sampiyonluk(w) {
  const d = D();
  const ilk = !b().sampiyon;
  await G.soyle('TARHAN: Neden? Yoldaşlarımı en iyi ben yetiştirdim. En güçlüleri ben seçtim...');
  await G.soyle('TARHAN: ...Ama sen onları seçmedin. Onlar seni seçti. Fark bu olmalı.');
  await G.karart(0.2);
  if (!w.kisi('korkutK')) w.kisiler.push({ id: 'korkutK', tanim: { id: 'korkutK', kisi: 'korkut' }, x: 4, y: 8, yon: 'yukari', hareket: null, bekle: 999 });
  await G.ac(0.2);
  const k = w.kisi('korkutK');
  while (k.y > w.p.y + 1) await w.kisiYuru(k, 'yukari');
  await G.soyle(`DEDE KORKUT: ${d.ad}! Seni ilk gördüğüm günü hatırlıyorum. Kopuzumun yanında ${YARATIK[d.yoldasTur].ad} ile tanışmıştın.`);
  await G.soyle('DEDE KORKUT: Tarhan, sen de iyi dövüştün. Ama yoldaşın gönlünü kazanmadan kurultayın başı kazanılmaz.');
  await G.soyle(`DEDE KORKUT: ${d.ad}, kurultayın başı artık sensin! Gel, adını yoldaşlarınla birlikte Şeref Defteri\'ne yazalım.`);
  b().sampiyon = true;
  d.seref = d.seref || [];
  d.seref.push({ sure: Math.floor(d.sure), takim: d.takim.map((m) => [m.id, m.lv]) });
  kaydet();
  muzik(null);
  await G.karart(0.3);
  w.yukle('serefIc', 4, 4, 'yukari');
  await G.ac(0.3);
  await G.soyle('DEDE KORKUT: Burası Şeref Odası. Kurultayın başına geçenler ve yoldaşları burada anılır.');
  await serefDefteri(d.seref.length);
  await G.soyle('DEDE KORKUT: Yolun burada bitmedi evlat. Ozanlar bu destanı söyledikçe sen de yürümeye devam edeceksin.');
  await jenerik(ilk);
  // Eve dönüş
  d.donus = { harita: 'akOba', x: 4, y: 7, yon: 'asagi' };
  d.sonOcak = { harita: 'yurtIc', x: 3, y: 5, donus: { harita: 'akOba', x: 4, y: 7, yon: 'asagi' } };
  hepsiniIyilestir();
  w.yukle('yurtIc', 3, 4, 'asagi');
  kaydet();
  await G.ac(0.05);
  await G.soyle(`ANA: ${d.ad}! Yavrum, döndün mü? Bütün oba seni konuşuyor!`);
  await G.soyle('ANA: Kurultayın başı olmuşsun ha! Gel otur, yorgunluğunu at. Yoldaşların da acıkmıştır.');
}

function serefDefteri(no) {
  return new Promise((r) => {
    const d = D(); let t = 0;
    muzik('zafer');
    const s = {
      opak: true,
      ciz(ctx) {
        ctx.fillStyle = '#120d08'; ctx.fillRect(0, 0, GW, GH);
        ctx.fillStyle = '#e8d8b0'; ctx.fillRect(12, 10, GW - 24, GH - 36);
        ctx.fillStyle = '#8a5a2e'; ctx.fillRect(12, 10, GW - 24, 3); ctx.fillRect(12, GH - 29, GW - 24, 3);
        yaz(ctx, 'ŞEREF DEFTERİ', GW / 2, 20, '#5a3a1c', 8, 'center');
        yaz(ctx, `${no}. KURULTAY BAŞI: ${d.ad}`, GW / 2, 34, '#7a2020', 7, 'center');
        d.takim.forEach((m, i) => {
          const x = 22 + (i % 3) * 68, y = 54 + Math.floor(i / 3) * 70;
          const Y = YARATIK[m.id], im = kalip('y_' + m.id, Y.c, Y.r, false);
          const o = Math.min(1.6, 40 / Math.max(im.width, im.height));
          if (t > 20 + i * 15) {
            ctx.drawImage(im, x + 26 - (im.width * o) / 2, y + 40 - im.height * o, im.width * o, im.height * o);
            const ad = sar(Y.ad, 12);   // komşu adla üst üste binmesin: uzun ad iki satır
            ad.forEach((sl, j) => yaz(ctx, sl, x + 26, y + 46 + j * 7, '#3a2a1c', 5, 'center'));
            yaz(ctx, `SV ${m.lv}`, x + 26, y + 48 + ad.length * 7, '#7a5230', 5, 'center');
          }
        });
        if (t > 140 && (t >> 4) % 2) yaz(ctx, 'A: DEVAM', GW / 2, GH - 16, '#e0a83a', 7, 'center');
      },
    };
    s.guncelle = () => { t++; if (t > 140 && GIRIS.basildi.a) { G.cikar(s); r(); } };
    G.ekle(s);
  });
}

function jenerik(ilk) {
  const d = D();
  const S = [
    ['TAMGA YOLU', '#f6d37a', 10], [''], [''],
    ['YOLDAŞLAR', '#e0a83a', 7],
    ...d.takim.map((m) => ['@' + m.id]),
    [''],
    ['YOLUN İZİ', '#e0a83a', 7],
    ['Ak Oba'], ['Kayın Ormanı'], ['Orhun Obası'], ['Ergenekon'], ['Demirci Obası'], ['İdil Köprüsü'], ['İtil Limanı'], ['Ötüken'], ['Balballar Ovası'], ['Kaşgar'], ['Yeşil Oba'], ['Kurultay'], [''],
    ['TAMGA BEYLERİ', '#e0a83a', 7],
    ['Basat · YER'], ['Kayan · DEMİR'], ['Aysu Hatun · SU'], ['Toygar Bey · GÖK'], ['Aygül Hatun · AĞAÇ'], ['Karabuğa Bey · KARA'], ['Şahin Bey · YEL'], ['Karaçor Han · OD'], [''],
    ['KURULTAY', '#e0a83a', 7],
    ['Ozan · Alp · Kam · Bilge'], [`Şampiyon: ${d.ad}`], [''],
    ['BİTİG', '#e0a83a', 7],
    [`${Object.keys(d.bitig.yakalanan).length} / ${Object.keys(YARATIK).length} yoldaş`], [''],
    ['TASARIM, YAPIM, ÇİZİM, EZGİ', '#e0a83a', 7],
    ['Mr. Anduv!'], [''],
    ['OYNADIĞIN İÇİN SAĞ OL', '#e0a83a', 7], [''], [''],
    ['Bir Mr. Anduv! yapımıdır.', '#f6d37a', 7], [''], [''], [''],
    ['SON', '#f6d37a', 10],
  ];
  const sat = S.map(([m]) => (m && m[0] === '@' ? 40 : 14));
  const toplam = sat.reduce((a, x) => a + x, 0);
  return new Promise((r) => {
    let y = GH, t = 0;
    muzik('jenerik');
    const s = {
      opak: true,
      ciz(ctx) {
        ctx.fillStyle = '#0d0a06'; ctx.fillRect(0, 0, GW, GH);
        let yy = y;
        S.forEach(([m, renk = '#f3e6c8', boy = 6], i) => {
          if (yy > -50 && yy < GH + 10 && m) {
            if (m[0] === '@') {
              const id = m.slice(1), Y = YARATIK[id], im = kalip('y_' + id, Y.c, Y.r, (i % 2) === 0);
              const o = Math.min(1.4, 26 / Math.max(im.width, im.height));
              ctx.drawImage(im, GW / 2 - (im.width * o) / 2, yy + 26 - im.height * o, im.width * o, im.height * o);
              yaz(ctx, Y.ad, GW / 2, yy + 30, '#f3e6c8', 6, 'center');
            } else yaz(ctx, m, GW / 2, yy, renk, boy, 'center');
          }
          yy += sat[i];
        });
        if (t > 60 && y + toplam < GH / 2 && (t >> 4) % 2) yaz(ctx, 'A: DEVAM', GW / 2, GH - 18, '#e0a83a', 6, 'center');
      },
    };
    s.guncelle = () => {
      t++;
      if (y + toplam > GH / 2 - 4) y -= GIRIS.tutuluyor.a ? 2 : ilk ? 0.4 : 1;
      else if (GIRIS.basildi.a) { G.cikar(s); G.karanlik = 1; r(); }
    };
    G.ekle(s);
  });
}

// Kurultay Yolu: Köroğlu ve Kırat (Çamlıbel'in yiğidi)
HARITA.kurultayYolu.kisiler.push(
  { id: 'koroglu', kisi: 'koroglu', ad: 'KÖROĞLU', x: 5, y: 12, yon: 'sag', konus: async () => {
    await G.soyle('KÖROĞLU: Çamlıbel\'den indim, Kurultay\'ı görmeye geldim. Atım Kırat\'ı tanır mısın?');
    await G.soyle('KÖROĞLU: Babam onu karanlık ahırda büyüttü, denizden çıkan taydan doğdu. Şimdi yeli bile geçer.');
    if (D().takim.some((m) => m.id === 'kirat')) await G.soyle('KÖROĞLU: Senin yanındaki de bir KIRAT! Bak, benimki ona kişniyor. Onlar kardeş gibi.');
    await G.soyle('KÖROĞLU: Unutma yiğit: mertlik silahta değil, yürektedir.');
  } },
  { id: 'kiratKoroglu', kisi: 'y:kirat', ad: 'KIRAT', x: 6, y: 12, yon: 'sol', konus: async () => { SES.unlem(); await G.soyle('KIRAT: Hıııı!'); } },
);
