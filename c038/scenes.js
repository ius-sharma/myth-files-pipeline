function at(n,dx,dy,r=0,k=1){const m=M[n];c.save();c.translate(dx,dy);c.rotate(r);c.scale(k,k);c.drawImage(I[n],-m[2]/2,-m[3]/2);c.restore()}
function num(t,x,y,s,col){c.save();c.font=s+'px Anton';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=s*.16;c.strokeStyle='#f5f1e8';c.strokeText(t,x,y);c.fillStyle=col;c.fillText(t,x,y);c.restore()}
function stroke1(c,t){const f=1.7,p=((t+1)*f)%1,k=Math.floor((t+1)*f),n=Math.min(100,89+k),y=430+700*eo(p/.8),x=560+Math.sin(p*Math.PI)*60;
 at('br1',x,y,-.25+Math.sin(t*3)*.05);num(String(n),880,620,n==100?190:150,n==100?'#e0261c':'#17161a')}
function lerp(a,b,p){return [a[0]+(b[0]-a[0])*p,a[1]+(b[1]-a[1])*p]}
function scrub(c,t){if(t<L0.b1)return;const p=((t-L0.b1)*1.4)%1,q=lerp([300,300],[620,1240],eo(p));at('br2',q[0]+60,q[1],-1.05);
 c.save();c.strokeStyle='#5a3a24';c.lineWidth=8;c.lineCap='round';for(let i=0;i<6;i++){const a=(t*1.3+i*.17)%1,x=420+i*40+Math.sin(i*7)*30,y=700+a*700;c.globalAlpha=1-a;c.beginPath();c.moveTo(x,y);c.lineTo(x+18,y+30);c.stroke()}c.restore()}
function oil(c,t){const a=L0.c2+.2;if(t<a)return;const p=cl((t-a)/2.4);
 c.save();c.fillStyle='#ffd23f';c.strokeStyle='#f5f1e8';c.lineWidth=5;for(let i=0;i<5;i++){const q=cl(p*1.4-i*.1),y=690-q*430,x=540+Math.sin(y/60)*12;c.beginPath();c.arc(x,y,16,0,7);c.fill();c.stroke()}c.restore();
 const bp=((t-a)*1.1)%1;at('br3',600,700-bp*480,-1.57)}
function scrape(c,t){if(t<L0.d1)return;const p=(t-L0.d1)*3,s=Math.sin(p*Math.PI),q=lerp([160,260],[620,1000],.45+.25*s);at('br4',q[0]+80,q[1],-.5);
 const sp=W0('d2','split')-.1;if(t>sp){const k=eo((t-sp)/.3);c.save();c.strokeStyle='#5a3a24';c.lineWidth=14;c.lineCap='round';c.beginPath();c.moveTo(640,1150);c.lineTo(640-40*k,1150+70*k);c.moveTo(640,1150);c.lineTo(640+40*k,1150+70*k);c.stroke();c.restore()}}
function thin(c,t){const a=W0('d3','thin')-.6,p=eo((t-a)/1.2),mf=M.hf,mt=M.ht;c.save();c.globalAlpha=1-p;c.drawImage(I.hf,mf[0],mf[1]);c.globalAlpha=1;c.drawImage(I.ht,mt[0],mt[1]);c.restore()}
function rain(c,t){c.save();c.fillStyle='#bfe9ff';for(let i=0;i<14;i++){const a=(t*1.2+i*.137)%1,x=440+(i*53)%240,y=380+a*820;c.globalAlpha=1-a*.6;c.beginPath();c.ellipse(x,y,7,14,0,0,7);c.fill()}c.restore();
 const g=W0('e1','gentle')-.2;if(t>g){const p=eo((t-g)/2.2);at('cb',470+p*80,560+p*560,.25)}}
function race(c,t){const a=W0('f1','needs')-.2;if(t<a)return;const p=eo((t-a)/1.2);c.save();c.fillStyle='#e0261c';c.fillRect(330,1012,620*p,70);c.fillStyle='#ffcf24';c.fillRect(330,1132,90*p,70);c.strokeStyle='#f5f1e8';c.lineWidth=6;c.strokeRect(330,1012,620*p,70);c.strokeRect(330,1132,90*p,70);c.restore()}
function done(c,t){const a=L0.f2,dn=W0('f2','down')-.2;let x,y,r,n;
 if(t<dn){const p=((t-a)*1.7)%1,k=Math.floor(Math.max(0,t-a)*1.7);y=430+700*eo(p/.8);x=560+Math.sin(p*Math.PI)*60;r=-.25;n=Math.min(2,k+1)}
 else{const p=ob((t-dn)/.45);x=560+(790-560)*p;y=1130+(1345-1130)*p-Math.sin(p*Math.PI)*200;r=-.25+(1.57+.25)*p;n=2}
 at('br8',x,y,r);num(String(n),880,620,170,'#17161a')}
let L0,W0;
var CASE={scenes:(L,W)=>{L0={b1:L('b1'),c2:L('c2'),d1:L('d1'),f2:L('f2')};W0=W;return [
 {bg:'bg1',t:-1,on:{hd1:stroke1},e:[['hd1',-1,'up'],['h1',-1,'left']]},
 {bg:'bg2',t:L('b1')-.2,d:'l',on:{st2:scrub},e:[['st2',L('b1')-.15,'drop'],['wd',W('b1','wear')-.1,'slap']]},
 {bg:'bg3',t:L('c1')-.2,d:'u',on:{st3:oil},e:[['fo',L('c1')-.15,'up'],['st3',L('c1')-.05,'drop'],['no',W('c1','oil')-.1,'slap'],['fw',W('c2','few')-.1,'slap'],['re',W('c2','roots')-.1,'left']]},
 {bg:'bg4',t:L('d1')-.2,d:'l',on:{st4:scrape},e:[['st4b',L('d1')-.15,'drop',W('d2','snap')-.05],['st4',L('d1')-.15,'drop'],['fr',W('d1','friction')-.1,'slap'],['sp',W('d2','split')-.1,'slap'],['sn',W('d2','snap')-.1,'slap']]},
 {bg:'bg5',t:L('d3')-.2,d:'u',on:{th:thin},e:[['th',L('d3')-.15,'drop'],['src1',W('d3','dermatologist')-.1,'left'],['tn',W('d3','thin')-.1,'slap']]},
 {bg:'bg6',t:L('e1')-.2,d:'l',on:{st6:rain},e:[['sh',L('e1')-.15,'drop'],['st6',L('e1')-.05,'drop'],['ww',W('e1','weaker')-.1,'slap'],['gg',W('e1','gentle')-.1,'slap']]},
 {bg:'bg7',t:L('f1')-.2,d:'u',on:{bfew:race},e:[['n100',L('f1')-.1,'slap'],['nv',W('f1','never')-.1,'left'],['k1',W('f1','hundred')-.1,'draw'],['k2',W('f1','strokes')-.1,'drawr'],['b100',W('f1','needs')-.2,'left'],['bfew',W('f1','needs')-.15,'left'],['src2',W('f1','American')-.1,'left']]},
 {bg:'bg8',t:L('f2')-.25,d:'u',on:{tb:done},e:[['hd8',L('f2')-.25,'up'],['tb',L('f2')-.2,'up'],['myth',L('f2')-.15,'left'],['k3',W('f2','style')-.1,'draw'],['dn',W('f2','style')+.1,'slap']]}]},
 ev:(L,W)=>[['tick',L('b1')-.1],['tick',W('d2','snap')]],
 caps:{h1:'If you were told to|brush your hair|a hundred times|before bed, you probably|still count the strokes.',c2:'A few gentle strokes|carry it from the roots|down to the ends,|and that part\'s true.',d2:'The bristles tug|and scrape, until|the ends split and|the strands snap.',d3:'Over time, New York|dermatologist|Jody Levine says,|it can even|thin your hair.',e1:'Wet hair\'s weaker still,|so go gentle|after a shower.',f1:'The American Academy|of Dermatology says|hair never needs|a hundred strokes.',f2:'Brush it to style it.|Then put the brush down.'}};
