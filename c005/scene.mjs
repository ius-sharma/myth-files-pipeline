// CASE #005 — Goldfish have a 3-second memory?
import fs from 'fs';
import { x, W, LINE, RED, INK, HOT, COLD, cl, P, eo, eio, eb, lerp, rng, rr, blueprint, buildPhrases, captions, glowLine, reveal, label, paper, stamp, shake, bigText, micro, outro, hookCard, tag, makeT } from '../lib.mjs';
const words = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url)));
export const DUR = 32.2;
const T = makeT(words); const phrases = buildPhrases(words, 5);
const GOLD = '#FFB347', GRN = '#7CFFB0';

// ---- hero: goldfish in plotter lines (fan tail, dorsal fin, scales), swims with a tail beat ----
function goldfish(cx, cy, s = 1, t = 0, dir = 1, col = GOLD, a = 1) {
  if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s * dir, s);
  const wag = Math.sin(t * 9) * 0.22;
  glowLine(() => {
    // body
    x.beginPath(); x.moveTo(110, 0); x.bezierCurveTo(90, -62, -20, -78, -70, -30); x.bezierCurveTo(-82, -12, -82, 12, -70, 30); x.bezierCurveTo(-20, 78, 90, 62, 110, 0); x.stroke();
    // fan tail (double lobe), wagging
    x.save(); x.translate(-72, 0); x.rotate(wag);
    x.beginPath(); x.moveTo(0, -8); x.bezierCurveTo(-60, -90, -130, -70, -120, -20); x.bezierCurveTo(-95, -10, -60, -4, 0, 0); x.stroke();
    x.beginPath(); x.moveTo(0, 8); x.bezierCurveTo(-60, 90, -130, 70, -120, 20); x.bezierCurveTo(-95, 10, -60, 4, 0, 0); x.stroke();
    x.save(); x.lineWidth = 1.2; x.globalAlpha *= 0.6; for (let k = -3; k <= 3; k++) { x.beginPath(); x.moveTo(-6, 0); x.lineTo(-112, k * 22); x.stroke(); } x.restore();
    x.restore();
    // dorsal + pelvic fins
    x.beginPath(); x.moveTo(40, -58); x.bezierCurveTo(10, -120, -40, -110, -46, -50); x.stroke();
    x.beginPath(); x.moveTo(20, 52); x.quadraticCurveTo(0, 96 + wag * 30, -24, 60); x.stroke();
    // gill line + eye + mouth
    x.beginPath(); x.arc(70, 0, 46, -1.1, 1.1); x.stroke();
    x.beginPath(); x.arc(88, -16, 9, 0, 7); x.stroke(); x.beginPath(); x.arc(90, -16, 3, 0, 7); x.fill();
    x.beginPath(); x.moveTo(110, 2); x.lineTo(118, 6); x.stroke();
    // scales
    x.save(); x.lineWidth = 1.2; x.globalAlpha *= 0.5; for (let i = 0; i < 4; i++) for (let j = -1; j <= 1; j++) { x.beginPath(); x.arc(30 - i * 24, j * 24 + (i % 2) * 12, 12, -1.2, 1.2); x.stroke(); } x.restore();
  }, 3, col);
  x.fillStyle = col; x.restore();
}
function bubbles(cx, cy, t, a) { if (a <= 0) return; x.save(); x.globalAlpha *= a * 0.7; for (let i = 0; i < 4; i++) { const u = ((t * 0.6 + i * 0.27) % 1); glowLine(() => { x.beginPath(); x.arc(cx + Math.sin(u * 9 + i) * 8, cy - u * 160, 5 + i * 2, 0, 7); x.stroke(); }, 1.6); } x.restore(); }
function tank(cx, cy, w, h) { glowLine(() => { x.strokeRect(cx - w / 2, cy - h / 2, w, h); x.save(); x.lineWidth = 1.4; x.globalAlpha *= 0.5; x.beginPath(); for (let i = 0; i <= w; i += 8) x.lineTo(cx - w / 2 + i, cy - h / 2 + 34 + Math.sin(i * 0.05) * 4); x.stroke(); x.restore(); x.beginPath(); x.moveTo(cx - w / 2 - 16, cy + h / 2 + 10); x.lineTo(cx + w / 2 + 16, cy + h / 2 + 10); x.stroke(); }, 2.6); }
function lever(px, py, ang, hot) { glowLine(() => { x.save(); x.translate(px, py); x.rotate(ang); x.beginPath(); x.moveTo(0, 0); x.lineTo(0, 130); x.stroke(); x.beginPath(); x.arc(0, 140, 12, 0, 7); x.stroke(); x.restore(); x.beginPath(); x.arc(px, py, 8, 0, 7); x.stroke(); x.strokeRect(px - 50, py - 70, 100, 50); }, 3, hot ? GOLD : LINE); micro('LEVER', px, py - 38, 1, 'rgba(234,242,255,0.8)', 20); }
function clock(cx, cy, r, ang, wedge, a) { if (a <= 0) return; x.save(); x.globalAlpha *= a;
  if (wedge > 0) { x.save(); x.fillStyle = `rgba(124,255,176,${0.28 * wedge})`; x.beginPath(); x.moveTo(cx, cy); x.arc(cx, cy, r - 8, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 / 24) * wedge); x.closePath(); x.fill(); x.restore(); }
  glowLine(() => { x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke(); for (let k = 0; k < 24; k++) { const q = k / 24 * Math.PI * 2; const l = k % 6 === 0 ? 22 : 10; x.beginPath(); x.moveTo(cx + Math.sin(q) * (r - l), cy - Math.cos(q) * (r - l)); x.lineTo(cx + Math.sin(q) * r, cy - Math.cos(q) * r); x.stroke(); } x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.sin(ang) * (r - 30), cy - Math.cos(ang) * (r - 30)); x.stroke(); x.beginPath(); x.arc(cx, cy, 7, 0, 7); x.stroke(); }, 3);
  micro('24 H', cx, cy + r + 44, 1, 'rgba(234,242,255,0.7)', 22); x.restore(); }
function fov(cx, base, t, a) { // "fish operated vehicle": tank on a wheeled cart with a lidar mast
  if (a <= 0) return; x.save(); x.globalAlpha *= a;
  glowLine(() => { x.strokeRect(cx - 150, base - 70, 300, 34); [-100, 100].forEach(dx => { x.beginPath(); x.arc(cx + dx, base - 24, 24, 0, 7); x.stroke(); x.beginPath(); x.moveTo(cx + dx, base - 24); x.lineTo(cx + dx + Math.cos(t * 8) * 22, base - 24 + Math.sin(t * 8) * 22); x.stroke(); });
    x.beginPath(); x.moveTo(cx + 120, base - 70); x.lineTo(cx + 120, base - 330); x.stroke(); x.strokeRect(cx + 104, base - 352, 32, 22); }, 2.6);
  tank(cx - 10, base - 180, 250, 200); goldfish(cx - 10 + Math.sin(t * 1.3) * 20, base - 170, 0.55, t, 1, GOLD);
  x.restore(); }
function target(cx, cy, s, hot) { glowLine(() => { [60, 40, 20].forEach(r => { x.beginPath(); x.arc(cx, cy, r * s, 0, 7); x.stroke(); }); }, 3, hot ? GRN : LINE); }
function check(cx, cy, s, a) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.strokeStyle = GRN; x.lineWidth = 9; x.lineCap = 'round'; const k = eb(a); x.translate(cx, cy); x.scale(k * s, k * s); x.beginPath(); x.moveTo(-18, 0); x.lineTo(-4, 16); x.lineTo(22, -20); x.stroke(); x.restore(); }
function safe(fn, cx = 540, cy = 1000, tx = 490, ty = 1000, s = 0.9) { x.save(); x.translate(tx, ty); x.scale(s, s); x.translate(-cx, -cy); fn(); x.restore(); }

export function frame(t) {
  blueprint(t, 'CASE #005');
  const tMonths = T('months'), tAt = T('at'), tPly = T('plymouth'), tPress = T('press'), tLever = T('lever'), tDrop = T('dropped'), tFood = T('food'), tThen = T('then'), tOne = T('one'), tHour = T('hour'), tGL = T('goldfish', 3), tWhen = T('when'), tIn = T('in'), t2022 = T('2022'), tBen = T('ben-gurion'), tWheels = T('wheels'), tFish = T('fish'), tDrove = T('drove'), tWithin = T('within'), tDays = T('days'), tSteer = T('steer'), tTarget = T('target'), tFollow = T('follow');
  x.save(); shake(t, [tMonths + 0.05, tDrove + 0.05, tTarget + 0.1], 12);

  // S1 hook: case card claim, a stopwatch "3 SEC" behind, BUSTED on "months"
  safe(() => hookCard(t, '#005', ['"Goldfish have a', ' 3-second memory."'], tMonths - 0.6, tAt, () => { goldfish(540, 640, 1.2, t, 1, GOLD); }));
  if (t < tAt + 0.3) { const a = 1 - P(t, tAt - 0.1, tAt + 0.3);
    const sp = eo(P(t, 0.9, 1.3)); if (sp > 0) { x.save(); x.globalAlpha = a * sp; glowLine(() => { x.beginPath(); x.arc(720, 620, 80, 0, 7); x.stroke(); x.strokeRect(708, 520, 24, 18); const q = Math.min(t, tMonths) / 3 * Math.PI * 2; x.beginPath(); x.moveTo(720, 620); x.lineTo(720 + Math.sin(q) * 62, 620 - Math.cos(q) * 62); x.stroke(); }, 3); micro('3 SEC?', 720, 735, 1, LINE, 28); x.restore(); }
    x.save(); x.globalAlpha = a; stamp('BUSTED', 500, 1150, 170, -0.12, t, tMonths); x.restore();
    const mp = eo(P(t, tMonths, tMonths + 0.3)); if (mp > 0) { x.save(); x.globalAlpha = a; bigText('MONTHS', 700, 820, 72, mp, GRN); x.restore(); } }

  // S2: Plymouth tank + lever, food drops
  if (t > tAt - 0.3 && t < tThen + 0.3) { const a = P(t, tAt - 0.3, tAt + 0.1) * (1 - P(t, tThen - 0.1, tThen + 0.3)); x.save(); x.globalAlpha = a;
    const np = eo(P(t, tPly - 0.3, tPly + 0.2)); if (np > 0) { bigText('UNIVERSITY OF PLYMOUTH', 470, 560, 54, np); micro('UK  ·  LEVER-FEEDING EXPERIMENTS', 470, 604, np, 'rgba(234,242,255,0.7)', 22); }
    reveal(P(t, tAt, tAt + 0.9), 700, 1320, () => tank(450, 1010, 640, 560));
    const push = P(t, tLever - 0.2, tLever + 0.1) * (1 - P(t, tLever + 0.4, tLever + 0.8));
    lever(640, 790, -0.5 * push, push > 0.2);
    const fx = lerp(260, 560, eo(P(t, tPress - 0.4, tLever))); goldfish(fx, 1080 - push * 40, 0.8, t, 1, GOLD, eo(P(t, tAt + 0.4, tAt + 0.8)));
    bubbles(fx + 90, 1040, t, P(t, tAt + 0.6, tAt + 1));
    const fp = P(t, tDrop - 0.1, tThen); if (fp > 0) { const r = rng(5); for (let i = 0; i < 9; i++) { const d = cl(fp * 1.6 - i * 0.08); if (d <= 0) continue; x.save(); x.fillStyle = GOLD; x.globalAlpha *= 0.9; x.beginPath(); x.arc(560 + (r() - 0.5) * 120, 760 + d * 300, 7, 0, 7); x.fill(); x.restore(); } }
    tag('PRESS = FOOD', 120, 1360, eo(P(t, tFood - 0.1, tFood + 0.25)));
    x.restore(); }

  // S3: lever only works 1 hour a day; the fish learn when
  if (t > tThen - 0.3 && t < tIn + 0.3) { const a = P(t, tThen - 0.3, tThen + 0.1) * (1 - P(t, tIn - 0.1, tIn + 0.3)); x.save(); x.globalAlpha = a;
    const run = P(t, tThen, tIn); const ang = run * Math.PI * 2 * 1.4;
    clock(290, 820, 180, ang, eo(P(t, tOne - 0.1, tHour + 0.3)), eo(P(t, tThen - 0.2, tThen + 0.3)));
    const hp = eo(P(t, tHour - 0.1, tHour + 0.3)); if (hp > 0) { bigText('1 HR', 660, 640, 110, hp, GRN); micro('A DAY  ·  LEVER LIVE', 660, 686, hp, 'rgba(124,255,176,0.9)', 24); }
    const inWin = (ang % (Math.PI * 2)) < Math.PI * 2 / 24 + 0.15;
    goldfish(620, 1140, 0.7, t, -1, GOLD, eo(P(t, tGL - 0.3, tGL + 0.1)));
    lever(760, 980, inWin && t > tGL ? -0.45 : 0, inWin && t > tGL);
    tag('THEY LEARNED WHEN', 150, 1330, eo(P(t, tWhen - 0.1, tWhen + 0.25)), '#1F9D6A'); check(560, 1362, 1, P(t, tWhen + 0.1, tWhen + 0.4));
    x.restore(); }

  // S4: 2022, Ben-Gurion University — the fish-operated vehicle drives to a target
  if (t > tIn - 0.3 && t < tFollow + 0.3) { const a = P(t, tIn - 0.3, tIn + 0.1) * (1 - P(t, tFollow - 0.1, tFollow + 0.3)); x.save(); x.globalAlpha = a;
    const yp = eo(P(t, t2022 - 0.1, t2022 + 0.3)); if (yp > 0) { bigText('2022', 200, 600, 100, yp, GOLD); }
    const bp = eo(P(t, tBen - 0.1, tBen + 0.3)); if (bp > 0) { micro('BEN-GURION UNIVERSITY', 330, 560, bp, LINE, 30, 'left'); micro('OF THE NEGEV  ·  ISRAEL', 330, 598, bp, 'rgba(234,242,255,0.65)', 22, 'left'); }
    // floor + target on the wall
    glowLine(() => { x.beginPath(); x.moveTo(80, 1330); x.lineTo(lerp(80, 840, eo(P(t, tIn, tIn + 0.8))), 1330); x.stroke(); }, 2.4);
    const tp = eo(P(t, tWithin - 0.3, tWithin + 0.2)); if (tp > 0) { x.save(); x.globalAlpha *= tp; glowLine(() => { x.beginPath(); x.moveTo(830, 700); x.lineTo(830, 1330); x.stroke(); }, 2.4); target(765, 880, 1, t > tTarget); micro('TARGET', 745, 990, 1, 'rgba(234,242,255,0.8)', 22); x.restore(); }
    const dp = eio(P(t, tDrove - 0.1, tTarget + 0.1)); const wob = Math.sin(t * 3) * 14 * (1 - P(t, tSteer, tTarget));
    const cx = lerp(250, 560, dp) + (t < tDrove ? 0 : wob);
    fov(cx, 1330, t, eo(P(t, tWheels - 0.5, tWheels + 0.1)));
    label('WHEELS', cx - 60, 1420, cx - 100, 1306, 'left', eo(P(t, tWheels, tWheels + 0.3)));
    // lidar line from mast to target once steering
    const lp = P(t, tSteer - 0.2, tSteer + 0.2); if (lp > 0) { x.save(); x.globalAlpha *= lp * 0.6; x.setLineDash([8, 10]); glowLine(() => { x.beginPath(); x.moveTo(cx + 120, 990); x.lineTo(765, 880); x.stroke(); }, 1.6, GRN); x.restore(); }
    tag('FEW DAYS OF TRAINING', 120, 680, eo(P(t, tDays - 0.15, tDays + 0.25)), '#2F6FD6');
    const hit = eo(P(t, tTarget - 0.05, tTarget + 0.25)); if (hit > 0) { check(765, 880, 1.4, hit); tag('TARGET REACHED', 380, 760, hit, '#1F9D6A'); }
    x.restore(); }

  x.restore();
  if (t > tFollow - 0.2) { x.save(); x.translate(-40, 0); outro(t, tFollow - 0.1, 'CASE #006'); x.restore(); goldfish(440 + Math.sin(t) * 30, 1420, 0.5, t, 1, GOLD, eo(P(t, tFollow + 1.2, tFollow + 1.6))); }
  captions(t, phrases);
}
