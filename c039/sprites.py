import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','collage'))
from kit import *
import random
TAN='#d9a066';TAND='#a8703c';TANL='#f2c995';WG='#8e939b';WGD='#5d636b';WGL='#c3c7cc';GR='#3c9a3c';GRD='#26742a';GRL='#7cc95a'
def body(x,y,s=1,c=TAN,d=TAND,l=TANL,tail=True):
    o=''
    for lx in(-150,-95,95,150):o+=f'<rect x="{lx-24}" y="40" width="48" height="210" rx="22" fill="{d if lx<0 else c}" stroke="{PAP}" stroke-width="9"/>'
    o+=f'<ellipse cx="0" cy="0" rx="230" ry="120" fill="{c}" stroke="{PAP}" stroke-width="12"/><ellipse cx="-20" cy="40" rx="150" ry="55" fill="{l}" opacity=".7"/>'
    if tail:o+=f'<path d="M-215,-40 C-290,-90 -300,-170 -260,-230" stroke="{PAP}" stroke-width="54" fill="none" stroke-linecap="round"/><path d="M-215,-40 C-290,-90 -300,-170 -260,-230" stroke="{c}" stroke-width="34" fill="none" stroke-linecap="round"/>'
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})">{o}</g>'
def head(x,y,s=1,c=TAN,d=TAND,l=TANL,wolf=False,grass=True,happy=False,flip=False):
    o=f'<path d="M-60,-120 L60,-60 L60,90 L-60,90Z" fill="{c}" stroke="{PAP}" stroke-width="10"/>'
    o+=f'<ellipse cx="40" cy="0" rx="120" ry="110" fill="{c}" stroke="{PAP}" stroke-width="12"/>'
    o+=(f'<path d="M110,10 L{300 if wolf else 250},50 C{320 if wolf else 270},70 {310 if wolf else 260},110 {280 if wolf else 230},115 L100,110Z" fill="{l}" stroke="{PAP}" stroke-width="10"/>'
        f'<ellipse cx="{300 if wolf else 250}" cy="62" rx="28" ry="22" fill="{INK}"/>')
    o+=(f'<path d="M-10,-80 L20,-210 L80,-90Z" fill="{d}" stroke="{PAP}" stroke-width="9"/>' if wolf else f'<path d="M-30,-70 C-110,-60 -120,80 -70,120 C-40,60 -20,0 10,-60Z" fill="{d}" stroke="{PAP}" stroke-width="9"/>')
    o+=(f'<path d="M80,-30 q20,-22 40,0" stroke="{INK}" stroke-width="10" fill="none" stroke-linecap="round"/>' if happy else f'<circle cx="100" cy="-25" r="17" fill="{INK}"/><circle cx="106" cy="-31" r="6" fill="#fff"/>')
    if happy:o+=f'<path d="M190,112 q20,70 -10,80 q-30,-5 -15,-70Z" fill="#ff6f8f" stroke="{PAP}" stroke-width="7"/>'
    if grass:
        for i,(a,b) in enumerate([(150,130),(180,150),(210,135),(235,155)]):o+=f'<path d="M{a},{b} q{-20+i*14},{70} {-10+i*25},{120}" stroke="{[GR,GRL,GRD,GR][i]}" stroke-width="16" fill="none" stroke-linecap="round"/>'
    fl=' scale(-1 1)' if flip else ''
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s}){fl}">{o}</g>'
def tufts(y,seed,n=16,col=(GR,GRD,GRL)):
    r=random.Random(seed);o=''
    for i in range(n):
        x=r.randint(-20,1100);h=r.randint(50,110)
        for k in(-1,0,1):o+=f'<path d="M{x},{y} q{k*14},{-h*.6} {k*26+r.randint(-6,6)},{-h}" stroke="{r.choice(col)}" stroke-width="13" fill="none" stroke-linecap="round"/>'
    return f'<g filter="url(#sh)">{o}</g>'
def clip(x,y):
    o=(f'<rect x="-300" y="-360" width="600" height="760" rx="26" fill="#b77b4a" stroke="{PAP}" stroke-width="10"/>'
       f'<rect x="-255" y="-300" width="510" height="660" fill="{PAP}"/><rect x="-90" y="-395" width="180" height="70" rx="16" fill="#c9d1d6" stroke="{PAP}" stroke-width="8"/>')
    for i in range(5):o+=f'<rect x="-210" y="{-30+i*70}" width="34" height="34" fill="none" stroke="{INK}" stroke-width="6"/><rect x="-150" y="{-22+i*70}" width="{300-i*30}" height="16" fill="{INK}" opacity=".25"/>'
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate(-3)">{o}</g>'
def bucket(x,y,s=1):
    o=(f'<path d="M-200,-180 L200,-180 L160,200 L-160,200Z" fill="#2457d6" stroke="{PAP}" stroke-width="12"/>'
       f'<ellipse cx="0" cy="-180" rx="200" ry="44" fill="#173a95" stroke="{PAP}" stroke-width="10"/>'
       f'<path d="M-190,-170 C-190,-380 190,-380 190,-170" stroke="#c9d1d6" stroke-width="16" fill="none"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})">{o}</g>'
def blade(x,y,s=1,r=0):
    o=f'<path d="M0,500 C-40,200 -30,-100 40,-520 C70,-120 70,220 40,500Z" fill="{GRL}" stroke="{PAP}" stroke-width="14"/><path d="M20,480 C10,150 20,-150 40,-480" stroke="{GRD}" stroke-width="8" fill="none"/>'
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r}) scale({s})">{o}</g>'
def plant(x,y,s=1):
    o=''.join(f'<path d="M0,0 q{a*.4},-80 {a},-170" stroke="{GRL}" stroke-width="14" fill="none" stroke-linecap="round"/><ellipse cx="{a}" cy="-175" rx="34" ry="18" fill="{GR}" stroke="{PAP}" stroke-width="5" transform="rotate({a/3} {a} -175)"/>' for a in(-90,-40,10,60,100))
    return f'<g filter="url(#sh)" transform="translate({x} {y}) scale({s})">{o}</g>'
def moon(x,y):return f'<g filter="url(#sh)"><circle cx="{x}" cy="{y}" r="90" fill="#fff4c2" stroke="{PAP}" stroke-width="8"/><circle cx="{x+40}" cy="{y-25}" r="78" fill="#1e2a5a"/></g>'
def spray(x,y,s=1):
    o=(f'<rect x="-110" y="-60" width="220" height="330" rx="40" fill="#ffffff" stroke="{PAP}" stroke-width="10"/><rect x="-80" y="40" width="160" height="120" fill="{GRN}"/>'
       f'<rect x="-50" y="-150" width="100" height="100" fill="{INK}"/><path d="M-50,-150 L-170,-150 L-170,-110 L-50,-110Z" fill="{INK}"/><path d="M50,-110 L110,-40" stroke="{INK}" stroke-width="22" stroke-linecap="round"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})">{o}</g>'
def vet(x,y):
    o=f'<circle cx="0" cy="0" r="170" fill="{PAP}" stroke="{INK}" stroke-width="10"/><rect x="-45" y="-120" width="90" height="240" fill="{RED}"/><rect x="-120" y="-45" width="240" height="90" fill="{RED}"/>'
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate(6)">{o}</g>'
def bowl(x,y):
    o=f'<path d="M-200,0 L200,0 C190,150 -190,150 -200,0Z" fill="#ff6f8f" stroke="{PAP}" stroke-width="12"/>'
    r=random.Random(9)
    for i in range(14):a=r.randint(-170,170);o=f'<path d="M{a},5 q{r.randint(-20,20)},-60 {r.randint(-30,30)},-{r.randint(70,120)}" stroke="{r.choice([GR,GRL,GRD])}" stroke-width="14" fill="none" stroke-linecap="round"/>'+o
    o+=f'<path d="M230,-160 L180,60" stroke="#c9d1d6" stroke-width="16" stroke-linecap="round"/><path d="M215,-200 L245,-150 M235,-205 L262,-160 M255,-210 L280,-168" stroke="#c9d1d6" stroke-width="9" stroke-linecap="round"/>'
    return f'<g filter="url(#sh2)" transform="translate({x} {y})">{o}</g>'
def label(x,y,t,c=INK,f=PAP,s=60,seed=1,rot=0):
    w=len(t)*s*.5+60;return strip(x,y,w,s*1.45,t,s,f,c,seed,rot)
SKY='#8fd3ff';LAWN='#4caf50'
S=dict(
 bg1=bg(SKY,LAWN,211,'u',1060),tf1=tufts(1180,5),bd1=body(470,980),hd1=head(700,1040),
 h1=strip(60,190,960,150,'GRASS = SICK?',130,PAP,INK,3,-2),q1=label(640,520,'TUMMY ACHE?',PAP,RED,58,21,4),ch=label(90,1250,'CHOMP CHOMP',INK,YEL,56,22,-3),
 bg2=bg('#ff6b5b','#d9463a',212,'l',1340),hd2=head(470,820,1.7,grass=False,happy=True),ok=mark('M700,520 L790,640 L960,380',44,GRN),
 ns=strip(60,1230,960,150,"MOST AREN'T SICK",128,PAP,INK,5,-2),
 bg3=bg('#ffd166','#e8a93a',213,'u',1340),cl3=clip(540,720),sv=label(250,330,'OWNER SURVEY',PAP,INK,54,23,-3),
 r1=label(80,1110,'MYTH: ALL SICK',PAP,INK,44,24),r2=label(80,1230,'LOOKED ILL FIRST',INK,PAP,44,25),
 lt=big(700,300,150,'&lt;1 IN 10',RED,-6),src1=strip(70,1570,820,70,'UC DAVIS VET SCHOOL SURVEY, 2008',32,INK,PAP,12,.6,AB),
 bg4=bg('#7ee0c3','#45b996',214,'l',1340),bk=bucket(560,860,1.1),bd4=body(330,1150,.7),hd4=head(480,1100,.7,grass=False,happy=True),
 nt=strip(60,190,960,150,"NO THROW-UP",150,PAP,INK,7,-2),me=label(560,560,'MOSTLY EMPTY',PAP,BLU,56,26,5),
 bg5=bg('#b39ddb','#8a6fbf',215,'u',1340),bl=blade(540,800,1,8),vb=label(170,560,'VOMIT BUTTON?',PAP,INK,64,27,-5),
 k1=mark('M150,520 L950,700',34,RED),pw=strip(60,1230,960,150,'POOR WAY TO VOMIT',100,PAP,INK,9,-2),
 src2=strip(70,1570,700,70,'AMERICAN KENNEL CLUB',32,INK,PAP,16,.6,AB),
 bg6=bg('#1e2a5a','#141d40',216,'l',1340),mo=moon(860,330),wb=body(420,1020,.9,WG,WGD,WGL),wh=head(620,1080,.9,WG,WGD,WGL,wolf=True,grass=False),
 pl=plant(830,1300,1.1),wt=strip(60,190,960,150,'WOLVES DO IT TOO',128,YEL,INK,11,-2),yum=label(560,560,'YUM. TASTY.',INK,PAP,60,28,4),
 bg7=bg('#ff9f1c','#e07b00',217,'u',1340),spr=spray(300,720,1.1),kx1=mark('M140,520 L470,980',30,RED),kx2=mark('M470,520 L140,980',30,RED),
 vt=vet(780,760),sl=label(80,1080,'SPRAYED LAWN? NO.',PAP,INK,52,29,-3),sk=label(400,1200,'LOOKS SICK? VET.',INK,PAP,52,30,3),
 src3=strip(70,1570,560,70,'PETMD + POPULAR SCIENCE',32,INK,PAP,18,.6,AB),
 bg8=bg(SKY,LAWN,211,'u',1060),tf8=tufts(1180,5),bd8=body(470,980),hd8=head(700,1040),bw=bowl(300,1330),
 myth=strip(70,190,940,150,'GRASS = SICK',130,PAP,INK,19,2),k3=mark('M110,320 L980,200',26,RED),gs=label(520,1340,'GRASS SALAD',INK,YEL,54,31,-4))
render(S)
