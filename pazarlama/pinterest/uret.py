"""Mr. Anduv! Pinterest pin üreteci: 1000x1500 (2:3) pinler + profil resmi."""
import os
from PIL import Image, ImageDraw, ImageFilter, ImageFont

IMG = '/home/claude/vitrin/img/'
OUT = '/home/claude/pinler/'
FONT = '/usr/share/fonts/truetype/google-fonts/ofl/montserrat/Montserrat[wght].ttf'
W, H = 1000, 1500
os.makedirs(OUT, exist_ok=True)


def font(size, weight=b'Bold'):
    f = ImageFont.truetype(FONT, size)
    f.set_variation_by_name(weight)
    return f


def round_mask(size, r):
    m = Image.new('L', size, 0)
    ImageDraw.Draw(m).rounded_rectangle([0, 0, size[0] - 1, size[1] - 1], r, fill=255)
    return m


def cover(im, w, h):
    s = max(w / im.width, h / im.height)
    im = im.resize((int(im.width * s) + 1, int(im.height * s) + 1), Image.LANCZOS)
    x, y = (im.width - w) // 2, (im.height - h) // 2
    return im.crop((x, y, x + w, y + h))


def wrap(d, text, f, maxw):
    words, lines, cur = text.split(), [], ''
    for w in words:
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=f) <= maxw:
            cur = t
        else:
            lines.append(cur)
            cur = w
    lines.append(cur)
    return lines


def pin(name, shot, title, soz, accent, alt='App Store\'da'):
    src = Image.open(IMG + shot).convert('RGB')
    bg = cover(src, W, H).filter(ImageFilter.GaussianBlur(38))
    dark = Image.new('RGB', (W, H), (8, 10, 18))
    bg = Image.blend(bg, dark, 0.55)
    # dikey degrade: üstte ve altta koyulaşma
    grad = Image.new('L', (1, H))
    for y in range(H):
        t = abs(y - H * 0.55) / (H * 0.55)
        grad.putpixel((0, y), int(170 * t ** 1.6))
    bg = Image.composite(dark, bg, grad.resize((W, H)))
    d = ImageDraw.Draw(bg)

    # başlık
    ft = font(78, b'ExtraBold')
    lines = wrap(d, title, ft, W - 140)
    y = 90
    for ln in lines:
        d.text((W // 2, y), ln, font=ft, fill='white', anchor='ma')
        y += 90
    d.rounded_rectangle([W // 2 - 60, y + 6, W // 2 + 60, y + 14], 4, fill=accent)
    y += 40
    fs = font(36, b'Medium')
    for ln in wrap(d, soz, fs, W - 180):
        d.text((W // 2, y), ln, font=fs, fill=(232, 236, 245), anchor='ma')
        y += 48
    top = y + 34

    # ekran görüntüsü kartı
    bottom = H - 190
    boxw, boxh = W - 120, bottom - top
    portrait = src.height > src.width
    if portrait:
        ch = boxh
        cw = int(ch * src.width / src.height)
        if cw > boxw:
            cw = boxw
            ch = int(cw * src.height / src.width)
        r = 46
    else:
        cw = boxw
        ch = min(boxh, int(cw * (src.height / src.width if shot.startswith('kv') else 0.95)))
        r = 32
    card = src.resize((cw, ch), Image.LANCZOS) if portrait else cover(src, cw, ch)
    cx, cy = (W - cw) // 2, top + (boxh - ch) // 2
    # gölge + parıltı
    sh = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    sd = ImageDraw.Draw(sh)
    sd.rounded_rectangle([cx - 6, cy + 18, cx + cw + 6, cy + ch + 30], r + 6, fill=(0, 0, 0, 170))
    sd.rounded_rectangle([cx - 10, cy - 10, cx + cw + 10, cy + ch + 10], r + 10, outline=accent + (120,), width=4)
    sh = sh.filter(ImageFilter.GaussianBlur(14))
    bg = Image.alpha_composite(bg.convert('RGBA'), sh)
    frame = Image.new('RGBA', (cw + 16, ch + 16), (20, 22, 30, 255))
    bg.paste(frame, (cx - 8, cy - 8), round_mask((cw + 16, ch + 16), r + 8))
    bg.paste(card, (cx, cy), round_mask((cw, ch), r))
    d = ImageDraw.Draw(bg)

    # alt şerit: rozet + imza
    fb = font(34, b'Bold')
    label = alt
    tw = d.textlength(label, font=fb)
    bx0 = W // 2 - tw / 2 - 34
    d.rounded_rectangle([bx0, H - 150, W - bx0, H - 88], 31, fill=accent)
    d.text((W // 2, H - 119), label, font=fb, fill=(12, 14, 20), anchor='mm')
    d.text((W // 2, H - 44), 'Mr. Anduv!', font=font(26, b'SemiBold'), fill=(210, 214, 225), anchor='mm')
    bg.convert('RGB').save(OUT + name + '.jpg', quality=90)


def avatar():
    S = 800
    im = Image.new('RGB', (S, S), (10, 12, 22))
    g = Image.new('RGB', (S, S))
    gd = ImageDraw.Draw(g)
    for r in range(S // 2, 0, -2):
        t = r / (S / 2)
        c = (int(200 - 150 * t), int(30 + 20 * (1 - t)), int(40 + 60 * t))
        gd.ellipse([S / 2 - r, S / 2 - r, S / 2 + r, S / 2 + r], fill=c)
    im = Image.blend(im, g, 0.85)
    d = ImageDraw.Draw(im)
    d.ellipse([60, 60, S - 60, S - 60], outline=(242, 196, 90), width=10)
    d.text((S / 2, S / 2 - 70), 'Mr.', font=font(120, b'SemiBold'), fill=(242, 196, 90), anchor='mm')
    d.text((S / 2, S / 2 + 70), 'Anduv!', font=font(150, b'Black'), fill='white', anchor='mm')
    im.save(OUT + 'profil.jpg', quality=92)


AMBER, TEAL, RED, GREEN, SKY, GOLD = (242, 176, 60), (64, 210, 190), (230, 70, 70), (120, 210, 110), (110, 180, 255), (242, 196, 90)
PINS = [
    ('kervan-yolu', 'kv-2.jpg', 'Kervan Yolu', 'Rüzgâr türbini parçalarını limandan sahaya taşı.', AMBER),
    ('yokus-yolu-kapadokya', 'yy-kapadokya.jpg', 'Yokuş Yolu', 'Keloğlan\'la klasik araçlarla Kapadokya\'da tepe tırmanma.', GOLD),
    ('yokus-yolu-van', 'yy-van.jpg', 'Van Gölü kıyısında', 'Yokuş Yolu\'nda klasik araçlarla Van Gölü\'nün yokuşları.', SKY),
    ('gok-yolu', 'kh-tulpar.jpg', 'Karagöz ile Hacivat: Gök Yolu', 'Kanatlı at Tulpar\'la platform macerası.', SKY),
    ('tamga-yolu', 'ty-1.jpg', 'Tamga Yolu', 'Yoldaşını seç, Bitig\'i doldur, sekiz tamgayı topla.', GREEN),
    ('kurt-yolu', 'ky-1.jpg', 'Kurt Yolu', 'Bir yiğit ile kurdunun destanı: vur, bağışla, töreyle konuş.', TEAL),
    ('malazgirt', 'mlz15-fetih.jpg', 'Malazgirt Akıncıları', 'Malazgirt\'ten Fetih Yolu\'na, akıncılarınla strateji.', RED),
    ('kaptan-mecit', 'km-yakin.jpg', 'Kaptan Mecit', 'Maçı sen oynarsın: 3B stadyumda 11\'e 11 futbol.', GREEN),
    ('yasam-rehberi', 'yr-1.jpg', 'Yaşam Rehberi', 'Namaz vakti, kıble ve tesbih. Tamamen ücretsiz.', GOLD),
    ('nutuk-salonu', 'ns-salon.jpg', 'Nutuk Salonu', 'Nutuk\'un tamamı, altında bugünün Türkçesiyle. Ücretsiz.', RED),
]

if __name__ == '__main__':
    for p in PINS:
        pin(*p)
    avatar()
    print(sorted(os.listdir(OUT)))
