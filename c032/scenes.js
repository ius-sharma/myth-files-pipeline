function fall(c,t){const m=M.phone1,p=cl(t/1.1),y=-260*(1-eo(p)),r=(1-p)*.5+Math.sin(t*5)*.03;c.save();c.translate(m[0]+m[2]/2,m[1]+m[3]/2+y);c.rotate(r);c.drawImage(I.phone1,-m[2]/2,-m[3]/2);c.restore()}
function race(c,t){const a=T.c1.t+.5,b=W('c1','rice')+.2;if(t<a)return;const q=eo((t-a)/(b-a));
 c.textBaseline='alphabetic';c.textAlign='left';c.fillStyle='#17161a';c.font="44px 'Archivo Black'";c.fillText('HOW WET IT STAYED',110,975);
 const rows=[['AIR','#2457d6',.28],['RICE','#e0261c',.86]];rows.forEach(([n,col,v],i)=>{const y=1010+i*100;c.font='60px Anton';c.fillStyle='#17161a';c.fillText(n,110,y+58);
  c.strokeStyle='#17161a';c.lineWidth=6;c.strokeRect(290,y,660,70);c.fillStyle=col;c.fillRect(293,y+3,654*v*q,64)});
 if(q>.95){c.font='44px Anton';c.fillStyle='#e0261c';c.textAlign='right';c.fillText('DRIED SLOWEST',950,975)}}
function hand(c,t){const m=M.phone5,a=T.d1.t+.15;if(t<a||t>T.d2.t-.05)return;const p=t-a,y=Math.abs(Math.sin(p*7))*-28*(p<2.6?1:0);c.save();c.translate(m[0]+m[2]/2,m[1]+m[3]/2+y);c.drawImage(I.phone5,-m[2]/2,-m[3]/2);c.restore()}
function hands(c,t){const a=W('d3','thirty')-.3;if(t<a)return;const q=eo((t-a)/1.4);c.save();c.translate(540,1010);
 c.fillStyle='rgba(255,207,36,.85)';c.beginPath();c.moveTo(0,0);c.arc(0,0,160,-Math.PI/2,-Math.PI/2+Math.PI*q);c.closePath();c.fill();
 c.rotate(Math.PI*q);c.strokeStyle='#e0261c';c.lineWidth=12;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(0,-140);c.stroke();c.restore();
 c.fillStyle='#17161a';c.beginPath();c.arc(540,1010,14,0,7);c.fill()}
var CASE={scenes:(L,W)=>{return [
 {bg:'bg1',t:-1,on:{splash:fall},e:[['sink',-1,'up'],['bowl1',-1,'up'],['splash',-1,'up'],['h1',-1,'left'],['save',W('h1','rice')-.1,'slap']]},
 {bg:'bg2',t:L('b1')-.2,d:'l',e:[['test',L('b1')+.02,'left'],['pod',L('b1')+.25,'up'],['last',W('b1','last')-.05,'slap']]},
 {bg:'bg3',t:L('c1')-.2,d:'u',on:{meter:race},e:[['air',L('c1')+.02,'left'],['sp1',W('c1','sponge'),'drop'],['sw1',W('c1','air')-.05,'draw'],['ricet',W('c1','buried')-.1,'right'],['bowl3',W('c1','buried'),'up'],['sp2',W('c1','rice')-.1,'drop'],['meter',L('c1')+.35,'up']]},
 {bg:'bg4',t:L('c2')-.2,d:'l',e:[['inside',L('c2')+.02,'left'],['port',L('c2')+.15,'up'],['fly',W('c2','tiny'),'drop'],['dust',W('c2','inside')-.1,'drop'],['src1',W('c2','Apple')-.1,'left'],['spark',W('c2','damage'),'slap'],['dmg',W('c2','damage')+.1,'slap']]},
 {bg:'bg5',t:L('d1')-.2,d:'u',on:{tap:hand},e:[['tap',L('d1')+.02,'left'],['hand5',W('d1','hand')-.2,'left',L('d2')-.05],['dr5',W('d1','facing'),'drop',L('d2')-.05],
   ['win',L('d2')+.05,'right'],['towel',L('d2')+.1,'up'],['phone5b',W('d2','dry')-.1,'drop'],['sw5',W('d2','airflow')-.1,'draw'],['air2',W('d2','little'),'slap']]},
 {bg:'bg6',t:L('d3')-.2,d:'l',on:{clock:hands},e:[['nope',L('d3')+.02,'left'],['dryer',W('d3','hair')-.1,'drop',W('d3','thirty')-.45],['no1',W('d3','dryer'),'slap',W('d3','thirty')-.45],['bud',W('d3','cotton')-.1,'drop',W('d3','thirty')-.45],['no2',W('d3','port'),'slap',W('d3','thirty')-.45],
   ['clock',W('d3','wait')-.1,'up'],['plug',W('d3','charge')-.25,'left'],['m30',W('d3','thirty'),'slap'],['wait',W('d3','wait'),'slap'],['src2',W('d3','wait')+.2,'left']]},
 {bg:'bg7',t:L('e1')-.2,d:'u',e:[['sink7',L('e1')-.2,'up'],['phone7',L('e1')-.1,'drop',L('e2')+.05],['myth',L('e1')+.05,'slap'],['k1',W('e1','saving')-.05,'draw'],['k2',W('e1','phone'),'drawr'],['pot',L('e2')+.2,'drop'],['din',W('e2','dinner')-.05,'slap']]}]},
 ev:(L,W)=>[['thud',.95],['race',L('c1')+.5],['tick',W('d3','thirty')],['tick',W('d3','thirty')+.4],['tick',W('d3','thirty')+.8]],
 caps:{h1:'When your phone|falls in the sink,|your first move is|probably a bag of rice.',c1:'A wet sponge|left out in plain air|dried faster than|one buried in rice|for 24 hours.',c2:'Then tiny bits of rice|can get inside, and|Apple warns they can|damage your iPhone.',d1:'So Apple\'s advice|is simple.|Tap it against your hand|with the port facing down,',d3:'Don\'t grab a hair dryer,|don\'t poke a cotton bud|in the port, and wait|at least 30 minutes|before you charge it.',e1:'That bowl of rice|wasn\'t saving|your phone.',e2:'It was just|keeping dinner waiting.'}};
