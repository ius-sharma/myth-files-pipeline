// CASE #007 — Cracking your knuckles causes arthritis?
import fs from 'fs';
import { x, W, LINE, RED, INK, cl, P, eo, eio, eb, lerp, rng, rr, blueprint, buildPhrases, captions, glowLine, reveal, label, paper, stamp, shake, bigText, micro, outro, hookCard, tag, makeT } from '../lib.mjs';
const words = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url)));
export const DUR = 39.8;
const T = makeT(words); const phrases = buildPhrases(words, 5);
const AMB = '#FFD36E', GRN = '#7CFFB0', BONE = '#DCEBFF', FLESH = '#123F80', ICE = '#8FD8FF';

// ---- hero: X-ray hand seen from the back. Flesh is one fat-stroked path (so it reads as a single outline), bones sit on top ----
// each finger: knuckle (MCP) point, angle from vertical, three phalanx lengths
const FING = [
  { k: [-84, 8], a: -0.24, l: [62, 42, 30] },   // little
  { k: [-32, -22], a: -0.08, l: [84, 56, 34] }, // ring
  { k: [24, -30], a: 0.03, l: [92, 62, 36] },   // middle
  { k: [80, -14], a: 0.16, l: [82, 52, 34] },   // index
  { k: [104, 108], a: 0.72, l: [66, 46] },      // thumb
];
const WR = [[-38, 178], [-14, 182], [10, 182], [34, 178], [40, 172]];
const joints = f => { const o = [f.k]; let [px, py] = f.k; f.l.forEach(d => { px += Math.sin(f.a) * d; py -= Math.cos(f.a) * d; o.push([px, py]); }); return o; };
function bone(a, b, w) { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), g = 6 / L; const p = [a[0] + dx * g, a[1] + dy * g], q = [b[0] - dx * g, b[1] - dy * g];
  x.strokeStyle = BONE; x.lineCap = 'round'; x.lineWidth = w; x.beginPath(); x.moveTo(...p); x.lineTo(...q); x.stroke();
  x.fillStyle = BONE; [p, q].forEach(c => { x.beginPath(); x.arc(c[0], c[1], w * 0.78, 0, 7); x.fill(); }); }
function hand(cx, cy, s, side = 1, o = {}) { // side 1 = left hand from the back (thumb on the right), -1 = right hand
  const { a = 1, pops = 0, rot = 0 } = o; if (a <= 0) return;
  x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s * side, s); x.rotate(rot);
  const flesh = () => { x.beginPath(); FING.forEach((f, i) => { const j = joints(f); x.moveTo(WR[i][0], WR[i][1] + 60); x.lineTo(...WR[i]); j.forEach(p => x.lineTo(...p)); }); };
  x.lineCap = 'round'; x.lineJoin = 'round';
  x.save(); x.shadowColor = 'rgba(160,210,255,0.7)'; x.shadowBlur = 16; x.strokeStyle = LINE; x.lineWidth = 57; flesh(); x.stroke(); x.restore();
  x.strokeStyle = FLESH; x.lineWidth = 50; flesh(); x.stroke();
  FING.forEach((f, i) => { const j = joints(f); bone(WR[i], j[0], 13); for (let k = 0; k < j.length - 1; k++) bone(j[k], j[k + 1], 11 - k * 1.5); });
  [[-30, 198], [-6, 206], [18, 204], [36, 196], [-16, 222], [14, 224]].forEach(c => { x.fillStyle = 'rgba(220,235,255,0.8)'; x.beginPath(); x.arc(c[0], c[1], 10, 0, 7); x.fill(); });
  if (pops > 0) FING.slice(0, 4).forEach((f, i) => { const u = cl(pops * 4 - i); if (u <= 0 || u >= 1) return; burst(f.k[0], f.k[1], 26 + 34 * u, 1 - u); });
  x.restore(); }
function burst(cx, cy, r, a, col = AMB) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.strokeStyle = col; x.lineWidth = 6; x.lineCap = 'round'; for (let k = 0; k < 8; k++) { const q = k / 8 * 6.283; x.beginPath(); x.moveTo(cx + Math.cos(q) * r * 0.6, cy + Math.sin(q) * r * 0.6); x.lineTo(cx + Math.cos(q) * r, cy + Math.sin(q) * r); x.stroke(); } x.restore(); }
function man(cx, cy, s, col = LINE) { x.fillStyle = col; x.beginPath(); x.arc(cx, cy - 34 * s, 13 * s, 0, 7); x.fill(); rr(cx - 15 * s, cy - 16 * s, 30 * s, 46 * s, 12 * s); x.fill(); }
function note(cx, cy, rot, who, a) { if (a <= 0) return; const k = eb(a); x.save(); x.translate(cx, cy - (1 - k) * 60); x.rotate(rot); paper2(330, 150, a); x.globalAlpha *= a; x.textAlign = 'center'; x.font = '24px CPB'; x.fillStyle = '#8A2A22'; x.fillText('WARNED BY', 0, -24); x.font = '50px BC8'; x.fillStyle = INK; x.fillText(who, 0, 34); x.fillStyle = RED; x.beginPath(); x.arc(0, -64, 10, 0, 7); x.fill(); x.restore(); }
function paper2(w, h, a) { x.save(); x.globalAlpha *= a; x.shadowColor = 'rgba(0,10,30,0.5)'; x.shadowBlur = 26; x.shadowOffsetY = 12; x.fillStyle = '#F1E7CF'; rr(-w / 2, -h / 2, w, h, 5); x.fill(); x.restore(); }
function scene(t, a0, a1, fn) { if (t < a0 - 0.2 || t > a1 + 0.2) return; x.save(); x.globalAlpha = P(t, a0 - 0.2, a0 + 0.15) * (1 - P(t, a1 - 0.15, a1 + 0.15)); fn(); x.restore(); }
function safe(fn, cx = 540, cy = 1000, tx = 490, ty = 1000, s = 0.9) { x.save(); x.translate(tx, ty); x.scale(s, s); x.translate(-cx, -cy); fn(); x.restore(); }
const PPL = (() => { const r = rng(21), o = []; for (let i = 0; i < 215; i++) o.push([i % 18, Math.floor(i / 18), r()]); return o; })();

export function frame(t) {
  blueprint(t, 'CASE #007');
  const tCr = T('cracking'), tCause = T('cause'), tDon = T('donald'), tFam = T('family'), tWarn = T('warned'), tWould = T('would'), tSo = T('so'), tFifty = T('fifty'), tYears = T('years'), tCracked = T('cracked'), tLeft = T('left'), tTwice = T('twice'), tNum = T('36500'), tCks = T('cracks'), tHe = T('he'), tRight = T('right'), tAlone = T('alone'), tNei = T('neither'), tArth = T('arthritis', 2), tHes = T("he's"), tMan = T('man'), tIn = T('in'), t215 = T('215'), tPeople = T('people'), tFound = T('found'), tNo = T('no'), tLink = T('link'), tThat = T('that'), tGas = T('gas'), tWhen = T('when'), tPull = T('pull'), tBub = T('bubble'), tFluid = T('fluid'), tFollow = T('follow');
  x.save(); shake(t, [tCause + 0.1, tLink + 0.1, tBub + 0.05], 12);

  // S1 hook: hand up front, knuckles popping, claim card slides in below
  safe(() => hookCard(t, '#007', ['"Cracking knuckles', ' causes arthritis."'], tCause - 0.5, tDon));
  if (t < tDon + 0.3) { x.save(); x.globalAlpha = 1 - P(t, tDon - 0.1, tDon + 0.3);
    hand(450, 735, 0.98, 1, { pops: t < tCr - 0.1 ? P(t, 0.15, 1.2) : P(t, tCr - 0.1, tCr + 0.9), rot: Math.sin(t * 2) * 0.03 });
    stamp('BUSTED', 480, 1265, 150, -0.12, t, tCause + 0.05); x.restore(); }

  // S2: the family warnings, pinned notes with string to Unger's name
  scene(t, tDon, tSo, () => {
    const np = eo(P(t, tDon - 0.1, tDon + 0.3)); bigText('DR DONALD UNGER', 450, 590, 84, np, AMB);
    const N = [[250, 830, -0.06, 'MOTHER', tFam - 0.1], [650, 920, 0.05, 'AUNTS', tWarn - 0.05], [390, 1120, -0.03, 'MOTHER-IN-LAW', tWould - 0.2]];
    N.forEach(([nx, ny, , , t0]) => { const p = eo(P(t, t0, t0 + 0.3)); if (p > 0) { x.save(); x.strokeStyle = RED; x.lineWidth = 3; x.beginPath(); x.moveTo(450, 625); x.lineTo(lerp(450, nx, p), lerp(625, ny - 64, p)); x.stroke(); x.restore(); } });
    N.forEach(([nx, ny, r, w, t0]) => note(nx, ny, r, w, P(t, t0, t0 + 0.3)));
  });

  // S3: 50-year experiment on the left hand, tally runs up to 36,500
  scene(t, tSo, tHe, () => {
    const yr = Math.round(50 * eio(P(t, tFifty - 0.1, tYears + 0.5)));
    bigText(`${yr} YEARS`, 450, 600, 120, eo(P(t, tSo, tSo + 0.3)), AMB);
    x.save(); x.strokeStyle = 'rgba(234,242,255,0.3)'; x.lineWidth = 10; x.lineCap = 'round'; x.beginPath(); x.moveTo(150, 645); x.lineTo(750, 645); x.stroke(); x.strokeStyle = AMB; x.beginPath(); x.moveTo(150, 645); x.lineTo(150 + 600 * Math.max(yr / 50, 0.01), 645); x.stroke(); x.restore();
    const cyc = t > tCracked - 0.1 ? ((t - tCracked + 0.1) % 0.95) / 0.95 : 0;
    reveal(P(t, tSo, tSo + 1.1), 680, 1260, () => hand(285, 985, 0.94, 1, { pops: cyc }));
    tag('LEFT HAND ONLY', 130, 1300, eo(P(t, tLeft - 0.1, tLeft + 0.2)));
    const d = eo(P(t, tTwice - 0.05, tTwice + 0.2)); if (d > 0) { bigText('2×', 680, 900, 150, d); micro('A DAY, AT LEAST', 680, 945, d, LINE, 26); }
    const c = eo(P(t, tNum - 0.35, tNum)); if (c > 0) { const n = Math.round(36500 * eio(P(t, tNum - 0.3, tCks + 0.1))); bigText(n.toLocaleString('en-US'), 680, 1150, 112, c, AMB); micro('2 × 365 × 50', 680, 1198, P(t, tCks, tCks + 0.3), 'rgba(234,242,255,0.85)', 28); }
  });

  // S4: both hands on the light box
  scene(t, tHe, tHes, () => {
    x.save(); x.fillStyle = 'rgba(190,225,255,0.10)'; rr(90, 520, 740, 800, 18); x.fill(); glowLine(() => { rr(90, 520, 740, 800, 18); x.stroke(); }, 3); x.restore();
    const r = eo(P(t, tRight - 0.4, tRight)); hand(265, 900, 0.8, 1, {}); hand(655 + (1 - r) * 300, 900, 0.8, -1, { a: r });
    micro('LEFT', 265, 585, 1, AMB, 34); micro('CRACKED', 265, 625, 1, 'rgba(234,242,255,0.8)', 24); micro('RIGHT', 655, 585, r, AMB, 34); micro('LEFT ALONE', 655, 625, P(t, tAlone - 0.1, tAlone + 0.2), 'rgba(234,242,255,0.8)', 24);
    const sc = P(t, tAlone + 0.5, tArth); if (sc > 0 && sc < 1) { const yy = lerp(640, 1150, sc); x.save(); x.fillStyle = 'rgba(124,255,176,0.25)'; x.fillRect(92, yy - 40, 736, 40); x.fillStyle = GRN; x.fillRect(92, yy, 736, 4); x.restore(); }
    tag('NO ARTHRITIS', 152, 1215, eo(P(t, tNei + 0.5, tArth + 0.1)), '#1F9D6A'); tag('NO ARTHRITIS', 540, 1215, eo(P(t, tArth, tArth + 0.25)), '#1F9D6A');
    micro('ARTHRITIS & RHEUMATISM, 1998', 460, 1370, P(t, tRight, tRight + 0.4), 'rgba(234,242,255,0.7)', 24);
  });

  // S5 + S6: one man -> 215 people -> the two rates
  scene(t, tHes, tThat, () => {
    const g = eio(P(t, t215 - 0.5, tPeople + 0.1)), up = eio(P(t, tPeople + 0.2, tFound + 0.2));
    if (t < t215 - 0.3) { const p = eb(P(t, tHes - 0.05, tHes + 0.3)); x.save(); x.globalAlpha *= 1 - P(t, t215 - 0.6, t215 - 0.3); man(450, 900, 4.6 * p, AMB); bigText('1 PERSON', 450, 1180, 110, P(t, tMan - 0.1, tMan + 0.1)); const y = eo(P(t, tIn + 0.1, tIn + 0.5)); bigText('2011', 450, 640, 130, y, AMB); x.restore(); }
    if (g > 0) { x.save(); x.translate(0, -up * 40); bigText(`${Math.round(215 * g)} PEOPLE`, 450, 590, 100, 1, AMB);
      PPL.forEach(([c, r, q], i) => { if (i / 215 > g) return; const k = lerp(1, 0.52, up), px = 450 + (c * 37.6 - 320) * k, py = 660 + r * 54 * k; x.save(); x.globalAlpha *= lerp(1, 0.75, up); man(px, py, lerp(0.62, 0.32, up), LINE); x.restore(); }); x.restore(); }
    const b = eo(P(t, tFound - 0.2, tFound + 0.4)); if (b > 0) { x.save(); x.globalAlpha *= b;
      micro('HAND OSTEOARTHRITIS', 130, 1005, 1, LINE, 28, 'left');
      [['CRACKERS', 18.1, AMB, 1035], ['NON-CRACKERS', 21.5, ICE, 1135]].forEach(([n, v, c, y]) => { x.fillStyle = 'rgba(234,242,255,0.12)'; x.fillRect(130, y, 660, 70); x.fillStyle = c; x.fillRect(130, y, 660 * v / 25 * b, 70); x.font = '38px BC8'; x.fillStyle = INK; x.textAlign = 'left'; x.fillText(n, 150, y + 49); x.textAlign = 'right'; x.fillText(v.toFixed(1) + '%', 130 + 660 * v / 25 * b - 16, y + 49); });
      micro('DIFFERENCE NOT SIGNIFICANT · JABFM 2011', 130, 1245, 1, 'rgba(234,242,255,0.75)', 23, 'left'); x.restore(); }
    stamp('NO LINK', 460, 1350, 110, -0.05, t, tLink);
  });

  // S7: inside the joint: pull -> gap opens -> gas cavity
  scene(t, tThat, tFollow, () => {
    const pull = eio(P(t, tPull - 0.1, tBub + 0.05)), bub = eb(P(t, tBub - 0.02, tBub + 0.28)), gap = lerp(16, 64, pull), cy = 900, cx = 450;
    bigText('GAS', 450, 610, 150, eo(P(t, tGas - 0.05, tGas + 0.15)), ICE);
    x.save(); x.beginPath(); x.rect(70, 660, 760, 480); x.clip();
    x.save(); x.strokeStyle = 'rgba(234,242,255,0.45)'; x.lineWidth = 3; x.beginPath(); x.moveTo(70, cy - 190); x.bezierCurveTo(300, cy - 180, 340, cy - 225, 450, cy - 225); x.bezierCurveTo(560, cy - 225, 600, cy - 180, 830, cy - 180); x.moveTo(70, cy + 190); x.bezierCurveTo(300, cy + 180, 340, cy + 205, 450, cy + 205); x.bezierCurveTo(560, cy + 205, 600, cy + 180, 830, cy + 180); x.stroke(); x.restore();
    x.save(); x.fillStyle = 'rgba(92,200,255,0.32)'; x.strokeStyle = ICE; x.lineWidth = 4; x.beginPath(); x.ellipse(cx, cy, 120 + gap * 0.6, 168 - pull * 14, 0, 0, 7); x.fill(); x.stroke(); x.restore();
    [-1, 1].forEach(d => { x.save(); x.translate(cx + d * gap / 2, cy); x.scale(d, 1); x.fillStyle = BONE; x.beginPath(); x.moveTo(440, -78); x.lineTo(170, -78); x.bezierCurveTo(120, -82, 110, -128, 60, -128); x.bezierCurveTo(d < 0 ? -6 : 14, -120, d < 0 ? -6 : 14, 120, 60, 128); x.bezierCurveTo(110, 128, 120, 82, 170, 78); x.lineTo(440, 78); x.closePath(); x.fill(); x.strokeStyle = '#7FA9DA'; x.lineWidth = 9; x.beginPath(); x.moveTo(60, -124); x.bezierCurveTo(d < 0 ? -4 : 16, -116, d < 0 ? -4 : 16, 116, 60, 124); x.stroke(); x.restore(); });
    if (bub > 0) { x.save(); x.translate(cx + 2, cy); x.scale(bub, bub); x.fillStyle = '#0B2C5E'; x.strokeStyle = '#fff'; x.lineWidth = 5; x.beginPath(); x.ellipse(0, 0, 24, 74, 0, 0, 7); x.fill(); x.stroke(); x.fillStyle = 'rgba(255,255,255,0.85)'; x.beginPath(); x.ellipse(-8, -38, 5, 13, 0.2, 0, 7); x.fill(); x.restore(); }
    x.restore();
    if (t > tBub) burst(cx, cy, 190 + 120 * P(t, tBub, tBub + 0.4), 1 - P(t, tBub, tBub + 0.4));
    const ar = eo(P(t, tPull - 0.1, tPull + 0.2)); if (ar > 0) { x.save(); x.globalAlpha *= ar; glowLine(() => { [-1, 1].forEach(d => { const a0 = cx + d * 200, a1 = cx + d * (290 + pull * 40); x.beginPath(); x.moveTo(a0, 1185); x.lineTo(a1, 1185); x.moveTo(a1 - d * 26, 1163); x.lineTo(a1, 1185); x.lineTo(a1 - d * 26, 1207); x.stroke(); }); }, 7, AMB); bigText('PULL', cx, 1205, 64, 1, AMB); x.restore(); }
    tag('GAS BUBBLE', 130, 1270, eo(P(t, tBub, tBub + 0.25)), '#2277C9'); tag('JOINT FLUID', 400, 1270, eo(P(t, tFluid - 0.05, tFluid + 0.2)), '#1B5FA8');
    micro('SEEN ON MRI · UNIVERSITY OF ALBERTA, 2015', 130, 1385, P(t, tWhen, tWhen + 0.4), 'rgba(234,242,255,0.75)', 23, 'left');
  });

  x.restore();
  if (t > tFollow - 0.2) { x.save(); x.translate(-90, 0); outro(t, tFollow - 0.1, 'CASE #008'); x.restore(); const a = eo(P(t, tFollow + 0.5, tFollow + 1)); hand(450, 690, 0.62, 1, { a, pops: ((t * 1.1) % 1) }); }
  captions(t, phrases);
}
