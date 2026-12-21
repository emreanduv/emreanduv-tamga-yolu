import subprocess,numpy as np
SR=48000;OF=0.4;L=37.2;N=int(L*SR)
def oku(p):
    r=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True);return np.frombuffer(r.stdout,np.float32).copy()
an=oku('anlatim.mp3');ses=np.zeros(N,np.float32);i=int(OF*SR);ses[i:i+len(an)]+=an[:N-i]
muz=np.resize(oku('/home/claude/donen-sofra/www/muzik/piyano.m4a'),N)*.15
z=np.convolve(np.abs(ses),np.ones(int(.25*SR))/int(.25*SR),'same');muz*=1-.55*np.clip(z*12,0,1)
k=int(3*SR);muz[-k:]*=np.linspace(1,0,k);muz[:int(.6*SR)]*=np.linspace(0,1,int(.6*SR))
mix=ses+muz;mix=np.tanh(mix/np.max(np.abs(mix))*1.3)/np.tanh(1.3)*.9
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar','48000','-ac','2','ses.wav'],input=mix.astype(np.float32).tobytes(),check=True);print('ok')
