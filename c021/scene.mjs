// CASE #021 — Do cats always land on their feet? (Zack-style script, blueprint visuals)
import fs from 'fs';
import { x, W, LINE, RED, INK, cl, P, eo, eio, eb, lerp, rr, rng, blueprint, buildPhrases, captions, glowLine, stamp, shake, bigText, micro, tag, makeT, paper, label } from '../lib.mjs';
const words = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url)));
export const DUR = 27.6;
const T = makeT(words), phrases = buildPhrases(words, 4);
const FUR = '#F2A24E', FURD = '#C9742A', BELLY = '#FBE3C2', OK = '#7CFFB0', AMB = '#FFD36E', WALL = '#2C4F86', WALLD = '#22406E';
function scene(t, a0, a1, fn) { if (t < a0 - 0.2 || t > a1 + 0.2) return; x.save(); x.globalAlpha = (a0 <= 0 ? 1 : P(t, a0 - 0.2, a0 + 0.15)) * (1 - P(t, a1 - 0.15, a1 + 0.15)); fn(); x.restore(); }
const sgn = v => (v < 0 ? -1 : 1);
const roll = a => { const c = Math.cos(a); return sgn(c) * Math.max(0.14, Math.abs(c)); };

// ---- tabby cat, side view, facing right. Front and back halves roll on their own (aF, aB: 0 = upright, PI = upside down).
// bend = pitch between the halves (the "bend in the middle"), legs = 0 tucked .. 1 stretched for landing.
function cat(cx, cy, s, t, aF, aB, o = {}) {
  const { a = 1, bend = 0, legs = 0.5, rot = 0, xray = 0 } = o; if (a <= 0) return;
  x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.rotate(rot); x.scale(s, s);
  const leg = (lx, ang) => { x.save(); x.translate(lx, 14); x.rotate(ang); rr(-9, 0, 18, 46 + legs * 14, 9); x.fill(); x.fillStyle = BELLY; rr(-10, 40 + legs * 14, 20, 12, 6); x.fill(); x.restore(); x.fillStyle = FUR; };
  // back half
  x.save(); x.rotate(-bend); x.scale(1, roll(aB));
  x.strokeStyle = FUR; x.lineWidth = 16; x.lineCap = 'round'; const tw = Math.sin(t * 5) * 18;
  x.beginPath(); x.moveTo(-82, -12); x.bezierCurveTo(-130, -20, -150 + tw, -70, -120 + tw, -110); x.stroke();
  x.fillStyle = FUR; leg(-70, 0.25 - legs * 0.35); leg(-42, -0.1 + legs * 0.2);
  x.beginPath(); x.ellipse(-40, 0, 52, 33, 0, 0, 7); x.fill(); x.fillStyle = BELLY; x.beginPath(); x.ellipse(-36, 16, 40, 14, 0, 0, 7); x.fill();
  x.strokeStyle = FURD; x.lineWidth = 6; for (const k of [-70, -52, -34]) { x.beginPath(); x.moveTo(k, -30); x.quadraticCurveTo(k + 6, -18, k + 2, -8); x.stroke(); }
  if (xray > 0) { x.save(); x.globalAlpha *= xray; x.strokeStyle = 'rgba(235,245,255,0.9)'; x.lineWidth = 4; x.beginPath(); x.moveTo(-80, -6); x.lineTo(0, -6); x.stroke(); for (const lx of [-70, -42]) { x.beginPath(); x.moveTo(lx, 10); x.lineTo(lx, 66); x.stroke(); } x.restore(); }
  x.restore();
  // front half
  x.save(); x.rotate(bend); x.scale(1, roll(aF));
  x.fillStyle = FUR; leg(28, -0.15 + legs * 0.1); leg(54, 0.15 - legs * 0.3);
  x.beginPath(); x.ellipse(30, -2, 50, 35, 0, 0, 7); x.fill(); x.fillStyle = BELLY; x.beginPath(); x.ellipse(34, 16, 36, 14, 0, 0, 7); x.fill();
  x.fillStyle = FUR; x.beginPath(); x.arc(92, -36, 34, 0, 7); x.fill();
  x.beginPath(); x.moveTo(70, -58); x.lineTo(76, -92); x.lineTo(92, -66); x.fill(); x.beginPath(); x.moveTo(98, -66); x.lineTo(116, -90); x.lineTo(118, -54); x.fill();
  x.fillStyle = BELLY; x.beginPath(); x.ellipse(110, -24, 16, 11, 0, 0, 7); x.fill();
  x.fillStyle = INK; x.beginPath(); x.ellipse(102, -42, 5, 8, 0, 0, 7); x.fill(); x.beginPath(); x.arc(124, -28, 4, 0, 7); x.fill();
  x.strokeStyle = FURD; x.lineWidth = 6; for (const k of [10, 28]) { x.beginPath(); x.moveTo(k, -34); x.quadraticCurveTo(k + 6, -22, k + 2, -12); x.stroke(); }
  if (xray > 0) { x.save(); x.globalAlpha *= xray; x.strokeStyle = 'rgba(235,245,255,0.9)'; x.lineWidth = 4; x.beginPath(); x.moveTo(0, -6); x.lineTo(70, -20); x.stroke(); for (const lx of [28, 54]) { x.beginPath(); x.moveTo(lx, 10); x.lineTo(lx, 66); x.stroke(); }
    x.beginPath(); x.arc(92, -36, 26, 0.3, 2.6); x.stroke(); for (let k = 0; k < 4; k++) { x.beginPath(); x.arc(30, -2, 14 + k * 7, 0.6, 2.5); x.stroke(); } x.restore(); }
  x.restore();
  x.restore();
}

// balcony: wall, door frame, railing with posts and a plant pot (always there in the loop shots)
function balcony(t, a = 1, oy = 0) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(0, oy);
  x.fillStyle = WALL; x.fillRect(0, 300, 860, 520); x.fillStyle = WALLD; for (let k = 0; k < 9; k++) x.fillRect(0, 330 + k * 56, 860, 4);
  x.fillStyle = 'rgba(10,25,55,0.7)'; rr(520, 360, 240, 420, 8); x.fill(); x.strokeStyle = LINE; x.lineWidth = 4; rr(520, 360, 240, 420, 8); x.stroke();
  x.fillStyle = '#CFD8E6'; x.fillRect(60, 800, 760, 26); x.fillRect(60, 1000, 760, 18);
  for (let k = 0; k < 13; k++) x.fillRect(74 + k * 60, 826, 10, 174);
  x.fillStyle = '#B8573A'; rr(640, 720, 90, 80, 8); x.fill(); x.fillStyle = '#4FAF6A'; for (let k = 0; k < 5; k++) { x.save(); x.translate(685, 720); x.rotate(-0.9 + k * 0.45 + Math.sin(t * 2 + k) * 0.06); rr(-8, -90, 16, 90, 8); x.fill(); x.restore(); }
  x.fillStyle = '#18315C'; x.fillRect(0, 1018, 860, 40); x.restore(); }

function stopwatch(cx, cy, r, t, frac, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy);
  x.lineWidth = 14; x.strokeStyle = 'rgba(234,242,255,0.25)'; x.beginPath(); x.arc(0, 0, r, 0, 7); x.stroke();
  x.strokeStyle = AMB; x.beginPath(); x.arc(0, 0, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac); x.stroke();
  for (let k = 0; k < 24; k++) { const q = k / 24 * Math.PI * 2; x.lineWidth = 3; x.strokeStyle = LINE; x.beginPath(); x.moveTo(Math.cos(q) * (r - 30), Math.sin(q) * (r - 30)); x.lineTo(Math.cos(q) * (r - 18), Math.sin(q) * (r - 18)); x.stroke(); }
  x.restore(); }

function arcArrow(cx, cy, r, a0, a1, a = 1, col = AMB) { if (a <= 0) return; x.save(); x.globalAlpha *= a; glowLine(() => { x.beginPath(); x.arc(cx, cy, r, a0, a1); x.stroke(); }, 6, col);
  const ex = cx + Math.cos(a1) * r, ey = cy + Math.sin(a1) * r, d = a1 + Math.PI / 2; x.fillStyle = col; x.beginPath(); x.moveTo(ex + Math.cos(d) * 22, ey + Math.sin(d) * 22); x.lineTo(ex + Math.cos(d + 2.3) * 18, ey + Math.sin(d + 2.3) * 18); x.lineTo(ex + Math.cos(d - 2.3) * 18, ey + Math.sin(d - 2.3) * 18); x.closePath(); x.fill(); x.restore(); }

function speedLines(t, a, n = 18, seed = 3) { if (a <= 0) return; const r = rng(seed); x.save(); x.globalAlpha *= a * 0.5; x.strokeStyle = LINE; x.lineWidth = 3; x.lineCap = 'round';
  for (let k = 0; k < n; k++) { const lx = 80 + r() * 720, sp = 900 + r() * 600, ph = (t * sp + r() * 2000) % 1400; x.beginPath(); x.moveTo(lx, 1500 - ph); x.lineTo(lx, 1500 - ph - 60 - r() * 80); x.stroke(); } x.restore(); }

export function frame(t) {
  blueprint(t, 'CASE #021');
  const tSlips = T('slips'), tBal = T('balcony'), tFeet = T('feet'), tIn = T('in'), tAir = T('air'), tBends = T('bends'), tMid = T('middle'), tTw = T('twists'), tFront = T('front'), tFirst = T('first'),
    tThen = T('then'), tSw = T('swings'), tBack = T('back'), tFol = T('follow'), tBut = T('but'), tTime = T('time'), tFrom = T('from'), tShort = T('short'), tDrop = T('drop'), tHit = T('hit'), tGround = T('ground'),
    tFin = T('finishes'), tTurn = T('turning'), tAnd2 = T('and', 2), tHigh = T('high'), tWin = T('window'), tEven = T('even'), tPerf = T('perfect'), tLand = T('landing'), tBr = T('broken'), tLegs = T('legs'), tBr2 = T('broken', 2), tJaw = T('jaw'), tPunc = T('punctured'), tLungs = T('lungs');
  const tEnd = tLungs + 0.75;
  x.save(); shake(t, [tGround + 0.1, tLand + 0.05], 14);

  // S1 (frame 1): cat already tipping off the balcony railing and dropping, wind lines; MYTH tag on "feet"
  scene(t, 0, tIn, () => {
    balcony(t, 1, lerp(0, -260, eio(P(t, 1.2, tIn)))); // camera follows the fall
    const tip = eio(P(t, -0.35, 1.0)), fall = eio(P(t, 0.7, tIn + 0.2));
    const cy = lerp(760, 1250, fall), rot = lerp(-0.2, 1.2, tip) + fall * 1.6;
    speedLines(t, P(t, 0.9, 1.4), 14, 5);
    cat(lerp(420, 470, fall), cy, 1.35, t, tip * Math.PI * 0.9 + fall * 0.1, tip * Math.PI * 0.8 + fall * 0.2, { rot: rot * 0.3, legs: 0.9 * (1 - fall) });
    // paw scrabble marks on the rail
    const sm = 1 - P(t, 1.2, 2.2); if (sm > 0) { x.save(); x.globalAlpha *= sm; x.strokeStyle = LINE; x.lineWidth = 4; for (let k = 0; k < 4; k++) { x.beginPath(); x.moveTo(380 + k * 16, 796); x.lineTo(372 + k * 16, 780); x.stroke(); } x.restore(); }
    tag('MYTH: CATS ALWAYS LAND ON THEIR FEET', 60, 1330, eo(P(t, tProb() - 0.1, tProb() + 0.25)));
    const fp = eb(P(t, tFeet - 0.1, tFeet + 0.25)); if (fp > 0) { x.save(); x.translate(700, 560); x.scale(fp, fp); x.fillStyle = 'rgba(234,242,255,0.92)'; x.beginPath(); x.arc(0, 0, 70, 0, 7); x.fill(); x.beginPath(); x.arc(-56, 66, 14, 0, 7); x.fill();
      x.fillStyle = INK; x.beginPath(); x.ellipse(0, 14, 24, 20, 0, 0, 7); x.fill(); for (const [px, py] of [[-26, -16], [-9, -30], [9, -30], [26, -16]]) { x.beginPath(); x.ellipse(px, py, 9, 11, 0, 0, 7); x.fill(); } x.restore(); }
  });
  function tProb() { return T('probably'); }

  // S2: mid-air blueprint — spine bends, front half rolls upright first, then the back half follows
  scene(t, tIn - 0.05, tBut - 0.05, () => {
    speedLines(t, 1, 22, 9);
    const bp = eio(P(t, tBends - 0.1, tMid + 0.3)) * (1 - eio(P(t, tFol, tFol + 0.6)));
    const aF = Math.PI * (1 - eio(P(t, tTw - 0.05, tFirst + 0.35)));
    const aB = Math.PI * (1 - eio(P(t, tSw - 0.1, tFol + 0.2)));
    const bob = Math.sin(t * 2.2) * 10;
    cat(450, 1000 + bob, 2.3, t, aF, aB, { bend: bp * 0.32, legs: 0.2 + 0.6 * P(t, tFol, tFol + 0.5) });
    // spine line + bend marker
    const sl = eo(P(t, tBends - 0.15, tBends + 0.2)); if (sl > 0) { x.save(); x.globalAlpha *= sl * (1 - P(t, tFol + 0.3, tFol + 0.7)); x.setLineDash([14, 10]); glowLine(() => { x.beginPath(); x.moveTo(270, 1000 + bob + bp * 50); x.lineTo(450, 1000 + bob); x.lineTo(660, 1000 + bob + bp * 50); x.stroke(); }, 3); x.setLineDash([]);
      x.strokeStyle = RED; x.lineWidth = 5; x.beginPath(); x.arc(450, 1000 + bob, 26, 0, 7); x.stroke(); x.restore();
      label('BENDS HERE', 300, 720, 446, 980 + bob, 'left', sl * (1 - P(t, tTw - 0.2, tTw))); }
    arcArrow(620, 960 + bob, 150, -2.6, -2.6 + 2.4 * eo(P(t, tFront - 0.1, tFirst)), P(t, tTw - 0.1, tTw + 0.1) * (1 - P(t, tThen, tThen + 0.3)), AMB);
    label('FRONT HALF TURNS FIRST', 120, 640, 560, 940 + bob, 'left', eo(P(t, tFront - 0.1, tFront + 0.2)) * (1 - P(t, tThen - 0.1, tThen + 0.2)));
    arcArrow(290, 960 + bob, 150, -0.6, -0.6 - 2.4 * eo(P(t, tBack - 0.1, tFol + 0.1)), P(t, tSw - 0.1, tSw + 0.1) * (1 - P(t, tBut - 0.4, tBut - 0.1)), '#5CC8FF');
    label('BACK HALF FOLLOWS', 120, 1360, 330, 1030 + bob, 'left', eo(P(t, tBack - 0.1, tBack + 0.2)));
    micro('IN THE AIR', 450, 560, eo(P(t, tIn, tAir)) * (1 - P(t, tBends + 0.4, tBends + 0.8)), AMB, 34);
  });

  // S3: "But that takes time." — stopwatch ring fills while a small cat replays the turn
  scene(t, tBut - 0.1, tFrom - 0.05, () => {
    const fr = eio(P(t, tBut, tTime + 0.6)); stopwatch(450, 960, 300, t, fr, 1);
    cat(450, 1000, 1.6, t, Math.PI * (1 - eio(P(fr, 0.05, 0.55))), Math.PI * (1 - eio(P(fr, 0.4, 0.95))), { legs: 0.3 + 0.6 * fr });
    bigText('IT TAKES TIME', 450, 1400, 84, eo(P(t, tTime - 0.15, tTime + 0.1)), AMB);
  });

  // S4: short drop — cat slides off a low ledge, hits the floor half-turned
  const FL = 1330;
  scene(t, tFrom - 0.1, tAnd2 - 0.05, () => {
    x.save(); x.fillStyle = '#18315C'; x.fillRect(0, FL, 860, 120); x.fillStyle = '#CFD8E6'; x.fillRect(0, FL, 860, 6);
    x.fillStyle = '#3B6AAE'; rr(80, 1020, 380, 34, 6); x.fill(); x.fillRect(100, 1054, 20, FL - 1054); x.fillRect(420, 1054, 20, FL - 1054); x.restore();
    // ruler: short height
    const ra = eo(P(t, tShort - 0.2, tShort + 0.1)); if (ra > 0) { x.save(); x.globalAlpha *= ra; glowLine(() => { x.beginPath(); x.moveTo(760, 1030); x.lineTo(760, FL); x.moveTo(735, 1030); x.lineTo(785, 1030); x.moveTo(735, FL); x.lineTo(785, FL); x.stroke(); }, 3, AMB); for (let k = 1; k < 6; k++) { x.strokeStyle = AMB; x.lineWidth = 2; x.beginPath(); x.moveTo(748, 1030 + k * 50); x.lineTo(772, 1030 + k * 50); x.stroke(); } x.restore();
      micro('SHORT DROP', 760, 990, ra, AMB, 28); }
    const fp = eio(P(t, tDrop - 0.1, tGround + 0.05)); const aF = Math.PI * (1 - 0.5 * eio(P(t, tDrop, tGround + 0.1))), aB = Math.PI * (1 - 0.2 * eio(P(t, tDrop + 0.2, tGround + 0.1)));
    const onFloor = t > tGround + 0.05;
    const cy = onFloor ? FL - 40 : lerp(960, FL - 40, fp * fp), cx = lerp(380, 560, fp);
    cat(cx, cy, 1.3, t, onFloor ? Math.PI * 0.5 : aF, onFloor ? Math.PI * 0.75 : aB, { rot: onFloor ? 0.1 : -0.1, legs: 0.2 });
    if (t > tGround && t < tGround + 0.5) { x.save(); x.globalAlpha *= 1 - P(t, tGround, tGround + 0.5); x.strokeStyle = LINE; x.lineWidth = 4; for (let k = 0; k < 7; k++) { const q = Math.PI + k * Math.PI / 6; x.beginPath(); x.moveTo(560 + Math.cos(q) * 90, FL + Math.sin(q) * 40); x.lineTo(560 + Math.cos(q) * 150, FL + Math.sin(q) * 80); x.stroke(); } x.restore(); }
    // turn meter: stops half way
    const ma = eo(P(t, tHit - 0.2, tHit + 0.1)); if (ma > 0) { const fr = 0.5 * eio(P(t, tDrop, tGround + 0.1)); x.save(); x.globalAlpha *= ma; x.fillStyle = 'rgba(6,18,44,0.85)'; rr(120, 560, 620, 170, 16); x.fill();
      x.font = '26px PM'; x.fillStyle = 'rgba(234,242,255,0.75)'; x.textAlign = 'left'; x.fillText('TURN COMPLETE', 150, 610); x.fillStyle = 'rgba(234,242,255,0.2)'; rr(150, 640, 560, 44, 22); x.fill(); x.fillStyle = AMB; rr(150, 640, 560 * fr, 44, 22); x.fill();
      x.font = '44px BC8'; x.textAlign = 'right'; x.fillStyle = LINE; x.fillText(Math.round(fr * 100) + '%', 710, 612); x.restore(); }
    stamp('NOT FINISHED', 450, 830, 92, -0.06, t, tTurn);
  });

  // S5: high window — long fall past windows, perfect landing, then x-ray injuries
  scene(t, tAnd2 - 0.1, tEnd, () => {
    const pan = eio(P(t, tAnd2, tLand)); const oy = -pan * 1500;
    x.save(); x.translate(0, oy);
    x.fillStyle = WALL; x.fillRect(90, 380, 520, 2300); x.fillStyle = WALLD; x.fillRect(90, 380, 520, 12);
    for (let r = 0; r < 9; r++) for (let c = 0; c < 3; c++) { const wx = 130 + c * 160, wy = 460 + r * 240; x.fillStyle = r === 0 && c === 1 ? '#FFD36E' : 'rgba(10,25,55,0.75)'; rr(wx, wy, 120, 160, 6); x.fill(); x.strokeStyle = LINE; x.lineWidth = 3; rr(wx, wy, 120, 160, 6); x.stroke(); }
    x.fillStyle = '#18315C'; x.fillRect(0, 2680, 900, 300); x.fillStyle = '#CFD8E6'; x.fillRect(0, 2680, 900, 6);
    x.restore();
    micro('HIGH WINDOW', 600, 560 + oy, eo(P(t, tHigh - 0.2, tHigh + 0.1)), AMB, 30);
    const gy = 2680 + oy; const fall = eio(P(t, tWin - 0.1, tLand));
    const turn = eio(P(t, tWin + 0.1, tPerf));
    const landed = t >= tLand;
    const cy = landed ? gy - 120 : lerp(620 + oy * 0 + 0, gy - 120, fall);
    speedLines(t, (1 - P(t, tLand - 0.2, tLand)) * P(t, tWin, tWin + 0.3), 20, 11);
    const xr = eo(P(t, tBr - 0.2, tBr + 0.2));
    if (xr > 0) { x.save(); x.globalAlpha *= xr * 0.8; x.fillStyle = 'rgba(4,10,28,0.9)'; x.fillRect(0, 0, W, 1920); x.restore(); }
    cat(450, landed ? gy - 120 : Math.min(cy, gy - 120), 2.0, t, Math.PI * (1 - turn), Math.PI * (1 - eio(P(t, tWin + 0.4, tPerf + 0.3))), { legs: landed ? 1 : 0.3 + 0.7 * turn, xray: xr, a: 1 - xr * 0.55 });
    if (landed) { const ck = eb(P(t, tLand, tLand + 0.25)) * (1 - P(t, tBr - 0.2, tBr)); if (ck > 0) { x.save(); x.translate(700, gy - 360); x.scale(ck, ck); x.fillStyle = '#2E9E5B'; x.beginPath(); x.arc(0, 0, 56, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 12; x.lineCap = 'round'; x.beginPath(); x.moveTo(-24, 2); x.lineTo(-6, 22); x.lineTo(26, -18); x.stroke(); x.restore(); }
      micro('ON ITS FEET', 450, gy - 380, ck, OK, 34); }
    // injury marks timed to the words (cat at 450, gy-120, scale 2)
    const cY = gy - 120;
    const crack = (px, py, a0) => { const a = eo(P(t, a0 - 0.1, a0 + 0.15)); if (a <= 0) return; x.save(); x.globalAlpha *= a; x.strokeStyle = RED; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.moveTo(px - 20, py - 18); x.lineTo(px + 6, py - 2); x.lineTo(px - 8, py + 8); x.lineTo(px + 20, py + 22); x.stroke(); x.restore(); };
    crack(450 - 70 * 2, cY + 60 * 2 - 20, tLegs); crack(450 + 54 * 2, cY + 60 * 2 - 20, tLegs + 0.1);
    label('BROKEN LEGS', 120, cY + 230, 450 + 54 * 2, cY + 110, 'left', eo(P(t, tLegs - 0.1, tLegs + 0.2)));
    crack(450 + 112 * 2, cY - 30 * 2 + 20, tJaw);
    label('BROKEN JAW', 860 - 40, cY - 300, 450 + 112 * 2, cY - 40, 'right', eo(P(t, tJaw - 0.1, tJaw + 0.2)));
    const lu = eo(P(t, tLungs - 0.15, tLungs + 0.2)); if (lu > 0) { x.save(); x.globalAlpha *= lu * (0.75 + 0.25 * Math.sin(t * 12)); const g = x.createRadialGradient(450 + 60, cY - 4, 10, 450 + 60, cY - 4, 90); g.addColorStop(0, 'rgba(232,69,60,0.95)'); g.addColorStop(1, 'rgba(232,69,60,0)'); x.fillStyle = g; x.beginPath(); x.arc(450 + 60, cY - 4, 90, 0, 7); x.fill(); x.restore(); }
    label('PUNCTURED LUNGS', 120, cY - 260, 450 + 50, cY - 10, 'left', lu);
  });

  // S6 loop: back to the balcony — cat sits on the rail, tail swishing, starting to slip (matches frame 1)
  scene(t, tEnd, DUR + 1, () => {
    balcony(t, 1, 0);
    const tip = 0.07 * eio(P(t, tEnd + 0.6, DUR));
    cat(420, 760, 1.35, t, tip * Math.PI * 0.9, tip * Math.PI * 0.8, { rot: lerp(-0.2, 1.2, tip) * 0.3, legs: 0.9 });
  });
  x.restore();
  captions(t, phrases);
}
