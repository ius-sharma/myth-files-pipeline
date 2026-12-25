import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','collage'))
from kit import *
import random
OR='#f08a2c';ORD='#c2611a';MILK='#fffdf6';PINK='#ff9fb8'
def cat(x,y,s,flip=False,lap=False,c=OR,d=ORD):
    """Paper tabby, crouching side view, head on the right (or left if flip)."""
    o=(f'<path d="M-300,40 C-420,10 -470,-160 -380,-230 C-350,-250 -330,-220 -350,-195 C-410,-130 -380,-20 -290,0" fill="none" stroke="{PAP}" stroke-width="62" stroke-linecap="round"/>'
       f'<path d="M-300,40 C-420,10 -470,-160 -380,-230 C-350,-250 -330,-220 -350,-195 C-410,-130 -380,-20 -290,0" fill="none" stroke="{c}" stroke-width="42" stroke-linecap="round"/>'
       f'<ellipse cx="-60" cy="20" rx="290" ry="150" fill="{c}" stroke="{PAP}" stroke-width="12"/>'
       +''.join(f'<path d="M{a},-120 q20,60 0,120" fill="none" stroke="{d}" stroke-width="20" stroke-linecap="round"/>' for a in (-220,-140,-60,20))+
       f'<rect x="-270" y="90" width="70" height="120" rx="30" fill="{c}" stroke="{PAP}" stroke-width="10"/><rect x="100" y="90" width="70" height="120" rx="30" fill="{c}" stroke="{PAP}" stroke-width="10"/>'
       f'<g transform="translate(250 {40 if lap else -40}) rotate({25 if lap else 0})">'
       f'<path d="M-90,-80 L-110,-200 L-20,-120Z M40,-120 L110,-200 L100,-70Z" fill="{c}" stroke="{PAP}" stroke-width="10" stroke-linejoin="round"/>'
       f'<path d="M-80,-110 L-92,-170 L-45,-125Z M55,-125 L92,-170 L88,-100Z" fill="{PINK}"/>'
       f'<circle r="130" fill="{c}" stroke="{PAP}" stroke-width="12"/>'
       f'<path d="M-40,-125 q8,40 0,60 M10,-128 q8,40 0,60" stroke="{d}" stroke-width="14" fill="none" stroke-linecap="round"/>'
       +(f'<path d="M-15,-10 q25,20 50,0 M55,-10 q25,20 50,0" stroke="{INK}" stroke-width="10" fill="none" stroke-linecap="round"/>' if lap else
         f'<ellipse cx="10" cy="-10" rx="18" ry="26" fill="{INK}"/><ellipse cx="80" cy="-10" rx="18" ry="26" fill="{INK}"/><circle cx="16" cy="-18" r="7" fill="#fff"/><circle cx="86" cy="-18" r="7" fill="#fff"/>')+
       f'<path d="M95,30 l25,0 l-12,14Z" fill="{PINK}" stroke="{INK}" stroke-width="4"/>'
       f'<path d="M108,44 q-10,22 -30,20 M108,44 q10,22 30,18" stroke="{INK}" stroke-width="6" fill="none" stroke-linecap="round"/>'
       +''.join(f'<path d="M{a},{b} l{e},{f2}" stroke="{PAP}" stroke-width="5" stroke-linecap="round"/>' for a,b,e,f2 in [(150,40,110,-20),(150,55,115,10),(60,45,-110,-15),(60,60,-110,15)])+
       (f'<path d="M100,70 q12,60 -10,70 q-20,-8 -12,-70Z" fill="{PINK}" stroke="#e0607e" stroke-width="5"/>' if lap else '')+'</g>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({-s if flip else s} {s})">{o}</g>'
def kitten(x,y,s): return cat(x,y,s,False,False,'#f7b066','#d98a3a')
def saucer(x,y,s,full=True,c=BLU):
    o=f'<ellipse cx="0" cy="20" rx="250" ry="60" fill="{c}" stroke="{PAP}" stroke-width="12"/><ellipse cx="0" cy="0" rx="200" ry="40" fill="{"#1c45a8" if c==BLU else "#b0473d"}"/>'
    if full:o+=f'<ellipse cx="0" cy="0" rx="180" ry="32" fill="{MILK}"/><ellipse cx="-60" cy="-8" rx="50" ry="9" fill="#fff"/>'
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})">{o}</g>'
def drop(x,y,k,c=MILK): return f'<path filter="url(#sh)" transform="translate({x} {y}) scale({k})" d="M0,-40 C18,-10 30,8 30,22 A30,30 0 0 1 -30,22 C-30,8 -18,-10 0,-40Z" fill="{c}" stroke="{PAP}" stroke-width="6"/>'
def chain(x,y,cut=False,n=1):
    """lactose = two linked sugar beads (glucose + galactose). cut: split apart"""
    gap=70 if cut else 0
    o=(f'<g filter="url(#sh)" transform="translate({x} {y})">'
       f'<g transform="translate({-gap} 0)"><polygon points="-150,0 -110,-70 -30,-70 10,0 -30,70 -110,70" fill="{YEL}" stroke="{INK}" stroke-width="10"/></g>'
       f'<g transform="translate({gap} 0)"><polygon points="30,0 70,-70 150,-70 190,0 150,70 70,70" fill="{PINK}" stroke="{INK}" stroke-width="10"/></g>'
       +('' if cut else f'<path d="M10,0 H30" stroke="{INK}" stroke-width="16"/>')+'</g>')
    return o
def scissors(x,y,s,r=0):
    o=(f'<circle cx="-150" cy="-50" r="50" fill="none" stroke="{RED}" stroke-width="22"/><circle cx="-150" cy="50" r="50" fill="none" stroke="{RED}" stroke-width="22"/>'
       f'<path d="M-105,-30 L180,40 L190,20 L-95,-55Z" fill="{CHR}" stroke="{PAP}" stroke-width="6"/><path d="M-105,30 L180,-40 L190,-20 L-95,55Z" fill="{CHR}" stroke="{PAP}" stroke-width="6"/><circle r="12" fill="{INK}"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r}) scale({s})">{o}</g>'
CHR='#c9d1d6'
def kibble(x,y):
    r=random.Random(5);o=f'<path d="M-200,-10 H200 C190,110 120,150 0,150 C-120,150 -190,110 -200,-10Z" fill="{GRN}" stroke="{PAP}" stroke-width="12"/>'
    o+=''.join(f'<circle cx="{r.randint(-170,170)}" cy="{r.randint(-60,-5)}" r="{r.randint(18,26)}" fill="#8a5a2b" stroke="#5c3a18" stroke-width="5"/>' for _ in range(22))
    return f'<g filter="url(#sh2)" transform="translate({x} {y})">{o}</g>'
def carton(x,y,s,r=0):
    o=(f'<path d="M-110,-170 L0,-260 L110,-170Z" fill="#e8e3d8" stroke="{PAP}" stroke-width="10"/><rect x="-110" y="-170" width="220" height="380" fill="#fff" stroke="{PAP}" stroke-width="12"/>'
       f'<rect x="-110" y="-40" width="220" height="150" fill="{BLU}"/>'
       f'<path d="M-60,40 q20,-50 60,-30 q40,-20 60,30 q-60,40 -120,0Z" fill="#fff"/><circle cx="-20" cy="20" r="8" fill="{INK}"/><circle cx="25" cy="20" r="8" fill="{INK}"/>'
       f'<text x="0" y="-80" font-family="Anton" font-size="70" text-anchor="middle" fill="{INK}">MILK</text>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r}) scale({s})">{o}</g>'
def belly(x,y):
    o=(f'<path d="M-330,-60 C-330,-260 330,-260 330,-60 C330,150 160,240 0,240 C-160,240 -330,150 -330,-60Z" fill="#ffc6d3" stroke="{PAP}" stroke-width="14"/>'
       f'<path d="M-250,-60 C-200,-170 200,-170 250,-60 C250,90 140,160 0,160 C-140,160 -250,90 -250,-60Z" fill="#ff8fab" opacity=".55"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y})">{o}</g>'
def bubbles(x,y):
    r=random.Random(8);return '<g filter="url(#sh)">'+''.join(f'<circle cx="{x+r.randint(-220,220)}" cy="{y+r.randint(-120,120)}" r="{r.randint(14,38)}" fill="#fff" fill-opacity=".75" stroke="{INK}" stroke-width="5"/>' for _ in range(14))+'</g>'
def litter(x,y):
    o=(f'<path d="M-260,-60 H260 L220,120 H-220Z" fill="{GRN}" stroke="{PAP}" stroke-width="12"/><path d="M-250,-60 Q0,-110 250,-60Z" fill="#d9cdb0" stroke="{PAP}" stroke-width="8"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y})">{o}</g>'
def fatdrop(x,y): return (f'<g filter="url(#sh2)" transform="translate({x} {y}) scale(4.2)"><path d="M0,-40 C18,-10 30,8 30,22 A30,30 0 0 1 -30,22 C-30,8 -18,-10 0,-40Z" fill="{YEL}" stroke="{PAP}" stroke-width="3"/><ellipse cx="-10" cy="10" rx="6" ry="10" fill="#fff" opacity=".7"/></g>')
def waterbowl(x,y,s=1):
    o=(f'<path d="M-280,-20 H280 C270,140 160,210 0,210 C-160,210 -270,140 -280,-20Z" fill="{RED}" stroke="{PAP}" stroke-width="12"/>'
       f'<ellipse cx="0" cy="-20" rx="280" ry="56" fill="{RED}" stroke="{PAP}" stroke-width="12"/><ellipse cx="0" cy="-20" rx="240" ry="40" fill="#5fc4f0"/>'
       f'<path d="M-170,-24 q40,-14 80,0 t80,0 t80,0" stroke="#fff" stroke-width="8" fill="none" opacity=".8"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})">{o}</g>'
def cereal(x,y):
    r=random.Random(11);o=(f'<path d="M-260,-10 C-200,-100 200,-100 260,-10Z" fill="{MILK}" stroke="{PAP}" stroke-width="8"/>'
       +''.join(f'<circle cx="{r.randint(-210,210)}" cy="{r.randint(-70,-20)}" r="22" fill="#f2b84b" stroke="#b97a1d" stroke-width="5"/><circle cx="0" cy="0" r="0"/>' for _ in range(16))+
       f'<path d="M-290,-20 H290 C280,140 160,220 0,220 C-160,220 -280,140 -290,-20Z" fill="{YEL}" stroke="{PAP}" stroke-width="12"/>'
       f'<path d="M-200,60 H200" stroke="{RED}" stroke-width="14" stroke-dasharray="40 26"/><path d="M180,-60 L360,-260" stroke="{CHR}" stroke-width="30" stroke-linecap="round"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y})">{o}</g>'
S=dict(
 bg1=bg('#ffb3c7','#e0708f',31,'u',1230),sau1=saucer(700,1170,1),cat1=cat(380,1040,.95,False,True),
 h1=strip(70,190,840,150,'MILK = TREAT?',130,YEL,INK,3,-2),yum=strip(560,420,420,120,'PURR...',100,PAP,INK,4,4),
 bg2=bg('#1d2a5c','#0f1838',32,'l',1300),most=strip(60,300,960,170,'MOST GROWN CATS',130,YEL,INK,7,-2),
 cant=big(540,900,240,'CAN\'T',RED,-4),dig=big(540,1160,190,'DIGEST IT',PAP,3),catb=cat(560,1330,.55,True,False),
 bg3=bg('#8fd694','#4fae63',33,'u',1240),kit=strip(70,190,560,140,'KITTEN',120,INK,PAP,9,-2),
 mum=cat(380,720,.8,False,False),kitn=kitten(720,860,.45),lac=strip(560,1000,460,130,'LACTASE',110,RED,PAP,10,3),
 ch1=chain(470,1230),sc=scissors(560,1230,.9,0),ch2=chain(470,1230,True),
 bg4=bg('#ffe066','#e9b21c',34,'l',1260),wean=strip(70,190,600,150,'WEANED',130,INK,PAP,12,-2),
 kib=kibble(700,560),cat4=cat(330,560,.55,False,True),meter=torn(70,840,940,420,PAP,13,-.5,'tblr',6),
 bg5=bg('#c4a3ff','#8f6ae0',35,'u',1250),cart=carton(250,560,.9,-24),sau5=saucer(640,780,.85,True,RED),
 und=strip(470,190,560,140,'NOT DIGESTED',96,INK,PAP,14,2),bel=belly(540,1060),bub=bubbles(540,1030),ch5=chain(540,1060),
 pain=strip(70,880,500,120,'TUMMY PAIN',96,RED,PAP,15,-4),vom=strip(520,960,500,120,'VOMITING',96,YEL,INK,16,3),
 dia=strip(160,1200,640,130,'DIARRHOEA',112,INK,PAP,17,-2),lit=litter(820,1220),
 src1=strip(70,1570,560,70,'PDSA · CATS PROTECTION',32,INK,PAP,18,.6,AB),
 bg6=bg('#ff9a3c','#e0661a',36,'l',1240),fat=fatdrop(330,700),fatt=strip(500,520,520,150,'FAT',150,YEL,INK,19,3),
 tasty=strip(480,720,540,130,'= TASTY',120,INK,PAP,20,-2),cat6=cat(560,1160,.75,True,False),
 bg7=bg('#6cc6f2','#2f8fd0',37,'u',1250),water=waterbowl(640,1180,.8),wt=strip(70,190,760,150,'JUST WATER',140,PAP,INK,21,-2),
 cat7=cat(330,1130,.62,False,True),need=strip(300,430,700,130,'ALL IT NEEDS',110,RED,PAP,22,2),
 src2=strip(70,1570,480,70,'CATS PROTECTION',32,INK,PAP,23,.6,AB),
 bg8=bg('#ffb3c7','#e0708f',38,'u',1230),sau8=saucer(700,1170,1),cat8=cat(380,1040,.95,False,False),
 myth=strip(70,190,840,150,'MILK = TREAT',130,YEL,INK,24,-2),k1=mark('M110,330 L900,210',30,RED),k2=mark('M110,210 L900,335',30,RED),
 cer=cereal(560,610),yours=strip(140,1270,800,140,'YOUR CEREAL',130,RED,PAP,25,-2))
render(S)
