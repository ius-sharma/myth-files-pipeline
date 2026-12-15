// CASE #023 — Do you really need 8 glasses of water a day? (Zack-style script, blueprint visuals)
import fs from 'fs';
import { x, W, LINE, RED, INK, cl, P, eo, eio, eb, lerp, rr, rng, blueprint, buildPhrases, captions, glowLine, stamp, shake, bigText, micro, tag, makeT, paper, label } from '../lib.mjs';
const words = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url)));
export const DUR = 29.8;
const T = makeT(words), phrases = buildPhrases(words, 4);
const WAT = '#5CC8FF', WATD = '#2C8FD6', FOODC = '#7CFFB0', OK = '#7CFFB0', AMB = '#FFD36E', BLOOD = '#D9473F', SALT = '#F4F7FB', SKIN = '#E7A97F', KID = '#B5523F';
function scene(t, a0, a1, fn) { if (t < a0 - 0.2 || t > a1 + 0.2) return; x.save(); x.globalAlpha = (a0 <= 0 ? 1 : P(t, a0 - 0.2, a0 + 0.15)) * (1 - P(t, a1 - 0.15, a1 + 0.15)); fn(); x.restore(); }

// a drinking glass, bottom-centre at (cx, by); level 0..1; tilt in radians around its base
function glass(cx, by, w, h, level, o = {}) { const { a = 1, tilt = 0, s = 1, slosh = 0, t = 0, ghost = false } = o; if (a <= 0) return;
  x.save(); x.globalAlpha *= a; x.translate(cx, by); x.rotate(tilt); x.scale(s, s);
  const tw = w, bw = w * 0.8; const path = () => { x.beginPath(); x.moveTo(-tw / 2, -h); x.lineTo(-bw / 2, 0); x.lineTo(bw / 2, 0); x.lineTo(tw / 2, -h); };
  if (level > 0.001) { x.save(); path(); x.closePath(); x.clip(); x.rotate(-tilt); const ly = -h * level; const g = x.createLinearGradient(0, ly, 0, 40); g.addColorStop(0, WAT); g.addColorStop(1, WATD); x.fillStyle = g;
    x.beginPath(); x.moveTo(-tw, ly); for (let i = 0; i <= 20; i++) x.lineTo(-tw + i * tw / 10, ly + Math.sin(i * 0.9 + t * 7) * (3 + slosh * 10)); x.lineTo(tw, 60); x.lineTo(-tw, 60); x.closePath(); x.fill();
    x.fillStyle = 'rgba(255,255,255,0.5)'; const r = rng(5); for (let k = 0; k < 6; k++) { const bx = (r() - 0.5) * bw * 0.7, by2 = -((t * 60 + k * 37) % Math.max(10, h * level)); x.beginPath(); x.arc(bx, by2, 3 + r() * 3, 0, 7); x.fill(); } x.restore(); }
  path(); x.strokeStyle = ghost ? 'rgba(234,242,255,0.45)' : LINE; x.lineWidth = 5; x.lineJoin = 'round'; x.stroke();
  x.strokeStyle = 'rgba(255,255,255,0.35)'; x.lineWidth = 6; x.beginPath(); x.moveTo(-tw / 2 + 14, -h + 16); x.lineTo(-bw / 2 + 12, -14); x.stroke();
  x.restore(); }

// simple person outline (head + torso) used as a "water tank"
function tankPath() { x.beginPath(); x.arc(450, 640, 80, 0, 7); x.moveTo(330, 760); x.quadraticCurveTo(450, 720, 570, 760); x.lineTo(610, 1000); x.lineTo(580, 1380); x.lineTo(320, 1380); x.lineTo(290, 1000); x.closePath(); }
function tank(t, foodLvl, drinkLvl, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a;
  x.save(); tankPath(); x.clip(); const top = 560, bot = 1380, H = bot - top;
  const fy = bot - H * foodLvl; x.fillStyle = FOODC; x.globalAlpha *= 0.85; x.fillRect(200, fy, 500, bot - fy);
  const dy = fy - H * drinkLvl; const g = x.createLinearGradient(0, dy, 0, fy); g.addColorStop(0, WAT); g.addColorStop(1, WATD); x.fillStyle = g;
  x.beginPath(); x.moveTo(200, dy); for (let i = 0; i <= 25; i++) x.lineTo(200 + i * 20, dy + Math.sin(i + t * 6) * 5); x.lineTo(700, fy); x.lineTo(200, fy); x.closePath(); x.fill(); x.restore();
  glowLine(() => { tankPath(); x.stroke(); }, 5); x.restore(); }

function cup(cx, cy, kind, s = 1, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s);
  if (kind === 'tea') { x.fillStyle = '#F6EEDB'; x.beginPath(); x.moveTo(-60, -40); x.lineTo(60, -40); x.quadraticCurveTo(56, 40, 0, 44); x.quadraticCurveTo(-56, 40, -60, -40); x.fill(); x.strokeStyle = '#F6EEDB'; x.lineWidth = 10; x.beginPath(); x.arc(66, -4, 20, -1.3, 1.3); x.stroke(); x.fillStyle = '#B5772E'; x.beginPath(); x.ellipse(0, -40, 58, 10, 0, 0, 7); x.fill(); x.fillStyle = '#E9DCBE'; x.beginPath(); x.ellipse(0, 52, 90, 12, 0, 0, 7); x.fill(); }
  else if (kind === 'coffee') { x.fillStyle = '#E8453C'; rr(-50, -60, 100, 120, 12); x.fill(); x.strokeStyle = '#E8453C'; x.lineWidth = 12; x.beginPath(); x.arc(56, 0, 26, -1.3, 1.3); x.stroke(); x.fillStyle = '#4A2C1E'; x.beginPath(); x.ellipse(0, -58, 48, 9, 0, 0, 7); x.fill(); }
  else { x.fillStyle = '#FFFFFF'; x.beginPath(); x.moveTo(-40, -70); x.lineTo(40, -70); x.lineTo(32, 60); x.lineTo(-32, 60); x.closePath(); x.fill(); x.strokeStyle = LINE; x.lineWidth = 4; x.stroke(); }
  // steam
  if (kind !== 'milk') { x.strokeStyle = 'rgba(234,242,255,0.6)'; x.lineWidth = 4; for (let k = -1; k <= 1; k++) { x.beginPath(); for (let i = 0; i < 10; i++) { const yy = -70 - i * 8; x.lineTo(k * 20 + Math.sin(i * 0.8 + cx * 0.01 + Date.now() * 0) * 8, yy); } x.stroke(); } }
  x.restore(); }

function check(cx, cy, s, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s); x.fillStyle = '#2E9E5B'; x.beginPath(); x.arc(0, 0, 40, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 9; x.lineCap = 'round'; x.beginPath(); x.moveTo(-17, 1); x.lineTo(-4, 15); x.lineTo(19, -13); x.stroke(); x.restore(); }

// row of 8 glasses at the bottom (frame 1 / payoff)
function eightRow(t, levels, a = 1, y = 1380) { for (let k = 0; k < 8; k++) { const cx = 110 + k * 92; glass(cx, y, 70, 120, levels[k] ?? 1, { a, t: t + k, s: 1 }); } }

function droplet(cx, cy, s, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s); x.fillStyle = WAT; x.beginPath(); x.moveTo(0, -30); x.quadraticCurveTo(24, 0, 0, 22); x.quadraticCurveTo(-24, 0, 0, -30); x.fill(); x.fillStyle = 'rgba(255,255,255,0.6)'; x.beginPath(); x.arc(-6, 0, 5, 0, 7); x.fill(); x.restore(); }

export function frame(t) {
  blueprint(t, 'CASE #023');
  const tForce = T('force'), t8 = T('8'), tGl = T('glasses'), tDay = T('day'), tProb = T('probably'), tBody = T('body'), tEvery = T('every'), tDrop = T('drop'),
    tBut = T('but'), t20 = T('20'), tFood = T('food'), tEat = T('eat'), tTea = T('tea'), tCof = T('coffee'), tMilk = T('milk'), tCount = T('count'),
    tAs = T('as'), tLose = T('lose'), tBlood = T('blood'), tSalt = T('saltier'), tBrain = T('brain'), tThirst = T('thirst'),
    tThen = T('then'), tKid = T('kidneys'), tHold = T('hold'), tPee = T('pee'), tLess = T('less'),
    tSo = T('so', 2), tHealthy = T('healthy'), tNo = T('no'), tMagic = T('magic'), t8b = T('8', 2), tYou = T('you', 6), tDrink = T('drink'), tThirsty = T("you're") ;
  x.save(); shake(t, [t8b + 0.05], 14);

  // S1 (frame 1): a big glass already being gulped, row of glasses ticks off; MYTH tag
  scene(t, 0, tBut - 0.1, () => {
    const gulp = 1 - 0.5 * eio(P(t, 0, tDay + 0.4)); const tilt = -0.5 - 0.25 * Math.sin(t * 2.2) * (1 - P(t, tBody, tDrop));
    // mouth/profile silhouette top-left
    x.save(); x.fillStyle = SKIN; x.beginPath(); x.moveTo(60, 520); x.quadraticCurveTo(240, 500, 260, 640); x.lineTo(300, 690); x.lineTo(262, 712); x.quadraticCurveTo(268, 760, 230, 790); x.quadraticCurveTo(180, 820, 160, 880); x.lineTo(60, 880); x.closePath(); x.fill();
    x.fillStyle = '#9E5A3E'; x.beginPath(); x.ellipse(274, 744, 16, 8 + 6 * Math.abs(Math.sin(t * 6)), 0.2, 0, 7); x.fill(); x.restore();
    glass(400, 900, 150, 240, gulp, { tilt, t, slosh: 1 });
    // stream from glass into mouth
    if (t < tDrop) { x.save(); x.strokeStyle = WAT; x.lineWidth = 10; x.lineCap = 'round'; x.beginPath(); x.moveTo(330, 700); x.quadraticCurveTo(300, 720, 285, 742); x.stroke(); x.restore(); }
    // gulp counter rings around the throat
    for (let k = 0; k < 3; k++) { const ph = ((t * 1.6) + k / 3) % 1; x.save(); x.globalAlpha *= (1 - ph) * 0.6; x.strokeStyle = WAT; x.lineWidth = 4; x.beginPath(); x.ellipse(170, 820 + ph * 60, 40 + ph * 20, 10, 0, 0, 7); x.stroke(); x.restore(); }
    // 8 glasses, ticking empty one by one from "8"
    const done = Math.floor(lerp(0, 8, P(t, t8, tDrop)));
    eightRow(t, Array.from({ length: 8 }, (_, k) => k < done ? 0.08 : 1), eo(P(t, t8 - 0.2, t8 + 0.2)), 1330);
    for (let k = 0; k < done; k++) check(110 + k * 92, 1160, 0.55);
    const ca = eb(P(t, t8 - 0.1, t8 + 0.2)); if (ca > 0) bigText('8 A DAY', 640, 1110, 110 * ca, ca, AMB);
    tag('MYTH: YOUR BODY NEEDS 8 GLASSES', 60, 1374, eo(P(t, tProb - 0.1, tProb + 0.2)) * (1 - P(t, tDrop + 0.2, tBut)));
    const dp = P(t, tEvery, tDrop + 0.4); if (dp > 0 && dp < 1) droplet(640, lerp(820, 1000, eio(dp)), 1.6, 1 - P(dp, 0.85, 1));
  });

  // S2: 20% of your water already comes from food — the body tank fills with green food-water
  scene(t, tBut - 0.15, tTea - 0.1, () => {
    const fl = 0.2 * eio(P(t, t20 - 0.1, tEat)); tank(t, fl, 0, eo(P(t, tBut - 0.15, tBut + 0.3)));
    const foods = [['melon', 160, tFood - 0.4], ['soup', 740, tFood - 0.1], ['apple', 180, tFood + 0.25], ['orange', 720, tEat]];
    foods.forEach(([k, fx, t0]) => { const p = P(t, t0, t0 + 0.7); if (p <= 0) return; const yy = lerp(600, 1300, eio(p)), xx = lerp(fx, 450, eio(p)); x.save(); x.globalAlpha *= 1 - P(p, 0.85, 1); x.translate(xx, yy); x.rotate(p * 2);
      if (k === 'melon') { x.fillStyle = '#2E9E5B'; x.beginPath(); x.arc(0, 0, 60, 0, Math.PI); x.fill(); x.fillStyle = '#FF6B6B'; x.beginPath(); x.arc(0, 0, 50, 0, Math.PI); x.fill(); x.fillStyle = INK; for (let s = 0; s < 5; s++) { x.beginPath(); x.ellipse(-30 + s * 15, 20 + (s % 2) * 10, 3, 6, 0, 0, 7); x.fill(); } }
      else if (k === 'soup') { x.fillStyle = '#F6EEDB'; x.beginPath(); x.arc(0, 0, 60, 0, Math.PI); x.fill(); x.fillStyle = '#E0A43A'; x.beginPath(); x.ellipse(0, 0, 60, 12, 0, 0, 7); x.fill(); }
      else if (k === 'apple') { x.fillStyle = '#E8453C'; x.beginPath(); x.arc(-16, 0, 34, 0, 7); x.arc(16, 0, 34, 0, 7); x.fill(); x.fillStyle = '#2E9E5B'; x.beginPath(); x.ellipse(10, -44, 16, 8, -0.5, 0, 7); x.fill(); }
      else { x.fillStyle = '#FF9F3D'; x.beginPath(); x.arc(0, 0, 44, 0, 7); x.fill(); x.strokeStyle = '#FFD9A8'; x.lineWidth = 3; for (let s = 0; s < 6; s++) { x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(s) * 40, Math.sin(s) * 40); x.stroke(); } }
      x.restore(); });
    const pa = eb(P(t, t20 - 0.1, t20 + 0.2)); if (pa > 0) { bigText('20%', 720, 1150, 130 * pa, pa, OK); micro('FROM FOOD', 720, 1210, pa, OK, 32); }
    label('ALREADY IN YOU', 620, 1290, 470, 1340, 'left', eo(P(t, tAlready(), tAlready() + 0.3)));
  });

  // S3: tea, coffee and milk count too — each cup tips into the tank, blue rises
  scene(t, tTea - 0.15, tAs - 0.1, () => {
    const rise = 0.12 * eio(P(t, tTea, tCount + 0.3)); tank(t, 0.2, rise, 1);
    [['tea', 160, 640, tTea], ['coffee', 740, 700, tCof], ['milk', 160, 1000, tMilk]].forEach(([k, cx, cy, t0]) => { const p = eb(P(t, t0 - 0.15, t0 + 0.2)); cup(cx, cy, k, 0.9 * p, p);
      const pour = P(t, t0 + 0.2, t0 + 0.8); if (pour > 0 && pour < 1) { x.save(); x.globalAlpha *= 1 - pour; x.strokeStyle = WAT; x.lineWidth = 8; x.setLineDash([14, 12]); x.lineDashOffset = -t * 120; x.beginPath(); x.moveTo(cx, cy); x.quadraticCurveTo((cx + 450) / 2, cy - 120, 450, 1100); x.stroke(); x.restore(); }
      micro('COUNTS', cx, cy + 110, eo(P(t, tCount - 0.1, tCount + 0.2)), OK, 30); check(cx + 70, cy - 60, 0.6, eb(P(t, tCount - 0.05, tCount + 0.25))); });
  });

  // S4: lose water -> blood gets saltier -> brain switches on thirst
  scene(t, tAs - 0.15, tThen - 0.1, () => {
    // blood vessel cross-section on the left
    const vz = eo(P(t, tAs - 0.15, tAs + 0.3)); x.save(); x.translate(320, 1000); x.scale(vz, vz);
    x.fillStyle = '#7A1E22'; x.beginPath(); x.arc(0, 0, 230, 0, 7); x.fill(); x.fillStyle = '#3B0D10'; x.beginPath(); x.arc(0, 0, 200, 0, 7); x.fill();
    x.save(); x.beginPath(); x.arc(0, 0, 200, 0, 7); x.clip();
    const r = rng(11); for (let k = 0; k < 22; k++) { const ang = r() * 7 + t * (0.3 + r() * 0.4), rad = r() * 170; x.fillStyle = BLOOD; x.beginPath(); x.ellipse(Math.cos(ang) * rad, Math.sin(ang) * rad, 26, 17, ang, 0, 7); x.fill(); x.fillStyle = '#A8322C'; x.beginPath(); x.ellipse(Math.cos(ang) * rad, Math.sin(ang) * rad, 11, 7, ang, 0, 7); x.fill(); }
    const nSalt = Math.floor(lerp(6, 46, P(t, tLose, tSalt + 0.4))); for (let k = 0; k < nSalt; k++) { const ang = r() * 7 - t * 0.5, rad = r() * 185; x.save(); x.translate(Math.cos(ang) * rad, Math.sin(ang) * rad); x.rotate(ang); x.fillStyle = SALT; x.fillRect(-6, -6, 12, 12); x.restore(); }
    x.restore(); x.restore();
    label('SALTIER', 120, 690, 280, 860, 'left', eo(P(t, tSalt - 0.1, tSalt + 0.2)));
    // water drops leaving at "lose"
    for (let k = 0; k < 4; k++) { const p = P(t, tLose + k * 0.15, tLose + 0.9 + k * 0.15); if (p > 0 && p < 1) droplet(320 + (k - 1.5) * 60, lerp(1000, 1420, eio(p)), 0.9, 1 - p); }
    // brain on the right with a thirst meter
    const ba = eo(P(t, tBrain - 0.2, tBrain + 0.15)); if (ba > 0) { x.save(); x.globalAlpha *= ba; x.translate(660, 720); const glow = P(t, tThirst - 0.2, tThirst + 0.2);
      if (glow > 0) { const g = x.createRadialGradient(0, 0, 20, 0, 0, 200); g.addColorStop(0, `rgba(255,122,61,${0.6 * glow})`); g.addColorStop(1, 'rgba(255,122,61,0)'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 200, 0, 7); x.fill(); }
      x.fillStyle = '#F2B8C6'; x.beginPath(); x.ellipse(0, 0, 130, 96, 0, 0, 7); x.fill(); x.strokeStyle = '#C97A8E'; x.lineWidth = 6; x.beginPath(); x.moveTo(0, -94); x.lineTo(0, 90); x.stroke();
      for (let k = 0; k < 5; k++) { x.beginPath(); x.arc(-60 + (k % 2) * 30, -50 + k * 24, 24, 0.2, 2.6); x.stroke(); x.beginPath(); x.arc(60 - (k % 2) * 30, -50 + k * 24, 24, 0.6, 3); x.stroke(); }
      x.restore();
      // meter
      const lv = eio(P(t, tSwitch(), tThirst + 0.3)); x.save(); x.globalAlpha *= ba; x.fillStyle = 'rgba(6,18,44,0.85)'; rr(600, 880, 130, 440, 14); x.fill(); x.strokeStyle = LINE; x.lineWidth = 4; rr(600, 880, 130, 440, 14); x.stroke();
      const hh = 400 * lv; x.fillStyle = lv > 0.8 ? '#FF7A3D' : AMB; rr(615, 1300 - hh, 100, hh, 8); x.fill(); x.restore();
      micro('THIRST', 665, 1370, ba, AMB, 34); }
    stamp('THIRSTY', 470, 1440, 90, -0.08, t, tThirst + 0.15);
  });

  // S5: kidneys hold back water, so you pee less — a valve on the kidney closes, the drip slows
  scene(t, tThen - 0.15, tSo - 0.1, () => {
    const za = eo(P(t, tThen - 0.15, tThen + 0.3)); x.save(); x.globalAlpha *= za;
    const kid = (cx, flip) => { x.save(); x.translate(cx, 860); x.scale(flip, 1); x.fillStyle = KID; x.beginPath(); x.moveTo(0, -150); x.bezierCurveTo(130, -170, 140, 150, 0, 150); x.bezierCurveTo(-40, 150, -50, 60, -20, 0); x.bezierCurveTo(-50, -60, -40, -150, 0, -150); x.fill();
      x.fillStyle = '#8E3A2D'; x.beginPath(); x.ellipse(30, 0, 40, 80, 0, 0, 7); x.fill(); x.restore(); };
    kid(250, -1); kid(650, 1);
    // ureters to a bladder
    glowLine(() => { x.beginPath(); x.moveTo(270, 900); x.quadraticCurveTo(330, 1100, 420, 1180); x.moveTo(630, 900); x.quadraticCurveTo(570, 1100, 480, 1180); x.stroke(); }, 6, AMB);
    x.fillStyle = 'rgba(255,211,110,0.35)'; x.beginPath(); x.ellipse(450, 1250, 110, 80, 0, 0, 7); x.fill(); x.strokeStyle = AMB; x.lineWidth = 5; x.stroke();
    // valve on each ureter turning shut at "hold"
    const v = eio(P(t, tHold - 0.1, tBack() + 0.3)); [[300, 1040], [600, 1040]].forEach(([vx, vy]) => { x.save(); x.translate(vx, vy); x.rotate(v * Math.PI / 2); x.fillStyle = RED; rr(-40, -10, 80, 20, 8); x.fill(); x.fillStyle = INK; x.beginPath(); x.arc(0, 0, 12, 0, 7); x.fill(); x.restore(); });
    label('HOLD WATER', 560, 640, 640, 760, 'left', eo(P(t, tHold - 0.1, tHold + 0.2)));
    // drip from bladder: fast before, slow after "pee less"
    const rate = lerp(5, 0.9, P(t, tPee - 0.2, tLess + 0.2)); const ph = (t * rate) % 1; droplet(450, 1350 + ph * 70, 0.7, (1 - ph) * (1 - 0.6 * P(t, tLess, tLess + 0.4)));
    const la = eb(P(t, tLess - 0.1, tLess + 0.2)); if (la > 0) { x.save(); x.translate(720, 1300); x.scale(la, la); x.fillStyle = 'rgba(6,18,44,0.85)'; rr(-90, -40, 180, 80, 12); x.fill(); x.font = '46px BC8'; x.fillStyle = OK; x.textAlign = 'center'; x.fillText('LESS ↓', 0, 16); x.restore(); }
    x.restore();
  });

  // S6: no magic 8 — the row of 8 glasses comes back; a big 8 gets crossed out
  scene(t, tSo - 0.15, tYou - 0.1, () => {
    eightRow(t, [1, 1, 1, 1, 1, 1, 1, 1], eo(P(t, tSo - 0.15, tSo + 0.3)), 1380);
    const ea = eb(P(t, tHealthy - 0.2, tHealthy + 0.2)); if (ea > 0) { x.save(); x.translate(450, 900); x.scale(ea, ea); x.fillStyle = 'rgba(6,18,44,0.6)'; x.beginPath(); x.arc(0, 0, 200, 0, 7); x.fill(); x.font = '360px BC8'; x.textAlign = 'center'; x.fillStyle = AMB; x.fillText('8', 0, 125);
      const cp = eio(P(t, tMagic, t8b + 0.15)); x.strokeStyle = RED; x.lineWidth = 28; x.lineCap = 'round'; x.beginPath(); x.moveTo(-170, -170); x.lineTo(-170 + 340 * cp, -170 + 340 * cp); x.stroke(); x.restore(); }
    micro('MOST HEALTHY PEOPLE', 450, 640, eo(P(t, tHealthy - 0.1, tHealthy + 0.2)), LINE, 34);
    stamp('NO MAGIC NUMBER', 450, 1180, 76, -0.06, t, t8b + 0.05);
  });

  // S7: payoff + loop — one glass, drunk when thirsty; ends on the glass being gulped like frame 1
  scene(t, tYou - 0.15, DUR + 1, () => {
    const back = eio(P(t, tThirsty + 0.9, tThirsty + 1.6));
    // thirst meter tips up, then a glass appears and is drunk
    const ma = 1 - back; if (ma > 0) { x.save(); x.globalAlpha *= ma; x.fillStyle = 'rgba(6,18,44,0.85)'; rr(620, 880, 130, 440, 14); x.fill(); x.strokeStyle = LINE; x.lineWidth = 4; rr(620, 880, 130, 440, 14); x.stroke();
      const lv = 0.9 - 0.75 * eio(P(t, tDrink, tThirsty + 0.8)); x.fillStyle = AMB; rr(635, 1300 - 400 * lv, 100, 400 * lv, 8); x.fill(); micro('THIRST', 685, 1370, 1, AMB, 34); x.restore(); }
    const gl = 1 - 0.7 * eio(P(t, tDrink, tThirsty + 0.8)) * (1 - back) - 0.5 * back * 0; glass(400, 900 + 0 * back, 150, 240, back > 0 ? lerp(gl, 1, back) : gl, { tilt: lerp(-0.45 * P(t, tDrink - 0.2, tDrink), -0.5, back), t, slosh: 1 });
    // profile comes back for the loop
    x.save(); x.globalAlpha *= eo(P(t, tYou - 0.1, tYou + 0.3)); x.fillStyle = SKIN; x.beginPath(); x.moveTo(60, 520); x.quadraticCurveTo(240, 500, 260, 640); x.lineTo(300, 690); x.lineTo(262, 712); x.quadraticCurveTo(268, 760, 230, 790); x.quadraticCurveTo(180, 820, 160, 880); x.lineTo(60, 880); x.closePath(); x.fill(); x.fillStyle = '#9E5A3E'; x.beginPath(); x.ellipse(274, 744, 16, 8 + 6 * Math.abs(Math.sin(t * 6)), 0.2, 0, 7); x.fill(); x.restore();
    if (t > tDrink - 0.1) { x.save(); x.globalAlpha *= 1; x.strokeStyle = WAT; x.lineWidth = 10; x.lineCap = 'round'; x.beginPath(); x.moveTo(330, 700); x.quadraticCurveTo(300, 720, 285, 742); x.stroke(); x.restore(); }
    check(640, 760, 1.2, eb(P(t, tThirsty - 0.1, tThirsty + 0.2)) * (1 - back));
    eightRow(t, [1, 1, 1, 1, 1, 1, 1, 1], back);
  });
  x.restore();
  captions(t, phrases);
}
function tAlready() { return T('already'); }
function tSwitch() { return T('switches'); }
function tBack() { return T('back'); }
