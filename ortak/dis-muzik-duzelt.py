#!/usr/bin/env python3
"""dis-muzik-duzelt.py — G140 "kendi müziğinle oyna" v5.1 düzeltmesi (19 Ara 2026).

Sorun (Malazgirt 2.5.3, Emre'nin ekran kaydı): iPhone'da oyun müziği ve mehter sustu, yalnız efektler çalıyordu.
iOS SesKoruyucu dış sesi `isOtherAudioPlaying || secondaryAudioShouldBeSilencedHint` ile soruyordu;
isOtherAudioPlaying karışan her seste (oyunun kendi web sesi, sistem sesleri) "evet" diyebiliyor ve bir sonraki
arka plan dönüşüne kadar takılı kalıyordu. Düzeltme:
  - iOS: yalnız secondaryAudioShouldBeSilencedHint (Apple'ın oyun müziği için önerdiği işaret: başka bir uygulama
    asıl müziğini çalarken true); oyun açıkken 2 sn'de bir bakılır, değişince web'e bildirilir.
  - Android: dış müzik varken 2 sn'de bir bakılır; isMusicActive düşünce oyun müziği geri gelir.
Kullanım: python3 ortak/dis-muzik-duzelt.py <repo kökü>   (v4 kurulu dosyaları bulur, yerinde düzeltir)
"""
import os, re, subprocess, sys

IOS_ESKI = re.compile(r'''([ \t]*)func disSesVar\(\) -> Bool \{\n\s*let o = AVAudioSession\.sharedInstance\(\)\n\s*return o\.isOtherAudioPlaying \|\| o\.secondaryAudioShouldBeSilencedHint\n\s*\}\n\s*@objc func disSesDegisti\(\) \{ webeDisSes\(\) \}\n\s*func webeDisSes\(\) \{\n\s*for gecikme in \[0\.0, 0\.8, 2\.5\] \{\n\s*DispatchQueue\.main\.asyncAfter\(deadline: \.now\(\) \+ gecikme\) \{\n\s*let v = self\.disSesVar\(\) \? "true" : "false"\n\s*self\.webViews\(\)\.forEach \{ \$0\.evaluateJavaScript\("window\.sesKurtarDisSes&&window\.sesKurtarDisSes\(\\\(v\)\)", completionHandler: nil\) \}\n\s*\}\n\s*\}\n\s*\}\n''')
IOS_YENI = '''    // v5.1 (19 Ara 2026): yalnız secondaryAudioShouldBeSilencedHint. isOtherAudioPlaying karışan her seste
    // (oyunun kendi web sesi, sistem sesleri) "evet" deyip takılıyordu; oyun müziği susuyordu (Malazgirt 2.5.3).
    func disSesVar() -> Bool {
        return AVAudioSession.sharedInstance().secondaryAudioShouldBeSilencedHint
    }
    private var sonDisSes: Bool? = nil
    private var denetimSaati: Timer? = nil
    @objc func disSesDegisti() { webeDisSes() }
    func webeDisSes() {
        for gecikme in [0.0, 0.8, 2.5] {
            DispatchQueue.main.asyncAfter(deadline: .now() + gecikme) { self.disSesGonder(zorla: true) }
        }
        // Uygulama açıkken değer takılı kalmasın: 2 sn'de bir bakılır, yalnız değişince web'e gönderilir
        if denetimSaati == nil {
            denetimSaati = Timer.scheduledTimer(withTimeInterval: 2.0, repeats: true) { [weak self] _ in
                guard UIApplication.shared.applicationState == .active else { return }
                self?.disSesGonder(zorla: false)
            }
        }
    }
    private func disSesGonder(zorla: Bool) {
        let d = disSesVar()
        if !zorla && d == sonDisSes { return }
        sonDisSes = d
        let v = d ? "true" : "false"
        webViews().forEach { $0.evaluateJavaScript("window.sesKurtarDisSes&&window.sesKurtarDisSes(\\(v))", completionHandler: nil) }
    }
'''
AND_ESKI = re.compile(r'''\n([ \t]*)final String dis = \(am != null && am\.isMusicActive\(\)\) \? "true" : "false";\n[ \t]*w\.postDelayed\(\(\) -> w\.evaluateJavascript\("window\.sesKurtarDisSes&&window\.sesKurtarDisSes\(" \+ dis \+ "\)", null\), 300\);\n''')
AND_YENI = '''
{g}disSes = am != null && am.isMusicActive();
{g}final String dis = disSes ? "true" : "false";
{g}w.postDelayed(() -> w.evaluateJavascript("window.sesKurtarDisSes&&window.sesKurtarDisSes(" + dis + ")", null), 300);
{g}// v5.1 (19 Ara 2026): dış müzik varken 2 sn'de bir bakılır; durunca oyun müziği geri gelir
{g}w.removeCallbacks(disDenetim);
{g}if (disSes) w.postDelayed(disDenetim, 2000);
'''
AND_ALAN = '''    // G140 v5.1: dış müzik bitince oyun müziği geri gelsin
    private boolean disSes = false;
    private final Runnable disDenetim = new Runnable() {
        @Override public void run() {
            try {
                if (!disSes || getBridge() == null || getBridge().getWebView() == null) return;
                final android.webkit.WebView w = getBridge().getWebView();
                final android.media.AudioManager am = (android.media.AudioManager) getSystemService(android.content.Context.AUDIO_SERVICE);
                if (am != null && !am.isMusicActive()) { disSes = false; w.evaluateJavascript("window.sesKurtarDisSes&&window.sesKurtarDisSes(false)", null); }
                else w.postDelayed(this, 2000);
            } catch (Exception e) { }
        }
    };
'''


def git_ls(kok, desen):
    return subprocess.run(['git', 'grep', '-l', desen], cwd=kok, capture_output=True, text=True).stdout.split()


def main():
    if len(sys.argv) < 2:
        print(__doc__); sys.exit(1)
    kok = os.path.abspath(sys.argv[1]); rapor = []
    for f in git_ls(kok, 'isOtherAudioPlaying || o.secondaryAudioShouldBeSilencedHint'):
        if not (f.endswith('.swift') or f.endswith('.part') or f.endswith('.sh') or f.endswith('.yml')):
            continue
        p = os.path.join(kok, f); s = open(p, encoding='utf-8').read()
        y, n = IOS_ESKI.subn(lambda m: IOS_YENI, s)
        if n: open(p, 'w', encoding='utf-8').write(y); rapor.append(f'{f}: iOS dış ses denetimi v5.1')
        else: rapor.append(f'{f}: ELLE BAKILMALI (kalıp tutmadı)')
    for f in git_ls(kok, 'am.isMusicActive()) ? "true"'):
        if f.endswith('dis-muzik-kur.py'):
            continue
        if not f.endswith('.java'):
            rapor.append(f'{f}: ELLE BAKILMALI (java değil)'); continue
        p = os.path.join(kok, f); s = open(p, encoding='utf-8').read()
        y, n = AND_ESKI.subn(lambda m: AND_YENI.format(g=m.group(1)), s)
        m = re.search(r'\n([ \t]*)(@Override\s*\n\s*public void onResume\(\))', y)
        if not n or not m:
            rapor.append(f'{f}: ELLE BAKILMALI (kalıp tutmadı)'); continue
        y = y[:m.start() + 1] + AND_ALAN + y[m.start() + 1:]
        open(p, 'w', encoding='utf-8').write(y); rapor.append(f'{f}: Android dış müzik denetimi v5.1')
    print('\n'.join(rapor) or 'Değişiklik yok.')


if __name__ == '__main__':
    main()
