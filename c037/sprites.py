import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','collage'))
from kit import *
import math
FUR='#d99a5b';FURD='#a8682f';CRM='#fbe9cf';SK='#f0b48a';PINK='#ff8fa3'
def dog(x,y,s=1,pose='happy',flip=False):
    """side-view paper dog facing right, (0,0)=body centre; tail drawn separately, base at (-235,-40)"""
    cr=40 if pose=='tuck' else 0
    o=''
    for lx,d in ((-170,0),(-110,1),(130,0),(190,1)):
        o+=f'<rect x="{lx-28}" y="{40+cr*.3}" width="56" height="{190-cr}" rx="24" fill="{FURD if d else FUR}" stroke="{PAP}" stroke-width="8"/><ellipse cx="{lx+10}" cy="{232-cr*.7}" rx="40" ry="20" fill="{CRM}" stroke="{PAP}" stroke-width="6"/>'
    o+=f'<path d="M-250,{-10+cr} C-260,-110 -120,{-130+cr} 60,{-125+cr*.5} C200,-130 260,-60 250,20 C240,110 150,{120} 0,120 C-160,120 -245,90 -250,{-10+cr}Z" fill="{FUR}" stroke="{PAP}" stroke-width="12"/>'
    o+=f'<path d="M120,-60 C200,-50 230,40 180,110 C130,110 110,20 120,-60Z" fill="{CRM}"/>'
    hy=-150+cr*1.3
    o+=f'<g transform="translate(250 {hy})">'
    o+=f'<path d="M-90,30 C-110,-80 40,-120 90,-40 C150,-40 190,0 180,40 C170,80 90,90 20,85 C-50,95 -80,70 -90,30Z" fill="{FUR}" stroke="{PAP}" stroke-width="12"/>'
    o+=f'<path d="M60,30 C120,30 175,25 180,45 C175,80 100,85 50,75Z" fill="{CRM}"/>'
    o+=f'<ellipse cx="172" cy="18" rx="24" ry="18" fill="{INK}"/>'
    o+=f'<circle cx="55" cy="-20" r="15" fill="{INK}"/><circle cx="60" cy="-25" r="5" fill="#fff"/>'
    if pose=='angry':o+=f'<path d="M30,-50 L85,-32" stroke="{INK}" stroke-width="10" stroke-linecap="round"/>'
    if pose in('tuck','unsure'):o+=f'<path d="M30,-45 Q55,-60 80,-48" stroke="{INK}" stroke-width="8" fill="none" stroke-linecap="round"/>'
    if pose=='happy':o+=f'<path d="M95,72 C100,130 140,135 145,80Z" fill="{PINK}" stroke="{PAP}" stroke-width="6"/><path d="M80,70 Q120,92 160,62" stroke="{INK}" stroke-width="8" fill="none" stroke-linecap="round"/>'
    if pose=='angry':o+=f'<path d="M70,66 L175,58 L170,82 L75,86Z" fill="#fff" stroke="{INK}" stroke-width="6"/>'+''.join(f'<path d="M{a},60 L{a+8},76 L{a+16},60" stroke="{INK}" stroke-width="4" fill="none"/>' for a in range(80,170,20))
    if pose in('unsure','tuck'):o+=f'<path d="M95,74 Q125,64 160,72" stroke="{INK}" stroke-width="8" fill="none" stroke-linecap="round"/>'
    if pose=='tuck':o+=f'<path d="M-40,-60 C-130,-70 -150,0 -120,60 C-80,40 -50,-10 -40,-60Z" fill="{FURD}" stroke="{PAP}" stroke-width="8"/>'
    elif pose=='angry':o+=f'<path d="M-30,-70 C-60,-150 0,-170 20,-110 C10,-80 -10,-70 -30,-70Z" fill="{FURD}" stroke="{PAP}" stroke-width="8"/>'
    else:o+=f'<path d="M-30,-70 C-110,-60 -120,40 -80,100 C-40,80 -10,0 -30,-70Z" fill="{FURD}" stroke="{PAP}" stroke-width="8"/>'
    o+='</g>'
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({-s if flip else s} {s})">{o}</g>'
def tail(px,py,s=1,ang=-40,tuck=False):
    """tail whose base sits at (px,py) in final coords, pointing up-left at ang degrees (0 = straight left)"""
    if tuck:d='M0,0 C40,60 30,150 -30,200 C-10,140 -10,70 -24,10Z'
    else:d='M10,-22 C-90,-30 -180,-20 -250,0 C-180,20 -90,26 10,22Z'
    return f'<g filter="url(#sh2)" transform="translate({px} {py}) rotate({ang}) scale({s})"><path d="{d}" fill="{FURD}" stroke="{PAP}" stroke-width="9" stroke-linejoin="round"/><path d="M-200,-6 C-225,-2 -240,0 -250,0 C-240,4 -225,6 -200,8Z" fill="{CRM}"/></g>'
def reardog(x,y,s=1):
    o=(f'<path d="M-120,-150 C-160,-270 -80,-290 -50,-185Z M120,-150 C160,-270 80,-290 50,-185Z" fill="{FURD}" stroke="{PAP}" stroke-width="8"/>'
       f'<rect x="-150" y="80" width="80" height="200" rx="34" fill="{FURD}" stroke="{PAP}" stroke-width="9"/><rect x="70" y="80" width="80" height="200" rx="34" fill="{FURD}" stroke="{PAP}" stroke-width="9"/>'
       f'<path d="M-190,120 C-230,-80 -120,-200 0,-200 C120,-200 230,-80 190,120 C120,200 -120,200 -190,120Z" fill="{FUR}" stroke="{PAP}" stroke-width="12"/>'
       '')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})">{o}</g>'
def arm(x,y,s=1,r=0,sleeve=GRN,band=False):
    o=(f'<rect x="-60" y="-700" width="120" height="560" rx="20" fill="{sleeve}" stroke="{PAP}" stroke-width="10"/>'
       f'<path d="M-75,-170 C-90,-40 -60,40 0,50 C60,40 90,-40 75,-170Z" fill="{SK}" stroke="{PAP}" stroke-width="10"/>'
       +''.join(f'<rect x="{a-16}" y="20" width="32" height="90" rx="16" fill="{SK}" stroke="{PAP}" stroke-width="7"/>' for a in (-48,-16,16,48)))
    if band:o+=f'<rect x="-70" y="-90" width="140" height="56" rx="12" fill="#f6d7a7" stroke="{PAP}" stroke-width="7" transform="rotate(-12)"/>'+''.join(f'<circle cx="{a}" cy="-62" r="4" fill="#c99a5a" transform="rotate(-12)"/>' for a in (-20,0,20))
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r}) scale({s})">{o}</g>'
def gauge(x,y):
    o=f'<rect x="0" y="0" width="120" height="520" rx="14" fill="{PAP}" stroke="{INK}" stroke-width="8"/>'
    for i,(t,yy) in enumerate((('HIGH',60),('MID',260),('LOW',460))):
        o+=f'<path d="M0,{yy} H40" stroke="{INK}" stroke-width="8"/><text x="60" y="{yy+14}" font-family="Anton" font-size="40" fill="{INK}" text-anchor="middle" transform="rotate(-90 60 {yy})">{t}</text>'
    return f'<g filter="url(#sh2)" transform="translate({x} {y})">{o}</g>'
def ptr(x,y,c=RED):return f'<g filter="url(#sh2)"><path d="M{x},{y} l70,-40 v80Z" fill="{c}" stroke="{PAP}" stroke-width="7"/></g>'
def heart(x,y,s=1,c=RED):return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})"><path d="M0,30 C-60,-10 -50,-60 -20,-60 C-5,-60 0,-45 0,-40 C0,-45 5,-60 20,-60 C50,-60 60,-10 0,30Z" fill="{c}" stroke="{PAP}" stroke-width="6"/></g>'
def label(x,y,t,c=INK,f=PAP,s=60,seed=1,rot=0):
    w=len(t)*s*.5+60;return strip(x,y,w,s*1.45,t,s,f,c,seed,rot)
def qmark(x,y,s,c=PAP):return big(x,y,s,'?',c)
# dog positions: scene dogs at (x,y,s); tail base = x-235*s, y-40*s
S=dict(
 bg1=bg('#ffd166','#e9a623',91,'u',1300),d1=dog(400,960,1.25,'happy'),t1=tail(400-235*1.25,960-40*1.25,1.25,35),
 arm1=arm(800,560,1,-20),h1=strip(60,190,900,150,'WAG = HAPPY?',130,PAP,INK,3,-2),ww1=label(70,560,'WAG WAG',RED,PAP,54,31,-8),
 bg2=bg('#1d2b53','#111a36',92,'l',1300),sm=strip(60,190,960,150,'A WAG ISN\'T A SMILE',112,INK,YEL,5,-2),
 d2=dog(440,900,1.1,'unsure'),t2=tail(440-235*1.1,900-40*1.1,1.1,60),
 nv=label(90,1180,'NERVES',INK,PAP,80,33,-4),wn=label(560,1180,'WARNING',PAP,RED,80,34,3),
 bg3=bg('#9ee6c9','#5cbf98',93,'u',1300),d3=dog(560,1000,1.05,'tuck'),t3=tail(560-200*1.05,1000+10*1.05,1.05,0,True),
 g3=gauge(40,350),p3=ptr(170,810),tk=strip(60,190,900,150,'TUCKED = FEAR',130,PAP,INK,7,-2),src1=strip(70,1570,640,70,'AMERICAN KENNEL CLUB',32,INK,PAP,10,.6,AB),
 bg4=bg('#ffb3c7','#f07fa0',94,'l',1300),d4=dog(560,1000,1.05,'unsure'),t4=tail(560-235*1.05,1000-40*1.05,1.05,0),
 g4=gauge(40,350),p4=ptr(170,610),sl=strip(60,190,900,150,'SLOW WAG = UNSURE',110,INK,PAP,9,-2),q4=qmark(880,700,150,INK),
 bg5=bg('#ff6b4a','#d9452a',95,'u',1300),d5=dog(560,1000,1.05,'angry'),t5=tail(560-235*1.05,1000-40*1.05,1.05,90),
 g5=gauge(40,350),p5=ptr(170,410),bo=strip(60,190,900,150,'BACK OFF!',140,YEL,INK,11,-2),
 bg6=bg('#c9b8f5','#9d86e0',96,'l',1300),d6=dog(380,1060,1.1,'angry'),t6=tail(380-235*1.1,1060-40*1.1,1.1,50),arm6=arm(860,760,1,30,BLU,True),
 mb=strip(60,190,960,150,'MAY BITE, EVEN MID-WAG',100,PAP,RED,13,-2),src2=strip(70,1570,620,70,'VCA ANIMAL HOSPITALS',32,INK,PAP,14,.6,AB),
 bg7=bg('#2457d6','#173c9e',97,'u',1300),rd=reardog(540,980,1.15),t7=tail(540,980-170*1.15,1.15,90),
 sd=strip(60,190,900,150,'EVEN THE SIDE MATTERS',100,YEL,INK,15,-2),
 lr=label(640,640,'RIGHT',INK,PAP,64,41,4),ll=label(90,640,'LEFT',INK,PAP,64,42,-4),
 ow=label(600,1180,'OWNER',PAP,GRN,70,43,3),hr=heart(910,1110,1.2),ag=label(60,1180,'AGGRESSIVE DOG',PAP,RED,54,44,-3),
 src3=strip(70,1570,620,70,'CURRENT BIOLOGY STUDY',32,INK,PAP,18,.6,AB),
 bg8=bg('#ffd166','#e9a623',98,'u',1300),d8=dog(400,960,1.25,'happy'),t8=tail(400-235*1.25,960-40*1.25,1.25,35),arm8=arm(720,620,1,0),
 myth=strip(90,190,880,140,'WAG = HAPPY',118,PAP,INK,19,2),k1=mark('M110,320 L960,200',26,RED),
 rh=strip(60,1285,900,150,'THE REAL HELLO',120,INK,YEL,17,-2),wg=label(70,560,'WIGGLE WIGGLE',RED,PAP,50,47,-8))
render(S)
