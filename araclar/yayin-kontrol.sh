#!/usr/bin/env bash
# Yayın öncesi kontrol (Mr. Anduv! yayın güvenliği): biri tutmazsa derleme durur.
set -euo pipefail
cd "$(dirname "$0")/.."
hata() { echo "::error::$1"; exit 1; }
DAL="${GITHUB_REF_NAME:-$(git rev-parse --abbrev-ref HEAD)}"
[ "$DAL" = "main" ] || hata "Derleme yalnız main dalından alınır (şu an: $DAL)."
for k in "nasilOynanir" "puanVer" "paylas" "bizeYaz" "verileriSil" "ipucu("; do
  grep -q "$k" src/rehber.js || hata "Standart özellik eksik: $k (src/rehber.js)"
done
grep -q "Bir Mr. Anduv! yapımıdır." src/baslik.js || hata "Ana ekranda 'Bir Mr. Anduv! yapımıdır.' yok."
grep -q "DilSecimi" src/main.js || hata "Açılışta dil seçimi yok."
for k in satinAl geriYukle tamSurumEkrani; do grep -q "$k" src/tamsurum.js || hata "Tam Sürüm (G70) eksik: $k"; done
grep -q "SATIN ALIMI GERİ YÜKLE" src/rehber.js || hata "Ayarlar'da 'Satın alımı geri yükle' yok (Apple 2.1(b))."
grep -q "native-purchases" package.json || hata "Uygulama içi satın alma eklentisi yok."
grep -q 'id="hac"' index.html || hata "Klasik kumanda yok."
python3 araclar/turkce-yazi-kontrol.py src || hata "Türkçe yazı / iOS işaret denetimi tutmadı."
SURUM="${SURUM:-$(node -p "require('./package.json').version")}"   # iş akışı derlenecek sürümü verir
[[ "$SURUM" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]] || hata "Sürüm adı üç sayı olmalı (ör. 1.0.12): $SURUM"
SON=$(cat store/SON-SURUM)
node -e "const a='$SURUM'.split('.').map(Number),b='$SON'.split('.').map(Number);for(let i=0;i<3;i++){if(a[i]>b[i])process.exit(0);if(a[i]<b[i])process.exit(1)}process.exit(0)" \
  || hata "Sürüm ($SURUM) TestFlight'taki en yüksekten ($SON) küçük olamaz."
# Ses koruyucu (CLAUDE.md "Ses koruyucu"): arka plandan dönünce ses geri gelsin
grep -q 'ses-kurtarici.js' index.html && grep -q 'W.sesKurtar = later' public/ses-kurtarici.js && grep -q 'SesKoruyucu.shared.baslat' ios/App/App/AppDelegate.swift && grep -q 'window.sesKurtar' android/app/src/main/java/com/anduv/tamgayolu/MainActivity.java || hata "Ses koruyucu eksik (ses-kurtarici.js, AppDelegate SesKoruyucu, MainActivity onResume)"
# G150 (Emre, 19 Ara 2026): Ayarlar'da Müzik / Ses efektleri / Konuşmalar aç-kapa (ortak ses-ayar.js)
grep -q 'ses-ayar.js' index.html && grep -q 'window.SesAyar' public/ses-ayar.js || hata "Ses ayarları eksik (G150: ses-ayar.js yüklenmiyor; Ayarlar'da Müzik / Ses efektleri aç-kapa olmalı)"
# G152 (Emre, 21 Ara 2026): Ayarlar'da Grafik: Otomatik / Düşük / Orta / Yüksek (ortak grafik-ayar.js)
_GK="$(git rev-parse --show-toplevel 2>/dev/null || echo .)"; if grep -rqs "grafik-ayar.js" --include=*.html --exclude-dir=node_modules "$_GK" && grep -rqs "window.GrafikAyar" --include=grafik-ayar.js --exclude-dir=node_modules "$_GK"; then echo "✓ grafik ayarı: Otomatik / Düşük / Orta / Yüksek (G152)"; else echo "::error::Grafik ayarı eksik (G152: grafik-ayar.js yüklenmiyor)"; exit 1; fi
# ses koruyucu sonu
# Tanımsız isim (10 Aralık 2026; Malazgirt dersi: 8 Aralık'ta silinen bir tanım 696 bölümü açılmaz yapmıştı, node --check görmez)
if bash araclar/tanimsiz-denetimi.sh src; then echo "✓ tanımsız isim yok"; else echo "::error::Tanımsız isim var (araclar/tanimsiz-denetimi.sh)"; exit 1; fi
echo "Yayın öncesi kontrol tamam: $SURUM (son yayınlanan $SON)"

# Marka denetimi (HUKUK 6, G167): başka oyun/marka adı yok. Bulgu ya da araç hatası derlemeyi durdurur.
_MD=$(mktemp 2>/dev/null || echo marka-denetimi.txt); if python3 "$(dirname "$0")/marka-denetimi.py" --liste "$(dirname "$0")/YASAK-ADLAR.txt" . >"$_MD" 2>&1; then echo "✓ marka denetimi (G167)"; else tail -25 "$_MD"; echo "::error::Başka oyun/marka adı var ya da denetim çalışmadı (araclar/marka-denetimi.py)"; exit 1; fi