import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','collage'))
from kit import *
SK='#d9a066';SKD='#b57d45'
def battery(x,y,lvl=.12,col=RED,s=1,r=0):
    w=300;o=(f'<rect x="-150" y="-80" width="{w}" height="160" rx="26" fill="{PAP}" stroke="{INK}" stroke-width="14"/>'
       f'<rect x="150" y="-34" width="34" height="68" rx="8" fill="{INK}"/>'
       f'<rect x="-132" y="-62" width="{(w-36)*lvl:.0f}" height="124" rx="14" fill="{col}"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r}) scale({s})">{o}</g>'
def card(x,y,c,icon,face='open',s=1,r=0):
    eyes={'open':f'<circle cx="-50" cy="-10" r="16" fill="{INK}"/><circle cx="50" cy="-10" r="16" fill="{INK}"/>',
          'sleep':f'<path d="M-75,-10 Q-50,12 -25,-10 M25,-10 Q50,12 75,-10" stroke="{INK}" stroke-width="10" fill="none" stroke-linecap="round"/>',
          'dizzy':f'<path d="M-70,-30 L-30,10 M-30,-30 L-70,10 M30,-30 L70,10 M70,-30 L30,10" stroke="{INK}" stroke-width="10" stroke-linecap="round"/>'}[face]
    o=(f'<rect x="-170" y="-230" width="340" height="460" rx="40" fill="{c}" stroke="{PAP}" stroke-width="12"/>'
       f'<rect x="-170" y="-230" width="340" height="70" rx="30" fill="{INK}" fill-opacity=".22"/>'
       f'<g transform="translate(0 -110)">{icon}</g><g transform="translate(0 90)">{eyes}'
       +(f'<path d="M-30,60 Q0,85 30,60" stroke="{INK}" stroke-width="9" fill="none" stroke-linecap="round"/>' if face=='open' else f'<ellipse cx="0" cy="62" rx="16" ry="12" fill="{INK}"/>')+'</g>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r}) scale({s})">{o}</g>'
IC_GAME=f'<rect x="-70" y="-30" width="140" height="60" rx="30" fill="{PAP}"/><path d="M-40,-12 L-40,12 M-52,0 L-28,0" stroke="{INK}" stroke-width="8"/><circle cx="35" cy="-6" r="8" fill="{RED}"/><circle cx="50" cy="8" r="8" fill="{BLU}"/>'
IC_MAP=f'<path d="M0,40 C-40,0 -40,-40 0,-45 C40,-40 40,0 0,40Z" fill="{RED}" stroke="{PAP}" stroke-width="6"/><circle cx="0" cy="-12" r="12" fill="{PAP}"/>'
IC_CHAT=f'<rect x="-60" y="-40" width="120" height="70" rx="24" fill="{PAP}"/><path d="M-30,28 L-40,50 L-6,30Z" fill="{PAP}"/>'
def phone(x,y,s=1,r=0):
    o=(f'<rect x="-290" y="-520" width="580" height="1040" rx="80" fill="{INK}" stroke="{PAP}" stroke-width="12"/>'
       f'<rect x="-255" y="-480" width="510" height="960" rx="54" fill="#2e3a59"/><rect x="-60" y="-470" width="120" height="26" rx="13" fill="{INK}"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r}) scale({s})">{o}</g>'
def thumb(x,y,r=0,band=False):
    o=(f'<rect x="-120" y="40" width="240" height="420" fill="#3f9a78" stroke="{PAP}" stroke-width="10"/>'
       f'<rect x="-130" y="-120" width="260" height="210" rx="70" fill="{SK}" stroke="{PAP}" stroke-width="10"/>'
       f'<rect x="-120" y="-330" width="96" height="260" rx="48" fill="{SK}" stroke="{PAP}" stroke-width="10"/>'
       f'<rect x="-104" y="-320" width="62" height="56" rx="20" fill="#f2c9a0"/>'
       f'<path d="M-10,-60 L110,-60 M-10,-5 L110,-5 M-10,45 L110,45" stroke="{SKD}" stroke-width="7"/>'
       +(f'<rect x="-128" y="-210" width="112" height="44" rx="10" fill="{RED}" stroke="{PAP}" stroke-width="6"/><path d="M-128,-188 L-16,-188" stroke="{PAP}" stroke-width="6"/>' if band else ''))
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r})">{o}</g>'
def ice(x,y):
    o=(f'<rect x="-230" y="-290" width="460" height="580" rx="30" fill="#bde6ff" fill-opacity=".55" stroke="{PAP}" stroke-width="12"/>'
       f'<path d="M-180,-240 L-110,-240 M-190,-200 L-150,-200 M120,200 L180,140 M140,240 L190,190" stroke="{PAP}" stroke-width="12" stroke-linecap="round"/>')
    return f'<g filter="url(#sh)" transform="translate({x} {y}) rotate(3)">{o}</g>'
def pause(x,y):return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate(-6)"><circle r="130" fill="{YEL}" stroke="{PAP}" stroke-width="12"/><rect x="-55" y="-60" width="38" height="120" rx="8" fill="{INK}"/><rect x="17" y="-60" width="38" height="120" rx="8" fill="{INK}"/></g>'
def chip(x,y,face='strain'):
    pins=''.join(f'<rect x="{k}" y="-210" width="26" height="50" fill="#c9a227"/><rect x="{k}" y="160" width="26" height="50" fill="#c9a227"/><rect x="-210" y="{k}" width="50" height="26" fill="#c9a227"/><rect x="160" y="{k}" width="50" height="26" fill="#c9a227"/>' for k in range(-130,131,65))
    f=(f'<path d="M-90,-40 L-30,-20 M90,-40 L30,-20" stroke="{PAP}" stroke-width="12" stroke-linecap="round"/><circle cx="-55" cy="10" r="14" fill="{PAP}"/><circle cx="55" cy="10" r="14" fill="{PAP}"/>'
       f'<rect x="-60" y="60" width="120" height="40" rx="12" fill="{PAP}"/><path d="M-60,80 L60,80 M-20,60 L-20,100 M20,60 L20,100" stroke="{INK}" stroke-width="5"/>')
    o=pins+f'<rect x="-170" y="-170" width="340" height="340" rx="30" fill="#30343f" stroke="{PAP}" stroke-width="12"/>'+f
    return f'<g filter="url(#sh2)" transform="translate({x} {y})">{o}</g>'
def xmark(x,y,s=1):return mark(f'M{x-70*s},{y-70*s} L{x+70*s},{y+70*s} M{x+70*s},{y-70*s} L{x-70*s},{y+70*s}',26,RED)
def tick(x,y):return mark(f'M{x-50},{y} L{x-12},{y+44} L{x+62},{y-54}',24,GRN)
def dumbbell(x,y):return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate(-8)"><rect x="-150" y="-12" width="300" height="24" fill="#8d979e"/><rect x="-190" y="-70" width="60" height="140" rx="12" fill="{INK}" stroke="{PAP}" stroke-width="8"/><rect x="130" y="-70" width="60" height="140" rx="12" fill="{INK}" stroke="{PAP}" stroke-width="8"/></g>'
def label(x,y,t,c=INK,f=PAP,s=60,seed=1,rot=0):
    w=len(t)*s*.5+60;return strip(x,y,w,s*1.45,t,s,f,c,seed,rot)
LI='#c5e86c';LID='#9bc43f'
S=dict(
 # 1 hero: phone switcher, battery 10%, thumb swiping
 bg1=bg(LI,LID,431,'u',1250),ph1=phone(470,880,.95),bt1=battery(470,520,.12,RED,.8),
 ca=card(0,0,'#e76f51',IC_GAME),cb=card(0,0,'#2a9d8f',IC_MAP),cc=card(0,0,'#8e7dbe',IC_CHAT),
 th1=thumb(0,0,-18),h1=strip(50,190,980,150,'CLOSE APPS = MORE BATTERY?',84,PAP,INK,3,-2),pc=big(860,620,150,'10%',RED,8),
 # 2 asleep
 bg2=bg('#1d2b53','#111a36',432,'l',1340),s1=card(260,820,'#e76f51',IC_GAME,'sleep',.8,-6),s2=card(560,760,'#2a9d8f',IC_MAP,'sleep',.8,3),s3=card(850,840,'#8e7dbe',IC_CHAT,'sleep',.8,7),
 an=strip(60,1190,960,150,'ASLEEP, NOT RUNNING',112,YEL,INK,5,-2),
 # 3 frozen
 bg3=bg('#f4a259','#d9822b',433,'u',1340),fc=card(540,800,'#e76f51',IC_GAME,'open',1.05,0),ic=ice(540,800),pz=pause(840,470),
 fz=strip(60,1190,960,150,'FROZEN IN PLACE',124,PAP,INK,7,2),
 # 4 saves battery, pops back
 bg4=bg('#9ee6cf','#6cc7aa',434,'l',1340),bt4=battery(540,470,1,GRN,1.6,-3),sv=label(140,650,'SAVES BATTERY',PAP,INK,64,41,-3),
 pb=card(0,0,'#2a9d8f',IC_MAP,'open',.7),f4=card(790,960,'#e76f51',IC_GAME,'sleep',.6,6),i4=g(ice(0,0),'translate(790 960) scale(.6)'),pf=label(560,1120,'POPS BACK FAST',INK,YEL,56,42,4),
 src1=strip(70,1570,860,70,'ANDROID OPEN SOURCE PROJECT (GOOGLE)',32,INK,PAP,16,.6,AB),
 # 5 swipe away -> load from scratch
 bg5=bg('#ffd23f','#e8b500',435,'u',1340),ph5=phone(540,860,.9),sw=card(0,0,'#8e7dbe',IC_CHAT,'open',.95),th5=thumb(0,0,-14),
 ld=strip(60,1190,960,150,'LOADING... FROM SCRATCH',100,PAP,INK,9,-2),
 # 6 processor harder, battery pays
 bg6=bg('#e63946','#b8222f',436,'l',1340),cp=chip(540,700),wh=strip(60,1000,960,150,'WORKS HARDER',130,PAP,INK,11,2),
 bt6=battery(0,0,1,GRN,1.1),yp=strip(60,1190,960,150,'YOUR BATTERY PAYS',116,YEL,INK,13,-2),
 # 7 apple: only if stuck
 bg7=bg('#a8dadc','#7fbfc2',437,'u',1340),st=card(400,780,'#e76f51',IC_GAME,'dizzy',1,-4),nr=label(560,470,'NOT RESPONDING',PAP,RED,56,44,5),
 x7=xmark(400,780,1.6),only=strip(60,1190,960,150,'CLOSE IT ONLY IF IT\'S STUCK',92,PAP,INK,15,-2),
 src2=strip(70,1570,420,70,'APPLE SUPPORT',32,INK,PAP,18,.6,AB),
 # 8 loop: back to the lime switcher, thumb workout
 bg8=bg(LI,LID,431,'u',1250),ph8=phone(470,880,.95),bt8=battery(470,520,.12,RED,.8),
 myth=strip(50,190,980,150,'CLOSE APPS = MORE BATTERY',86,PAP,INK,19,2),k8=mark('M90,330 L990,210',26,RED),
 th8=thumb(0,0,-10,True),db=dumbbell(0,0),td=label(80,1110,'THUMB DAY',PAP,INK,72,46,-5),rep=big(0,0,96,'REP!',YEL,0))
render(S)
