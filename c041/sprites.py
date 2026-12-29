import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','collage'))
from kit import *
import math
HAIR='#3b2414';STEEL='#c9d1d6';STEELD='#8d979e'
def tiles(c1,c2):
    o=''
    for i in range(0,1080,180):
        for j in range(160,1440,180):o+=f'<rect x="{i+6}" y="{j+6}" width="168" height="168" rx="10" fill="{c1 if (i//180+j//180)%2 else c2}" opacity=".55"/>'
    return o
def drain(x,y,s=1):
    o=(f'<circle r="250" fill="{STEEL}" stroke="{PAP}" stroke-width="14"/><circle r="200" fill="{STEELD}"/>'
       +''.join(f'<rect x="-160" y="{k}" width="320" height="22" rx="11" fill="#3d4448"/>' for k in range(-130,140,52))+
       f'<circle r="200" fill="none" stroke="#6f777c" stroke-width="10"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})">{o}</g>'
def clump(s=1,seed=3):
    import random;r=random.Random(seed);o=''
    for i in range(26):
        a=r.uniform(0,6.28);l=r.uniform(90,170)
        o+=f'<path d="M0,0 C{l*.5*math.cos(a+1):.0f},{l*.5*math.sin(a+1):.0f} {l*math.cos(a-.6):.0f},{l*math.sin(a-.6):.0f} {l*1.1*math.cos(a):.0f},{l*1.1*math.sin(a):.0f}" stroke="{HAIR}" stroke-width="7" fill="none" stroke-linecap="round"/>'
    o+=f'<ellipse rx="60" ry="42" fill="{HAIR}"/>'
    return f'<g filter="url(#sh)" transform="scale({s})">{o}</g>'
def showerhead(x,y):
    o=(f'<rect x="-30" y="-260" width="60" height="200" fill="{STEEL}" stroke="{PAP}" stroke-width="8"/>'
       f'<path d="M-190,-60 L190,-60 L140,40 L-140,40Z" fill="{STEEL}" stroke="{PAP}" stroke-width="10"/>'
       +''.join(f'<circle cx="{k}" cy="20" r="9" fill="#3d4448"/>' for k in range(-110,120,44)))
    return f'<g filter="url(#sh2)" transform="translate({x} {y})">{o}</g>'
def strand(x,y,h,c=HAIR,w=14,root=True,wave=40):
    d=f'M0,0 C{wave},{h*.3} {-wave},{h*.6} 0,{h}'
    o=f'<path d="{d}" stroke="{PAP}" stroke-width="{w+12}" fill="none" stroke-linecap="round"/><path d="{d}" stroke="{c}" stroke-width="{w}" fill="none" stroke-linecap="round"/>'
    if root:o+=f'<ellipse cx="0" cy="{h}" rx="{w*1.3}" ry="{w*1.9}" fill="#f7e6c4" stroke="{c}" stroke-width="5"/>'
    return f'<g filter="url(#sh)" transform="translate({x} {y})">{o}</g>'
def suitcase(x,y,s=1,r=0):
    o=(f'<rect x="-120" y="-80" width="240" height="170" rx="18" fill="#e0261c" stroke="{PAP}" stroke-width="10"/>'
       f'<path d="M-45,-80 L-45,-125 L45,-125 L45,-80" stroke="{INK}" stroke-width="14" fill="none"/>'
       f'<rect x="-120" y="-10" width="240" height="16" fill="#b51d15"/><circle cx="70" cy="40" r="16" fill="#ffcf24"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r}) scale({s})">{o}</g>'
def scalp(x,y,w=900):
    o=f'<path d="M0,0 L{w},0 L{w},160 L0,160Z" fill="#f3c08f" stroke="{PAP}" stroke-width="10"/><path d="M0,0 L{w},0 L{w},26 L0,26Z" fill="#e3a874"/>'
    return f'<g filter="url(#sh2)" transform="translate({x} {y})">{o}</g>'
def head(x,y,s=1):
    o=(f'<path d="M-200,420 C-200,300 -140,260 -110,250 L110,250 C140,260 200,300 200,420Z" fill="#2457d6" stroke="{PAP}" stroke-width="11"/>'
       f'<circle cx="0" cy="40" r="230" fill="{HAIR}" stroke="{PAP}" stroke-width="12"/>'
       +''.join(f'<path d="M{-180+k*36},-120 C{-170+k*36},40 {-200+k*36},160 {-160+k*36},270" stroke="#5a3a24" stroke-width="8" fill="none"/>' for k in range(11)))
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})">{o}</g>'
def bottle(x,y,s=1,r=0,c='#ff6fae'):
    o=(f'<rect x="-40" y="-330" width="80" height="70" rx="12" fill="{INK}" stroke="{PAP}" stroke-width="8"/>'
       f'<path d="M-120,-260 L120,-260 C150,-260 160,-230 160,-200 L160,230 C160,260 140,280 110,280 L-110,280 C-140,280 -160,260 -160,230 L-160,-200 C-160,-230 -150,-260 -120,-260Z" fill="{c}" stroke="{PAP}" stroke-width="12"/>'
       f'<rect x="-120" y="-120" width="240" height="190" rx="10" fill="{PAP}"/>'
       f'<text x="0" y="-25" font-family="Anton" font-size="66" fill="{c}" text-anchor="middle">SHAM</text><text x="0" y="50" font-family="Anton" font-size="66" fill="{INK}" text-anchor="middle">POO</text>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r}) scale({s})">{o}</g>'
def bubble(x,y,r):return f'<g filter="url(#sh)"><circle cx="{x}" cy="{y}" r="{r}" fill="#ffffff" opacity=".85" stroke="{PAP}" stroke-width="5"/><circle cx="{x-r*.35}" cy="{y-r*.35}" r="{r*.22}" fill="#fff"/></g>'
def cal(x,y):
    o=f'<rect x="-420" y="-170" width="840" height="340" fill="{PAP}" stroke="{INK}" stroke-width="8"/><rect x="-420" y="-170" width="840" height="80" fill="#e0261c"/>'
    for i,d in enumerate(['MON','TUE','WED','THU']):
        cx=-315+i*210;o+=f'<text x="{cx}" y="-112" font-family="Anton" font-size="46" fill="{PAP}" text-anchor="middle">{d}</text><rect x="{cx-90}" y="-80" width="180" height="230" fill="none" stroke="{INK}" stroke-width="4" opacity=".4"/>'
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate(-2)">{o}</g>'
def xmark(x,y):return mark(f'M{x-60},{y-60} L{x+60},{y+60} M{x+60},{y-60} L{x-60},{y+60}',20,RED)
def label(x,y,t,c=INK,f=PAP,s=60,seed=1,rot=0):
    w=len(t)*s*.5+60;return strip(x,y,w,s*1.45,t,s,f,c,seed,rot)
B1='#7fc8c2';B1D='#4fa39c'
S=dict(
 bg1=bg(B1,B1D,411,'u',1250)+tiles('#ffffff','#bfe6e2'),sh1=showerhead(780,300),dr1=drain(540,960),cl1=g(clump(1),'translate(540,900)'),
 h1=strip(60,190,960,150,'WASHING = BALD?',124,PAP,INK,3,-2),ev=label(140,1280,'EVERY DAY?',PAP,RED,62,21,-3),
 bg2=bg('#14213d','#0b1428',412,'l',1340),st2=strand(540,330,700,HAIR,22,True,70),sc2=suitcase(0,0,1),
 lv=strip(60,1230,960,150,'IT WAS LEAVING ANYWAY',104,YEL,INK,5,-2),
 bg3=bg('#ffcf24','#e0a800',413,'u',1340),sp3=scalp(90,1000),
 g1=strand(250,560,440,HAIR,16,True,30),g2=strand(540,700,300,'#8a6a52',16,True,20),
 l1=label(150,430,'GROW',PAP,INK,60,23,-4),l2=label(450,560,'REST',PAP,BLU,60,24,3),l3=label(700,430,'LET GO',INK,PAP,60,25,-3),
 bg4=bg('#ff8c69','#e0623e',414,'l',1340),dz=big(540,720,230,'DOZENS',INK,-5),ys=label(300,330,'YOU SHED...',PAP,INK,70,41,-3),ed=strip(60,1230,960,150,'EVERY SINGLE DAY',120,PAP,INK,7,-2),
 dm=strip(70,1570,820,70,'AMERICAN ACADEMY OF DERMATOLOGY',32,INK,PAP,26,.6,AB),fs=strand(0,0,260,HAIR,10,True,26),
 bg5=bg('#b8a1e3','#8f76c4',415,'u',1340),hd=head(540,760,1),bt=bottle(860,1020,.62,14),
 tg=label(90,300,'TANGLED IN',PAP,INK,60,27,-4),rl=strip(60,1230,960,150,'RINSED LOOSE',140,PAP,BLU,9,-2),bb=bubble(0,0,40),
 bg6=bg('#3f9a78','#2c7259',416,'l',1340),src=strip(70,1570,560,70,'CLEVELAND CLINIC',32,INK,PAP,18,.6,AB),
 wb=label(110,300,'DR. WILMA BERGFELD',INK,PAP,52,28,-3),cs=label(120,560,'WASHING CAUSES IT?',PAP,INK,62,29,2),k6=mark('M120,640 L1000,600',24,RED),
 fr=strip(60,900,960,170,'ONLY FREES',150,YEL,INK,11,-2),rh=strip(100,1090,880,130,'RESTING HAIRS',110,PAP,INK,12,2),
 bg7=bg('#f4a261','#d9803a',417,'u',1340),cd=cal(540,520),x1=xmark(225,560),x2=xmark(435,560),x3=xmark(645,560),
 dr7=drain(540,1000,.8),cl7=g(clump(1.7,9),'translate(540,900)'),sc7=big(840,1000,260,'!',RED,8),dy=strip(60,1250,960,150,'DAYS OF HAIR AT ONCE',100,PAP,INK,13,-2),
 bg8=bg(B1,B1D,411,'u',1250)+tiles('#ffffff','#bfe6e2'),sh8=showerhead(780,300),dr8=drain(540,960),cl8=g(clump(1),'translate(540,900)'),
 myth=strip(70,190,940,150,'WASHING = BALD',124,PAP,INK,19,2),k8=mark('M110,320 L980,200',26,RED),
 bt8=bottle(0,0,.5,0),fride=label(560,1250,'FREE RIDE',INK,YEL,70,32,-4))
render(S)
