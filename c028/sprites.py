import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','collage'))
from kit import *
stache='<g filter="url(#sh)"><path d="M160,842 C140,822 104,826 92,862 C112,858 126,872 160,858 C194,872 212,856 232,858 C216,824 180,822 160,842Z" fill="#17161a" stroke="#f5f1e8" stroke-width="7" paint-order="stroke"/></g>'
sock='<g filter="url(#sh)" stroke-linejoin="round"><path d="M120,850 L212,836 L236,1010 C240,1050 215,1068 180,1080 L110,1104 C70,1112 56,1066 92,1048 L142,1020 Z" fill="#f5f1e8" stroke="#f5f1e8" stroke-width="18"/><path d="M120,850 L212,836 L236,1010 C240,1050 215,1068 180,1080 L110,1104 C70,1112 56,1066 92,1048 L142,1020 Z" fill="#e0261c"/><path d="M124,884 L216,868 M130,926 L222,908 M136,968 L228,950" stroke="#f5f1e8" stroke-width="15"/><path d="M96,1052 L128,1100" stroke="#ffcf24" stroke-width="16"/></g>'
def block(x,y,s,l,c,rot): return f'<g filter="url(#sh)" transform="rotate({rot} {x+s/2} {y+s/2})"><rect x="{x-7}" y="{y-7}" width="{s+14}" height="{s+14}" fill="{PAP}"/><rect x="{x}" y="{y}" width="{s}" height="{s}" fill="{c}"/><rect x="{x+16}" y="{y+16}" width="{s-32}" height="{s-32}" fill="none" stroke="{PAP}" stroke-width="6"/>'+tx(x+s/2,y+s*.76,s*.68,l,PAP,anchor='middle')+'</g>'
def helix():
    import math
    a='';A=[];B=[]
    for i in range(0,81):
        x=60+i*12;p=i/80*math.pi*5;A.append((x,1240+70*math.sin(p)));B.append((x,1240-70*math.sin(p)))
        if i%4==2: a+=f'<path d="M{x},{A[-1][1]:.0f}L{x},{B[-1][1]:.0f}" stroke="{["#ffcf24","#e0261c","#7cc6a4"][i//4%3]}" stroke-width="13"/>'
    P=lambda q:'M'+'L'.join(f'{x:.0f},{y:.0f}' for x,y in q)
    return f'<g filter="url(#sh)">{a}<path d="{P(A)}" fill="none" stroke="{PAP}" stroke-width="20"/><path d="{P(B)}" fill="none" stroke="{PAP}" stroke-width="20"/></g>'
tie='<g filter="url(#sh)"><path d="M232,868 L292,860 L304,908 L254,916 Z" fill="#b81a12"/><path d="M256,916 L302,908 L338,1090 L304,1136 L256,1102 Z" fill="%s"/><path d="M262,965 L312,935 M264,1020 L322,985 M262,1076 L332,1036" stroke="#f5f1e8" stroke-width="11"/></g>'%RED
S=dict(
 bg1=bg('#f4b81c','#e79a0c',3,'u'),h1=strip(70,190,600,150,'1 DOG YEAR',112,INK,PAP,5,-2),h2=strip(250,350,740,150,'= 7 HUMAN YEARS?',100,PAP,INK,6,1.5),
 x7=big(690,930,470,'×7',RED,4),lab=img('lab.png',-50,905,960,-2),floor=torn(-60,1620,1200,500,INK,9,1.5,'t',12),
 wrong=strip(90,1400,720,140,'THE MATH IS WRONG',92,RED,PAP,10,-2),
 m1=mark('M455,890 C600,790 800,640 960,530',34,INK),m2=mark('M450,560 C620,680 800,800 965,915',34,INK),
 bg2=bg('#f48fb1','#dd5c8a',4,'l',1120),six=strip(70,190,640,150,'6 MONTHS OLD',112,INK,PAP,41,-2),pub=strip(300,350,680,140,'ALREADY IN PUBERTY',84,'#ffcf24',INK,42,1.5),
 corgi=img('pup.png',30,512,505,0),stache=g(stache,'translate(326,768) scale(1.25) translate(-162,-850)'),
 eq=big(800,765,230,'×7',RED,-4),half=torn(560,800,470,250,PAP,44,3,'tblr',6)+tx(795,945,150,'3½',INK,rot=3,anchor='middle')+tx(792,1016,44,'YEARS OLD?',INK,AB,3,'middle'),
 blocks=block(610,1222,130,'A','#2457d6',-6)+block(760,1230,130,'B',RED,5)+block(690,1093,130,'C','#3f9a78',9),
 nope=torn(560,560,460,200,RED,46,-7,'tblr',7)+tx(792,722,170,'NOPE',PAP,rot=-7,anchor='middle'),
 bg3=bg('#2457d6','#173a99',13,'u',1150),labs=strip(300,350,660,150,'105 LABRADORS',108,PAP,INK,48,1.5),dna=strip(70,190,520,150,'DNA CHECK',112,INK,PAP,47,-2),helix=helix(),
 bg4=bg('#2457d6','#173a99',14,'l',1150),one=strip(70,190,700,150,'1-YEAR-OLD DOG',112,PAP,INK,15,-1.5),aged=strip(130,352,860,112,'CLOSER TO A HUMAN AGED',50,INK,PAP,16,1,AB),
 n30=big(760,1010,560,'30','#ffcf24',-3),tie=g(tie,'translate(62,75) rotate(8 262 864)'),card=torn(50,1095,980,310,PAP,18,-.6,'tblr',6)+tape(430,1072,190,-3),
 src1=strip(70,1560,760,64,'UC SAN DIEGO STUDY · 105 LABRADORS',30,INK,PAP,19,.6,AB),
 bg5=bg('#7cc6a4','#3f9a78',23,'u',1240),slow=strip(70,190,660,150,'THEN IT SLOWS',108,INK,PAP,25,-2),down=strip(620,335,340,140,'DOWN',118,'#ffcf24',INK,26,2),
 gsd=img('gsd.png',390,955,640,0),src2=strip(70,1560,830,64,'HUMAN YEARS PER DOG YEAR · AVMA GUIDE',29,INK,PAP,29,.6,AB),
 flat=big(800,872,205,'×7',RED,5),fm1=mark('M670,872 L935,712',24,INK),fm2=mark('M680,712 L930,875',24,INK),
 bg6=bg('#ef6a4b','#c9472b',51,'l',1180),size=strip(70,190,650,150,'SIZE MATTERS',116,INK,PAP,52,-2),
 gbig=img('gsd.png',-20,600,760,0),csmall=img('jack.png',745,900,250,0),
 lbig=strip(60,1255,520,110,'BIG: SENIOR SOONER',62,RED,PAP,53,-1.5),lsm=strip(640,760,390,100,'SMALL: LATER',62,PAP,INK,54,2),
 src3=strip(70,1560,560,64,'AVMA · SENIOR PETS GUIDE',29,INK,PAP,55,.6,AB),
 bg7=bg('#f4b81c','#e79a0c',56,'u'),oneb=strip(70,190,560,150,'1-YEAR-OLD',112,INK,PAP,57,-2),bas=strip(330,350,620,150,'BASICALLY 30',112,PAP,INK,58,1.5),
 sock=g(sock,'translate(150,40) rotate(22 166 843)'),ate=strip(420,1230,560,120,'STILL EATS SOCKS',84,RED,PAP,59,-2))
RW=[(15,RED),(9,'#2457d6'),(5,INK),(5,INK)]
for i,(v,c) in enumerate(RW):
    y=540+i*152;w=v*60
    S[f'b{i}']=torn(-60,y,w+60,126,c,30+i,[-.8,.6,-.5,.7][i],'tbr',6)+tx(66,y+82,48,f'YEAR {i+1}',PAP)+tx(w-20,y+98,92,f'+{v}',PAP,anchor='end')
render(S,tiny='pup.png',tw=60)
