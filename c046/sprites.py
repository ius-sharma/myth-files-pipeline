import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','collage'))
from kit import *
# Case 046: microwaving kills the nutrients? Orange kitchen microwave, mum's wagging finger, the boiling pot is the real thief.
ORG='#f4a261';ORGD='#d9803b';STEEL='#b8c0c8';STEELD='#7d8790';SKIN='#e0a77a';BROC='#3f8f3a';BROCD='#2b6a28';WAT='#8ecae6'
def microwave(x,y,s=1,disp=True):
    o=(f'<rect x="-400" y="-250" width="800" height="500" rx="40" fill="{PAP}" stroke="{INK}" stroke-width="16"/>'
       f'<rect x="-360" y="-205" width="520" height="410" rx="26" fill="#3a3f4a" stroke="{INK}" stroke-width="10"/>'
       f'<rect x="-340" y="-185" width="80" height="370" rx="14" fill="#ffffff" opacity=".08"/>'
       f'<rect x="185" y="-205" width="180" height="410" rx="18" fill="#e7e1d3" stroke="{INK}" stroke-width="8"/>'
       f'<rect x="205" y="-180" width="140" height="70" rx="10" fill="#1d2a22"/>'
       +''.join(f'<circle cx="{235+(i%3)*40}" cy="{-50+(i//3)*44}" r="14" fill="{PAP}" stroke="{INK}" stroke-width="5"/>' for i in range(9))+
       f'<rect x="215" y="100" width="120" height="70" rx="14" fill="{RED}" stroke="{INK}" stroke-width="6"/>'
       f'<rect x="150" y="-150" width="16" height="300" rx="8" fill="{INK}"/>'
       f'<rect x="-380" y="245" width="90" height="30" rx="8" fill="{INK}"/><rect x="290" y="245" width="90" height="30" rx="8" fill="{INK}"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})">{o}</g>'
def broc(x,y,s=1,r=0):
    cr=''.join(f'<circle cx="{a}" cy="{b}" r="{rr}" fill="{[BROC,BROCD][i%2]}" stroke="{PAP}" stroke-width="5"/>' for i,(a,b,rr) in enumerate([(-70,-40,60),(70,-40,60),(0,-90,66),(-30,-10,50),(40,-5,50),(-100,10,38),(100,12,38)]))
    return f'<g filter="url(#sh)" transform="translate({x} {y}) rotate({r}) scale({s})"><path d="M-30,20 L-45,140 Q0,160 45,140 L30,20Z" fill="#8cc46b" stroke="{PAP}" stroke-width="6"/>{cr}</g>'
def bowl(x,y,s=1,col=BLU):
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})"><path d="M-170,-10 L170,-10 Q160,120 0,130 Q-160,120 -170,-10Z" fill="{col}" stroke="{PAP}" stroke-width="10"/><rect x="-185" y="-24" width="370" height="28" rx="14" fill="{col}" stroke="{PAP}" stroke-width="8"/></g>'
def hand(x,y,s=1,r=0):
    o=(f'<rect x="-34" y="-250" width="68" height="200" rx="34" fill="{SKIN}" stroke="{INK}" stroke-width="9"/>'
       f'<path d="M-95,-90 Q-100,-130 -60,-130 L70,-130 Q110,-130 105,-80 L100,60 Q95,120 30,130 L-40,130 Q-100,120 -100,60Z" fill="{SKIN}" stroke="{INK}" stroke-width="9"/>'
       f'<path d="M-30,-60 Q0,-70 20,-60 M-30,-20 Q0,-30 20,-20" stroke="#b77b52" stroke-width="7" fill="none" stroke-linecap="round"/>'
       f'<rect x="-100" y="130" width="200" height="200" fill="#c8336b" stroke="{INK}" stroke-width="9"/>'
       f'<rect x="-106" y="120" width="212" height="34" rx="12" fill="{YEL}" stroke="{INK}" stroke-width="7"/><rect x="-106" y="160" width="212" height="22" rx="10" fill="{YEL}" stroke="{INK}" stroke-width="6"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r}) scale({s})">{o}</g>'
def bubble(x,y,w,h,lines,s=58,tail='l'):
    tl=f'M{x+60},{y+h-6} L{x+20},{y+h+70} L{x+140},{y+h-6}Z' if tail=='l' else f'M{x+w-140},{y+h-6} L{x+w-20},{y+h+70} L{x+w-60},{y+h-6}Z'
    t=''.join(tx(x+w/2,y+h/2+s*.36+(i-(len(lines)-1)/2)*s*1.1,s,l,INK,'Anton',0,'middle') for i,l in enumerate(lines))
    return f'<g filter="url(#sh2)"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="40" fill="{PAP}" stroke="{INK}" stroke-width="10"/><path d="{tl}" fill="{PAP}" stroke="{INK}" stroke-width="10" stroke-linejoin="round"/><rect x="{x+8}" y="{y+h-30}" width="170" height="26" fill="{PAP}"/>{t}</g>'
def pot(x,y,s=1,r=0,face=None):
    o=(f'<path d="M-300,-150 L300,-150 L270,220 Q260,260 220,260 L-220,260 Q-260,260 -270,220Z" fill="{STEEL}" stroke="{INK}" stroke-width="14"/>'
       f'<ellipse cx="0" cy="-150" rx="300" ry="50" fill="{WAT}" stroke="{INK}" stroke-width="14"/>'
       f'<rect x="-390" y="-110" width="100" height="40" rx="18" fill="{INK}"/><rect x="290" y="-110" width="100" height="40" rx="18" fill="{INK}"/>'
       f'<path d="M-230,-60 L-230,180" stroke="#ffffff" stroke-width="22" opacity=".35" stroke-linecap="round"/>')
    if face=='guilty':o+=(f'<circle cx="-80" cy="40" r="22" fill="{INK}"/><circle cx="80" cy="40" r="22" fill="{INK}"/><path d="M-60,130 Q0,100 60,130" stroke="{INK}" stroke-width="12" fill="none" stroke-linecap="round"/>'
        f'<path d="M-130,-10 L-40,10 M130,-10 L40,10" stroke="{INK}" stroke-width="10" stroke-linecap="round"/>')
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r}) scale({s})">{o}</g>'
def molecule(x,y,s=1,r=0):
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r}) scale({s})"><circle cx="-105" cy="70" r="62" fill="{PAP}" stroke="{INK}" stroke-width="10"/><circle cx="105" cy="70" r="62" fill="{PAP}" stroke="{INK}" stroke-width="10"/><circle r="110" fill="{RED}" stroke="{INK}" stroke-width="12"/>{tx(0,32,90,"O",PAP,"Anton",0,"middle")}{tx(-105,94,60,"H",INK,"Anton",0,"middle")}{tx(105,94,60,"H",INK,"Anton",0,"middle")}</g>'
def drop(x,y,s=1):
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})"><path d="M0,-330 C120,-150 260,-20 260,110 C260,260 140,340 0,340 C-140,340 -260,260 -260,110 C-260,-20 -120,-150 0,-330Z" fill="{WAT}" stroke="{PAP}" stroke-width="16"/><path d="M-150,80 C-150,170 -100,220 -40,240" stroke="#fff" stroke-width="22" fill="none" stroke-linecap="round" opacity=".6"/></g>'
def capsule(x,y,s=1,r=0,half=None,col='#ff8c1a'):
    L=f'<path d="M0,-60 L-120,-60 A60,60 0 0,0 -120,60 L0,60Z" fill="{col}" stroke="{INK}" stroke-width="10"/>'
    R=f'<path d="M0,-60 L120,-60 A60,60 0 0,1 120,60 L0,60Z" fill="{PAP}" stroke="{INK}" stroke-width="10"/>'+tx(65,30,80,'C',INK,'Anton',0,'middle')
    o=L if half=='L' else R if half=='R' else L+R
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) rotate({r}) scale({s})">{o}</g>'
def orange(x,y,s=1):
    seg=''.join(f'<path d="M0,0 L{170*math.cos(a*math.pi/4):.1f},{170*math.sin(a*math.pi/4):.1f} A170,170 0 0,1 {170*math.cos((a+1)*math.pi/4):.1f},{170*math.sin((a+1)*math.pi/4):.1f}Z" fill="#ffb347" stroke="#fff3d6" stroke-width="12"/>' for a in range(8))
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})"><circle r="205" fill="#ff8c1a" stroke="{PAP}" stroke-width="12"/><circle r="180" fill="#fff3d6"/>{seg}<circle r="18" fill="#fff3d6"/></g>'
def burner(x,y,s=1):
    fl=''.join(f'<path d="M{k},40 C{k-36},-10 {k-8},-60 {k},-95 C{k+18},-50 {k+44},-24 {k},40Z" fill="{["#2f7bff","#5fa8ff"][i%2]}" stroke="{PAP}" stroke-width="5"/>' for i,k in enumerate(range(-160,161,64)))
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})">{fl}<rect x="-240" y="30" width="480" height="60" rx="14" fill="#4a4f59" stroke="{PAP}" stroke-width="10"/></g>'
def sink(x,y,s=1):
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})"><rect x="-420" y="-40" width="840" height="60" rx="14" fill="#d8dde2" stroke="{INK}" stroke-width="12"/><path d="M-360,20 L360,20 L320,300 Q310,340 270,340 L-270,340 Q-310,340 -320,300Z" fill="{STEEL}" stroke="{INK}" stroke-width="12"/><ellipse cx="0" cy="290" rx="70" ry="24" fill="{INK}"/><path d="M-50,290 L50,290 M0,270 L0,310" stroke="#6b737c" stroke-width="8"/></g>'
def clockmini(x,y,s=1):
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})"><circle r="120" fill="{PAP}" stroke="{INK}" stroke-width="14"/><rect x="-24" y="-160" width="48" height="40" rx="8" fill="{INK}"/><path d="M0,0 L0,-80" stroke="{INK}" stroke-width="14" stroke-linecap="round"/><circle r="12" fill="{INK}"/></g>'
def stamp(x,y,w,h,lines,col,seed,rot=0,s=64):
    t=''.join(tx(x+w/2,y+h/2+s*.36+(i-(len(lines)-1)/2)*s*1.12,s,l,col,'Anton',0,'middle') for i,l in enumerate(lines))
    return f'<g transform="rotate({rot} {x+w/2} {y+h/2})" filter="url(#sh)"><rect x="{x}" y="{y}" width="{w}" height="{h}" rx="18" fill="{PAP}" stroke="{col}" stroke-width="14"/><rect x="{x+18}" y="{y+18}" width="{w-36}" height="{h-36}" rx="10" fill="none" stroke="{col}" stroke-width="5"/>{t}</g>'
def check(x,y,s=1,c=GRN):return mark(f'M{x-60*s},{y} L{x-15*s},{y+50*s} L{x+75*s},{y-60*s}',28,c)
def trefoil(x,y,s=1):
    bl=''.join(f'<path d="M0,0 L{170*math.cos(math.radians(a-30)):.1f},{170*math.sin(math.radians(a-30)):.1f} A170,170 0 0,1 {170*math.cos(math.radians(a+30)):.1f},{170*math.sin(math.radians(a+30)):.1f}Z" fill="{INK}"/>' for a in (-90,30,150))
    return f'<g filter="url(#sh2)" transform="translate({x} {y}) scale({s})"><circle r="250" fill="{YEL}" stroke="{PAP}" stroke-width="16"/>{bl}<circle r="62" fill="{YEL}"/><circle r="42" fill="{INK}"/></g>'
def xmark(x,y,s=1):return mark(f'M{x-90*s},{y-90*s} L{x+90*s},{y+90*s} M{x+90*s},{y-90*s} L{x-90*s},{y+90*s}',30,RED)
def label(x,y,t,c=INK,f=PAP,s=60,seed=1,rot=0):
    w=len(t)*s*.5+60;return strip(x,y,w,s*1.45,t,s,f,c,seed,rot)
def pill(x,y,t,col):
    return f'<g filter="url(#sh)" transform="translate({x} {y})"><rect x="-44" y="-28" width="88" height="56" rx="28" fill="{col}" stroke="{PAP}" stroke-width="6"/>{tx(0,17,46,t,PAP,"Anton",0,"middle")}</g>'
S=dict(
 # 1 hero: microwave with spinning broccoli, mum's wagging finger
 bg1=bg(ORG,ORGD,461,'u',1330),mw1=microwave(560,930,1.05),hd1=hand(230,520,.9,-12),
 sb1=bubble(300,300,700,190,['IT KILLS THE GOODNESS!'],62,'l'),
 h1=strip(40,1240,1000,150,'MICROWAVE = NO NUTRIENTS?',92,PAP,INK,3,-2),
 br=broc(0,0,.9),
 # 2 her boiling pot
 bg2=bg('#6d4aa8','#4e3282',462,'l',1340),bu2=burner(540,1080,1.1),pt2=pot(540,780,1),
 pw=strip(60,1200,960,150,'HER POT MAY BE WORSE',110,YEL,INK,5,2),
 # 3 microwaves shake water -> heat
 bg3=bg('#1f2a44','#131b2e',463,'u',1340),dr3=drop(600,760,1.05),mo=molecule(0,0,.8),
 sk=strip(60,1200,960,150,'SHAKE THE WATER = HEAT',98,PAP,INK,7,-2),
 # 4 any heat breaks vitamins, vitamin C
 bg4=bg('#ffd23f','#e8b500',464,'l',1340),or4=orange(300,560,.85),cL=capsule(0,0,1.15,0,'L'),cR=capsule(0,0,1.15,0,'R'),bn4=burner(640,1060,1),
 vc=label(560,300,'VITAMIN C',PAP,'#ff8c1a',84,41,4),ah=strip(60,1200,960,150,'ANY HEAT BREAKS SOME DOWN',88,PAP,INK,9,2),
 # 5 pot drains into the sink with the vitamins
 bg5=bg('#8ecae6','#5fa8d3',465,'u',1340),sn5=sink(540,1000,1.05),pt5=pot(700,520,.62,-38),
 lk=label(80,260,'VITAMINS LEAK OUT',PAP,INK,64,43,-3),ds=strip(60,1200,960,150,'DOWN THE SINK',130,YEL,INK,11,-2),
 pC=pill(0,0,'C','#ff8c1a'),pB=pill(0,0,'B',GRN),
 # 6 microwave: quick + a splash -> more stay
 bg6=bg('#ff8fab','#e26d8d',466,'l',1340),bw6=bowl(300,560,.85,'#2a9d8f'),ck6=clockmini(820,420,.9),
 qk=label(650,590,'QUICK',PAP,RED,80,45,5),sp6=label(90,300,'A SPLASH',INK,PAP,64,46,-4),
 kept=strip(60,760,960,110,'VITAMINS KEPT',70,INK,PAP,12,0,AB),
 rb=label(70,900,'BOILED',PAP,INK,50,47,0),rm=label(70,1040,'MICROWAVED',PAP,INK,50,48,0),
 ms=strip(60,1200,960,150,'MORE STAY PUT',130,PAP,INK,13,2),
 # 7 Harvard + FDA agree
 bg7=bg('#b5e48c','#8fc95f',467,'u',1340),hv=stamp(120,330,840,250,['HARVARD HEALTH','PUBLISHING'],'#a51c30',51,-4,76),
 fd=stamp(120,680,840,250,['U.S. FOOD & DRUG','ADMINISTRATION'],BLU,52,3,70),ck7a=check(880,360,1.1),ck7b=check(880,720,1.1),
 ag=strip(60,1200,960,150,'THEY AGREE',140,PAP,INK,15,-2),src1=strip(70,1570,760,70,'HARVARD HEALTH  /  U.S. FDA  /  CSIRO',32,INK,PAP,16,.6,AB),
 # 8 not radioactive
 bg8=bg('#2b2d31','#1a1b1e',468,'l',1340),tf8=trefoil(540,700,1.2),x8=xmark(540,700,2.3),bw8=bowl(540,1020,.8,'#e76f51'),
 nr=strip(60,1200,960,150,'NOT RADIOACTIVE',128,YEL,INK,17,2),src2=strip(70,1570,520,70,'U.S. FDA  /  CSIRO',32,INK,PAP,18,.6,AB),
 # 9 loop: back to the orange kitchen, microwave innocent, guilty pot
 bg9=bg(ORG,ORGD,461,'u',1330),mw9=microwave(560,640,.8),pt9=pot(540,1040,.62,0,'guilty'),
 myth=strip(40,190,1000,150,'MICROWAVE = NO NUTRIENTS',86,PAP,INK,19,2),k9=mark('M80,330 L1000,210',26,RED),
 nz=label(80,850,'NOT ZAPPED',INK,GRN,60,49,-5),th=label(540,1210,'THE REAL THIEF',PAP,RED,66,50,4),dg=big(560,520,120,'DING!',RED,-6))
render(S)
