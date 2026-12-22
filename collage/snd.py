"""SFX (from ev.json) + soft original music + voice -> cNNN/mix.wav. usage: snd.py cNNN
Event kinds: rip thud slap slide mark, grid (popping ticks), race (counter ticks), tick"""
import os,sys,numpy as np,json,soundfile as sf
from scipy.signal import butter,sosfilt
R=48000;D=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),sys.argv[1]);ev=json.load(open(D+'/ev.json'));vo,_=sf.read(D+'/vo.wav');END=json.load(open(D+'/T.json'))['end'];N=int((END+.5)*R);rg=np.random.default_rng(3)
bp=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=R,output='sos'),x)
nz=lambda d:rg.normal(0,1,int(d*R));tt=lambda d:np.arange(int(d*R))/R
nm=lambda x,g:x/abs(x).max()*g
def rip():
    x=bp(nz(.42),900,7500);t=tt(.42);g=np.repeat(rg.random(int(.42*R)//180+1)**2.5,180)[:len(x)];return nm(x*(.25+g)*np.minimum(t/.04,1)*np.minimum((.42-t)/.1,1),.34)
def thud():
    t=tt(.28);return nm(np.sin(2*np.pi*(62*t+38*.05*(1-np.exp(-t/.05))))*np.exp(-t/.07)+.35*bp(nz(.28),500,4000)*np.exp(-t/.018)/1.,.5)
def slap():
    t=tt(.2);return nm(bp(nz(.2),700,6000)*np.exp(-t/.022)+.8*np.sin(2*np.pi*125*t)*np.exp(-t/.04),.42)
def slide():
    t=tt(.3);return nm(bp(nz(.3),1500,6500)*np.sin(np.pi*t/.3)**2,.13)
def mark():
    t=tt(.25);return nm(bp(nz(.25),1800,4200)*(.5+.5*np.sin(2*np.pi*31*t))*np.sin(np.pi*t/.25)**.6,.24)
def tick(f,g):
    t=tt(.05);return g*np.sin(2*np.pi*f*t)*np.exp(-t/.009)
F=dict(rip=rip,thud=thud,slap=slap,slide=slide,mark=mark);fx=np.zeros(N)
def add(b,x,t):
    i=int(t*R);x=x[:max(0,N-i)];b[i:i+len(x)]+=x
for e in ev:
    if e[0]=='grid':
        for i in range(34):add(fx,tick(900+rg.random()*900,.10),e[1]+i*.034)
    elif e[0]=='tick':add(fx,tick(1100,.28),e[1])
    elif e[0]=='race':
        for i in range(7):add(fx,tick(700+i*40,.2),e[1]+.35*(i/7)**1.6)
        for i in range(23):add(fx,tick(1000+i*45,.2),e[1]+.88+.42*(1-(1-i/23)**(1/3)))
    else:add(fx,F[e[0]](),e[1]+(.13 if e[0]=='thud' else .07 if e[0]=='slap' else 0))
# music: pizzicato + soft kit, 104 bpm, original
mu=np.zeros(N);q=60/104;prog=[[45,57,60,64],[41,53,57,60],[48,55,60,64],[43,55,59,62]];hz=lambda m:440*2**((m-69)/12)
def pz(m,g,dec=.16):
    t=tt(.6);f=hz(m);return g*(np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t)*np.exp(-t/.05)+.15*np.sin(6*np.pi*f*t)*np.exp(-t/.03))*np.exp(-t/dec)*np.minimum(t/.003,1)
b=0
while b*q<END-.05:
    c=prog[(b//4)%4];t=b*q
    if b%2==0:add(mu,pz(c[0],.5,.24),t)
    if b%4==3:add(mu,pz(c[0]+7,.32,.2),t+q/2)
    add(mu,pz(c[1+b%3]+12,.2),t+q/2)
    if b%4 in(1,3):add(mu,pz(c[3]+12,.17),t);add(mu,.10*bp(nz(.08),1500,7000)*np.exp(-tt(.08)/.02),t)
    for h in(0,.5):add(mu,.05*bp(nz(.04),6000,12000)*np.exp(-tt(.04)/.01),t+h*q)
    b+=1
v=np.zeros(N);v[:min(N,len(vo))]=vo[:N]
env=np.sqrt(np.convolve(v**2,np.ones(4800)/4800,'same'));duck=1-.5*np.clip(env/.08,0,1)
mu=nm(mu,.17)*duck;mu[-9600:]*=np.linspace(1,0,9600);fx*=.62*(1-.25*np.clip(env/.08,0,1))
r=lambda x:20*np.log10(np.sqrt((x[env>.03]**2).mean()));print('vo/fx/mu dB',r(v),r(fx),r(mu))
sf.write(D+'/mix.wav',v+fx+mu,R)
