# Steam'e yükleme (SteamPipe)

1. Steamworks'te uygulama açılınca verilen **AppID** ve üç **DepotID** (Windows, Mac, Linux) aşağıdaki dosyalarda `APPID` / `DEPOT_WIN` / `DEPOT_MAC` / `DEPOT_LINUX` yerine yazılır.
2. GitHub Actions → "Masaüstü (Steam ...)" çalıştırılır; üç işletim sisteminin klasörü indirilir ve `steam/icerik/windows`, `steam/icerik/mac`, `steam/icerik/linux` altına açılır.
3. Steamworks SDK'daki `steamcmd` ile:
   `steamcmd +login <steam_kullanici_adi> +run_app_build ../steam/app_build.vdf +quit`
   (Son adım: Steam hesabıyla giriş ve Steam Guard onayı — bunu Emre yapar.)
4. Steamworks'te fiyat: 1,99 USD.
