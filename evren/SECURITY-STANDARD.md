# Mr. Anduv! — Güvenlik standardı

**Güncelleme:** 26 Aralık 2026 (ilk taslak 13 Aralık, PR #1). Kuralların kaynağı kök `CLAUDE.md`'deki "Güvenlik" bölümüdür; bu belge onu denetim listesine çevirir.

## Kurallar
- Bütün depolar public: depoya **asla** sır girmez (imza anahtarı .jks/.keystore/.p8/.p12, şifre, .env, API anahtarı, service account anahtarı, imza şifresi dosyası). Sırlar GitHub Secrets'ta ya da Emre'nin makinesinde durur.
- Her commit öncesi `git diff --cached` sır gözüyle okunur. Raporlara, issue ve PR yorumlarına sır değeri ya da kişisel bilgi yazılmaz; yalnız değişken adı ve dosya yolu yazılır.
- `.env` ve `.env.*` izlenmez; gerekiyorsa yalnız değersiz `.env.example` şablonu tutulur.
- `pull_request_target` / `issue_comment` tetikleyicili iş akışı yazılmaz; dışarıdan gelen PR sırlara erişmez.
- İş akışlarında en düşük yetki: varsayılan `contents: read`; yazma yalnız gereken işte. Süre sınırı (`timeout-minutes`) her işte. Sırlar loglanmaz.
- Google Play yüklemesi anahtarsız giriş (Workload Identity) ile yapılır; service account anahtar dosyası depoya ya da sırra konmaz.
- Kişisel veri en aza indirilir: test ekibi adresleri gibi bilgiler GitHub Secrets'tan okunur, depoya ve iş kayıtlarına yazılmaz.
- İstemciye açık anahtarlar (ör. Supabase anon) sunucu sırlarından ayrı tutulur; service-role anahtarı istemciye girmez. Böyle bir arka uç varsa her tabloda RLS ve rol bazlı politika ile anonim/yabancı kullanıcı negatif testi yapılır.

## Denetim listesi
- [ ] İzlenen ortam dosyası, anahtar ve imza dosyası taraması (bugünkü ağaç ve geçmiş).
- [ ] İş akışı denetimi: tetikleyiciler, yetkiler, üçüncü taraf action sürümleri, süre sınırları.
- [ ] Bağımlılık ve lisans taraması; bulgular önem derecesiyle kaydedilir.
- [ ] Gerçek sır ifşasında önce anahtar yenilenir (Emre), sonra geçmiş temizliği planlanır.
- [ ] Her düzeltme ayrı dal ve PR ile; test kanıtı olmadan tamamlandı sayılmaz.

## Bulgu kaydı
- 13 Aralık 2026: 35 deponun dosya adı ön taramasında beş eski Bolt.new projesinde izlenen `.env` bulundu (değişken adları Supabase URL ve anon anahtarı; değerler hiçbir yere aktarılmadı). Bu projeler aynı gün kapsam dışı bırakıldı; takip Issue #2'de açık. 26 Aralık itibarıyla bu depolar oturumların erişiminde değil; RLS ve geçmiş taraması yapılmadı.
- Kalan depolarda izlenen `.env` bulunmadı (dosya adı taraması; içerik ve geçmiş taraması ayrı iştir).
