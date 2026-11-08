# Tamga Yolu

Bir Mr. Anduv! yapımıdır.

Kurt Yolu'nun dünyasında geçen, karo karo yürünen, yoldaş toplanan ve tamga kazanılan bir yol oyunu.
Kahraman (Temür ya da Aybike) Dede Korkut'tan bir yoldaş seçer: kurt yavrusu **Bozbörü** (Gök), arslan yavrusu **Arslancık** (Od) ya da tay **Aktay** (Yel). Gök yeli yönetir, yel odu söndürür, od göğü tutuşturur; Tarhan hep seninkine üstün olanı alır.
Seçtiği yoldaş haritada peşinden gelir; konuşunca hâlini anlatır.

## Çalıştırma
```bash
npm install
npm run dev      # tarayıcıda oyna
npm run build    # dist/index.html: tek dosya, her şey içinde
```
Kontroller: oklar/WASD, A = Z/Boşluk, B = X (basılı tutunca koşar), Menü = Enter. Oyun kolu ve dokunmatik tuşlar da çalışır.

## Klasörler
```
src/
  main.js      açılış
  motor.js     döngü, giriş (klavye/dokunma/oyun kolu), sahne yığını, diyalog ve seçim kutuları
  grafik.js    karolar, binalar (yurt, otağ, Darüşşifa, bedesten, tamga otağı), kişiler, yazı
  cizimler.js  Kurt Yolu ile ortak piksel çizimler
  veri.js      9 tip, 51 hamle, 42 yaratık, eşyalar
  savas.js     sıra tabanlı dövüş, kementle yakalama, deneyim, yeni hamle, dönüşüm
  dunya.js     harita: yürüme, peşinden gelen yoldaş, eğiticiler, uzun ot, basamaktan atlama
  haritalar.js haritalar ve hikâye
  menuler.js   menü, yoldaşlar, özet, heybe, Bitig, yiğit kartı, bedesten
  baslik.js    başlık ve Dede Korkut'un karşılaması
  ses.js       çip sesleri ve ezgiler (hepsi kodla)
araclar/       otomatik doğrulama ve oynanış testleri (Playwright)
```

## 1. bölüm
Ak Oba → Dede Korkut'un otağı (yoldaş seçimi, Tarhan ile ilk savaş, Bitig ve kement) →
Kayın Yolu (uzun ot, 2 eğitici, eşyalar) → Söğüt Obası (Darüşşifa, bedesten, evler) →
Basat'ın Tamga Otağı (YER TAMGASI) → Kızılkaya Yolu (Tarhan ile ikinci savaş, Kara Tümen) → bölüm sonu.

## Sırada
- Ergenekon mağarası ve 2. tamga, ağıldan yoldaş alma, takma ad
- Capacitor ile iOS / Android paketleri (Kurt Yolu'ndaki kurulumla aynı), Steam ve Quest için masaüstü/VR kabuğu
