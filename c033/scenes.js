function lap(c,t){const m=M.cat1,b=Math.abs(Math.sin(t*6))*14;c.save();c.translate(m[0]+m[2]/2,m[1]+m[3]/2+b);c.rotate(Math.sin(t*6)*.012);c.drawImage(I.cat1,-m[2]/2,-m[3]/2);c.restore()}
function sniff(c,t){const m=M.cat8,a=L8(),p=t-a;if(p<0)return;const b=Math.sin(p*3)*6;c.save();c.translate(m[0]+m[2]/2,m[1]+m[3]/2+b);c.drawImage(I.cat8,-m[2]/2,-m[3]/2);c.restore()}
let L8=()=>0;
function snip(c,t){const a=W('c1','breaks')-.25;if(t<a)return;const p=t-a,m=M.sc,x=Math.min(1,p/.35)*0,o=p<.9?Math.abs(Math.sin(p*14))*.22:0;
 c.save();c.translate(m[0]+m[2]/2+x,m[1]+m[3]/2);c.rotate(o);c.drawImage(I.sc,-m[2]/2,-m[3]/2);c.restore()}
function race(c,t){const a=T.c3.t+.2,b=W('c3','lactase');if(t<T.c2.t)return;const q=eo(cl((t-a)/(b-a)));
 c.textBaseline='alphabetic';c.textAlign='left';c.fillStyle='#17161a';c.font="46px 'Archivo Black'";c.fillText('LACTASE IN ITS BELLY',110,925);
 const rows=[['KITTEN','#3f9a78',1,1],['GROWN CAT','#e0261c',1-.82*q,0]];rows.forEach(([n,col,v],i)=>{const y=965+i*130;c.font='62px Anton';c.fillStyle='#17161a';c.fillText(n,110,y+64);
  c.strokeStyle='#17161a';c.lineWidth=6;c.strokeRect(430,y,540,80);c.fillStyle=col;c.fillRect(433,y+3,534*v,74)});
 if(q>.95){c.font='46px Anton';c.fillStyle='#e0261c';c.textAlign='right';c.fillText('LESS AND LESS',970,1240)}}
function pour(c,t){const a=T.d1.t-.1;if(t<a)return;const p=t-a;c.fillStyle='#fffdf6';c.strokeStyle='#f5f1e8';
 for(let i=0;i<9;i++){const y=640+((p*520+i*60)%200);c.beginPath();c.arc(420+(y-640)*.45,y,14,0,7);c.fill()}}
function wob(c,t){const m=M.bub;c.save();c.translate(m[0]+m[2]/2,m[1]+m[3]/2);const k=1+Math.sin(t*9)*.04;c.scale(k,k);c.drawImage(I.bub,-m[2]/2,-m[3]/2);c.restore()}
var CASE={scenes:(l,w)=>{const L=l;L8=()=>l('f1')-.25;return [
 {bg:'bg1',t:-1,on:{sau1:lap},e:[['sau1',-1,'up'],['h1',-1,'left'],['yum',W('h1','probably')-.1,'slap']]},
 {bg:'bg2',t:L('b1')-.2,d:'l',e:[['most',L('b1')+.02,'left'],['catb',L('b1')+.1,'up'],['cant',W('b1','can')-.05,'slap'],['dig',W('b1','digest')-.05,'slap']]},
 {bg:'bg3',t:L('c1')-.2,d:'u',on:{sc:snip},e:[['kit',L('c1')+.02,'left'],['mum',L('c1')+.1,'up'],['kitn',W('c1','kitten')-.1,'drop'],['lac',W('c1','lactase')-.05,'slap'],
   ['ch1',W('c1','enzyme')-.1,'up',W('c1','down')+.05],['sc',W('c1','breaks')-.25,'right'],['ch2',W('c1','down')+.05,'drop']]},
 {bg:'bg4',t:L('c2')-.2,d:'l',on:{meter:race},e:[['wean',L('c2')+.02,'slap'],['kib',W('c3','solid')-.1,'drop'],['cat4',W('c3','solid')+.1,'left'],['meter',L('c3')+.05,'up']]},
 {bg:'bg5',t:L('d1')-.2,d:'u',on:{cart:pour,bub:wob},e:[['cart',L('d1')-.1,'left',L('d2')+.1],['sau5',L('d1')+.15,'up',L('d2')+.1],['und',W('d1','digested')-.1,'slap'],
   ['bel',L('d2')-.05,'up'],['ch5',L('d2')+.1,'drop'],['bub',W('d2','PDSA')-.1,'drop'],['src1',W('d2','PDSA')-.1,'left'],['pain',W('d2','tummy')-.05,'slap'],['vom',W('d2','vomiting')-.05,'slap'],['dia',W('d2','diarrhoea')-.05,'slap'],['lit',W('d2','diarrhoea')+.25,'right']]},
 {bg:'bg6',t:L('e1')-.2,d:'l',e:[['cat6',L('e1')-.1,'up'],['fat',W('e1','fat')-.1,'drop'],['fatt',W('e1','fat'),'slap'],['tasty',W('e1','tastes')-.05,'slap']]},
 {bg:'bg7',t:L('e2')-.2,d:'u',on:{cat7:(c,t)=>{}},e:[['water',L('e2')-.1,'up'],['cat7',L('e2')+.05,'left'],['src2',L('e2')+.1,'left'],['wt',W('e2','says')-.1,'left'],['need',W('e2','water')-.05,'slap']]},
 {bg:'bg8',t:L('f1')-.25,d:'u',on:{sau8:sniff},e:[['sau8',L('f1')-.25,'up',W('f1','Pour')+.1],['myth',L('f1')-.1,'slap'],['k1',W('f1','milk')-.1,'draw'],['k2',W('f1','milk')+.1,'drawr'],['cer',W('f1','Pour'),'drop'],['yours',W('f1','cereal')-.1,'slap']]}]},
 ev:(L,W)=>[['tick',W('c1','breaks')],['tick',W('c1','breaks')+.25],['race',L('c3')+.2],['thud',W('d2','diarrhoea')]],
 caps:{h1:'If your cat comes|running for a|saucer of milk,|you think it\'s|the perfect treat.',c1:'As a kitten,|it makes plenty of|lactase, the enzyme|that breaks down|the sugar in Mum\'s milk.',c3:'By a few months old|it\'s on solid food,|and it makes|less and less lactase.',d1:'So the sugar in|cow\'s milk doesn\'t get|digested properly,',d2:'and vets at|Britain\'s PDSA warn|of tummy pain,|vomiting and diarrhoea.',e1:'It still begs,|because the fat in milk|tastes great.',e2:'Cats Protection,|a British cat charity,|says the one drink|it needs is water.',f1:'So that saucer|of milk? Pour it on|your own cereal.'}};
