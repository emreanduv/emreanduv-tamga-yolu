
### Başka oyun ve marka adı yok (Emre'nin kuralı, 24 Aralık 2026; bütün oyun, uygulama ve projeler, mevcut ve yeni)
Oyun içi metin, mağaza metni, sürüm notu ve tanıtımda başka oyun ya da marka adı geçmez; ürünlerimizi kendi sözümüzle anlatırız. HUKUK 6. madde, Gelişim Defteri G167.
- Kural anahtar kelime, bildirim ve vitrin için de geçerlidir; spor kurumu ve lisanslı turnuva adlarını, karşılaştırma ve benzetmeleri de kapsar. Kurgu ad kullanılır (Yıldızlar Ligi, Kıta Ligi, Köprü Ligi, Kıta Federasyonu, Milletler Kupaları).
- **Denetim:** emreanduv/emreanduv-tamga-yolu `ortak/marka-denetimi.py <repo>` (liste `evren/YASAK-ADLAR.txt`); bulgu varsa çıkış 1, yayın öncesi kontrol bunu çalıştırır. Mağazaya yazılacak her sürüm notu önce `python3 ortak/marka-denetimi.py --metin "<not>"` ile sınanır. Gerçek veri (şirket rehberi, kanun metni, şehir adı) ve iç notlar repo kökündeki `.marka-izinli` dosyasında gerekçesiyle durur.
