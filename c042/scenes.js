function atA(n,x,y,r=0,k=1,a=1){const m=M[n];c.save();c.globalAlpha=a;c.translate(x,y);c.rotate(r);c.scale(k,k);c.drawImage(I[n],-m[2]/2,-m[3]/2);c.restore()}
function vib(x,y,col='#17161a',r0=150){return (c,t)=>{c.save();c.strokeStyle=col;c.lineWidth=9;c.lineCap='round';for(let i=0;i<3;i++){const q=(t*1.4+i/3)%1,r=r0+q*120;c.globalAlpha=(1-q)*.8;
 c.beginPath();c.arc(x,y,r,-2.6,-2.0);c.stroke();c.beginPath();c.arc(x,y,r,-1.1,-.5);c.stroke()}c.restore()}}
function shake(n,amp=4){return (c,t)=>{const m=M[n];atA(n,m[0]+m[2]/2+Math.sin(t*55)*amp,m[1]+m[3]/2+Math.cos(t*47)*amp*.6)}}
function pat(c,t){const m=M.hd1;atA('hd1',m[0]+m[2]/2+Math.sin(t*3)*40,m[1]+m[3]/2+Math.abs(Math.sin(t*3))*-30,-.4)}
function pat8(c,t){const a=W0('f1','Sometimes')-.2;if(t>a)return;const m=M.hd8;atA('hd8',m[0]+m[2]/2+Math.sin(t*3)*40,m[1]+m[3]/2+Math.abs(Math.sin(t*3))*-30,-.4)}
function cat8(c,t){const a=W0('f1','Sometimes')-.2,n=t>a?'ct8b':'ct8',m=M[n],dy=(1980-m[1])*(1-ob((t-T8)/.4));c.save();c.translate(0,dy);c.drawImage(I[n],m[0]+Math.sin(t*55)*3,m[1]);c.restore()}
function sweat(c,t){for(let i=0;i<3;i++){const q=((t*1.2)+i/3)%1;c.save();c.globalAlpha=1-q;c.fillStyle='#8ecae6';c.strokeStyle='#f5f1e8';c.lineWidth=5;const x=[400,690,720][i],y=640+q*160;c.beginPath();c.moveTo(x,y-30);c.quadraticCurveTo(x+22,y+5,x,y+16);c.quadraticCurveTo(x-22,y+5,x,y-30);c.fill();c.stroke();c.restore()}}
function notes(c,t){for(let i=0;i<4;i++){const q=((t-T6)*.5+i/4)%1;atA(i%2?'n2':'n1',540+i*60+Math.sin(t*3+i)*40,900-q*520,Math.sin(t*2+i)*.3,.7,1-q)}}
function look(c,t){const a=L0('e2');const ks=[W0('e2','ears'),W0('e2','eyes'),W0('e2','body')];let i=0;ks.forEach((k,j)=>{if(t>k-.15)i=j});const ys=[600,700,880],xs=[260,430,560];
 if(t<a)return;const p=cl((t-ks[i]+.15)/.3);atA('mg',xs[i],ys[i],-.3+Math.sin(t*4)*.05,.9)}
function mew(c,t){const a=W0('f1','thank')-.2,b=W0('f1','Sometimes')-.2;if(t>a&&t<b)atA('ty',M.ty[0]+M.ty[2]/2,M.ty[1]+M.ty[3]/2,Math.sin(t*6)*.03);if(t>=b){const s=1+.3*(1-ob((t-b)/.25));atA('hp',M.hp[0]+M.hp[2]/2+Math.sin(t*30)*3,M.hp[1]+M.hp[3]/2,0,s)}}
let W0,L0,T6,T8;
var CASE={scenes:(L,W)=>{W0=W;L0=L;T6=W('e1','and purring');T8=L('f1')-.25;return [
 {bg:'bg1',t:-1,on:{ct1:(c,t)=>{vib(420,870)(c,t);pat(c,t)}},e:[['lp1',-1,'up'],['ct1',-1,'up'],['h1',-1,'left'],['pr',-1,'slap']]},
 {bg:'bg2',t:L('b1')-.2,d:'l',on:{ct2:vib(360,860,'#14213d')},e:[['vs',L('b1')-.15,'slap'],['vt',L('b1')-.15,'up'],['ct2',L('b1')-.1,'drop'],['at',W('b1','vet')-.15,'left']]},
 {bg:'bg3',t:L('c1')-.2,d:'u',on:{k2:vib(660,960,'#17161a',110)},e:[['mm',L('c1')-.15,'up'],['k1',W('c1','purr')-.2,'up'],['k2',W('c1','purr')-.05,'up'],['ks',L('c1')-.05,'slap'],['ok',W('c1','mum')-.15,'slap']]},
 {bg:'bg4',t:L('d1')-.2,d:'l',on:{ct4:sweat},e:[['cr',L('d1')-.15,'drop'],['ct4',L('d1')-.05,'slap'],['src1',W('d1','Scientific')-.05,'left'],['ll',W('d1','Lyons')-.15,'left'],['ss',W('d1','stressed')-.1,'slap'],['av',W('d3','vet')-.1,'slap'],['bd4',W('d3','healing')-.2,'slap'],['hl',W('d3','healing')-.1,'slap']]},
 {bg:'bg5',t:L('d2')-.2,d:'u',on:{ct5:vib(400,810,'#f5f1e8')},e:[['ct5',L('d2')-.15,'up'],['src2',L('d2')-.05,'left'],['bd',W('e1','pain')-.15,'slap'],['ip',W('e1','purr')-.1,'left']]},
 {bg:'bg6',t:W('e1','and purring')-.1,d:'l',on:{ps:notes},e:[['so',W('e1','soothe')-.15,'left'],['ct6',W('e1','and purring'),'drop'],['ps',W('e1','humming')-.3,'up'],['hm',W('e1','humming')-.1,'slap']]},
 {bg:'bg7',t:L('e2')-.2,d:'u',on:{t3:look},e:[['c7',L('e2')-.15,'up'],['e1',W('e2','ears')-.1,'slap'],['t1',W('e2','ears')+.1,'draw'],['e2',W('e2','eyes')-.1,'slap'],['t2',W('e2','eyes')+.1,'draw'],['e3',W('e2','body')-.1,'slap'],['t3',W('e2','body')+.1,'draw'],['mt',W('e2','body')+.35,'left']]},
 {bg:'bg8',t:L('f1')-.25,d:'u',on:{lp8:(c,t)=>{cat8(c,t);pat8(c,t)},k8:mew},e:[['lp8',L('f1')-.25,'up'],['myth',L('f1')-.15,'left'],['k8',W('f1','always')-.05,'draw']]}]},
 ev:(L,W)=>[['tick',L('b1')-.1],['tick',W('f1','Sometimes')]],
 caps:{h1:'If your cat purrs|on your lap, you|probably think that|rumble means it\'s|totally happy.',c1:'Kittens purr|while they nurse,|to tell their mum|they\'re okay.',d1:'In Scientific American,|UC Davis cat expert|Leslie Lyons says|grown cats also purr|when they\'re stressed,',d3:'like on the vet\'s table,|or while healing|from an injury.',d2:'Cats Protection agrees.',e1:'A cat in pain|can purr too, and purring|may even help it|soothe itself, like you|humming when you\'re nervous.',e2:'So check its ears,|eyes and body.',f1:'A purr isn\'t always|a thank you. Sometimes|it\'s a cat asking|for help.'}};
