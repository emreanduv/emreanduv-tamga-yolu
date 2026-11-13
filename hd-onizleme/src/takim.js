// Oyuncunun takımı ve heybesi (önizlemede bellekte; kayıt 5. adımda).
import { yeniYoldas, hesapla, HAMLE } from './klasik.js';

export const takim = [yeniYoldas('bozboru', 11)];
export const heybe = { kement: 5, ot: 3 };

// Dede Korkut'un kopuzu: bütün yoldaşlar dinçleşir, PP'ler dolar.
export function takimIyilestir() {
  for (const m of takim) { hesapla(m); m.can = m.maxCan; m.durum = null; m.sersem = 0; m.hamle.forEach((h) => { h.pp = HAMLE[h.id].pp; }); }
}
