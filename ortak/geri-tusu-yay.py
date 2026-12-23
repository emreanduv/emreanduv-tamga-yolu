#!/usr/bin/env python3
"""G158: Android geri tuşu standardını bir ürüne kurar (Testers Community, Tamga Yolu raporu, Aralık 2026).

Kullanım: python3 ortak/geri-tusu-yay.py <repo kökü> [<repo kökü> ...]
 - android/app/src/main/java/**/MainActivity.java: geri tuşunda window.mrGeri() sorulur ('cik' dönerse kapanır),
   MrAndroid.cik() köprüsü eklenir (onCreate'e geriTusuKur()).
 - ses-ayar.js yükleyen her HTML'in yanına geri-tusu.js kopyalanır, etiketi ses-ayar.js'ten hemen sonra eklenir.
   Oyun kendi mrGeri'sini tanımlıyorsa (Tamga Yolu gibi) ortak dosya ona dokunmaz: ortak dosya önce yüklenir,
   oyun sonradan window.mrGeri'yi kendi işleviyle değiştirir ya da GeriTusu.kur({geri, kaydet, sor}) der.
 - Godot ürünleri (KM3) bu betikle kurulmaz: NOTIFICATION_WM_GO_BACK_REQUEST + get_tree().set_auto_accept_quit(false).
Aynı ürüne iki kez çalıştırmak zararsızdır.
"""
import os, re, sys, shutil

KAYNAK = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'geri-tusu.js')
ATLA = {'node_modules', 'android', 'ios', 'dist', 'docs', 'unity', 'build', '.git', 'pardus', 'onizleme', 'electron'}
ETIKET = re.compile(r'(<script src="(\.?/?)ses-ayar\.js(\?[^"]*)?"></script>)')
YONTEM = '''
    // GERİ TUŞU (Mr. Anduv! standardı G158, Testers Community Ara 2026): geri tuşu oyunu birden kapatmaz.
    // Oyun window.mrGeri() ile karar verir (menüde geri, oyunda mola, ana ekranda "Çıkılsın mı?"); 'cik' ya da işlev yoksa kapanır.
    private void geriTusuKur() {
        try {
            final android.webkit.WebView w = getBridge().getWebView();
            w.addJavascriptInterface(new Object() {
                @android.webkit.JavascriptInterface public void cik() { runOnUiThread(() -> finish()); }
            }, "MrAndroid");
            getOnBackPressedDispatcher().addCallback(this, new androidx.activity.OnBackPressedCallback(true) {
                @Override public void handleOnBackPressed() {
                    w.evaluateJavascript("(window.mrGeri?window.mrGeri():'cik')", (r) -> { if (r == null || r.contains("cik")) finish(); });
                }
            });
        } catch (Exception e) { }
    }
'''


def android(kok):
    for d, ds, fs in os.walk(os.path.join(kok, 'android', 'app', 'src', 'main', 'java')):
        if 'MainActivity.java' not in fs:
            continue
        p = os.path.join(d, 'MainActivity.java')
        s = open(p, encoding='utf-8').read()
        if 'geriTusuKur' in s:
            return None
        if 'void onCreate(' in s:
            s = re.sub(r'(super\.onCreate\([^)]*\);)', r'\1\n        geriTusuKur();', s, count=1)
        else:
            s = s.replace('extends BridgeActivity {', 'extends BridgeActivity {\n    @Override\n    public void onCreate(android.os.Bundle savedInstanceState) {\n        super.onCreate(savedInstanceState);\n        geriTusuKur();\n    }', 1)
        i = s.rstrip().rfind('}')
        s = s[:i] + YONTEM + s[i:]
        open(p, 'w', encoding='utf-8').write(s)
        return p
    return None


def web(kok):
    degisen = []
    for d, ds, fs in os.walk(kok):
        ds[:] = [x for x in ds if x not in ATLA]
        for f in fs:
            if not f.endswith('.html'):
                continue
            p = os.path.join(d, f)
            s = open(p, encoding='utf-8').read()
            if 'ses-ayar.js' not in s:
                continue
            hedef = os.path.join(d, 'geri-tusu.js')
            if not os.path.exists(os.path.join(d, 'ses-ayar.js')) and os.path.exists(os.path.join(d, 'public', 'ses-ayar.js')):
                hedef = os.path.join(d, 'public', 'geri-tusu.js')
            shutil.copyfile(KAYNAK, hedef)
            degisen.append(hedef)
            if 'geri-tusu.js' not in s:
                s2, n = ETIKET.subn(lambda m: m.group(1) + '<script src="' + m.group(2) + 'geri-tusu.js"></script>', s, count=1)
                if n:
                    open(p, 'w', encoding='utf-8').write(s2)
                    degisen.append(p)
    return degisen


if __name__ == '__main__':
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    for kok in sys.argv[1:]:
        a = android(kok)
        w = web(kok)
        print(kok, '| MainActivity:', a or 'zaten var / yok', '| web:', len(w), 'dosya')
