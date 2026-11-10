// Oyun sonrası: Dede Korkut'un 1923 basamaklı yolu
// Her basamak bir adım. Yolda yabaniler, her 25 basamakta bir yiğit, her 100 basamakta eski bir tanıdık,
// belli basamaklarda efsanevi yoldaşlar, 1923. basamakta Dede Korkut.
import { G, GIRIS } from './motor.js';
import { GW, GH, yaz, kutu, kalip } from './grafik.js';
import { D, kaydet, hepsiniIyilestir, ayakta } from './durum.js';
import { SES, muzik } from './ses.js';
import { YARATIK } from './veri.js';
import { savas } from './savas.js';
import { HARITA, rakipTur } from './haritalar.js';

const b = () => D().bayrak;
const SON = 1923, KAT = 20;
const kn = (k) => (k < KAT - 1 ? 100 : SON - (KAT - 1) * 100); // kattaki basamak sayısı
const seviye = (k) => Math.min(100, 40 + k * 3);
const EFSANE = ['evren', 'akgeyik', 'anka', 'huma', 'alazkurt'];
const HAVUZ = Object.keys(YARATIK).filter((id) => !EFSANE.includes(id));
const sonEvrim = { bozboru: 'akboru', aktay: 'kirat', atmaca: 'tugrul', arslancik: 'uluarslan' };

function tohum(n) {
  let a = n * 2654435761 >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const sec = (r, l) => l[Math.floor(r() * l.length)];
const tiptenler = (tip) => HAVUZ.filter((id) => !tip || YARATIK[id].t.includes(tip));

// Efsaneler: yolun belli basamaklarında yolu keserler
const EFS = [[552, 'akgeyik', 60], [777, 'huma', 70], [1071, 'anka', 80], [1299, 'alazkurt', 75], [1453, 'evren', 90]];

// Her 100 basamağın sonunda bekleyen tanıdıklar
const BOSS = [
  ['BASAT', 'basat', 'yer', 'Kızılkaya\'dan beri çok yol yürüdün. Toprak hâlâ sağlam mı ayağının altında?'],
  ['KAYAN', 'er', 'demir', 'Demir dövüldükçe sertleşir. Bakalım sen ne kadar dövüldün!'],
  ['AYSU HATUN', 'aysu', 'su', 'Irmak yolunu kaybetmez. Sen de kaybetmemişsin.'],
  ['TOYGAR BEY', 'kaptan', 'gok', 'Gök gürlerken dimdik duran yiğit, göreyim seni!'],
  ['AYGÜL HATUN', 'kiz', 'agac', 'Ötüken\'in ağaçları adını fısıldıyor.'],
  ['KARABUĞA BEY', 'kam', 'kara', 'Görünmeyen duvarları aştın. Görünmeyen yolları da aşabilir misin?'],
  ['ŞAHİN BEY', 'kervanci', 'yel', 'Yel bu yokuşta bile durmaz!'],
  ['KARAÇOR HAN', 'karacor', 'od', 'Yoldaşımı yeniden tanıdım. Şimdi onunla yürüyorum. Gel, bir daha deneyelim!'],
  ['OZAN', 'asik', 'su', 'Bu basamakların her birine bir dörtlük yazdım!'],
  ['ALP', 'er', 'yer', 'Yokuş bileği güçlendirir. Seninki ne alemde?'],
  ['KAM', 'kam', 'kara', 'Davulum bu yolun sonunu gördü. Ama sana söylemem!'],
  ['BİLGE', 'yasli', 'gok', 'Bin basamak çıkan, bin şey öğrenir.'],
  ['TARHAN', 'tarhan', null, 'Yine mi önümdesin? Bu sefer olmaz!'],
  ['KAŞGAR HANI', 'kaptan', 'su', 'Kaşgar\'ın kervanları bile bu kadar uzun yol yürümez!'],
  ['SÖZLÜKÇÜ BİLGİN', 'hoca', null, 'Her basamağın bir adı var. Hepsini yazdım, sıra dövüşte!'],
  ['KUŞÇU BABA', 'avci', 'yel', 'Kuşlarım bu tepeye kadar seni izledi.'],
  ['RUH ATA', 'dervis', 'kara', 'Atalarının ruhları bu yolda seninle yürüyor.'],
  ['AHİ USTA', 'ahi', 'demir', 'Elin açık, yolun açık olsun. Ama önce bir sınav!'],
  ['OTACI ANA', 'sifaci', 'agac', 'Yavrum, hep sen bana geldin. Bu sefer ben seni sınayayım!'],
];

function yigitTakim(adim, k) {
  const r = tohum(adim), L = seviye(k) + Math.floor((adim % 100) / 34);
  const n = 2 + (k > 5) + (k > 12);
  return Array.from({ length: n }, () => [sec(r, HAVUZ), Math.min(100, L - 2 + Math.floor(r() * 3))]);
}
function bossTakim(k) {
  const [, , tip] = BOSS[k], r = tohum(9000 + k), L = Math.min(100, seviye(k) + 5);
  if (BOSS[k][0] === 'TARHAN') return [['karakus', L - 2], ['kangal', L - 3], ['idilejderi', L - 2], ['gokkarsagi', L - 2], ['ipekkelebegi', L - 3], [sonEvrim[rakipTur()], L]];
  const l = tiptenler(tip);
  return Array.from({ length: 6 }, (_, i) => [sec(r, l), Math.min(100, L - 3 + Math.floor(i / 2))]);
}
const YIGIT = [['avci', 'AVCI'], ['kiz', 'OKÇU KIZ'], ['er', 'YİĞİT'], ['asik', 'GEZGİN OZAN'], ['kam', 'GENÇ KAM'], ['dervis', 'DERVİŞ'], ['ahi', 'USTA'], ['arici', 'ARICI'], ['kervanci', 'KERVANCI'], ['denizci', 'DENİZCİ']];
const SOZ = ['Bu yokuşu çıkan yorulur. Bakalım sen yoruldun mu?', 'Basamak basamak, yoldaş yoldaş!', 'Ben de yukarı çıkıyorum. Önce sen geç bakalım!', 'Dede Korkut\'un yolu bu. Kolay geçilmez!', 'Yolda yoldaşını sınamayan, yolun sonunu göremez!'];

function katUret(k) {
  const n = kn(k), H = n + 4, son = k === KAT - 1;
  const karo = [];
  karo.push(son ? '^^^^^^^^^' : '^^^^:^^^^');
  karo.push('^^^.n.^^^');
  karo.push('^,..n..,^');
  const r = tohum(k + 1);
  for (let i = n - 1; i >= 1; i--) karo.push(i % 10 === 0 ? '^..,n,..^' : r() < 0.15 ? '^r""n""r^' : '^"""n"""^');
  karo.push('^...n...^');
  karo.push('^^^^:^^^^');
  const y = (i) => H - 2 - i;
  const kisiler = [];
  // her 25 basamakta bir yiğit
  for (let i = 25; i < n; i += 25) {
    const adim = k * 100 + i, rr = tohum(adim + 7), [kisi, ad] = sec(rr, YIGIT), sol = (i / 25) % 2 === 1;
    kisiler.push({ id: `bs${adim}`, kisi, ad, x: sol ? 3 : 5, y: y(i), yon: sol ? 'sag' : 'sol', soz: `${ad}: ${adim}. basamak... Daha çok var!`,
      egitici: { gorus: 1, para: 60 * seviye(k), takim: yigitTakim(adim, k), once: `${ad}: ${sec(rr, SOZ)}`, yenilgi: `${ad}: Yolun açık olsun!` } });
  }
  // efsaneler
  for (const [s, id, lv] of EFS) {
    if (Math.floor((s - 1) / 100) !== k) continue;
    const i = s - k * 100;
    kisiler.push({ id: 'efs_' + id, kisi: 'y:' + id, x: 4, y: y(i), yon: 'asagi', gorunur: () => !b()['efs_' + id], konus: async (w) => efsane(w, id, lv) });
  }
  // otacı ve kat sonu
  kisiler.push({ id: `otaci${k}`, kisi: 'sifaci', ad: 'OTACI', x: 6, y: 2, yon: 'sol', konus: async (w) => otaci(w, k) });
  if (!son) {
    const [ad, kisi] = BOSS[k], id = `bboss${k}`;
    kisiler.push({ id, kisi, ad, x: 4, y: 1, yon: 'asagi', gorunur: () => !D().yenilen[id], soz: '...',
      egitici: { gorus: 2, para: 150 * seviye(k), takim: bossTakim(k), once: [`${ad}: ${(k + 1) * 100}. basamağa hoş geldin!`, `${ad}: ${BOSS[k][3]}`], yenilgi: `${ad}: Yukarısı seni bekliyor.`,
        kazaninca: async (w) => { await G.karart(0.15); w.gizle(id); w.goster(id + 'y'); await G.ac(0.15); } } });
    kisiler.push({ id: id + 'y', kisi, ad, x: 5, y: 1, yon: 'sol', gorunur: () => !!D().yenilen[id], soz: `${ad}: Yukarı çık! ${(k + 2) * 100 > SON ? SON : (k + 2) * 100}. basamakta başka biri bekliyor.` });
  } else {
    kisiler.push({ id: 'korkut1923', kisi: 'korkut', ad: 'DEDE KORKUT', x: 4, y: 1, yon: 'asagi', soz: () => (b().yol1923 ? 'DEDE KORKUT: Yol tamam evlat. Ama yolcu hiç durmaz.' : '...'),
      egitici: { gorus: 2, para: 19230,
        get takim() { return [['ulucinar', 97], ['idilejderi', 97], ['tulpar', 98], ['tugrul', 99], ['kirat', 99], ['akboru', 100]]; },
        once: ['DEDE KORKUT: Bin dokuz yüz yirmi üç basamak...', 'DEDE KORKUT: Her basamakta bir yiğit, her yiğitte bir yoldaş, her yoldaşta bir destan gördün.', 'DEDE KORKUT: Şimdi son basamaktasın. Ben de kopuzumu bırakıp yoldaşlarımla karşına çıkıyorum!'],
        yenilgi: 'DEDE KORKUT: Kopuzumun teli koptu... Ama destan tamamlandı.',
        kazaninca: async (w) => yolSonu(w) } });
  }
  const gecis = [{ x: 4, y: H - 1, hedef: k === 0 ? 'akOba' : `basamak${k - 1}`, hx: k === 0 ? 15 : 4, hy: k === 0 ? 14 : 2, yon: 'asagi' }];
  if (!son) gecis.push({ x: 4, y: 0, hedef: `basamak${k + 1}`, hx: 4, hy: kn(k + 1) + 2, yon: 'yukari', kosul: () => !!D().yenilen[`bboss${k}`] });
  const yr = tohum(500 + k), L = seviye(k);
  const yabani = Array.from({ length: 8 }, (_, i) => [sec(yr, HAVUZ), Math.max(2, L - 4), L, [25, 20, 15, 12, 10, 8, 6, 4][i]]);
  HARITA[`basamak${k}`] = {
    ad: 'KORKUT\'UN YOLU', muzik: k === KAT - 1 ? 'kurultay' : 'yol', kenar: '^', basamak: k, yolOrani: 0.03,
    karo, kisiler, gecis, yabani,
    tabela: {},
    girince: () => { b().basKat = Math.max(b().basKat || 0, k); },
    hud(ctx, w) {
      const s = Math.max(0, Math.min(n, H - 2 - w.p.y)) + k * 100;
      const m = `BASAMAK ${s} / ${SON}`;
      kutu(ctx, GW - m.length * 7 - 18, GH - 70, m.length * 7 + 14, 18);
      yaz(ctx, m, GW - m.length * 7 - 11, GH - 65, '#5a3a1c', 6);
    },
  };
}
for (let k = 0; k < KAT; k++) katUret(k);

async function otaci(w, k) {
  const c = await G.sor('OTACI: Yorgunsun yiğit. Yoldaşlarını iyileştireyim mi?', ['EVET', 'HAYIR']);
  if (c !== 0) return;
  SES.sifa(); for (let i = 0; i < 4; i++) { G.karanlik = 0.4; await G.bekle(8); G.karanlik = 0; await G.bekle(8); }
  hepsiniIyilestir();
  D().sonOcak = { harita: `basamak${k}`, x: 4, y: 2 };
  kaydet();
  await G.soyle('OTACI: Yoldaşların dinç! Bayılırsan gözünü bu sahanlıkta açarsın.');
}

async function efsane(w, id, lv) {
  const Y = YARATIK[id];
  const giris = {
    akgeyik: 'Ak bir geyik yolun ortasında duruyor. Boynuzlarında gün ışığı parlıyor...',
    huma: 'Gökten altın bir gölge düştü! Hiç konmayan kuş bu sefer basamağa konmuş...',
    anka: 'Yokuşun başında zümrüt kanatlı bir kuş! Kaf Dağı\'ndan mı inmiş?',
    alazkurt: 'Gözlerinde kor yanan kara bir kurt. Karaçor\'un kurdu değil bu... Başka bir alaz!',
    evren: 'Yer titredi, gök kızardı. Yolun üstünde dev bir ejder yatıyor!',
  }[id];
  await G.soyle(giris);
  if (!ayakta().length) { await G.soyle('Yoldaşların bitkin. Önce iyileş.'); return; }
  const c = await G.sor(`${Y.ad} sana bakıyor. Yaklaşılsın mı?`, ['EVET', 'HAYIR']);
  if (c !== 0) return;
  SES.karsilasma(); muzik(null);
  for (let i = 0; i < 3; i++) { G.karanlik = 0.8; await G.bekle(5); G.karanlik = 0; await G.bekle(5); }
  await G.karart(0.15);
  const s = savas({ yabani: { id, lv } });
  G.karanlik = 0;
  const sonuc = await w.savasSonu(await s);
  if (sonuc === 'kaybetti') return;
  if (sonuc === 'kacti' && !b()['efsKacti_' + id]) { b()['efsKacti_' + id] = true; await G.soyle(`${Y.ad} yerinde duruyor. Seni bekliyor gibi...`); kaydet(); return; }
  w.gizle('efs_' + id);
  if (sonuc === 'yakaladi') b()['efs_' + id] = true;
  else await G.soyle(`${Y.ad} uzaklara gitti... Ama bu yola yine dönecek gibi.`);
  kaydet();
}

// ---- Dede Korkut otağında yolu anlatır ----
const korkut = HARITA.otagIc.kisiler.find((k) => k.id === 'korkut');
const eskiKonus = korkut.konus;
korkut.konus = async (w, k) => {
  if (!b().sampiyon) return eskiKonus(w, k);
  if (!b().yolAnlatti) {
    await G.soyle('DEDE KORKUT: Kurultayın başı! Ozanlar şimdiden destanını söylüyor.');
    await G.soyle('DEDE KORKUT: Ama sana bir yol daha göstereceğim. Kopuzumun ardında, dağın yamacında bir yol var.');
    await G.soyle('DEDE KORKUT: Bin dokuz yüz yirmi üç basamak. Her basamağında bir sınav, her yüzüncüsünde eski bir tanıdık.');
    await G.soyle('DEDE KORKUT: Kimi basamakta efsaneler yolunu keser. Son basamakta ise... beni bulursun.');
    b().yolAnlatti = true; kaydet();
  }
  if (b().yol1923) await G.soyle('DEDE KORKUT: Yolun sonuna vardın evlat. Ama dilersen yine yürü; yol yürüyene açıktır.');
  const kat = b().basKat || 0;
  const c = await G.sor(`DEDE KORKUT: Yola çıkalım mı? ${kat ? `${kat * 100}. basamaktan` : 'İlk basamaktan'} başlarsın.`, ['EVET', 'HAYIR']);
  if (c !== 0) { await G.soyle('DEDE KORKUT: Hazır olunca gel.'); return; }
  SES.kapi();
  await w.isinla(`basamak${kat}`, 4, kn(kat) + 2, 'yukari');
};

// ---- 1923. basamak ----
async function yolSonu(w) {
  const d = D();
  b().yol1923 = true;
  await G.soyle('DEDE KORKUT: Bu yolu ben yürüyemedim evlat. Sen yürüdün. Senden sonra gelenler de yürüyecek.');
  await G.soyle('DEDE KORKUT: Ataların bozkırda başlattığı yol, her çağda yeni bir yolcuyla devam eder.');
  await G.soyle('DEDE KORKUT: Yoldaşına sahip çık, yurduna sahip çık. Destanın bundan sonrasını sen yazacaksın.');
  d.seref = d.seref || [];
  d.seref.push({ sure: Math.floor(d.sure), takim: d.takim.map((m) => [m.id, m.lv]), yol1923: true });
  kaydet();
  await sonEkran();
  hepsiniIyilestir();
  d.donus = { harita: 'akOba', x: 15, y: 14, yon: 'asagi' };
  w.yukle('otagIc', 5, 7, 'yukari');
  kaydet();
  await G.ac(0.1);
  await G.soyle('Dede Korkut kopuzunu aldı ve otağına döndü. Kopuzdan yeni bir ezgi yükseliyor...');
}

function sonEkran() {
  return new Promise((r) => {
    let t = 0;
    muzik('jenerik');
    const im = kalip('tamgaB', ['.kkkkk.', 'kzlllzk', 'klzlzlk', 'kllzllk', 'klzlzlk', 'kzlllzk', '.kkkkk.']);
    const s = {
      opak: true,
      ciz(ctx) {
        ctx.fillStyle = '#0d0a06'; ctx.fillRect(0, 0, GW, GH);
        // gece göğü: yıldızlar ve göğe doğru sessizce yükselen bir ışık (adı anılmaz, his olarak kalır)
        for (let i = 0; i < 40; i++) {
          const x = (i * 97 + 13) % GW, y = (i * 53 + 7) % Math.floor(GH * 0.8);
          ctx.globalAlpha = 0.25 + 0.35 * Math.abs(Math.sin(t / 40 + i)); ctx.fillStyle = '#f3e6c8'; ctx.fillRect(x, y, 1, 1);
        }
        ctx.globalAlpha = 1;
        if (t < 200) {
          for (let k = 0; k < 18; k++) {
            const u = (t - k * 3) / 150; if (u < 0 || u > 1) continue;
            const x = GW * (0.15 + 0.7 * u), y = GH * (0.95 - 0.9 * u) - Math.sin(u * Math.PI) * 30;
            ctx.globalAlpha = (1 - k / 18) * (t < 160 ? 1 : (200 - t) / 40);
            ctx.fillStyle = k < 2 ? '#ffffff' : '#f6d37a'; const r = Math.max(1, 3 - k / 6);
            ctx.fillRect(Math.round(x - r / 2), Math.round(y - r / 2), Math.ceil(r), Math.ceil(r));
          }
          ctx.globalAlpha = 1;
        }
        const a = Math.max(0, Math.min(1, (t - 150) / 120));
        ctx.globalAlpha = a;
        yaz(ctx, '1923', GW / 2, 40, '#f6d37a', 20, 'center');
        for (let i = 0; i < 8; i++) ctx.drawImage(im, GW / 2 - 4 * 26 + i * 26 + 2, 86, 22, 22);
        ctx.globalAlpha = 1;
        if (t > 290) yaz(ctx, 'YOL TAMAM.', GW / 2, 124, '#f3e6c8', 8, 'center');
        if (t > 370) yaz(ctx, `${D().ad} ve yoldaşları`, GW / 2, 144, '#f3e6c8', 6, 'center');
        if (t > 410) yaz(ctx, '1923 basamağı tamamladı.', GW / 2, 156, '#f3e6c8', 6, 'center');
        if (t > 490) yaz(ctx, 'Bir Mr. Anduv! yapımıdır.', GW / 2, 184, '#e0a83a', 6, 'center');
        if (t > 550 && (t >> 4) % 2) yaz(ctx, 'A: DEVAM', GW / 2, 206, '#e0a83a', 6, 'center');
      },
    };
    s.guncelle = () => { t += GIRIS.tutuluyor.a && t < 550 ? 3 : 1; if (t > 550 && GIRIS.basildi.a) { G.cikar(s); G.karanlik = 1; r(); } };
    G.ekle(s);
  });
}
