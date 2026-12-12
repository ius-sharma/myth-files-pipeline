// CASE #018 — Reading in dim light ruins your eyes?
import fs from 'fs';
import { x, W, LINE, RED, INK, cl, P, eo, eio, eb, lerp, rr, rng, blueprint, buildPhrases, captions, glowLine, stamp, shake, bigText, micro, tag, makeT, paper, label, seriesCard, twoExit } from '../lib.mjs';
const words = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url)));
export const DUR = 34.0;
const T = makeT(words), phrases = buildPhrases(words, 4);
const AMB = '#FFD36E', OK = '#7CFFB0', IRIS = '#4FA3D9', ACHE = '#FF5A4E';
function scene(t, a0, a1, fn) { if (t < a0 - 0.2 || t > a1 + 0.2) return; x.save(); x.globalAlpha = (a0 <= 0 ? 1 : P(t, a0 - 0.2, a0 + 0.15)) * (1 - P(t, a1 - 0.15, a1 + 0.15)); fn(); x.restore(); }

// ---- a desk lamp with a dimmer: glow cone drawn by brightness b (0..1) ----
function lamp(cx, cy, b, a = 1, flick = 0) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy);
  const bb = cl(b + flick); const g = x.createRadialGradient(80, 40, 10, 140, 380, 420); g.addColorStop(0, `rgba(255,220,140,${0.75 * bb})`); g.addColorStop(1, 'rgba(255,220,140,0)');
  x.fillStyle = g; x.beginPath(); x.moveTo(40, 40); x.lineTo(130, 40); x.lineTo(380, 420); x.lineTo(-160, 420); x.closePath(); x.fill();
  glowLine(() => { x.lineWidth = 6; x.beginPath(); x.moveTo(-120, 430); x.lineTo(20, 430); x.moveTo(-50, 430); x.lineTo(-90, 200); x.lineTo(30, 0); x.stroke(); }, 6);
  x.fillStyle = '#2F4E86'; x.strokeStyle = LINE; x.lineWidth = 4; x.beginPath(); x.moveTo(0, -40); x.lineTo(110, -20); x.lineTo(150, 50); x.lineTo(20, 50); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = `rgba(255,230,160,${0.3 + 0.7 * bb})`; x.shadowColor = '#FFD36E'; x.shadowBlur = 40 * bb; x.beginPath(); x.ellipse(85, 50, 46, 12, 0, 0, 7); x.fill();
  x.restore(); }
function book(cx, cy, s, a = 1, lit = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s);
  [-1, 1].forEach(d => { x.fillStyle = `rgb(${Math.round(90 + 150 * lit)},${Math.round(85 + 140 * lit)},${Math.round(75 + 115 * lit)})`; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(d * 90, -30, d * 180, -10); x.lineTo(d * 180, 120); x.quadraticCurveTo(d * 90, 100, 0, 130); x.closePath(); x.fill();
    x.strokeStyle = `rgba(30,37,51,${0.25 + 0.5 * lit})`; x.lineWidth = 3; for (let k = 0; k < 6; k++) { x.beginPath(); x.moveTo(d * 20, 12 + k * 17); x.lineTo(d * 160, 8 + k * 17); x.stroke(); } });
  x.restore(); }
// ---- an eye: open = lid opening 0..1, look = pupil size, dry = 0..1 (red veins, cracks), ache = pulse ----
function eye(cx, cy, s, open, a = 1, dry = 0, ache = 0, pupil = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s);
  const h = 150 * cl(open);
  x.save(); x.beginPath(); x.moveTo(-260, 0); x.quadraticCurveTo(0, -h * 1.6, 260, 0); x.quadraticCurveTo(0, h * 1.6, -260, 0); x.clip();
  x.fillStyle = '#F4F1EA'; x.fillRect(-270, -260, 540, 520);
  if (dry > 0) { x.strokeStyle = `rgba(220,60,60,${0.7 * dry})`; x.lineWidth = 3; const r = rng(4); for (let k = 0; k < 10; k++) { const sx = (r() > .5 ? -1 : 1) * 250, sy = (r() - .5) * 80; x.beginPath(); x.moveTo(sx, sy); x.quadraticCurveTo(sx * 0.7, sy + (r() - .5) * 60, sx * (0.45 + r() * 0.1), sy + (r() - .5) * 50); x.stroke(); } }
  const ig = x.createRadialGradient(0, 0, 20, 0, 0, 105); ig.addColorStop(0, '#2B6B9C'); ig.addColorStop(1, IRIS); x.fillStyle = ig; x.beginPath(); x.arc(0, 0, 105, 0, 7); x.fill();
  x.fillStyle = '#0B0F18'; x.beginPath(); x.arc(0, 0, 42 * pupil, 0, 7); x.fill(); x.fillStyle = 'rgba(255,255,255,0.85)'; x.beginPath(); x.arc(-34, -36, 16, 0, 7); x.fill();
  x.restore();
  glowLine(() => { x.lineWidth = 6; x.beginPath(); x.moveTo(-260, 0); x.quadraticCurveTo(0, -h * 1.6, 260, 0); x.moveTo(-260, 0); x.quadraticCurveTo(0, h * 1.6, 260, 0); x.stroke(); }, 6);
  if (ache > 0) { x.strokeStyle = ACHE; x.lineWidth = 6; x.globalAlpha *= ache; [[-300, -120], [300, -120], [0, -230]].forEach(([px, py], i) => { const pr = 20 + ((performance_t + i * 0.3) % 1) * 40; x.beginPath(); x.arc(px, py, pr, 0, 7); x.stroke(); }); }
  x.restore(); }
let performance_t = 0;
function doctor(cx, cy, a) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.strokeStyle = LINE; x.fillStyle = LINE; x.lineWidth = 6; x.lineCap = 'round';
  x.beginPath(); x.arc(0, -70, 28, 0, 7); x.fill(); x.beginPath(); x.moveTo(-50, 40); x.quadraticCurveTo(-50, -30, 0, -32); x.quadraticCurveTo(50, -30, 50, 40); x.stroke();
  x.strokeStyle = AMB; x.lineWidth = 4; x.beginPath(); x.moveTo(-18, -26); x.quadraticCurveTo(-26, 10, 0, 18); x.quadraticCurveTo(26, 10, 18, -26); x.stroke(); x.restore(); }

export function frame(t) {
  performance_t = t;
  blueprint(t, 'CASE #018');
  const tDim = T('dim'), tRuin = T('ruin'), tEyes = T('eyes'), tDoc = T('doctors'), tChecked = T('checked'), t2007 = T('2007'), tThis = T('this'), tFiles = T('files'),
    tTwo = T('two'), tDug = T('dug'), tEvid = T('evidence'), tBMJ = T('bmj'), tYour = T('your', 2), tStrain = T('strain'), tSquint = T('squint'), tBlink = T('blink'), tLess = T('less'),
    tDry = T('dry'), tAche = T('ache'), tThen = T('then'), tRest = T('rest'), tNo = T('no'), tLast = T('lasting'), tDamage = T('damage'), tHarv = T('harvard'), tAgrees = T('agrees'),
    tDim2 = T('dim', 2), tTired = T('tired'), tFaster = T('faster'), tGood = T('good'), tIf = T('if'), tSend = T('send'), tBlame = T('blaming'), tDim3 = T('dim', 3);
  x.save(); shake(t, [t2007 + 0.1], 12);

  // S1: the claim — a book under a lamp that dims; the eye watches; BUSTED at 2007
  scene(t, 0, tThis, () => {
    const dimmer = 1 - eio(P(t, 0.1, tEyes)); lamp(260, 780, 0.15 + 0.85 * dimmer, eo(P(t, 0, 0.3))); book(520, 1180, 1.25, eo(P(t, 0, 0.3)), 0.2 + 0.8 * dimmer);
    tag('CLAIM: DIM LIGHT RUINS YOUR EYES', 80, 470, eo(P(t, 0.1, 0.4)));
    const ca = eb(P(t, tChecked - 0.1, t2007)); if (ca > 0) { x.save(); x.translate(640, 700); x.rotate(0.06); x.scale(ca, ca); x.fillStyle = '#F6EEDB'; x.shadowColor = 'rgba(0,10,30,0.5)'; x.shadowBlur = 20; rr(-120, -80, 240, 160, 10); x.fill(); x.shadowBlur = 0;
      x.textAlign = 'center'; x.font = '26px CPB'; x.fillStyle = '#8A2A22'; x.fillText('CHECKED', 0, -36); x.font = '84px BC8'; x.fillStyle = INK; x.fillText('2007', 0, 50); x.restore(); }
    stamp('BUSTED', 450, 1000, 130, -0.08, t, t2007 + 0.3);
  });
  seriesCard(t, tThis, tFiles + 0.35, 'CASE #018');

  // S2: two doctors, The BMJ 2007 "Medical myths" paper
  scene(t, tTwo, tYour, () => {
    doctor(330, 640, eb(P(t, tTwo - 0.1, tTwo + 0.2))); doctor(560, 640, eb(P(t, tTwo + 0.05, tDoc + 0.3)));
    const pa = eo(P(t, tDug - 0.1, tEvid)); if (pa > 0) { const sl = (1 - pa) * 500; paper(450 + sl, 1030, 700, 420, -0.02, pa); x.save(); x.globalAlpha *= pa; x.translate(450 + sl, 1030); x.rotate(-0.02); x.textAlign = 'left';
      x.font = '26px CPB'; x.fillStyle = '#8A2A22'; x.fillText('THE BMJ · DEC 2007', -300, -140); x.font = '84px BC8'; x.fillStyle = INK; x.fillText('MEDICAL MYTHS', -300, -50);
      x.font = '30px CP'; x.fillStyle = '#3A4256'; x.fillText(typed2('Vreeman & Carroll', t, tEvid), -300, 10); x.fillText(typed2('Myth: dim light ruins eyesight', t, tBMJ - 0.3), -300, 70);
      x.font = '30px CPB'; x.fillStyle = INK; x.fillText(typed2('Evidence: effects don\'t last', t, tBMJ + 0.3), -300, 130); x.restore(); }
  });

  // S3: the strain — the eye in dim light squints, blinks less, dries out, aches
  scene(t, tYour, tThen, () => {
    const sq = eio(P(t, tSquint - 0.1, tSquint + 0.3)); const dry = eo(P(t, tDry - 0.1, tDry + 0.4)), ache = eo(P(t, tAche - 0.15, tAche + 0.2));
    eye(450, 880, 1.25, lerp(1, 0.45, sq), eo(P(t, tYour - 0.2, tYour + 0.1)), dry, ache, lerp(1.3, 1.6, P(t, tYour, tStrain)));
    tag('STRAIN', 80, 1180, eo(P(t, tStrain - 0.15, tStrain + 0.1)), '#5B6478'); tag('SQUINT', 300, 1180, eo(P(t, tSquint - 0.15, tSquint + 0.1)), '#5B6478');
    // blink-rate meter falling
    const ma = eo(P(t, tBlink - 0.2, tBlink + 0.1)); if (ma > 0) { x.save(); x.globalAlpha *= ma; micro('BLINKS', 640, 1210, 1, LINE, 28, 'left'); x.fillStyle = 'rgba(6,18,44,0.8)'; rr(640, 1225, 180, 30, 8); x.fill(); x.fillStyle = AMB; rr(640, 1225, 180 * lerp(1, 0.35, eio(P(t, tBlink, tLess + 0.3))), 30, 8); x.fill(); x.restore(); }
    tag('DRY', 80, 1270, eo(P(t, tDry - 0.15, tDry + 0.1)), '#B9853A'); tag('ACHE', 230, 1270, eo(P(t, tAche - 0.15, tAche + 0.1)), RED);
  });

  // S4: rest — the eye closes, then opens clear; no lasting damage
  scene(t, tThen, tHarv, () => {
    const close = eio(P(t, tRest - 0.3, tRest + 0.2)) * (1 - eio(P(t, tNo - 0.3, tNo))); const heal = 1 - eo(P(t, tRest, tNo));
    eye(450, 880, 1.25, lerp(0.45, 0.02, close) + eio(P(t, tNo - 0.3, tNo)) * 0.98, 1, 0.9 * heal, 0, 1);
    if (close > 0.5) { micro('z', 680, 700, close, LINE, 60); micro('z', 730, 640, close * P(t, tRest, tRest + 0.3), LINE, 44); }
    // timeline: strain -> rest -> normal
    const ta = eo(P(t, tThen - 0.1, tThen + 0.2)); x.save(); x.globalAlpha *= ta; const tl = eio(P(t, tThen, tDamage)); x.strokeStyle = LINE; x.lineWidth = 4; x.beginPath(); x.moveTo(150, 1240); x.lineTo(150 + 600 * tl, 1240); x.stroke();
    [['STRAIN', 150, ACHE], ['REST', 450, AMB], ['NORMAL', 750, OK]].forEach(([s, px, c], i) => { if (tl * 600 + 150 >= px - 2) { x.fillStyle = c; x.beginPath(); x.arc(px, 1240, 14, 0, 7); x.fill(); micro(s, px, 1295, 1, c, 28); } }); x.restore();
    stamp('NO LASTING DAMAGE', 450, 560, 78, -0.05, t, tLast);
  });

  // S5: Harvard Health — dim light only tires your eyes faster: two fatigue bars racing
  scene(t, tHarv, tIf, () => {
    const ca = eo(P(t, tHarv - 0.2, tAgrees)); if (ca > 0) { paper(450, 640, 700, 220, 0.02, ca); x.save(); x.globalAlpha *= ca; x.translate(450, 640); x.rotate(0.02); x.textAlign = 'left';
      x.font = '26px CPB'; x.fillStyle = '#8A2A22'; x.fillText('HARVARD HEALTH PUBLISHING', -310, -50); x.font = '34px CP'; x.fillStyle = INK; x.fillText(typed2('"will not damage your eyesight"', t, tAgrees - 0.1), -310, 10);
      x.font = '30px CP'; x.fillStyle = '#3A4256'; x.fillText(typed2('...but tires your eyes faster', t, tTired - 0.3), -310, 60); x.restore(); }
    const ba = eo(P(t, tDim2 - 0.2, tDim2 + 0.1)); if (ba > 0) { x.save(); x.globalAlpha *= ba; const run = P(t, tDim2, tIf);
      [['DIM LIGHT', 1, 0.25, AMB], ['GOOD LIGHT', 0.45, 1, OK]].forEach(([s, rate, lit, c], i) => { const y = 930 + i * 210; lamp(150, y - 160, lit, 0.0); micro(s, 140, y - 20, 1, LINE, 34, 'left');
        x.fillStyle = 'rgba(6,18,44,0.8)'; rr(140, y, 620, 56, 12); x.fill(); x.fillStyle = c; rr(140, y, 620 * cl(run * rate * 1.25), 56, 12); x.fill(); micro('TIREDNESS', 760, y - 20, 0.7, LINE, 22, 'right'); });
      x.restore(); }
    tag('THAT\'S ALL', 300, 1340, eo(P(t, tGood - 0.1, tGood + 0.2)), '#2E8B57');
  });

  x.restore();
  twoExit(t, tIf, tSend, 'CASE #018');
  // loop: the dim lamp flickers back in the corner on "blaming dim light"
  const la = eo(P(t, tBlame - 0.2, tBlame + 0.1)); if (la > 0) { x.save(); x.translate(600, 540); x.scale(0.45, 0.45); lamp(0, 0, 0.25, la, Math.sin(t * 40) > 0.6 ? 0.2 : 0); x.restore(); }
  captions(t, phrases);
}
function typed2(s, t, t0) { const n = Math.floor((t - t0) * 30); return n <= 0 ? '' : s.slice(0, n); }
