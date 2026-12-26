// Açılışın ilk ekranı: dil seçimi (her açılışta sorulur; son seçim imleçte hazır bekler)
import { G, GIRIS } from './motor.js';
import { GW, GH, yaz, ok, kalip } from './grafik.js';
import { SES } from './ses.js';
import { dilAl, dilAyarla } from './dil.js';
import { Baslik } from './baslik.js';
import * as C from './cizimler.js';

const DILLER = [['tr', 'TÜRKÇE'], ['en', 'ENGLISH']];

export class DilSecimi {
  constructor() {
    this.opak = true; this.tamEkran = true; this.t = 0;   // dik telefonda uzayan görüşün ortasına yerleşir
    this.i = 0;   // Emre'nin kuralı: dil ekranında Türkçe öne seçili
    this.bitti = false;
  }
  guncelle() {
    this.t++;
    if (this.bitti || this.t < 10) return;
    if (GIRIS.basildi.yukari || GIRIS.basildi.asagi) { this.i = (this.i + 1) % DILLER.length; SES.tik(); }
    if (GIRIS.basildi.a || GIRIS.basildi.start) {
      this.bitti = true; SES.tik(); SES.uyandir();
      dilAyarla(DILLER[this.i][0]);
      (async () => { await G.karart(0.08); G.degistir(new Baslik()); await G.ac(0.08); })();
    }
  }
  ciz(ctx) {
    ctx.fillStyle = '#120d08'; ctx.fillRect(0, 0, GW, GH);
    const u = Math.round((GH - 224) / 2);
    ctx.drawImage(kalip('tamga', C.TAMGA), GW / 2 - 14, 34 + u, 28, 28);
    yaz(ctx, 'DİL', GW / 2, 80 + u, '#e0a83a', 10, 'center');
    yaz(ctx, 'LANGUAGE', GW / 2, 96 + u, '#e0a83a', 8, 'center');
    DILLER.forEach(([, ad], i) => yaz(ctx, ad, GW / 2 - 30, 128 + u + i * 20, i === this.i ? '#f6d37a' : '#f3e6c8', 8));
    if ((this.t >> 4) % 2 || this.bitti) ok(ctx, GW / 2 - 42, 128 + u + this.i * 20, '#e0a83a');
    yaz(ctx, 'Bir Mr. Anduv! yapımıdır.', GW / 2, GH - 22, '#8a7a5a', 6, 'center');
  }
}
