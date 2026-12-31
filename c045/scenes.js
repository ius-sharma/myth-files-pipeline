function atA(n,x,y,r=0,k=1,a=1){const m=M[n];c.save();c.globalAlpha=a;c.translate(x,y);c.rotate(r);c.scale(k,k);c.drawImage(I[n],-m[2]/2,-m[3]/2);c.restore()}
let W0,L0;
// battery bar + percent drawn on a phone screen centred at (x,y)
function screenBar(c,x,y,s,f,col,txt){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#f5f1e8';c.fillRect(-110,40,220,64);c.fillRect(110,58,14,28);
 c.fillStyle=col;c.fillRect(-102,48,204*f,48);c.font='96px Anton';c.textAlign='center';c.fillStyle='#f5f1e8';c.fillText(txt??Math.round(f*100)+'%',0,0);c.restore()}
function bolt(c,x,y,s,a){c.save();c.globalAlpha=a;c.translate(x,y);c.scale(s,s);c.fillStyle='#ffcf24';c.strokeStyle='#17161a';c.lineWidth=6;c.beginPath();
 c.moveTo(10,-60);c.lineTo(-30,10);c.lineTo(0,10);c.lineTo(-12,60);c.lineTo(32,-12);c.lineTo(2,-12);c.closePath();c.fill();c.stroke();c.restore()}
function hero(c,t){const f=Math.min(1,.72+t*.07);screenBar(c,540,700,.85,f,f>=1?'#3f9a78':'#ffcf24');bolt(c,540,880,1,.6+.4*Math.sin(t*6));
 // worry marks around the phone
 c.save();c.strokeStyle='#e0261c';c.lineWidth=10;c.lineCap='round';const o=Math.sin(t*14)*5;[[330,560,-1],[750,560,1]].forEach(([x,y,d])=>{c.beginPath();c.moveTo(x+o,y);c.lineTo(x+d*40+o,y-40);c.moveTo(x+o,y+40);c.lineTo(x+d*55+o,y+30);c.stroke()});c.restore()}
function zzz(c,t){for(let j=0;j<3;j++){const q=(t*.5+j/3)%1;atA('zz',800+q*80,420-q*240,-.1,.5+q*.5,1-q)}}
function hot(c,t){// battery fills to 100 and sweats over the stove
 const a=W0('c1','full')-.3,f=cl((t-a)/.6);c.save();c.fillStyle='#3f9a78';const h=456*Math.max(.35,f);c.fillRect(540-133,640+228-h,266,h);c.restore();
 c.save();c.strokeStyle='#e0261c';c.lineWidth=9;c.lineCap='round';for(let i=0;i<4;i++){const q=(t*1.2+i/4)%1,x=420+i*80;c.globalAlpha=Math.sin(q*Math.PI);c.beginPath();for(let k=0;k<=10;k++){const y=930-q*80-k*12,o=Math.sin(k+t*10)*10;k?c.lineTo(x+o,y):c.moveTo(x+o,y)}c.stroke()}c.restore();
 if(t>W0('c1','hot')-.4){c.save();c.fillStyle='#8ecae6';c.strokeStyle='#f5f1e8';c.lineWidth=6;for(let i=0;i<3;i++){const q=(t*1.3+i/3)%1,x=[380,700,720][i],y=420+i*90+q*120;c.globalAlpha=1-q;c.beginPath();c.moveTo(x,y-28);c.quadraticCurveTo(x+18,y+4,x,y+16);c.quadraticCurveTo(x-18,y+4,x,y-28);c.fill();c.stroke()}c.restore()}}
function wait80(c,t){if(t<L0('d1')+.15)return;const a=L0('d1'),f=Math.min(.8,.45+(t-a)*.25),hold=f>=.8;screenBar(c,380,700,.95,f,hold?'#ffcf24':'#3f9a78');
 if(hold){c.save();c.globalAlpha=.6+.4*Math.sin(t*5);c.fillStyle='#f5f1e8';c.fillRect(380-38,820,26,80);c.fillRect(380+12,820,26,80);c.restore()}}
function unplug(c,t){if(t<L0('e1')+.3)return;const u=W0('e1','unplug')-.2,f=t<u?.8:Math.min(1,.8+(t-u)*.5);screenBar(c,330,760,.85,f,f>=1?'#3f9a78':'#ffcf24');
 if(t>W0('e1','full')-.2){c.save();c.strokeStyle='#17161a';c.lineWidth=10;c.lineCap='round';const o=Math.sin(t*40)*6;[[560,380],[960,380]].forEach(([x,y],i)=>{c.beginPath();c.moveTo(x+o,y);c.lineTo(x+(i?40:-40)+o,y-30);c.moveTo(x+o,y+30);c.lineTo(x+(i?55:-55)+o,y+25);c.stroke()});c.restore()}
 if(f>=1)bolt(c,330,960,1,0)}
function hour(c,t){if(t<L0('e2')+.2)return;const a=W0('e2','hour')-.4,p=cl((t-a)/.9);// wedge sweeps 6 -> 7 on the clock
 c.save();c.translate(770,620);c.fillStyle='rgba(224,38,28,.45)';c.beginPath();c.moveTo(0,0);c.arc(0,0,140,Math.PI/2,Math.PI/2+p*Math.PI/6,false);c.closePath();c.fill();c.restore();
 const f=t<W0('e2','unplug')-.2?.8:Math.min(1,.8+(t-W0('e2','unplug')+.2)*.6);screenBar(c,330,760,.85,f,f>=1?'#3f9a78':'#3f6f5a')}
function embers(c,t){c.save();for(let i=0;i<8;i++){const q=(t*.7+i/8)%1,x=300+i*65+Math.sin(q*8+i)*30,y=1100-q*800;c.globalAlpha=1-q;c.fillStyle=i%2?'#ffcf24':'#ff8c1a';c.beginPath();c.arc(x,y,10+6*(1-q),0,7);c.fill()}c.restore()}
function trapped(c,t){c.save();c.strokeStyle='#e0261c';c.lineWidth=10;c.lineCap='round';
 for(let i=0;i<5;i++){const q=(t*1.1+i/5)%1,x=280+i*130,b=Math.sin(q*Math.PI);c.globalAlpha=b;c.beginPath();for(let k=0;k<=8;k++){const y=1010+q*40-k*9,o=Math.sin(k+t*9)*10;k?c.lineTo(x+o,y):c.moveTo(x+o,y)}c.stroke()}c.restore();
 c.save();c.font='70px Anton';c.fillStyle='#ffcf24';c.textAlign='center';c.globalAlpha=.6+.4*Math.sin(t*8);c.fillText('HOT!',540,1100);c.restore()}
function innocent(c,t){c.save();c.globalAlpha=1;c.restore()}
var CASE={scenes:(L,W)=>{W0=W;L0=L;const T9=L('h2')-.2;return [
 {bg:'bg1',t:-1,on:{ph1:hero},e:[['st1',-1,'up'],['mo1',-1,'drop'],['sd1',-1,'up'],['cb1',-1,'up'],['ph1',-1,'up'],['pl1',-1,'left'],['h1',-1,'left']]},
 {bg:'bg2',t:L('b1')-.2,d:'l',on:{ph2:zzz},e:[['ph2',L('b1')-.15,'up'],['kn',W('b1','knows')-.15,'slap']]},
 {bg:'bg3',t:L('c1')-.2,d:'u',on:{bt3:hot},e:[['sv3',L('c1')-.15,'up'],['bt3',L('c1')-.05,'drop'],['p100',W('c1','full')-.1,'slap'],['fh',W('c1','hours')-.1,'left']]},
 {bg:'bg4',t:L('d1')-.2,d:'l',on:{ph4:wait80},e:[['mo4',L('d1')-.15,'drop'],['ph4',L('d1')-.1,'up'],['ip',W('d1','iPhone')-.1,'slap'],['w80',W('d1','eighty')-.1,'slap']]},
 {bg:'bg5',t:L('e1')-.2,d:'u',on:{ph5:unplug},e:[['src1',L('e1')-.1,'left'],['ck5',L('e1')-.05,'drop'],['ph5',L('e1')+.05,'up'],['fu',W('e1','full')-.1,'left']]},
 {bg:'bg6',t:L('e2')-.2,d:'l',on:{ck6:hour},e:[['src2',L('e2')-.1,'left'],['px',W('e2','Pixel')-.1,'slap'],['ph6',L('e2'),'up'],['ck6',W('e2','top')-.15,'drop'],['hb',W('e2','hour')-.1,'left']]},
 {bg:'bg7',t:L('f1')-.2,d:'u',on:{fl7:embers},e:[['fl7',L('f1')-.1,'drop'],['en',W('f1','heat')-.3,'slap']]},
 {bg:'bg8',t:L('g1')-.2,d:'l',on:{pl8:trapped},e:[['src3',L('g1')-.1,'left'],['ph8',L('g1')-.1,'up'],['pl8',W('g1','tuck')-.1,'drop'],['np',W('g1','pillow')-.1,'left'],['x8',W('g1','trapped')-.05,'draw']]},
 {bg:'bg9',t:T9,d:'u',e:[['st9',T9,'up'],['mo9',T9,'drop'],['sd9',T9,'up'],['myth',T9+.05,'left'],['k9',W('h2','villain')-.25,'draw'],['ch9',W('h2','charger')-.1,'up'],['hl9',W('h2','never')-.05,'slap'],['ng',W('h2','never')+.1,'slap'],['pl9',W('h2','Your')-.1,'drop'],['vl',W('h2','pillow was')-.05,'slap']]}]},
 ev:(L,W)=>[['tick',W('h2','pillow was')]],
 caps:{h1:'When you charge|your phone overnight,|you probably worry|it\'s slowly killing|the battery.',b1:'But your phone|already knows|you\'re asleep.',c1:'What really wears|a battery down|is sitting full for hours,|especially when it\'s hot.',
  d1:'So your iPhone|learns your routine,|and can wait at|eighty percent overnight.',e1:'Apple Support says|it aims to be full|right when you unplug.',e2:'Google\'s Pixel phones|top up about an hour|before you unplug.',
  g1:'CQ University\'s|Meena Jha says|never tuck it|under your pillow,|where heat gets trapped.',h2:'The charger was|never the villain.|Your pillow was.'}};
