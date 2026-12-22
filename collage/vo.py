"""Free voice: Kokoro "Michael" (am_michael). usage: vo.py cNNN
Reads cNNN/lines.json = [[id, text, pause_after_s, speed], ...] and writes T.json (line timings) + vo.wav.
Write numbers as words. speed 1.0-1.12."""
import os,sys,json,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
H=os.path.dirname(os.path.abspath(__file__));D=os.path.join(os.path.dirname(H),sys.argv[1])
k=Kokoro(H+'/models/kokoro.onnx',H+'/models/voices.bin');t=.05;o=[np.zeros(1200,'float32')];T={}
for n,x,g,s in json.load(open(D+'/lines.json')):
    a,r=k.create(x,voice='am_michael',speed=s,lang='en-us');i=np.where(abs(a)>.012)[0];a=a[max(0,i[0]-240):i[-1]+900].copy();a[-400:]*=np.linspace(1,0,400)
    T[n]=dict(t=round(t,3),d=round(len(a)/r,3),x=x);z=int(g*r);o+=[a,np.zeros(z,'float32')];t+=(len(a)+z)/r;print(n,T[n]['t'],T[n]['d'],x)
x=np.concatenate(o);T['end']=len(x)/24000;sf.write(D+'/vo_raw.wav',x,24000);json.dump(T,open(D+'/T.json','w'),indent=0);print('total',round(T['end'],1),'s')
subprocess.check_call(['ffmpeg','-y','-loglevel','error','-i',D+'/vo_raw.wav','-af','highpass=f=75,equalizer=f=220:t=q:w=1:g=-1.5,equalizer=f=3800:t=q:w=1.2:g=2.5,acompressor=threshold=-20dB:ratio=3:attack=6:release=110:makeup=2,loudnorm=I=-15:TP=-2','-ar','48000',D+'/vo.wav'])
