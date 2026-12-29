import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','collage'))
from kit import *
OR='#f08a24';ORD='#b85c0c';CR='#fde7c8'
def eyes(m):
    if m=='happy':return f'<path d="M-62,-10 Q-42,-34 -22,-10" stroke="{INK}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M22,-10 Q42,-34 62,-10" stroke="{INK}" stroke-width="9" fill="none" stroke-linecap="round"/>'
    if m=='wide':return f'<circle cx="-42" cy="-14" r="28" fill="#fff9c4" stroke="{INK}" stroke-width="6"/><circle cx="42" cy="-14" r="28" fill="#fff9c4" stroke="{INK}" stroke-width="6"/><circle cx="-42" cy="-12" r="16" fill="{INK}"/><circle cx="42" cy="-12" r="16" fill="{INK}"/>'
    if m=='sad':return f'<path d="M-62,-24 L-22,-12" stroke="{INK}" stroke-width="8"/><path d="M62,-24 L22,-12" stroke="{INK}" stroke-width="8"/><circle cx="-42" cy="0" r="10" fill="{INK}"/><circle cx="42" cy="0" r="10" fill="{INK}"/>'
    return f'<circle cx="-42" cy="-12" r="11" fill="{INK}"/><circle cx="42" cy="-12" r="11" fill="{INK}"/>'
def cathead(m='happy',c=OR):
    return (f'<path d="M-120,-40 L-105,-170 L-30,-105Z M120,-40 L105,-170 L30,-105Z" fill="{c}" stroke="{PAP}" stroke-width="10" stroke-linejoin="round"/>'
            f'<path d="M-95,-75 L-92,-140 L-50,-100Z M95,-75 L92,-140 L50,-100Z" fill="#ffb3c1"/>'
            f'<ellipse cx="0" cy="0" rx="135" ry="115" fill="{c}" stroke="{PAP}" stroke-width="11"/>'
            f'<path d="M-30,-110 L-20,-70 M0,-115 L0,-72 M30,-110 L20,-70" stroke="{ORD}" stroke-width="12" stroke-linecap="round"/>'
            +eyes(m)+f'<path d="M-12,22 L12,22 L0,36Z" fill="#ff8fa3"/><path d="M0,36 Q-16,56 -30,46 M0,36 Q16,56 30,46" stroke="{INK}" stroke-width="6" fill="none"/>'
            f'<path d="M-60,30 L-160,16 M-60,44 L-160,52 M60,30 L160,16 M60,44 L160,52" stroke="{PAP}" stroke-width="5"/>')
def cat(x,y,s=1,m='happy',c=OR,r=0):
    o=(f'<path d="M210,90 C330,90 340,-60 260,-90" stroke="{c}" stroke-width="44" fill="none" stroke-linecap="round"/>'
       f'<ellipse cx="60" cy="70" rx="230" ry="120" fill="{c}" stroke="{PAP}" stroke-width="11"/>'
       +''.join(f'<path d="M{k},-40 C{k+20},20 {k-10},80 {k+10},150" stroke="{ORD}" stroke-width="16" fill="none" stroke-linecap="round"/>' for k in (40,110,180))+
       f'<g transform="translate(-140 -10)">{cathead(m,c)}</g>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r}) scale({s})">{o}</g>'
def lap(x,y):
    o=(f'<path d="M-560,0 L560,0 L560,260 L-560,260Z" fill="#2b4c9b" stroke="{PAP}" stroke-width="12"/>'
       f'<path d="M-560,120 L560,110" stroke="#1d3577" stroke-width="10"/><path d="M-20,0 L-20,260" stroke="#e9b872" stroke-width="6" stroke-dasharray="20 14"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate(-1)">{o}</g>'
def hand(x,y,r=0):
    o=f'<path d="M-60,0 C-60,-60 60,-70 70,-10 L80,90 L-50,90Z" fill="#e0a676" stroke="{PAP}" stroke-width="9"/><rect x="-70" y="90" width="160" height="200" fill="#2457d6" stroke="{PAP}" stroke-width="9"/>'
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r})">{o}</g>'
def vtable(x,y):
    o=(f'<rect x="-430" y="0" width="860" height="60" rx="10" fill="#c9d1d6" stroke="{PAP}" stroke-width="10"/>'
       f'<rect x="-30" y="60" width="60" height="320" fill="#8d979e" stroke="{PAP}" stroke-width="8"/><rect x="-200" y="370" width="400" height="40" rx="10" fill="#8d979e" stroke="{PAP}" stroke-width="8"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y})">{o}</g>'
def vetsign(x,y):
    o=f'<rect x="-120" y="-120" width="240" height="240" rx="20" fill="{PAP}" stroke="{INK}" stroke-width="8"/><path d="M-30,-80 L30,-80 L30,-30 L80,-30 L80,30 L30,30 L30,80 L-30,80 L-30,30 L-80,30 L-80,-30 L-30,-30Z" fill="{RED}"/>'
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate(6)">{o}</g>'
def mum(x,y):
    o=(f'<ellipse cx="0" cy="60" rx="330" ry="120" fill="#9a9a9a" stroke="{PAP}" stroke-width="11"/>'
       +''.join(f'<path d="M{k},-40 C{k+20},20 {k-10},80 {k+10},170" stroke="#6b6b6b" stroke-width="16" fill="none" stroke-linecap="round"/>' for k in (-120,-30,60,150))+
       f'<g transform="translate(-330 -40) scale(.9)">{cathead("happy","#9a9a9a")}</g>'
       f'<path d="M320,80 C430,80 440,-40 380,-80" stroke="#9a9a9a" stroke-width="44" fill="none" stroke-linecap="round"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y})">{o}</g>'
def kitten(x,y,c,s=.55):return f'<g filter="url(#sh)" transform="translate({x} {y}) scale({s})">{cathead("happy",c)}<ellipse cx="0" cy="170" rx="110" ry="80" fill="{c}" stroke="{PAP}" stroke-width="10"/></g>'
def bubble(x,y,w,h,t,s=56,f=PAP,c=INK,tail='l'):
    tx_=x+40 if tail=='l' else x+w-40
    return f'<g filter="url(#sh2)"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="40" fill="{f}" stroke="{INK}" stroke-width="7"/><path d="M{tx_-25},{y+h-4} L{tx_},{y+h+60} L{tx_+35},{y+h-4}Z" fill="{f}" stroke="{INK}" stroke-width="7"/><rect x="{tx_-22}" y="{y+h-14}" width="54" height="18" fill="{f}"/><text x="{x+w/2}" y="{y+h/2+s*.36}" font-family="Anton" font-size="{s}" fill="{c}" text-anchor="middle">{t}</text></g>'
def carrier(x,y):
    o=(f'<rect x="-300" y="-220" width="600" height="440" rx="40" fill="#2a9d8f" stroke="{PAP}" stroke-width="12"/><rect x="-220" y="-150" width="440" height="300" rx="20" fill="#14213d"/>'
       +''.join(f'<rect x="{k}" y="-150" width="18" height="300" fill="#c9d1d6"/>' for k in range(-190,220,70))+f'<path d="M-120,-220 C-120,-320 120,-320 120,-220" stroke="{INK}" stroke-width="22" fill="none"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y})">{o}</g>'
def bandage(x,y,r=0):return f'<g filter="url(#sh)" transform="translate({x} {y}) rotate({r})"><rect x="-110" y="-40" width="220" height="80" rx="38" fill="#f6d7a7" stroke="{PAP}" stroke-width="8"/><rect x="-40" y="-40" width="80" height="80" fill="#eac08a"/>{"".join(f"<circle cx=\"{a}\" cy=\"{b}\" r=\"5\" fill=\"#c99b62\"/>" for a in (-20,0,20) for b in (-18,0,18))}</g>'
def note(x,y,s=1,c=INK):return f'<g filter="url(#sh)" transform="translate({x} {y}) scale({s})"><ellipse cx="0" cy="60" rx="34" ry="26" fill="{c}" transform="rotate(-20 0 60)"/><rect x="24" y="-60" width="12" height="125" fill="{c}"/><path d="M36,-60 C80,-40 70,0 100,10" stroke="{c}" stroke-width="12" fill="none"/></g>'
def person(x,y):
    o=(f'<path d="M-150,300 C-150,170 -90,120 0,120 C90,120 150,170 150,300Z" fill="#e63946" stroke="{PAP}" stroke-width="10"/>'
       f'<circle cx="0" cy="0" r="110" fill="#c98d5c" stroke="{PAP}" stroke-width="10"/><path d="M-110,-20 C-110,-130 110,-130 110,-20 C80,-70 -60,-80 -110,-20Z" fill="#17161a"/>'
       f'<path d="M-55,0 Q-38,-14 -20,0 M20,0 Q38,-14 55,0" stroke="{INK}" stroke-width="7" fill="none"/><ellipse cx="0" cy="55" rx="18" ry="12" fill="#7a2b2b"/><path d="M-60,30 L-30,25 M60,30 L30,25" stroke="#e5898b" stroke-width="10" stroke-linecap="round"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y})">{o}</g>'
def tick(x,y):return mark(f'M{x-40},{y} L{x-10},{y+36} L{x+50},{y-44}',20,GRN)
def mag(x,y,r=-20):return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r})"><circle r="110" fill="#d8f3ff" fill-opacity=".45" stroke="{INK}" stroke-width="24"/><rect x="-22" y="110" width="44" height="200" rx="16" fill="#8c5a33" stroke="{PAP}" stroke-width="6"/></g>'
def label(x,y,t,c=INK,f=PAP,s=60,seed=1,rot=0):
    w=len(t)*s*.5+60;return strip(x,y,w,s*1.45,t,s,f,c,seed,rot)
P1='#f7b2c4';P1D='#e28aa3'
S=dict(
 bg1=bg(P1,P1D,421,'u',1240),lp1=lap(540,1060),hd1=hand(860,820,-25),ct1=cat(560,900,1,'happy'),
 h1=strip(60,190,960,150,'PURR = HAPPY?',124,PAP,INK,3,-2),pr=label(120,440,'PRRRR',INK,YEL,70,21,-6),
 bg2=bg('#8ecae6','#5fa8cc',422,'l',1340),vt=vtable(540,1000),vs=vetsign(840,400),ct2=cat(500,870,.85,'wide','#f08a24'),
 at=strip(60,1230,960,150,'PURRS AT THE VET TOO',108,PAP,INK,5,-2),
 bg3=bg('#b7e4c7','#86c79c',423,'u',1340),mm=mum(560,860),k1=kitten(560,1000,'#f08a24'),k2=kitten(760,1010,'#3b3b3b'),
 ok=bubble(560,330,440,160,"I'M OK, MUM!",64,PAP,INK,'l'),ks=label(100,300,'KITTENS',PAP,INK,64,24,-4),
 bg4=bg('#14213d','#0b1428',424,'l',1340),cr=carrier(540,760),ct4=g(cathead('wide'),'translate(540 760) scale(.8)'),
 ss=strip(60,1230,960,150,'STRESSED',140,YEL,INK,7,-2),src1=strip(70,1570,560,70,'SCIENTIFIC AMERICAN',32,INK,PAP,16,.6,AB),ll=label(90,260,'LESLIE LYONS, UC DAVIS',INK,PAP,50,33,-3),av=label(90,1060,'AT THE VET',PAP,RED,56,34,-5),hl=label(620,1060,'HEALING',PAP,GRN,56,35,4),bd4=bandage(780,960,20),
 bg5=bg('#e63946','#b8222f',425,'u',1340),ct5=cat(540,820,.95,'sad','#f08a24',-3),bd=bandage(300,980,-15),
 ip=strip(60,1230,960,150,'IN PAIN? STILL PURRS',112,PAP,INK,9,-2),src2=strip(70,1570,500,70,'CATS PROTECTION',32,INK,PAP,18,.6,AB),
 bg6=bg('#ffcf24','#e0a800',426,'l',1340),ct6=cat(360,700,.7,'happy'),ps=person(700,1000),n1=note(0,0,1),n2=note(0,0,.8,RED),
 so=label(90,300,'SELF-SOOTHING',PAP,INK,64,27,-4),hm=bubble(560,560,420,150,'HMMM...',64,PAP,INK,'r'),
 bg7=bg('#2a9d8f','#1d7368',427,'u',1340),c7=g(cathead('normal'),'translate(400 760) scale(1.6)'),mg=mag(0,0),
 e1=label(700,420,'EARS',PAP,INK,60,28,3),e2=label(720,640,'EYES',PAP,INK,60,29,-2),e3=label(700,860,'BODY',PAP,INK,60,30,2),
 t1=tick(950,470),t2=tick(970,690),t3=tick(950,910),mt=strip(60,1230,960,150,'MORE THAN A PURR',112,PAP,INK,11,-2),
 bg8=bg(P1,P1D,421,'u',1240),lp8=lap(540,1060),hd8=hand(860,820,-25),ct8=cat(560,900,1,'happy'),ct8b=cat(560,900,1,'sad'),
 myth=strip(70,190,940,150,'PURR = HAPPY',124,PAP,INK,19,2),k8=mark('M110,320 L980,200',26,RED),
 ty=bubble(90,450,470,150,'THANK YOU?',64,PAP,INK,'r'),hp=bubble(90,450,470,150,'HELP!',80,RED,PAP,'r'))
render(S)
