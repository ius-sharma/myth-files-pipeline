// CASE #008 — Bulls hate the colour red?
import fs from 'fs';
import { x, W, LINE, RED, INK, cl, P, eo, eio, eb, lerp, rr, blueprint, buildPhrases, captions, glowLine, stamp, shake, bigText, micro, outro, tag, makeT } from '../lib.mjs';
const words = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url)));
export const DUR = 36.8;
const T = makeT(words); const phrases = buildPhrases(words, 5);
const AMB = '#FFD36E', GRN = '#7CFFB0', CAPE = [214, 40, 46], LEAF = [40, 160, 72], OCH = [150, 132, 62], MAG = [222, 40, 140], YEL = [250, 205, 70], GREY = [120, 140, 175], HIDE = '#0C2148';
const mix = (a, b, p) => a.map((v, i) => Math.round(lerp(v, b[i], cl(p)))), rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

// ---- hero: fighting bull in profile, facing right, head down. run = gallop phase, 0 amp = standing ----
function leg(px, py, a1, a2, near) { const kx = px + Math.sin(a1) * 52, ky = py + Math.cos(a1) * 52, fx = kx + Math.sin(a2) * 50, fy = ky + Math.cos(a2) * 50;
  const pth = () => { x.beginPath(); x.moveTo(px, py); x.lineTo(kx, ky); x.lineTo(fx, fy); };
  x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = near ? LINE : 'rgba(170,195,235,1)'; x.lineWidth = 25; pth(); x.stroke(); x.strokeStyle = HIDE; x.lineWidth = 18; pth(); x.stroke();
  x.strokeStyle = AMB; x.lineWidth = 9; x.beginPath(); x.moveTo(fx - 7, fy + 8); x.lineTo(fx + 9, fy + 8); x.stroke(); }
function bull(cx, cy, s, ph = 0, amp = 1, a = 1, dir = 1) {
  if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy - Math.abs(Math.sin(ph)) * 14 * amp); x.scale(s * dir, s); x.rotate(Math.sin(ph) * 0.05 * amp);
  const g = (o, k) => { const q = Math.sin(ph + o) * 0.75 * amp; return [q, q - k * (0.15 + 0.45 * amp * (0.5 + 0.5 * Math.cos(ph + o)))]; };
  leg(-118, 22, ...g(0.5, 1), false); leg(92, 34, ...g(2.9, 1), false);
  leg(-142, 18, ...g(0, 1), true); leg(66, 40, ...g(2.4, 1), true);
  glowLine(() => { x.beginPath(); x.moveTo(-178, -44); x.bezierCurveTo(-230, -70 - 30 * amp, -240, -10, -262, 20 - 60 * amp + Math.sin(ph) * 14); x.stroke(); x.lineWidth = 13; x.beginPath(); x.moveTo(-262, 20 - 60 * amp + Math.sin(ph) * 14); x.lineTo(-272, 38 - 60 * amp + Math.sin(ph) * 18); x.stroke(); }, 6);
  // far horn
  x.strokeStyle = '#CBB98A'; x.lineWidth = 10; x.lineCap = 'round'; x.beginPath(); x.moveTo(172, -62); x.quadraticCurveTo(214, -82, 216, -122); x.stroke();
  x.save(); x.shadowColor = 'rgba(160,210,255,0.6)'; x.shadowBlur = 12; x.fillStyle = HIDE; x.strokeStyle = LINE; x.lineWidth = 4; x.lineJoin = 'round';
  x.beginPath(); x.moveTo(-180, -40); x.bezierCurveTo(-160, -84, -90, -72, -40, -70); x.bezierCurveTo(10, -70, 40, -126, 92, -122); x.bezierCurveTo(130, -118, 150, -92, 176, -70);
  x.bezierCurveTo(204, -54, 214, -10, 234, 20); x.bezierCurveTo(244, 40, 226, 56, 206, 46); x.bezierCurveTo(186, 38, 176, 20, 160, 14); x.bezierCurveTo(150, 40, 130, 66, 104, 72); x.bezierCurveTo(60, 82, 0, 62, -60, 54); x.bezierCurveTo(-100, 48, -120, 60, -150, 52); x.bezierCurveTo(-184, 40, -194, 0, -180, -40); x.closePath(); x.fill(); x.stroke(); x.restore();
  x.save(); x.strokeStyle = 'rgba(234,242,255,0.4)'; x.lineWidth = 3; x.beginPath(); x.moveTo(60, -90); x.bezierCurveTo(30, -40, 40, 10, 70, 40); x.moveTo(-100, -50); x.bezierCurveTo(-130, -20, -126, 20, -104, 40); x.moveTo(128, -66); x.bezierCurveTo(118, -30, 128, 0, 148, 22); x.stroke(); x.restore();
  x.fillStyle = HIDE; x.strokeStyle = LINE; x.lineWidth = 3; x.beginPath(); x.ellipse(146, -60, 24, 9, 0.5, 0, 7); x.fill(); x.stroke();
  x.strokeStyle = '#FFF1CC'; x.lineWidth = 13; x.lineCap = 'round'; x.beginPath(); x.moveTo(176, -56); x.quadraticCurveTo(232, -64, 244, -108); x.stroke();
  x.fillStyle = AMB; x.beginPath(); x.arc(198, -22, 6, 0, 7); x.fill(); x.fillStyle = LINE; x.beginPath(); x.arc(228, 34, 4, 0, 7); x.fill();
  x.restore(); }
// hanging cloth with travelling folds
function cloth(px, py, w, h, t, col, o = {}) { const { wave = 1, a = 1, lining = null, flare = 0.25 } = o; if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(px, py);
  const edge = (u, v) => [(u - 0.5) * w * (1 + flare * v) + Math.sin(t * 4 + v * 3) * 22 * v * wave, v * h + Math.sin(u * 13 + t * 6 * wave) * 13 * v];
  const shape = (u0, u1) => { x.beginPath(); for (let i = 0; i <= 14; i++) x.lineTo(...edge(u0 + (u1 - u0) * i / 14, 0)); for (let i = 0; i <= 10; i++) x.lineTo(...edge(u1, i / 10)); for (let i = 14; i >= 0; i--) x.lineTo(...edge(u0 + (u1 - u0) * i / 14, 1)); for (let i = 10; i >= 0; i--) x.lineTo(...edge(u0, i / 10)); x.closePath(); };
  x.shadowColor = 'rgba(0,10,30,0.5)'; x.shadowBlur = 24; x.fillStyle = rgb(col); shape(0, 1); x.fill(); x.shadowBlur = 0;
  if (lining) { x.fillStyle = rgb(lining); shape(0.8, 1); x.fill(); }
  for (let k = 1; k < 7; k++) { x.strokeStyle = k % 2 ? 'rgba(0,0,0,0.22)' : 'rgba(255,255,255,0.2)'; x.lineWidth = w * 0.035; x.beginPath(); for (let i = 1; i <= 10; i++) x.lineTo(...edge(k / 7, i / 10)); x.stroke(); }
  x.strokeStyle = 'rgba(255,255,255,0.85)'; x.lineWidth = 3.5; shape(0, 1); x.stroke(); x.restore(); }
function dust(cx, cy, t, a) { if (a <= 0) return; x.save(); for (let i = 0; i < 7; i++) { const u = (t * 1.8 + i / 7) % 1; x.globalAlpha = a * (1 - u) * 0.45; x.fillStyle = '#D9C9A3'; x.beginPath(); x.arc(cx - u * 150 - i * 6, cy - u * 46 * ((i % 3) + 0.4), 10 + u * 24, 0, 7); x.fill(); } x.restore(); }
function ground(y, a = 1) { x.save(); x.globalAlpha *= a; glowLine(() => { x.beginPath(); x.moveTo(60, y); x.lineTo(860, y); x.stroke(); }, 3); x.strokeStyle = 'rgba(234,242,255,0.3)'; x.lineWidth = 2; x.beginPath(); for (let i = 0; i < 20; i++) { x.moveTo(70 + i * 41, y + 8); x.lineTo(52 + i * 41, y + 30); } x.stroke(); x.restore(); }
function scene(t, a0, a1, fn) { if (t < a0 - 0.2 || t > a1 + 0.2) return; x.save(); x.globalAlpha = (a0 <= 0 ? 1 : P(t, a0 - 0.2, a0 + 0.15)) * (1 - P(t, a1 - 0.15, a1 + 0.15)); fn(); x.restore(); }
function cone(cx, cy, col, name, a) { if (a <= 0) return; const k = eb(a); x.save(); x.globalAlpha *= cl(a * 2); x.translate(cx, cy); x.scale(k * 1.3, k * 1.3); x.fillStyle = col; x.strokeStyle = LINE; x.lineWidth = 4; x.lineJoin = 'round'; x.beginPath(); x.moveTo(-34, 60); x.lineTo(-10, -84); x.quadraticCurveTo(0, -98, 10, -84); x.lineTo(34, 60); x.quadraticCurveTo(0, 82, -34, 60); x.closePath(); x.fill(); x.stroke(); x.beginPath(); x.moveTo(0, 72); x.lineTo(0, 112); x.stroke(); x.restore(); micro(name, cx, cy + 186, cl(a), LINE, 25); }
function topBull(px, py, ang) { x.save(); x.translate(px, py); x.rotate(ang); x.fillStyle = HIDE; x.strokeStyle = LINE; x.lineWidth = 4; x.beginPath(); x.ellipse(-22, 0, 56, 27, 0, 0, 7); x.fill(); x.stroke(); x.beginPath(); x.ellipse(44, 0, 24, 15, 0, 0, 7); x.fill(); x.stroke(); x.strokeStyle = '#FFF1CC'; x.lineWidth = 8; x.lineCap = 'round'; x.beginPath(); x.moveTo(40, -14); x.quadraticCurveTo(44, -44, 72, -42); x.moveTo(40, 14); x.quadraticCurveTo(44, 44, 72, 42); x.stroke(); x.restore(); }
function topMan(px, py, col) { x.save(); x.translate(px, py); x.fillStyle = col; x.strokeStyle = '#fff'; x.lineWidth = 4; x.beginPath(); x.ellipse(0, 0, 34, 19, 0, 0, 7); x.fill(); x.stroke(); x.fillStyle = '#F3D9B8'; x.beginPath(); x.arc(0, 0, 14, 0, 7); x.fill(); x.stroke(); x.restore(); }

export function frame(t) {
  blueprint(t, 'CASE #008');
  const tRed = T('red'), tBulls = T('bulls'), tRG = T('red-green'), tCB = T('colourblind'), tYou = T("you've"), tThree = T('three'), tThey = T("they've"), tTwo = T('two'), tIn = T('in'), tMB = T('mythbusters'), tBull = T('bull'), tR2 = T('red', 2), tBlue = T('blue'), tWhite = T('white'), tHe = T('he'), tCh = T('charged'), tAll = T('all'), tThree2 = T('three', 2), tThen = T('then'), tSome = T('someone'), tStill = T('still'), tOthers = T('others'), tMoved = T('moved'), tHe2 = T('he', 2), tChased = T('chased'), tMovers = T('movers'), tBF = T('bullfighters'), tSmall = T('small'), tFinal = T('final'), tBefore = T('before'), tMag = T('magenta'), tHe3 = T('he', 3), tChg = T('charges'), tIts = T("it's", 2), tMove = T('movement'), tFollow = T('follow');
  x.save(); shake(t, [tCB + 0.1, tCh + 0.1, tAll + 0.1, tThree2 + 0.15, tMove + 0.1], 13);

  // S1 hook: red cape already moving in frame 1, then bull-vision drains red and green to the same dull tone
  scene(t, 0, tYou, () => {
    const sp = eio(P(t, tBulls, tBulls + 0.45)), dr = eio(P(t, tRG + 0.1, tCB + 0.35));
    cloth(lerp(450, 260, sp), 560, lerp(430, 270, sp), lerp(430, 340, sp), t, mix(CAPE, OCH, dr));
    cloth(lerp(1300, 640, sp), 560, 270, 340, t + 2, mix(LEAF, OCH, dr), { a: sp });
    if (sp > 0.5) { micro('RED', 260, 535, sp, LINE, 30); micro('GREEN', 640, 535, sp, LINE, 30); }
    ground(1290); bull(430 - (1 - eo(P(t, 0, 0.5))) * 500, 1165, 1.12, t * 2, 0.12);
    if (dr > 0) { x.save(); x.globalAlpha *= dr; x.fillStyle = AMB; x.font = '40px BC8'; x.textAlign = 'center'; x.fillText('ROUGHLY HOW A BULL SEES THEM', 450, 975); x.restore(); }
    tag('CLAIM: BULLS HATE RED', 130, 1345, eo(P(t, 0.2, 0.5))); stamp('BUSTED', 650, 1405, 100, -0.06, t, tCB + 0.08);
  });

  // S2: cone line-up, 3 v 2
  scene(t, tYou, tIn, () => {
    const b = eo(P(t, tThey - 0.15, tThey + 0.15));
    bigText('YOU', 190, 730, 110, eo(P(t, tYou - 0.1, tYou + 0.15))); cone(380, 690, '#3F6BFF', 'BLUE', P(t, tThree - 0.05, tThree + 0.2)); cone(540, 690, '#2FAE5B', 'GREEN', P(t, tThree + 0.1, tThree + 0.35)); cone(700, 690, '#E23B35', 'RED', P(t, tThree + 0.25, tThree + 0.5));
    x.save(); x.globalAlpha *= b; x.strokeStyle = 'rgba(234,242,255,0.35)'; x.setLineDash([14, 12]); x.lineWidth = 3; x.beginPath(); x.moveTo(110, 930); x.lineTo(810, 930); x.stroke(); x.restore();
    bigText('BULL', 190, 1140, 110, b); cone(380, 1100, '#3F6BFF', '~450 NM', P(t, tTwo - 0.1, tTwo + 0.1)); cone(540, 1100, '#A9B23C', '~555 NM', P(t, tTwo, tTwo + 0.2));
    const m = P(t, tTwo + 0.15, tTwo + 0.35); if (m > 0) { x.save(); x.globalAlpha *= m; x.setLineDash([10, 10]); x.strokeStyle = RED; x.lineWidth = 5; x.beginPath(); x.moveTo(656, 1178); x.lineTo(687, 991); x.quadraticCurveTo(700, 973, 713, 991); x.lineTo(744, 1178); x.quadraticCurveTo(700, 1207, 656, 1178); x.stroke(); x.restore(); micro('MISSING', 700, 1286, m, '#FF8A80', 25); }
    micro('JACOBS ET AL., VISUAL NEUROSCIENCE, 1998', 450, 1370, b, 'rgba(234,242,255,0.7)', 23);
  });

  // S3: three flags, one bull, all three flattened
  scene(t, tIn, tThen, () => {
    bigText('2007', 450, 620, 150, eo(P(t, tIn + 0.2, tIn + 0.5)), AMB); micro('MYTHBUSTERS TEST', 450, 670, eo(P(t, tMB, tMB + 0.3)), LINE, 30);
    ground(1230);
    const F = [[300, CAPE, tR2, tCh + 0.1], [500, [52, 104, 230], tBlue, tAll + 0.1], [700, [244, 246, 250], tWhite, tThree2 + 0.15]];
    F.forEach(([fx, c, t0, hit]) => { const up = eb(P(t, t0 - 0.1, t0 + 0.2)), dn = eo(P(t, hit, hit + 0.3)); if (up <= 0) return; x.save(); x.translate(fx, 1230); x.rotate(dn * 1.42); x.scale(1, up * (1 - dn * 0.35)); x.strokeStyle = LINE; x.lineWidth = 8; x.lineCap = 'round'; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -380); x.stroke(); cloth(66 - dn * 46, -378, 124 * (1 - dn * 0.72), 150, 1, c, { wave: 0.15, flare: 0.05 }); x.restore(); });
    const run = P(t, tCh - 0.25, tThree2 + 0.55), bx = t < tCh - 0.25 ? lerp(-260, 90, eo(P(t, tBull - 0.3, tBull + 0.3))) : lerp(90, 830, run);
    bull(bx, 1125, 0.82, run > 0 ? t * 15 : t * 2, run > 0 ? 1 : 0.12); dust(bx - 110, 1225, t, run > 0 ? 1 : 0);
    F.forEach(([fx, , , hit], i) => { const p = P(t, hit, hit + 0.2); if (p > 0) bigText('CHARGED', [220, 450, 680][i], 1370, 60, p, i === 0 ? '#FF8A80' : i === 1 ? '#8FB4FF' : '#fff'); });
  });

  // S4: arena from above. Red stands still, two movers get chased
  scene(t, tThen, tBF, () => {
    const cx = 450, cy = 940; x.save(); x.fillStyle = 'rgba(217,201,163,0.13)'; x.beginPath(); x.arc(cx, cy, 345, 0, 7); x.fill(); glowLine(() => { x.beginPath(); x.arc(cx, cy, 345, 0, 7); x.stroke(); x.lineWidth = 2; x.beginPath(); x.arc(cx, cy, 365, 0, 7); x.stroke(); }, 5); x.restore();
    const mv = Math.max(0, t - tOthers + 0.1), sp = mv * 1.15, A = 3.5 + sp, pos = q => [cx + Math.cos(q) * 245, cy + Math.sin(q) * 245];
    const chase = eio(P(t, tHe2 - 0.1, tChased + 0.5)), m1 = pos(A + 0.25), m2 = pos(A - 0.35);
    if (mv > 0) { x.save(); x.globalAlpha *= P(t, tOthers, tOthers + 0.3); x.strokeStyle = AMB; x.lineWidth = 6; x.setLineDash([4, 18]); x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy, 245, A - 0.5 - Math.min(sp, 1.2), A - 0.5); x.stroke(); x.restore(); }
    const bA = A - 1.15, bp = pos(bA), st = [cx - 20, cy + 235], px = lerp(st[0], bp[0], chase), py = lerp(st[1], bp[1], chase);
    topBull(px, py, lerp(-Math.PI / 2, bA + Math.PI / 2 - (bA > Math.PI * 1.5 ? Math.PI * 2 : 0), chase));
    const r = eb(P(t, tSome - 0.1, tSome + 0.2)); if (r > 0) { x.save(); x.translate(cx, cy); x.scale(r * 1.25, r * 1.25); topMan(0, 0, '#E23B35'); x.restore(); }
    const o = P(t, tOthers - 0.25, tOthers); if (o > 0) { x.save(); x.globalAlpha *= o; topMan(...m1, '#5F7FB8'); topMan(...m2, '#5F7FB8'); x.restore(); }
    tag('STANDING STILL', cx - 125, cy - 112, eo(P(t, tStill - 0.05, tStill + 0.2)));
    const ig = P(t, tMovers, tMovers + 0.2); if (ig > 0) micro('IGNORED', cx, cy + 72, ig, '#fff', 34);
    const c = eo(P(t, tChased - 0.05, tChased + 0.2)); if (c > 0) bigText('CHASES THE MOVERS', cx, 1400, 76, c, AMB); else bigText('RED v MOVEMENT', cx, 1400, 76, eo(P(t, tThen, tThen + 0.3)));
  });

  // S5: three acts of a bullfight; the red muleta only shows up in the last one, the magenta capote before it
  scene(t, tBF, tHe3, () => {
    const back = eio(P(t, tBefore - 0.1, tBefore + 0.35));
    [0, 1, 2].forEach(i => { const a = eo(P(t, tBF + i * 0.18, tBF + 0.3 + i * 0.18)), on = i === 2 ? P(t, tFinal - 0.2, tFinal + 0.1) * (1 - back) : i === 0 ? back : 0; x.save(); x.globalAlpha *= a; x.fillStyle = on > 0 ? rgb(i === 2 ? CAPE : MAG, 0.25 + 0.65 * on) : 'rgba(234,242,255,0.10)'; rr(110 + i * 240, 530, 220, 110, 10); x.fill(); x.strokeStyle = LINE; x.lineWidth = 3; x.stroke(); bigText('ACT ' + (i + 1), 220 + i * 240, 606, 62, 1); x.restore(); });
    const s = eo(P(t, tSmall - 0.2, tSmall + 0.2)) * (1 - back); if (s > 0) { x.save(); x.globalAlpha *= s; x.strokeStyle = '#E8D3A0'; x.lineWidth = 12; x.lineCap = 'round'; x.beginPath(); x.moveTo(300, 800); x.lineTo(620, 800); x.stroke(); cloth(460, 800, 270, 300, t, CAPE); bigText('MULETA', 450, 1260, 100, 1); micro('SMALL RED CAPE, FINAL ACT', 450, 1310, 1, LINE, 28); x.restore(); }
    if (back > 0) { x.save(); x.translate((1 - back) * -700, 0); cloth(450, 730, 520, 440, t, MAG, { lining: YEL, flare: 0.35 }); x.restore(); bigText('CAPOTE', 450, 1320, 100, back); micro('BIG CAPE: MAGENTA, NOT RED', 450, 1370, P(t, tMag - 0.1, tMag + 0.2), LINE, 28); }
  });

  // S6: he charges magenta too; colour drains, only the motion is left
  scene(t, tHe3, tFollow, () => {
    const g = eio(P(t, tIts, tMove + 0.25)), run = eio(P(t, tChg - 0.3, tIts + 0.3)), bx = lerp(-160, 330, run);
    ground(1230); cloth(690, 760, 250, 400, t * 1.4, mix(MAG, GREY, g), { lining: mix(YEL, GREY, g), wave: 1.3 });
    bull(bx, 1120, 0.95, t * 15, 1); dust(bx - 130, 1225, t, 1);
    stamp('MOVEMENT', 440, 650, 150, -0.05, t, tMove);
    micro('COLOUR', 300, 1330, g, 'rgba(234,242,255,0.8)', 34); if (g > 0) { x.save(); x.strokeStyle = RED; x.lineWidth = 7; x.beginPath(); x.moveTo(225, 1320); x.lineTo(225 + 150 * g, 1320); x.stroke(); x.restore(); } micro('MOTION', 600, 1330, g, GRN, 40);
  });

  x.restore();
  if (t > tFollow - 0.2) { x.save(); x.translate(-90, 0); outro(t, tFollow - 0.1, 'CASE #009'); x.restore(); const a = eo(P(t, tFollow + 0.5, tFollow + 0.9)); bull(lerp(150, 560, P(t, tFollow + 0.5, DUR)), 745, 0.62, t * 13, 1, a); cloth(760, 600, 110, 170, t * 1.4, CAPE, { a }); }
  captions(t, phrases);
}
