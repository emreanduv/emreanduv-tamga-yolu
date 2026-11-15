// Köprü: klasik dunya.js'in yerine. Açılış (baslik.js → Giris) bitince `new Dunya()` çağrılır; HD dünyası
// klasik kayıttaki (D().harita, x, y, yon) yerden başlar. Asıl dünya: ../akis.js.
export const W = { aktif: null };
let baslat = () => {};
export const dunyaBaslatinca = (f) => { baslat = f; };
export class Dunya { constructor() { baslat(); } }
