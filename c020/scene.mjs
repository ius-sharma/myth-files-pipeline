// CASE #020 — Do you have to wait 30 minutes after eating to swim?
import fs from 'fs';
import { x, W, LINE, RED, INK, cl, P, eo, eio, eb, lerp, rr, rng, blueprint, buildPhrases, captions, glowLine, stamp, shake, bigText, micro, tag, makeT, paper, label, seriesCard, twoExit } from '../lib.mjs';
const words = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url)));
export const DUR = 26.4;
const T = makeT(words), phrases = buildPhrases(words, 4);
const AMB = '#FFD36E', OK = '#7CFFB0', SKIN = '#E7A97F', POOL = '#2BB3E8', POOLD = '#167FB8', TOWEL = '#FF7A3D', SUIT = '#E8453C', OLIVE = '#7C7A4E';
function scene(t, a0, a1, fn) { if (t < a0 - 0.2 || t > a1 + 0.2) return; x.save(); x.globalAlpha = (a0 <= 0 ? 1 : P(t, a0 - 0.2, a0 + 0.15)) * (1 - P(t, a1 - 0.15, a1 + 0.15)); fn(); x.restore(); }

// ---- pool: tiled edge + rippling water (always moving) ----
const WY = 1180;
function pool(t, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a;
  const g = x.createLinearGradient(0, WY, 0, 1480); g.addColorStop(0, POOL); g.addColorStop(1, POOLD); x.fillStyle = g;
  x.beginPath(); x.moveTo(0, WY); for (let i = 0; i <= 54; i++) x.lineTo(i * 20, WY + Math.sin(i * 0.5 + t * 3) * 8 + Math.sin(i * 0.23 - t * 2) * 5); x.lineTo(W, 1480); x.lineTo(0, 1480); x.closePath(); x.fill();
  x.strokeStyle = 'rgba(255,255,255,0.35)'; x.lineWidth = 3; for (let k = 0; k < 6; k++) { const yy = WY + 60 + k * 45; x.beginPath(); for (let i = 0; i <= 20; i++) { const xx = 60 + i * 40 + ((t * 30 + k * 50) % 40); x[i ? 'lineTo' : 'moveTo'](xx, yy + Math.sin(i * 0.9 + t * 2.4 + k) * 6); } x.stroke(); }
  // deck tiles on the left
  x.fillStyle = '#DCE6EE'; x.fillRect(0, WY - 40, 380, 40); x.strokeStyle = '#9FB3C4'; x.lineWidth = 2; for (let i = 0; i < 380; i += 38) { x.beginPath(); x.moveTo(i, WY - 40); x.lineTo(i, WY); x.stroke(); }
  x.restore(); }

// ---- kid in swimsuit + goggles, sitting on the edge with legs dangling; dive pose option ----
function kid(cx, cy, t, a = 1, mood = 0, dive = 0) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(1.6, 1.6);
  if (dive > 0) { x.translate(dive * 260, -Math.sin(dive * Math.PI) * 260 + dive * 200); x.rotate(dive * 2.2); }
  const sw = dive > 0 ? 0 : Math.sin(t * 4) * 0.25;
  x.fillStyle = SKIN; // legs dangling into the water, kicking
  [[-10, sw], [22, -sw]].forEach(([o, s]) => { x.save(); x.translate(o, 0); x.rotate(s - 0.2); rr(-12, 0, 26, 120, 12); x.fill(); x.restore(); });
  x.fillStyle = SUIT; rr(-34, -80, 76, 90, 20); x.fill(); // swimsuit body
  x.fillStyle = SKIN; rr(-46, -70, 20, 80, 10); x.fill(); rr(36, -70, 20, 80, 10); x.fill(); // arms
  x.beginPath(); x.arc(4, -126, 50, 0, 7); x.fill(); // head
  x.fillStyle = '#3B2A22'; x.beginPath(); x.arc(4, -138, 52, Math.PI * 1.05, Math.PI * 1.95); x.fill();
  x.fillStyle = '#4D7CFF'; rr(-36, -146, 84, 26, 13); x.fill(); x.fillStyle = 'rgba(200,235,255,0.9)'; x.beginPath(); x.arc(-12, -133, 10, 0, 7); x.arc(26, -133, 10, 0, 7); x.fill(); // goggles
  x.strokeStyle = INK; x.lineWidth = 4; x.beginPath(); if (mood > 0.5) x.arc(6, -104, 16, 0.2, Math.PI - 0.2); else { x.moveTo(-8, -96); x.quadraticCurveTo(6, -106, 20, -96); } x.stroke();
  x.restore(); }

function stopwatch(cx, cy, r, t, frac, a = 1, txt) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy);
  x.fillStyle = '#EAF2FF'; rr(-18, -r - 40, 36, 30, 6); x.fill(); x.beginPath(); x.arc(0, 0, r, 0, 7); x.fillStyle = '#F6EEDB'; x.fill(); x.lineWidth = r * 0.09; x.strokeStyle = INK; x.stroke();
  x.fillStyle = 'rgba(232,69,60,0.85)'; x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, r * 0.86, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac); x.closePath(); x.fill();
  for (let k = 0; k < 12; k++) { const q = k / 12 * Math.PI * 2; x.lineWidth = 3; x.beginPath(); x.moveTo(Math.cos(q) * r * 0.78, Math.sin(q) * r * 0.78); x.lineTo(Math.cos(q) * r * 0.9, Math.sin(q) * r * 0.9); x.stroke(); }
  const q = -Math.PI / 2 + t * 5; x.lineWidth = 5; x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(q) * r * 0.75, Math.sin(q) * r * 0.75); x.stroke();
  if (txt) { x.font = `${Math.round(r * 0.42)}px BC8`; x.fillStyle = INK; x.textAlign = 'center'; x.fillText(txt, 0, r * 0.55); }
  x.restore(); }

// ---- 1908 handbook (generic olive cloth cover, not a replica) ----
function handbook(cx, cy, t, open, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.rotate(-0.04);
  x.shadowColor = 'rgba(0,10,30,0.5)'; x.shadowBlur = 30; x.shadowOffsetY = 14;
  if (open < 0.5) { x.fillStyle = OLIVE; rr(-200, -270, 400, 540, 10); x.fill(); x.shadowBlur = 0; x.shadowOffsetY = 0;
    x.strokeStyle = '#D9C9A3'; x.lineWidth = 4; rr(-170, -240, 340, 480, 6); x.stroke(); x.fillStyle = '#E9DCBE'; x.textAlign = 'center'; x.font = '44px BC8'; x.fillText('SCOUT', 0, -110); x.fillText('HANDBOOK', 0, -60); x.font = '30px CPB'; x.fillText('— 1908 —', 0, 0);
    x.beginPath(); x.moveTo(0, 60); for (let k = 0; k < 10; k++) { const q = k / 10 * Math.PI * 2 - Math.PI / 2, rr2 = k % 2 ? 26 : 60; x.lineTo(Math.cos(q) * rr2, 120 + Math.sin(q) * rr2); } x.closePath(); x.fill(); }
  else { paper(-190, 0, 380, 520, 0.0, 1); paper(190, 0, 380, 520, 0.0, 1); x.shadowBlur = 0; x.shadowOffsetY = 0; x.strokeStyle = 'rgba(80,60,30,0.4)'; x.lineWidth = 2; x.beginPath(); x.moveTo(0, -260); x.lineTo(0, 260); x.stroke();
    x.fillStyle = 'rgba(58,66,86,0.35)'; for (let k = 0; k < 11; k++) { rr(-340, -200 + k * 38, 280 - (k % 3) * 40, 12, 4); x.fill(); rr(40, -200 + k * 38, 280 - (k % 4) * 30, 12, 4); x.fill(); }
    x.font = '34px CPB'; x.fillStyle = '#8A2A22'; x.textAlign = 'center'; x.fillText('BATHING', 190, -220); }
  x.restore(); }

export function frame(t) {
  blueprint(t, 'CASE #020');
  const tStop = T('stop'), tWait = T('wait'), t30 = T('30'), tSwim = T('swim'), tThis = T('this'), tFiles = T('files'), tDates = T('dates'), t1908 = T('1908'), tScout = T('scout'), tHand = T('handbook'),
    tSaid = T('said'), t90 = T('90'), tMin2 = T('minutes', 2), tRec = T("record's"), tEmpty = T('empty'), tNobody = T("nobody's"), tDoc = T('documented'), tOne = T('one'), tDrown = T('drowning'), tFull = T('full'), tStom = T('stomach'),
    tRed = T('red'), tAgree = T('agrees'), tSo = T('so'), tSkip = T('skip'), tIf = T('if'), tSend = T('send'), tKids2 = T('kids', 2), tWait2 = T('wait', 2);
  x.save(); shake(t, [tSwim + 0.05, tSkip + 0.1], 12);

  // S1 (frame 1): kid on the pool edge, legs kicking, stopwatch already ticking; MYTH stamp on "swim"
  scene(t, 0, tThis, () => {
    pool(t); kid(230, WY - 40, t, 1, 0);
    const sw = lerp(0.6, 1, eb(P(t, 0, 0.3))); stopwatch(600, 830, 150 * sw, t, eio(P(t, 0, tSwim + 0.6)), 1, t > t30 - 0.1 ? '30:00' : '');
    tag('RULE: WAIT 30 MIN AFTER EATING', 80, 470, eo(P(t, 0, 0.25)));
    // a sandwich with a bite out of it on the deck
    x.save(); x.translate(110, WY - 70); x.fillStyle = '#E9C27A'; rr(-50, -24, 100, 30, 8); x.fill(); x.fillStyle = '#6BBF59'; x.fillRect(-48, -6, 96, 8); x.fillStyle = '#E9C27A'; rr(-50, 0, 100, 22, 8); x.fill(); x.restore();
    stamp('MYTH', 470, 1330, 150, -0.1, t, tSwim);
  });
  seriesCard(t, tThis, tFiles + 0.4, 'CASE #020');

  // S2: 1908 handbook drops in, flips open to the bathing page, clock sweeps to 90 MIN
  scene(t, tDates - 0.1, tRec, () => {
    const dp = eo(P(t, tDates - 0.15, t1908 + 0.1)); const op = P(t, tHand, tHand + 0.25);
    handbook(450, lerp(500, 920, dp), t, op, dp);
    const yr = eb(P(t, t1908 - 0.1, t1908 + 0.2)); if (yr > 0 && op < 0.5) { x.save(); x.translate(660, 640); x.scale(yr, yr); x.rotate(0.08); paper(0, 0, 220, 90, 0); x.font = '62px BC8'; x.fillStyle = INK; x.textAlign = 'center'; x.fillText('1908', 0, 22); x.restore(); }
    const ca = eo(P(t, tSaid - 0.2, tSaid + 0.1)); if (ca > 0) { x.save(); x.globalAlpha *= ca; x.fillStyle = 'rgba(6,18,44,0.55)'; x.fillRect(0, 0, W, 1920); x.restore();
      const fr = eio(P(t, t90 - 0.2, tMin2 + 0.4)) * 1.5; stopwatch(450, 960, 210 * ca, t, Math.min(1, fr), ca, ''); if (fr > 1) { x.save(); x.globalAlpha *= ca; x.translate(450, 960); x.fillStyle = 'rgba(255,211,110,0.9)'; x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, 150, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (fr - 1)); x.closePath(); x.fill(); x.restore(); }
      bigText('90 MIN', 450, 1290, 120, eo(P(t, t90 - 0.15, t90 + 0.15)), AMB);
      micro('wait this long after a meal, it said', 450, 640, ca, 'rgba(234,242,255,0.75)', 28); }
  });

  // S3: "The record's empty" — file drawer slides out, folder is empty, dust drifts
  scene(t, tRec - 0.1, tNobody + 0.2, () => {
    const dr = eio(P(t, tRec - 0.1, tEmpty)); x.save(); x.translate(450, 980);
    x.fillStyle = '#4A5468'; rr(-300, -300, 600, 600, 12); x.fill(); x.strokeStyle = LINE; x.lineWidth = 4; rr(-300, -300, 600, 600, 12); x.stroke();
    x.translate(0, dr * 160); x.fillStyle = '#6B778E'; rr(-260, -120, 520, 300, 10); x.fill(); x.fillStyle = '#D9C9A3'; rr(-200, -40, 400, 40, 6); x.fill();
    x.font = '24px CPB'; x.fillStyle = INK; x.textAlign = 'center'; x.fillText('DROWNINGS: FULL STOMACH', 0, -12);
    x.fillStyle = '#C8CED8'; rr(-60, 110, 120, 30, 15); x.fill(); x.restore();
    const r = rng(8); x.save(); x.fillStyle = 'rgba(234,242,255,0.5)'; for (let k = 0; k < 24; k++) { const ph = (t * 0.3 + r()) % 1; x.globalAlpha = 0.6 * Math.sin(ph * Math.PI) * eo(P(t, tEmpty - 0.2, tEmpty + 0.3)); x.beginPath(); x.arc(250 + r() * 400, 1060 - ph * 260, 3 + r() * 3, 0, 7); x.fill(); } x.restore();
    stamp('EMPTY', 450, 640, 120, -0.06, t, tEmpty);
  });

  // S4: magnifier sweeps the records, counter rolls and lands on 0
  scene(t, tNobody, tRed - 0.05, () => {
    x.save(); for (let k = 0; k < 8; k++) { paper(250 + (k % 4) * 140, 1050 + Math.floor(k / 4) * 200, 120, 160, (k % 3 - 1) * 0.06, 0.95); } x.restore();
    const mq = eio(P(t, tNobody, tStom)); const mx = lerp(180, 720, (Math.sin(mq * Math.PI * 2 - Math.PI / 2) + 1) / 2), my = lerp(1000, 1250, mq);
    x.save(); x.strokeStyle = LINE; x.lineWidth = 12; x.beginPath(); x.arc(mx, my, 90, 0, 7); x.stroke(); x.fillStyle = 'rgba(200,230,255,0.18)'; x.fill(); x.lineWidth = 22; x.lineCap = 'round'; x.beginPath(); x.moveTo(mx + 64, my + 64); x.lineTo(mx + 150, my + 150); x.stroke(); x.restore();
    const roll = P(t, tDoc, tOne + 0.2); const val = roll < 1 ? Math.floor((1 - roll) * 9.99 * Math.abs(Math.sin(t * 13)) ) : 0;
    x.save(); x.fillStyle = 'rgba(6,18,44,0.85)'; rr(250, 560, 400, 230, 16); x.fill(); x.strokeStyle = roll >= 1 ? OK : LINE; x.lineWidth = 4; rr(250, 560, 400, 230, 16); x.stroke();
    x.font = '26px PM'; x.fillStyle = 'rgba(234,242,255,0.75)'; x.textAlign = 'center'; x.fillText('DOCUMENTED CASES', 450, 610); x.font = '150px BC8'; x.fillStyle = roll >= 1 ? OK : LINE; x.fillText(String(val), 450, 760); x.restore();
    micro('from swimming on a full stomach', 450, 840, eo(P(t, tFull - 0.3, tFull)), AMB, 30);
  });

  // S5: Red Cross review — paper verdict card with a check (no logo)
  scene(t, tRed - 0.1, tSo, () => {
    const ca = eo(P(t, tRed - 0.15, tRed + 0.2)); x.save(); x.translate(0, (1 - ca) * 400); paper(450, 960, 700, 420, 0.02, 1);
    x.translate(450, 960); x.rotate(0.02); x.textAlign = 'left'; x.font = '26px CPB'; x.fillStyle = '#8A2A22'; x.fillText('AMERICAN RED CROSS', -300, -130); x.font = '24px CP'; x.fillStyle = '#3A4256'; x.fillText('Scientific Advisory Council review', -300, -92);
    x.font = '44px BC8'; x.fillStyle = INK; x.fillText('EATING BEFORE A SWIM', -300, -10); x.fillText('ISN’T A DROWNING RISK', -300, 42);
    const ck = eb(P(t, tAgree - 0.1, tAgree + 0.2)); if (ck > 0) { x.save(); x.translate(230, 120); x.scale(ck, ck); x.fillStyle = '#2E9E5B'; x.beginPath(); x.arc(0, 0, 56, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 12; x.lineCap = 'round'; x.beginPath(); x.moveTo(-24, 2); x.lineTo(-6, 22); x.lineTo(26, -18); x.stroke(); x.restore(); }
    x.restore();
  });

  // S6: "So skip it" — stopwatch cracks, kid dives, splash
  scene(t, tSo - 0.1, tIf + 0.1, () => {
    pool(t); const dv = eio(P(t, tSkip, tSkip + 0.7)); kid(250, WY - 40, t, 1 - P(t, tSkip + 0.6, tSkip + 0.75), 1, dv);
    const cr = P(t, tSkip - 0.1, tSkip + 0.05); stopwatch(600, 830, 150, t, 1, 1 - P(t, tSkip + 0.2, tSkip + 0.5), '30:00');
    if (cr > 0) { x.save(); x.globalAlpha *= 1 - P(t, tSkip + 0.2, tSkip + 0.5); x.strokeStyle = INK; x.lineWidth = 5; x.beginPath(); x.moveTo(520, 760); x.lineTo(590, 830); x.lineTo(560, 880); x.lineTo(640, 930); x.moveTo(590, 830); x.lineTo(690, 790); x.stroke(); x.restore(); }
    const sp = P(t, tSkip + 0.65, tSkip + 1.4); if (sp > 0 && sp < 1) { x.save(); x.fillStyle = '#EAF8FF'; const r = rng(12); for (let k = 0; k < 22; k++) { const q = -Math.PI * (0.15 + r() * 0.7); x.globalAlpha = 1 - sp; x.beginPath(); x.arc(560 + Math.cos(q) * sp * 220 * (0.5 + r()), WY + Math.sin(q) * sp * 300 * (0.5 + r()) + sp * sp * 160, 6 + r() * 8, 0, 7); x.fill(); } x.restore(); }
  });

  x.restore();
  twoExit(t, tIf, tSend, 'CASE #020');
  // loop: the ticking stopwatch returns on "wait"
  const la = eo(P(t, tKids2 - 0.3, tWait2)); if (la > 0) stopwatch(700, 620, 80, t, eio(P(t, tKids2, DUR)), la, '30:00');
  captions(t, phrases);
}
