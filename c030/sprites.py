import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','collage'))
from kit import *
SK='#f2c29b';PJ='#8ec5f0';PJ2='#5f9fd6';CAP='#e0261c'
def stripes(x,y,w,h,step=34):
    return ''.join(f'<rect x="{x}" y="{y+i}" width="{w}" height="14" fill="{PJ2}"/>' for i in range(10,h-10,step))
def head(eyes='shut'):
    e={'shut':f'<path d="M222,152 q16,14 32,0" fill="none" stroke="{INK}" stroke-width="7" stroke-linecap="round"/>',
       'wide':f'<circle cx="238" cy="146" r="17" fill="#fff" stroke="{INK}" stroke-width="5"/><circle cx="244" cy="148" r="7" fill="{INK}"/>'}[eyes]
    m=f'<ellipse cx="262" cy="196" rx="9" ry="11" fill="{INK}"/>' if eyes=='shut' else f'<path d="M244,198 q14,-10 28,4" fill="none" stroke="{INK}" stroke-width="6" stroke-linecap="round"/>'
    return (f'<circle cx="200" cy="160" r="86" fill="{SK}" stroke="{PAP}" stroke-width="11"/>'
            f'<path d="M108,140 C110,60 200,30 300,60 C340,74 372,108 380,160 L350,150 C320,110 250,96 120,150Z" fill="{CAP}" stroke="{PAP}" stroke-width="10" stroke-linejoin="round"/>'
            f'<circle cx="384" cy="170" r="26" fill="#fff" stroke="{PAP}" stroke-width="6"/>'
            f'<circle cx="286" cy="170" r="13" fill="{SK}"/>'+e+m+
            f'<path d="M140,135 C175,118 235,112 300,122" fill="none" stroke="#b81c14" stroke-width="5"/>')
def body(arms='fwd'):
    o=''
    o+=f'<path d="M175,520 L150,760" stroke="{PAP}" stroke-width="72" stroke-linecap="round"/><path d="M175,520 L150,760" stroke="{PJ}" stroke-width="58" stroke-linecap="round"/>'
    o+=f'<path d="M245,520 L310,745" stroke="{PAP}" stroke-width="72" stroke-linecap="round"/><path d="M245,520 L310,745" stroke="{PJ}" stroke-width="58" stroke-linecap="round"/>'
    o+=f'<ellipse cx="160" cy="784" rx="50" ry="24" fill="{SK}" stroke="{PAP}" stroke-width="8"/><ellipse cx="328" cy="770" rx="50" ry="24" fill="{SK}" stroke="{PAP}" stroke-width="8"/>'
    o+=f'<rect x="125" y="236" width="170" height="310" rx="60" fill="{PJ}" stroke="{PAP}" stroke-width="11"/>'+stripes(135,240,150,300)
    if arms=='fwd':
        for yy in (285,315):o+=f'<path d="M240,{yy} L430,{yy-12}" stroke="{PAP}" stroke-width="62" stroke-linecap="round"/><path d="M240,{yy} L430,{yy-12}" stroke="{PJ}" stroke-width="48" stroke-linecap="round"/><circle cx="452" cy="{yy-14}" r="27" fill="{SK}" stroke="{PAP}" stroke-width="7"/>'
    else:
        o+=f'<path d="M240,290 L360,170 L440,70" fill="none" stroke="{PAP}" stroke-width="62" stroke-linecap="round" stroke-linejoin="round"/><path d="M240,290 L360,170 L440,70" fill="none" stroke="{PJ}" stroke-width="48" stroke-linecap="round" stroke-linejoin="round"/><circle cx="452" cy="54" r="36" fill="{SK}" stroke="{PAP}" stroke-width="8"/>'
        o+=f'<path d="M200,300 L120,420" stroke="{PAP}" stroke-width="62" stroke-linecap="round"/><path d="M200,300 L120,420" stroke="{PJ}" stroke-width="48" stroke-linecap="round"/>'
    return o
def man(x,y,s,eyes='shut',arms='fwd',flip=False):
    f=f' translate(500 0) scale(-1 1)' if flip else ''
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s}){f}">'+body(arms)+head(eyes)+'</g>'
def zz(x,y,s,c=PAP):
    return ''.join(tx(x+i*55*s,y-i*60*s,int(90*s*(1+i*.3)),'Z',c,'Anton',-12) for i in range(3))
def heart(x,y,s,crack=True):
    p=f'<path d="M0,60 C-130,-30 -110,-150 -40,-150 C-10,-150 0,-120 0,-100 C0,-120 10,-150 40,-150 C110,-150 130,-30 0,60Z" fill="{RED}" stroke="{PAP}" stroke-width="14" stroke-linejoin="round"/>'
    if crack:p+=f'<path d="M-6,-96 L14,-60 L-14,-30 L10,0 L-4,40" fill="none" stroke="{INK}" stroke-width="12" stroke-linejoin="round"/>'
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})">{p}</g>'
moon=f'<g filter="url(#sh2)"><circle cx="840" cy="420" r="120" fill="#fff3b8" stroke="{PAP}" stroke-width="10"/><circle cx="905" cy="380" r="110" fill="#26326e"/></g>'
stars=''.join(f'<path transform="translate({a} {b}) scale({s})" d="M0,-30 L8,-8 L30,0 L8,8 L0,30 L-8,8 L-30,0 L-8,-8Z" fill="{YEL}"/>' for a,b,s in [(120,420,1),(330,330,.7),(560,440,.9),(980,600,.6),(700,300,.6)])
def bedf(x,y):
    return (f'<g filter="url(#sh2)" transform="translate({x} {y})"><rect x="0" y="0" width="40" height="360" fill="#8a5a3b" stroke="{PAP}" stroke-width="8"/>'
            f'<rect x="740" y="120" width="40" height="240" fill="#8a5a3b" stroke="{PAP}" stroke-width="8"/>'
            f'<rect x="20" y="180" width="760" height="90" fill="#f5f1e8" stroke="{PAP}" stroke-width="8"/>'
            f'<rect x="40" y="200" width="420" height="40" rx="20" fill="#fff"/></g>')
def blanket(x,y): return f'<g filter="url(#sh)"><path d="M{x},{y} C{x+120},{y-60} {x+380},{y-50} {x+560},{y-10} L{x+560},{y+110} L{x},{y+110}Z" fill="#f48fb1" stroke="{PAP}" stroke-width="10"/>'+''.join(f'<circle cx="{x+60+i*95}" cy="{y+50}" r="14" fill="#fff" opacity=".8"/>' for i in range(6))+'</g>'
def fist(x,y,s,r=0):
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r}) scale({s})"><rect x="-70" y="-60" width="140" height="120" rx="40" fill="{SK}" stroke="{PAP}" stroke-width="10"/>'+''.join(f'<path d="M{-40+i*30},-56 v40" stroke="#c98e66" stroke-width="6" stroke-linecap="round"/>' for i in range(4))+'</g>'
def whoosh(x,y): return ''.join(mark(f'M{x},{y+i*55} q-120,{-20+i*10} -240,{-10+i*15}',16,PAP) for i in range(3))
def hand(x,y,s,r=0):
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r}) scale({s})"><rect x="-260" y="-40" width="220" height="80" fill="#fff" stroke="{PAP}" stroke-width="8"/><path d="M-50,-50 h90 a36,36 0 0 1 0,72 h-10 v-10 h40 a22,22 0 0 1 0,44 h-120Z" fill="{SK}" stroke="{PAP}" stroke-width="9"/></g>'
def qm(x,y,s,r): return big(x,y,s,'?',YEL,r)
def clock(x,y,hh,mm,face=PAP):
    a,b=hh%12*30+mm*.5,mm*6
    return (f'<g filter="url(#sh2)" transform="translate({x} {y})"><circle r="150" fill="{INK}"/><circle r="132" fill="{face}"/>'+
            ''.join(f'<path d="M0,-118 V-98" stroke="{INK}" stroke-width="8" transform="rotate({i*30})"/>' for i in range(12))+
            f'<path d="M0,0 V-72" stroke="{INK}" stroke-width="16" stroke-linecap="round" transform="rotate({a})"/><path d="M0,0 V-104" stroke="{RED}" stroke-width="10" stroke-linecap="round" transform="rotate({b})"/><circle r="12" fill="{INK}"/></g>')
sun=f'<g filter="url(#sh2)" transform="translate(860 420)">'+''.join(f'<path d="M0,-150 L22,-100 L-22,-100Z" fill="#ff7a1a" transform="rotate({i*30})"/>' for i in range(12))+f'<circle r="95" fill="{YEL}" stroke="{PAP}" stroke-width="10"/></g>'
def brainhead():
    return (f'<g filter="url(#sh2)"><path d="M300,1180 L300,1060 C190,1010 160,880 190,760 C230,600 380,520 540,520 C730,520 870,650 880,820 C890,900 860,950 900,1010 L860,1030 C870,1080 850,1110 800,1110 L760,1180Z" fill="#26326e" stroke="{PAP}" stroke-width="14"/>'
            f'<clipPath id="cp"><path d="M200,600 C230,560 380,520 540,520 C700,520 840,610 870,760 L200,760Z"/></clipPath>'
            f'<g clip-path="url(#cp)"><rect x="150" y="500" width="760" height="270" fill="{YEL}"/></g>'
            f'<path d="M205,760 H880" stroke="{PAP}" stroke-width="10" stroke-dasharray="26 16"/></g>')
floor=torn(-60,1180,1200,800,'#1a2350',9,-1,'t',10)
S=dict(
 bg1=bg('#26326e','#1a2350',31,'u',1200),moon=moon,stars=stars,floor=floor,
 man1=man(120,430,.95),z1=zz(330,470,.8),
 t3=big(790,820,210,'3AM',YEL,6),
 h1=strip(70,190,800,150,'NEVER WAKE HIM?',104,YEL,INK,5,-2),
 heart=heart(800,1170,1.05),h2=strip(90,1250,600,130,'STOPS HIS HEART?',96,RED,PAP,6,-1.5),
 bg2=bg('#7fd1b9','#4fae93',32,'l',1260),pa=strip(70,190,760,150,'PARTLY AWAKE',128,INK,PAP,41,-2),
 brain=brainhead(),aw=strip(330,600,330,100,'AWAKE',80,INK,YEL,42,-2),sl=strip(380,860,360,100,'ASLEEP',80,PAP,INK,43,2),z2=zz(640,1010,.6,YEL),
 meter=torn(80,1230,920,170,PAP,44,-.5,'tblr',6),
 bg3=bg('#ff8a3d','#e0661c',33,'u',1240),wk=strip(70,190,720,150,'WAKE HIM FAST',108,INK,PAP,51,-2),
 man3=man(120,420,.95,'wide','fwd'),q1=qm(760,640,230,-10),q2=qm(930,500,160,12),cs=strip(560,760,450,120,'CONFUSED',100,PAP,INK,52,3),
 grab=hand(330,780,1.2,0),man4=man(40,420,.95,'wide','up'),fist=fist(520,440,1.1,-20),wh=whoosh(830,450),
 sw=strip(560,800,450,130,'SWING!',120,RED,PAP,53,-3),
 bg4=bg('#5bb8f0','#3b8fd0',34,'l',1240),gd=strip(70,190,760,150,'GUIDE HIM BACK',112,PAP,INK,61,-2),
 man5=man(70,430,.85),path=mark('M450,1060 C560,1000 660,990 760,1040',18,PAP),
 bed=g(bedf(0,0),'translate(450 900) scale(.72)'),gent=strip(80,1230,760,120,'GENTLY. NO GRABBING.',80,YEL,INK,62,-1.5),src=strip(70,1570,880,70,'NHS · SLEEP FOUNDATION · UAMS HEALTH',32,INK,PAP,63,.6,AB),
 bg5=bg('#ffb38a','#f08a5d',35,'u',1260),sun=sun,am=strip(70,190,520,150,'7 A.M.',128,INK,PAP,71,-2),
 bed2=bedf(150,760),sleeper=g(head(),'translate(230 760) rotate(-80 200 160) scale(.8)'),blk=blanket(300,950),
 bub=torn(560,560,330,230,PAP,72,3,'tblr',9),bq=big(725,745,190,'?',INK,0),mem=strip(120,1250,840,130,'NO MEMORY OF IT',112,BLU,PAP,73,-1.5),
 bg6=bg('#26326e','#1a2350',36,'l',1200),never=strip(70,190,800,170,'NEVER WAKE HIM',128,YEL,INK,81,-2),
 k1=mark('M100,330 L860,215',30,RED),k2=mark('M110,215 L860,335',30,RED),
 heart2=heart(830,740,.8,False),safe=strip(570,840,450,120,'HE\'S FINE',104,PAP,INK,82,3),
 face=strip(80,1240,900,150,'WATCH YOUR FACE',128,RED,PAP,83,-2),fist2=fist(760,1060,.9,15))
render(S)
