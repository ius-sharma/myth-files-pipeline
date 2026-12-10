// CASE #013 — Sugar makes kids hyper?
import fs from 'fs';
import { x, W, LINE, RED, INK, cl, P, eo, eio, eb, lerp, rr, rng, blueprint, buildPhrases, captions, glowLine, stamp, shake, bigText, micro, outro, tag, makeT, paper } from '../lib.mjs';
const words = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url)));
export const DUR = 40.5;
const T = makeT(words), phrases = buildPhrases(words, 4);
const AMB = '#FFD36E', OK = '#7CFFB0', PINK = '#FF8FB1', SKY = '#9EDBFF';
function scene(t, a0, a1, fn) { if (t < a0 - 0.2 || t > a1 + 0.2) return; x.save(); x.globalAlpha = (a0 <= 0 ? 1 : P(t, a0 - 0.2, a0 + 0.15)) * (1 - P(t, a1 - 0.15, a1 + 0.15)); fn(); x.restore(); }

// ---- hero: a dial gauge whose face can be relabelled (HYPER-O-METER -> EXPECT-O-METER) ----
function gauge(cx, cy, R, v, face, o = {}) { const { a = 1, wob = 0, t = 0, col = AMB } = o; if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy);
  x.fillStyle = 'rgba(10,30,70,0.55)'; x.strokeStyle = LINE; x.lineWidth = 6; x.beginPath(); x.arc(0, 0, R, Math.PI, 0); x.lineTo(R, 40); x.lineTo(-R, 40); x.closePath(); x.fill(); x.stroke();
  const zones = [['#5CC8FF', 0, 0.33], ['#FFD36E', 0.33, 0.66], ['#E8453C', 0.66, 1]]; x.lineWidth = 26; x.lineCap = 'butt';
  zones.forEach(([c, a0, a1]) => { x.strokeStyle = c; x.globalAlpha *= 0.85; x.beginPath(); x.arc(0, 0, R - 34, Math.PI + a0 * Math.PI, Math.PI + a1 * Math.PI); x.stroke(); x.globalAlpha /= 0.85; });
  x.strokeStyle = LINE; for (let i = 0; i <= 10; i++) { const q = Math.PI + i / 10 * Math.PI; x.lineWidth = i % 5 ? 2 : 5; x.beginPath(); x.moveTo(Math.cos(q) * (R - 60), Math.sin(q) * (R - 60)); x.lineTo(Math.cos(q) * (R - 74 - (i % 5 ? 0 : 10)), Math.sin(q) * (R - 74 - (i % 5 ? 0 : 10))); x.stroke(); }
  x.font = '26px PM'; x.fillStyle = 'rgba(234,242,255,0.8)'; x.textAlign = 'center'; x.fillText('CALM', -R + 70, 30); x.fillText('HYPER', R - 76, 30);
  const q = Math.PI + cl(v + Math.sin(t * 37) * wob * 0.03) * Math.PI; x.save(); x.rotate(q); x.fillStyle = col; x.shadowColor = 'rgba(255,211,110,0.6)'; x.shadowBlur = 14; x.beginPath(); x.moveTo(R - 70, 0); x.lineTo(-18, -12); x.lineTo(-18, 12); x.closePath(); x.fill(); x.restore();
  x.fillStyle = LINE; x.beginPath(); x.arc(0, 0, 20, 0, 7); x.fill();
  x.font = '40px BC8'; x.fillStyle = LINE; x.fillText(face, 0, 100); x.restore(); }
// sugar cube (isometric)
function cube(cx, cy, s, a = 1, glow = 0) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s); x.lineJoin = 'round'; x.strokeStyle = 'rgba(30,40,60,0.55)'; x.lineWidth = 2;
  x.fillStyle = '#FFFFFF'; x.beginPath(); x.moveTo(0, -30); x.lineTo(30, -15); x.lineTo(0, 0); x.lineTo(-30, -15); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = '#DDE6F2'; x.beginPath(); x.moveTo(-30, -15); x.lineTo(0, 0); x.lineTo(0, 34); x.lineTo(-30, 19); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = '#C4D0E2'; x.beginPath(); x.moveTo(30, -15); x.lineTo(0, 0); x.lineTo(0, 34); x.lineTo(30, 19); x.closePath(); x.fill(); x.stroke();
  const r = rng(5); x.fillStyle = 'rgba(150,165,190,0.6)'; for (let i = 0; i < 14; i++) x.fillRect(-26 + r() * 52, -24 + r() * 50, 2, 2); x.restore(); }
// a small boy figure; jitter makes him bounce
function boy(cx, cy, s, col = LINE, a = 1, jit = 0, t = 0, seed = 0) { if (a <= 0) return; const j = jit * Math.sin(t * 22 + seed * 3.1) * 6; x.save(); x.globalAlpha *= a; x.translate(cx, cy + j); x.scale(s, s); x.strokeStyle = col; x.fillStyle = col; x.lineWidth = 5; x.lineCap = 'round';
  x.beginPath(); x.arc(0, -46, 14, 0, 7); x.fill(); x.beginPath(); x.moveTo(0, -30); x.lineTo(0, 4); x.moveTo(0, -22); x.lineTo(-16 - jit * 6, -8 - jit * 16); x.moveTo(0, -22); x.lineTo(16 + jit * 6, -8 - jit * 16); x.moveTo(0, 4); x.lineTo(-10, 30); x.moveTo(0, 4); x.lineTo(10, 30); x.stroke(); x.restore(); }
// a mum figure (taller, skirt)
function mum(cx, cy, s, col = LINE, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s); x.strokeStyle = col; x.fillStyle = col; x.lineWidth = 5; x.lineCap = 'round';
  x.beginPath(); x.arc(0, -82, 17, 0, 7); x.fill(); x.beginPath(); x.moveTo(-6, -64); x.lineTo(-26, 10); x.lineTo(26, 10); x.lineTo(6, -64); x.closePath(); x.fill(); x.beginPath(); x.moveTo(-8, 10); x.lineTo(-8, 44); x.moveTo(8, 10); x.lineTo(8, 44); x.moveTo(-6, -56); x.lineTo(-30, -24); x.moveTo(6, -56); x.lineTo(30, -24); x.stroke(); x.restore(); }
// placebo cup with a label
function cup(cx, cy, s, lbl, a = 1, lcol = '#3A4256') { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s); x.strokeStyle = LINE; x.lineWidth = 5; x.fillStyle = 'rgba(234,242,255,0.12)';
  x.beginPath(); x.moveTo(-50, -70); x.lineTo(-38, 70); x.lineTo(38, 70); x.lineTo(50, -70); x.closePath(); x.fill(); x.stroke(); x.fillStyle = 'rgba(160,210,255,0.35)'; x.beginPath(); x.moveTo(-45, -30); x.lineTo(-38, 66); x.lineTo(38, 66); x.lineTo(45, -30); x.closePath(); x.fill();
  x.fillStyle = '#F3EAD3'; rr(-46, -8, 92, 40, 4); x.fill(); x.font = '22px CPB'; x.fillStyle = lcol; x.textAlign = 'center'; x.fillText(lbl, 0, 20); x.restore(); }

export function frame(t) {
  blueprint(t, 'CASE #013');
  const tHyp = T('hyper'), tExp = T('expectations'), tDo = T('do'), tIn = T('in'), t1994 = T('1994'), t35 = T('35'), tPla = T('placebo'), tZero = T('zero'), tEvery = T('every'), tOne = T('one'),
    tTheir = T('their'), tConv = T('convinced'), tSens = T('sensitive'), tHalf = T('half'), tFool = T('fooled'), tTold = T('told'), tBig = T('big'), tDose = T('dose'),
    tSame = T('same'), tPla2 = T('placebo', 2), tThose = T('those', 2), tRated = T('rated'), tHypA = T('hyperactive'), tIn2 = T('in', 2), t1995 = T('1995'), tRev = T('review'), t23 = T('23'), tBlind = T('blinded'), tNo = T('no'), tMean = T('meaningful'), tEff = T('effect'),
    tF = T('follow'), tHyp2 = T('hyper', 2), tStory = T('story');
  x.save(); shake(t, [tDo + 0.05, tFool + 0.05, tNo + 0.05], 12);

  // S1: the HYPER-O-METER. Sugar cubes drop, needle slams to HYPER, then the face is relabelled
  scene(t, 0, tIn, () => {
    const drop = i => eb(P(t, 0.1 + i * 0.12, 0.45 + i * 0.12));
    for (let i = 0; i < 5; i++) { const d = drop(i); cube(230 + (i % 3) * 70 + (i > 2 ? 35 : 0), lerp(300, 1330 - (i > 2 ? 52 : 0), d), 1.3, d > 0 ? 1 : 0); }
    const v = eio(P(t, 0.5, tHyp + 0.1)) * 0.92 * (1 - eio(P(t, tExp, tDo)) * 0.0);
    const relabel = P(t, tExp - 0.1, tExp + 0.4);
    gauge(450, 1000, 330, v, '', { t, wob: 1 - relabel });
    // the face card flips from HYPER-O-METER to EXPECT-O-METER
    x.save(); x.translate(450, 1170); x.scale(1, Math.abs(Math.cos(relabel * Math.PI)) || 0.02); paper(0, 0, 440, 86, 0, 1); x.font = '46px BC8'; x.fillStyle = relabel < 0.5 ? INK : '#8A2A22'; x.textAlign = 'center'; x.fillText(relabel < 0.5 ? 'SUGAR-O-METER' : 'EXPECT-O-METER', 0, 16); x.restore();
    tag('CLAIM: SUGAR MAKES KIDS HYPER', 80, 470, eo(P(t, 0.1, 0.4)));
    stamp('BUSTED', 470, 700, 120, -0.08, t, tDo);
  });

  // S2: 1994. 35 boys, 35 identical cups, every cup 0 g sugar
  scene(t, tIn, tTheir, () => {
    bigText('1994', 450, 560, 140, eo(P(t, tIn - 0.1, t1994 + 0.2)), AMB);
    micro('HOOVER & MILICH · J. ABNORMAL CHILD PSYCHOLOGY', 450, 610, eo(P(t, t1994, t1994 + 0.4)), 'rgba(234,242,255,0.75)', 22);
    for (let i = 0; i < 35; i++) { const c = i % 7, r = Math.floor(i / 7), bx = 150 + c * 100, by = 790 + r * 128, ap = eo(P(t, t35 - 0.3 + i * 0.025, t35 + i * 0.025));
      boy(bx, by, 0.95, LINE, ap);
      const cp = eo(P(t, tPla - 0.2 + i * 0.02, tPla + 0.1 + i * 0.02)); if (cp > 0) cup(bx + 34, by + 4, 0.28, '0 g', cp);
      const ck = eb(P(t, tEvery + i * 0.03, tEvery + 0.18 + i * 0.03)); if (ck > 0) { x.save(); x.translate(bx - 30, by - 62); x.scale(ck, ck); x.strokeStyle = OK; x.lineWidth = 6; x.lineCap = 'round'; x.beginPath(); x.moveTo(-10, 0); x.lineTo(-2, 9); x.lineTo(13, -10); x.stroke(); x.restore(); } }
    const n = Math.min(35, Math.floor(eio(P(t, t35 - 0.3, t35 + 0.9)) * 35)); micro(`BOYS AGED 5-7: ${n}`, 450, 1420, eo(P(t, t35 - 0.3, t35)), LINE, 30);
    bigText('ZERO SUGAR', 450, 690, 64, eo(P(t, tZero - 0.1, tZero + 0.2)) * (1 - P(t, tEvery, tEvery + 0.2)), OK);
    bigText('ALL 35', 450, 690, 64, eo(P(t, tOne - 0.2, tOne + 0.1)), OK);
  });

  // S3: two rooms of mums. Left: told placebo. Right: told SUGAR (a fake label slapped on the same cup)
  scene(t, tTheir, tSame, () => {
    const ma = eo(P(t, tTheir - 0.2, tTheir + 0.3));
    for (let i = 0; i < 3; i++) { mum(210 + i * 80, 820, 1, LINE, ma); mum(560 + i * 80, 820, 1, LINE, ma); }
    // thought bubble: "sugar sensitive"
    const bp = eo(P(t, tConv - 0.1, tConv + 0.3)) * (1 - P(t, tHalf - 0.2, tHalf + 0.1)); if (bp > 0) { x.save(); x.globalAlpha *= bp; paper(450, 600, 560, 120, -0.02, 1); x.font = '40px CPB'; x.fillStyle = INK; x.textAlign = 'center'; x.fillText('"MY SON IS', 450, 588); x.fillText('SUGAR SENSITIVE"', 450, 632); x.restore(); for (let k = 0; k < 3; k++) { x.save(); x.globalAlpha *= bp; x.fillStyle = '#F3EAD3'; x.beginPath(); x.arc(450 + k * 14, 690 + k * 26, 12 - k * 3, 0, 7); x.fill(); x.restore(); } }
    // split wall
    const sp = eio(P(t, tHalf - 0.2, tHalf + 0.3)); if (sp > 0) glowLine(() => { x.setLineDash([16, 12]); x.beginPath(); x.moveTo(450, 640); x.lineTo(450, lerp(640, 1400, sp)); x.stroke(); }, 3);
    micro('TOLD: PLACEBO', 290, 940, sp, SKY, 28); micro('TOLD: SUGAR', 640, 940, sp, PINK, 28);
    // the cups: identical. right one gets a fake SUGAR label slapped on
    cup(290, 1150, 1.05, 'PLACEBO', eo(P(t, tHalf, tHalf + 0.3)));
    cup(640, 1150, 1.05, 'PLACEBO', eo(P(t, tHalf, tHalf + 0.3)));
    const lp = eb(P(t, tTold + 0.1, tTold + 0.35)); if (lp > 0) { x.save(); x.translate(640, 1160); x.rotate(-0.12); x.scale(lerp(1.8, 1, lp), lerp(1.8, 1, lp)); x.globalAlpha *= cl(lp); x.fillStyle = RED; rr(-92, -34, 184, 68, 8); x.fill(); x.font = '38px BC8'; x.fillStyle = '#fff'; x.textAlign = 'center'; x.fillText('BIG SUGAR', 0, 13); x.restore(); }
    bigText('FOOLED', 640, 1380, 96, eo(P(t, tFool - 0.1, tFool + 0.2)), PINK);
    micro('THE CUP NEVER CHANGED', 450, 1430, eo(P(t, tDose - 0.1, tDose + 0.3)), 'rgba(234,242,255,0.8)', 26);
  });

  // S4: same placebo = ; then mums' hyperactivity ratings split
  scene(t, tSame, tIn2, () => {
    const ea = eo(P(t, tSame - 0.2, tSame + 0.2)); cup(300, 760, 0.9, 'PLACEBO', ea); cup(600, 760, 0.9, 'PLACEBO', ea);
    bigText('=', 450, 800, 130, eb(P(t, tPla2 - 0.2, tPla2 + 0.1)), OK);
    // rating chart
    const ca = eo(P(t, tThose - 0.2, tThose + 0.2)); if (ca > 0) { x.save(); x.globalAlpha *= ca; x.strokeStyle = LINE; x.lineWidth = 4; x.beginPath(); x.moveTo(170, 1000); x.lineTo(170, 1340); x.lineTo(760, 1340); x.stroke(); x.restore(); micro("MOMS' HYPERACTIVITY RATINGS", 450, 975, ca, LINE, 26); }
    const g = eio(P(t, tRated, tHypA + 0.3)); x.save(); x.fillStyle = SKY; rr(230, 1340 - 110 * cl(g * 2), 180, 110 * cl(g * 2), 6); x.fill(); x.fillStyle = PINK; rr(500, 1340 - 270 * g, 180, 270 * g, 6); x.fill(); x.restore();
    micro('TOLD PLACEBO', 320, 1385, ca, SKY, 24); micro('TOLD SUGAR', 590, 1385, ca, PINK, 24);
    micro('ILLUSTRATION · DIRECTION FROM THE 1994 STUDY', 450, 1430, ca, 'rgba(234,242,255,0.6)', 20);
    for (let i = 0; i < 4; i++) boy(530 + i * 40, 1340 - 270 * g - 22, 0.6, PINK, g > 0.6 ? 1 : 0, 1, t, i);
  });

  // S5: 1995 review. 23 study cards fall into a pile; a needle on an effect axis settles at zero
  scene(t, tIn2, tF, () => {
    bigText('1995', 450, 560, 140, eo(P(t, tIn2 - 0.1, t1995 + 0.2)), AMB);
    micro('JAMA · META-ANALYSIS OF 16 PAPERS', 450, 610, eo(P(t, t1995, t1995 + 0.4)), 'rgba(234,242,255,0.75)', 22);
    const r = rng(23);
    for (let i = 0; i < 23; i++) { const p = eo(P(t, t23 - 0.4 + i * 0.05, t23 - 0.1 + i * 0.05)); if (p <= 0) continue; const tx = 450 + (r() - 0.5) * 120, ty = 860 - i * 4, rot = (r() - 0.5) * 0.5; x.save(); x.globalAlpha *= p; x.translate(lerp(tx + (r() - .5) * 900, tx, p), lerp(300, ty, p)); x.rotate(rot * p); paper(0, 0, 230, 150, 0, 1); x.fillStyle = 'rgba(58,66,86,0.4)'; for (let k = 0; k < 4; k++) x.fillRect(-90, -40 + k * 24, 150 + (k % 2) * 20, 8); x.font = '20px CPB'; x.fillStyle = '#8A2A22'; x.textAlign = 'left'; x.fillText('DOUBLE-BLIND', -90, -50); x.restore(); }
    micro(`BLINDED STUDIES: ${Math.min(23, Math.floor(eio(P(t, t23 - 0.4, tBlind + 0.4)) * 23))}`, 450, 980, eo(P(t, t23 - 0.4, t23)), LINE, 30);
    // effect axis
    const aa = eo(P(t, tNo - 0.3, tNo)); if (aa > 0) { x.save(); x.globalAlpha *= aa; glowLine(() => { x.beginPath(); x.moveTo(150, 1200); x.lineTo(750, 1200); x.stroke(); x.beginPath(); x.moveTo(450, 1170); x.lineTo(450, 1230); x.stroke(); }, 4); micro('CALMER', 180, 1260, 1, SKY, 24, 'left'); micro('MORE HYPER', 720, 1260, 1, PINK, 24, 'right'); micro('NO EFFECT', 450, 1150, 1, OK, 24);
      const m = lerp(700, 450, eb(P(t, tNo, tEff + 0.3))); x.fillStyle = AMB; x.beginPath(); x.moveTo(m, 1192); x.lineTo(m - 16, 1164); x.lineTo(m + 16, 1164); x.closePath(); x.fill(); x.restore(); }
    bigText('NO MEANINGFUL EFFECT', 450, 1370, 70, eo(P(t, tMean - 0.1, tEff + 0.1)), OK);
  });

  x.restore();
  if (t > tF - 0.2) { x.save(); x.translate(-90, 0); outro(t, tF - 0.1, 'CASE #014'); x.restore();
    const a = eo(P(t, tF + 0.3, tF + 0.7)); gauge(450, 640, 190, lerp(0.9, 0.15, eio(P(t, tHyp2, tStory + 0.2))), '', { a, t }); bigText('CHECK THE STORY', 450, 780, 56, eo(P(t, tStory - 0.3, tStory)), AMB); }
  captions(t, phrases);
}
