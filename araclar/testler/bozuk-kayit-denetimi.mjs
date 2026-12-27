// Bozuk kayıt denetimi: açılamayan kayıt varken DEVAM çıkmaz; YENİ OYUN bozuk kaydın kopyasını "·eski" adıyla saklar ve söyler;
// daha yeni sürümün kaydının üstüne hiç yazılmaz; boş (null) bölüm ve harita dışı yer onarılır.
// Kullanım: node araclar/testler/bozuk-kayit-denetimi.mjs
const depo = new Map(); let dolu = false;
globalThis.localStorage = { getItem: (k) => (depo.has(k) ? depo.get(k) : null), setItem: (k, v) => { if (dolu) throw new Error('dolu'); depo.set(k, String(v)); }, removeItem: (k) => depo.delete(k) };
globalThis.window = globalThis;
const S = await import('../../src/durum.js');
S.haritaBildir({ yurtIc: { karo: Array(8).fill('zzzzzzzz') }, akOba: { karo: Array(20).fill('....................') } });
const A = S.ANAHTAR, ESKI = A + '·eski'; let kotu = 0;
const bak = (ad, ok) => { console.log(ok ? '✓' : '✗', ad); if (!ok) kotu++; };
const izin = async (cevap = 0) => { const y = { soyle: [], sor: [] }; y.sonuc = await S.yeniOyunIzni({ soyle: async (m) => { y.soyle.push(m); }, sor: async (m) => { y.sor.push(m); return cevap; } }); return y; };
const temel = { ...S.yeniDurum(), akce: 777, takim: [{ id: 'bozboru', lv: 5, hamle: [{ id: 'tirmala', pp: 3 }] }] };
const yap = (d) => JSON.stringify({ ...temel, ...d }), saglam = yap({});
bak('kayıt yokken: DEVAM yok, yeni oyun sorusuz', !S.kayitVar() && !S.yukle() && (await izin()).sonuc === true);

const bozuk = { 'yarım kalmış yazı': saglam.slice(0, 60), 'boş nesne': '{}', 'null': 'null', 'sayı': '5', 'takım yok': '{"akce":5,"takim":null}', 'ağıl bozuk': yap({ agil: 3 }), 'takımda boş yer': yap({ takim: [null] }), 'seviyesiz yoldaş': yap({ takim: [{ id: 'bozboru', hamle: [] }] }), 'bayrak sayı': yap({ bayrak: 4 }), 'haritasız': yap({ harita: 7 }) };
for (const [ad, k] of Object.entries(bozuk)) {
  depo.clear(); depo.set(A, k); const once = JSON.stringify(S.D());
  const ilk = S.kayitHali() === 'bozuk' && !S.kayitVar() && !S.yukle() && JSON.stringify(S.D()) === once;
  const i = await izin();
  bak(`${ad}: DEVAM yok; kopyası saklanır, söylenir, oyun başlar`, ilk && i.sonuc && i.soyle.length === 1 && !i.sor.length && depo.get(ESKI) === k && depo.get(A) === k);
}
depo.clear(); depo.set(ESKI, saglam); depo.set(A, '{}'); await izin();
bak('açılabilen yedek ezilmez, boş yere yazılır', depo.get(ESKI) === saglam && depo.get(ESKI + '2') === '{}');
depo.set(ESKI + '3', saglam); depo.set(A, '[]'); await izin();
bak('yerler doluysa bozuk yedeğin yerine yazılır', depo.get(ESKI) === saglam && depo.get(ESKI + '2') === '[]' && depo.get(ESKI + '3') === saglam);
depo.set(ESKI + '2', saglam); depo.set(A, '{}'); const dl = await izin(1);
bak('üç yer de sağlam yedekse hiçbiri ezilmez, sorulur', dl.sor.length === 1 && !dl.sonuc && ['', '2', '3'].every((n) => depo.get(ESKI + n) === saglam));
depo.clear(); depo.set(A, '{}'); dolu = true; const y = await izin(1); dolu = false;
bak('kopya saklanamazsa silme sorusu çıkar, HAYIR başlatmaz', y.sor.length === 1 && y.sonuc === false && depo.get(A) === '{}');

const yeni = { 'biçim numarası büyük': yap({ bicim: 99, takim: 'baska' }), 'bilinmeyen yoldaş': yap({ takim: [{ id: 'yokboyle', lv: 5, hamle: [] }] }), 'bilinmeyen hamle': yap({ takim: [{ id: 'bozboru', lv: 5, hamle: [{ id: 'yok', pp: 1 }] }] }), 'bilinmeyen eşya': yap({ heybe: { yok: 1 } }), 'bilinmeyen harita': yap({ harita: 'yokOba' }), 'ocak bilinmeyen haritada': yap({ sonOcak: { harita: 'yokOba', x: 1, y: 1 } }) };
for (const [ad, k] of Object.entries(yeni)) {
  depo.clear(); depo.set(A, k); const i = await izin();
  bak(`${ad}: DEVAM yok; "güncelle" denir, hiçbir şey yazılmaz`, S.kayitHali() === 'yeni' && !S.kayitVar() && i.sonuc === false && /güncelle/.test(i.soyle[0]) && depo.size === 1 && depo.get(A) === k);
}
const onar = { 'boş bayrak': { bayrak: null }, 'boş heybe, ağıl, ocak': { heybe: null, agil: null, sonOcak: null }, 'boş bitig': { bitig: {} }, 'harita dışı yer': { harita: 'akOba', x: 400, y: 3 }, 'yersiz': { x: null, y: null }, 'yönsüz': { yon: 'yok' }, 'eski sürümün kaydı (biçimsiz)': { bicim: undefined } };
for (const [ad, d] of Object.entries(onar)) {
  depo.clear(); depo.set(A, yap(d)); const ok = S.kayitVar() && S.yukle(), e = S.D();
  bak(`${ad}: DEVAM açılır`, ok && e.akce === 777 && e.takim.length === 1 && e.bayrak && e.heybe && e.agil && e.bitig.gorulen && e.bitig.yakalanan && e.sonOcak.harita === 'yurtIc' && (ad !== 'harita dışı yer' || e.harita === 'yurtIc') && Number.isInteger(e.x) && e.yon === 'asagi' && e.bicim === 1);
}
depo.clear(); depo.set(A, saglam); let i = await izin(1);
bak('sağlam kayıt: DEVAM var; YENİ OYUN sorar, HAYIR başlatmaz', S.kayitVar() && i.sor.length === 1 && i.sonuc === false && (await izin(0)).sonuc === true && depo.size === 1);
bak('oyunun kendi yazdığı kayıt açılır', S.yukle() && S.kaydet() && S.kayitVar() && S.yukle() && S.D().akce === 777);
// eşitleme penceresi
const oz = (k, dil = 'tr') => S.kayitOzeti({ [A]: k, baska: 'x' }, dil), ileri = yap({ tamgalar: [1, 2], bitig: { gorulen: {}, yakalanan: { bozboru: true } } });
bak('özet: bozuk < sağlam < ilerideki < daha yeni sürümün', Object.values(bozuk).every((b) => oz(b).puan < oz(saglam).puan) && oz(saglam).puan < oz(ileri).puan && Object.values(yeni).every((y) => oz(y).puan > oz(ileri).puan));
bak('özet: iki dilde yazar, kayıt yoksa boş', oz(ileri).metin === 'Tamga: 2 · Yoldaş: 1' && oz(ileri, 'en').metin === 'Tamgas: 2 · Companions: 1' && oz('{}').metin === 'Açılamıyor' && oz('{}', 'en').metin === 'Cannot be opened' && S.kayitOzeti({}, 'tr') === null);
console.log(kotu ? `KALDI (${kotu})` : 'GEÇTİ'); process.exit(kotu ? 1 : 0);
