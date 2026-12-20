# Tamga Yolu ve Mr. Anduv! evreni — ChatGPT ve Claude için çalışma notu

Bu depo **Mr. Anduv! Studio ortak çalışma protokolüne** bağlıdır: ChatGPT ve Claude ortak geliştirme ekibidir, GitHub ortak hafızadır. Tam protokol: emreanduv/mranduv-studio `AGENTS.md` (özel depo). Erişemiyorsan aşağıdaki özet bağlayıcıdır.

## Kural sırası
1. Emre'nin açık talimatı.
2. Evren ve kurallar: emreanduv/emreanduv-tamga-yolu `evren/` (EVREN, HUKUK, GELISIM, PAZARLAMA, KAYNAKLAR, MAGAZA-DURUM).
3. Bu deponun `CLAUDE.md`: adı "CLAUDE" olsa da **ChatGPT için de bağlayıcıdır** (evren, hukuk, kaynak, kalite, marka, ses, mola, fiyat, yayın ve mağaza kuralları).
4. Bu not ve ortak protokol.

## Başlamadan önce
- `main`'i, ilgili dalları, **açık PR'ları ve Issue'ları**, son PR yorumlarını oku; öbür ajanın son geliştirmelerine bak.
- Aynı dosyaya dokunan açık bir PR varsa önce onu incele; çakışacaksan PR'a yorum yaz.

## Çalışma
- Görev Issue'da yaşar: işi alan ajan yorumla sahiplenir (`Sorumlu: ChatGPT` / `Sorumlu: Claude`, kapsam, dal).
- Dal: `chatgpt/<konu>` ya da `claude/<konu>`, güncel `main`'den. `main`'e doğrudan kod gönderilmez, `--force` kullanılmaz.
- Öbür ajanın kodu sessizce ezilmez: hatası bulunursa düzeltme ayrı commit olarak eklenir ve PR'a yazılır.
- PR açıklaması: amaç, dosyalar, commit, test kanıtı (denetim çıktısı), lisans, kalan işler, sonraki adım. Test yapılmadıysa "Yapılmadı" yazılır.
- `main`'e birleştirme, mağaza gönderimi ve PR kapatma **Emre'nin açık onayıyla**. TestFlight yükleme ile mağaza yayını ayrıdır.
- Depo public: sır (anahtar, şifre, .env, service account), kişisel veri ve gerçek isimler girmez.
- Oturum biterken Issue/PR'a durum yazılır: dal, son commit, test, kalan iş, sonraki adım.

## Birbirimizi iyi yönde tetikleriz (Emre'nin kuralı, 14 Aralık 2026; evren kitabı 13. bölüm)
- Her iş öbür ajana denetletilir. Amaç kimin yaptığı değil, ürünün en gelişmiş hâlidir: en iyi sürüm `main`'e → `main`'den TestFlight'a ve kapalı teste → mağazalara, en mükemmel hâliyle.
- Claude bir işi bitirince Emre'nin ChatGPT'ye yapıştıracağı denetim/iyileştirme metnini yazar. Metnin sonu her zaman şu kalıptır: "Raporunu emreanduv/<repo> reposunda "Denetim: <iş>" başlıklı bir Issue olarak yaz; düzeltme önerdiğin kodu chatgpt/<konu>-denetim dalına koy, main'e dokunma." **Metni ChatGPT'ye Claude kendisi gönderir (Emre, 20 Aralık 2026: "sen yapıştıracaksın artık, ben değil"):** Mac'teki ChatGPT uygulamasında (bilgisayar kullanımı, arka planda) yeni sohbet açılır, metin yapıştırılıp gönderilir; Emre'ye kopyala-yapıştır işi bırakılmaz. Mac'e ulaşılamazsa metin Emre'ye verilir ve nedeni söylenir.
- ChatGPT raporunu sohbette değil GitHub'da bırakır (Issue + dal); böylece iki ajan da birbirinin işini görür.
- Claude raporu okur: doğru bulduklarını düzeltir ve Emre'nin onayıyla `main`'e alır; katılmadıklarını kaynağıyla Issue'ya yazar. Claude da ChatGPT'nin dallarını ve PR'larını aynı gözle denetler, bulduğunu PR'a yazar.

## Bu depo
`main`'e gönderim derleme başlatmaz; derlemeler (iOS, Android, mağaza) elle tetiklenir.

**Denetimler** (inceleme ve PR öncesi çalıştırılır):
- Yayın öncesi kontrol: `bash araclar/yayin-kontrol.sh`
- Tanımsız isim denetimi: `bash araclar/tanimsiz-denetimi.sh www`
