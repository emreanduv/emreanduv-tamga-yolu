#!/usr/bin/env python3
"""Kendi müziğinle oyna (Gelişim Defteri G140) kurulumu — bir ürün deposuna ortak parçaları işler.

Kullanım:  python3 ortak/dis-muzik-kur.py <ürün deposu> [--kervan <kervan-yolu klonu>]

Yaptıkları (her adım zaten yapılmışsa atlanır, iki kez çalıştırmak zararsızdır):
  1. ses-kurtarici.js v4'ü (kaynak: emreanduv/kervan-yolu www/ses-kurtarici.js) depodaki her kopyanın yerine koyar.
  2. ornek-ses.js v2'yi (kaynak: bu repo ortak/ornek-ses.js) depodaki her kopyanın yerine koyar.
  3. mranduv-fm.js v2'yi (kaynak: kervan-yolu www/muzik/mranduv-fm.js) depodaki her kopyanın yerine koyar.
  4. iOS AppDelegate.swift → SesKoruyucu: dış ses denetimi (isOtherAudioPlaying / secondaryAudioShouldBeSilencedHint,
     silenceSecondaryAudioHintNotification) ve web'e window.sesKurtarDisSes(true|false).
  5. Android MainActivity.onResume: AudioManager.isMusicActive() → window.sesKurtarDisSes(...).
Oyunun kendi müzik sistemi (ornek-ses dışındakiler) ve Ayarlar satırı oyuna özgüdür, elle eklenir.
"""
import os, re, subprocess, sys

BU = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ATLA = ('pardus/', 'node_modules/', 'docs/', 'build/', 'dist/')


def dosyalar(kok, ad):
    out = subprocess.run(['git', 'ls-files'], cwd=kok, capture_output=True, text=True).stdout.split('\n')
    return [f for f in out if f.endswith('/' + ad) or f == ad if not f.startswith(ATLA)]


def kopyala(kok, ad, kaynak, rapor):
    yeni = open(kaynak, encoding='utf-8').read()
    for f in dosyalar(kok, ad):
        p = os.path.join(kok, f)
        if open(p, encoding='utf-8').read() != yeni:
            open(p, 'w', encoding='utf-8').write(yeni)
            rapor.append(f'{f}: güncellendi')


IOS_BASLAT = "        webeDisSes()\n"
IOS_FONK = '''        nc.addObserver(self, selector: #selector(disSesDegisti), name: AVAudioSession.silenceSecondaryAudioHintNotification, object: nil)
    }
    // Dışarıda (başka uygulamada) ses çalıyor mu? (G140 kendi müziğinle oyna)
    func disSesVar() -> Bool {
        let o = AVAudioSession.sharedInstance()
        return o.isOtherAudioPlaying || o.secondaryAudioShouldBeSilencedHint
    }
    @objc func disSesDegisti() { webeDisSes() }
    func webeDisSes() {
        for gecikme in [0.0, 0.8, 2.5] {
            DispatchQueue.main.asyncAfter(deadline: .now() + gecikme) {
                let v = self.disSesVar() ? "true" : "false"
                self.webViews().forEach { $0.evaluateJavaScript("window.sesKurtarDisSes&&window.sesKurtarDisSes(\\(v))", completionHandler: nil) }
            }
        }
'''


def ios(kok, rapor):
    for f in subprocess.run(['git', 'grep', '-l', 'class SesKoruyucu'], cwd=kok, capture_output=True, text=True).stdout.split():
        if not f.endswith('.swift') or f.startswith(ATLA):
            continue
        p = os.path.join(kok, f); s = open(p, encoding='utf-8').read()
        if 'secondaryAudioShouldBeSilencedHint' in s:
            continue
        i = s.index('class SesKoruyucu'); govde = s[i:]
        # baslat(): oturumuAc()'tan hemen sonra
        govde = re.sub(r'(func baslat\(\) \{.*?\n(\s*)oturumuAc\(\)\n)', lambda m: m.group(1) + m.group(2) + 'webeDisSes()\n', govde, count=1, flags=re.S)
        # gözlemcilerin sonuna dış ses gözlemcisi + yardımcı fonksiyonlar
        m = re.search(r'(        nc\.addObserver\(self, selector: #selector\(kesinti\(_:\)\).*?\n)    \}\n', govde)
        if not m:
            raise SystemExit(f'{f}: kesinti gözlemcisi bulunamadı, elle bakılmalı')
        govde = govde[:m.end(1)] + IOS_FONK + govde[m.end(1):]
        # dondu(): oturumuAc()'tan sonra
        govde = re.sub(r'(@objc func dondu\(\) \{.*?\n(\s*)oturumuAc\(\)\n)', lambda m: m.group(1) + m.group(2) + 'webeDisSes()\n', govde, count=1, flags=re.S)
        if govde.count('webeDisSes()') < 3:
            raise SystemExit(f'{f}: baslat/dondu çağrıları eklenemedi, elle bakılmalı')
        s = s[:i] + govde
        bas = s.rfind('\n', 0, i) + 1  # sınıf bildiriminin satır başı ("final class" ya da "class")
        s = s[:bas] + '// v4 (16 Ara 2026, G140): dışarıda müzik (Spotify, YouTube) çalıyorsa web\'e bildirir; oyun müziğini susturur, efektler karışarak çalar.\n' + s[bas:]
        open(p, 'w', encoding='utf-8').write(s)
        rapor.append(f'{f}: SesKoruyucu dış ses denetimi eklendi')


AND = '''{g}// Dışarıda müzik (Spotify, YouTube) çalıyor mu? Oyun kendi müziğini susturur, efekt ve konuşma karışarak sürer (G140)
{g}final android.media.AudioManager am = (android.media.AudioManager) getSystemService(android.content.Context.AUDIO_SERVICE);
{g}final String dis = (am != null && am.isMusicActive()) ? "true" : "false";
{g}w.postDelayed(() -> w.evaluateJavascript("window.sesKurtarDisSes&&window.sesKurtarDisSes(" + dis + ")", null), 300);
'''


def android(kok, rapor):
    for f in subprocess.run(['git', 'grep', '-l', 'resumeTimers', '--', '*.java', '*.kt'], cwd=kok, capture_output=True, text=True).stdout.split():
        if f.startswith(ATLA):
            continue
        p = os.path.join(kok, f); s = open(p, encoding='utf-8').read()
        if 'isMusicActive' in s:
            continue
        m = re.search(r'\n([ \t]*)w\.onResume\(\);\n', s)
        if not m or f.endswith('.kt'):
            raise SystemExit(f'{f}: w.onResume() bulunamadı, elle bakılmalı')
        s = s[:m.start() + 1] + AND.format(g=m.group(1)) + s[m.start() + 1:]
        open(p, 'w', encoding='utf-8').write(s)
        rapor.append(f'{f}: onResume dış ses denetimi eklendi')


def main():
    a = sys.argv[1:]
    if not a:
        print(__doc__); sys.exit(1)
    kok = os.path.abspath(a[0])
    kervan = os.path.abspath(a[a.index('--kervan') + 1]) if '--kervan' in a else os.path.join(os.path.dirname(BU), 'kervan-yolu')
    rapor = []
    kopyala(kok, 'ses-kurtarici.js', os.path.join(kervan, 'www/ses-kurtarici.js'), rapor)
    kopyala(kok, 'ornek-ses.js', os.path.join(BU, 'ortak/ornek-ses.js'), rapor)
    kopyala(kok, 'mranduv-fm.js', os.path.join(kervan, 'www/muzik/mranduv-fm.js'), rapor)
    ios(kok, rapor); android(kok, rapor)
    # v5.1 (19 Ara 2026): iOS yalnız secondaryAudioShouldBeSilencedHint, Android dış müzik bitince geri dönüş
    rapor.append(subprocess.run([sys.executable, os.path.join(BU, 'ortak/dis-muzik-duzelt.py'), kok], capture_output=True, text=True).stdout.strip())
    print('\n'.join(rapor) or 'Değişiklik yok (zaten kurulu).')


if __name__ == '__main__':
    main()
