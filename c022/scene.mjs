// CASE #022 — Does trimming your hair make it grow faster? (Zack-style script, blueprint visuals)
import fs from 'fs';
import { x, W, LINE, RED, INK, cl, P, eo, eio, eb, lerp, rr, rng, blueprint, buildPhrases, captions, glowLine, stamp, shake, bigText, micro, tag, makeT, paper, label } from '../lib.mjs';
const words = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url)));
export const DUR = 29.7;
const T = makeT(words), phrases = buildPhrases(words, 4);
const HAIR = '#3A2418', HAIRL = '#6B4430', DEADC = '#8C8F99', SKIN = '#E7A97F', SKIND = '#C9876A', DERM = '#F0C2A0', OK = '#7CFFB0', AMB = '#FFD36E', STEEL = '#D7DEE8';
function scene(t, a0, a1, fn) { if (t < a0 - 0.2 || t > a1 + 0.2) return; x.save(); x.globalAlpha = (a0 <= 0 ? 1 : P(t, a0 - 0.2, a0 + 0.15)) * (1 - P(t, a1 - 0.15, a1 + 0.15)); fn(); x.restore(); }

// one hanging strand: from (x0,y0) down to length L, gentle sway
function strand(x0, y0, L, t, w = 6, col = HAIR, ph = 0) { x.save(); x.strokeStyle = col; x.lineWidth = w; x.lineCap = 'round'; x.beginPath(); x.moveTo(x0, y0);
  for (let k = 1; k <= 24; k++) { const f = k / 24; x.lineTo(x0 + Math.sin(f * 3 + ph + t * 1.6) * 14 * f, y0 + L * f); } x.stroke(); x.restore(); }
const tipX = (x0, L, t, ph, f = 1) => x0 + Math.sin(f * 3 + ph + t * 1.6) * 14 * f;

// scissors: (cx,cy) pivot, open 0..1, rotation
function scissors(cx, cy, open, rot = 0, s = 1, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.rotate(rot); x.scale(s, s);
  const blade = sgnA => { x.save(); x.rotate(sgnA * (0.06 + open * 0.38)); x.fillStyle = STEEL; x.beginPath(); x.moveTo(0, -8); x.lineTo(210, -3); x.lineTo(212, 4); x.lineTo(0, 10); x.closePath(); x.fill(); x.strokeStyle = '#8D97A8'; x.lineWidth = 2; x.stroke();
    x.fillStyle = RED; x.lineWidth = 14; x.strokeStyle = RED; x.beginPath(); x.ellipse(-70, sgnA * 22, 40, 26, 0, 0, 7); x.stroke(); x.fillRect(-36, sgnA * 6 - 6, 40, 12); x.restore(); };
  blade(1); blade(-1); x.fillStyle = '#5A6476'; x.beginPath(); x.arc(0, 0, 9, 0, 7); x.fill(); x.restore(); }
const snipOpen = (t, t0) => { const d = t - t0; if (d < -0.25) return 1; if (d < 0) return 1 + d * 4; if (d < 0.25) return d * 4; return 1; }; // closes at t0

function falling(t, t0, cx, cy, seed, a = 1) { const d = t - t0; if (d < 0 || d > 1.6) return; const r = rng(seed); x.save(); x.globalAlpha *= a * (1 - d / 1.6); x.strokeStyle = HAIR; x.lineWidth = 5; x.lineCap = 'round';
  for (let k = 0; k < 7; k++) { const dx = (r() - 0.5) * 160, rot = (r() - 0.5) * 2 + d * (r() - 0.5) * 4, yy = cy + d * d * 420 + d * 60; x.save(); x.translate(cx + dx + d * dx * 0.6, yy); x.rotate(rot); x.beginPath(); x.moveTo(-22, 0); x.quadraticCurveTo(0, 8, 22, 0); x.stroke(); x.restore(); } x.restore(); }

// the hanging lock used for the first and last frames
function lock(t, bottom, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a;
  const g = x.createLinearGradient(0, 470, 0, 560); g.addColorStop(0, 'rgba(58,36,24,1)'); g.addColorStop(1, 'rgba(58,36,24,0.0)'); x.fillStyle = HAIR; x.beginPath(); x.ellipse(450, 430, 420, 120, 0, 0, Math.PI); x.fill();
  x.save(); x.beginPath(); x.ellipse(450, 430, 420, 120, 0, 0, Math.PI); x.clip(); x.strokeStyle = HAIRL; x.lineWidth = 4; for (let k = -12; k <= 12; k++) { x.beginPath(); x.moveTo(450 + k * 10, 430); x.quadraticCurveTo(450 + k * 26, 470, 450 + k * 30, 560); x.stroke(); } x.restore();
  for (let k = 0; k < 15; k++) strand(250 + k * 28, 470, bottom - 470 + Math.sin(k * 1.7) * 18, t, 9, k % 3 ? HAIR : HAIRL, k * 0.4);
  x.restore(); }

// skin cross-section with one follicle; hair hangs down out of it (scalp at the top)
const SK0 = 500, SK1 = 800, FX = 450;
function crossSection(t, o = {}) { const { bulbGlow = 0, dead = 0, push = 0, a = 1, shaftL = 620 } = o; if (a <= 0) return; x.save(); x.globalAlpha *= a;
  x.fillStyle = DERM; x.fillRect(60, SK0, 790, SK1 - SK0); x.fillStyle = SKIN; x.fillRect(60, SK1 - 46, 790, 46); x.fillStyle = SKIND; x.fillRect(60, SK1 - 6, 790, 6);
  x.strokeStyle = 'rgba(160,90,60,0.35)'; x.lineWidth = 3; for (let k = 0; k < 6; k++) { x.beginPath(); x.moveTo(60, SK0 + 40 + k * 36); for (let i = 0; i <= 20; i++) x.lineTo(60 + i * 39.5, SK0 + 40 + k * 36 + Math.sin(i + k) * 6); x.stroke(); }
  // follicle sheath
  x.fillStyle = '#D99A7E'; rr(FX - 34, SK0 + 40, 68, SK1 - SK0 - 40, 30); x.fill();
  // bulb
  const pulse = 1 + Math.sin(t * 6) * 0.06 * bulbGlow; x.save(); x.translate(FX, SK0 + 80); x.scale(pulse, pulse);
  if (bulbGlow > 0) { const g = x.createRadialGradient(0, 0, 10, 0, 0, 120); g.addColorStop(0, `rgba(124,255,176,${0.55 * bulbGlow})`); g.addColorStop(1, 'rgba(124,255,176,0)'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 120, 0, 7); x.fill(); }
  x.fillStyle = '#B5523F'; x.beginPath(); x.ellipse(0, 0, 44, 52, 0, 0, 7); x.fill(); x.fillStyle = '#E58A6B'; x.beginPath(); x.ellipse(0, 10, 22, 26, 0, 0, 7); x.fill(); x.restore();
  // hair inside the follicle (alive, dark) then out of the skin (dead after `dead`)
  x.fillStyle = HAIR; x.fillRect(FX - 10, SK0 + 110, 20, SK1 - SK0 - 110);
  const col = dead > 0.5 ? DEADC : HAIR; x.fillStyle = col; rr(FX - 10, SK1, 20, shaftL, 10); x.fill();
  // growth marks scrolling down the shaft (push)
  x.fillStyle = 'rgba(255,255,255,0.35)'; for (let k = 0; k < 14; k++) { const yy = SK1 + ((k * 50 + push * 50) % shaftL); x.fillRect(FX - 10, yy, 20, 4); }
  x.restore(); }

export function frame(t) {
  blueprint(t, 'CASE #022');
  const tTrim = T('trim'), t6 = T('6'), t8 = T('8'), tWeeks = T('weeks'), tProb = T('probably'), tFast = T('faster'), tBut = T('but'), tBulb = T('bulb'), tScalp = T('scalp'), tPart = T('part'), tSee = T('see'), tDead = T('dead'),
    tSc = T('scissors'), tNever = T('never'), tReach = T('reach'), tSo = T('so'), tKeeps = T('keeps'), tPush = T('pushing'), t1 = T('1'), tCm = T('centimetre'), tMonth = T('month'), tSkip = T('skip'), tTrims = T('trims'),
    tSplit = T('split'), tCreep = T('creep'), tStrand = T('strand'), tSnaps = T('snaps'), tSo2 = T('so', 2), tTrim2 = T('trim', 2), tWont = T("won't"), tFast2 = T('faster', 2), tIt = T('it', 3), tStops = T('stops'), tBreak = T('breaking');
  x.save(); shake(t, [tSnaps + 0.05], 14);

  // S1 (frame 1): a lock of hair hanging, scissors already snipping the ends; "6-8 WEEKS" calendar; MYTH tag
  scene(t, 0, tBut - 0.1, () => {
    const bottom = 1240; lock(t, bottom);
    const cuts = [0.35, tWeeks - 0.05, tFast + 0.1];
    let open = 1; cuts.forEach(c => { open = Math.min(open, snipOpen(t, c)); });
    scissors(560 + Math.sin(t * 1.3) * 20, bottom - 20, open, Math.PI + 0.05, 1.25);
    cuts.forEach((c, i) => falling(t, c, 450, bottom, 20 + i));
    const ca = eb(P(t, t6 - 0.15, t6 + 0.15)); if (ca > 0) { x.save(); x.translate(250, 1370); x.scale(ca, ca); x.rotate(-0.05); paper(0, 0, 300, 120, 0); x.fillStyle = RED; x.fillRect(-150, -60, 300, 28); x.font = '54px BC8'; x.fillStyle = INK; x.textAlign = 'center'; x.fillText(t > t8 - 0.05 ? '6–8 WEEKS' : '6 WEEKS', 0, 42); x.restore(); }
    tag('MYTH: TRIMS MAKE HAIR GROW FASTER', 60, 560, eo(P(t, tProb - 0.1, tProb + 0.2)) * (1 - P(t, tFast - 0.1, tFast + 0.1)));
    const sp = eb(P(t, tFast - 0.15, tFast + 0.15)); if (sp > 0) { x.save(); x.translate(640, 1360); x.scale(sp, sp); x.fillStyle = 'rgba(6,18,44,0.85)'; x.beginPath(); x.arc(0, 0, 90, Math.PI, 0); x.fill(); x.strokeStyle = LINE; x.lineWidth = 6; x.beginPath(); x.arc(0, 0, 90, Math.PI, 0); x.stroke();
      const q = Math.PI + Math.PI * (0.55 + 0.4 * (0.5 + 0.5 * Math.sin(t * 9))); x.strokeStyle = AMB; x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(q) * 72, Math.sin(q) * 72); x.stroke(); x.font = '34px BC8'; x.fillStyle = AMB; x.textAlign = 'center'; x.fillText('FASTER?', 0, 44); x.restore(); }
  });

  // S2: under the scalp — the bulb is alive, the part you see is dead
  scene(t, tBut - 0.15, tSc - 0.1, () => {
    const zi = eo(P(t, tBut - 0.15, tBut + 0.4)); x.save(); x.translate(450, 900); x.scale(lerp(0.7, 1, zi), lerp(0.7, 1, zi)); x.translate(-450, -900);
    crossSection(t, { bulbGlow: eo(P(t, tBulb - 0.1, tBulb + 0.2)), dead: P(t, tDead - 0.05, tDead + 0.05) });
    x.restore();
    micro('SCALP', 120, SK0 + 40, zi * eo(P(t, tScalp - 0.2, tScalp)), INK, 30, 'left');
    label('BULB: ALIVE', 560, SK0 - 40, FX + 30, SK0 + 70, 'left', eo(P(t, tBulb - 0.1, tBulb + 0.2)));
    const sa = eo(P(t, tPart - 0.1, tSee + 0.1)); if (sa > 0) { x.save(); x.globalAlpha *= sa; x.setLineDash([12, 8]); x.strokeStyle = AMB; x.lineWidth = 4; rr(FX - 46, SK1 + 10, 92, 600, 14); x.stroke(); x.setLineDash([]); x.restore();
      label('THE PART YOU SEE', 150, 1150, FX - 30, 1100, 'left', sa); }
    label('DEAD KERATIN', 560, 1300, FX + 12, 1250, 'left', eo(P(t, tDead - 0.05, tDead + 0.2)));
    stamp('DEAD', 640, 1060, 110, 0.08, t, tDead);
  });

  // S3: "The scissors never reach it." — snip far below the skin; the bulb never hears about it
  scene(t, tSc - 0.15, tSo - 0.05, () => {
    crossSection(t, { bulbGlow: 1, dead: 1 });
    const op = snipOpen(t, tSc + 0.25); scissors(FX + 10, 1300, op, Math.PI, 1.1);
    falling(t, tSc + 0.25, FX, 1330, 31);
    const da = eo(P(t, tNever - 0.15, tNever + 0.1)); if (da > 0) { x.save(); x.globalAlpha *= da; x.setLineDash([10, 10]); glowLine(() => { x.beginPath(); x.moveTo(720, 1290); x.lineTo(720, SK0 + 80); x.stroke(); }, 3, AMB); x.setLineDash([]); x.restore();
      // a ripple from the cut that dies out long before the skin
      const rp = P(t, tSc + 0.25, tReach + 0.3); x.save(); x.globalAlpha *= da * (1 - rp); x.strokeStyle = LINE; x.lineWidth = 4; x.beginPath(); x.arc(FX, 1290, 30 + rp * 260, Math.PI * 1.15, Math.PI * 1.85); x.stroke(); x.restore(); }
    const xa = eb(P(t, tReach - 0.1, tReach + 0.2)); if (xa > 0) { x.save(); x.translate(720, 870); x.scale(xa, xa); x.fillStyle = RED; x.beginPath(); x.arc(0, 0, 46, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 10; x.lineCap = 'round'; x.beginPath(); x.moveTo(-18, -18); x.lineTo(18, 18); x.moveTo(18, -18); x.lineTo(-18, 18); x.stroke(); x.restore(); }
    micro('NEVER REACHES THE BULB', 450, 1420, xa, AMB, 30);
  });

  // S4: the bulb keeps pushing hair out — ruler + 1 CM / MONTH counter, calendar months tick
  scene(t, tSo - 0.15, tSkip - 0.1, () => {
    const push = (t - tSo) * 5; crossSection(t, { bulbGlow: 1, dead: 1, push, shaftL: 560 + (t - tSo) * 30 });
    // arrow down the shaft
    const ar = eo(P(t, tPush - 0.2, tPush + 0.1)); if (ar > 0) { const yy = 880 + ((t * 160) % 260); x.save(); x.globalAlpha *= ar; x.fillStyle = OK; x.beginPath(); x.moveTo(FX - 70, yy); x.lineTo(FX - 40, yy + 40); x.lineTo(FX - 100, yy + 40); x.closePath(); x.fill(); x.fillRect(FX - 78, yy - 60, 16, 60); x.restore(); }
    const ra = eo(P(t, t1 - 0.2, t1 + 0.1)); if (ra > 0) { x.save(); x.globalAlpha *= ra; x.fillStyle = 'rgba(234,242,255,0.9)'; rr(600, 860, 70, 420, 8); x.fill(); x.fillStyle = INK; for (let k = 0; k <= 20; k++) x.fillRect(600, 860 + k * 21, k % 5 ? 20 : 36, 3); x.restore();
      const fill = eio(P(t, t1, tMonth + 0.3)); x.save(); x.globalAlpha *= ra; x.fillStyle = OK; x.fillRect(676, 860, 14, 420 * fill); x.restore();
      bigText('1 CM', 735, 820, 80, ra, OK); }
    const ma = eo(P(t, tMonth - 0.15, tMonth + 0.1)); if (ma > 0) { const mo = 1 + Math.floor(P(t, tMonth, tSkip) * 3); x.save(); x.translate(250, 1350); x.globalAlpha *= ma; paper(0, 0, 260, 110, -0.04); x.rotate(-0.04); x.fillStyle = RED; x.fillRect(-130, -55, 260, 26); x.font = '50px BC8'; x.fillStyle = INK; x.textAlign = 'center'; x.fillText('MONTH ' + mo, 0, 40); x.restore(); }
  });

  // S5: skip trims — split end creeps up the strand and it snaps
  scene(t, tSkip - 0.15, tSo2 - 0.05, () => {
    const sk = eb(P(t, tSkip - 0.1, tSkip + 0.2)) * (1 - P(t, tSplit - 0.2, tSplit + 0.1)); if (sk > 0) { scissors(450, 960, 1, -0.4, 1.3, sk); x.save(); x.globalAlpha *= sk; x.strokeStyle = RED; x.lineWidth = 16; x.lineCap = 'round'; x.beginPath(); x.moveTo(300, 820); x.lineTo(600, 1100); x.moveTo(600, 820); x.lineTo(300, 1100); x.stroke(); x.restore();
      micro('NO TRIM', 450, 1260, sk, RED, 40); }
    const za = eo(P(t, tSplit - 0.2, tSplit + 0.15)); if (za > 0) { x.save(); x.globalAlpha *= za;
      // a thick strand under a magnifier, hanging from the top
      const top = 520, bot = 1380, sy = lerp(bot, 820, eio(P(t, tSplit, tSnaps))), snapped = t > tSnaps + 0.05, d = t - tSnaps;
      x.fillStyle = HAIR; x.fillRect(420, top, 60, (snapped ? sy : sy) - top);
      x.strokeStyle = 'rgba(255,255,255,0.12)'; x.lineWidth = 3; for (let k = 0; k < 4; k++) { x.beginPath(); x.moveTo(430 + k * 13, top); x.lineTo(430 + k * 13, sy); x.stroke(); }
      const drawFork = (oy, rot) => { x.save(); x.translate(450, sy + oy); x.rotate(rot); x.fillStyle = HAIR;
        x.beginPath(); x.moveTo(-30, 0); x.lineTo(-4, 0); x.lineTo(-24 - (bot - sy) * 0.08, bot - sy); x.lineTo(-56 - (bot - sy) * 0.1, bot - sy); x.closePath(); x.fill();
        x.beginPath(); x.moveTo(4, 0); x.lineTo(30, 0); x.lineTo(56 + (bot - sy) * 0.1, bot - sy); x.lineTo(24 + (bot - sy) * 0.08, bot - sy); x.closePath(); x.fill(); x.restore(); };
      if (!snapped) drawFork(0, 0); else if (d < 1.2) { x.save(); x.globalAlpha *= 1 - d / 1.2; drawFork(d * d * 500 + d * 80, d * 1.2); x.restore(); }
      x.restore();
      label('SPLIT', 560, sy - 60, 470, sy + 20, 'left', za * (1 - P(t, tSnaps, tSnaps + 0.2)));
      // creeping arrow
      const ca = P(t, tCreep - 0.1, tCreep + 0.1) * (1 - P(t, tSnaps - 0.1, tSnaps)); if (ca > 0) { x.save(); x.globalAlpha *= ca; x.fillStyle = AMB; x.beginPath(); x.moveTo(330, sy - 40); x.lineTo(300, sy + 10); x.lineTo(360, sy + 10); x.closePath(); x.fill(); x.fillRect(322, sy + 10, 16, 90); x.restore(); }
    }
    stamp('SNAP', 640, 760, 120, -0.1, t, tSnaps);
  });

  // S6: trimmed vs untrimmed — same growth speed
  scene(t, tSo2 - 0.15, tIt - 0.05, () => {
    const g = eio(P(t, tSo2, tFast2 + 0.3));
    x.save(); x.fillStyle = DERM; x.fillRect(60, 560, 790, 80); x.fillStyle = SKIN; x.fillRect(60, 620, 790, 20); x.restore();
    [[250, 'TRIMMED'], [650, 'NOT TRIMMED']].forEach(([cx, nm], i) => { strand(cx, 640, 300 + g * 460, t, 14, HAIR, i);
      x.fillStyle = 'rgba(6,18,44,0.85)'; rr(cx - 110, 1440 - 40 - 20, 220, 40, 8); micro(nm, cx, 1420, 1, LINE, 28); });
    const eqa = eb(P(t, tWont - 0.1, tWont + 0.2)); if (eqa > 0) { x.save(); x.translate(450, 1000); x.scale(eqa, eqa); x.fillStyle = OK; rr(-40, -26, 80, 16, 6); x.fill(); rr(-40, 10, 80, 16, 6); x.fill(); x.restore(); micro('SAME SPEED', 450, 1100, eqa, OK, 34); }
    const sa = eo(P(t, tTrim2 - 0.1, tTrim2 + 0.2)); if (sa > 0) scissors(330, 1240 + g * 0, 1 - 0.4 * Math.abs(Math.sin(t * 6)), Math.PI, 0.6, sa);
  });

  // S7: payoff + loop — scissors snip off the split end, strand stays whole; back to the hanging lock
  scene(t, tIt - 0.15, DUR + 1, () => {
    const back = eio(P(t, tBreak + 0.6, tBreak + 1.3));
    const bottom = 1240; lock(t, bottom, back);
    const sa = 1 - back; if (sa > 0) { x.save(); x.globalAlpha *= sa;
      x.fillStyle = HAIR; x.fillRect(420, 520, 60, 640); const cut = t > tStops + 0.1;
      if (!cut) { x.beginPath(); x.moveTo(420, 1160); x.lineTo(480, 1160); x.lineTo(520, 1320); x.lineTo(490, 1320); x.lineTo(450, 1200); x.lineTo(410, 1320); x.lineTo(380, 1320); x.closePath(); x.fill(); }
      else { const d = t - tStops - 0.1; x.save(); x.globalAlpha *= cl(1 - d); x.translate(0, d * d * 600); x.beginPath(); x.moveTo(420, 1160); x.lineTo(480, 1160); x.lineTo(520, 1320); x.lineTo(490, 1320); x.lineTo(450, 1200); x.lineTo(410, 1320); x.lineTo(380, 1320); x.closePath(); x.fill(); x.restore(); }
      scissors(560, 1160, snipOpen(t, tStops + 0.1), Math.PI, 1.1);
      const ck = eb(P(t, tBreak - 0.1, tBreak + 0.2)); if (ck > 0) { x.save(); x.translate(680, 800); x.scale(ck, ck); x.fillStyle = '#2E9E5B'; x.beginPath(); x.arc(0, 0, 56, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 12; x.lineCap = 'round'; x.beginPath(); x.moveTo(-24, 2); x.lineTo(-6, 22); x.lineTo(26, -18); x.stroke(); x.restore(); micro('NO BREAKAGE', 680, 910, ck, OK, 30); }
      x.restore(); }
    if (back > 0) { scissors(560 + Math.sin(t * 1.3) * 20, bottom - 20, 1, Math.PI + 0.05, 1.25, back); }
  });
  x.restore();
  captions(t, phrases);
}
