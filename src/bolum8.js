// 8. bölüm: Yellow'daki Cinnabar laboratuvarı, Fly ve Viridian otağı (Giovanni)
// Kaşgar'ın Bilgi Evi Ergenekon taşlarını canlandırır → Kuşçu Baba'nın Kartal Tüyü → Yeşil Oba'daki OD otağı: Karaçor Han
import { G } from './motor.js';
import { D, kaydet, esyaEkle, esyaKullan, yakala } from './durum.js';
import { SES, muzik } from './ses.js';
import { YARATIK, yeniYoldas } from './veri.js';
import { HARITA, bolumSonu } from './haritalar.js';
import { KARO } from './grafik.js';

const b = () => D().bayrak;

function yoldasVer(id, lv) {
  const m = yeniYoldas(id, lv);
  yakala(id);
  if (D().takim.length < 6) D().takim.push(m);
  else { D().agil.push(m); return 'Takımın dolu. Ağıla gönderildi.'; }
  return null;
}

// ---- Kaşgar: Bilgi Evi ve Kuşçu Baba ----
const ks = HARITA.kasgar;
ks.binalar.push({ tur: 'ev', x: 15, y: 12, hedef: 'bilgiEvi', hx: 3, hy: 5 });
ks.girince = async () => { if (b().fosil) b().fosilHazir = true; };
ks.kisiler.push({ id: 'kuscu', kisi: 'avci', ad: 'KUŞÇU BABA', x: 22, y: 4, gez: true, konus: async () => {
  if (!b().karacor2) { await G.soyle('KUŞÇU BABA: Kara Tümen kuşlarımı da korkuttu. Hiçbiri gökyüzüne çıkmıyor...'); return; }
  if (b().tuyVerildi) { await G.soyle('KUŞÇU BABA: Kartal tüyü heybende dursun. Gök senin yolun, yel senin binitin!'); return; }
  await G.soyle('KUŞÇU BABA: Şehir kurtuldu, kuşlarım yine uçuyor! Sağ ol yiğit.');
  await G.soyle('KUŞÇU BABA: Al bu kartal tüyünü. Yanında YEL ya da GÖK yoldaşı olan, uğradığı obalara kanatlanır.');
  esyaEkle('tuy', 1); b().tuyVerildi = true; SES.esya();
  await G.soyle(`${D().ad}, KARTAL TÜYÜ aldı!`);
  await G.soyle('KUŞÇU BABA: Açık havada heybeden kullan. Yeşil Oba mı dedin? Bir kanat çırpımı uzakta!'); kaydet();
} });

Object.assign(HARITA, {
  bilgiEvi: {
    ad: 'BİLGİ EVİ', ic: true, muzik: 'ic', kenar: '_',
    karo: ['wwwwwwww', 'wwwwwwww', 'mmzzzzmm', 'zzkkkkzz', 'zzkkkkzz', 'zzkkkkzz', 'zzzezzzz'],
    kisiler: [
      { id: 'sozlukcu', kisi: 'hoca', ad: 'SÖZLÜKÇÜ BİLGİN', x: 4, y: 2, yon: 'asagi', konus: async () => {
        const hb = D().heybe;
        if (b().fosil && b().fosilHazir) {
          const id = b().fosil === 'kanattasi' ? 'taskanat' : 'pulcuk';
          await G.soyle('SÖZLÜKÇÜ BİLGİN: Gel gel! Taş çatladı, içinden bir yoldaş çıktı!');
          const not = yoldasVer(id, 30); b().fosil = null; b().fosilHazir = false; b().fosilBitti = true; SES.yakalandi();
          await G.soyle(`${D().ad}, ${YARATIK[id].ad} aldı!`);
          if (not) await G.soyle(not);
          await G.soyle('SÖZLÜKÇÜ BİLGİN: Binlerce yıl taşın içinde beklemiş. Ona dünyayı yeniden göster.'); kaydet(); return;
        }
        if (b().fosil) { await G.soyle('SÖZLÜKÇÜ BİLGİN: Sabır! Taş daha ısınıyor. Biraz şehri dolaş, sonra gel.'); return; }
        const tas = hb.kanattasi ? 'kanattasi' : hb.pultasi ? 'pultasi' : null;
        if (!tas) {
          const l = [
            'SÖZLÜKÇÜ BİLGİN: Bütün boyları dolaşıp her sözü yazıyorum. Bir sözü yitiren, bir dünyayı yitirir.',
            'SÖZLÜKÇÜ BİLGİN: Eski taşlarda kalan yoldaş izleri bulursan bana getir. Belki canlandırabilirim.',
            'SÖZLÜKÇÜ BİLGİN: Dilin bir haritası olsaydı, bütün yollar Kaşgar\'dan geçerdi.',
          ];
          await G.soyle(l[Math.floor(Math.random() * l.length)]); return;
        }
        await G.soyle('SÖZLÜKÇÜ BİLGİN: Bütün boyların sözünü topluyorum. Kimi söz kitapta yaşar, kimi taşta...');
        await G.soyle(`SÖZLÜKÇÜ BİLGİN: Hele dur! Heybendeki ${tas === 'kanattasi' ? 'KANAT TAŞI' : 'PUL TAŞI'} mı o? Ergenekon\'dan!`);
        const c = await G.sor('SÖZLÜKÇÜ BİLGİN: İçindeki yoldaşı uyandırmayı deneyeyim mi?', ['EVET', 'HAYIR']);
        if (c !== 0) { await G.soyle('SÖZLÜKÇÜ BİLGİN: Taş sabırlıdır, bekler.'); return; }
        esyaKullan(tas); b().fosil = tas; b().fosilHazir = false; SES.esya();
        await G.soyle('SÖZLÜKÇÜ BİLGİN: Taşı ocağın yanına koydum. Biraz şehri dolaş, sonra gel!'); kaydet();
      } },
      { id: 'talebe', kisi: 'cocuk', x: 1, y: 4, gez: true, soz: 'TALEBE: Hocam her sözün yanına bir de dörtlük yazıyor. Ben ezberlemekten yoruldum!' },
      { id: 'kervanci8', kisi: 'kervanci', x: 6, y: 5, yon: 'sol', soz: 'KERVANCI: Ergenekon\'da taşlaşmış yumurtalar bulunurmuş. Bilgin onları ocağın sıcağında uyandırıyor.' },
    ],
  },
});

// ---- Yeşil Oba: otağın önündeki Kara Tümen eri ----
HARITA.yesilOba.kisiler.push({ id: 'ykt', kisi: 'oncu', ad: 'KARA TÜMEN ERİ', x: 18, y: 7, gez: true, gorunur: () => b().tamga7 && !b().tamga8,
  soz: 'KARA TÜMEN ERİ: Bu otağın beyini tanımıyor musun? Han\'ımız buraya her şeyden önce otağ kurdu!' });

// ---- OD otağı: kaydıran oklar ----
const OK = {
  '0,8': 'asagi', '1,8': 'asagi', '2,8': 'sag', '3,8': 'sag', '4,8': 'sag', '5,8': 'yukari', '6,8': 'asagi',
  '7,8': 'sol', '8,8': 'sol', '9,8': 'asagi', '10,8': 'asagi', '11,8': 'sol', '12,8': 'asagi',
  '5,9': 'sag', '8,5': 'sol', '9,5': 'sol',
};
function okCiz(ctx, kx, ky) {
  const t = (G.kare >> 3) % 2;
  for (const [k, yon] of Object.entries(OK)) {
    const [x, y] = k.split(',').map(Number);
    const sx = x * KARO - kx, sy = y * KARO - ky;
    ctx.fillStyle = '#5a1e14'; ctx.fillRect(sx + 1, sy + 1, 14, 14);
    ctx.fillStyle = t ? '#e0602a' : '#f6b04a';
    ctx.save(); ctx.translate(sx + 8, sy + 8);
    ctx.rotate({ yukari: 0, sag: Math.PI / 2, asagi: Math.PI, sol: -Math.PI / 2 }[yon]);
    ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(5, 0); ctx.lineTo(2, 0); ctx.lineTo(2, 5); ctx.lineTo(-2, 5); ctx.lineTo(-2, 0); ctx.lineTo(-5, 0); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
}

Object.assign(HARITA, {
  odIc: {
    ad: 'OD TAMGA OTAĞI', ic: true, muzik: 'ic', kenar: '_',
    karo: [
      'wwwwwwwwwwwww',
      'wwwwwwwwwwwww',
      'xxxxxxxxxxxxx',
      'xxxxxxxxxxxxx',
      'ooooooooooocx',
      'xxxxxxxxxxxxx',
      'xcccxxxxxcccx',
      'xxxxxxxxxxxxx',
      'xxxxxxxxxxxxx',
      'xxxxxxxxxxxxx',
      'xxxxcccccxxxx',
      'xxxxxxxxxxxxx',
      'xxxxxxxxxxxxx',
      'xxxxxxexxxxxx',
    ],
    kay: OK,
    ciz: okCiz,
    kisiler: [
      { id: 'odrehber', kisi: 'yasli', ad: 'YAŞLI', x: 8, y: 12, yon: 'sol', soz: ['YAŞLI: Bu otağın oklarına dikkat et! Basanı alıp götürür.', 'YAŞLI: Yukarı çıkaran ok tek başına durur. Ona yandan girmek gerek, derler...', 'YAŞLI: Karaçor\'un yoldaşları ateş gibi yakar. SU ve YER hamleleri iyi gelir!'] },
      { id: 'od1', kisi: 'oncu', ad: 'OCAKÇI', x: 1, y: 11, yon: 'sag', soz: 'OCAKÇI: Bu otağın ocağı hiç sönmez.',
        egitici: { gorus: 3, para: 880, takim: [['odiyesi', 42], ['korukiyesi', 43]], once: 'OCAKÇI: Ocağa yaklaşan yanar!', yenilgi: 'OCAKÇI: Közüm soğudu...' } },
      { id: 'od2', kisi: 'oncu', ad: 'OCAKÇI', x: 11, y: 12, yon: 'sol', soz: 'OCAKÇI: Han\'ın asıl gücü kara kurdunda.',
        egitici: { gorus: 4, para: 900, takim: [['odkarsagi', 43], ['demircin', 42], ['odiyesi', 43]], once: 'OCAKÇI: Okların arasında kaybolmadan önce benimle dövüş!', yenilgi: 'OCAKÇI: Bu kadar yanık kokusu benden mi geliyor?' } },
      { id: 'od3', kisi: 'oncu', ad: 'KARA TÜMEN BAŞBUĞU', x: 6, y: 6, yon: 'asagi', soz: 'KARA TÜMEN BAŞBUĞU: Han\'ı yenersen Kara Tümen biter. Bunu bil!',
        egitici: { gorus: 2, para: 960, takim: [['kumejderi', 44], ['arslan', 44]], once: 'KARA TÜMEN BAŞBUĞU: Kaşgar\'dan buraya mı kovaladın bizi!', yenilgi: 'KARA TÜMEN BAŞBUĞU: Son başbuğ da düştü...' } },
      { id: 'od4', kisi: 'oncu', ad: 'OCAKÇI', x: 2, y: 3, yon: 'sag', soz: 'OCAKÇI: Han seni bekliyor. Yolun açık olsun... ya da olmasın!',
        egitici: { gorus: 9, para: 940, takim: [['korukiyesi', 44], ['odkarsagi', 44]], once: 'OCAKÇI: Han\'ın önüne kimse dövüşmeden çıkamaz!', yenilgi: 'OCAKÇI: Geç bakalım...' } },
      { id: 'karacor3', kisi: 'karacor', ad: 'KARAÇOR HAN', x: 6, y: 2, yon: 'asagi', gorunur: () => !b().tamga8,
        soz: () => (b().tamga8 ? '...' : 'KARAÇOR HAN: ...'),
        egitici: { gorus: 0, tamga: true, para: 5000,
          takim: [['korukiyesi', 45, ['korukufle', 'alev', 'kanat', 'basdondur']], ['kumejderi', 46, ['sarsinti', 'isirik', 'kayaat', 'sertles']], ['odkarsagi', 46, ['alev', 'korpence', 'isirik', 'kafa']],
            ['yelbegen', 47, ['sarsinti', 'golgepence', 'kayaat', 'gozdag']], ['alazkurt', 50, ['gunes', 'golgepence', 'isirik', 'alev']]],
          once: ['KARAÇOR HAN: Demek buraya kadar geldin. Ben bu oba\'nın tamga beyiyim. Hep öyleydim.',
            'KARAÇOR HAN: Ergenekon\'u, İdil\'i, Ötüken\'i, Kaşgar\'ı... Hepsini tek bir tümenin altında toplayacaktım.',
            'KARAÇOR HAN: Bütün boylar tek yumruk olsun, güç tek elde dursun! Sen ise her yere yoldaşınla yürüdün.',
            'KARAÇOR HAN: Bakalım yoldaş mı güçlü, tümen mi!'],
          yenilgi: 'KARAÇOR HAN: Hıh... Üçüncü kez.',
          kazaninca: async (w) => {
            D().tamgalar[7] = 'od'; b().tamga8 = true; b().karacor3 = true; SES.yakalandi();
            await G.soyle('KARAÇOR HAN: Kara kurdum bile seninkine yetmedi. Ben yoldaşlarımı hep emirle yürüttüm...');
            await G.soyle('KARAÇOR HAN: Sen ise onlarla birlikte yürüyorsun. Fark buymuş demek.');
            await G.soyle('KARAÇOR HAN: Al bu OD TAMGASI\'nı. Sekizinci tamga senin.');
            await G.soyle(`${D().ad}, OD TAMGASI'nı aldı!`);
            esyaEkle('og_sarsinti', 1); SES.esya();
            await G.soyle(`${D().ad}, ÖĞRETİ: YER SARSINTISI aldı!`);
            await G.soyle('KARAÇOR HAN: Kara Tümen bugün dağıldı. Ben de yola çıkıyorum. Kendi yoldaşımı yeniden tanımam lazım...');
            await G.soyle('KARAÇOR HAN: Kurultay\'a git. Sekiz tamgayı taşıyanı orada beklerler. Ve unutma... bir gün yine karşılaşacağız.');
            await G.karart(0.3); w.gizle('karacor3'); await G.ac(0.3);
            muzik('ic'); kaydet();
            await bolumSonu({ baslik: 'SEKİZİNCİ YOL SONU', s1: `${D().ad} OD TAMGASI'nı aldı`, s2: 've Kara Tümen dağıldı.', sonraki: 'Sırada Kurultay!', tamga: 8 });
          } } },
    ],
  },
});
