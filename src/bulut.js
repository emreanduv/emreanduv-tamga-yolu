/* Claude üzerinde açılan sürümde kaydın yedeği: tarayıcı hafızası bazı görünümlerde (uygulama içi pencere,
   yeni sürüm, temizlik) silinebildiği için kayıt, oyuncunun kendi özel alanına da (data/users/<id>/kayit) yazılır.
   Mağaza sürümlerinde (iOS, Android, masaüstü) bu yoktur; orada kayıt cihazdadır. */
let ref = null, bekleyen = null, yaziyor = false, zamanlayici = null;
const dinleyici = [];
export const bulutDegisince = (f) => dinleyici.push(f);

export async function bulutBaslat(anahtar) {
  try {
    if (!window.claude || !window.claude.use) return;
    const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
    if (!db || !user) return;
    const uid = await user.id();
    if (!uid) return;
    ref = db.doc(`data/users/${uid}/kayit`);
    const snap = await Promise.race([ref.get(), new Promise((_, r) => setTimeout(() => r(new Error('zaman aşımı')), 10000))]);
    const bulut = snap.exists ? snap.data() : null;
    let yerel = null;
    try { yerel = JSON.parse(localStorage.getItem(anahtar) || 'null'); } catch { /* */ }
    const yz = (yerel && yerel.kayitZamani) || 0;
    if (bulut && typeof bulut.json === 'string' && (bulut.zaman || 0) > yz) {
      localStorage.setItem(anahtar, bulut.json);
      for (const f of dinleyici) f();
    } else if (yerel && yz > ((bulut && bulut.zaman) || 0)) {
      bulutYaz(JSON.stringify(yerel), yz);
    }
  } catch { ref = null; }
}

// Bir seferde bir yazma; arka arkaya kayıtlar 2 sn içinde tek yazmada birleşir
export function bulutYaz(json, zaman) {
  if (!ref) return;
  bekleyen = { json, zaman };
  clearTimeout(zamanlayici);
  zamanlayici = setTimeout(gonder, 2000);
}
async function gonder() {
  if (yaziyor || !bekleyen || !ref) return;
  yaziyor = true;
  const b = bekleyen; bekleyen = null;
  try { await ref.set(b); } catch { /* sessizce: cihaz kaydı yerinde */ }
  yaziyor = false;
  if (bekleyen) gonder();
}
export async function bulutSil() {
  bekleyen = null; clearTimeout(zamanlayici);
  try { if (ref) await ref.delete(); } catch { /* */ }
}
