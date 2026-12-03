// CASE #001 — Who really invented the steam engine?
import fs from 'fs';
import { x, W, H, LINE, RED, INK, HOT, COLD, cl, P, eo, eio, eb, lerp, rng, rr, blueprint, buildPhrases, captions, glowLine, reveal, label, paper, typed, stamp, shake, bigText, micro, outro } from '../lib.mjs';

const words = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url)));
export const DUR = 49.0;
const norm = s => s.toLowerCase().replace(/[^a-z0-9'-]/g, '');
function T(w, n = 1) { let c = 0; for (const [txt, s] of words) if (norm(txt) === w && ++c === n) return s; throw new Error('word ' + w + n); }
const phrases = buildPhrases(words, 5);

// ---------- drawings ----------
function newcomen(ang, ox = 0, oy = 0, sc = 1, waterP = 0, t = 0) {
  x.save(); x.translate(540 + ox, oy); x.scale(sc, sc); x.translate(-540, 0);
  const gy = 1500;
  glowLine(() => { x.beginPath(); x.moveTo(80, gy); x.lineTo(1000, gy); x.stroke(); x.lineWidth = 1.2; x.beginPath(); for (let i = 80; i < 1000; i += 24) { if (i > 830 && i < 910) continue; x.moveTo(i, gy); x.lineTo(i - 20, gy + 20); } x.stroke(); });
  glowLine(() => { x.beginPath(); x.moveTo(190, gy); x.lineTo(190, 860); x.lineTo(375, 760); x.lineTo(560, 860); x.lineTo(560, gy); x.stroke(); x.lineWidth = 1; x.globalAlpha = 0.35; x.beginPath(); for (let yy = 880; yy < gy; yy += 28) { x.moveTo(190, yy); x.lineTo(210, yy); x.moveTo(540, yy); x.lineTo(560, yy); } x.stroke(); });
  glowLine(() => { x.beginPath(); x.moveTo(230, gy); x.lineTo(230, 1360); x.bezierCurveTo(230, 1270, 510, 1270, 510, 1360); x.lineTo(510, gy); x.stroke(); x.beginPath(); x.arc(370, gy, 55, Math.PI, 0); x.stroke(); });
  x.save(); x.strokeStyle = '#FFB070'; x.lineWidth = 3; x.shadowColor = '#FF8A3C'; x.shadowBlur = 16; x.beginPath(); for (let i = 0; i < 5; i++) { const fx = 335 + i * 17, fl = 40 + 10 * Math.sin(t * 12 + i * 2); x.moveTo(fx, gy - 4); x.quadraticCurveTo(fx - 10, gy - fl * 0.6, fx + 2, gy - fl); } x.stroke(); x.restore();
  const pistonY = 80 - 600 * ang;
  glowLine(() => { x.strokeRect(305, 1010, 130, 260); x.beginPath(); x.moveTo(370, 1270); x.lineTo(370, 1300); x.stroke(); });
  x.save(); x.fillStyle = 'rgba(234,242,255,0.10)'; x.fillRect(305, 1010 + pistonY, 130, 260 - pistonY); x.restore();
  const py = 1010 + pistonY;
  glowLine(() => { x.lineWidth = 5; x.beginPath(); x.moveTo(310, py); x.lineTo(430, py); x.stroke(); });
  glowLine(() => { x.beginPath(); x.moveTo(560, 860); x.lineTo(600, 760); x.lineTo(640, 860); x.stroke(); x.beginPath(); x.arc(600, 745, 14, 0, 7); x.stroke(); });
  x.save(); x.translate(600, 745); x.rotate(ang);
  glowLine(() => { x.lineWidth = 4; x.strokeRect(-270, -18, 540, 36); x.lineWidth = 1.2; x.globalAlpha = 0.5; x.beginPath(); for (let i = -260; i < 270; i += 20) { x.moveTo(i, -18); x.lineTo(i + 14, 18); } x.stroke(); x.globalAlpha = 1; x.lineWidth = 3;
    x.beginPath(); x.arc(-230, 0, 90, Math.PI * 1.07, Math.PI * 1.4); x.stroke(); x.beginPath(); x.arc(230, 0, 90, -Math.PI * 0.4, -Math.PI * 0.07); x.stroke(); });
  x.restore();
  const ly = 745 - 320 * Math.sin(ang), ry = 745 + 320 * Math.sin(ang);
  glowLine(() => { x.setLineDash([6, 6]); x.beginPath(); x.moveTo(370, ly); x.lineTo(370, py); x.stroke(); x.beginPath(); x.moveTo(870, ry); x.lineTo(870, 1840); x.stroke(); x.setLineDash([]); });
  glowLine(() => { x.beginPath(); x.moveTo(835, gy); x.lineTo(835, 1860); x.moveTo(905, gy); x.lineTo(905, 1860); x.stroke(); x.lineWidth = 1.5; for (let i = 0; i < 3; i++) { x.beginPath(); for (let k = 0; k <= 14; k++) x.lineTo(840 + k * 4.6, 1780 + i * 22 + Math.sin(k * 1.3 + t * 4) * 4); x.stroke(); } });
  // water spilling out at surface while pumping
  if (waterP > 0) { x.save(); x.globalAlpha = waterP; const r = rng(5); for (let k = 0; k < 14; k++) { const ph = ((t * 1.2 + r()) % 1); const wx = 905 + ph * 90, wy = 1490 - Math.sin(ph * Math.PI) * 40 + ph * 20; x.fillStyle = COLD; x.beginPath(); x.arc(wx, wy, 4 + r() * 3, 0, 7); x.fill(); } x.restore(); }
  x.restore();
}
function aeolipile(cx, cy, s, t) { x.save(); x.translate(cx, cy); x.scale(s, s); x.strokeStyle = INK; x.lineWidth = 3; x.lineCap = 'round';
  x.beginPath(); x.moveTo(-40, 60); x.lineTo(40, 60); x.moveTo(-28, 60); x.lineTo(-28, 0); x.moveTo(28, 60); x.lineTo(28, 0); x.stroke();
  x.rotate(t * 6); x.beginPath(); x.arc(0, 0, 24, 0, 7); x.stroke(); x.beginPath(); x.moveTo(-24, 0); x.lineTo(-36, 0); x.lineTo(-36, -12); x.moveTo(24, 0); x.lineTo(36, 0); x.lineTo(36, 12); x.stroke(); x.restore(); }
function evidence(cy, rot, ex, yr, who, lines, a, icon) {
  if (a <= 0) return; const sl = (1 - eo(a)) * 700;
  x.save(); x.translate(sl, 0); paper(540, cy, 880, 230, rot, 1);
  x.translate(540, cy); x.rotate(rot); x.textAlign = 'left';
  x.font = '24px CPB'; x.fillStyle = '#8A2A22'; x.fillText(ex, -400, -64); x.font = '64px BC8'; x.fillStyle = INK; x.fillText(yr, -400, 6);
  x.font = '32px CPB'; x.fillText(who, -150, -36); x.font = '28px CP'; x.fillStyle = '#3A4256'; lines.forEach((l, i) => x.fillText(l, -150, 8 + i * 36));
  icon(); x.restore();
}
function cylinderLab(cx, top, h, w, state, t, label1) { // state: 0 cold .. 1 hot
  const col = state > 0.5 ? HOT : COLD; const glow = Math.abs(state - 0.5) * 2;
  x.save(); x.globalAlpha = 0.25 + 0.35 * glow; const g = x.createLinearGradient(0, top, 0, top + h); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(cx - w / 2, top, w, h); x.restore();
  glowLine(() => { x.lineWidth = 4; x.strokeRect(cx - w / 2, top, w, h); x.lineWidth = 6; x.beginPath(); x.moveTo(cx - w / 2 + 6, top + 40); x.lineTo(cx + w / 2 - 6, top + 40); x.stroke(); x.lineWidth = 3; x.beginPath(); x.moveTo(cx, top + 40); x.lineTo(cx, top - 120); x.stroke(); });
  if (label1) micro(label1, cx, top + h + 50, 1);
}

// ---------- frame ----------
export function frame(t) {
  blueprint(t, 'CASE #001');
  const tDidnt = T("didn't"), t1712 = T('1712'), tBorn = T('born'), tPump = T('pumping'), tAnd = T('and', 1), tAround = T('around'), t1698 = T('1698');
  const tSo = T('so', 1), t1763 = T('1763'), tWasted = T('wasted'), tHeating = T('heating'), tAgain = T('again', 2), tFix = T('fix'), tSep = T('separate'), tFully = T('fully'), tAbout = T('about'), tSo2 = T('so', 2), tDidnt2 = T("didn't", 2), tHe3 = T('made'), tFollow = T('follow');
  x.save(); shake(t, [tDidnt2 + 0.05, tDidnt + 0.02], 14);

  // S1 hook: case file
  if (t < t1712 + 0.4) {
    const a = 1 - P(t, t1712 - 0.1, t1712 + 0.3); const sl = (1 - eo(P(t, 0, 0.45))) * 900;
    x.save(); x.globalAlpha = 0.35 * a; reveal(P(t, 0.2, 2.2), 380, 900, () => glowLine(() => { x.beginPath(); x.ellipse(760, 760, 150, 120, 0, 0, 7); x.stroke(); x.beginPath(); x.moveTo(890, 720); x.quadraticCurveTo(990, 640, 1010, 580); x.stroke(); x.beginPath(); x.arc(760, 620, 70, Math.PI, 0); x.stroke(); x.setLineDash([4, 10]); x.beginPath(); x.moveTo(1010, 570); x.bezierCurveTo(990, 500, 1040, 450, 1000, 380); x.stroke(); })); x.restore();
    x.save(); x.globalAlpha = a; x.translate(0, sl); paper(540, 1230, 780, 620, -0.04);
    x.translate(540, 1230); x.rotate(-0.04);
    x.fillStyle = '#D9C9A3'; rr(-390, -340, 230, 50, 6); x.fill(); x.font = '28px CPB'; x.fillStyle = INK; x.textAlign = 'left'; x.fillText('CASE FILE #001', -375, -305);
    x.font = '30px CPB'; x.fillText('CLAIM:', -330, -200);
    const c1 = typed('"James Watt invented', t, 0.6, 30), c2 = typed(' the steam engine."', t, 0.6 + 20 / 30, 30);
    x.font = '54px CP'; x.fillText(c1, -330, -130); x.fillText(c2, -330, -70);
    x.font = '30px CPB'; if (t > 2.0) x.fillText('SOURCE:', -330, 20); x.font = '34px CP'; x.fillText(typed('every school textbook', t, 2.1, 30), -330, 65);
    x.font = '30px CPB'; x.fillStyle = INK; if (t > tDidnt - 0.2) x.fillText('STATUS:', -330, 150); x.font = '34px CP'; x.fillStyle = '#8A2A22'; x.fillText(typed('under investigation', t, tDidnt - 0.1, 34), -330, 195);
    x.strokeStyle = '#9AA3B5'; x.lineWidth = 6; x.beginPath(); x.moveTo(330, -330); x.lineTo(330, -230); x.arc(345, -230, 15, Math.PI, 0, true); x.lineTo(360, -310); x.stroke();
    x.restore();
  }

  // S2 Newcomen blueprint
  if (t > t1712 - 0.2 && t < tAnd + 0.6) {
    const a = P(t, t1712 - 0.2, t1712 + 0.2) * (1 - P(t, tAnd, tAnd + 0.5));
    const pumping = P(t, tPump - 0.3, tPump + 0.3); const ang = 0.08 * Math.sin((t - tPump) * 3.2) * pumping;
    x.save(); x.globalAlpha = a; reveal(P(t, t1712, t1712 + 2.6), 700, 1880, () => newcomen(ang, 0, 0, 1, pumping, t));
    const lp = k => eo(P(t, t1712 + 1.2 + k * 0.25, t1712 + 1.6 + k * 0.25));
    label('BEAM', 820, 640, 760, 745 + 160 * Math.sin(ang), 'left', lp(0)); label('CYLINDER', 255, 990, 305, 1060, 'right', lp(1)); label('BOILER', 205, 1250, 245, 1330, 'right', lp(2)); label('MINE SHAFT', 930, 1640, 905, 1720, 'right', lp(3));
    // title block
    const tb = eo(P(t, t1712 + 0.6, t1712 + 1.0)); x.globalAlpha = a * tb; x.strokeStyle = 'rgba(234,242,255,0.7)'; x.lineWidth = 2; x.strokeRect(60, 1560, 470, 150); x.beginPath(); x.moveTo(60, 1610); x.lineTo(530, 1610); x.stroke();
    x.font = '30px BC7'; x.fillStyle = LINE; x.textAlign = 'left'; x.fillText('ATMOSPHERIC ENGINE', 80, 1597); x.font = '24px PM'; x.fillText('T. NEWCOMEN  ·  1712', 80, 1650); x.fillText('ENGLAND  ·  SHEET 01', 80, 1690);
    x.restore();
    // Watt born tag
    const wb = eo(P(t, tBorn - 0.4, tBorn)) * (1 - P(t, tPump + 0.8, tPump + 1.2)) * a;
    if (wb > 0) { x.save(); x.globalAlpha = wb; x.translate(-(1 - wb) * 300, 0); x.fillStyle = RED; rr(60, 560, 380, 70, 8); x.fill(); x.font = '34px BC8'; x.fillStyle = '#fff'; x.textAlign = 'center'; x.fillText('JAMES WATT: BORN 1736', 250, 608); x.restore(); }
  }

  // S3 evidence timeline
  if (t > tAnd - 0.1 && t < tSo + 0.5) {
    const a = P(t, tAnd - 0.1, tAnd + 0.3) * (1 - P(t, tSo, tSo + 0.4));
    x.save(); x.globalAlpha = a;
    glowLine(() => { x.setLineDash([8, 10]); x.beginPath(); x.moveTo(540, 560); x.lineTo(540, lerp(560, 1500, eo(P(t, tAnd, tAnd + 1.2)))); x.stroke(); });
    evidence(700, -0.02, 'EXHIBIT A', '~50 AD', 'Hero of Alexandria', ['a spinning steam ball.', 'Clever. Did no real work.'], P(t, tAround - 0.1, tAround + 0.4), () => aeolipile(330, 0, 1, t));
    evidence(980, 0.015, 'EXHIBIT B', '1698', 'Thomas Savery', ['patents a steam pump', 'to drain mines.'], P(t, t1698 - 0.1, t1698 + 0.4), () => { x.strokeStyle = INK; x.lineWidth = 3; x.strokeRect(300, -50, 60, 100); x.beginPath(); x.moveTo(360, -30); x.lineTo(400, -30); x.moveTo(300, 30); x.lineTo(260, 30); x.stroke(); });
    evidence(1260, -0.015, 'EXHIBIT C', '1712', 'Thomas Newcomen', ['first working piston', 'steam engine.'], P(t, tAnd + 0.2, tAnd + 0.7), () => { x.strokeStyle = INK; x.lineWidth = 3; x.strokeRect(270, -6, 120, 12); x.beginPath(); x.moveTo(330, 6); x.lineTo(330, 60); x.moveTo(280, 6); x.lineTo(280, 50); x.moveTo(380, 6); x.lineTo(380, 60); x.stroke(); });
    x.restore();
  }

  // S4 Watt in Glasgow: heat waste
  if (t > tSo - 0.2 && t < tFix + 0.5) {
    const a = P(t, tSo - 0.2, tSo + 0.3) * (1 - P(t, tFix, tFix + 0.4));
    x.save(); x.globalAlpha = a;
    const yr = eo(P(t, t1763 - 0.2, t1763 + 0.3)); bigText('1763', 540, 640, 150, yr); micro('UNIVERSITY OF GLASGOW  ·  MODEL ENGINE', 540, 690, yr);
    // cycle hot/cold
    const cyc = P(t, tHeating - 0.1, tHeating + 0.2); let state = 0.5; if (cyc > 0) state = 0.5 + 0.5 * Math.sign(Math.sin((t - tHeating) * Math.PI * 2.2)) * Math.min(1, cyc * 3); if (t < tHeating && t > tWasted) state = 1;
    reveal(P(t, t1763, t1763 + 1.4), 760, 1440, () => cylinderLab(540, 860, 420, 280, state, t, ''));
    if (cyc > 0) { micro(state > 0.5 ? 'HEAT  ▲' : 'COOL  ▼', 540, 1350, 1, state > 0.5 ? HOT : COLD, 34); }
    // heat leaking arrows
    const lk = P(t, tWasted - 0.1, tWasted + 0.3); if (lk > 0) { for (let k = 0; k < 6; k++) { const ph = ((t * 0.9 + k / 6) % 1); const side = k % 2 ? 1 : -1; x.save(); x.globalAlpha = a * lk * (1 - ph); x.strokeStyle = HOT; x.lineWidth = 4; x.lineCap = 'round'; const sx = 540 + side * (160 + ph * 180), sy = 940 + (k % 3) * 120; x.beginPath(); x.moveTo(sx - side * 30, sy); x.quadraticCurveTo(sx, sy - 14, sx + side * 30, sy); x.stroke(); x.restore(); }
      bigText('WASTED HEAT', 540, 1470, 64, lk, HOT); }
    // fuel counter
    const fc = P(t, tHeating, tAgain + 0.3); if (fc > 0) { x.save(); x.globalAlpha = a; micro('COAL BURNED', 120, 1560, 1, 'rgba(234,242,255,0.75)', 24, 'left'); x.strokeStyle = 'rgba(234,242,255,0.5)'; x.lineWidth = 2; x.strokeRect(120, 1580, 840, 34); x.fillStyle = HOT; x.fillRect(122, 1582, 836 * eo(fc), 30); x.restore(); }
    x.restore();
  }

  // S5 separate condenser + fuel bars
  if (t > tFix - 0.2 && t < tSo2 + 0.5) {
    const a = P(t, tFix - 0.2, tFix + 0.3) * (1 - P(t, tSo2, tSo2 + 0.4));
    x.save(); x.globalAlpha = a;
    reveal(P(t, tFix - 0.1, tFix + 0.9), 560, 1160, () => cylinderLab(380, 640, 420, 240, 1, t, 'ALWAYS HOT'));
    const cp = P(t, tSep - 0.1, tSep + 1.0);
    reveal(cp, 820, 1160, () => { cylinderLab(780, 860, 200, 170, 0, t, 'ALWAYS COLD'); glowLine(() => { x.beginPath(); x.moveTo(500, 1040); x.lineTo(695, 1040); x.lineTo(695, 1000); x.stroke(); }); });
    if (cp >= 1) for (let k = 0; k < 5; k++) { const ph = ((t * 0.8 + k / 5) % 1); x.save(); x.globalAlpha = a * (1 - ph) * 0.9; x.fillStyle = '#fff'; x.beginPath(); x.arc(lerp(510, 690, ph), 1040, 7, 0, 7); x.fill(); x.restore(); }
    micro('SEPARATE CONDENSER  ·  1765 IDEA, 1769 PATENT', 540, 1215, eo(P(t, tSep + 0.4, tSep + 0.8)), 'rgba(234,242,255,0.8)', 22);
    // fuel bars
    const fb = eo(P(t, tFully - 0.1, tFully + 0.3));
    if (fb > 0) { const wb = eo(P(t, tAbout, tAbout + 0.8));
      micro('FUEL USED', 120, 1300, fb, 'rgba(234,242,255,0.75)', 24, 'left');
      x.font = '34px BC7'; x.textAlign = 'left'; x.fillStyle = LINE; x.globalAlpha = a * fb; x.fillText('NEWCOMEN', 120, 1360); x.fillStyle = HOT; x.fillRect(320, 1332, 640 * fb, 36);
      x.fillStyle = LINE; x.fillText('WATT', 120, 1440); x.fillStyle = COLD; x.fillRect(320, 1412, 640 * lerp(1, 0.25, wb) * fb, 36);
      if (wb > 0.6) { x.globalAlpha = a * P(wb, 0.6, 1); x.fillStyle = RED; rr(500, 1395, 230, 70, 8); x.fill(); x.font = '48px BC8'; x.fillStyle = '#fff'; x.textAlign = 'center'; x.fillText('−75%', 615, 1447); } }
    x.restore();
  }

  // S6 verdict
  if (t > tSo2 - 0.2 && t < tFollow + 0.3) {
    const a = P(t, tSo2 - 0.2, tSo2 + 0.2) * (1 - P(t, tFollow - 0.1, tFollow + 0.3));
    x.save(); x.globalAlpha = a * 0.22; newcomen(0.05 * Math.sin(t * 3), 0, 0, 1, 0, t); x.restore();
    x.save(); x.globalAlpha = a; paper(540, 1020, 780, 520, 0.03);
    x.translate(540, 1020); x.rotate(0.03); x.textAlign = 'left'; x.font = '30px CPB'; x.fillStyle = INK; x.fillText('CLAIM:', -330, -170); x.font = '54px CP'; x.fillText('"James Watt invented', -330, -100); x.fillText(' the steam engine."', -330, -40);
    x.font = '30px CPB'; x.fillText('VERDICT:', -330, 70); x.font = '34px CP'; x.fillStyle = '#3A4256'; x.fillText(typed('He made it worth using.', t, tHe3 - 0.2, 30), -330, 120); x.fillText(typed('Newcomen built it in 1712.', t, tHe3 + 0.7, 34), -330, 162);
    x.restore();
    x.save(); x.globalAlpha = a; stamp('BUSTED', 560, 965, 200, -0.12, t, tDidnt2); x.restore();
  }
  x.restore();
  // S7 outro (no shake)
  if (t > tFollow - 0.2) outro(t, tFollow - 0.1, 'CASE #002');
  captions(t, phrases);
}
