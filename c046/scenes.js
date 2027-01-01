function atA(n,x,y,r=0,k=1,a=1){const m=M[n];c.save();c.globalAlpha=a;c.translate(x,y);c.rotate(r);c.scale(k,k);c.drawImage(I[n],-m[2]/2,-m[3]/2);c.restore()}
let W0,L0;
function squig(c,x,y,t,col,n=10,amp=10,step=11){c.save();c.strokeStyle=col;c.lineWidth=9;c.lineCap='round';c.beginPath();for(let k=0;k<=n;k++){const yy=y-k*step,o=Math.sin(k+t*10)*amp;k?c.lineTo(x+o,yy):c.moveTo(x+o,yy)}c.stroke();c.restore()}
// 1 hero: glowing window, broccoli on the turntable, countdown, mum's finger wagging
function hero(c,t){c.save();c.globalAlpha=.22+.1*Math.sin(t*9);c.fillStyle='#ffcf24';c.fillRect(190,722,531,416);c.restore();
 const a=t*2.4,x=455+Math.sin(a)*105,k=.82+.12*Math.cos(a);atA('br',x,930+Math.cos(a)*10,Math.sin(a)*.15,k);
 c.save();c.font='58px Anton';c.textAlign='center';c.fillStyle='#7dff9a';const s=Math.max(0,45-Math.floor(t*3));c.fillText('0:'+String(s).padStart(2,'0'),848,800);c.restore();
 const r=-.21+Math.sin(t*11)*.22,px=230,py=815,d=262;atA('hd1',px+Math.sin(r)*d,py-Math.cos(r)*d,r,1)}
// 2 boiling pot: bubbles, steam, bobbing broccoli
function boil(c,t){c.save();for(let i=0;i<9;i++){const q=(t*1.6+i/9)%1,x=300+i*60+Math.sin(i*3)*20,y=640-q*30;c.globalAlpha=1-q;c.fillStyle='#f5f1e8';c.strokeStyle='#5fa8d3';c.lineWidth=5;c.beginPath();c.arc(x,y,10+q*16,0,7);c.fill();c.stroke()}c.restore();
 atA('br',540+Math.sin(t*3)*70,600+Math.sin(t*6)*12,Math.sin(t*3)*.3,.5);
 c.save();c.globalAlpha=.8;for(let i=0;i<4;i++){const q=(t*.8+i/4)%1;c.globalAlpha=Math.sin(q*Math.PI)*.8;squig(c,330+i*130,520-q*150,t,'#f5f1e8',9,12,12)}c.restore()}
// 3 microwaves shake water molecules -> heat
function shake(c,t){const a=L0('c1');c.save();c.strokeStyle='#ffcf24';c.lineWidth=12;c.lineCap='round';
 for(let j=0;j<3;j++){c.globalAlpha=.9;c.beginPath();for(let k=0;k<=60;k++){const x=-40+k*6,y=560+j*170+Math.sin(k*.35-t*14)*26;k?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}c.restore();
 const sh=t>W0('c1','shake')-.2?1:.2;[[520,640,.1],[700,820,-.3],[520,960,.5]].forEach(([x,y,r],i)=>atA('mo',x+Math.sin(t*40+i)*14*sh,y+Math.cos(t*37+i)*12*sh,r+Math.sin(t*30+i)*.25*sh,.62));
 if(t>W0('c1','heat')-.25)for(let i=0;i<4;i++){const q=(t*1.2+i/4)%1;c.save();c.globalAlpha=Math.sin(q*Math.PI);squig(c,440+i*100,460-q*90,t,'#e0261c',8,10,12);c.restore()}}
// 4 heat breaks the vitamin C capsule
function breakC(c,t){const b=W0('d1','breaks')-.05,p=Math.max(0,t-b),o=Math.min(1,p/.35);
 const x=700,y=650;atA('cL',x-o*110-65,y+o*60+(p>0?Math.sin(t*30)*3:0),-o*.5,1);atA('cR',x+o*110+65,y+o*40,o*.45,1);
 if(p>0&&p<.6){c.save();c.strokeStyle='#e0261c';c.lineWidth=10;c.globalAlpha=1-p/.6;c.beginPath();c.moveTo(x-10,y-90);c.lineTo(x+14,y-40);c.lineTo(x-10,y);c.lineTo(x+14,y+40);c.stroke();c.restore()}
 for(let i=0;i<4;i++){const q=(t*1.3+i/4)%1;c.save();c.globalAlpha=Math.sin(q*Math.PI);squig(c,560+i*90,980-q*120,t,'#e0261c',8,10,12);c.restore()}}
// 5 pot pours into the sink, vitamins ride the water down the drain
function pour(c,t){const x0=496,y0=561,x1=540,y1=1300;c.save();c.strokeStyle='rgba(36,110,190,.92)';c.lineWidth=46;c.lineCap='round';c.beginPath();c.moveTo(x0,y0);c.bezierCurveTo(440,700,560,900,x1,y1-30);c.stroke();
 c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=8;c.setLineDash([30,40]);c.lineDashOffset=-t*300;c.beginPath();c.moveTo(x0,y0);c.bezierCurveTo(440,700,560,900,x1,y1-30);c.stroke();c.restore();
 const B=(u,a,b,cc,d)=>Math.pow(1-u,3)*a+3*Math.pow(1-u,2)*u*b+3*(1-u)*u*u*cc+u*u*u*d;
 if(t>W0('e1','leak')-.2)for(let i=0;i<5;i++){const u=(t*.55+i/5)%1;if(u<.85){atA(i%2?'pB':'pC',B(u,x0,440,560,x1),B(u,y0,700,900,y1-30),u*6,1)}else{const w=(u-.85)/.15,a=w*9+i;atA(i%2?'pB':'pC',x1+Math.cos(a)*60*(1-w),y1-10+Math.sin(a)*18*(1-w),a,1-w*.7,1-w)}}}
// 6 quick + a splash: drop into the bowl, fast clock, qualitative kept bars
function keep(c,t){const s=W0('f1','splash')-.2,p=t-s;if(p>0&&p<.5){c.save();c.fillStyle='#8ecae6';c.strokeStyle='#f5f1e8';c.lineWidth=6;const y=300+p*560;c.beginPath();c.moveTo(300,y-40);c.quadraticCurveTo(326,y+6,300,y+22);c.quadraticCurveTo(274,y+6,300,y-40);c.fill();c.stroke();c.restore()}
 atA('br',300,500+Math.sin(t*4)*6,Math.sin(t*3)*.08,.55);
 c.save();c.translate(820,420);c.rotate(t*9);c.strokeStyle='#e0261c';c.lineWidth=10;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,-95);c.stroke();c.restore();
 const v=W0('f1','vitamins')-.2,f=eo((t-v)/.8);[[936,.42,'#8a8f96'],[1076,.86,'#3f9a78']].forEach(([y,w,col])=>{c.save();c.fillStyle=col;c.strokeStyle='#17161a';c.lineWidth=8;const L=600*w*f;if(L>2){c.fillRect(420,y-30,L,60);c.strokeRect(420,y-30,L,60)}c.restore()})}
function sweat(c,t){if(t<W0('i1','Some')+.2)return;c.save();c.fillStyle='#8ecae6';c.strokeStyle='#f5f1e8';c.lineWidth=6;for(let i=0;i<2;i++){const q=(t*1.1+i/2)%1,x=[330,760][i],y=930+q*110;c.globalAlpha=1-q;c.beginPath();c.moveTo(x,y-30);c.quadraticCurveTo(x+16,y+4,x,y+16);c.quadraticCurveTo(x-16,y+4,x,y-30);c.fill();c.stroke()}c.restore()}
function steam8(c,t){for(let i=0;i<3;i++){const q=(t*.9+i/3)%1;c.save();c.globalAlpha=Math.sin(q*Math.PI)*.8;squig(c,470+i*70,960-q*70,t,'#f5f1e8',7,9,11);c.restore()}}
function ding(c,t){if(t<L0('i1')+.25)return;c.save();c.globalAlpha=.25+.1*Math.sin(t*9);c.fillStyle='#ffcf24';c.fillRect(276,480,416,328);c.restore();atA('br',480,650,0,.6);
 c.save();c.font='46px Anton';c.textAlign='center';c.fillStyle='#7dff9a';c.fillText('0:00',780,542);c.restore()}
var CASE={scenes:(L,W)=>{W0=W;L0=L;const T9=L('i1')-.2;return [
 {bg:'bg1',t:-1,on:{mw1:hero},e:[['mw1',-1,'up'],['sb1',-1,'slap'],['h1',-1,'left']]},
 {bg:'bg2',t:L('b1')-.2,d:'l',on:{pt2:boil},e:[['bu2',L('b1')-.15,'up'],['pt2',L('b1')-.1,'drop'],['pw',W('b1','boiling')-.1,'slap']]},
 {bg:'bg3',t:L('c1')-.2,d:'u',on:{dr3:shake},e:[['dr3',L('c1')-.1,'drop'],['sk',W('c1','heat')-.2,'left']]},
 {bg:'bg4',t:L('d1')-.2,d:'l',on:{bn4:breakC},e:[['or4',L('d1')-.1,'drop'],['bn4',L('d1'),'up'],['ah',W('d1','breaks')-.1,'left'],['vc',W('d1','Vitamin C')-.1,'slap']]},
 {bg:'bg5',t:L('e1')-.2,d:'u',on:{pt5:pour},e:[['sn5',L('e1')-.15,'up'],['pt5',L('e1')-.05,'drop'],['lk',W('e1','leak')-.1,'slap'],['ds',W('e1','sink')-.15,'left']]},
 {bg:'bg6',t:L('f1')-.2,d:'l',on:{bw6:keep},e:[['ck6',L('f1')-.1,'drop'],['qk',W('f1','quick')-.1,'slap'],['bw6',L('f1')+.1,'up'],['sp6',W('f1','splash')-.1,'slap'],['kept',W('f1','so more')-.2,'left'],['rb',W('f1','so more')-.1,'left'],['rm',W('f1','so more'),'left'],['ms',W('f1','stay put')-.15,'slap']]},
 {bg:'bg7',t:L('g1')-.2,d:'u',e:[['src1',L('g1')-.1,'left'],['hv',W('g1','Harvard')-.1,'slap'],['ck7a',W('g1','Health')+.1,'draw'],['fd',W('g1','Food and')-.1,'slap'],['ck7b',W('g1','Administration')+.1,'draw'],['ag',W('g1','agree')-.15,'left']]},
 {bg:'bg8',t:L('h2')-.2,d:'l',on:{bw8:steam8},e:[['src2',L('h2')-.1,'left'],['tf8',L('h2')-.1,'drop'],['bw8',L('h2'),'up'],['nr',W('h2','won')-.1,'slap'],['x8',W('h2','radioactive')-.35,'draw']]},
 {bg:'bg9',t:T9,d:'u',on:{mw9:ding,pt9:sweat},e:[['mw9',T9,'up'],['dg',T9+.15,'slap'],['myth',T9+.05,'left'],['k9',W('i1','zapped')-.2,'draw'],['nz',W('i1','zapped')+.05,'slap'],['pt9',W('i1','Some')-.1,'drop'],['th',W('i1','drain')-.1,'slap']]}]},
 ev:(L,W)=>[['tick',L('i1')-.05]],
 caps:{h1:'If you microwave|your veggies,|your mum probably says|it kills all the goodness.',c1:'Microwaves just shake|the water in your food,|and that makes heat.',
  d1:'Any heat breaks down|some vitamins.|Vitamin C especially.',e1:'But in a pot,|they also leak|into the water,|and go down the sink.',
  f1:'A microwave is quick|and uses barely|a splash of water,|so more of those|vitamins stay put.',g1:'Harvard Health|and the US Food and|Drug Administration|agree.',
  i1:'The goodness|wasn\'t zapped.|Some went|down the drain.'}};
