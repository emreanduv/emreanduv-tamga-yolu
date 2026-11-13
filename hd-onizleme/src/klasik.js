// Klasik Tamga Yolu verisi (src/ değiştirilmez, yalnız okunur).
export { TIP, HAMLE, YARATIK, ESYA, etki, yeniYoldas, hesapla, xpSeviye, OZEL_TIP } from '../../src/veri.js';
import { HAMLE, YARATIK } from '../../src/veri.js';
import { cevir } from './dil.js';

export const yaratikAdi = (id) => cevir(YARATIK[id].ad);
export const hamleAdi = (id) => cevir(HAMLE[id].ad);
