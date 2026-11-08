// Sonraki çağların kişileri: Karahanlı ve Selçuklu bölgeleri yapılınca oralara yerleşecekler.
// (1. bölüm İslam öncesi bozkırda geçtiği için şimdilik haritada yoklar.)
import { G } from './motor.js';
import { D, kaydet, esyaEkle } from './durum.js';
import { SES } from './ses.js';
const b = () => D().bayrak;
export const SONRAKI_KISILER = [
      { id: 'hoca', kisi: 'hoca', ad: 'HOCA', x: 13, y: 14, yon: 'asagi', konus: async () => {
        if (!b().hocaKement) {
          await G.soyle('HOCA: Gel evlat gel! Bir gün göle maya çalıyordum. Görenler "Ya tutmazsa?" dediler.');
          await G.soyle('HOCA: Ben de "Ya tutarsa!" dedim. Kementini de öyle at. Ya tutarsa!');
          esyaEkle('kement', 3); b().hocaKement = true; SES.esya();
          await G.soyle(`${D().ad}, 3 KEMENT aldı!`); kaydet(); return;
        }
        const l = [
          'HOCA: Eşeğe ters bindim diye gülerler. Ben hem gittiğim yolu görürüm, hem geldiğim yolu unutmam!',
          'HOCA: Komşuya kazan verdim, yanında küçük bir kazanla geri getirdi. Yoldaşına iyi bakarsan sana fazlasıyla döner!',
          'HOCA: Düğüne eski kaftanla gittim, kimse yüzüme bakmadı. Kürkle gittim, baş köşeye oturttular. Ye kürküm ye! Yoldaşlar ise kürke değil yüreğe bakar.',
          'HOCA: Kazan ölürse ölür evlat! Ama yoldaşın bayılırsa Darüşşifa\'ya koş.',
        ];
        await G.soyle(l[Math.floor(Math.random() * l.length)]);
      } },
      { id: 'hocaesek', kisi: 'y:esek', x: 14, y: 14, yon: 'sol', sabitYon: true, konus: async () => { SES.anirma(); await G.soyle('Hoca\'nın eşeği sana ters ters baktı ve anırdı! Aİİİ-AAA!'); } },
      { id: 'dervis', kisi: 'dervis', x: 16, y: 8, yon: 'asagi', konus: async () => {
        if (!b().dervisTutsu) {
          await G.soyle('DERVİŞ: Yolda olan yorulmaz evlat. Yoldaşını incitmeyen hiç yalnız kalmaz.');
          await G.soyle('DERVİŞ: Al şu ardıç tütsülerini. Uyuyan uyanır, zehirlenen ferahlar.');
          esyaEkle('tutsu', 2); b().dervisTutsu = true; SES.esya();
          await G.soyle(`${D().ad}, 2 ARDIÇ TÜTSÜSÜ aldı!`); kaydet();
        } else await G.soyle('DERVİŞ: Ağacın meyvesi dalındadır, yiğidin meyvesi yoldaşındadır.');
      } },
      { id: 'ahi', kisi: 'ahi', x: 5, y: 4, yon: 'asagi', konus: async () => {
        if (!b().ahiSu) {
          await G.soyle('AHİ USTA: Elin açık, kapın açık, sofran açık olsun. Bu üçünü tutan yiğit hiçbir yolda aç kalmaz.');
          await G.soyle('AHİ USTA: Kara Tümen\'e karşı yola çıkanı eli boş göndermeyiz. Al bunu.');
          esyaEkle('dirilt', 1); b().ahiSu = true; SES.esya();
          await G.soyle(`${D().ad}, DİRİLİK SUYU aldı!`); kaydet();
        } else await G.soyle('AHİ USTA: Dilin, elin, belin doğru olsun. Gerisi kendiliğinden gelir.');
      } },
];
