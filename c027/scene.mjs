// CASE #027 — Does spicy food really give you stomach ulcers? (Zack-style script, blueprint visuals)
import fs from 'fs';
import { x, W, LINE, RED, INK, cl, P, eo, eio, eb, lerp, rr, rng, blueprint, buildPhrases, captions, glowLine, stamp, shake, bigText, micro, tag, makeT, label } from '../lib.mjs';
const words = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url)));
export const DUR = 30.0;
const T = makeT(words), phrases = buildPhrases(words, 4);
const CHILI = '#E3242B', CHILID = '#9E1318', STEM = '#3FA34D', SKIN = '#E9B48C', SKIND = '#C38D66', SHIRT = '#2C4A6E',
  MUC = '#59E0D0', ACID = '#C8F25A', ACIDD = '#8DBA2C', TISS = '#F2A3A8', TISSD = '#D86C78', HOTR = '#FF3B30', GERM = '#B56CFF', OK = '#7CFFB0', AMB = '#FFD36E';
function scene(t, a0, a1, fn) { if (t < a0 - 0.2 || t > a1 + 0.2) return; x.save(); x.globalAlpha = (a0 <= 0 ? 1 : P(t, a0 - 0.2, a0 + 0.15)) * (1 - P(t, a1 - 0.15, a1 + 0.15)); fn(); x.restore(); }

// red chilli, tip pointing left; eaten = 0..1 how much of the tip is gone
function chili(cx, cy, s, rot = 0, eaten = 0, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.rotate(rot); x.scale(s, s);
  const len = 230 * (1 - eaten * 0.7);
  x.fillStyle = STEM; rr(14, -10, 44, 20, 8); x.fill(); x.beginPath(); x.ellipse(14, 0, 16, 28, 0, 0, 7); x.fill();
  x.fillStyle = CHILI; x.beginPath(); x.moveTo(4, -28); x.bezierCurveTo(-len * 0.45, -34, -len * 0.8, -10, -len, eaten > 0 ? -12 : 14);
  if (eaten > 0) x.lineTo(-len, 12); x.bezierCurveTo(-len * 0.7, 24, -len * 0.4, 30, 4, 28); x.closePath(); x.fill();
  x.strokeStyle = 'rgba(255,255,255,0.45)'; x.lineWidth = 6; x.lineCap = 'round'; x.beginPath(); x.moveTo(-20, -16); x.quadraticCurveTo(-len * 0.4, -22, -len * 0.7, -8); x.stroke();
  if (eaten > 0) { x.fillStyle = '#FF8A7A'; x.beginPath(); x.ellipse(-len, 0, 7, 12, 0, 0, 7); x.fill(); for (let k = 0; k < 4; k++) { x.fillStyle = '#FFE9B0'; x.beginPath(); x.arc(-len + 4, -6 + k * 4, 2.5, 0, 7); x.fill(); } }
  x.restore(); }

// stomach outline (J shape) as a path in local coords, ~ 420 x 360 box centred on 0,0
function stomachPath() { x.beginPath(); x.moveTo(-90, -190); x.bezierCurveTo(-60, -120, -150, -40, -140, 60); x.bezierCurveTo(-130, 170, 0, 200, 90, 150); x.bezierCurveTo(160, 110, 210, 40, 200, -10);
  x.bezierCurveTo(196, -40, 170, -50, 150, -30); x.bezierCurveTo(120, 20, 60, 40, 20, 10); x.bezierCurveTo(-10, -20, -10, -120, -30, -190); x.closePath(); }

// person, front view, waist up; stomach drawn on the belly. o: bite (chili to mouth 0..1), burn 0..1, clutch 0..1, sore 0..1, sting 0..1
function person(cx, cy, s, t, o = {}) { const { reach = 0, eaten = 0, burn = 0, clutch = 0, sore = 0, sting = 0, chew = 0 } = o; x.save(); x.translate(cx, cy); x.scale(s, s);
  // torso
  x.fillStyle = SHIRT; x.beginPath(); x.moveTo(-230, 640); x.lineTo(-210, 140); x.quadraticCurveTo(0, 90, 210, 140); x.lineTo(230, 640); x.closePath(); x.fill();
  x.fillStyle = SKIND; rr(-50, 40, 100, 110, 20); x.fill();
  // head
  x.fillStyle = SKIN; x.beginPath(); x.ellipse(0, -60, 125, 150, 0, 0, 7); x.fill();
  x.fillStyle = '#2B1E18'; x.beginPath(); x.ellipse(0, -150, 135, 80, 0, Math.PI, 0); x.fill();
  const sq = Math.max(clutch, sting) * 0.8; for (const ex of [-48, 48]) { x.fillStyle = '#fff'; x.beginPath(); x.ellipse(ex, -70, 24, 18 * (1 - sq), 0, 0, 7); x.fill(); x.fillStyle = '#2A1E18'; x.beginPath(); x.arc(ex, -70, Math.max(2, 11 * (1 - sq)), 0, 7); x.fill();
    x.strokeStyle = '#2B1E18'; x.lineWidth = 6; x.beginPath(); x.moveTo(ex - 26, -104 + sq * 8 * (ex < 0 ? 1 : -1)); x.lineTo(ex + 26, -104 - sq * 8 * (ex < 0 ? 1 : -1)); x.stroke(); }
  // cheeks redden with the spice
  if (burn > 0) { x.save(); x.globalAlpha *= burn * 0.5; x.fillStyle = HOTR; for (const ex of [-70, 70]) { x.beginPath(); x.ellipse(ex, -10, 30, 18, 0, 0, 7); x.fill(); } x.restore(); }
  x.fillStyle = '#7A2F2A'; x.beginPath(); x.ellipse(0, 30, 36, 8 + chew * 18, 0, 0, 7); x.fill();
  // steam from the head when it burns
  if (burn > 0.2) glowLine(() => { x.globalAlpha *= burn; for (const sx of [-90, 0, 90]) { x.beginPath(); for (let k = 0; k <= 12; k++) { const yy = -200 - k * 9, xx = sx + Math.sin(t * 8 + k * 0.8 + sx) * 10; k ? x.lineTo(xx, yy) : x.moveTo(xx, yy); } x.stroke(); } }, 4, '#FFFFFF');
  // stomach on the belly
  x.save(); x.translate(10, 380); x.scale(0.62, 0.62);
  stomachPath(); x.fillStyle = `rgba(242,163,168,${0.55 + 0.4 * burn})`; x.fill(); x.strokeStyle = burn > 0 ? `rgb(255,${Math.round(lerp(200, 70, burn))},${Math.round(lerp(210, 60, burn))})` : '#FFD0D4'; x.lineWidth = 8; x.stroke();
  if (burn > 0) { // little flames inside (the myth)
    x.save(); stomachPath(); x.clip(); for (let k = 0; k < 7; k++) { const fx = -110 + k * 45, fh = (50 + 30 * Math.sin(t * 11 + k * 1.7)) * burn; x.fillStyle = k % 2 ? '#FF9F1C' : HOTR; x.beginPath(); x.moveTo(fx - 22, 150); x.quadraticCurveTo(fx - 18, 150 - fh * 0.6, fx, 150 - fh * 1.6); x.quadraticCurveTo(fx + 18, 150 - fh * 0.6, fx + 22, 150); x.closePath(); x.fill(); } x.restore(); }
  if (sore > 0) { const r = 26 * sore * (1 + 0.25 * sting * Math.sin(t * 30)); x.fillStyle = '#7A0E16'; x.beginPath(); x.ellipse(-60, 90, r * 1.3, r, 0.2, 0, 7); x.fill();
    if (sting > 0) glowLine(() => { x.globalAlpha *= sting; for (let k = 0; k < 8; k++) { const an = k * 0.785 + t * 2, r0 = 46, r1 = 46 + 30 * (0.6 + 0.4 * Math.sin(t * 20 + k)); x.beginPath(); x.moveTo(-60 + Math.cos(an) * r0, 90 + Math.sin(an) * r0); x.lineTo(-60 + Math.cos(an) * r1, 90 + Math.sin(an) * r1); x.stroke(); } }, 6, AMB); }
  x.restore();
  // clutching hand on the belly
  if (clutch > 0) { x.save(); x.globalAlpha *= clutch; x.fillStyle = SKIN; rr(-150, 380 + (1 - clutch) * 60, 170, 80, 36); x.fill(); x.strokeStyle = SKIND; x.lineWidth = 4; for (let k = 1; k < 4; k++) { x.beginPath(); x.moveTo(-150 + k * 42, 386); x.lineTo(-150 + k * 42, 452); x.stroke(); } x.restore(); }
  // right arm bringing the chilli to the mouth
  const hx = lerp(260, 120, reach), hy = lerp(260, 40, reach);
  x.strokeStyle = SHIRT; x.lineWidth = 70; x.lineCap = 'round'; x.beginPath(); x.moveTo(200, 170); x.quadraticCurveTo(300, 330, hx + 30, hy + 50); x.stroke();
  chili(hx - 30, hy + 10, 0.95, -0.5 + reach * 0.3, eaten);
  x.fillStyle = SKIN; x.beginPath(); x.ellipse(hx + 30, hy + 30, 48, 40, 0, 0, 7); x.fill();
  x.restore(); }

// wall cross-section (zoomed). layers top->bottom: acid, mucus, wall, muscle. muc = mucus thickness 0..1, infl = inflamed 0..1, crater 0..1, heal 0..1
const SX0 = 60, SX1 = 840;
function section(t, o = {}) { const { muc = 1, infl = 0, crater = 0, patch = 0, a = 1, acidY = 560 } = o; if (a <= 0) return; x.save(); x.globalAlpha *= a;
  const mTop = 820, mBot = 900, wBot = 1290, cx = 450;
  // acid
  const g = x.createLinearGradient(0, acidY, 0, mTop); g.addColorStop(0, 'rgba(200,242,90,0.05)'); g.addColorStop(1, 'rgba(200,242,90,0.55)'); x.fillStyle = g; x.fillRect(SX0, acidY, SX1 - SX0, mTop - acidY);
  const r = rng(31); for (let k = 0; k < 18; k++) { const bx = SX0 + 20 + r() * (SX1 - SX0 - 40), sp = 0.4 + r() * 0.6, ph = r(); const yy = mTop - 10 - (((t * sp + ph) % 1) * (mTop - acidY - 20)); x.strokeStyle = 'rgba(220,255,140,0.8)'; x.lineWidth = 3; x.beginPath(); x.arc(bx, yy, 5 + r() * 8, 0, 7); x.stroke(); }
  // wall tissue
x.fillStyle = infl > 0 ? `rgb(${Math.round(lerp(242, 255, infl))},${Math.round(lerp(163, 90, infl))},${Math.round(lerp(168, 95, infl))})` : TISS; x.fillRect(SX0, mBot, SX1 - SX0, wBot - mBot);
  const swell = infl * (0.5 + 0.5 * Math.sin(t * 6)); x.save(); x.beginPath(); x.rect(SX0, mBot, SX1 - SX0, wBot - mBot); x.clip();
  for (let row = 0; row < 4; row++) for (let k = 0; k < 11; k++) { const ccx = SX0 + 40 + k * 70 + (row % 2) * 35, ccy = mBot + 50 + row * 90; x.strokeStyle = infl > 0.3 ? '#C2202A' : TISSD; x.lineWidth = 3; x.beginPath(); x.ellipse(ccx, ccy, 28 + swell * 4, 34 + swell * 4, 0, 0, 7); x.stroke(); x.fillStyle = infl > 0.3 ? '#C2202A' : TISSD; x.beginPath(); x.arc(ccx, ccy, 6, 0, 7); x.fill(); } x.restore();
  x.fillStyle = '#B5434F'; x.fillRect(SX0, wBot, SX1 - SX0, 110); x.strokeStyle = '#8E2E39'; x.lineWidth = 3; for (let k = 0; k < 8; k++) { x.beginPath(); x.moveTo(SX0, wBot + 14 + k * 13); x.lineTo(SX1, wBot + 14 + k * 13); x.stroke(); }
  // mucus band (thickness scales; patchy when worn)
  const th = (mBot - mTop + 10) * muc; x.fillStyle = 'rgba(89,224,208,0.85)'; x.beginPath(); x.moveTo(SX0, mBot);
  for (let k = 0; k <= 40; k++) { const px = SX0 + k * (SX1 - SX0) / 40; const hole = patch * Math.max(0, Math.sin(k * 1.3 + 1)) ** 3; x.lineTo(px, mBot - th * (1 - hole) - 6 * Math.sin(t * 3 + k * 0.7) * muc); }
  x.lineTo(SX1, mBot); x.closePath(); x.fill();
  // crater (ulcer) eaten through mucus into the wall
  if (crater > 0) { const cw = 150 * crater, cd = 220 * crater; x.fillStyle = '#6A0B14'; x.beginPath(); x.moveTo(cx - cw, mTop - 4); x.bezierCurveTo(cx - cw * 0.8, mBot + cd, cx + cw * 0.8, mBot + cd, cx + cw, mTop - 4); x.closePath(); x.fill();
    x.strokeStyle = '#FF3B30'; x.lineWidth = 6; x.stroke();
    x.fillStyle = 'rgba(200,242,90,0.7)'; x.beginPath(); x.moveTo(cx - cw * 0.7, mBot + cd * 0.45); x.bezierCurveTo(cx - cw * 0.5, mBot + cd * 0.75, cx + cw * 0.5, mBot + cd * 0.75, cx + cw * 0.7, mBot + cd * 0.45); x.closePath(); x.fill(); }
  // frame
  x.strokeStyle = 'rgba(234,242,255,0.5)'; x.lineWidth = 2; x.strokeRect(SX0, acidY, SX1 - SX0, 1400 - acidY);
  x.restore(); }

// spiral germ (helix body + whip tails)
function germ(cx, cy, s, rot, t, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.rotate(rot); x.scale(s, s);
  x.strokeStyle = GERM; x.lineWidth = 16; x.lineCap = 'round'; x.beginPath(); for (let k = 0; k <= 40; k++) { const u = k / 40, px = -60 + u * 120, py = Math.sin(u * 4 * Math.PI + t * 10) * 16; k ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke();
  x.strokeStyle = '#D9B3FF'; x.lineWidth = 3; for (let f = 0; f < 3; f++) { x.beginPath(); for (let k = 0; k <= 20; k++) { const u = k / 20, px = 60 + u * 70, py = (f - 1) * 8 + Math.sin(u * 3 * Math.PI - t * 14 + f) * 8; k ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); }
  x.restore(); }

function pill(cx, cy, s, rot, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.rotate(rot); x.scale(s, s); x.fillStyle = '#FFFFFF'; x.beginPath(); x.ellipse(0, 0, 26, 26, 0, 0, 7); x.fill(); x.strokeStyle = '#B9C3D3'; x.lineWidth = 3; x.stroke(); x.beginPath(); x.moveTo(-18, 0); x.lineTo(18, 0); x.stroke(); x.restore(); }
function capsule(cx, cy, s, rot, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.rotate(rot); x.scale(s, s); x.fillStyle = '#FFB020'; rr(-70, -28, 74, 56, 28); x.fill(); x.fillStyle = '#FFFFFF'; rr(-4, -28, 74, 56, 28); x.fill(); x.fillStyle = '#FFB020'; x.fillRect(-10, -28, 20, 56); x.restore(); }

// pill bottle (no brand), tipped by tip 0..1
function bottle(cx, cy, tip, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.rotate(-tip * 2.0);
  x.fillStyle = '#E58A2E'; rr(-70, -110, 140, 200, 18); x.fill(); x.fillStyle = 'rgba(255,255,255,0.25)'; rr(-52, -96, 24, 170, 10); x.fill();
  x.fillStyle = '#F4F1EA'; rr(-56, -50, 112, 90, 6); x.fill(); x.fillStyle = INK; x.font = '26px BC8'; x.textAlign = 'center'; x.fillText('PAIN', 0, -12); x.fillText('RELIEF', 0, 22);
  x.restore(); }

export function frame(t) {
  blueprint(t, 'CASE #027');
  const tStomach = T('stomach'), tUlcer = T('ulcer'), tMost = T('most'), tBlame = T('blame'), tSpicy = T('spicy'), tLove = T('love'),
    tBut = T('but'), tWall = T('wall'), tCoated = T('coated'), tMucus = T('mucus'), tKeeps = T('keeps'), tAcid = T('acid'), tAway = T('away'),
    tTiny = T('tiny'), tSpiral = T('spiral'), tGerm = T('germ'), tBurrow = T('burrow'), tLayer = T('layer'),
    tWall2 = T('wall', 2), tInfl = T('inflamed'), tAcid2 = T('acid', 2), tEats = T('eats'), tSore = T('sore'),
    tPain = T('painkillers'), tAspirin = T('aspirin'), tTaken = T('taken'), tOften = T('often'), tWear = T('wear'), tDown = T('down'), tToo = T('too'),
    tSo = T('so'), tDoctors = T('doctors'), tKill = T('kill'), tGerm2 = T('germ', 2),
    tSpicy2 = T('spicy', 2), tSting = T('sting'), tBut2 = T('but', 2), tDoesnt = T("doesn't"), tCause = T('cause'), tOne = T('one');
  x.save(); shake(t, [tSore, tKill + 0.1, tOne + 0.05], 10);

  // S1 (frame 1): a person biting a chilli; the stomach on the belly glows and fills with flames (the myth, already moving)
  scene(t, 0, tBut - 0.1, () => {
    const zoom = lerp(1.0, 1.08, eio(P(t, 0, tBut))); x.save(); x.translate(430, 960); x.scale(zoom, zoom); x.translate(-430, -960);
    const bites = [0.0, 1.0, tBlame]; let eaten = 0, reach = 0; bites.forEach(b => { eaten += 0.25 * eo(P(t, b + 0.25, b + 0.4)); reach = Math.max(reach, 1 - Math.abs(t - b - 0.3) / 0.45); });
    const burn = eo(P(t, 0.0, 1.2)); const clutch = eo(P(t, tUlcer - 0.1, tUlcer + 0.3)) * (1 - P(t, tBlame - 0.1, tBlame + 0.2) * 0.6);
    person(430, 740, 1.25, t, { reach: cl(reach), eaten, burn, clutch, chew: Math.max(0, Math.sin(t * 14)) * 0.6 });
    x.restore();
    micro('ULCER?', 650, 1230, eo(P(t, tUlcer - 0.1, tUlcer + 0.2)), AMB, 34, 'left');
    tag('MYTH: SPICY FOOD = ULCERS', 60, 1374, eo(P(t, 0.0, 0.35)));
  });

  // S2: "But your stomach wall is coated in mucus that keeps its own acid away." — big stomach section, mucus lining, acid splashes bounce off
  scene(t, tBut - 0.15, tTiny - 0.1, () => {
    const z = eo(P(t, tBut - 0.15, tBut + 0.4)); x.save(); x.translate(450, 950); x.scale(lerp(0.7, 1.55, z), lerp(0.7, 1.55, z));
    stomachPath(); x.fillStyle = TISS; x.fill(); x.strokeStyle = TISSD; x.lineWidth = 10; x.stroke();
    // mucus lining drawn inside
    const ml = eo(P(t, tCoated - 0.1, tMucus + 0.3)); if (ml > 0) { x.save(); stomachPath(); x.clip(); x.strokeStyle = 'rgba(89,224,208,0.9)'; x.lineWidth = 46 * ml; stomachPath(); x.stroke(); x.restore(); }
    // acid pool in the bottom
    const ap = eo(P(t, tAcid - 0.4, tAcid)); x.save(); stomachPath(); x.clip(); x.fillStyle = `rgba(200,242,90,${0.75 * ap})`; x.beginPath(); x.moveTo(-200, 60 + Math.sin(t * 3) * 8); for (let k = 0; k <= 20; k++) x.lineTo(-200 + k * 22, 60 + Math.sin(t * 3 + k * 0.6) * 8); x.lineTo(240, 260); x.lineTo(-200, 260); x.closePath(); x.fill(); x.restore();
    x.restore();
    // acid splashes flying at the wall and bouncing off the mucus
    for (let k = 0; k < 6; k++) { const st = tAcid - 0.1 + k * 0.18, f = P(t, st, st + 0.7); if (f <= 0 || f >= 1) continue; const ang = -2.4 + k * 0.35, R = 260;
      const d = f < 0.5 ? f * 2 : 2 - f * 2; x.fillStyle = ACID; x.beginPath(); x.arc(450 + Math.cos(ang) * R * d, 1000 + Math.sin(ang) * R * d, 14, 0, 7); x.fill();
      if (Math.abs(f - 0.5) < 0.08) glowLine(() => { x.beginPath(); x.arc(450 + Math.cos(ang) * R, 1000 + Math.sin(ang) * R, 24, 0, 7); x.stroke(); }, 4, MUC); }
    label('STOMACH WALL', 120, 560, 300, 700, 'left', eo(P(t, tWall - 0.1, tWall + 0.2)));
    micro('MUCUS', 700, 690, eo(P(t, tMucus - 0.1, tMucus + 0.2)), MUC, 34, 'left');
    micro('ACID', 450, 1250, eo(P(t, tAcid - 0.1, tAcid + 0.2)), ACID, 40);
    bigText('SHIELD', 430, 1420, 72, eo(P(t, tAway - 0.15, tAway + 0.15)), MUC);
  });

  // S3: "A tiny spiral germ can burrow into that layer, the wall underneath gets inflamed, and the acid eats a sore into it."
  scene(t, tTiny - 0.15, tPain - 0.1, () => {
    const infl = eo(P(t, tInfl - 0.3, tInfl + 0.4)), crater = eio(P(t, tEats - 0.2, tSore + 0.5));
    section(t, { infl, crater, a: eo(P(t, tTiny - 0.15, tTiny + 0.3)) });
    // germs swim down from the acid into the mucus
    for (let k = 0; k < 4; k++) { const st = tTiny + k * 0.35, p = eio(P(t, st, tLayer + 0.2 + k * 0.2)); const gx = 250 + k * 140 + Math.sin(t * 3 + k) * 12, gy = lerp(600, 845, p);
      germ(gx, gy, k === 0 ? 1.0 : 0.7, lerp(-0.3, 1.2, p) + Math.sin(t * 5 + k) * 0.15, t + k, eo(P(t, st - 0.1, st + 0.2)) * (1 - P(t, tEats + 0.3, tSore + 0.4) * 0.5)); }
    label('SPIRAL GERM', 560, 520, 380, 640, 'left', eo(P(t, tSpiral - 0.1, tSpiral + 0.2)) * (1 - P(t, tLayer, tLayer + 0.3)));
    micro('MUCUS', 830, 870, eo(P(t, tLayer - 0.2, tLayer + 0.1)), MUC, 28, 'right');
    // inflammation pulses
    if (infl > 0) glowLine(() => { x.globalAlpha *= infl * (1 - crater * 0.6); for (let k = 0; k < 3; k++) { const f = ((t * 1.2 + k / 3) % 1); x.globalAlpha = infl * (1 - f) * 0.8; x.beginPath(); x.ellipse(450, 1080, 120 + f * 260, 60 + f * 120, 0, 0, 7); x.stroke(); } }, 5, HOTR);
    micro('WALL', 80, 1250, eo(P(t, tWall2 - 0.1, tWall2 + 0.2)), LINE, 28, 'left');
    bigText('INFLAMED', 430, 1420, 72, eo(P(t, tInfl - 0.1, tInfl + 0.2)) * (1 - P(t, tAcid2 - 0.1, tAcid2 + 0.1)), HOTR);
    // acid drips into the hole
    for (let k = 0; k < 6; k++) { const st = tAcid2 + k * 0.2, f = P(t, st, st + 0.5); if (f > 0 && f < 1) { x.fillStyle = ACID; x.beginPath(); x.ellipse(400 + (k % 3) * 50, lerp(620, 960, eio(f)), 10, 16, 0, 0, 7); x.fill(); } }
    bigText('ULCER', 430, 1420, 84, eo(P(t, tSore - 0.05, tSore + 0.2)), RED);
  });

  // S4: "Painkillers like aspirin, taken often, can wear it down too." — pills rain on the lining day after day; the mucus thins and goes patchy
  scene(t, tPain - 0.15, tSo - 0.1, () => {
    const wear = eio(P(t, tTaken, tDown + 0.3));
    section(t, { muc: 1 - wear * 0.6, patch: wear, a: 1, acidY: 760 });
    bottle(220, 600, eo(P(t, tPain - 0.1, tPain + 0.4)) * 0.6, eo(P(t, tPain - 0.15, tPain + 0.2)));
    const n = 14; for (let k = 0; k < n; k++) { const st = tPain + 0.3 + k * 0.32, f = P(t, st, st + 0.6); if (f <= 0) continue; const px = 300 + ((k * 97) % 460), py = lerp(640, 815 + (k % 3) * 10, eio(f)); pill(px, py, 0.8, k + f * 4, 1 - P(t, st + 0.9, st + 1.3)); }
    label('ASPIRIN', 420, 540, 280, 600, 'left', eo(P(t, tAspirin - 0.1, tAspirin + 0.2)));
    const day = Math.max(1, Math.round(1 + 29 * P(t, tTaken, tToo))); const da = eo(P(t, tTaken - 0.1, tTaken + 0.2));
    x.save(); x.globalAlpha *= da; x.fillStyle = '#F2F2F2'; rr(600, 560, 200, 170, 14); x.fill(); x.fillStyle = RED; rr(600, 560, 200, 48, 14); x.fill(); x.restore();
    micro('DAY', 700, 594, da, '#fff', 26); bigText(`${day}`, 700, 705, 92, da, INK);
    bigText('WORN DOWN', 430, 1420, 72, eo(P(t, tWear - 0.1, tDown + 0.1)), AMB);
  });

  // S5: "So doctors kill the germ." — antibiotic capsule flies in, the germ bursts, the sore closes up
  scene(t, tSo - 0.15, tSpicy2 - 0.1, () => {
    const heal = eio(P(t, tKill + 0.2, tSpicy2));
    section(t, { crater: 1 - heal * 0.8, infl: 1 - heal, a: 1 });
    const hit = tKill + 0.05, f = eo(P(t, tSo - 0.1, hit));
    capsule(lerp(-100, 450, f), lerp(520, 700, f), 1.0, 0.3 + t * 2 * (t < hit ? 1 : 0), 1 - P(t, hit, hit + 0.2));
    if (t < hit) germ(450, 720, 1.5, 0.3, t);
    else { const b = P(t, hit, hit + 0.6); const r = rng(4); for (let k = 0; k < 10; k++) { const an = r() * 6.28, d = 40 + 220 * eo(b); x.save(); x.globalAlpha *= 1 - b; x.fillStyle = GERM; x.beginPath(); x.arc(450 + Math.cos(an) * d, 720 + Math.sin(an) * d, 10, 0, 7); x.fill(); x.restore(); } }
    micro('ANTIBIOTICS', 430, 560, eo(P(t, tDoctors - 0.1, tDoctors + 0.2)), AMB, 34);
    bigText('GERM GONE', 430, 1420, 72, eo(P(t, tGerm2 - 0.1, tGerm2 + 0.2)), OK);
  });

  // S6 (loop): back to the chilli eater; an old sore stings, but the claim gets struck out
  scene(t, tSpicy2 - 0.15, DUR + 1, () => {
    const zoom = lerp(1.08, 1.0, eio(P(t, tSpicy2 - 0.15, DUR))); x.save(); x.translate(430, 960); x.scale(zoom, zoom); x.translate(-430, -960);
    const reach = cl(1 - Math.abs(t - tSpicy2 - 0.4) / 0.5); const sting = eo(P(t, tSting - 0.15, tSting + 0.2)) * (1 - P(t, tBut2 + 0.2, tCause));
    person(430, 740, 1.25, t, { reach, eaten: 0.05 + 0.25 * eo(P(t, tSpicy2 + 0.4, tSpicy2 + 0.6)), burn: 0, sore: eo(P(t, tSpicy2 + 0.6, tUlcer2(t))), sting, clutch: sting, chew: Math.max(0, Math.sin(t * 14)) * 0.5 });
    x.restore();
    micro('STINGS', 650, 1230, sting, AMB, 34, 'left');
    const ga = eo(P(t, tBut2 - 0.2, tBut2 + 0.1)); tag('SPICY FOOD = ULCERS', 60, 1374, ga);
    const sx = eo(P(t, tDoesnt - 0.05, tCause + 0.2)); if (sx > 0) { x.save(); x.strokeStyle = '#fff'; x.lineWidth = 7; x.beginPath(); x.moveTo(70, 1406); x.lineTo(70 + 285 * sx, 1406); x.stroke(); x.restore(); }
    stamp('NOT THE CAUSE', 430, 1010, 80, -0.08, t, tOne + 0.05);
  });
  x.restore();

  captions(t, phrases, 330);
}
function tUlcer2(t) { return T('ulcer', 2); }
