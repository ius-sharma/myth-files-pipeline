// CASE #028 — Is 1 dog year really 7 human years? (Zack-style script, blueprint visuals)
import fs from 'fs';
import { x, W, LINE, RED, INK, cl, P, eo, eio, eb, lerp, rr, rng, blueprint, buildPhrases, captions, glowLine, stamp, shake, bigText, micro, tag, makeT, label } from '../lib.mjs';
const words = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url)));
export const DUR = 29.0;
const T = makeT(words), phrases = buildPhrases(words, 4);
const FUR = '#D9A066', FURD = '#A8703A', FURL = '#F0C994', NOSE = '#2A1E18', GREY = '#C9CED6', CAKE = '#F6E7D0', ICING = '#FF8FB1', FLAME = '#FFC94A', OK = '#7CFFB0', AMB = '#FFD36E', SKY = '#5CC8FF';
function scene(t, a0, a1, fn) { if (t < a0 - 0.2 || t > a1 + 0.2) return; x.save(); x.globalAlpha = (a0 <= 0 ? 1 : P(t, a0 - 0.2, a0 + 0.15)) * (1 - P(t, a1 - 0.15, a1 + 0.15)); fn(); x.restore(); }

// dog, side view facing right, standing; feet at y=0. o: wag, grey 0..1 (muzzle/face greying), hat, sit 0..1, bob, tongue
function dog(cx, cy, s, t, o = {}) { const { grey = 0, hat = 0, bob = 0, tongue = 0, lean = 0, a = 1, flip = false } = o; if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(flip ? -s : s, s); x.rotate(lean);
  const by = -150 + Math.sin(t * 6) * 3 * bob; const mix = (c1, c2, p) => { const h = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)); const A = h(c1), B = h(c2); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], p))).join(',')})`; };
  const fur = mix(FUR, '#B8AFA4', grey * 0.5), furd = mix(FURD, '#8E8780', grey * 0.5);
  // tail (wagging)
  const wag = Math.sin(t * 14) * 0.5; x.save(); x.translate(-150, by - 30); x.rotate(-0.9 + wag); x.strokeStyle = furd; x.lineWidth = 22; x.lineCap = 'round'; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(-30, -60, -10, -110); x.stroke(); x.restore();
  // back legs + front legs
  x.fillStyle = furd; for (const lx of [-120, -80]) { rr(lx, by + 20, 34, 130, 14); x.fill(); }
  x.fillStyle = fur; for (const lx of [70, 110]) { rr(lx, by + 20, 34, 130, 14); x.fill(); }
  x.fillStyle = furd; for (const lx of [-120, -80, 70, 110]) { rr(lx - 6, by + 140, 46, 20, 10); x.fill(); }
  // body
  x.fillStyle = fur; x.beginPath(); x.ellipse(0, by, 175, 85, 0, 0, 7); x.fill();
  x.fillStyle = FURL; x.beginPath(); x.ellipse(20, by + 40, 120, 38, 0, 0, Math.PI); x.fill();
  // neck + head
  x.fillStyle = fur; x.beginPath(); x.ellipse(140, by - 70, 60, 85, 0.4, 0, 7); x.fill();
  x.beginPath(); x.ellipse(185, by - 140, 82, 72, 0, 0, 7); x.fill();
  // snout (greys first)
  x.fillStyle = mix(FURL, GREY, grey); x.beginPath(); x.ellipse(255, by - 112, 62, 40, 0, 0, 7); x.fill();
  if (grey > 0) { x.save(); x.globalAlpha *= grey * 0.9; x.fillStyle = GREY; x.beginPath(); x.ellipse(200, by - 175, 40, 22, 0, 0, 7); x.fill(); const r = rng(5); for (let k = 0; k < 18; k++) { x.fillRect(160 + r() * 140, by - 190 + r() * 110, 3, 9); } x.restore(); }
  x.fillStyle = NOSE; x.beginPath(); x.ellipse(312, by - 124, 17, 13, 0, 0, 7); x.fill();
  x.strokeStyle = NOSE; x.lineWidth = 4; x.beginPath(); x.moveTo(300, by - 95); x.quadraticCurveTo(270, by - 82, 240, by - 92); x.stroke();
  if (tongue > 0) { x.fillStyle = '#FF7A90'; x.beginPath(); x.ellipse(265, by - 74 + 10 * tongue, 16, 22 * tongue, 0.2, 0, 7); x.fill(); }
  // eye (sleepier with grey)
  x.fillStyle = '#fff'; x.beginPath(); x.ellipse(205, by - 160, 14, 15 * (1 - 0.45 * grey), 0, 0, 7); x.fill(); x.fillStyle = NOSE; x.beginPath(); x.arc(208, by - 160, 8 * (1 - 0.3 * grey), 0, 7); x.fill();
  if (grey > 0.3) { x.strokeStyle = furd; x.lineWidth = 4; x.beginPath(); x.moveTo(188, by - 170); x.lineTo(224, by - 168); x.stroke(); }
  // ear
  x.fillStyle = furd; x.beginPath(); x.moveTo(150, by - 190); x.quadraticCurveTo(110, by - 150, 125, by - 80); x.quadraticCurveTo(160, by - 110, 175, by - 190); x.closePath(); x.fill();
  // party hat
  if (hat > 0) { x.save(); x.globalAlpha *= hat; x.translate(190, by - 205); x.rotate(0.25); x.fillStyle = SKY; x.beginPath(); x.moveTo(-40, 0); x.lineTo(40, 0); x.lineTo(0, -110); x.closePath(); x.fill(); x.fillStyle = '#fff'; for (let k = 0; k < 3; k++) { x.beginPath(); x.arc(-18 + k * 18, -18 - k * 28, 7, 0, 7); x.fill(); } x.fillStyle = AMB; x.beginPath(); x.arc(0, -114, 13, 0, 7); x.fill(); x.restore(); }
  x.restore(); }

// cake with candle label, flame flickers
function cake(cx, cy, s, t, label = '1', a = 1, lit = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s);
  x.fillStyle = '#E9EEF6'; x.beginPath(); x.ellipse(0, 0, 150, 26, 0, 0, 7); x.fill();
  x.fillStyle = CAKE; rr(-115, -120, 230, 115, 14); x.fill(); x.fillStyle = ICING; x.beginPath(); x.moveTo(-115, -100); for (let k = 0; k <= 10; k++) { const px = -115 + k * 23; x.quadraticCurveTo(px - 11, -60 - (k % 2) * 16, px, -100); } x.lineTo(115, -125); x.lineTo(-115, -125); x.closePath(); x.fill(); rr(-115, -128, 230, 30, 12); x.fill();
  x.fillStyle = '#fff'; x.font = '120px BC8'; x.textAlign = 'center'; x.strokeStyle = SKY; x.lineWidth = 10; x.strokeText(label, 0, -140); x.fillText(label, 0, -140);
  if (lit > 0) { const f = 1 + 0.18 * Math.sin(t * 23) + 0.1 * Math.sin(t * 37); x.save(); x.globalAlpha *= lit; x.fillStyle = FLAME; x.shadowColor = FLAME; x.shadowBlur = 30; x.beginPath(); x.ellipse(0, -265, 16, 30 * f, 0, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.ellipse(0, -258, 6, 12 * f, 0, 0, 7); x.fill(); x.restore(); }
  x.restore(); }

// blueprint kid (7-year-old) outline with a backpack
function kid(cx, cy, s, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s);
  glowLine(() => { x.beginPath(); x.arc(0, -330, 48, 0, 7); x.stroke(); rr(-55, -275, 110, 150, 26); x.stroke(); rr(-95, -265, 40, 110, 12); x.stroke();
    x.beginPath(); x.moveTo(-30, -125); x.lineTo(-34, 0); x.moveTo(30, -125); x.lineTo(34, 0); x.moveTo(55, -250); x.lineTo(85, -150); x.stroke(); }, 6, LINE);
  x.restore(); }

// little puppy (simple) for the litter
function pup(cx, cy, s, t, ph, a = 1) { dog(cx, cy, s, t + ph, { bob: 1, a, tongue: 0.6 }); }

// clock face; hand angle driven by phase
function clock(cx, cy, r, ang, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a;
  glowLine(() => { x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke(); for (let k = 0; k < 12; k++) { const an = k * Math.PI / 6; x.beginPath(); x.moveTo(cx + Math.cos(an) * r * 0.85, cy + Math.sin(an) * r * 0.85); x.lineTo(cx + Math.cos(an) * r * 0.97, cy + Math.sin(an) * r * 0.97); x.stroke(); } }, 6, LINE);
  x.strokeStyle = RED; x.lineWidth = 10; x.lineCap = 'round'; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(ang - Math.PI / 2) * r * 0.8, cy + Math.sin(ang - Math.PI / 2) * r * 0.8); x.stroke();
  x.fillStyle = RED; x.beginPath(); x.arc(cx, cy, 14, 0, 7); x.fill(); x.restore(); }

export function frame(t) {
  blueprint(t, 'CASE #028');
  const tBday = T('birthday'), tMost = T('most'), tSay = T('say'), t7 = T('7'), tBut = T('but'), tKid = T('kid'), tAny = T('anymore'),
    tBy = T('by'), t6 = T('6'), tMonths = T('months'), tLots = T('lots'), tPub = T('puberty'), tSome = T('some'), tPups = T('puppies'),
    tThen = T('then'), tClock = T('clock'), tSlows = T('slows'), tDown = T('down'), tSo1 = T('so'), tEach = T('each'), tBday2 = T('birthday', 2), tFew = T('few'), tYears = T('years'),
    tSize = T('size'), tSpeed = T('speed'), tBig = T('big'), tOld = T('old'), tSooner = T('sooner'), tSmall = T('small'), tOne = T('one'),
    tSo2 = T('so', 2), tTimes = T('times'), t7b = T('7', 2), tWrong = T('wrong'), tFirst2 = T('first', 2), tBday3 = T('birthday', 3);
  x.save(); shake(t, [tBut + 0.05, tWrong + 0.05], 10);

  // S1 (frame 1): the dog at its first-birthday cake, tail going; "7?" crowd bubbles, then a 7-year-old kid appears beside it
  scene(t, 0, tBut - 0.05, () => {
    const z = lerp(1.0, 1.06, eio(P(t, 0, tBut))); x.save(); x.translate(450, 1000); x.scale(z, z); x.translate(-450, -1000);
    dog(330, 1260, 1.15, t, { hat: 1, bob: 1, tongue: 0.6 + 0.4 * Math.sin(t * 5), lean: Math.sin(t * 3) * 0.02 });
    cake(700, 1290, 0.9, t, '1', 1 - P(t, t7 - 0.2, t7 + 0.1));
    x.restore();
    // speech bubbles from "most people"
    const bubbles = [[180, 640, tMost], [470, 590, tSay], [740, 660, tSay + 0.35]];
    bubbles.forEach(([bx, by, b0], i) => { const p = eb(P(t, b0 - 0.05, b0 + 0.25)); if (p <= 0) return; x.save(); x.translate(bx, by); x.scale(p, p); x.fillStyle = '#F6EEDB'; rr(-80, -55, 160, 100, 24); x.fill(); x.beginPath(); x.moveTo(-10, 44); x.lineTo(12, 80); x.lineTo(24, 44); x.closePath(); x.fill(); x.font = '64px BC8'; x.fillStyle = INK; x.textAlign = 'center'; x.fillText(i === 2 ? '7!' : '7?', 0, 20); x.restore(); });
    const ka = eo(P(t, t7 - 0.15, t7 + 0.25)); kid(745, 1290, 1.0, ka * 0.9); micro('7-YEAR-OLD?', 745, 1345, ka, AMB, 30);
    tag('MYTH: 1 DOG YEAR = 7 HUMAN YEARS', 60, 1374, 1);
  });

  // S2: "But your puppy isn't a kid anymore." — kid outline shatters, the dog grows up fast on a height ruler; big NOT A KID reveal
  scene(t, tBut - 0.15, tBy - 0.1, () => {
    const g = eio(P(t, tBut, tAny + 0.3));
    // ruler
    glowLine(() => { x.beginPath(); x.moveTo(120, 1330); x.lineTo(120, 640); x.stroke(); for (let k = 0; k <= 12; k++) { x.beginPath(); x.moveTo(120, 1330 - k * 57); x.lineTo(k % 3 ? 145 : 165, 1330 - k * 57); x.stroke(); } }, 3, LINE);
    dog(450, 1330, lerp(0.75, 1.25, g), t, { bob: 1, tongue: 0.5, hat: 1 - g });
    const hy = 1330 - lerp(0.75, 1.25, g) * 380; x.save(); x.setLineDash([12, 10]); x.strokeStyle = AMB; x.lineWidth = 3; x.beginPath(); x.moveTo(120, hy); x.lineTo(800, hy); x.stroke(); x.restore();
    // kid outline breaks apart
    const kb = P(t, tBut - 0.1, tKid + 0.1); if (kb < 1) { x.save(); x.translate(745, 1290); x.rotate(kb * 0.5); x.translate(-745, -1290); kid(745, 1290 + kb * 120, 1.0 - kb * 0.3, 0.9 * (1 - kb)); x.restore(); if (kb > 0.1) { x.save(); x.globalAlpha *= 1 - kb; x.strokeStyle = RED; x.lineWidth = 12; x.beginPath(); x.moveTo(600, 900); x.lineTo(800, 1250); x.moveTo(800, 900); x.lineTo(600, 1250); x.stroke(); x.restore(); } }
    bigText('NOT A KID', 450, 560, 130, eb(P(t, tKid - 0.15, tKid + 0.15)), AMB);
    micro('GROWN UP FAST', 450, 620, eo(P(t, tAny - 0.1, tAny + 0.2)), LINE, 30);
  });

  // S3: "By about 6 months, lots of dogs hit puberty and some can already have puppies"
  scene(t, tBy - 0.15, tThen - 0.1, () => {
    // month calendar flipping 1 -> 6
    const m = Math.max(1, Math.min(6, Math.round(1 + 5 * P(t, tBy, t6 + 0.1)))); const ca = eo(P(t, tBy - 0.15, tBy + 0.2));
    x.save(); x.globalAlpha *= ca; x.translate(250, 760); x.rotate(-0.04); x.fillStyle = '#F2F2F2'; rr(-150, -130, 300, 260, 18); x.fill(); x.fillStyle = RED; rr(-150, -130, 300, 70, 18); x.fill(); x.fillRect(-150, -80, 300, 20);
    x.font = '36px BC8'; x.fillStyle = '#fff'; x.textAlign = 'center'; x.fillText('MONTH', 0, -80); x.font = '150px BC8'; x.fillStyle = INK; x.fillText(`${m}`, 0, 100);
    const fl = (t - tBy) * 5 % 1; if (t < t6 + 0.1) { x.globalAlpha *= 1 - fl; x.fillStyle = '#DDE3EC'; rr(-150, -60 + fl * 60, 300, 40, 6); x.fill(); } x.restore();
    // dog grown, with puberty label
    dog(620, 1150, 0.85, t, { bob: 1, tongue: 0.4 });
    label('PUBERTY', 560, 560, 680, 860, 'left', eo(P(t, tPub - 0.1, tPub + 0.2)));
    bigText('6 MONTHS', 250, 1000, 80, eo(P(t, tMonths - 0.1, tMonths + 0.2)), AMB);
    // litter of puppies pops in
    for (let k = 0; k < 3; k++) { const p = eb(P(t, tSome + k * 0.25, tSome + k * 0.25 + 0.3)); if (p > 0) pup(230 + k * 210, 1390, 0.32 * p, t, k * 0.7); }
    micro('CAN HAVE PUPPIES', 450, 1430, eo(P(t, tPups - 0.1, tPups + 0.2)), OK, 32);
  });

  // S4: "and then the clock slows down, so you'll see each birthday add only a few human years."
  scene(t, tThen - 0.15, tSize - 0.1, () => {
    // clock: spins fast, then crawls
    const ph = t < tSlows ? (t - tThen) * 14 : (tSlows - tThen) * 14 + (1 - Math.exp(-(t - tSlows) * 2)) * 2.2 + (t - tSlows) * 0.4;
    clock(250, 700, 150, ph, eo(P(t, tThen - 0.15, tThen + 0.2)));
    if (t < tSlows + 0.3) glowLine(() => { x.globalAlpha *= 1 - P(t, tSlows, tSlows + 0.3); for (let k = 0; k < 3; k++) { x.beginPath(); x.arc(250, 700, 175 + k * 18, -1.2 + k * 0.2, -0.3 + k * 0.2); x.stroke(); } }, 4, AMB);
    micro('FAST', 250, 920, 1 - P(t, tSlows - 0.1, tSlows + 0.2), AMB, 34); micro('SLOW', 250, 920, eo(P(t, tSlows, tSlows + 0.3)), SKY, 34);
    // human-age bar: year 1 a huge block, then small blocks one birthday at a time
    const bx = 470, bw = 360, by0 = 1340, by1 = 560; const segs = [0.52, 0.09, 0.08, 0.08, 0.08];
    glowLine(() => { x.strokeRect(bx, by1, bw, by0 - by1); }, 3, LINE); micro('HUMAN AGE', bx + bw / 2, by1 - 20, 1, LINE, 26);
    let acc = 0; segs.forEach((h, i) => { const s0 = i === 0 ? tThen - 0.1 : tEach + (i - 1) * 0.55; const p = eo(P(t, s0, s0 + 0.35)); const hh = (by0 - by1) * h * p; if (p > 0) { x.fillStyle = i === 0 ? RED : (i % 2 ? '#FF9F6B' : '#FFC08F'); x.fillRect(bx + 8, by0 - acc - hh, bw - 16, hh - 4); x.font = '30px BC8'; x.fillStyle = '#fff'; x.textAlign = 'center'; x.fillText(i === 0 ? 'YEAR 1' : `YEAR ${i + 1}`, bx + bw / 2, by0 - acc - hh / 2 + 10); } acc += (by0 - by1) * h * p; });
    cake(250, 1330, 0.55, t, `${Math.max(2, Math.min(5, 2 + Math.floor(P(t, tEach, tYears) * 3.99)))}`, eo(P(t, tEach - 0.2, tEach + 0.1)));
    bigText('+ A FEW', 650, 500, 70, eo(P(t, tFew - 0.1, tFew + 0.2)), AMB);
  });

  // S5: "Size changes the speed. A big dog gets old sooner than a small one." — big dog vs small dog, big one greys first
  scene(t, tSize - 0.15, tSo2 - 0.1, () => {
    const gb = eio(P(t, tOld - 0.1, tSooner + 0.4)), gs = eio(P(t, tOne + 0.1, tSo2)) * 0.35;
    dog(300, 1300, 1.0, t, { grey: gb, bob: 1 - gb, tongue: 0.4 * (1 - gb) });
    dog(700, 1300, 0.5, t, { grey: gs, bob: 1, tongue: 0.6 });
    micro('BIG', 300, 1390, eo(P(t, tBig - 0.1, tBig + 0.2)), LINE, 34); micro('SMALL', 700, 1390, eo(P(t, tSmall - 0.1, tSmall + 0.2)), LINE, 34);
    // speedometers over each dog
    const sp = eo(P(t, tSize - 0.1, tSpeed + 0.2));
    [[300, 620, 0.85], [700, 680, 0.4]].forEach(([cx, cy, v]) => { x.save(); x.globalAlpha *= sp; glowLine(() => { x.beginPath(); x.arc(cx, cy, 90, Math.PI, 0); x.stroke(); }, 5, LINE);
      const an = Math.PI + Math.PI * v * sp + Math.sin(t * 9) * 0.04; x.strokeStyle = RED; x.lineWidth = 8; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(an) * 75, cy + Math.sin(an) * 75); x.stroke(); x.restore(); });
    micro('AGEING SPEED', 500, 520, sp, AMB, 30);
    const sa = eb(P(t, tSooner - 0.1, tSooner + 0.25)); if (sa > 0) { x.save(); x.translate(300, 860); x.scale(sa, sa); x.rotate(-0.06); x.fillStyle = RED; rr(-120, -40, 240, 80, 10); x.fill(); x.font = '50px BC8'; x.fillStyle = '#fff'; x.textAlign = 'center'; x.fillText('SENIOR', 0, 18); x.restore(); }
    micro('NOT YET', 700, 900, eo(P(t, tSmall - 0.1, tSmall + 0.2)), OK, 32);
  });

  // S6 (loop): back to the first-birthday cake; x7 gets struck out
  scene(t, tSo2 - 0.15, DUR + 1, () => {
    const z = lerp(1.06, 1.0, eio(P(t, tSo2 - 0.15, DUR))); x.save(); x.translate(450, 1000); x.scale(z, z); x.translate(-450, -1000);
    dog(330, 1260, 1.15, t, { hat: 1, bob: 1, tongue: 0.6 + 0.4 * Math.sin(t * 5) });
    cake(700, 1290, 0.9, t, '1');
    x.restore();
    const ma = eb(P(t, tTimes - 0.1, tTimes + 0.2)); bigText('× 7', 450, 640, 190, ma, LINE);
    const sx = eo(P(t, tWrong - 0.05, tWrong + 0.25)); if (sx > 0) { x.save(); x.strokeStyle = RED; x.lineWidth = 16; x.lineCap = 'round'; x.beginPath(); x.moveTo(320, 600); x.lineTo(320 + 260 * sx, 540); x.stroke(); x.restore(); }
    tag('MYTH: 1 DOG YEAR = 7 HUMAN YEARS', 60, 1374, 1);
    const ls = eo(P(t, tWrong - 0.05, tWrong + 0.3)); if (ls > 0) { x.save(); x.strokeStyle = '#fff'; x.lineWidth = 6; x.beginPath(); x.moveTo(70, 1406); x.lineTo(70 + 600 * ls, 1406); x.stroke(); x.restore(); }
    stamp('WRONG', 450, 600, 120, -0.1, t, tWrong + 0.05);
  });
  x.restore();

  captions(t, phrases, 330);
}
