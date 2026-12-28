import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','collage'))
from kit import *
import random
SK='#f3c08f';SKD='#c98d5c';HAIR='#3b2414';CUP='#ffffff';COF='#5b3a1e'
def kid(x,y,s=1,shirt='#2457d6',awake=False):
    o=(f'<rect x="-70" y="230" width="55" height="230" rx="24" fill="#2b2d42" stroke="{PAP}" stroke-width="9"/><rect x="15" y="230" width="55" height="230" rx="24" fill="#2b2d42" stroke="{PAP}" stroke-width="9"/>'
       f'<path d="M-120,250 C-130,90 -90,40 0,40 C90,40 130,90 120,250Z" fill="{shirt}" stroke="{PAP}" stroke-width="11"/>'
       f'<circle cx="0" cy="-60" r="105" fill="{SK}" stroke="{PAP}" stroke-width="11"/>'
       f'<path d="M-105,-75 C-110,-180 110,-190 105,-75 C70,-120 -40,-130 -105,-75Z" fill="{HAIR}"/>')
    if awake:o+=f'<circle cx="-38" cy="-60" r="26" fill="#fff" stroke="{INK}" stroke-width="6"/><circle cx="38" cy="-60" r="26" fill="#fff" stroke="{INK}" stroke-width="6"/><circle cx="-38" cy="-60" r="9" fill="{INK}"/><circle cx="38" cy="-60" r="9" fill="{INK}"/>'
    else:o+=f'<circle cx="-36" cy="-62" r="11" fill="{INK}"/><circle cx="36" cy="-62" r="11" fill="{INK}"/><circle cx="-62" cy="-25" r="14" fill="#ff8fa3" opacity=".6"/><circle cx="62" cy="-25" r="14" fill="#ff8fa3" opacity=".6"/>'
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})">{o}</g>'
def mug(x,y,s=1,c=RED,r=0):
    o=(f'<path d="M95,-40 C170,-40 170,70 95,70" stroke="{c}" stroke-width="26" fill="none"/>'
       f'<path d="M-100,-90 L100,-90 L90,110 C85,130 -85,130 -90,110Z" fill="{c}" stroke="{PAP}" stroke-width="11"/><ellipse cx="0" cy="-90" rx="100" ry="22" fill="{COF}" stroke="{PAP}" stroke-width="8"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r}) scale({s})">{o}</g>'
def ruler(x,y,h=1000):
    o=f'<rect x="0" y="0" width="120" height="{h}" fill="#e9b872" stroke="{PAP}" stroke-width="10"/>'
    for i in range(0,h,50):o+=f'<rect x="0" y="{i}" width="{60 if i%100==0 else 34}" height="7" fill="{INK}" opacity=".75"/>'
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate(-1)">{o}</g>'
def adcard(x,y):
    o=(f'<rect x="-330" y="-380" width="660" height="760" fill="#f3e3c3" stroke="{PAP}" stroke-width="10"/>'
       f'<rect x="-290" y="-340" width="580" height="680" fill="none" stroke="{INK}" stroke-width="6"/>')
    for i in range(7):o+=f'<rect x="-250" y="{60+i*36}" width="{500-(i%3)*90}" height="14" fill="{INK}" opacity=".35"/>'
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate(-4)">{o}</g>'
def box(x,y):
    o=(f'<path d="M-230,-300 L230,-300 L230,330 L-230,330Z" fill="#8a2b1d" stroke="{PAP}" stroke-width="12"/>'
       f'<path d="M-230,-300 L-150,-380 L310,-380 L230,-300Z" fill="#b0402c" stroke="{PAP}" stroke-width="10"/><path d="M230,-300 L310,-380 L310,250 L230,330Z" fill="#5e1c12" stroke="{PAP}" stroke-width="10"/>'
       f'<rect x="-190" y="-120" width="380" height="170" fill="#f3e3c3"/>'
       f'<text x="0" y="-5" font-family="Anton" font-size="120" fill="#8a2b1d" text-anchor="middle">POSTUM</text>'
       f'<text x="0" y="150" font-family="Archivo Black" font-size="34" fill="#f3e3c3" text-anchor="middle">NO COFFEE</text>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate(3)">{o}</g>'
def coin(x,y,s=1):return f'<g filter="url(#sh)" transform="translate({x} {y}) scale({s})"><circle r="60" fill="#ffcf24" stroke="{PAP}" stroke-width="8"/><circle r="42" fill="none" stroke="#c99700" stroke-width="6"/><text y="24" font-family="Anton" font-size="70" fill="#c99700" text-anchor="middle">$</text></g>'
def bone(x,y,s=1,r=0):
    o=(f'<rect x="-300" y="-50" width="600" height="100" fill="#fbf3e0" stroke="{PAP}" stroke-width="10"/>'
       +''.join(f'<circle cx="{a}" cy="{b}" r="72" fill="#fbf3e0" stroke="{PAP}" stroke-width="10"/>' for a in(-310,310) for b in(-55,55))+
       f'<rect x="-300" y="-46" width="600" height="92" fill="#fbf3e0"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r}) scale({s})">{o}</g>'
def milk(x,y,s=1):
    o=f'<path d="M-90,-200 L90,-200 L75,210 L-75,210Z" fill="#ffffff" stroke="{INK}" stroke-width="8" opacity=".95"/><path d="M-84,-60 L84,-60 L75,210 L-75,210Z" fill="#f7f7f2"/><path d="M-84,-60 C-40,-80 40,-40 84,-60" stroke="#ddd" stroke-width="6" fill="none"/>'
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})">{o}</g>'
def dna(x,y,h=820):
    o=''
    for i in range(0,h,40):
        import math
        a=math.sin(i/90)*150;o+=f'<path d="M{-a},{i} L{a},{i}" stroke="{PAP}" stroke-width="10" opacity=".8"/><circle cx="{-a}" cy="{i}" r="20" fill="#ffcf24" stroke="{PAP}" stroke-width="5"/><circle cx="{a}" cy="{i}" r="20" fill="#ff6b5b" stroke="{PAP}" stroke-width="5"/>'
    return f'<g filter="url(#sh2)" transform="translate({x} {y})">{o}</g>'
def bed(x,y):
    o=(f'<rect x="-420" y="0" width="840" height="200" rx="20" fill="#6b4f9e" stroke="{PAP}" stroke-width="12"/><rect x="-420" y="-200" width="60" height="420" rx="20" fill="#8c5a33" stroke="{PAP}" stroke-width="10"/>'
       f'<ellipse cx="-260" cy="-30" rx="110" ry="55" fill="{PAP}"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y})">{o}</g>'
def face(x,y,s=1):
    o=(f'<circle cx="0" cy="0" r="100" fill="{SK}" stroke="{PAP}" stroke-width="10"/><path d="M-100,-15 C-105,-120 105,-125 100,-15 C70,-60 -40,-70 -100,-15Z" fill="{HAIR}"/>'
       f'<circle cx="-36" cy="5" r="28" fill="#fff" stroke="{INK}" stroke-width="6"/><circle cx="36" cy="5" r="28" fill="#fff" stroke="{INK}" stroke-width="6"/><circle cx="-36" cy="5" r="10" fill="{INK}"/><circle cx="36" cy="5" r="10" fill="{INK}"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})">{o}</g>'
def moon(x,y,c):return f'<g filter="url(#sh)"><circle cx="{x}" cy="{y}" r="90" fill="#fff4c2" stroke="{PAP}" stroke-width="8"/><circle cx="{x+40}" cy="{y-25}" r="78" fill="{c}"/></g>'
def label(x,y,t,c=INK,f=PAP,s=60,seed=1,rot=0):
    w=len(t)*s*.5+60;return strip(x,y,w,s*1.45,t,s,f,c,seed,rot)
K1='#ffb4a2';K1D='#e5898b'
S=dict(
 bg1=bg(K1,K1D,311,'u',1180),ru1=ruler(150,330,1000),kd1=kid(560,880),mg1=mug(0,0,.8),
 h1=strip(60,190,960,150,'COFFEE = SHORT?',124,PAP,INK,3,-2),st=label(560,1250,'STUNTS GROWTH?',PAP,RED,58,21,-3),
 bg2=bg('#14213d','#0b1428',312,'l',1340),ad=adcard(540,780),adt=big(540,700,300,'AD',RED,-8),
 sa=strip(60,1230,960,150,'IT STARTED AS AN AD',112,YEL,INK,5,-2),
 bg3=bg('#e9c46a','#c9a227',313,'u',1340),bx=box(540,800),cw=label(110,330,'C. W. POST',PAP,INK,60,23,-4),
 cn=coin(0,0),hy=big(540,1330,110,'100+ YEARS AGO',RED,-3),sub=label(300,1100,'COFFEE SUBSTITUTE',INK,PAP,48,24,3),
 bg4=bg('#e63946','#b8222f',314,'l',1340),ad4=adcard(540,760),kd4=kid(540,860,.6,shirt='#2b2d42'),mg4=mug(700,820,.5,'#5b3a1e'),
 qq=strip(60,190,960,150,'"COFFEE HOLDS KIDS BACK"',92,PAP,INK,7,-2),rich=label(560,1150,'HE GOT RICH',INK,YEL,64,25,4),
 bg5=bg('#a8dadc','#6fb3b8',315,'u',1340),bn=bone(540,560,.9,-8),wb=label(120,330,'WEAK BONES?',PAP,INK,60,26,-4),
 mk=milk(820,1000,.9),r1=label(80,920,'OTHER DRINKERS',PAP,INK,40,27),r2=label(80,1060,'COFFEE DRINKERS',INK,PAP,40,28),
 lm=strip(60,1230,960,150,'JUST LESS MILK',140,PAP,BLU,9,-2),src1=strip(70,1570,500,70,'HARVARD HEALTH',32,INK,PAP,16,.6,AB),
 bg6=bg('#2a9d8f','#1d7368',316,'l',1340),dn=dna(300,330,800),ru6=ruler(760,330,900),
 gd=strip(60,190,960,150,'GENES DECIDE',140,YEL,INK,11,-2),g1=label(80,1180,'GENES',PAP,INK,44,29),g2=label(80,1290,'CAFFEINE',INK,PAP,44,30),
 src2=strip(70,1570,560,70,'CLEVELAND CLINIC',32,INK,PAP,18,.6,AB),
 bg7=bg('#3d2c8d','#2a1e63',317,'u',1340),mo=moon(840,330,'#3d2c8d'),bd=bed(560,1050),fc=face(300,960,.9),mg7=mug(820,800,.7),
 sl=strip(60,1230,960,150,'BEDTIME? SKIP IT',124,PAP,INK,13,-2),zz=label(480,560,'SLEEP?  NOPE.',INK,YEL,60,31,4),
 bg8=bg(K1,K1D,311,'u',1180),ru8=ruler(150,330,1000),kd8=kid(560,880),kd8b=kid(560,880,awake=True),mg8=mug(0,0,.8),
 myth=strip(70,190,940,150,'COFFEE = SHORT',124,PAP,INK,19,2),k3=mark('M110,320 L980,200',26,RED),wa=label(520,1250,'WIDE AWAKE',INK,YEL,64,32,-4))
render(S)
