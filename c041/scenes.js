function atA(n,x,y,r=0,k=1,a=1){const m=M[n];c.save();c.globalAlpha=a;c.translate(x,y);c.rotate(r);c.scale(k,k);c.drawImage(I[n],-m[2]/2,-m[3]/2);c.restore()}
function water(c,t,x0=640,x1=920,y0=360,y1=1400){c.save();c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=9;c.lineCap='round';for(let i=0;i<14;i++){const x=x0+(x1-x0)*rnd(i+.4),q=(t*1.6+rnd(i))%1,y=y0+(y1-y0)*q;c.globalAlpha=.85-.5*q;c.beginPath();c.moveTo(x-q*60,y);c.lineTo(x-q*60-8,y+46);c.stroke()}c.restore()}
function spin(n,x,y,k=1){return (c,t)=>atA(n,x,y,t*1.8,k*(1+.04*Math.sin(t*5)))}
function walk(c,t){const a=W0('b1','leaving')-.3,p=cl((t-a)/2.2);const x=600+340*p,y=1050+Math.abs(Math.sin(t*9))*-18;atA('sc2',x,y,Math.sin(t*9)*.08,1)}
function falls(c,t){const a=W0('c1','lets')-.1;if(t<a)return;const p=cl((t-a)/1.1);atA('fs',800+30*Math.sin(p*6),620+380*eo(p),p*1.2,1.2,1-.3*p)}
function rain(c,t){const a=T4;for(let i=0;i<9;i++){const q=((t-a)*.55+rnd(i*3.1))%1;if(t<a+rnd(i)*.4)continue;atA('fs',90+i*110+30*Math.sin(t*2+i),260+q*1050,q*3+i,.8,.9)}}
function suds(c,t){for(let i=0;i<7;i++){const q=((t-T5)*.4+rnd(i*2.3))%1;atA('bb',620+i*55+20*Math.sin(t*3+i),1000-q*700,0,.5+rnd(i)*.8,1-q)}
 const a=W0('d1','loose')-.3;if(t<a)return;for(let i=0;i<4;i++){const p=cl((t-a-i*.15)/1.1);atA('fs',380+i*90,760+500*eo(p),.3+p*2,1,1-.4*p)}}
function plop(c,t){const a=W0('e1','once')-.35;if(t<a)return;const p=cl((t-a)/.45);atA('cl7',540,420+580*ob(p),p*2+(t-a),1)}
function ride(c,t){const a=W0('f1','ride')-.4;const p=cl((t-a)/1.6);atA('bt8',150+330*eo(p),1250-260*eo(p),-.6+.5*p+Math.sin(t*6)*.05);if(t>a)atA('cl8',150+330*eo(p),1090-260*eo(p),t*2,.55)}
let W0,T4,T5;
var CASE={scenes:(L,W)=>{W0=W;T4=L('c2')-.2;T5=L('d1')-.2;return [
 {bg:'bg1',t:-1,on:{dr1:spin('cl1',540,960),sh1:(c,t)=>water(c,t)},e:[['sh1',-1,'up'],['dr1',-1,'up'],['h1',-1,'left'],['ev',W('h1','every')-.1,'slap']]},
 {bg:'bg2',t:L('b1')-.2,d:'l',on:{st2:walk},e:[['st2',L('b1')-.15,'drop'],['lv',W('b1','leaving')-.1,'left']]},
 {bg:'bg3',t:L('c1')-.2,d:'u',on:{l3:falls},e:[['sp3',L('c1')-.15,'up'],['g1',L('c1')-.05,'up'],['l1',W('c1','grows')-.1,'slap'],['g2',W('c1','rests')-.2,'up'],['l2',W('c1','rests')-.1,'slap'],['l3',W('c1','lets')-.1,'slap']]},
 {bg:'bg4',t:L('c2')-.2,d:'l',pre:rain,e:[['dm',W('c2','American')-.05,'left'],['ys',W('c2','shed')-.1,'slap'],['dz',W('c2','dozens')-.1,'slap'],['ed',W('c2','every')-.1,'left']]},
 {bg:'bg5',t:L('d1')-.2,d:'u',on:{bt:suds},e:[['hd',L('d1')-.15,'up'],['tg',W('d1','tangled')-.1,'slap'],['bt',W('d1','shampoo')-.15,'drop'],['rl',W('d1','loose')-.1,'slap']]},
 {bg:'bg6',t:L('d2')-.2,d:'l',e:[['wb',L('d2')-.1,'left'],['src',W('d2','Cleveland')-.05,'left'],['cs',W('d2','washing')-.2,'slap'],['k6',W('d2','only')-.1,'draw'],['fr',W('d2','frees')-.1,'slap'],['rh',W('d2','resting')-.1,'left']]},
 {bg:'bg7',t:L('e1')-.2,d:'u',on:{dr7:plop},e:[['cd',L('e1')-.15,'drop'],['x1',W('e1','skip')+.1,'draw'],['x2',W('e1','few')+.05,'draw'],['x3',W('e1','washes')+.05,'draw'],['dr7',W('e1','days')-.3,'up'],['dy',W('e1','days')-.1,'left'],['sc7',W('e2','Scarier')-.1,'slap']]},
 {bg:'bg8',t:L('f1')-.25,d:'u',on:{dr8:spin('cl8',540,960),sh8:(c,t)=>water(c,t),k8:ride},e:[['sh8',L('f1')-.25,'up'],['dr8',L('f1')-.2,'up'],['myth',L('f1')-.15,'left'],['k8',W('f1','steal')-.05,'draw'],['fride',W('f1','ride')-.05,'slap']]}]},
 ev:(L,W)=>[['tick',L('b1')-.1],['tick',W('f1','ride')]],
 caps:{h1:'If you find a clump|of hair in the|shower drain, you|probably blame washing|it every day.',c1:'Every hair grows,|rests, then lets go.',c2:'The American Academy|of Dermatology says|you shed dozens|of them every day.',d1:'Most stay tangled|in your hair until|shampoo rinses|them loose.',d2:'Cleveland Clinic\'s|Wilma Bergfeld says|washing only frees hairs|that were already resting,',e1:'so skip a few washes|and you\'ll see days of hair|fall out at once.',f1:'So your shampoo|didn\'t steal that hair.|It just gave it a ride|to the drain.'}};
