function spAt(n,x,y,r=0,k=1){const m=M[n];c.save();c.translate(x,y);c.rotate(r);c.scale(k,k);c.drawImage(I[n],m[0],m[1]);c.restore()}
function thread(x,y0,y1){c.save();c.strokeStyle='#fbf7ee';c.lineWidth=4;c.beginPath();c.moveTo(x,y0);c.lineTo(x,y1);c.stroke();c.restore()}
function dangle(n,up){return (c,t)=>{let y=760+Math.sin(t*1.7)*55;if(up){const a=W('g2','glad')-.2;if(t>a)y-=1100*Math.pow(cl((t-a)/.9),2)}
 thread(592,-40,y-40);spAt(n,592,y,Math.sin(t*2.3)*.12)}}
function shake(c,t){const a=T.b1.t-.2;if(t<a)return;const p=t-a,j=p>.35?1:0,x=(rnd(Math.floor(t*24))-.5)*26*j,y=(rnd(Math.floor(t*24)+.5)-.5)*18*j;
 const m=M.sp2,q=ob(p/.4);c.save();c.translate(m[0]+m[2]/2+x,m[1]+m[3]/2+y+ (1-q)*900);c.drawImage(I.sp2,-m[2]/2,-m[3]/2);c.restore()}
function body(c,t){const a=T.c1.t-.2;if(t<a)return;const p=t-a,q=ob(p/.4),hb=Math.pow(Math.max(0,Math.sin(t*7.5)),8)*.13,lb=Math.sin(t*2.6)*.07;
 let m=M.hrt;c.save();c.translate(m[0]+m[2]/2,m[1]+m[3]/2+(1-q)*1200);c.scale(1+hb,1+hb);c.drawImage(I.hrt,-m[2]/2,-m[3]/2);c.restore();
 m=M.lng;const b=W('c1','chest')-.2;if(t<b)return;const q2=ob((t-b)/.4);c.save();c.translate(m[0]+m[2]/2,m[1]+m[3]/2+(1-q2)*1200);c.scale(1+lb*.6,1+lb);c.drawImage(I.lng,-m[2]/2,-m[3]/2);c.restore()}
function rings(c,t){const a=W('c2','vibrations')-.2,d=W('c2','danger')-.05;let x=540,y=760;
 if(t>a){c.save();c.strokeStyle='#ffcf24';for(let i=0;i<4;i++){const p=((t-a)*.9+i/4)%1;c.globalAlpha=1-p;c.lineWidth=14;c.beginPath();c.arc(540,1180,60+p*620,Math.PI*1.05,Math.PI*1.95);c.stroke()}c.restore()}
 if(t>d){const p=cl((t-d)/1.1);x+=p*p*900;y-=p*p*500}spAt('sp4',x,y,t>d?.6:Math.sin(t*20)*(t>a?.05:0))}
function crawl(c,t){const a=T.e1.t-.2,w=W('e1','wake')-.1;const awake=t>w;if(t<a)return;const m=M.fc0,sl=(1-ob((t-a)/.4))*1300;c.drawImage(I[awake?'fc1':'fc0'],m[0],m[1]+sl);
 if(t<a+.3)return;let p=cl((t-a-.3)/(w-a-.3)),x=200+p*560,y=905-Math.sin(p*Math.PI)*50,r=1.2+Math.sin(t*18)*.12;
 if(awake){const f=t-w;x+=f*900;y-=f*300+(-f*f*600);r=f*8}if(x>1200)return;spAt('sp6',x,y,r)}
function race(c,t){const a=W('g1','number')-.1;if(t<a)return;const p=eo((t-a)/1.2);c.save();
 c.fillStyle='#ffcf24';c.fillRect(300,1158,620*p,74);c.fillStyle='#e0261c';c.fillRect(300,1268,14*p,74);
 c.font='70px Anton';c.textBaseline='middle';c.fillStyle='#fbf7ee';c.fillText('8',320+620*p-(p>.1?62:0),1198);
 if(t>W('g1','zero')-.1){c.fillText('0, MOST LIKELY',340,1308)}c.restore()}
var CASE={scenes:(L,W)=>[
 {bg:'bg1',t:-1,on:{slp1:dangle('sp1',false)},e:[['st1',-1,'up'],['moon1',-1,'up'],['slp1',-1,'up'],['zz',-1,'left'],['h1',-1,'left']]},
 {bg:'bg2',t:L('b1')-.2,d:'l',pre:shake,e:[['eq',W('b1','earthquake')-.1,'slap'],['quake',W('b1','earthquake'),'draw']]},
 {bg:'bg3',t:L('c1')-.2,d:'u',pre:body,e:[['l1',W('c1','thumps')-.1,'slap'],['l2',W('c1','rises')-.1,'slap'],['snore',W('c1','snore')-.1,'drop']]},
 {bg:'bg4',t:L('c2')-.2,d:'l',on:{web:rings},e:[['web',L('c2')-.15,'up'],['vib',W('c2','vibrations')-.1,'left'],['dng',W('c2','danger')-.1,'slap']]},
 {bg:'bg5',t:L('d1')-.2,d:'u',e:[['bed',L('d1')-.1,'up'],['nob',W('d1','hunt')-.1,'left'],['plate',L('d2')-.1,'drop'],['sp5',L('d2')+.05,'drop'],['notc',W('d2','catch')-.1,'slap']]},
 {bg:'bg6',t:L('e1')-.2,d:'l',pre:crawl,e:[['tic',W('e1','tickle')-.1,'left'],['awk',W('e1','wake')-.05,'slap'],['src1',W('e1','Scientific')-.1,'left']]},
 {bg:'bg7',t:L('f1')-.2,d:'u',e:[['fld',L('f1')-.1,'up'],['cs',W('f1','recorded')-.15,'left'],['src2',L('f1')+.1,'left'],['zero',W('f1','case')-.05,'drop']]},
 {bg:'bg8',t:L('g1')-.25,d:'u',on:{slp8:dangle('sp8',true),rr:race},e:[['st8',L('g1')-.25,'up'],['moon8',L('g1')-.25,'up'],['slp8',L('g1')-.25,'up'],['myth',L('g1')-.1,'slap'],['k1',W('g1','real')-.1,'draw'],['k2',W('g1','number')-.1,'drawr'],['rm',W('g1','number')-.2,'left'],['rr',W('g1','number')-.15,'left'],['glad',W('g2','glad')-.1,'slap']]}],
 ev:(L,W)=>[['tick',W('g1','zero')],['thud',W('b1','earthquake')]],
 caps:{h1:'If you sleep with|your mouth open,|you\'ve probably heard|that you swallow|eight spiders a year.',c2:'Spiders feel the world|through vibrations,|so all that shaking|screams danger,|keep away.',e1:'And if one crawled|across your face,|the tickle would|likely wake you,|spider experts told|Scientific American.',f1:'Rod Crawford, the spider|expert at the Burke Museum,|says there\'s no|recorded case of it,|anywhere.',g1:'So the real number|you swallow is|most likely zero.',g2:'The spiders are glad too.'}};
