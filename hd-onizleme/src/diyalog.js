// Diyalog kutusu: satır satır, A ile ilerler.
import { $ } from './durum.js';
import { SES } from '../../src/ses.js';

let kuyruk = null;
export const diyalogAcik = () => !!kuyruk;
export function soyle(satirlar) { return new Promise((r) => { kuyruk = { satirlar: [...satirlar], r }; ilerle(true); }); }
export function ilerle(ilk) {
  if (!kuyruk) return;
  if (ilk !== true) SES.tik(); // klasik: her sayfa geçişinde tık
  const s = kuyruk.satirlar.shift();
  if (s === undefined) { $('diyalog').style.display = 'none'; const r = kuyruk.r; kuyruk = null; r(); return; }
  $('diyalog').innerHTML = s; $('diyalog').style.display = 'block';
}
