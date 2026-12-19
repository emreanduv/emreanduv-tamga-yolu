# Kare kare çekim: sahne.html'i sanal zamanla çizer, JPEG kareleri doğrudan ffmpeg'e verir.
# Kullanım: python3 cek.py onizle 2.5 7 12 ...   |   python3 cek.py video
import asyncio, base64, subprocess, sys, os
from playwright.async_api import async_playwright
K = os.path.dirname(os.path.abspath(__file__))
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={'width': 1080, 'height': 1920})
        pg.on('pageerror', lambda e: print('HATA', e))
        await pg.goto('http://localhost:8777/ses-reels/sahne.html'); n = await pg.evaluate('hazirla()')
        al = "(t)=>{draw(t);return c.toDataURL('image/jpeg',.92)}"
        if sys.argv[1] == 'onizle':
            for t in sys.argv[2:]:
                d = await pg.evaluate(al, float(t)); open(f'{K}/onizle-{t}.jpg', 'wb').write(base64.b64decode(d.split(',')[1]))
        else:
            ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-', '-i', f'{K}/ses.wav',
                                   '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k',
                                   '-movflags', '+faststart', '-shortest', f'{K}/gecici.mp4'], stdin=subprocess.PIPE)
            for f in range(n):
                d = await pg.evaluate(al, f / 30); ff.stdin.write(base64.b64decode(d.split(',')[1]))
                if f % 150 == 0: print(f, '/', n, flush=True)
            ff.stdin.close(); r = ff.wait()
            if r == 0: os.replace(f'{K}/gecici.mp4', f'{K}/Emre-Anduv-ElevenLabs-Reels.mp4')
            print('ffmpeg', r)
        await b.close()
asyncio.run(main())
