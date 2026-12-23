function walk(c,t,t0){const m=M.man1,p=Math.max(0,t-t0),x=-70+22*p,y=Math.abs(Math.sin(p*3.2))*-14,r=Math.sin(p*3.2)*.025;c.save();c.translate(m[0]+m[2]/2+x,m[1]+m[3]/2+y);c.rotate(r);c.drawImage(I.man1,-m[2]/2,-m[3]/2);c.restore()}
function meter(c,t){const a=T.b1.t+.55,b=W('b1','awake')+.1;if(t<a)return;const x=120,w=840,q=cl((t-a)/(b-a)),v=.38*eo(q);
 c.textBaseline='alphabetic';c.textAlign='left';c.fillStyle='#17161a';c.font="40px 'Archivo Black'";c.fillText('HOW AWAKE?',x,1292);
 c.strokeStyle='#17161a';c.lineWidth=6;c.strokeRect(x,1310,w,62);c.fillStyle='#ffcf24';c.fillRect(x+3,1313,(w-6)*v,56);
 c.fillStyle='#17161a';c.font='44px Anton';c.textAlign='right';c.fillText('FULLY',x+w-14,1358);
 if(q>.9){c.textAlign='right';c.fillStyle='#e0261c';c.fillText('JUST ENOUGH TO WALK',x+w,1292)}}
var CASE={scenes:(L,W)=>[
 {bg:'bg1',t:-1,on:{floor:(c,t)=>walk(c,t,0)},e:[['stars',-1,'up'],['moon',-1,'up'],['floor',-1,'up'],['h1',-1,'left'],['z1',.35,'drop'],['t3',W('h1','three'),'slap'],['heart',L('h2')-.05,'drop'],['h2',W('h2','stop'),'slap']]},
 {bg:'bg2',t:L('b1')-.2,d:'l',on:{meter:meter},e:[['pa',L('b1')+.02,'left'],['brain',L('b1')+.12,'up'],['aw',W('b1','partly'),'slap'],['sl',W('b1','awake'),'slap'],['z2',W('b1','awake')+.25,'drop'],['meter',L('b1')+.4,'up']]},
 {bg:'bg3',t:L('c1')-.2,d:'u',e:[['wk',L('c1')+.02,'left'],['man3',L('c1')+.15,'up',L('c2')+.05],['q1',W('c1','confused'),'drop',L('c2')],['cs',W('c1','confused')+.1,'slap',L('c2')],['q2',W('c1','scared'),'drop',L('c2')],
   ['man4',L('c2')+.15,'up'],['grab',W('c2','grab')-.1,'left',W('c2','swing')],['wh',W('c2','swing')-.05,'draw'],['fist',W('c2','swing')-.05,'drop'],['sw',W('c2','swing')+.05,'slap']]},
 {bg:'bg4',t:L('d1')-.2,d:'l',e:[['gd',L('d1')+.02,'left'],['man5',L('d1')+.2,'left'],['src',L('d1')+.5,'left'],['gent',W('d1','gently'),'slap'],['bed',W('d1','Sleep'),'right'],['path',W('d1','take'),'draw']]},
 {bg:'bg5',t:L('e1')-.2,d:'u',e:[['sun',L('e1'),'drop'],['am',L('e1')+.05,'left'],['bed2',L('e1')+.15,'up'],['sleeper',L('e1')+.25,'up'],['blk',L('e1')+.3,'up'],['bub',W('e1','remember')-.35,'drop'],['bq',W('e1','remember')-.15,'slap'],['mem',W('e1','remember'),'slap']]},
 {bg:'bg6',t:L('e2')-.2,d:'l',on:{floor:(c,t)=>walk(c,t,L('e2')-.6)},e:[['stars',L('e2')-.2,'up'],['moon',L('e2')-.2,'up'],['floor',L('e2')-.2,'up'],['never',L('e2')+.05,'slap'],['k1',W('e2','hurt')-.1,'draw'],['k2',W('e2','hurt')+.1,'drawr'],['heart2',W('e2','hurt'),'drop'],['safe',W('e2','hurt')+.2,'slap'],['face',W('e3','face'),'slap'],['fist2',W('e3','swinging'),'drop']]}],
 ev:(L,W)=>[['tick',W('h1','three')],['tick',W('h1','three')+.15],['race',L('b1')+.45],['thud',W('c2','swing')+.05],['grid',W('e1','remember')-.35]],
 caps:{h1:'If your roommate Sam|starts sleepwalking|at three a.m.,|you\'ve probably heard|you must never wake him.',h2:'They say the shock|could stop his heart.',c1:'So if you wake him|suddenly, he\'s confused|and maybe scared,',c2:'and if you grab him,|he might swing at you.',d1:'That\'s why the NHS|and the Sleep Foundation say,|take his arm gently|and walk him back to bed.',e2:'Waking him|won\'t hurt him.',e3:'Just keep your face|out of swinging range.'}};
