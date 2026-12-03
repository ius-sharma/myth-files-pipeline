// CASE #002 — Did Edison invent the light bulb?
import fs from 'fs';
import { x, LINE, RED, INK, HOT, COLD, cl, P, eo, eio, eb, lerp, rng, rr, blueprint, buildPhrases, captions, glowLine, reveal, label, stamp, shake, bigText, micro, outro, hookCard, verdictCard, tag, makeT } from '../lib.mjs';
const words = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url)));
export const DUR = 43.4;
const T = makeT(words); const phrases = buildPhrases(words, 5);
const GLOW = '#FFD27A';

function glowBlob(cx, cy, r, a, col = GLOW) { if (a <= 0) return; x.save(); x.globalAlpha = a; const g = x.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, col); g.addColorStop(0.35, 'rgba(255,200,110,0.45)'); g.addColorStop(1, 'rgba(255,200,110,0)'); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.restore(); }
function bulbOutline(cx, cy, s) { // pear bulb + screw base
  glowLine(() => { x.beginPath(); x.moveTo(cx - 70 * s, cy + 150 * s); x.bezierCurveTo(cx - 70 * s, cy + 80 * s, cx - 190 * s, cy + 20 * s, cx - 190 * s, cy - 110 * s); x.arc(cx, cy - 110 * s, 190 * s, Math.PI, 0); x.bezierCurveTo(cx + 190 * s, cy + 20 * s, cx + 70 * s, cy + 80 * s, cx + 70 * s, cy + 150 * s); x.stroke();
    for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(cx - 72 * s, cy + (160 + i * 28) * s); x.lineTo(cx + 72 * s, cy + (172 + i * 28) * s); x.stroke(); }
    x.beginPath(); x.moveTo(cx - 72 * s, cy + 150 * s); x.lineTo(cx - 60 * s, cy + 280 * s); x.lineTo(cx + 60 * s, cy + 280 * s); x.lineTo(cx + 72 * s, cy + 150 * s); x.stroke(); x.beginPath(); x.arc(cx, cy + 290 * s, 18 * s, 0, Math.PI); x.stroke(); });
}
function filament(cx, cy, s, hot, broken = 0) { // horseshoe carbon filament with support wires
  glowLine(() => { x.beginPath(); x.moveTo(cx - 40 * s, cy + 150 * s); x.lineTo(cx - 40 * s, cy - 40 * s); x.moveTo(cx + 40 * s, cy + 150 * s); x.lineTo(cx + 40 * s, cy - 40 * s); x.stroke(); }, 2);
  x.save(); x.strokeStyle = hot > 0 ? `rgb(255,${Math.round(lerp(240, 200, hot))},${Math.round(lerp(255, 120, hot))})` : LINE; x.lineWidth = 4 + hot * 3; x.shadowColor = hot > 0 ? GLOW : 'rgba(160,210,255,0.6)'; x.shadowBlur = 10 + hot * 40; x.lineCap = 'round';
  x.beginPath(); x.moveTo(cx - 40 * s, cy - 40 * s); if (broken > 0) { x.quadraticCurveTo(cx - 40 * s, cy - 140 * s, cx - 8 * s, cy - 150 * s); x.moveTo(cx + 10 * s, cy - 150 * s + broken * 40 * s); x.quadraticCurveTo(cx + 40 * s, cy - 140 * s, cx + 40 * s, cy - 40 * s); } else x.bezierCurveTo(cx - 40 * s, cy - 170 * s, cx + 40 * s, cy - 170 * s, cx + 40 * s, cy - 40 * s); x.stroke(); x.restore();
}
function tube(cx, cy, hot, t) { // de la Rue vacuum tube with platinum coil
  glowLine(() => { x.beginPath(); x.moveTo(cx - 120, cy + 260); x.lineTo(cx - 120, cy - 180); x.arc(cx, cy - 180, 120, Math.PI, 0); x.lineTo(cx + 120, cy + 260); x.stroke(); x.strokeRect(cx - 170, cy + 260, 340, 40); x.beginPath(); x.moveTo(cx - 60, cy + 260); x.lineTo(cx - 60, cy - 20); x.moveTo(cx + 60, cy + 260); x.lineTo(cx + 60, cy - 20); x.stroke(); });
  x.save(); x.strokeStyle = hot > 0 ? '#FFE3A8' : LINE; x.lineWidth = 4; x.shadowColor = hot > 0 ? GLOW : 'rgba(160,210,255,0.6)'; x.shadowBlur = 10 + 40 * hot; x.beginPath();
  for (let k = 0; k <= 120; k++) { const u = k / 120; x.lineTo(cx - 60 + 120 * u, cy - 20 - 30 * Math.sin(u * Math.PI * 10) - 60 * Math.sin(u * Math.PI)); } x.stroke(); x.restore();
}
function clock(cx, cy, hrs, a) { if (a <= 0) return; x.save(); x.globalAlpha = a; glowLine(() => { x.beginPath(); x.arc(cx, cy, 90, 0, 7); x.stroke(); for (let i = 0; i < 12; i++) { const an = i / 12 * 6.283; x.beginPath(); x.moveTo(cx + Math.cos(an) * 78, cy + Math.sin(an) * 78); x.lineTo(cx + Math.cos(an) * 88, cy + Math.sin(an) * 88); x.stroke(); }
  const an = hrs / 12 * 6.283 - Math.PI / 2; x.lineWidth = 5; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(an) * 55, cy + Math.sin(an) * 55); x.stroke(); const am = hrs * 6.283 - Math.PI / 2; x.lineWidth = 3; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(am) * 75, cy + Math.sin(am) * 75); x.stroke(); });
  x.font = '64px BC8'; x.fillStyle = GLOW; x.textAlign = 'center'; x.fillText(`${Math.floor(hrs)}+ HRS`, cx, cy + 160); x.restore(); }

export function frame(t) {
  blueprint(t, 'CASE #002');
  const tNot = T('not'), t1840 = T('1840'), tForty = T('forty'), tGlow = T('glow'), tPlat = T('platinum'), tVac1 = T('vacuum'), tExp = T('expensive'), t1878 = T('1878'), tGlowed = T('glowed'), tBurned = T('burned'), tSo = T('so'), tOct = T('october'), tThirteen = T('thirteen'), tThin = T('thin'), tHigh = T('high-resistance'), tVac = T('vacuum', 2), tSo2 = T('so', 2), tDidnt = T("didn't"), tHe = T('made', 2), tFollow = T('follow');
  x.save(); shake(t, [tNot + 0.03, tDidnt + 0.05], 14);
  hookCard(t, '#002', ['"Thomas Edison invented', ' the light bulb."'], tNot, t1840, () => bulbOutline(780, 640, 0.9));

  // S2: 1840 de la Rue
  if (t > t1840 - 0.2 && t < t1878 + 0.4) { const a = P(t, t1840 - 0.2, t1840 + 0.2) * (1 - P(t, t1878 - 0.1, t1878 + 0.3)); x.save(); x.globalAlpha = a;
    bigText('1840', 540, 620, 140, eo(P(t, t1840, t1840 + 0.3))); micro('WARREN DE LA RUE  ·  BRITAIN', 540, 668, eo(P(t, t1840 + 0.2, t1840 + 0.5)));
    const hot = eo(P(t, tGlow - 0.1, tGlow + 0.4)); glowBlob(540, 1030, 330, hot * 0.8);
    reveal(P(t, t1840 + 0.2, t1840 + 2.4), 820, 1440, () => tube(540, 1080, hot, t));
    tag('39 YEARS BEFORE EDISON', 60, 720, eo(P(t, tForty - 0.2, tForty + 0.2)) * (1 - P(t, tGlow, tGlow + 0.4)));
    label('PLATINUM COIL', 860, 900, 600, 1010, 'right', eo(P(t, tPlat - 0.1, tPlat + 0.3)));
    label('VACUUM', 230, 1180, 420, 1150, 'left', eo(P(t, tVac1 - 0.1, tVac1 + 0.3)));
    if (t > tExp - 0.1) { x.save(); stamp('TOO EXPENSIVE', 540, 1560, 96, -0.06, t, tExp); x.restore(); }
    x.restore(); }

  // S3: 1878 Swan
  if (t > t1878 - 0.2 && t < tSo + 0.4) { const a = P(t, t1878 - 0.2, t1878 + 0.2) * (1 - P(t, tSo - 0.1, tSo + 0.3)); x.save(); x.globalAlpha = a;
    bigText('1878', 540, 620, 140, eo(P(t, t1878, t1878 + 0.3))); micro('JOSEPH SWAN  ·  BRITAIN', 540, 668, eo(P(t, t1878 + 0.2, t1878 + 0.5)));
    let hot = eo(P(t, tGlowed - 0.1, tGlowed + 0.3)); const fail = P(t, tBurned, tBurned + 0.5);
    if (fail > 0 && fail < 1) hot *= (Math.sin(t * 70) > 0 ? 1 : 0.2); if (fail >= 1) hot = 0;
    glowBlob(540, 960, 300, hot * 0.8);
    reveal(P(t, t1878 + 0.2, t1878 + 1.8), 740, 1350, () => { bulbOutline(540, 1000, 0.95); filament(540, 1000, 0.95, hot, fail >= 1 ? 1 : 0); });
    if (fail >= 1) { for (let k = 0; k < 4; k++) { const ph = ((t - tBurned) * 0.5 + k / 4) % 1; x.save(); x.globalAlpha = a * (1 - ph) * 0.5; x.fillStyle = 'rgba(200,200,220,0.6)'; x.beginPath(); x.arc(540 + Math.sin(ph * 6 + k) * 30, 850 - ph * 160, 20 + ph * 30, 0, 7); x.fill(); x.restore(); } }
    tag('BURNED OUT FAST', 60, 1560, eo(P(t, tBurned + 0.3, tBurned + 0.6)));
    x.restore(); }

  // S4: Edison 1879
  if (t > tSo - 0.2 && t < tSo2 + 0.4) { const a = P(t, tSo - 0.2, tSo + 0.2) * (1 - P(t, tSo2 - 0.1, tSo2 + 0.3)); x.save(); x.globalAlpha = a;
    bigText('OCT 1879', 540, 620, 130, eo(P(t, tOct, tOct + 0.3))); micro('THOMAS EDISON  ·  MENLO PARK', 540, 668, eo(P(t, tOct + 0.2, tOct + 0.5)));
    const hot = eo(P(t, tOct + 0.8, tOct + 1.3)); glowBlob(380, 1000, 300, hot * 0.85);
    reveal(P(t, tSo + 0.2, tSo + 1.8), 740, 1350, () => { bulbOutline(380, 1040, 0.85); filament(380, 1040, 0.85, hot); });
    const hrs = lerp(0, 13.5, eio(P(t, tOct + 1.3, tThirteen + 0.2))); clock(820, 1000, hrs, eo(P(t, tOct + 1.0, tOct + 1.4)));
    label('HIGH-RESISTANCE CARBON', 80, 1420, 370, 960, 'left', eo(P(t, tHigh - 0.2, tHigh + 0.2)));
    label('BETTER VACUUM', 1010, 1300, 470, 1020, 'right', eo(P(t, tVac - 0.5, tVac - 0.1)));
    x.restore(); }

  verdictCard(t, tSo2, tFollow, ['"Thomas Edison invented', ' the light bulb."'], ['He made it cheap, practical', 'and long-lasting.'], tDidnt, tHe - 0.1, () => { bulbOutline(540, 1000, 1.1); filament(540, 1000, 1.1, 0.6); });
  x.restore();
  if (t > tFollow - 0.2) outro(t, tFollow - 0.1, 'CASE #003');
  captions(t, phrases);
}
