# Açık Kaynak Defteri (Mr. Anduv! evreni)

Emre'nin kuralı (13 Aralık 2026): "Böyle açık kaynaklar varsa bir işe başlamadan önce bunların bir taramasını yap; bu oyun için, bütün oyun ve uygulamalarımız için ve bütün projelerimiz için."

**Kural: sıfırdan çizmeden ya da üretmeden önce bu deftere bakılır.** Hazır, lisansı uygun, kaliteli bir varlık (model, hareket, doku, ses, yazı tipi, ikon, veri) varsa önce o kullanılır, üstüne kendi dokunuşumuz eklenir. Yeni bir kaynak bulununca önce buraya satır olur, lisansı yazılır, sonra ürüne girer. Kardeş defterler: `HUKUK.md` (telif kuralları), `GELISIM.md` (G137 kalite, G138 bu kural), `KALITE-TARAMA.md`.

## Lisans süzgeci (public repolar yüzünden önemli)

Bütün repolarımız public. Bir dosyayı repoya koymak onu dağıtmak demektir.

| Lisans | Kullanım | Repoya ham dosya |
|---|---|---|
| **CC0 / kamu malı** | Serbest, ticari dahil, atıf gerekmez | Konabilir |
| **CC BY** | Serbest, atıf zorunlu (Yardım → "Lisanslar ve kaynaklar") | Konabilir, atıfla |
| **OFL (yazı tipi), MIT/BSD/ISC (kod, ikon)** | Serbest, lisans metni eklenir | Konabilir |
| **ODbL (OpenStreetMap)** | Serbest, atıf + aynı lisansla paylaşım (türetilmiş veri) | Konabilir, atıfla |
| **"Royalty-free, yalnız ürün içinde" (Mixamo, Sonniss GDC, Pixabay)** | Oyunun içine gömülü kullanım serbest; ham dosyayı ayrıca dağıtmak yasak | **Konamaz.** Ham dosya özel depoda (`mranduv-studio/assets/...`), oyuna yalnız işlenmiş hali derleme sırasında girer |
| **NC (ticari olmayan), ND (türetilemez)** | Bizim ürünler 1,99 $ satılıyor → **kullanılmaz** | — |
| **Lisansı belirsiz / "internetten"** | **Kullanılmaz** | — |

## Kaynaklar (kategoriye göre)

### 3B karakter ve hareket
| Kaynak | Ne var | Lisans | Not |
|---|---|---|---|
| Quaternius — Universal Base Characters | 6 oyuna hazır temel karakter (kadın/erkek, farklı oranlar), insan iskeleti, 20 saç, ~13 bin üçgen | CC0 | Futbolcu, köylü, asker, yolcu gövdesi için temel. quaternius.itch.io/universal-base-characters |
| Quaternius — Universal Animation Library 1 + 2 | 120+ ve 130+ hareket, tek iskelet; Godot/Unity/Unreal'a hazır; 2. paket Mixamo iskeletleriyle uyumlu | CC0 (Standard sürüm ücretsiz) | Yürüme, koşu, depar, dövüş, oturma… opengameart.org/content/universal-animation-library · **Kullanıldı (13 Ara 2026):** KM3 futbolcu gövdesi = UAL1 mankeni, kaptan-mecit `araclar/futbolcu/govde.py` → `km3/veri/govde.json` |
| Quaternius — diğer paketler (hayvan, araç, şehir, ortaçağ) | Düşük poligonlu, dokulu, hareketli modeller | CC0 | quaternius.com |
| KayKit (Kay Lousberg) | Karakter, hareket, zindan, ortaçağ, mini oyun paketleri | CC0 | itch.io / opengameart |
| Kenney | 40 bin+ varlık: 2B/3B modeller, arayüz, parçacık, ses | CC0 | kenney.nl (kabuktan erişim yok, tarayıcıdan indirilir) |
| Mixamo (Adobe) | Çok geniş insan hareketi arşivi (futbol: şut, kafa, kaleci, sevinç) | Ücretsiz, ticari oyunda gömülü kullanım serbest; ham dosya dağıtılamaz | **Ham dosya yalnız `mranduv-studio/assets/mixamo`** · **Kullanıldı (13 Ara 2026):** Futbol Oyun Paketi (54 hareket) + Cheering + Victory indirildi (`assets/mixamo/futbol`); KM3'te kaleci plonjonu, göğse alma, kayma, gol sevinci (kaptan-mecit `araclar/mocap/mixamo_al.py`). Kalan pakette: taç, kaleci atışları, düşme/kalkma, makas vuruş |
| CMU Motion Capture Database | Gerçek hareket kayıtları (koşu, yürüme, spor) | Araştırma ve ticari kullanım serbest | KM3'te kullanılıyor (`araclar/mocap`) |
| ~~Bandai Namco Research Motion Dataset~~ | Profesyonel aktörlerden 400 bin+ kare | **CC BY-NC-ND** | **Kullanılmaz** (ticari değil, türetilemez) |

### Doku, malzeme, gökyüzü, ortam modeli
| Kaynak | Ne var | Lisans | Not |
|---|---|---|---|
| Poly Haven | Fotoğraf taramalı dokular, HDRI gökyüzü, ağaç/kaya/eşya modelleri | CC0 | Kervan Yolu'nda asfalt, zemin, cephe, beton, ağaçlar. API: api.polyhaven.com |
| Mr. Anduv! ortak görsel kütüphanesi (`ortak/gorsel/`) | Ürünlerde üretilen gerçek/gerçeğe yakın ana ve arka plan görselleri; ilk set "Kıyı şehri, dört vakit" (Yaşam Rehberi, 21 Ara 2026) | Kendi üretimimiz (ElevenLabs yapay zekâ, kayıtlı istemle) | Önce buraya bak; yeni görsel üretince buraya koy, MrAnduvOS ve Gece Ufku'na da gider |
| Wikimedia Commons | Gerçek fotoğraf: Türkiye ve Türk yurtlarının yerleri, doğa, mimari (G153 ana/arka plan görselleri) | CC0 / kamu malı / CC BY (dosya dosya bakılır; CC BY-SA ve NC alınmaz) | commons.wikimedia.org; lisans her dosyanın sayfasından okunur, atıf Yardım'a |
| NASA görsel arşivi | Gökyüzü, uzay, Dünya görüntüleri (gece ufku, yıldızlar) | Kamu malı (NASA logosu ve kişi hariç) | images.nasa.gov |
| Unsplash / Pexels | Gerçek fotoğraf (manzara, doku, ışık) | Kendi lisansları: ticari kullanım serbest, yeniden satış ve "fotoğraf paketi" yasak | Yalnız ürün içinde; ham dosya public repoya girmez (`mranduv-studio/assets/foto/`), atıf yazılır |
| ambientCG | 2000+ PBR malzeme, HDRI, model; dosya olarak yeniden dağıtım bile serbest | CC0 | Çim, toprak, kumaş, metal, ahşap |
| OpenGameArt (yalnız CC0 süzgeci) | Karışık: model, doku, ses, müzik | Her dosya ayrı (CC0 seçilir) | Arama: `field_art_licenses_tid[]=4` |

### Ses ve müzik
| Kaynak | Ne var | Lisans | Not |
|---|---|---|---|
| Emre'nin kendi şarkıları (Mr. Anduv! FM) | Müzik | Kendimizin | Her zaman önce |
| ElevenLabs — Emre'nin ses klonu | Konuşma, anons, replik | Kendimizin | Marka adı seslendirilmez |
| ElevenLabs — ses efekti üretici | İstenen her efekt (düdük, top vuruşu, tezahürat, kılıç…) | Hesabın plan şartlarına göre | Emre'nin girişi gerekir (Chrome'da açık) · **Kullanıldı (13 Ara 2026):** KM3 top vuruşu, file, direk, tribün "ooo"; ham dosyalar `mranduv-studio/assets/elevenlabs/km3` |
| Kenney ses paketleri | Arayüz, darbe, oyun sesleri | CC0 | Yel Kanadı'nda kullanıldı |
| OpenGameArt CC0 ses | Motor, kuş, martı, darbe, ortam | CC0 | Kervan, Yokuş Yolu'nda kullanıldı |
| Freesound (yalnız CC0 süzgeci) | Gerçek saha kayıtları (hakem düdüğü, stadyum kalabalığı…) | Her kayıt ayrı; CC0 seçilir, CC BY atıfla | İndirmek için üyelik gerekir |
| Sonniss GDC Game Audio Bundle | Her yıl binlerce profesyonel ses (GB'larca) | Royalty-free, ticari serbest, atıf yok; ham ses ayrı dağıtılamaz | **Ham dosya özel depoda**; oyuna işlenmiş hali girer |
| The Free Firearm Sound Library (Ben Jaszczak ve ekibi, OpenGameArt) | Gerçek silah atışları: 1911, Walther PPQ, Bersa, S&W 642 revolver, tüfekler, pompalılar; yakın/orta mesafe, 96 kHz | CC0 | Ayaz Pusu'da (20 Ara 2026). opengameart.org/content/the-free-firearm-sound-library; 7z ~194 MB, yavaş iner (curl -C - ile sürdür). Şarjör: zer0_sol "Handgun Reload" CC0; cam: Till Behrend "Glass Break" CC0 |

### Yazı tipi, ikon, arayüz
| Kaynak | Lisans | Not |
|---|---|---|
| Google Fonts (Barlow, Inter, Noto…) | OFL | Türkçe harf kapsamı denetlenir (ı, ş, ğ) |
| Lucide / Tabler / Phosphor ikonları | ISC / MIT | Emoji yerine tutarlı ikon (iOS emoji sorunu da çözülür) |

### Veri
| Kaynak | Lisans | Not |
|---|---|---|
| OpenStreetMap | ODbL | Kervan Yolu rotaları; atıf Yardım'da |
| Copernicus DEM / SRTM | Açık | Yükseklik verisi |
| Wikidata | CC0 | Gerçek kişiler (isim bozma yöntemiyle), kulüpler, yerler |
| Vikikaynak | Kamu malı | Nutuk, tarihî metinler |
| QuranEnc | Şartlı (kelimesi kelimesine, kaynaklı) | Yaşam Rehberi |
| Natural Earth | Kamu malı | Dünya haritaları, sınırlar |

### Motor ve kütüphane
three.js, Phaser, PixiJS (MIT) · Godot (MIT) · Capacitor (MIT) · Blender (GPL; çıktısı bizim) · Unreal (Epic EULA, gelir eşiği) · Unity (kendi şartları).

## Ürün ürün tarama (13 Aralık 2026)

| Ürün | Bu defterden alınacaklar | Sıra |
|---|---|---|
| Kaptan Mecit / CBM | Quaternius Base Characters (futbolcu gövdesi) + Animation Library (koşu, dönüş) + Mixamo (şut, kafa, kaleci, sevinç; özel depoda) · ambientCG çim · Poly Haven stadyum gecesi HDRI · ElevenLabs efekt + Emre'nin sesiyle spiker · Freesound CC0 düdük/tribün | 1 |
| Kervan Yolu | Quaternius/KayKit insan (işçi, sürücü, yaya) ve hayvan (koyun, inek) · Poly Haven yol kenarı eşyaları (bariyer, varil, levha direği) · ambientCG ek dokular · Sonniss araç sesleri (özel depoda) | 2 |
| Malazgirt Akıncıları | Quaternius at, asker, ortaçağ paketleri · Mixamo kılıç/ok hareketleri · Sonniss/OGA kılıç, at, ok sesleri · ElevenLabs replikler | 3 |
| Dönen Sofra | Quaternius/KayKit yemek ve mutfak eşyaları · Kenney arayüz | 4 |
| Tamga Yolu, Tulpar, Kurt Yolu, Gökalp | Quaternius hayvan/yaratık (Bozbörü, Tulpar için temel) · ambientCG doğa dokuları · Poly Haven HDRI | 5 |
| Yel Kanadı, Yokuş Yolu | Kenney uzay/araç parçaları, parçacık · OGA CC0 sesler | 6 |
| Yaşam Rehberi, Nutuk Salonu, Mevzuat Rehberi | Lucide/Tabler ikonları · Google Fonts · Vikikaynak/QuranEnc | 7 |
| Ayaz, Şehir Turu (Unreal) | Quaternius Base Characters + Animation Library (Unreal'a hazır) · Poly Haven / ambientCG · Mixamo (özel depoda) | 8 |

Her satır uygulanınca `GELISIM.md`'de ilgili ürünün hücresi işlenir, kullanılan her varlık ürünün lisans dosyasına ve Yardım → "Lisanslar ve kaynaklar"a yazılır.

## Harici üretim desteği ve lisans kapısı

- ChatGPT/Codex, Gemini, Claude ve ElevenLabs gerektiğinde üretim ve inceleme desteği olarak kullanılabilir; bunlar açık kaynak kabul edilmez. Harici hizmete erişim, ücretli işlem ve veri aktarımı mevcut yetki ve kullanıcı onayı sınırındadır.
- Dağıtılan kodda açık kaynak ve uyumlu lisans; varlıklarda CC0/kamu malı veya uygun açık lisans önceliklidir. Her dosyanın gerçek lisansı ve kaynak URL'si doğrulanır. Kapalı lisanslı motor veya varlık istisnaları ayrıca kayda alınır; mevcut Unreal/Unity projeleri otomatik dönüştürülmez.
- AI çıktısı otomatik olarak telifsiz veya açık kaynak sayılmaz. Üretim planının ticari kullanım, yeniden dağıtım, ses/kişilik hakları ve varsa üçüncü taraf içerik koşulları kontrol edilir.
- Lisans defteri: ürün, dosya, kaynak URL, üretici, lisans/sürüm, edinim tarihi, değişiklik, atıf ve ham dosya dağıtım izni. Belirsiz kayıt yayın kapısını geçemez.
- Kısıtlı ham varlıklar public repoya konmaz; özel depo erişimi doğrulanmadan hiçbir özel depo varsayılmaz. İşlenmiş çıktı da yalnız lisans izin veriyorsa dağıtılır.
- Yeni ücretli hizmet veya abonelik otomatik satın alınmaz. Kullanıcıya ait ses klonları yalnız yetkili kullanım kapsamında kullanılır.
