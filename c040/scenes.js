function atA(n,x,y,r=0,k=1){const m=M[n];c.save();c.translate(x,y);c.rotate(r);c.scale(k,k);c.drawImage(I[n],-m[2]/2,-m[3]/2);c.restore()}
function sip(n){return (c,t)=>{const p=(Math.sin(t*2.4)+1)/2;atA(n,690-40*p,940-60*p,-.15-.55*p);steam(c,t,690-40*p,840-80*p)}}
function steam(c,t,x,y){c.save();c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=10;c.lineCap='round';for(let i=0;i<3;i++){const a=(t*.8+i*.33)%1;c.globalAlpha=1-a;c.beginPath();const bx=x-30+i*30,by=y-a*120;c.moveTo(bx,by);c.bezierCurveTo(bx+20,by-30,bx-20,by-50,bx,by-80);c.stroke()}c.restore()}
function arrow(c,t){const a=W0('h1','stunt')-.3;if(t<a)return;const p=eo((t-a)/.5);c.save();c.fillStyle='#e0261c';c.strokeStyle='#f5f1e8';c.lineWidth=6;const y=640+120*p;
 c.beginPath();c.moveTo(280,y);c.lineTo(350,y-40);c.lineTo(350,y+40);c.closePath();c.fill();c.stroke();c.fillRect(350,y-12,90,24);c.restore()}
function coins(c,t){const a=W0('c2','rich')-.3;if(t<a)return;for(let i=0;i<7;i++){const q=cl((t-a-i*.12)/.9),x=180+i*120,y=300+q*1000+Math.sin(i)*40;if(q<=0||q>=1)continue;atA('cn',x,y,i+t*2,.9)}}
function crack(c,t){const a=W0('d1','weak');if(t<a)return;const p=eo((t-a)/.3);c.save();c.strokeStyle='#17161a';c.lineWidth=9;c.lineJoin='round';c.beginPath();c.moveTo(520,500);c.lineTo(520+20*p,540*1);c.lineTo(500+10*p,580);c.lineTo(530+15*p,620);c.stroke();c.restore()}
function race(c,t){const a=W0('d1','less')-.4;if(t<a)return;const p=eo((t-a)/1);c.save();c.lineWidth=6;c.strokeStyle='#f5f1e8';
 c.fillStyle='#ffffff';c.fillRect(560,930,330*p,56);c.strokeRect(560,930,330*p,56);c.fillStyle='#17161a';c.fillRect(560,1070,140*p,56);c.strokeRect(560,1070,140*p,56);c.restore()}
function race2(c,t){const a=W0('d2','genes')-.2;if(t<a)return;const p=eo((t-a)/1);c.save();c.lineWidth=6;c.strokeStyle='#f5f1e8';
 c.fillStyle='#ffcf24';c.fillRect(330,1190,600*p,56);c.strokeRect(330,1190,600*p,56);
 const b=W0('d2','barely')-.2;if(t>b){const q=eo((t-b)/.6);c.fillStyle='#e0261c';c.fillRect(400,1300,24*q,56);c.strokeRect(400,1300,24*q,56)}c.restore()}
function blink(c,t){const k=Math.floor(t*3)%2,dy=(1980-M.fc[1])*(1-ob((t-T7)/.4));atA('fc',M.fc[0]+M.fc[2]/2+(k?3:-3),M.fc[1]+M.fc[3]/2+dy,0)}
function loopkid(c,t){const a=W0('f1','up')-.2;const n=t>a?'kd8b':'kd8';const m=M[n],dy=(1980-m[1])*(1-ob((t-T8)/.4));c.save();c.translate(0,dy);c.drawImage(I[n],m[0],m[1]+(t>a?Math.sin(t*40)*4:0));if(t<a)sip('mg8')(c,t);else atA('mg8',820,1000,0);c.restore()}
let W0,T7,T8;
var CASE={scenes:(L,W)=>{W0=W;T7=L('e1')-.2;T8=L('f1')-.25;return [
 {bg:'bg1',t:-1,on:{kd1:sip('mg1'),ru1:arrow},e:[['ru1',-1,'up'],['kd1',-1,'up'],['h1',-1,'left'],['st',W('h1','stunt')-.1,'slap']]},
 {bg:'bg2',t:L('b1')-.2,d:'l',e:[['ad',L('b1')-.15,'drop'],['adt',W('b1','ad')-.15,'slap'],['sa',W('b1','warning')-.1,'left']]},
 {bg:'bg3',t:L('c1')-.2,d:'u',e:[['bx',L('c1')-.15,'drop'],['hy',W('c1','hundred')-.1,'slap'],['cw',W('c1','Post')-.15,'slap'],['sub',W('c1','substitute')-.1,'left']]},
 {bg:'bg4',t:L('c2')-.2,d:'l',on:{rich:coins},e:[['ad4',L('c2')-.15,'drop'],['kd4',L('c2')-.05,'up'],['mg4',L('c2')+.1,'slap'],['qq',W('c2','coffee')-.1,'left'],['rich',W('c2','rich')-.1,'slap']]},
 {bg:'bg5',t:L('d1')-.2,d:'u',on:{bn:crack,r2:race},e:[['bn',L('d1')-.15,'drop'],['wb',W('d1','weak')-.1,'slap'],['src1',W('d1','Harvard')-.1,'left'],['mk',W('d1','milk')-.6,'right'],['r1',W('d1','less')-.45,'left'],['r2',W('d1','less')-.4,'left'],['lm',W('d1','milk')-.1,'slap']]},
 {bg:'bg6',t:L('d2')-.2,d:'l',on:{g2:race2},e:[['dn',L('d2')-.15,'up'],['ru6',L('d2')-.05,'drop'],['gd',W('d2','genes')-.1,'slap'],['g1',W('d2','genes')-.2,'left'],['g2',W('d2','Cleveland')-.1,'left'],['src2',W('d2','Cleveland')-.1,'left']]},
 {bg:'bg7',t:L('e1')-.2,d:'u',pre:blink,e:[['mo',L('e1')-.15,'drop'],['bd',L('e1')-.1,'up'],['mg7',W('e1','sleep')-.1,'slap'],['zz',W('e1','sleep')-.1,'slap'],['sl',W('e1','bedtime')-.15,'slap']]},
 {bg:'bg8',t:L('f1')-.25,d:'u',pre:loopkid,e:[['ru8',L('f1')-.25,'up'],['myth',L('f1')-.15,'left'],['k3',W('f1','short')-.05,'draw'],['wa',W('f1','up')-.05,'slap']]}]},
 ev:(L,W)=>[['tick',L('b1')-.1],['tick',W('f1','up')]],
 caps:{h1:'If you sneak a sip|of your parents\' coffee,|someone probably|warns you it\'ll|stunt your growth.',c1:'Over a hundred years ago,|C. W. Post sold|a coffee substitute|called Postum.',c2:'His ads said coffee|held kids back,|and he got rich|bashing it.',d1:'Old studies tied coffee|to weak bones, but|Harvard Health says|those drinkers just|drank less milk.',d2:'Your height mostly|comes from your genes.|Cleveland Clinic says|caffeine barely|touches it.',e1:'It can still mess up|a kid\'s sleep, so|skip it at bedtime.',f1:'Coffee won\'t keep you short.|It\'ll just keep you up.'}};
