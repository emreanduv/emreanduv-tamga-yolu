# Yılın en uzun gecesi, uzun sürüm (21 Aralık 2026): bütün ürünler. Kareler OpenCV + Pillow, ffmpeg'e boru.
import cv2,numpy as np,subprocess,glob,sys
from PIL import Image,ImageDraw,ImageFont
W,H,FPS,L=1080,1920,30,37.2;N=int(L*FPS);OF=0.4
G='/home/claude/gece/';T='/home/claude/tanitim/src/';GH='/home/claude/emreanduv.github.io/img/'
F=lambda s,w='Bold':ImageFont.truetype(f'/usr/share/fonts/opentype/inter/Inter-{w}.otf',s)
SAT=[(0.0,0.91,'Bu gece,'),(1.29,2.57,'yılın en uzun gecesi.'),(3.14,4.90,'Uzun bir gece, neyle geçer?'),(5.38,6.37,'Belki bir yolculukla.'),
 (6.82,9.07,'Belki bir masalla, yıldızların altında.'),(9.53,11.41,'Belki eski bir destanın izinde.'),(11.86,14.23,'Belki meşalelerin ışığında, bir akınla.'),
 (14.67,15.50,'Belki bir maçla…'),(15.90,18.21,'ya da kadroyu kurarken, sabaha karşı.'),(18.63,20.50,'Belki Kapadokya’nın yokuşlarında.'),
 (20.90,22.19,'Belki sıcak bir sofrada.'),(22.58,24.08,'Belki tarihin sayfalarında.'),(24.50,26.39,'Belki bir duayla, sessizce.'),
 (26.79,29.12,'Belki de bilgisayarında, yeni bir ufukla.'),(29.56,32.84,'Ve bu geceden sonra günler yeniden uzamaya başlıyor.'),(33.24,34.04,'İyi geceler.')]
SAT=[(a+OF,b+OF,s) for a,b,s in SAT]
def kapla(img,z=1.0,ox=0,oy=0):
    h,w=img.shape[:2];s=max(W/w,H/h)*z;nw,nh=int(w*s+.5),int(h*s+.5);r=cv2.resize(img,(nw,nh),interpolation=cv2.INTER_LINEAR if s>1 else cv2.INTER_AREA)
    x=(nw-W)//2+int(ox);y=(nh-H)//2+int(oy);x=max(0,min(nw-W,x));y=max(0,min(nh-H,y));return r[y:y+H,x:x+W].copy()
def okuv(p):
    c=cv2.VideoCapture(p);o=[]
    while True:
        ok,f=c.read()
        if not ok:break
        o.append(f)
    return o
def kirp(im,x0,y0,x1,y1):h,w=im.shape[:2];return im[int(y0*h):int(y1*h),int(x0*w):int(x1*w)]
BOG=okuv(G+'bogaz.mp4');KG=okuv(G+'kg.mp4')
KV=[cv2.imread(f) for f in sorted(glob.glob(G+'kv/00/*.jpg'))+sorted(glob.glob(G+'kv/01/*.jpg'))]
VAN=cv2.imread(G+'van-golu-gece.jpg');KAP=cv2.imread(G+'kapadokya-safak.jpg');UI=cv2.imread(G+'ui_basla0.jpg')
uh,uw=UI.shape[:2];UI=UI[0:int(uh*.66),0:int(uw*.72)]
R=lambda p:cv2.imread(p)
IMG={'tamga':R('/home/claude/vitrin/gorsel/tamga-3.png'),'kurt':kirp(R(T+'ky-03-tepegoz.png'),0,0,1,.62),
 'malaz':kirp(R('/home/claude/malazgirt-akincilari/store/steam/ekran/tr-04-gece.png'),.2,0,.8,1),'km':kirp(R(T+'km-mac.png'),.2,0,.8,1),'cbm':kirp(R(GH+'cbm423-stad.jpg'),.25,0,.75,1),
 'yokus':kirp(R(GH+'yy-kapadokya.jpg'),.2,0,.8,1),'sofra':kirp(R('/home/claude/donen-sofra/store/screenshots/tr_2_play.png'),0,0,1,.62),
 'nutuk':kirp(R(T+'ns-3-salon.png'),0,.2,1,.72),'yasam':R('/home/claude/vitrin/gorsel/yasam.png')}
MUH=Image.open(G+'mranduvos.png').convert('RGBA').resize((200,200))
S=[(0,'bogaz'),(5.6,'kervan'),(7.15,'karagoz'),(9.85,'tamga'),(10.95,'kurt'),(12.15,'malaz'),(14.95,'km'),(16.2,'cbm'),(18.95,'yokus'),
   (21.2,'sofra'),(22.9,'nutuk'),(24.8,'yasam'),(27.1,'os'),(29.85,'safak'),(33.55,'son')]
AD={'kervan':('Kervan Yolu','oyun içi gece sürüşü'),'karagoz':('Karagöz ile Hacivat: Gök Yolu','oyun içi “Yıldızlı gece” bölümü'),
 'tamga':('Tamga Yolu','oyun içi'),'kurt':('Kurt Yolu','oyun içi'),'malaz':('Malazgirt Akıncıları','oyun içi gece bölümü'),
 'km':('Kaptan Mecit','oyun içi'),'cbm':('Champion Battle Manager','oyun içi maç'),'yokus':('Yokuş Yolu','oyun içi'),
 'sofra':('Dönen Sofra','oyun içi'),'nutuk':('Nutuk Salonu','uygulama ekranı'),'yasam':('Yaşam Rehberi','uygulama ekranı'),
 'os':('MrAnduvOS','gerçek ekran · duvar kâğıdı yapay zekâ görseli'),'safak':(None,'MrAnduvOS duvar kâğıdı · yapay zekâ görseli'),
 'bogaz':(None,'İstanbul Boğazı · gerçek görüntü')}
def sm(a,b,t):t=min(1,max(0,(t-a)/(b-a)));return t*t*(3-2*t)
def kart(bg,img,cy,cw=None,chmax=1120):
    h,w=img.shape[:2];cw=cw or 1000;ch=int(cw*h/w)
    if ch>chmax:ch=chmax;cw=int(ch*w/h)
    r=cv2.resize(img,(cw,ch),interpolation=cv2.INTER_AREA);x=(W-cw)//2;y=int(cy-ch/2)
    m=np.zeros((H,W),np.float32);cv2.rectangle(m,(x+10,y+24),(x+cw+10,y+ch+30),1,-1);m=cv2.GaussianBlur(m,(0,0),30)
    bg[:]=(bg*(1-.6*m[...,None])).astype(np.uint8)
    mask=np.zeros((ch,cw),np.uint8);rr=24;cv2.rectangle(mask,(rr,0),(cw-rr,ch),255,-1);cv2.rectangle(mask,(0,rr),(cw,ch-rr),255,-1)
    for a,b in[(rr,rr),(cw-rr-1,rr),(rr,ch-rr-1),(cw-rr-1,ch-rr-1)]:cv2.circle(mask,(a,b),rr,255,-1,cv2.LINE_AA)
    al=mask[...,None]/255.;roi=bg[y:y+ch,x:x+cw];bg[y:y+ch,x:x+cw]=(r*al+roi*(1-al)).astype(np.uint8);return y+ch
BGC={}
def arka(ad,img):
    if ad not in BGC:
        b=kapla(cv2.GaussianBlur(cv2.resize(img,(img.shape[1]//6,img.shape[0]//6)),(0,0),6),1.0);BGC[ad]=(b*.38).astype(np.uint8)
    return BGC[ad].copy()
def sahne(t):
    i=max(k for k,(t0,_) in enumerate(S) if t>=t0);t0,ad=S[i];lt=t-t0;dur=(S[i+1][0] if i+1<len(S) else L)-t0;k=lt/dur;alt=None
    if ad=='bogaz':img=kapla(BOG[min(len(BOG)-1,int(lt*FPS))],1.0+.04*k)
    elif ad=='kervan':img=kapla(KV[min(len(KV)-1,int(lt*FPS))],1.0)
    elif ad=='karagoz':
        f=KG[min(len(KG)-1,int(lt*FPS))];img=arka('kg',f);alt=kart(img,f,800,1040)
    elif ad in IMG:
        im=IMG[ad];img=arka(ad,im);z=1+.035*k;h,w=im.shape[:2]
        cw=1000 if w>h*0.9 else None
        # hafif yaklaşma: kartı büyüt
        alt=kart(img,im,780,int((cw or 1000)*z) if cw else None,int(1120*z) if not cw else 1120)
    elif ad=='os':img=kapla(VAN,1.04+.05*k,-40*k);img=(img*.8).astype(np.uint8);alt=kart(img,UI,800,940)
    elif ad=='safak':img=kapla(KAP,1.0+.06*k,0,30*k);img=cv2.convertScaleAbs(img,alpha=.75+.25*sm(0,1,k),beta=0)
    else:img=kapla(KAP,1.12,0,30);img=cv2.GaussianBlur(img,(0,0),14);img=(img*.45).astype(np.uint8)
    return ad,lt,img,alt
def golge_alt(img):
    g=np.linspace(0,1,640)[:,None,None]**1.4;img[H-640:]=(img[H-640:]*(1-.82*g)).astype(np.uint8)
    g=np.linspace(1,0,380)[:,None,None];img[:380]=(img[:380]*(1-.55*g)).astype(np.uint8);return img
def yazi(d,txt,y,f,renk,golge=True):
    w=d.textlength(txt,font=f);x=(W-w)/2
    if golge:d.text((x+3,y+4),txt,font=f,fill=(0,0,0,150))
    d.text((x,y),txt,font=f,fill=renk)
def sar(d,txt,f,mx):
    ws=txt.split();sat=[];c=''
    for w in ws:
        n=(c+' '+w).strip()
        if d.textlength(n,font=f)>mx and c:sat.append(c);c=w
        else:c=n
    sat.append(c);return sat
FC=F(60,'ExtraBold');FH=F(92,'ExtraBold');FN=F(26,'Medium');FA=F(40,'Bold');FS=F(44,'SemiBold');FB=F(110,'ExtraBold');FL=F(34,'SemiBold')
ONIZ=[float(x) for x in sys.argv[1:]]
if not ONIZ:p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-i','ses.wav','-c:v','libx264','-crf','19','-preset','medium','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart','gecici.mp4'],stdin=subprocess.PIPE)
for n in ([int(x*FPS) for x in ONIZ] or range(N)):
    t=n/FPS;ad,lt,img,alt=sahne(t)
    if ad!='son':img=golge_alt(img)
    kr=0
    for t0,_ in S[1:]:
        if abs(t-t0)<.1:kr=max(kr,1-abs(t-t0)/.1)
    if t>L-.8:kr=max(kr,(t-(L-.8))/.8)
    pim=Image.fromarray(cv2.cvtColor(img,cv2.COLOR_BGR2RGB));d=ImageDraw.Draw(pim,'RGBA')
    if ad=='bogaz':
        a=int(255*(1-sm(4.9,5.5,t)))
        yazi(d,'Yılın en',250,FH,(244,246,251,a));yazi(d,'uzun gecesi',358,FH,(255,204,0,a));yazi(d,'21 Aralık',490,FS,(244,246,251,int(a*.8)))
    if ad=='son':
        a=int(255*sm(0,.6,lt))
        m=MUH.copy();m.putalpha(m.getchannel('A').point(lambda v:v*a//255));pim.paste(m,((W-200)//2,330),m)
        yazi(d,'İyi geceler',580,FB,(244,246,251,a))
        sat=['Kervan Yolu · Tamga Yolu · Kurt Yolu','Karagöz ile Hacivat: Gök Yolu','Malazgirt Akıncıları · Kaptan Mecit','Champion Battle Manager','Yokuş Yolu · Dönen Sofra','Nutuk Salonu · Yaşam Rehberi','MrAnduvOS']
        for j,s in enumerate(sat):yazi(d,s,790+j*62,FL,(244,246,251,int(a*.88)))
        yazi(d,'Bir Mr. Anduv! yapımıdır.  ·  1923',1660,F(36,'Medium'),(244,246,251,int(a*.8)))
    if ad in AD:
        nm,kd=AD[ad];fa=int(255*sm(0,.25,lt))
        if alt:
            y=alt+22
            if nm:yazi(d,nm,y,FA,(244,246,251,fa));y+=52
            yazi(d,kd,y,FN,(244,246,251,int(fa*.6)),False)
        else:
            if nm:yazi(d,nm,140,FA,(244,246,251,fa))
            yazi(d,kd,1860,FN,(244,246,251,150),False)
    for a0,a1,s in ([] if ad in ('son',) else SAT):
        if ad=='bogaz' and a1<3:continue
        if a0-.05<=t<=a1+.4:
            al=int(255*min(1,(t-a0+.05)/.2,(a1+.4-t)/.25))
            sat=sar(d,s,FC,960);y0=1600-(len(sat)-1)*40
            for j,ss in enumerate(sat):yazi(d,ss,y0+j*80,FC,(255,204,0,al))
    img=cv2.cvtColor(np.array(pim.convert('RGB')),cv2.COLOR_RGB2BGR)
    if kr>0:img=(img*(1-.9*kr)).astype(np.uint8)
    if ONIZ:cv2.imwrite(f'o_{t:.1f}.jpg',img,[cv2.IMWRITE_JPEG_QUALITY,80]);continue
    p.stdin.write(img.tobytes())
    if n%150==0:print(n,flush=True)
if not ONIZ:p.stdin.close();p.wait();print('bitti',p.returncode)
