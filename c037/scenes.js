function rot(n,px,py,a,dx=0,dy=0){const m=M[n];c.save();c.translate(px+dx,py+dy);c.rotate(a);c.translate(-px,-py);c.drawImage(I[n],m[0],m[1]);c.restore()}
function at(n,dx,dy,r=0,k=1){const m=M[n];c.save();c.translate(m[0]+m[2]/2+dx,m[1]+m[3]/2+dy);c.rotate(r);c.scale(k,k);c.drawImage(I[n],-m[2]/2,-m[3]/2);c.restore()}
function wagger(n,px,py,t0,f,amp,base=0){return (c,t)=>{if(t<t0)return;rot(n,px,py,base+Math.sin(t*f)*amp)}}
function reach(n,t0,dir=1){return (c,t)=>{if(t<t0)return;const p=ob((t-t0)/.6);at(n,(1-p)*500*dir,-(1-p)*300+Math.sin(t*2)*14+p*30)}}
function side(c,t){const r=W('e2','right')-.1,l=W('e2','left')-.1;let b=0;if(t>r)b=.45;if(t>l)b=-.45;rot('t7',540,785,b+Math.sin(t*12)*.32)}
function wiggle(c,t){const a=Math.sin(t*9)*.05,dy=Math.abs(Math.sin(t*9))*-10;rot('t8',106,910,Math.sin(t*15)*.5,0,dy);rot('d8',400,1000,a,0,dy);if(t>T.f2.t-.2)pat(c,t)}
function pat(c,t){const p=ob((t-T.f2.t)/.5);at('arm8',(1-p)*400,-(1-p)*400+Math.abs(Math.sin(t*5))*28)}
var CASE={scenes:(L,W)=>[
 {bg:'bg1',t:-1,pre:wagger('t1',106,910,-9,16,.5),on:{d1:reach('arm1',-1)},e:[['d1',-1,'up'],['h1',-1,'left'],['ww1',.6,'slap']]},
 {bg:'bg2',t:L('b1')-.2,d:'l',pre:wagger('t2',181,856,L('b1'),9,.35),e:[['d2',L('b1')-.15,'drop'],['sm',L('b1')+.05,'slap'],['nv',W('b2','nerves')-.1,'slap'],['wn',W('b2','warning')-.1,'slap']]},
 {bg:'bg3',t:L('c2')-.2,d:'u',on:{d3:wagger('t3',350,1010,L('c2'),30,.03)},e:[['d3',L('c2')-.15,'drop'],['tk',W('c2','tucked')-.1,'slap'],['g3',W('c2','low')-.2,'left'],['p3',W('c2','low')+.1,'slap'],['src1',W('c2','American')-.1,'left']]},
 {bg:'bg4',t:L('c3')-.2,d:'l',pre:wagger('t4',313,958,L('c3'),3.2,.38),e:[['d4',L('c3')-.15,'drop'],['g4',L('c3')-.1,'left'],['p4',W('c3','slow')+.1,'slap'],['sl',W('c3','wag')-.1,'slap'],['q4',W('c3','unsure')-.1,'drop']]},
 {bg:'bg5',t:L('c4')-.2,d:'u',pre:wagger('t5',313,958,L('c4'),42,.07),e:[['d5',L('c4')-.15,'drop'],['g5',L('c4')-.1,'left'],['p5',W('c4','straight')+.1,'slap'],['bo',W('c4','back')-.1,'slap']]},
 {bg:'bg6',t:L('d1')-.2,d:'l',pre:wagger('t6',121,1016,L('d1'),14,.42),on:{d6:reach('arm6',W('d1','bite')-.4)},e:[['d6',L('d1')-.15,'drop'],['src2',W('d1','VCA')-.1,'left'],['mb',W('d1','bite')-.1,'slap']]},
 {bg:'bg7',t:L('e1')-.2,d:'u',on:{rd:side},e:[['rd',L('e1')-.15,'up'],['sd',L('e1'),'slap'],['src3',W('e2','study')-.1,'left'],['lr',W('e2','right')-.1,'slap'],['ow',W('e2','owners')-.1,'slap'],['hr',W('e2','owners')+.1,'drop'],['ll',W('e2','left')-.1,'slap'],['ag',W('e2','aggressive')-.1,'slap']]},
 {bg:'bg8',t:L('f2')-.25,d:'u',pre:wiggle,e:[['myth',L('f2')-.2,'left'],['k1',W('f2','whole')-.1,'draw'],['wg',W('f2','wiggly')-.1,'slap'],['rh',W('f2','real')-.1,'slap']]}],
 ev:(L,W)=>[['tick',W('e2','right')],['tick',W('e2','left')]],
 caps:{h1:'If your dog wags|its tail at a stranger,|you probably think|it\'s saying,|come and pet me.',b2:'It can also mean|nerves, or|even a warning.',c2:'A tail tucked low|between the legs|can mean fear, says|the American Kennel Club.',c3:'A slow, half-hearted|wag can mean|your dog\'s unsure.',c4:'And a tail held|straight up, wagging fast,|can be a warning|to back off.',d1:'Vets at VCA|Animal Hospitals say|a dog may bite you,|even mid-wag.',e2:'In one study, dogs|wagged more to the right|for their owners,|and more to the left|for an aggressive dog.',f2:'So read the whole dog.|A loose, wiggly body|is the real hello.'}};
