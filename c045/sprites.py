import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','collage'))
from kit import *
# Case 045: charging overnight ruins the battery? Night bedroom, nightstand phone, villain pillow.
NAV='#24204a';NAVD='#15122e';WOOD='#a0643a';WOODD='#6e4224'
def phone(x,y,s=1,r=0,body=INK,screen='#2e3a59',cap=False,eyes=None):
    o=(f'<rect x="-170" y="-310" width="340" height="620" rx="54" fill="{body}" stroke="{PAP}" stroke-width="12"/>'
       f'<rect x="-145" y="-280" width="290" height="560" rx="36" fill="{screen}"/><rect x="-40" y="-272" width="80" height="20" rx="10" fill="{body}"/>')
    if eyes=='sleep':o+=f'<path d="M-90,-40 Q-60,-15 -30,-40 M30,-40 Q60,-15 90,-40" stroke="{PAP}" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M-25,40 Q0,60 25,40" stroke="{PAP}" stroke-width="9" fill="none" stroke-linecap="round"/>'
    if eyes=='wink':o+=f'<path d="M-95,-40 Q-60,-15 -25,-40" stroke="{PAP}" stroke-width="11" fill="none" stroke-linecap="round"/><circle cx="60" cy="-40" r="20" fill="{PAP}"/><path d="M-40,40 Q0,80 40,40" stroke="{PAP}" stroke-width="10" fill="none" stroke-linecap="round"/>'
    if cap:o+=f'<path d="M-150,-300 C-120,-470 120,-470 170,-300Z" fill="{RED}" stroke="{PAP}" stroke-width="10"/><path d="M150,-380 C230,-360 250,-290 230,-250" stroke="{RED}" stroke-width="28" fill="none" stroke-linecap="round"/><circle cx="232" cy="-240" r="34" fill="{PAP}"/><rect x="-170" y="-320" width="350" height="44" rx="20" fill="{PAP}"/>'
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r}) scale({s})">{o}</g>'
def cable(x,y,col='#f5f1e8'):
    return f'<g filter="url(#sh)"><path d="M{x},{y} C{x},{y+180} {x-260},{y+120} {x-300},{y+420}" stroke="{col}" stroke-width="22" fill="none" stroke-linecap="round"/><rect x="{x-24}" y="{y-20}" width="48" height="60" rx="8" fill="{col}"/></g>'
def stand(x,y):
    return f'<g filter="url(#sh2)" transform="translate({x} {y})"><rect x="-330" y="-40" width="660" height="90" rx="14" fill="{WOOD}" stroke="{PAP}" stroke-width="10"/><rect x="-300" y="50" width="600" height="300" fill="{WOODD}" stroke="{PAP}" stroke-width="10"/><rect x="-60" y="150" width="120" height="30" rx="12" fill="{YEL}"/></g>'
def moon(x,y,s=1):return f'<g filter="url(#sh)" transform="translate({x} {y}) scale({s})"><circle r="110" fill="#fff3b0"/><circle cx="55" cy="-30" r="100" fill="{NAV}"/></g>'
def pillow(x,y,s=1,face=None,r=0):
    o=f'<path d="M-300,-120 C-180,-170 180,-170 300,-120 C340,0 340,60 300,130 C180,170 -180,170 -300,130 C-340,40 -340,-40 -300,-120Z" fill="#f2f2f7" stroke="{PAP}" stroke-width="12"/><path d="M-250,-60 C-150,-90 150,-90 250,-60" stroke="#c9c9d6" stroke-width="10" fill="none"/>'
    if face=='villain':o+=(f'<path d="M-130,-40 L-50,-10 M130,-40 L50,-10" stroke="{INK}" stroke-width="14" stroke-linecap="round"/><circle cx="-80" cy="10" r="16" fill="{INK}"/><circle cx="80" cy="10" r="16" fill="{INK}"/>'
        f'<path d="M-120,70 C-80,40 -30,50 0,70 C30,50 80,40 120,70 C90,90 40,80 0,80 C-40,80 -90,90 -120,70Z" fill="{INK}"/><path d="M-120,70 q-30,-10 -40,-40 M120,70 q30,-10 40,-40" stroke="{INK}" stroke-width="10" fill="none" stroke-linecap="round"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r}) scale({s})">{o}</g>'
def battery(x,y,s=1,r=0,face=None):
    o=(f'<rect x="-160" y="-260" width="320" height="520" rx="40" fill="{PAP}" stroke="{INK}" stroke-width="16"/><rect x="-60" y="-300" width="120" height="44" rx="10" fill="{INK}"/>')
    if face=='sweat':o+=(f'<g transform="translate(0 330)"></g>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r}) scale({s})">{o}</g>'
def stove(x,y):
    fl=''.join(f'<path d="M{k},40 C{k-40},-20 {k-10},-70 {k},-110 C{k+20},-60 {k+50},-30 {k},40Z" fill="{["#ff8c1a",RED,YEL][i%3]}" stroke="{PAP}" stroke-width="6"/>' for i,k in enumerate(range(-150,151,75)))
    return f'<g filter="url(#sh2)" transform="translate({x} {y})">{fl}<rect x="-260" y="30" width="520" height="70" rx="14" fill="#4a4f59" stroke="{PAP}" stroke-width="10"/></g>'
def clock(x,y,s=1,h=7,m=0,ring=False):
    ha=(h%12+m/60)*30;ma=m*6
    o=(f'<circle r="190" fill="{PAP}" stroke="{INK}" stroke-width="18"/>'+''.join(f'<path d="M0,-160 L0,-135" stroke="{INK}" stroke-width="10" transform="rotate({a})"/>' for a in range(0,360,30))+
       f'<path d="M0,0 L0,-95" stroke="{INK}" stroke-width="16" stroke-linecap="round" transform="rotate({ha})"/><path d="M0,0 L0,-140" stroke="{RED}" stroke-width="10" stroke-linecap="round" transform="rotate({ma})"/><circle r="14" fill="{INK}"/>')
    if ring:o=f'<circle cx="-130" cy="-170" r="60" fill="{YEL}" stroke="{INK}" stroke-width="12"/><circle cx="130" cy="-170" r="60" fill="{YEL}" stroke="{INK}" stroke-width="12"/>'+o
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})">{o}</g>'
def flame(x,y,s=1):
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})"><path d="M0,260 C-200,240 -230,40 -120,-80 C-110,0 -60,10 -50,-20 C-80,-160 0,-260 40,-300 C30,-200 120,-160 160,-60 C190,20 200,240 0,260Z" fill="#ff8c1a" stroke="{PAP}" stroke-width="14"/><path d="M0,230 C-100,220 -110,100 -40,30 C-30,80 0,90 10,60 C20,0 60,-40 70,-60 C80,20 120,60 110,130 C100,200 60,230 0,230Z" fill="{YEL}"/></g>'
def halo(x,y):return f'<g filter="url(#sh)"><ellipse cx="{x}" cy="{y}" rx="120" ry="34" fill="none" stroke="{YEL}" stroke-width="18"/></g>'
def charger(x,y,s=1):
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})"><rect x="-110" y="-120" width="220" height="220" rx="36" fill="{PAP}" stroke="{INK}" stroke-width="12"/><rect x="-60" y="-200" width="26" height="90" rx="6" fill="#9aa3ad"/><rect x="34" y="-200" width="26" height="90" rx="6" fill="#9aa3ad"/><path d="M-60,0 Q-40,20 -20,0 M20,0 Q40,20 60,0" stroke="{INK}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-30,50 Q0,75 30,50" stroke="{INK}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M0,100 C0,200 -120,200 -160,300" stroke="{PAP}" stroke-width="22" fill="none" stroke-linecap="round"/></g>'
def xmark(x,y,s=1):return mark(f'M{x-70*s},{y-70*s} L{x+70*s},{y+70*s} M{x+70*s},{y-70*s} L{x-70*s},{y+70*s}',26,RED)
def label(x,y,t,c=INK,f=PAP,s=60,seed=1,rot=0):
    w=len(t)*s*.5+60;return strip(x,y,w,s*1.45,t,s,f,c,seed,rot)
def stars(seed):
    import random;r=random.Random(seed);return '<g>'+''.join(f'<circle cx="{r.randint(40,1040)}" cy="{r.randint(160,1100)}" r="{r.choice([4,5,7])}" fill="#fff3b0" opacity=".8"/>' for _ in range(26))+'</g>'
S=dict(
 # 1 hero: night bedroom, phone charging on the nightstand, worry
 bg1=bg(NAV,NAVD,451,'u',1300),st1=stars(1),mo1=moon(880,420,.9),sd1=stand(540,1170),cb1=cable(540,1110),ph1=phone(540,760,.85),pl1=pillow(160,1000,.7,None,-8),
 h1=strip(40,190,1000,150,'CHARGING ALL NIGHT = DEAD BATTERY?',72,PAP,INK,3,-2),
 # 2 phone knows you're asleep
 bg2=bg('#ffd23f','#e8b500',452,'l',1340),ph2=phone(540,800,1,0,INK,'#2e3a59',True,'wink'),
 kn=strip(60,1190,960,150,'YOUR PHONE KNOWS',130,PAP,INK,5,-2),zz=big(0,0,110,'Zzz',INK,0),
 # 3 what wears a battery: full + hot
 bg3=bg('#e9c46a','#c9a243',453,'u',1340),bt3=battery(540,640,.95),sv3=stove(540,1000),
 fh=strip(60,1190,960,150,'FULL FOR HOURS + HEAT = WEAR',84,PAP,INK,7,2),p100=big(540,690,150,'100%',INK,0),
 # 4 iPhone waits at 80
 bg4=bg('#7fc8f8','#4fa3d9',454,'l',1340),ph4=phone(380,760,.95),mo4=moon(860,360,.7),
 w80=strip(470,920,560,140,'WAITS AT 80%',88,YEL,INK,9,3),ip=label(560,560,'IPHONE',PAP,INK,70,41,-4),
 # 5 full when you unplug, alarm 7:00
 bg5=bg('#ffafcc','#e888ab',455,'u',1340),ck5=clock(760,560,.85,7,0,True),ph5=phone(330,820,.85),
 fu=strip(60,1190,960,150,'FULL RIGHT WHEN YOU UNPLUG',90,PAP,INK,11,-2),src1=strip(70,1570,420,70,'APPLE SUPPORT',32,INK,PAP,16,.6,AB),
 # 6 Pixel: an hour before
 bg6=bg('#a7e8bd','#73c995',456,'l',1340),ph6=phone(330,800,.85,0,'#3f6f5a','#1f3b30'),ck6=clock(770,620,.8,6,0),
 px=label(130,300,'PIXEL',PAP,'#3f6f5a',72,43,-4),hb=strip(60,1190,960,150,'TOPS UP 1 HOUR BEFORE',100,PAP,INK,13,2),
 src2=strip(70,1570,560,70,'GOOGLE PIXEL PHONE HELP',32,INK,PAP,18,.6,AB),
 # 7 real enemy heat
 bg7=bg('#e63946','#b8222f',457,'u',1340),fl7=flame(540,720,1.1),en=strip(60,1190,960,150,'THE REAL ENEMY: HEAT',100,YEL,INK,15,-2),
 # 8 never under the pillow
 bg8=bg('#2a9d8f','#1f7a6f',458,'l',1340),ph8=phone(760,1000,.6,80),pl8=pillow(540,820,1.15),x8=xmark(820,560,1.2),
 np=strip(60,1190,960,150,'NEVER UNDER YOUR PILLOW',100,PAP,INK,17,2),src3=strip(70,1570,880,70,'THE CONVERSATION (MEENA JHA, CQUNIVERSITY)',30,INK,PAP,20,.6,AB),
 # 9 loop: back to the night bedroom, charger innocent, pillow villain
 bg9=bg(NAV,NAVD,451,'u',1300),st9=stars(1),mo9=moon(880,420,.9),sd9=stand(540,1170),ch9=charger(300,880,.9),hl9=halo(300,700),pl9=pillow(720,880,.8,'villain',6),
 myth=strip(40,190,1000,150,'CHARGING ALL NIGHT = DEAD BATTERY',72,PAP,INK,19,2),k9=mark('M80,330 L1000,210',26,RED),
 ng=label(110,1020,'NOT GUILTY',INK,GRN,60,46,-5),vl=label(560,1040,'VILLAIN',PAP,RED,72,47,5))
render(S)
