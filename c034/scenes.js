function breathe(n){return (c,t)=>{const m=M[n],k=1+Math.max(0,Math.sin(t*4))*.025,h=Math.max(0,Math.sin(t*1.3-1))>.97?-30:0;c.save();c.translate(m[0]+m[2]/2,m[1]+m[3]+h);c.scale(1/k,k);c.drawImage(I[n],-m[2]/2,-m[3]);c.restore()}}
function glide(c,t){const m=M.lens,p=t-T.b1.t,x=Math.sin(p*1.6)*60,y=Math.cos(p*1.3)*40;c.save();c.translate(x,y);c.drawImage(I.lens,m[0],m[1]);c.restore()}
function bob(n,i){return (c,t)=>{const m=M[n],y=Math.sin(t*3+i)*12,r=Math.sin(t*2+i)*.15;c.save();c.translate(m[0]+m[2]/2,m[1]+m[3]/2+y);c.rotate(r);c.drawImage(I[n],-m[2]/2,-m[3]/2);c.restore()}}
function sneak(c,t){const a=W('c3','scrape')-.3,m=M.v4;if(t<a)return;const q=eo(cl((t-a)/1.2)),x=-160*(1-q),y=-260*(1-q),k=1-.55*cl((t-a-1.3)/.6);if(k<=.05)return;
 c.save();c.translate(m[0]+m[2]/2+x,m[1]+m[3]/2+y);c.rotate(t*2);c.scale(k,k);c.drawImage(I.v4,-m[2]/2,-m[3]/2);c.restore()}
function crownfall(c,t){const a=W('f1','prince')-.35,m=M.crown;if(t<a)return;const p=t-a,y=p<.3?-300*(1-eo(p/.3)):0,fl=p>.9?Math.min(1,(p-.9)/.5):0;
 c.save();c.translate(m[0]+m[2]/2+fl*200,m[1]+m[3]/2+y+fl*520);c.rotate(fl*1.4);c.globalAlpha=1-fl*.2;c.drawImage(I.crown,-m[2]/2,-m[3]/2);c.restore()}
var CASE={scenes:(L,W)=>[
 {bg:'bg1',t:-1,on:{palm1:breathe('toad1')},e:[['gr1',-1,'up'],['palm1',-1,'up'],['h1',-1,'left'],['sg',W('h1','warned')-.1,'drop']]},
 {bg:'bg2',t:L('b1')-.2,d:'l',on:{patch:glide},e:[['patch',L('b1')-.1,'up'],['notw',W('b1','warts')-.05,'slap']]},
 {bg:'bg3',t:L('c0')-.2,d:'u',e:[['gl',L('c0')+.02,'slap'],['toad3',L('c0')-.1,'up',W('c1','ooze')-.1],['dang',W('c1','danger')-.1,'slap'],['toad3b',W('c1','ooze')-.1,'drop'],['irr',W('c1','irritate')-.05,'slap']]},
 {bg:'bg4',t:L('c2')-.2,d:'l',on:{v1:bob('v1',0),v2:bob('v2',2),v3:bob('v3',4),fing:sneak},e:[['real',L('c2')+.02,'left'],['v1',W('c3','virus')-.3,'drop',W('c3','scrape')-.3],['v2',W('c3','virus')-.15,'drop',W('c3','scrape')-.3],['v3',W('c3','virus'),'drop',W('c3','scrape')-.3],['hv',W('c3','human')-.05,'slap'],
   ['fing',W('c3','scrape')-.3,'left'],['tow',W('c3','towel')-.15,'right'],['src1',W('c3','Mayo')-.1,'left']]},
 {bg:'bg5',t:L('d1')-.2,d:'u',on:{toad5:breathe('toad5')},e:[['toad5',L('d1')-.1,'up'],['none',W('d1','spread')-.05,'slap'],['src2',W('d1','American')-.05,'left'],['cant',W('d1','catch')-.1,'left'],['lips',L('d2')-.05,'drop'],['kiss',W('d2','kiss')-.05,'slap']]},
 {bg:'bg6',t:L('e1')-.2,d:'l',on:{palm6:breathe('toad6')},e:[['gr6',L('e1')-.1,'up'],['palm6',L('e1'),'up',W('e1','back')],['soap',W('e1','wash')-.1,'drop'],['wash',W('e1','wash')-.05,'left']]},
 {bg:'bg7',t:L('f1')-.25,d:'u',on:{palm7:breathe('toad7'),k2:crownfall},e:[['gr7',L('f1')-.25,'up'],['palm7',L('f1')-.25,'up'],['myth',L('f1')-.1,'slap'],['k1',W('f1','expect')-.1,'draw'],['k2',W('f1','turn'),'drawr'],['prince',W('f1','prince')+.1,'slap']]}],
 ev:(L,W)=>[['thud',W('c1','ooze')-.1],['grid',W('c3','virus')-.3],['tick',W('f1','prince')+.55]],
 caps:{h1:'If you pick up a toad|in the garden, someone|has probably warned you|it\'ll give you warts.',c1:'When the toad|feels in danger,|they ooze a nasty liquid|that can irritate|your skin.',c3:'They come from|a human virus|that sneaks in through|a tiny scrape when|you touch someone\'s wart|or share their towel,|says the Mayo Clinic.',d1:'Toads don\'t spread it,|so dermatologists say|you can\'t catch|a wart from one.',e1:'So hold that toad|gently, put it back,|and wash your hands.',f1:'Just don\'t expect it|to turn into a prince.'}};
