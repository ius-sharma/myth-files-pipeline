import os,sys,random;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','collage'))
from kit import *
PINK='#f27a9a'
def spiky(x,y,s,c,r=0,face=True):
    sp=''.join(f'<path d="M0,0 L0,-92" stroke="{PAP}" stroke-width="22" stroke-linecap="round" transform="rotate({i*30})"/><path d="M0,0 L0,-92" stroke="{c}" stroke-width="12" stroke-linecap="round" transform="rotate({i*30})"/><circle cy="-92" r="13" fill="{c}" stroke="{PAP}" stroke-width="5" transform="rotate({i*30})"/>' for i in range(12))
    f=(f'<circle cx="-20" cy="-8" r="13" fill="{PAP}"/><circle cx="20" cy="-8" r="13" fill="{PAP}"/><circle cx="-18" cy="-6" r="6" fill="{INK}"/><circle cx="22" cy="-6" r="6" fill="{INK}"/><path d="M-18,22 q18,-12 36,0" fill="none" stroke="{INK}" stroke-width="6" stroke-linecap="round"/>') if face else ''
    return f'<g filter="url(#sh)" transform="translate({x} {y}) rotate({r}) scale({s})">{sp}<circle r="66" fill="{c}" stroke="{PAP}" stroke-width="10"/>{f}</g>'
tongue=f'<g filter="url(#sh2)"><path d="M-80,0 C-90,120 -60,230 0,240 C60,230 90,120 80,0Z" fill="{PINK}" stroke="{PAP}" stroke-width="10"/><path d="M0,30 V180" stroke="#d2557a" stroke-width="10" stroke-linecap="round"/></g>'
def tooth(x,y,s):
    return (f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})"><path d="M-150,140 C-150,60 150,60 150,140 L150,190 L-150,190Z" fill="{RED}" stroke="{PAP}" stroke-width="10"/>'
            f'<path d="M-110,-150 C-60,-185 -20,-150 0,-150 C20,-150 60,-185 110,-150 C150,-110 130,0 110,110 C100,170 70,180 55,120 C45,80 20,70 0,70 C-20,70 -45,80 -55,120 C-70,180 -100,170 -110,110 C-130,0 -150,-110 -110,-150Z" fill="#fff" stroke="{PAP}" stroke-width="12"/>'
            f'<path d="M-150,150 C-80,110 80,110 150,150" fill="none" stroke="#b81a12" stroke-width="14"/></g>')
def binf(x,y):
    return (f'<g filter="url(#sh2)" transform="translate({x} {y})"><path d="M-120,-150 L120,-150 L95,170 L-95,170Z" fill="#7d8a96" stroke="{PAP}" stroke-width="10"/>'+''.join(f'<path d="M{i},-120 L{i*.8},140" stroke="#5f6b76" stroke-width="10"/>' for i in (-60,0,60))+
            f'<rect x="-140" y="-190" width="280" height="44" rx="10" fill="#5f6b76" stroke="{PAP}" stroke-width="9" transform="rotate(-14 -140 -150)"/>'
            f'<path d="M-40,-160 q30,-60 70,-20" fill="none" stroke="#c9a227" stroke-width="16" stroke-linecap="round"/><circle cx="60" cy="-175" r="22" fill="#9b4d2a"/></g>')
def floorf(x,y):
    r=random.Random(5);o=f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate(3)"><rect x="-150" y="-110" width="300" height="220" fill="#c99a6b" stroke="{PAP}" stroke-width="10"/>'
    o+=''.join(f'<path d="M-150,{v} H150" stroke="#a87a4e" stroke-width="5"/>' for v in (-55,0,55))
    o+=''.join(f'<circle cx="{r.uniform(-130,130):.0f}" cy="{r.uniform(-90,90):.0f}" r="{r.uniform(5,11):.0f}" fill="{r.choice(["#6b3e1f","#f2d27a","#3d3d3d"])}"/>' for _ in range(22))
    return o+'</g>'
def litter(x,y):
    r=random.Random(9);o=f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate(-3)"><path d="M-170,-40 L170,-40 L145,110 L-145,110Z" fill="#3fa7d6" stroke="{PAP}" stroke-width="10"/>'
    o+=''.join(f'<circle cx="{r.uniform(-150,150):.0f}" cy="{r.uniform(-62,-38):.0f}" r="{r.uniform(9,16):.0f}" fill="#d9d2c0" stroke="#b9b09a" stroke-width="3"/>' for _ in range(40))
    return o+tx(0,70,64,'CAT',PAP,'Anton',0,'middle')+'</g>'
def finger(x,y):
    return (f'<g filter="url(#sh2)" transform="translate({x} {y})"><rect x="-90" y="-260" width="180" height="520" rx="90" fill="#f2c29b" stroke="{PAP}" stroke-width="12"/>'
            f'<path d="M-50,-200 h100 a10,10 0 0 1 0,0 v70 h-100Z" fill="#f7dcc6"/>'
            f'<path d="M-60,40 L-20,10 L10,45 L55,5" fill="none" stroke="{RED}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/></g>')
def brush(x,y,r):
    return (f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r})"><rect x="-260" y="-24" width="420" height="48" rx="24" fill="{BLU}" stroke="{PAP}" stroke-width="9"/>'
            f'<rect x="150" y="-40" width="140" height="44" fill="#fff" stroke="{PAP}" stroke-width="6"/>'+''.join(f'<path d="M{160+i*18},-40 v-50" stroke="#9fe0f0" stroke-width="10"/>' for i in range(7))+'</g>')
check=f'<g filter="url(#sh2)">'+mark('M640,780 L740,880 L930,640',46,GRN)+'</g>'
S=dict(
 bg1=bg('#a6d84a','#86b82c',41,'u',1280),head=img('head.png',-10,420,1080,0),tongue=tongue,
 h1=strip(90,190,860,150,'CLEANER THAN YOURS?',96,INK,PAP,11,-2),lick=strip(560,330,430,110,'*LICK*',90,PINK,PAP,12,4),
 h2=strip(150,1270,780,140,'OPEN IT UP',120,YEL,INK,13,-1.5),
 bg2=bg('#5a5fd6','#3f43b0',42,'l',1250),kinds=strip(70,190,760,150,'KINDS OF GERMS',112,PAP,INK,21,-2),
 cnt=torn(90,370,880,330,INK,22,1,'tblr',7),
 ga=spiky(0,0,1,'#7cc944'),gb=spiky(0,0,1,'#ffcf24'),gc=spiky(0,0,1,'#ff8a3d'),
 race=torn(70,960,940,330,PAP,23,-.6,'tblr',6)+tape(450,940,180,-3),
 same=strip(170,1300,740,120,'ABOUT THE SAME',104,RED,PAP,24,-1.5),src=strip(70,1570,920,66,'AMERICAN KENNEL CLUB · LIVE SCIENCE · PETMD',30,INK,PAP,25,.6,AB),
 bg3=bg('#ff6f61','#e04e40',43,'u',1250),diff=strip(70,190,700,150,'JUST DIFFERENT',118,INK,PAP,31,-2),
 gy=spiky(270,620,1.05,'#b06be0'),gd=spiky(800,640,1.05,'#3fa7d6',0),yours=strip(120,800,300,100,'YOURS',80,PAP,INK,32,-3),his=strip(650,820,300,100,'HIS',80,PAP,INK,33,3),
 cous=strip(330,470,420,100,'COUSINS',82,YEL,INK,34,0),tooth=tooth(540,1060,1.0),gum=strip(90,1300,900,120,'BOTH = GUM DISEASE',88,INK,PAP,35,-1.5),
 link=mark('M370,620 C450,520 630,520 700,630',16,PAP),
 bg4=bg('#f2b632','#d9951a',44,'l',1250),been=strip(70,190,860,150,"WHERE IT'S BEEN",118,INK,PAP,51,-2),
 bin=binf(250,560),floor=floorf(790,560),litter=litter(540,1060),b1=strip(110,770,280,90,'BIN',72,PAP,INK,52,-3),f1=strip(660,710,300,90,'FLOOR',72,PAP,INK,53,3),
 l1=strip(240,1200,600,110,'LITTER BOX',96,RED,PAP,54,-1.5),
 bg5=bg('#9fd8f0','#6fbde0',45,'u',1250),most=strip(70,190,760,150,'MOSTLY HARMLESS',112,INK,PAP,61,-2),gok=spiky(330,700,1.25,'#7cc944'),check=check,
 fing=finger(300,880),tongue2=g(tongue,'translate(800 820) rotate(70)'),gbad=spiky(0,0,.8,'#e0261c'),rare=strip(500,1170,500,120,'RARE, BUT REAL',90,RED,PAP,62,2),cut=strip(420,640,260,90,'A CUT',70,PAP,INK,63,-3),
 bg6=bg('#a6d84a','#86b82c',46,'l',1280),cl=strip(90,190,860,150,'CLEANER THAN YOURS',100,INK,PAP,71,-2),
 k1=mark('M90,330 L930,210',30,RED),k2=mark('M100,210 L930,335',30,RED),
 dirty=strip(90,1250,900,150,'JUST DIRTY DIFFERENTLY',100,RED,PAP,72,-2),brush=brush(560,1110,-18))
render(S)
