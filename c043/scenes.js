function atA(n,x,y,r=0,k=1,a=1){const m=M[n];c.save();c.globalAlpha=a;c.translate(x,y);c.rotate(r);c.scale(k,k);c.drawImage(I[n],-m[2]/2,-m[3]/2);c.restore()}
let W0,L0;
// scene 1 / 8: app switcher in the phone, thumb flicks the top card away on a loop
function switcher(c,t,thumbOn){const P=1.5,q=((t+.3)%P)/P,k=Math.floor((t+.3)/P),order=['ca','cb','cc'];
 for(let i=2;i>=0;i--){const n=order[(k+i)%3];let x=470+i*26,y=930+i*-34,r=(i-1)*.05,a=1;
  if(i==0&&q>.45){const p=eo((q-.45)/.4);y-=p*1500;r-=p*.5;a=1-cl((q-.8)/.2)}atA(n,x,y,r,.95,a)}
 if(thumbOn){const p=q<.45?0:Math.sin(cl((q-.45)/.45)*Math.PI);atA('th1',790-p*120,1230-p*260,-.32-p*.15)}}
function sleepZ(c,t){c.save();c.font='72px Anton';c.fillStyle='#f5f1e8';c.textAlign='center';
 [[300,520],[600,460],[880,540]].forEach(([x,y],i)=>{for(let j=0;j<3;j++){const q=((t*.6)+j/3+i*.21)%1;c.globalAlpha=(1-q);c.font=(48+q*40)+'px Anton';c.fillText('Z',x+Math.sin(q*6+i)*30+q*60,y-q*220)}});c.restore()}
function frost(c,t){c.save();c.strokeStyle='#f5f1e8';c.lineWidth=8;c.lineCap='round';
 for(let i=0;i<5;i++){const q=((t*.4)+i/5)%1,x=200+i*170,y=380+q*900;c.globalAlpha=Math.sin(q*Math.PI);c.save();c.translate(x,y);c.rotate(q*3);
  for(let a=0;a<3;a++){c.rotate(Math.PI/3);c.beginPath();c.moveTo(-26,0);c.lineTo(26,0);c.stroke()}c.restore()}c.restore()}
function popBack(c,t){const a=W0('d1','pop')-.1;if(t<a)return;const p=t-a,s=.4+.6*ob(p/.3);atA('pb',360,1000,Math.sin(p*9)*.06*Math.max(0,1-p),s);
 c.save();c.strokeStyle='#17161a';c.lineWidth=10;c.lineCap='round';c.globalAlpha=cl(p/.2);for(let i=0;i<3;i++){const r=.3+i*.6;c.beginPath();c.moveTo(360+Math.cos(r)*190,1000-Math.sin(r)*190-40);c.lineTo(360+Math.cos(r)*240,1000-Math.sin(r)*240-40);c.stroke()}c.restore()}
function swipeLoad(c,t){const a=W0('e1','Swipe'),b=W0('e1','load')-.1;
 const p=cl((t-a-.1)/.6);if(p<1){atA('sw',540,880-eo(p)*1400,-eo(p)*.4,1,1-cl((p-.7)/.3))}
 const th=Math.sin(cl((t-a)/.7)*Math.PI);if(t<b+.3)atA('th5',780-th*120,1300-th*260,-.3);
 if(t>b){const q=cl((t-b)/2.6);c.save();c.fillStyle='#f5f1e8';c.fillRect(330,840,420,56);c.fillStyle='#3f9a78';c.fillRect(338,848,404*q,40);
  c.translate(540,700);c.rotate(t*6);c.strokeStyle='#f5f1e8';c.lineWidth=16;c.lineCap='round';c.beginPath();c.arc(0,0,70,0,4.2);c.stroke();c.restore()}}
function strain(c,t){if(t>L0('e3')-.1)return;const n=M.cp;c.save();for(let i=0;i<3;i++){const q=((t*1.3)+i/3)%1;c.globalAlpha=1-q;c.fillStyle='#8ecae6';c.strokeStyle='#f5f1e8';c.lineWidth=5;
  const x=[330,760,780][i],y=520+i*60+q*170;c.beginPath();c.moveTo(x,y-30);c.quadraticCurveTo(x+22,y+5,x,y+16);c.quadraticCurveTo(x-22,y+5,x,y-30);c.fill();c.stroke()}
 c.globalAlpha=.9;c.strokeStyle='#ffcf24';c.lineWidth=10;for(let i=0;i<4;i++){const x=380+i*95,o=Math.sin(t*12+i)*12;c.beginPath();c.moveTo(x,440);c.quadraticCurveTo(x+o+20,400,x,360);c.quadraticCurveTo(x-o-20,320,x,280);c.stroke()}c.restore()}
function drain(c,t){const a=L0('e3')-.05;if(t<a)return;const q=cl((t-a)/1.2);atA('bt6',540,680);
 const w=290*(.88*q);c.save();c.fillStyle='#f5f1e8';c.fillRect(540+145-w,680-68,w+1,136);if(q>.6){c.globalAlpha=.85;c.fillStyle='#e0261c';c.fillRect(540-145,680-68,290-w,136)}c.restore();
}
function workout(c,t){const s=(Math.sin(t*5)+1)/2,y=1080-s*120;atA('th8',820,y,-.17);atA('db',690,y-420,-.14+Math.sin(t*5)*.03,.75);
 const ph=(t*5/(2*Math.PI))%1;if(ph>.2&&ph<.55)atA('rep',330,900-(ph-.2)*200,-.1,.8+.4*(1-cl((ph-.2)/.08)),1)}
var CASE={scenes:(L,W)=>{W0=W;L0=L;const T8=L('g1')-.25;return [
 {bg:'bg1',t:-1,on:{ph1:(c,t)=>switcher(c,t,true)},e:[['ph1',-1,'up'],['bt1',-1,'slap'],['pc',-1,'slap'],['h1',-1,'left']]},
 {bg:'bg2',t:L('b1')-.2,d:'l',on:{s3:sleepZ},e:[['s1',L('b1')-.15,'up'],['s2',L('b1')-.05,'up'],['s3',L('b1')+.05,'up'],['an',W('b1','asleep')-.15,'slap']]},
 {bg:'bg3',t:L('c1')-.2,d:'u',on:{ic:frost},e:[['fc',L('c1')-.15,'up'],['ic',W('c1','freezes')-.1,'slap'],['fz',W('c1','freezes')+.1,'left'],['pz',W('c1','pausing')-.1,'drop']]},
 {bg:'bg4',t:L('d1')-.2,d:'l',on:{pf:popBack},e:[['f4',L('d1')-.15,'up'],['i4',L('d1')+.1,'slap'],['src1',W('d1','Android')-.1,'left'],['bt4',W('d1','save')-.15,'drop'],['sv',W('d1','battery')-.1,'slap'],['pf',W('d1','pop')-.05,'slap']]},
 {bg:'bg5',t:L('e1')-.2,d:'u',on:{ph5:swipeLoad},e:[['ph5',L('e1')-.2,'up'],['ld',W('e1','load')-.05,'left']]},
 {bg:'bg6',t:L('e2')-.2,d:'l',on:{cp:strain,yp:drain},e:[['cp',L('e2')-.15,'drop',L('e3')-.15],['wh',W('e2','harder')-.15,'slap',L('e3')-.15],['yp',L('e3')-.05,'left']]},
 {bg:'bg7',t:L('f1')-.2,d:'u',e:[['src2',L('f1')-.1,'left'],['st',W('f1','close')-.2,'up'],['nr',W('f1','stops')-.15,'slap'],['x7',W('f1','responding')+.1,'draw'],['only',W('f1','only')-.1,'left']]},
 {bg:'bg8',t:T8,d:'u',on:{ph8:(c,t)=>{if(t<W('g1','workout')-.15)switcher(c,t,true);else{switcher(c,99,false)}},k8:(c,t)=>{if(t>W('g1','workout')-.15)workout(c,t)}},e:[['ph8',T8,'up'],['bt8',T8+.05,'slap'],['myth',L('g1')-.1,'left'],['k8',W('g1','mostly')-.05,'draw'],['td',W('g1','thumb')-.1,'slap']]}]},
 ev:(L,W)=>[['tick',L('b1')-.1],['tick',W('g1','workout')]],
 caps:{h1:'When your phone|hits ten percent,|you probably close|every app you\'ve|got open to save it.',c1:'Leave an app,|and your phone|freezes it in place,|like pausing a game.',d1:'Google\'s Android|Open Source Project|says frozen apps|save battery,|and pop back fast.',e1:'Swipe one away,|and the phone must|load it again|from scratch.',e2:'That restart works|the processor harder.',f1:'Apple Support says|to close an app only|if it stops responding.',g1:'So all that app closing|was mostly a workout|for your thumb.'}};
