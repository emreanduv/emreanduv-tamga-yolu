// Köprü: klasik menuler.js'in yerine. Pazar (bedesten) klasik akışla ve klasik cümlelerle, HD menüsünde.
// Ağıl ve başlat menüsü sonraki adımlarda; şimdilik kısa bir not.
import { G } from './motor.js';
import { D, esyaEkle, esyaKullan } from '../../../src/durum.js';
import { ESYA } from '../../../src/veri.js';
import { SES } from '../../../src/ses.js';

async function adetSec(enCok, fiyat) {
  if (enCok <= 0) return 0;
  const s = [1, 5, 10, 25, 99].filter((n) => n <= enCok);
  const i = await G.secim([...s.map((n) => `×${n}  ${n * fiyat}`), 'VAZGEÇ']);
  return i < s.length ? s[i] : 0;
}
export async function bedesten(mallar) {
  const d = D();
  for (;;) {
    const c = await G.sor('Hoş geldin yiğit! Ne alırsın?', ['AL', 'SAT', 'ÇIK']);
    if (c === 2) { await G.soyle('Yine bekleriz! Yolun açık olsun.'); return; }
    if (c === 0) {
      for (;;) {
        const i = await G.secim([...mallar.map((m) => `${ESYA[m].ad} ${ESYA[m].fiyat}`), 'VAZGEÇ']);
        if (i >= mallar.length) break;
        const id = mallar[i];
        const n = await adetSec(Math.floor(d.akce / ESYA[id].fiyat), ESYA[id].fiyat);
        if (n <= 0) { if (d.akce < ESYA[id].fiyat) await G.soyle('Akçen yetmiyor!'); continue; }
        const e = await G.sor(`${n} ${ESYA[id].ad}, ${n * ESYA[id].fiyat} akçe tutar. Olur mu?`, ['EVET', 'HAYIR']);
        if (e === 0) { d.akce -= n * ESYA[id].fiyat; esyaEkle(id, n); SES.esya(); await G.soyle('Al bakalım, hayrını gör!'); }
      }
    } else {
      const ids = Object.keys(d.heybe).filter((k) => !ESYA[k].anahtar);
      if (!ids.length) { await G.soyle('Satacak bir şeyin yok.'); continue; }
      const i = await G.secim([...ids.map((k) => `${ESYA[k].ad} ×${d.heybe[k]}`), 'VAZGEÇ']);
      if (i >= ids.length) continue;
      const id = ids[i], f = Math.floor(ESYA[id].fiyat / 2);
      const n = await adetSec(d.heybe[id], f);
      if (n <= 0) continue;
      const e = await G.sor(`${n * f} akçe veririm. Olur mu?`, ['EVET', 'HAYIR']);
      if (e === 0) { d.akce += n * f; for (let k = 0; k < n; k++) esyaKullan(id); SES.esya(); }
    }
  }
}
export async function agil() { await G.soyle('AĞIL'); }
export async function startMenu() {}
export async function takimSec() { return null; }
export async function heybeAc() { return null; }
export function bitigAc() {}
export function siradakiHedef() { return ''; }
export function kucukIkon() {}
export function ozet() {}
