// CASE #026 — Do carrots really help you see in the dark? (Zack-style script, blueprint visuals)
import fs from 'fs';
import { x, W, LINE, RED, INK, cl, P, eo, eio, eb, lerp, rr, rng, blueprint, buildPhrases, captions, glowLine, stamp, shake, bigText, micro, tag, makeT, label } from '../lib.mjs';
const words = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url)));
export const DUR = 30.3;
const T = makeT(words), phrases = buildPhrases(words, 4);
const CAR = '#FF8A2A', CARD = '#C85E12', LEAF = '#4FCB6B', SKIN = '#F1C9A5', SKIND = '#C99A78', NV = '#7CFF8A', VITA = '#FFD84A', OK = '#7CFFB0', AMB = '#FFD36E', DARK = '#06132B';
function scene(t, a0, a1, fn) { if (t < a0 - 0.2 || t > a1 + 0.2) return; x.save(); x.globalAlpha = (a0 <= 0 ? 1 : P(t, a0 - 0.2, a0 + 0.15)) * (1 - P(t, a1 - 0.15, a1 + 0.15)); fn(); x.restore(); }

// carrot pointing left (tip at -len), leaves at the right; bite = how much of the tip is gone (0..1)
function carrot(cx, cy, s, rot = 0, bite = 0, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.rotate(rot); x.scale(s, s);
  const len = 260 * (1 - bite * 0.6); x.fillStyle = LEAF; for (let k = -1; k <= 1; k++) { x.save(); x.rotate(k * 0.35); x.beginPath(); x.ellipse(70, 0, 60, 12, 0, 0, 7); x.fill(); x.restore(); }
  x.fillStyle = CAR; x.beginPath(); x.moveTo(20, -34); x.quadraticCurveTo(-len * 0.5, -26, -len, bite > 0 ? -12 : 0); x.lineTo(-len, bite > 0 ? 12 : 0); x.quadraticCurveTo(-len * 0.5, 26, 20, 34); x.closePath(); x.fill();
  x.strokeStyle = CARD; x.lineWidth = 4; for (let k = 1; k < 5; k++) { const px = -k * len / 5.5; x.beginPath(); x.moveTo(px, -24 + k * 3); x.lineTo(px + 14, -14 + k * 3); x.stroke(); }
  if (bite > 0) { x.fillStyle = '#FFC27A'; x.beginPath(); x.ellipse(-len, 0, 8, 13, 0, 0, 7); x.fill(); }
  x.restore(); }

// front-facing head; glow = night-vision eye glow 0..1, squint 0..1, chew = mouth open
function head(cx, cy, s, o = {}) { const { glow = 0, squint = 0, chew = 0, a = 1, orange = 0 } = o; if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s);
  x.fillStyle = SKIND; rr(-60, 150, 120, 90, 20); x.fill(); // neck
  x.fillStyle = `rgb(${lerp(241, 246, orange)},${lerp(201, 170, orange)},${lerp(165, 110, orange)})`; x.beginPath(); x.ellipse(0, 0, 170, 200, 0, 0, 7); x.fill();
  x.fillStyle = '#3A2A22'; x.beginPath(); x.ellipse(0, -120, 180, 110, 0, Math.PI, 0); x.fill(); // hair
  for (const ex of [-65, 65]) { const h = 24 * (1 - squint * 0.8); x.fillStyle = '#fff'; x.beginPath(); x.ellipse(ex, -10, 34, h, 0, 0, 7); x.fill();
    x.fillStyle = glow > 0 ? `rgb(${lerp(40, 124, glow)},${lerp(30, 255, glow)},${lerp(30, 138, glow)})` : '#2A1E18'; x.beginPath(); x.arc(ex, -10, Math.min(16, h), 0, 7); x.fill();
    if (glow > 0) { x.save(); x.globalAlpha *= glow * 0.6; x.shadowColor = NV; x.shadowBlur = 40; x.fillStyle = NV; x.beginPath(); x.arc(ex, -10, 14, 0, 7); x.fill(); x.restore(); }
    x.strokeStyle = '#3A2A22'; x.lineWidth = 6; x.beginPath(); x.moveTo(ex - 32, -44 - squint * 6); x.lineTo(ex + 32, -48 + squint * 10 * (ex < 0 ? 1 : -1)); x.stroke(); }
  x.fillStyle = '#7A3A30'; x.beginPath(); x.ellipse(0, 100, 46, 10 + chew * 22, 0, 0, 7); x.fill();
  x.restore(); }

// dark room tint over everything already drawn; d = darkness 0..1
function darkness(d, cx = 430, cy = 900) { if (d <= 0) return; x.save(); const g = x.createRadialGradient(cx, cy, 120, cx, cy, 900); g.addColorStop(0, `rgba(2,8,24,${d * 0.35})`); g.addColorStop(1, `rgba(2,8,24,${d * 0.85})`); x.fillStyle = g; x.fillRect(0, 0, W, 1920); x.restore(); }
function nvVignette(a) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.fillStyle = 'rgba(60,255,110,0.10)'; x.fillRect(0, 0, W, 1920); x.strokeStyle = NV; x.lineWidth = 8; x.shadowColor = NV; x.shadowBlur = 20; x.beginPath(); x.ellipse(250, 960, 230, 230, 0, 0, 7); x.stroke(); x.beginPath(); x.ellipse(610, 960, 230, 230, 0, 0, 7); x.stroke(); x.restore(); }

// eye cross-section, side view, light enters from the left; rods along the back wall
function eyeSection(cx, cy, s, o = {}) { const { lit = 0, fill = 1, t = 0, a = 1 } = o; if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s);
  x.fillStyle = '#F4F1EA'; x.beginPath(); x.arc(0, 0, 260, 0, 7); x.fill(); x.strokeStyle = '#B8B2A6'; x.lineWidth = 6; x.stroke();
  x.fillStyle = '#9C2B2B'; x.beginPath(); x.arc(0, 0, 236, -1.1, 1.1); x.arc(0, 0, 210, 1.1, -1.1, true); x.closePath(); x.fill(); // retina band at the back (right)
  x.fillStyle = '#5AA9E6'; x.beginPath(); x.ellipse(-250, 0, 26, 110, 0, 0, 7); x.fill(); // iris
  x.fillStyle = '#E8F4FF'; x.beginPath(); x.ellipse(-205, 0, 30, 80, 0, 0, 7); x.fill(); x.strokeStyle = '#9FB7CF'; x.lineWidth = 3; x.stroke(); // lens
  // rods: little rods on the retina; filled ones glow
  for (let k = 0; k < 14; k++) { const an = -1.0 + k * (2.0 / 13); const r0 = 212, r1 = 236; const on = k / 13 < fill; x.save(); x.rotate(an); x.fillStyle = on ? (lit > 0 ? `rgba(255,216,74,${0.6 + 0.4 * lit * (0.6 + 0.4 * Math.sin(t * 9 + k))})` : VITA) : '#5C4A4A'; rr(r0, -6, r1 - r0, 12, 5); x.fill(); x.restore(); }
  x.restore(); }

function vitA(cx, cy, r, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.fillStyle = VITA; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.fillStyle = INK; x.font = `${Math.round(r * 1.3)}px BC8`; x.textAlign = 'center'; x.fillText('A', cx, cy + r * 0.45); x.restore(); }
function dot(cx, cy, r, col, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.fillStyle = col; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.restore(); }

// gut: a wavy tube
function gutPath(p) { // p 0..1 along the tube -> [x,y]
  const pts = [[200, 560], [200, 760], [620, 760], [620, 920], [200, 920], [200, 1080], [620, 1080], [620, 1240]]; const n = pts.length - 1; const f = cl(p) * n, i = Math.min(n - 1, Math.floor(f)), u = f - i; return [lerp(pts[i][0], pts[i + 1][0], u), lerp(pts[i][1], pts[i + 1][1], u)]; }
function gut(a) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.strokeStyle = '#E79AA0'; x.lineWidth = 70; x.lineJoin = 'round'; x.lineCap = 'round'; x.beginPath(); for (let k = 0; k <= 60; k++) { const [px, py] = gutPath(k / 60); k ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); x.strokeStyle = '#F7C6C9'; x.lineWidth = 46; x.stroke(); x.restore(); }

// small cup gauge: level 0..1, FULL line at 0.5
function cup(cx, cy, level, a = 1, overflow = 0, t = 0) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.strokeStyle = LINE; x.lineWidth = 6; x.beginPath(); x.moveTo(cx - 110, cy - 220); x.lineTo(cx - 90, cy); x.lineTo(cx + 90, cy); x.lineTo(cx + 110, cy - 220); x.stroke();
  const h = 210 * cl(level); x.fillStyle = 'rgba(255,216,74,0.85)'; x.beginPath(); x.moveTo(cx - 90 - 20 * h / 220, cy - h); x.lineTo(cx - 90, cy - 4); x.lineTo(cx + 90, cy - 4); x.lineTo(cx + 90 + 20 * h / 220, cy - h); x.closePath(); x.fill();
  x.setLineDash([12, 8]); x.strokeStyle = OK; x.lineWidth = 4; x.beginPath(); x.moveTo(cx - 140, cy - 105); x.lineTo(cx + 140, cy - 105); x.stroke(); x.setLineDash([]);
  micro('ENOUGH', cx - 150, cy - 112, 1, OK, 22, 'right');
  x.restore(); }

// open palm, fingers up; orange tint 0..1
function palm(cx, cy, s, orange, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s);
  const col = `rgb(${lerp(241, 250, orange)},${lerp(201, 150, orange)},${lerp(165, 70, orange)})`; x.fillStyle = col;
  rr(-60, 90, 120, 160, 30); x.fill(); rr(-110, -60, 220, 200, 60); x.fill();
  for (const [fx, fl] of [[-80, 140], [-28, 175], [26, 165], [76, 125]]) { rr(fx - 22, -60 - fl, 44, fl + 30, 22); x.fill(); }
  x.save(); x.translate(-110, 60); x.rotate(-0.7); rr(-22, -130, 46, 140, 23); x.fill(); x.restore();
  x.strokeStyle = 'rgba(120,70,40,0.5)'; x.lineWidth = 4; x.beginPath(); x.moveTo(-90, 10); x.quadraticCurveTo(0, 50, 100, -10); x.moveTo(-70, 70); x.quadraticCurveTo(-20, 30, 60, 60); x.stroke();
  x.restore(); }

export function frame(t) {
  blueprint(t, 'CASE #026');
  const tEat = T('eat'), tCarrots = T('carrots'), tDark = T('dark'), tProb = T('probably'), tNight = T('night'), tVision = T('vision'),
    tBut = T('but'), tInside = T('inside'), tOrange = T('orange'), tTurns = T('turns'), tVit = T('vitamin'),
    tYour = T('your'), tEyes = T('eyes'), tBuild = T('build'), tLight = T('light-catching'), tProtein = T('protein'), tDim = T('dim'),
    tWithout = T('without'), tEnough = T('enough'), tStruggle = T('struggle'), tNight2 = T('night', 2),
    tBut2 = T('but', 2), tOnly = T('only'), tLittle = T('little'),
    tEat2 = T('eat', 2), tTen = T('10'), tDay = T('day'), tWeeks = T('weeks'), tPalms = T('palms'), tOrange2 = T('orange', 2),
    tYour4 = T('your', 4), tNight3 = T('night', 3), tStays = T('stays'), tSame = T('same');
  x.save(); shake(t, [tSame + 0.05], 10);

  // S1 (frame 1): a face in a dark room crunching a carrot; at "night vision" the eyes glow green (the myth, in motion)
  scene(t, 0, tBut - 0.1, () => {
    const zoom = lerp(1.0, 1.1, eio(P(t, 0, tBut))); x.save(); x.translate(430, 960); x.scale(zoom, zoom); x.translate(-430, -960);
    const bites = [0.05, tEat + 0.1, tCarrots + 0.3, tDark + 0.2]; let bite = 0; bites.forEach(b => { bite += 0.18 * eo(P(t, b, b + 0.15)); });
    const reach = bites.reduce((m, b) => Math.max(m, 1 - Math.abs(t - b - 0.08) / 0.35), 0); // hand pushes toward the mouth on each bite
    const chew = Math.max(0, Math.sin(t * 14)) * 0.6 * (t < tVision ? 1 : 0.2);
    head(430, 930, 1.6, { chew, glow: eo(P(t, tNight - 0.1, tVision + 0.2)) });
    carrot(lerp(700, 610, cl(reach)), 1120, 1.4, -0.35, bite);
    x.save(); x.fillStyle = SKIN; rr(lerp(760, 670, cl(reach)), 1100, 200, 70, 30); x.fill(); x.restore(); // fist holding it
    // crumbs
    const r = rng(5); for (let k = 0; k < 14; k++) { const st = bites[k % 4] + r() * 0.2, f = P(t, st, st + 0.8); if (f > 0 && f < 1) { x.fillStyle = CAR; x.fillRect(470 + (r() - 0.5) * 160 + f * 60 * (r() - 0.5), 1110 + f * 260, 10, 10); } }
    x.restore();
    darkness(1 - 0.7 * eo(P(t, tNight - 0.1, tVision + 0.3)));
    nvVignette(eo(P(t, tNight - 0.1, tVision + 0.2)));
    micro('SEE IN THE DARK?', 430, 1290, eo(P(t, tDark - 0.1, tDark + 0.2)), AMB, 30);
    tag('MYTH: CARROTS = NIGHT VISION', 60, 1374, eo(P(t, tProb - 0.1, tProb + 0.2)));
  });

  // S2: "But inside you, their orange colour turns into vitamin A." — carrot bits slide down the gut, orange dots turn into vitamin A
  scene(t, tBut - 0.15, tYour - 0.1, () => {
    const z = eo(P(t, tBut - 0.15, tBut + 0.35)); gut(z);
    micro('YOUR GUT', 680, 600, eo(P(t, tInside - 0.1, tInside + 0.2)), LINE, 26, 'left');
    for (let k = 0; k < 12; k++) { const st = tBut + k * 0.28, p = eio(P(t, st, st + 2.8)); if (p <= 0) continue; const [px, py] = gutPath(p);
      const conv = P(t, tTurns - 0.2 + k * 0.05, tVit + 0.1 + k * 0.05); // orange -> vitamin A
      if (conv < 1) dot(px, py, 16, CAR, (1 - conv) * (p < 1 ? 1 : 0)); if (conv > 0) vitA(px, py, 22 * eb(conv), conv); }
    carrot(200 + 30 * Math.sin(t * 4), 500, 0.6 * z, -1.4, 0.4, 1 - P(t, tBut + 0.4, tBut + 0.8));
    label('ORANGE COLOUR', 680, 1010, 620, 930, 'left', eo(P(t, tOrange - 0.1, tOrange + 0.2)));
    bigText('VITAMIN A', 430, 1420, 72, eo(P(t, tVit - 0.1, tVit + 0.2)), VITA);
  });

  // S3: "Your eyes build it into a light-catching protein that lets you see in dim light." — eye section, A reaches the retina, rods light up
  scene(t, tYour - 0.15, tWithout - 0.1, () => {
    const z = eo(P(t, tYour - 0.15, tYour + 0.35)); const fill = eio(P(t, tBuild - 0.2, tProtein + 0.2));
    eyeSection(430, 880, lerp(0.8, 1.15, z), { fill, lit: P(t, tDim - 0.2, tDim + 0.3), t });
    // vitamin A capsules streaming to the back of the eye
    for (let k = 0; k < 6; k++) { const st = tYour + k * 0.25, p = eo(P(t, st, st + 1.2)); if (p > 0 && p < 1) vitA(lerp(60, 640, p), 880 + Math.sin(k * 2) * 160 * (1 - p), 18, 1 - P(p, 0.85, 1)); }
    label('LIGHT-CATCHING PROTEIN', 140, 560, 640, 760, 'left', eo(P(t, tLight - 0.1, tLight + 0.2)));
    // dim light rays entering
    if (t > tDim - 0.4) { const rp = P(t, tDim - 0.4, tDim + 0.6); glowLine(() => { x.globalAlpha *= 0.8; for (const dy of [-50, 0, 50]) { x.beginPath(); x.moveTo(-20, 880 + dy * 2); x.lineTo(lerp(-20, 680, rp), lerp(880 + dy * 2, 880 + dy * 0.6, rp)); x.stroke(); } }, 4, '#B8C8FF'); }
    micro('DIM LIGHT', 160, 1240, eo(P(t, tDim - 0.1, tDim + 0.2)), '#B8C8FF', 28);
    bigText('CAUGHT', 430, 1400, 72, eo(P(t, tLight + 0.6, tDim + 0.4)), VITA);
  });

  // S4: "Without enough, you struggle to see at night." — rods empty out, face squints in the dark
  scene(t, tWithout - 0.15, tBut2 - 0.1, () => {
    const lo = eio(P(t, tWithout - 0.1, tEnough + 0.4));
    eyeSection(250, 640, 0.5, { fill: 1 - lo * 0.85, t });
    head(430, 1060, 1.15, { squint: eo(P(t, tStruggle - 0.2, tStruggle + 0.3)) });
    darkness(eo(P(t, tStruggle - 0.2, tNight2 + 0.3)), 430, 1060);
    micro('LOW ON A', 420, 640, lo, RED, 30, 'left');
    bigText('NIGHT BLINDNESS', 430, 1420, 64, eo(P(t, tNight2 - 0.2, tNight2 + 0.2)), RED);
    for (let k = 0; k < 3; k++) micro('?', 620 + k * 40, 860 - k * 30, eo(P(t, tStruggle + k * 0.2, tStruggle + 0.2 + k * 0.2)), AMB, 60);
  });

  // S5: "But your eyes only need a little." — a small cup fills to ENOUGH; the extra A bounces off
  scene(t, tBut2 - 0.15, tEat2 - 0.15, () => {
    const z = eo(P(t, tBut2 - 0.15, tBut2 + 0.3)); const lev = 0.5 * eo(P(t, tEyes2(t) , tLittle + 0.1));
    cup(430, 1150, lev, z);
    for (let k = 0; k < 8; k++) { const st = tBut2 + 0.1 + k * 0.25, f = P(t, st, st + 0.6); if (f <= 0) continue; const bounce = k >= 4;
      const py = bounce ? lerp(560, 1020, Math.min(1, f * 2)) - (f > 0.5 ? (f - 0.5) * 2 * 300 : 0) : lerp(560, 1100 - 105 * (k / 4), f); const px = 430 + (k % 3 - 1) * 40 + (bounce && f > 0.5 ? (k % 2 ? 1 : -1) * (f - 0.5) * 500 : 0);
      vitA(px, py, 20, bounce ? 1 - P(f, 0.7, 1) : 1 - P(f, 0.9, 1)); }
    bigText('ONLY A LITTLE', 430, 1420, 72, eo(P(t, tOnly - 0.1, tLittle + 0.1)), OK);
    micro('EXTRA', 720, 760, eo(P(t, tLittle, tLittle + 0.3)), AMB, 26);
  });

  // S6: "Eat 10 carrots a day for weeks, and your palms can turn orange." — carrot row counts to 10, calendar flips, palm tints orange
  scene(t, tEat2 - 0.2, tYour4 - 0.1, () => {
    const n = Math.min(10, Math.floor(1 + 9 * P(t, tEat2, tDay + 0.1)));
    for (let k = 0; k < n; k++) { const pop = eb(P(t, tEat2 + k * 0.12, tEat2 + k * 0.12 + 0.2)); carrot(150 + (k % 5) * 140, 540 + Math.floor(k / 5) * 190, 0.36 * pop, -1.57 + 0.12 * Math.sin(k), 0); }
    bigText(`${n}`, 760, 820, 90, eo(P(t, tEat2, tTen)), CAR); micro('A DAY', 760, 860, eo(P(t, tDay - 0.1, tDay + 0.2)), CAR, 26);
    // calendar
    const wk = Math.min(3, Math.floor(1 + 3 * P(t, tFor(t), tAnd(t)))); const ca = eo(P(t, tWeeks - 0.4, tWeeks));
    x.save(); x.globalAlpha *= ca; x.fillStyle = '#F2F2F2'; rr(600, 920, 220, 200, 14); x.fill(); x.fillStyle = RED; rr(600, 920, 220, 54, 14); x.fill(); x.restore();
    micro('WEEK', 710, 958, ca, '#fff', 28); bigText(`${wk}`, 710, 1090, 110, ca, INK);
    palm(330, 1160, 1.0, eio(P(t, tPalms - 0.1, tOrange2 + 0.4)), eo(P(t, tAnd(t) - 0.2, tPalms)));
    label('PALMS TURN ORANGE', 120, 1420, 300, 1300, 'left', eo(P(t, tOrange2 - 0.1, tOrange2 + 0.2)));
    micro('HARMLESS', 700, 1240, eo(P(t, tOrange2 + 0.1, tOrange2 + 0.4)), OK, 26);
  });

  // S7 (loop): back to the face in the dark room with the carrot; eyes don't glow; NIGHT VISION struck, SAME stamp
  scene(t, tYour4 - 0.15, DUR + 1, () => {
    const zoom = lerp(1.1, 1.0, eio(P(t, tYour4 - 0.15, DUR))); x.save(); x.translate(430, 960); x.scale(zoom, zoom); x.translate(-430, -960);
    head(430, 930, 1.6, { chew: Math.max(0, Math.sin(t * 14)) * 0.5, orange: 0.35 });
    carrot(700, 1120, 1.4, -0.35, 0.05); x.fillStyle = SKIN; rr(760, 1100, 200, 70, 30); x.fill();
    x.restore(); darkness(1);
    const ga = eo(P(t, tNight3 - 0.2, tNight3 + 0.1)); tag('NIGHT VISION', 60, 1374, ga);
    const sx = eo(P(t, tStays - 0.05, tStays + 0.3)); if (sx > 0) { x.save(); x.strokeStyle = '#fff'; x.lineWidth = 6; x.beginPath(); x.moveTo(70, 1406); x.lineTo(70 + 205 * sx, 1406); x.stroke(); x.restore(); }
    stamp('SAME AS BEFORE', 430, 540, 72, -0.08, t, tSame + 0.05);
    tag('STAYS THE SAME', 360, 1374, eo(P(t, tSame - 0.1, tSame + 0.2)), '#2E9E5B');
  });
  x.restore();

  captions(t, phrases, 330);
}
// small helpers for word times used above
function tSee(t) { return T('see', 3); }
function tEyes2(t) { return T('eyes', 2); }
function tFor(t) { return T('for'); }
function tAnd(t) { return T('and'); }
