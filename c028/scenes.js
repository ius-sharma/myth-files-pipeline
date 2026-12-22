function grid(c,t){const g0=W('d1','a hundred')-.05,g1=W('d1','Labradors');
 for(let i=0;i<105;i++){const o=(i*37)%105,p=t-(g0+(g1-g0)*o/105);if(p<0)continue;const x=78+(i%15)*66,y=570+Math.floor(i/15)*76,s=ob(p/.16),k=Math.floor(t*6)+i;
  c.save();c.translate(x,y);c.rotate((rnd(i)-.5)*.3+(rnd(k)-.5)*.04);c.scale(s*.92,s*.92);c.drawImage(I.tiny,-40,-38);c.restore()}}
function race(c,t){const t0=T.r1.t+.75;if(t<t0)return;const w0=W('r1','thirty'),x=92,u=29.4;
 const v=t<w0-1?0:t<w0-.55?7*eo((t-w0+1)/.35):t<w0-.12?7:7+23*eo((t-w0+.12)/.42),d=cl((t-t0)/.25);
 c.textBaseline='alphabetic';c.textAlign='left';c.fillStyle='#17161a';c.font="38px 'Archivo Black'";c.fillText('DOG',x,1160);c.fillText('HUMAN',x,1280);
 c.fillRect(x,1174,u*d,54);c.font='54px Anton';c.fillText('1',x+u+14,1221);
 c.fillStyle='#e0261c';c.fillRect(x,1294,u*v,76);c.strokeStyle='#f5f1e8';c.lineWidth=4;for(let i=1;i<v-.2;i++){c.beginPath();c.moveTo(x+u*i,1294);c.lineTo(x+u*i,1294+(i%5?17:32));c.stroke()}
 const n=Math.round(v);if(v>0){c.font='62px Anton';if(v>12){c.fillStyle='#e0261c';c.fillRect(x+u*v-86,1294,86,76);c.fillStyle='#f5f1e8';c.textAlign='right';c.fillText(n,x+u*v-14,1356)}else{c.fillStyle='#17161a';c.fillText(n,x+u*v+14,1356)}}
 if(t>w0-.6){c.fillStyle='#17161a';c.fillRect(x+u*7-4,1262,9,112);c.textAlign='left';c.font="34px 'Archivo Black'";c.fillText('MYTH SAYS 7',x+u*7+18,1282)}}
var CASE={tiny:1,
scenes:(L,W)=>([
 {bg:'bg1',t:-1,e:[['x7',-1,'drop'],['lab',-1,'up'],['floor',-1,'up'],['h1',-1,'left'],['h2',-1,'right'],['m1',W('h2','math'),'draw'],['m2',W('h2','math')+.22,'drawr'],['wrong',W('h2','wrong'),'slap']]},
 {bg:'bg2',t:L('p1')-.2,d:'l',e:[['corgi',L('p1')-.02,'up'],['six',L('p1')+.1,'left'],['stache',W('p1','hit'),'drop'],['pub',W('p1','puberty')-.05,'slap'],['eq',W('p2','seven')-.1,'drop',L('p3')],['half',W('p2','three'),'right'],['blocks',W('p2','old')-.1,'up'],['nope',L('p3')+.38,'slap']]},
 {bg:'bg3',t:L('d1')-.2,d:'u',e:[['dna',W('d1','DNA')-.15,'left'],['helix',W('d1','DNA'),'draw'],['labs',W('d1','five')-.1,'slap']],pre:grid},
 {bg:'bg4',t:L('r1')-.2,d:'l',e:[['n30',W('r1','thirty'),'drop'],['corgi',L('r1')-.02,'up'],['tie',W('r1','closer'),'drop'],['one',L('r1')+.1,'left'],['aged',W('r1','closer')+.1,'right'],['card',L('r1')+.35,'up'],['src1',L('r1')+.6,'left']],on:{card:race}},
 {bg:'bg5',t:L('s1')-.2,d:'u',e:[['slow',L('s1')+.05,'left'],['down',W('s1','down'),'slap'],['b0',W('s2','fifteen'),'left'],['b1',L('s3'),'left'],['b2',W('s4','five')-.12,'left'],['b3',W('s4','five')+.2,'left'],['gsd',L('s1')+.25,'up'],['src2',L('s2')+.2,'left'],['flat',W('s5','flat')-.1,'drop'],['fm1',W('s5','seven')+.05,'draw'],['fm2',W('s5','seven')+.22,'drawr']]},
 {bg:'bg6',t:L('z1')-.2,d:'l',e:[['size',L('z1')+.05,'left'],['gbig',W('z1','Big')-.1,'left'],['lbig',W('z1','sooner')-.25,'slap'],['csmall',W('z1','small')-.35,'right'],['lsm',W('z1','ones')-.05,'slap'],['src3',W('z1','Big')+.4,'left']]},
 {bg:'bg7',t:L('e1')-.2,d:'u',e:[['n30',W('e2','thirty')-.05,'drop'],['corgi',L('e1')-.02,'up'],['tie',L('e2')+.1,'drop'],['oneb',W('e1','one')-.05,'left'],['bas',W('e2','thirty')+.05,'slap'],['sock',W('e3','eating'),'drop'],['ate',W('e3','socks')-.1,'slap']]}]),
ev:(L,W)=>[['grid',W('d1','a hundred')-.05],['race',W('r1','thirty')-1]],
caps:{p1:'At six months old,|many dogs|already hit puberty.',p2:"Times seven,|that's a three-and-|a-half-year-old human.",p3:'Yeah...|no.',d1:'So scientists|checked the DNA of|a hundred and five|Labradors.',r1:'A one-year-old dog|was closer to a|thirty-year-old human.',s1:'Then the aging|slows down.',s2:'A rough guide|from vets says|fifteen human years|for year one,',s3:'nine for year two,',s4:'then about|five a year.',s5:'Two different|estimates.|Neither one is|a flat seven.',z1:'Size matters too.|Big dogs become|seniors sooner|than small ones.',e1:'So your|one-year-old puppy?',e2:'Basically thirty.',e3:'And still|eating socks.'}};
