function at(n,dx,dy,r=0,k=1){const m=M[n];c.save();c.translate(m[0]+m[2]/2+dx,m[1]+m[3]/2+dy);c.rotate(r);c.scale(k,k);c.drawImage(I[n],-m[2]/2,-m[3]/2);c.restore()}
function chew(n){return (c,t)=>{const b=Math.sin(t*9);at(n,0,8+b*10,b*.04)}}
function wagdog(n){return (c,t)=>{at(n,0,Math.sin(t*6)*5,Math.sin(t*6)*.05)}}
function race(c,t){const a=W0('c1','fewer')-.2;if(t<a)return;const p=eo((t-a)/1.1);c.save();c.lineWidth=6;c.strokeStyle='#f5f1e8';
 c.fillStyle='#e0261c';c.fillRect(470,1118,520*p,60);c.strokeRect(470,1118,520*p,60);
 const q=eo((t-a-.5)/1);c.fillStyle='#17161a';c.fillRect(560,1238,40*q,60);c.strokeRect(560,1238,40*q,60);c.restore()}
function tick(c,t){const a=L0.c1+.3;c.save();c.strokeStyle='#e0261c';c.lineWidth=12;c.lineCap='round';
 for(let i=0;i<5;i++){const s=a+i*.5;if(t<s)continue;const p=eo((t-s)/.25),x=325,y=455+i*70;c.beginPath();c.moveTo(x,y);c.lineTo(x+14*p,y+16*p);c.lineTo(x+14*p+26*p,y-18*p);c.stroke()}c.restore()}
function bob(c,t){const a=L0.c2;const p=t-a,y=-Math.abs(Math.sin(p*7))*40*Math.max(0,1-p/2.5);at('bk',0,y,Math.sin(p*7)*.04*Math.max(0,1-p/2.5));
 c.save();c.fillStyle='#17161a';for(let i=0;i<3;i++){const ang=t*3+i*2.1,x=560+Math.cos(ang)*120,yy=560+Math.sin(ang*1.3)*40;c.beginPath();c.ellipse(x,yy,9,6,0,0,7);c.fill()}c.restore()}
function sway(c,t){const r=Math.sin(t*2.2)*.06;at('bl',0,0,r);}
function wolf(c,t){const b=Math.sin(t*8);at('wh',0,6+b*8,b*.04);const a=W0('d2','taste')-.2;if(t>a){const p=eo((t-a)/.4);c.save();c.globalAlpha=p;c.fillStyle='#ff6f8f';c.beginPath();c.ellipse(905,1150,22,30*p,0,0,7);c.fill();c.restore()}}
function mist(c,t){const a=L0.e1;if(t<a)return;c.save();c.fillStyle='#ffffff';for(let i=0;i<10;i++){const q=((t-a)*1.4+i*.1)%1,x=430+q*260+Math.sin(i*5)*20,y=560-q*70+Math.sin(i*3)*40;c.globalAlpha=(1-q)*.8;c.beginPath();c.arc(x,y,8+q*16,0,7);c.fill()}c.restore()}
function pulse(c,t){const k=1+Math.max(0,Math.sin(t*6))*.05;at('vt',0,0,0,k)}
let L0,W0;
var CASE={scenes:(L,W)=>{L0={c1:L('c1'),c2:L('c2')};W0=W;return [
 {bg:'bg1',t:-1,on:{bd1:chew('hd1')},e:[['tf1',-1,'up'],['bd1',-1,'up'],['h1',-1,'left'],['q1',W('h1','tummy')-.1,'slap'],['ch',.4,'left']]},
 {bg:'bg2',t:L('b1')-.2,d:'l',pre:wagdog('hd2'),e:[['ok',W('b1','sick')-.15,'draw'],['ns',W('b1','most')-.1,'left']]},
 {bg:'bg3',t:L('c1')-.2,d:'u',on:{cl3:tick,r2:race},e:[['cl3',L('c1')-.15,'up'],['sv',W('c1','survey')-.1,'slap'],['src1',W('c1','Davis')-.1,'left'],['r1',W('c1','fewer')-.25,'left'],['r2',W('c1','fewer')-.2,'left'],['lt',W('c1','ten')-.1,'slap']]},
 {bg:'bg4',t:L('c2')-.2,d:'l',pre:bob,on:{bd4:chew('hd4')},e:[['bd4',L('c2')-.15,'drop'],['nt',W('c2','throw')-.1,'slap'],['me',W('c2','afterwards')-.1,'slap']]},
 {bg:'bg5',t:L('d1')-.2,d:'u',pre:sway,e:[['src2',W('d1','American')-.1,'left'],['vb',W('d1','grass')-.1,'slap'],['k1',W('d1','poor')-.05,'draw'],['pw',W('d1','vomit')-.15,'slap']]},
 {bg:'bg6',t:L('d2')-.2,d:'l',on:{wb:wolf},e:[['mo',L('d2')-.15,'drop'],['pl',L('d2')-.1,'up'],['wb',L('d2')-.1,'drop'],['wt',W('d2','Wolves')-.05,'slap'],['yum',W('d2','taste')-.1,'slap']]},
 {bg:'bg7',t:L('e1')-.2,d:'u',on:{spr:mist},e:[['spr',L('e1')-.15,'drop'],['sl',W('e1','sprayed')-.1,'left'],['kx1',W('e1','lawns')-.15,'draw'],['kx2',W('e1','lawns'),'drawr'],['vt',W('e1','vet')-.15,'slap'],['sk',W('e1','sick')-.15,'left'],['src3',W('e1','vet'),'left']]},
 {bg:'bg8',t:L('f1')-.25,d:'u',on:{bd8:chew('hd8')},e:[['tf8',L('f1')-.25,'up'],['bd8',L('f1')-.25,'up'],['myth',L('f1')-.15,'left'],['k3',W('f1','fine')-.05,'draw'],['bw',W('f1','grass')-.2,'drop'],['gs',W('f1','salad')-.1,'slap']]}]},
 ev:(L,W)=>[['tick',L('b1')-.1],['tick',W('c1','ten')]],
 caps:{h1:'If your dog|chews grass in the yard,|you probably think|its tummy hurts and|it wants to throw up.',c1:'In a UC Davis survey,|fewer than one in ten|owners saw their dog|look ill first.',c2:'And most dogs didn\'t|throw up afterwards.',d1:'The American Kennel Club|says grass is a poor way|to make a dog vomit.',d2:'Wolves eat plants too,|and lots of dogs|just like the taste.',e1:'Keep it off sprayed lawns,|and see a vet|if it seems sick.',f1:'Otherwise, your dog\'s fine.|It\'s just having|a grass salad.'}};
