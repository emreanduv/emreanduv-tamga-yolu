// Bozuk kayıt denetimi: açılamayan kayıt varken başlıkta DEVAM çıkmaz (kayitVar yanlış), sağlam kayıtta çıkar ve açılır.
// Kullanım: node araclar/testler/bozuk-kayit-denetimi.mjs
const depo = new Map();
globalThis.localStorage = { getItem: (k) => (depo.has(k) ? depo.get(k) : null), setItem: (k, v) => depo.set(k, String(v)), removeItem: (k) => depo.delete(k) };
globalThis.window = globalThis;
const S = await import('../../src/durum.js');
let kotu = 0;
const bak = (ad, ok) => { console.log(ok ? '✓' : '✗', ad); if (!ok) kotu++; };
const saglam = JSON.stringify({ ...S.yeniDurum(), akce: 777, takim: [{ id: 'bozboru', lv: 5, hamle: [] }] });
const bozuk = { 'yarım kalmış yazı': saglam.slice(0, 60), 'boş nesne': '{}', 'null': 'null', 'sayı': '5', 'takım yok': '{"akce":5,"takim":null}', 'bilinmeyen yoldaş': saglam.replace('bozboru', 'yokboyle'), 'ağıl bozuk': saglam.replace('"agil":[]', '"agil":3') };
bak('kayıt yokken yok', !S.kayitVar() && !S.yukle());
for (const [ad, k] of Object.entries(bozuk)) {
  depo.set(S.ANAHTAR, k); const once = JSON.stringify(S.D());
  bak(`${ad}: DEVAM yok, açılmaz, bellekteki oyun değişmez, kayıt silinmez`, !S.kayitVar() && !S.yukle() && JSON.stringify(S.D()) === once && depo.get(S.ANAHTAR) === k);
}
depo.set(S.ANAHTAR, saglam);
bak('sağlam kayıt: DEVAM var ve açılır', S.kayitVar() && S.yukle() && S.D().akce === 777 && S.D().takim[0].maxCan > 0);
bak('oyunun kendi yazdığı kayıt açılır', S.kaydet() && S.kayitVar() && S.yukle());
depo.delete(S.ANAHTAR); bak('silinince yine yok', !S.kayitVar());
console.log(kotu ? `KALDI (${kotu})` : 'GEÇTİ'); process.exit(kotu ? 1 : 0);
