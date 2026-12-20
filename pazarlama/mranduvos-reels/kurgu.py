# MrAnduvOS Reels: ses kurgusu (20 Aralık 2026). Anlatım: Emre'nin ElevenLabs sesi (TR Standard v4).
# Müzik yatağı: Dönen Sofra piyanosu (kendi yapımımız), konuşmada kısılır.
import json, subprocess, numpy as np, os
SR=48000; FPS=30; K=os.path.dirname(os.path.abspath(__file__)); OF=0.3; L=40.4; N=int(L*SR)
def oku(p):
    r=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True); return np.frombuffer(r.stdout,np.float32).copy()
# cümleler (anlatımdaki sessizliklerden ölçüldü)
CUM=[(0.05,2.02,'Eski bilgisayarın çekmecede mi duruyor?'),(2.47,3.99,'Ona yeni bir hayat verebiliriz.'),
 (4.34,7.71,'Debian tabanlı, açık kaynak ve ücretsiz bir işletim sistemi.'),(8.15,10.64,'Altta görev çubuğu, Windows tuşunda menü,'),
 (10.96,11.71,'alıştığın gibi.'),(12.06,15.67,'Steam, Wine, eski klasikler: oyunlar tek tıkla.'),
 (16.08,19.70,'Üretmek isteyene, Blender’dan Godot’ya bir stüdyo paketi.'),(20.08,21.69,'Sık kullandığın uygulamalar'),(22.08,26.99,'ve e-Devlet’ten TRT’ye, Türkiye’nin dijital hizmetleri de elinin altında.'),
 (27.46,29.58,'Masaüstünde, Türkiye’nin manzaraları.'),
 (29.96,31.91,'Ventoy’lu bir USB’ye at, kur.'),(32.34,36.44,'Henüz yolun başındayız; denersen, ne düşündüğünü çok merak ediyoruz.')]
kelime=[]
for ci,(a,b,s) in enumerate(CUM):
    ws=s.split(); top=sum(len(w)+2 for w in ws); t=a
    for w in ws:
        d=(b-a)*(len(w)+2)/top; kelime.append({'s':round(OF+t,3),'e':round(OF+t+d,3),'w':w,'c':ci}); t+=d
an=oku(K+'/anlatim3.wav'); ses=np.zeros(N,np.float32); i=int(OF*SR); ses[i:i+len(an)]+=an[:N-i]
muz=np.resize(oku('/home/claude/donen-sofra/www/muzik/piyano.m4a'),N)*.17
zarf=np.convolve(np.abs(ses),np.ones(int(.25*SR))/int(.25*SR),'same'); muz*=1-.55*np.clip(zarf*12,0,1)
k=int(2.5*SR); muz[-k:]*=np.linspace(1,0,k); muz[:int(.5*SR)]*=np.linspace(0,1,int(.5*SR))
mix=ses+muz; mix=np.tanh(mix/np.max(np.abs(mix))*1.3)/np.tanh(1.3)*.9
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ac','2',K+'/ses.wav'],input=mix.astype(np.float32).tobytes(),check=True)
nk=int(L*FPS); hop=SR//FPS; env=[float(np.sqrt(np.mean(ses[j*hop:(j+1)*hop]**2))) for j in range(nk)]; m=max(env); env=[round(min(1,e/m*1.6),3) for e in env]
json.dump({'L':L,'kelime':kelime,'env':env},open(K+'/veri.json','w'),ensure_ascii=False); print('ok',len(kelime),nk)
