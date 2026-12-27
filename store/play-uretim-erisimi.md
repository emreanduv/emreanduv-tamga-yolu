# Google Play: üretime erişim başvurusu (Tamga Yolu)

Kaynak: Testers Community raporları (`com.anduv.tamgayolu`, Testers Feedback Report + Production Access Questionnaire, 23 Aralık 2026). Çökme ve hata yok; öneriler: ASO (daha çok anahtar kelime, madde madde özellikler), yeni kullanıcıya dinamik rehber (atlanabilir, bağlama göre ipucu), ana ekranda Android geri tuşuna çıkış onayı; ek öneriler: düzenli güncelleme ve görüş, başarıyı/yoldaşı paylaşma, görsel-ses cilası, topluluk alanı.
Kural (CLAUDE.md 8. madde): kalıp metin değil, gerçek süreç ve testten sonra gerçekten yapılan değişiklikler yazılır. Raporun hazır cevapları "yapıyoruz" diyor; biz yaptıklarımızı yazıyoruz. Formu gönderen son adım Emre'nin.

**Gönderildi: 27 Aralık 2026, 10:11 (Play'in alındı bildirimi; sonuç e-postayla, genelde ≤7 gün).** Formda her cevap en çok 300 karakter; aşağıdaki uzun metinler kısaltılarak, anlam değişmeden girildi. Formda 7 soru vardı (bu dosyadaki 6 ve 10 numaralı sorular formda yoktu).

Kapalı test: 12 Aralık 2026'da başladı; 23 Aralık'ta 12 testçi 10 gündür kesintisiz kayıtlı. 14 gün dolunca (≈27 Aralık) "Üretime başvur" açılır.

Durum (23 Aralık 2026), öneri öneri:
- ASO: Play adı App Store'la aynı "Tamga Yolu: Monster RPG"; kısa açıklama tür kelimesiyle başlıyor; uzun açıklama başlıklı bölümler ve madde madde özelliklerle genişletildi (`store/play/liste.json`). iCloud satırı Android'e uymadığı için Android yedeği yazıldı; 38 kuralına göre ücretsiz kısım doğru yazıldı.
- Dinamik rehber: 1.0'dan beri ilk karşılaşmada ipucu kartı ve "Rehberi atla" vardı (G124). 1.0.11'de ekranda ilk tamgaya kadar "HEDEF: …" şeridi ve baktığın şeyde "A: KONUŞ / BAK / AL" eklendi (G159). Rehber kapatılınca ikisi de kalkar; Nasıl Oynanır her an açılır.
- Geri tuşu: 1.0.11'de ana ekranda "Oyundan çıkılsın mı? Hayır / Evet" (Hayır öne seçili, çıkmadan kayıt); oyunda geri tuşu menüyü açar, menüde geri gider (G158). Oyun her kapıda zaten kendiliğinden kaydediyordu.
- Paylaşma: Ayarlar'da "Arkadaşına öner" zaten var. Yakalanan yoldaşı paylaşma henüz yok; formda yapılmış gibi yazılmaz.
- Görsel-ses: Dede Korkut'un replikleri (Emre'nin kendi ses klonu), Müzik/Efekt/Konuşma ayarları, grafik ayarı, tema (1.0.3–1.0.10).
- Topluluk alanı: yok; formda yazılmaz.

**Not:** 8. cevap 1.0.11'in kapalı teste yüklenmesine dayanır. Başvurudan önce 1.0.11 kapalı testte olmalı.

---

**1) How did you recruit users for your closed test?**
We combined a paid testing provider (Testers Community) with our own testers: family members and friends who play on their own Android phones, plus the developer, who plays every build on a phone before release.

**2) How easy was it to recruit testers for your app?**
Easy

**3) Describe the engagement you received from testers during your closed test.**
The paid group installed the game on many devices and Android versions and played the opening of the story: choosing a companion from Dede Korkut, the first wild encounters, catching creatures with the lasso and the road to the first tamga. They confirmed that the game ran without crashes or functional bugs on all tested devices and SDK levels and reviewed usability, store presentation and navigation. Our own testers played longer sessions on each new build.

**4) Provide a summary of the feedback that you received from testers. Include how you collected the feedback.**
Feedback came from the Testers Community report (device and SDK testing plus a usability and store review), from our own testers after each build, and from the in-game "Write to us" e-mail in Settings, which attaches the version, platform and progress. No crashes or bugs were reported. The main suggestions were a richer, keyword-friendly store description with feature bullets, more dynamic guidance for new players than tip cards alone, and a confirmation before the Android Back button closes the game from the home screen.

**5) Who is the intended audience for your app?**
Players who enjoy creature-collecting RPGs and retro handheld-style games, and people interested in Turkic epics and mythology. The game is in Turkish and English and is suitable for children, teens and adults.

**6) Describe how your app provides value to the users.**
Tamga Yolu is an offline pixel-art creature-collecting RPG drawn from Turkic epics. Players pick a companion from Dede Korkut, catch and raise 114 companions from legends and native animals, win turn-based battles with a type triangle and collect eight tamgas on a road from Ergenekon to Kashgar, meeting figures such as Keloğlan, Nasreddin Hodja and Köroğlu. It teaches a little mythology and geography while players have fun. There are no ads and no data collection. It downloads free; the first 38 maps are free and a one-time in-app Full Version unlocks the rest.

**7) How many installs do you expect your app to have in your first year?**
10K - 100K

**8) What changes did you make to your app based on what you learned during your closed test?**
We shipped all three main suggestions in version 1.0.11. We rewrote the store listing: the title now says what the game is ("Tamga Yolu: Monster RPG"), the short description starts with the genre, and the full description is organised into sections with feature bullets. Beyond the existing tip cards with a "Skip the guide" option, new players now see a small "GOAL: …" strip on screen until their first tamga, and a live prompt such as "A: TALK", "A: LOOK" or "A: TAKE" when they face a person, sign or item; turning the guide off removes both. The Android Back button no longer closes the game at once: in menus it goes back, during play it opens the menu, and on the home screen it asks "Exit the game?" with "No" selected, saving first if the player confirms. We also made this Back-button behaviour a standard for all of our games.

**9) How did you decide that your app is ready for production?**
The paid test found no crashes or functional bugs on any tested device or Android version, our own testers have played every build since the test started, and the main suggestions from the report are in the app. Each build also passes our own release check before upload: it must come from the main branch, include the guide, help, rating, sharing, feedback and delete-my-data features, and have a higher version number than the last release.

**10) What did you do differently this time?**
We treated tester feedback as a standard for all of our games, not only this one: every suggestion is reviewed, and the ones that improve the game are added here and to our other games in their next updates. The Back-button confirmation and the dynamic guide from this test are now part of that standard.
