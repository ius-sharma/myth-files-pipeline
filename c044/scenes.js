function atA(n,x,y,r=0,k=1,a=1){const m=M[n];c.save();c.globalAlpha=a;c.translate(x,y);c.rotate(r);c.scale(k,k);c.drawImage(I[n],-m[2]/2,-m[3]/2);c.restore()}
let W0,L0;
const NX=540,NY=917;
// finger pokes the nose (scene 1) or boops it (scene 8)
function poke(c,t,hn,P){const q=(t%P)/P,p=q<.5?Math.sin(q/.5*Math.PI):0,r=-.35,d=405,gap=70*(1-p);
 const tx=NX+70+gap*.34,ty=NY+55+gap;atA(hn,tx-d*Math.sin(r)+8,ty+d*Math.cos(r)-30,r);return p}
function heat(c,t){c.save();c.strokeStyle='#e0261c';c.lineWidth=9;c.lineCap='round';
 for(let i=0;i<3;i++){const x=NX-80+i*80,q=(t*.9+i*.3)%1;c.globalAlpha=Math.sin(q*Math.PI);c.beginPath();
  for(let k=0;k<=10;k++){const y=NY-110-q*90-k*9,o=Math.sin(k*.9+t*8)*10;k?c.lineTo(x+o,y):c.moveTo(x+o,y)}c.stroke()}c.restore()}
function hero(c,t){heat(c,t);atA('n1',NX,NY);poke(c,t,'hd1',1.3)}
function thermWobble(c,t){/* question marks rising off the thermometer */c.save();c.font='90px Anton';c.fillStyle='#ffcf24';c.textAlign='center';
 for(let i=0;i<3;i++){const q=(t*.8+i/3)%1;c.globalAlpha=1-q;c.fillText('?',830+i*60-q*30,520-q*260)}c.restore()}
function lick(c,t){const a=W0('c1','licking')-.3;// tongue sweeps up over the nose, then drops
 const q=((t-a)%1.1)/1.1,up=t>a?Math.sin(q*Math.PI):0;c.save();c.fillStyle='#ff6f8f';c.strokeStyle='#f5f1e8';c.lineWidth=7;
 c.beginPath();const tipY=1105-up*230;c.moveTo(342,1020);c.quadraticCurveTo(330,tipY,380,tipY-10);c.quadraticCurveTo(430,tipY,418,1020);c.closePath();c.fill();c.stroke();c.restore();
 // drops sparkle on the nose
 if(t>a){c.save();c.fillStyle='#8ecae6';c.strokeStyle='#f5f1e8';c.lineWidth=5;for(let i=0;i<3;i++){const k=(t*1.4+i/3)%1;c.globalAlpha=1-k;const x=330+i*50,y=850+k*60;c.beginPath();c.moveTo(x,y-22);c.quadraticCurveTo(x+16,y+4,x,y+12);c.quadraticCurveTo(x-16,y+4,x,y-22);c.fill();c.stroke()}c.restore()}}
function smells(c,t){const a=W0('c1','smells')-.2;if(t<a)return;// scent ribbons + bone drift to the wet nose
 c.save();c.strokeStyle='#17161a';c.lineWidth=9;c.lineCap='round';
 for(let i=0;i<3;i++){const q=(t*.7+i/3)%1;c.globalAlpha=Math.sin(q*Math.PI);c.beginPath();for(let k=0;k<=14;k++){const x=1000-q*300-k*20,y=620+i*120+Math.sin(k*.8+t*5)*18;k?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}c.restore();
 const p=cl((t-a)/1.4);atA('bone',920-p*330,700+Math.sin(t*4)*20,Math.sin(t*3)*.2,.9,1-cl((p-.85)/.15))}
function nap(c,t){if(t<L0('d1')+.1)return;const s=W0('d1','lying')-.15;if(t>s+.3)return;
 if(t<s+.4){c.save();c.font='72px Anton';c.fillStyle='#f5f1e8';c.textAlign='center';c.globalAlpha=t>s?1-cl((t-s)/.4):1;
  for(let j=0;j<3;j++){const q=(t*.6+j/3)%1;c.globalAlpha*=1;c.font=(46+q*40)+'px Anton';c.fillText('Z',380+q*80+Math.sin(q*6)*20,690-q*230)}c.restore()}
 // dryness meter: WET -> DRY
 const a=W0('d1','dries')-.4,q=cl((t-a)/1.1);c.save();c.translate(540,410);c.fillStyle='#f5f1e8';c.fillRect(-300,-40,600,80);
 c.fillStyle='#2457d6';c.fillRect(-292,-32,584*(1-q*.85),64);c.font='44px Anton';c.fillStyle='#17161a';c.textAlign='left';c.fillText('WET',-292,-60);c.textAlign='right';c.fillText('DRY',292,-60);c.restore()}
function warm(c,t){const a=W0('d1','sun')-.2;if(t<a)return;c.save();c.strokeStyle='#e0261c';c.lineWidth=9;c.lineCap='round';
 for(let i=0;i<4;i++){const q=(t*1.1+i/4)%1,x=420+i*70;c.globalAlpha=Math.sin(q*Math.PI);c.beginPath();for(let k=0;k<=8;k++){const y=760-q*60-k*10,o=Math.sin(k+t*9)*9;k?c.lineTo(x+o,y):c.moveTo(x+o,y)}c.stroke()}c.restore()}
function stampHit(c,t){}
function drip(c,t){c.save();c.fillStyle='#8ecae6';c.strokeStyle='#f5f1e8';c.lineWidth=6;
 for(let i=0;i<2;i++){const q=(t*.8+i/2)%1,x=520+i*40,y=950+q*150;c.globalAlpha=1-q;c.beginPath();c.moveTo(x,y-26);c.quadraticCurveTo(x+18,y+4,x,y+14);c.quadraticCurveTo(x-18,y+4,x,y-26);c.fill();c.stroke()}c.restore()}
function shiver(c,t){c.save();c.strokeStyle='#17161a';c.lineWidth=8;c.lineCap='round';const o=Math.sin(t*30)*6;
 [[180,700],[900,700],[200,900],[880,900]].forEach(([x,y],i)=>{c.beginPath();c.moveTo(x+o,y-30);c.lineTo(x+(i%2?18:-18)+o,y);c.lineTo(x+o,y+30);c.stroke()});c.restore()}
function loop(c,t){const b=W0('h2','boop')-.15,tt=t-b+.325;if(t<b+.1)heat(c,t);atA('n8',NX,NY);poke(c,tt,'hd8',1.3);const p=t-b;
 if(p>0&&p<1.2)atA('boop',800,560-Math.min(1,p/.5)*60,-.12,.7+.4*(1-cl(p/.12)),1-cl((p-.9)/.3))}
var CASE={scenes:(L,W)=>{W0=W;L0=L;const T8=L('h2')-.2;return [
 {bg:'bg1',t:-1,on:{f1:hero},e:[['f1',-1,'up'],['h1',-1,'left'],['wd',-1,'slap'],['bang',-1,'slap']]},
 {bg:'bg2',t:L('b1')-.2,d:'l',on:{th2:thermWobble},e:[['n2',L('b1')-.15,'up'],['th2',L('b1')-.05,'drop'],['lie',W('b1','lie')-.2,'slap'],['x2',L('b1')+.75,'draw']]},
 {bg:'bg3',t:L('c1')-.2,d:'u',on:{n3:(c,t)=>{if(t<L0('c1')+.25)return;lick(c,t);smells(c,t)}},e:[['f3',L('c1')-.15,'up'],['n3',L('c1')-.1,'slap'],['lk',W('c1','licking')-.1,'slap'],['sm',W('c1','wet nose')-.1,'left']]},
 {bg:'bg4',t:L('d1')-.2,d:'l',on:{cu:nap,ok:warm},e:[['bd',L('d1')-.15,'up'],['cu',L('d1')-.05,'up'],['nap',W('d1','licking')-.1,'left',W('d1','lying')-.2],
   ['sn',W('d1','sun')-.15,'drop'],['ht',W('d1','heater')-.15,'drop'],['wm',W('d1','warms')-.1,'slap'],['ok',W('d1','too')-.05,'slap']]},
 {bg:'bg5',t:L('f1')-.2,d:'u',e:[['cl5',L('f1')-.15,'up'],['src1',W('f1','Marks')-.1,'left'],['bub',W('f1','Nose')-.1,'left'],['stamp',W('f1','reliable')-.05,'slap']]},
 {bg:'bg6',t:L('f2')-.2,d:'l',on:{n6:(c,t)=>{if(t<L0('f2')+.2)return;drip(c,t);shiver(c,t)}},e:[['f6',L('f2')-.15,'up'],['n6',L('f2')-.1,'slap'],['sk',W('f2','wet')-.15,'left']]},
 {bg:'bg7',t:L('g1')-.2,d:'u',e:[['r1',L('g1')-.15,'left'],['r2',L('g1')-.05,'left'],['r3',L('g1')+.05,'left'],['t1',W('g1','eating')-.05,'draw'],['t2',W('g1','vomiting')-.05,'draw'],['t3',W('g1','tired')-.05,'draw'],
   ['bw',W('g1','eating')+.1,'drop'],['cv',W('g1','call')-.15,'left'],['src2',W('g1','real')-.1,'left']]},
 {bg:'bg8',t:T8,d:'u',on:{f8:loop},e:[['f8',T8,'up'],['myth',T8+.05,'left'],['k8',W('h2','nose check')-.05,'draw'],['fb',W('h2','free')-.1,'slap']]}]},
 ev:(L,W)=>[['tick',W('h2','boop')]],
 caps:{h1:'If your dog\'s nose|feels warm and dry,|you probably panic|that it\'s sick.',c1:'Dogs keep their|noses wet|by licking them,|because a wet nose|catches smells better.',
  d1:'So when your dog naps,|the licking stops|and the nose dries out,|and lying in the sun|or by a heater|warms it up too.',f1:'Ask North Carolina State|vet Steven Marks.|Nose wetness just isn\'t|a reliable sign.',
  f2:'Sick dogs can|have wet noses.',g1:'Not eating, vomiting,|or acting tired|are the real reasons|to call the vet.',h2:'So that nose check|was mostly just|a free boop.'}};
