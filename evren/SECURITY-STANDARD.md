# Stüdyo güvenlik standardı

- [ ] Tüm depolarda takip edilen ortam dosyalarını, anahtarları ve geçmişi tara.
- [ ] `.env` ve `.env.*` dosyalarını dışla; yalnızca değersiz `.env.example` şablonunu takip et.
- [ ] İstemciye açık Supabase anon/publishable anahtarlarını sunucu sırlarından ayır. Service-role anahtarlarını istemciye koyma.
- [ ] Her Supabase tablosunda RLS ve rol bazlı SELECT/INSERT/UPDATE/DELETE politikalarını doğrula; anonim ve farklı kullanıcılarla negatif erişim testleri yap.
- [ ] Gerçek sır ifşasında önce anahtarı döndür, sonra geçmiş temizliğini planla.
- [ ] CI iş akışlarında en düşük izinleri kullan; üçüncü taraf action sürümlerini doğrula; sırları loglama.
- [ ] Bağımlılık ve lisans taraması yap; bulguları önem derecesine göre kaydet.
- [ ] Her düzeltme ayrı dal ve PR üzerinden; test kanıtı olmadan tamamlandı sayılmaz.

## Mevcut bulgu
35/35 deponun ilk dosya ağacı taramasında beş depoda takip edilen .env bulundu: Game-1, Tahsilat-Takip-Sistemi, Tahsilat-Takibi, Muhasebe, ChampionChess. Bu tek başına sır ifşası kanıtı değildir. RLS ve geçmiş taraması henüz doğrulanmadı. Takip: #2.

Topçular taraması da tamamlandı: takip edilen .env bulunmadı. Dosya adı ön taraması 35/35; içerik ve geçmiş taraması ayrı görevdir.
