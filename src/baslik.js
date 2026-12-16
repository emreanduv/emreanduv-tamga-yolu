// Başlık ekranı ve Dede Korkut'un açılış konuşması
import { G, GIRIS } from './motor.js';
import { GW, GH, yaz, ok, kalip, kisiKalip } from './grafik.js';
import { D, kayitVar, yukle, yeniOyun } from './durum.js';
import { YARATIK } from './veri.js';
import { SES, muzik, vox } from './ses.js';
import { Dunya } from './dunya.js';
import { nasilOynanir } from './rehber.js';
import { tamAlinabilir, tamSurumEkrani, sessizKontrol } from './tamsurum.js';
import * as C from './cizimler.js';

export class Baslik {
  constructor() {
    this.opak = true; this.t = 0; this.i = 0;
    this.secenekKur();
    this.yildiz = Array.from({ length: 40 }, () => [Math.random() * GW, Math.random() * 120, Math.random()]);
    this.mesgul = false;
    muzik('baslik');
    sessizKontrol();
  }
  secenekKur() {
    this.kayitli = kayitVar();
    this.secenek = this.kayitli ? ['DEVAM', 'YENİ OYUN', 'NASIL OYNANIR'] : ['YENİ OYUN', 'NASIL OYNANIR'];
    if (tamAlinabilir()) this.secenek.push('TAM SÜRÜM');
    this.i = 0;
  }
  guncelle() {
    if (!this.kayitli && !this.mesgul && (this.t & 31) === 0 && kayitVar()) this.secenekKur();
    this.t++;
    if (this.mesgul || this.t < 20) return;
    if (GIRIS.basildi.yukari || GIRIS.basildi.asagi) { this.i = (this.i + (GIRIS.basildi.yukari ? this.secenek.length - 1 : 1)) % this.secenek.length; SES.tik(); }
    if (GIRIS.basildi.a || GIRIS.basildi.start) {
      SES.tik(); SES.uyandir();
      this.mesgul = true;
      const s = this.secenek[this.i];
      (async () => {
        if (s === 'NASIL OYNANIR') { await nasilOynanir(); this.mesgul = false; return; }
        if (s === 'TAM SÜRÜM') { await tamSurumEkrani(); this.secenekKur(); this.mesgul = false; return; }
        if (s === 'DEVAM') { yukle(); await G.karart(0.08); G.degistir(new Dunya()); await G.ac(0.08); setTimeout(() => vox('basla'), 1200); return; }
        if (kayitVar()) {
          const c = await G.sor('Yeni oyun başlarsa eski kayıt silinir. Emin misin?', ['EVET', 'HAYIR']);
          if (c !== 0) { this.mesgul = false; return; }
        }
        await G.karart(0.08); G.degistir(new Giris()); await G.ac(0.08);
      })();
    }
  }
  ciz(ctx) {
    ctx.fillStyle = '#120d08'; ctx.fillRect(0, 0, GW, GH);
    // gece göğü ve dağlar
    const g = ctx.createLinearGradient(0, 0, 0, 140); g.addColorStop(0, '#0b1a33'); g.addColorStop(1, '#3a2a4a');
    ctx.fillStyle = g; ctx.fillRect(0, 0, GW, 140);
    for (const [x, y, p] of this.yildiz) { ctx.fillStyle = (this.t / 20 + p * 10) % 3 < 1.5 ? '#f6d37a' : '#f3e6c8'; ctx.fillRect(x, y, 1, 1); }
    ctx.fillStyle = '#f3e6c8'; ctx.beginPath(); ctx.arc(196, 30, 10, 0, 7); ctx.fill();
    ctx.fillStyle = '#0b1a33'; ctx.beginPath(); ctx.arc(200, 27, 9, 0, 7); ctx.fill();
    ctx.fillStyle = '#2a1e30'; ctx.beginPath(); ctx.moveTo(0, 140);
    for (let x = 0; x <= GW; x += 20) ctx.lineTo(x, 100 + Math.sin(x * 0.05) * 14 + Math.cos(x * 0.13) * 8);
    ctx.lineTo(GW, 140); ctx.fill();
    ctx.fillStyle = '#3b2614'; ctx.fillRect(0, 140, GW, 84);
    ctx.fillStyle = '#4e6a2a'; ctx.fillRect(0, 138, GW, 4);
    // başlık
    const sal = Math.sin(this.t / 30) * 2;
    yaz(ctx, 'TAMGA', GW / 2 + 2, 30 + sal + 2, '#1a120a', 24, 'center');
    yaz(ctx, 'TAMGA', GW / 2, 30 + sal, '#e0a83a', 24, 'center');
    yaz(ctx, 'YOLU', GW / 2 + 2, 58 + sal + 2, '#1a120a', 16, 'center');
    yaz(ctx, 'YOLU', GW / 2, 58 + sal, '#f6d37a', 16, 'center');
    ctx.drawImage(kalip('tamga', C.TAMGA), GW / 2 - 7, 80, 14, 14);
    // kahraman ve yoldaşlar
    const kurt = kalip('y_bozboru', YARATIK.bozboru.c, null, true), at = kalip('y_aktay', YARATIK.aktay.c, YARATIK.aktay.r), ars = kalip('y_atmaca', YARATIK.atmaca.c);
    const z = (this.t >> 4) % 2;
    ctx.drawImage(kurt, 46, 136 - kurt.height * 2 - z, kurt.width * 2, kurt.height * 2);
    const tm = kisiKalip('temur', 'asagi');
    ctx.drawImage(tm, GW / 2 - 12, 104, tm.width * 2, tm.height * 2);
    ctx.drawImage(at, 150, 136 - at.height * 2 - (1 - z), at.width * 2, at.height * 2);
    ctx.drawImage(ars, 80, 136 - ars.height * 2 - (1 - z), ars.width * 2, ars.height * 2);
    // menü
    const ara = this.secenek.length > 3 ? 13 : 16, y0 = this.secenek.length > 3 ? 147 : 150;
    this.secenek.forEach((s, i) => yaz(ctx, s, GW / 2 - 50, y0 + i * ara, '#f3e6c8'));
    if ((this.t >> 4) % 2 || this.mesgul) ok(ctx, GW / 2 - 62, y0 + this.i * ara, '#e0a83a');
    yaz(ctx, 'Bir Mr. Anduv! yapımıdır.', GW / 2, 206, '#e0a83a', 7, 'center');
  }
}

// Dede Korkut'un karşılaması
class Giris {
  constructor() {
    this.opak = true; this.goster = 'korkut'; this.t = 0;
    yeniOyun();
    muzik('ic');
  }
  gir() { this.akis(); }
  guncelle() { this.t++; }
  async akis() {
    await G.bekle(30); vox('basla');
    await G.soyle('Selam olsun, yolcu! Ben Dede Korkut. Ozanların ozanı, obaların aksakalıyım.');
    await G.soyle('Bu diyarda yerde, suda, ormanda, gökte yaşayan bir sürü yaratık var.');
    this.goster = 'yoldas';
    await G.soyle('Kimi insanla dost olur, yolunu paylaşır. Biz onlara YOLDAŞ deriz.');
    await G.soyle('Yiğitler yoldaşlarıyla diyar diyar gezer, sekiz TAMGA\'yı toplamaya çalışır.');
    this.goster = 'secim';
    let c;
    for (;;) {
      c = await G.sor('Peki sen kimsin?', ['TEMÜR', 'AYBİKE']);
      this.secim = c;
      const e = await G.sor(`Demek sen ${c ? 'AYBİKE' : 'TEMÜR'}sin. Doğru mu?`, ['EVET', 'HAYIR']);
      if (e === 0) break;
    }
    const d = D();
    d.ad = c ? 'AYBİKE' : 'TEMÜR'; d.kisi = c ? 'aybike' : 'temur';
    this.goster = 'tarhan';
    await G.soyle('Bu da torunum TARHAN. Küçüklüğünden beri seninle yarışır durur.');
    this.goster = 'oyuncu';
    await G.soyle(`${d.ad}! Senin destanın şimdi başlıyor. Yolun açık, tamgan bol olsun!`);
    d.harita = 'yurtIc'; d.x = 3; d.y = 4; d.yon = 'asagi';
    d.donus = { harita: 'akOba', x: 4, y: 7, yon: 'asagi' };
    d.sonOcak = { harita: 'yurtIc', x: 3, y: 5, donus: d.donus };
    await G.karart(0.05);
    G.degistir(new Dunya());
    await G.ac(0.05);
  }
  ciz(ctx) {
    ctx.fillStyle = '#f3ead2'; ctx.fillRect(0, 0, GW, GH);
    let im;
    if (this.goster === 'korkut') im = kisiKalip('korkut', 'asagi');
    else if (this.goster === 'yoldas') {
      const a = kalip('y_bozboru', YARATIK.bozboru.c), b = kalip('y_aktay', YARATIK.aktay.c, YARATIK.aktay.r, true), c = kalip('y_atmaca', YARATIK.atmaca.c);
      ctx.drawImage(a, 14, 120 - a.height * 4, a.width * 4, a.height * 4);
      ctx.drawImage(c, 92, 120 - c.height * 4, c.width * 4, c.height * 4);
      ctx.drawImage(b, 170, 120 - b.height * 3, b.width * 3, b.height * 3);
      return;
    } else if (this.goster === 'secim') {
      const a = kisiKalip('temur', 'asagi'), b = kisiKalip('aybike', 'asagi');
      ctx.globalAlpha = this.secim === 1 ? 0.4 : 1; ctx.drawImage(a, 52, 40, a.width * 5, a.height * 5);
      ctx.globalAlpha = this.secim === 0 ? 0.4 : 1; ctx.drawImage(b, 132, 40, b.width * 5, b.height * 5);
      ctx.globalAlpha = 1;
      return;
    } else if (this.goster === 'tarhan') im = kisiKalip('tarhan', 'asagi');
    else im = kisiKalip(D().kisi, 'asagi');
    ctx.drawImage(im, GW / 2 - im.width * 3, 30, im.width * 6, im.height * 6);
  }
}
