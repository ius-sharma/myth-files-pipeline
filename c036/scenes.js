function at(n,dx,dy,r=0,k=1){const m=M[n];c.save();c.translate(m[0]+m[2]/2+dx,m[1]+m[3]/2+dy);c.rotate(r);c.scale(k,k);c.drawImage(I[n],-m[2]/2,-m[3]/2);c.restore()}
function pick(c,t){const y=Math.sin(t*2.2)*18-Math.max(0,Math.sin(t*1.1))*20,sl=(1-ob((t+1)/.5))*600;
 const m=M.halo1;c.save();c.translate(780,640+y);c.rotate(t*.6);c.scale(1+Math.sin(t*5)*.06,1+Math.sin(t*5)*.06);c.drawImage(I.halo1,m[0]-780,m[1]-640);c.restore();
 at('be1',sl,y,Math.sin(t*2)*.05);const h=M.hand1;c.save();c.translate(955+sl,640+y);c.drawImage(I.hand1,h[0],h[1]);c.restore()}
function paint(c,t){const a=T.b1.t+.1,b=W('b1','paint')+.2,p=cl((t-a)/(b-a)),m=M.be2;if(t<a-.3)return;
 c.save();c.beginPath();c.rect(m[0]-20,m[1]-20,m[2]+40,(m[3]+40)*p);c.clip();c.drawImage(I.be2,m[0],m[1]);c.restore();
 const r=M.rol,y=m[1]+m[3]*p-20,x=540+Math.sin(t*14)*40;c.save();c.translate(x,y);c.rotate(-.1);c.drawImage(I.rol,r[0],r[1]);c.restore()}
function wob(n,a){return (c,t)=>at(n,0,Math.sin(t*2.4)*10,Math.sin(t*1.8)*a)}
function tint(c,t){const a=W('c2','coat')-.2,b=W('c2','pigment')+.4,p=cl((t-a)/(b-a));if(p<=0)return;const m=M.eg4b;c.save();c.globalAlpha=p;c.drawImage(I.eg4b,m[0],m[1]);c.restore()}
function bars(c,t){const a=W('d2','nutrients')-.2;if(t<a)return;const p=eo((t-a)/1.4),w=600*p,q=Math.sin(t*9)*6*(1-p);c.save();
 c.fillStyle='#fbf7ee';c.fillRect(330,812,w+q,72);c.fillStyle='#9c6233';c.fillRect(330,932,w-q,72);c.strokeStyle='#17161a';c.lineWidth=6;c.strokeRect(330,812,w+q,72);c.strokeRect(330,932,w-q,72);
 if(p>.95){c.font='64px Anton';c.fillStyle='#17161a';c.textBaseline='middle';c.fillText('=',940,910)}c.restore()}
function scan(c,t){const a=W('f2','ears')-.3;if(t<a)return;const p=ob((t-a)/.5),m=M.lens8;c.save();c.translate((1-p)*700,(1-p)*-200+Math.sin(t*3)*8);c.drawImage(I.lens8,m[0],m[1]);c.restore()}
var CASE={scenes:(L,W)=>[
 {bg:'bg1',t:-1,on:{car1:pick},e:[['car1',-1,'up'],['h1',-1,'left']]},
 {bg:'bg2',t:L('b1')-.2,d:'l',on:{we2:paint},e:[['we2',L('b1')-.15,'up'],['pt',W('b1','coat')-.1,'slap']]},
 {bg:'bg3',t:L('c1')-.2,d:'u',pre:wob('we3',.06),e:[['st',L('c1')+.05,'left']]},
 {bg:'bg4',t:L('c2')-.2,d:'l',on:{eg4w:tint},e:[['hen4',L('c2')-.1,'left'],['eg4w',L('c2')+.1,'drop'],['gl',W('c2','gland')-.1,'slap'],['pg',W('c2','pigment')-.1,'left'],['src1',W('c2','Texas')-.1,'left']]},
 {bg:'bg5',t:L('c3')-.2,d:'u',e:[['hv',W('c3','open')-.15,'drop'],['wi',W('c3','white')-.15,'slap']]},
 {bg:'bg6',t:L('d1')-.2,d:'l',on:{bb:bars},e:[['ew',L('d1')-.1,'drop'],['eb',L('d1')+.05,'drop'],['fw',W('d1','same')-.1,'drop'],['fb',W('d1','same'),'drop'],['bw',W('d2','nutrients')-.3,'left'],['bb',W('d2','nutrients')-.25,'left'],['same',W('d2','different')-.1,'slap'],['src2',W('d2','Department')-.1,'left']]},
 {bg:'bg7',t:L('e1')-.25,d:'u',pre:wob('jk',.08),e:[['jt',W('e1','jacket')-.1,'slap'],['myth',L('e1')-.1,'left'],['k1',W('e1','not')-.1,'draw'],['k2',W('e1','egg')-.1,'drawr']]},
 {bg:'bg8',t:L('f1')-.25,d:'u',on:{hb:scan},e:[['car8',L('f1')-.25,'up'],['hw',L('f1')-.1,'left'],['hb',L('f1'),'right'],['src3',W('f1','Michigan')-.05,'left'],['ears',L('f2')-.1,'slap'],['wl',W('f3','earlobes')-.1,'slap'],['ww',W('f3','mean')-.1,'slap']]}],
 ev:(L,W)=>[['thud',W('c3','open')-.15],['tick',W('f3','mean')]],
 caps:{h1:'If you grab brown eggs|at the shop, you|probably think they\'re|healthier than|the white ones.',c2:'Then, in the hen\'s|shell gland, brown-egg|breeds coat it with|a brown pigment, say|scientists at Texas A&M.',c3:'Crack one open,|and the inside of|the shell is still white.',d2:'The US Department|of Agriculture says|the nutrients in white|and brown eggs aren\'t|really different.',f1:'Michigan State University|has a clue for|guessing the colour.',f3:'White earlobes usually|mean white eggs.'}};
