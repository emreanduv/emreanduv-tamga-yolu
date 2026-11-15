// Vite eklentisi: klasik oyunun hikâye dosyalarını (src/haritalar.js, acilis.js, bolum*.js, baslik.js) HD'de
// olduğu gibi çalıştırır. Klasik dosyaların piksel ekran motoruna yaptığı çağrılar (motor.js → G.soyle, G.sor,
// G.karart…; savas.js; menuler.js; rehber.js; dunya.js; bulut.js) derleme anında HD'nin köprü dosyalarına
// (hd-onizleme/src/kopru/) yönlendirilir. Diyaloglar, tetikler, eğiticiler ve bayraklar klasik koddan gelir;
// klasik src/ değişmez (yalnız baslik.js'teki açılış sınıfı Giris'e derlemede `export` eklenir).
import { resolve, dirname } from 'node:path';

const KOPRU = { 'motor.js': 'motor.js', 'savas.js': 'savas.js', 'menuler.js': 'menuler.js', 'rehber.js': 'rehber.js', 'dunya.js': 'dunya.js', 'bulut.js': 'bulut.js' };

export default function klasikKopru() {
  const src = resolve(import.meta.dirname, '../../src');
  const kopru = resolve(import.meta.dirname, '../src/kopru');
  return {
    name: 'klasik-kopru',
    enforce: 'pre',
    resolveId(kaynak, ithal) {
      if (!ithal || !kaynak.startsWith('./')) return null;
      const yol = resolve(dirname(ithal.split('?')[0]), kaynak);
      if (dirname(yol) !== src) return null;
      const ad = yol.slice(src.length + 1);
      return KOPRU[ad] ? resolve(kopru, KOPRU[ad]) : null;
    },
    transform(kod, id) {
      if (id === resolve(src, 'baslik.js')) return kod + '\nexport { Giris };\n';
      return null;
    },
  };
}
