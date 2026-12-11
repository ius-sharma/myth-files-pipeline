// CASE #016 — Swallowed gum stays in you for 7 years?
import fs from 'fs';
import { x, W, LINE, RED, INK, cl, P, eo, eio, eb, lerp, rr, rng, blueprint, buildPhrases, captions, glowLine, stamp, shake, bigText, micro, tag, makeT, paper, label, seriesCard, twoExit } from '../lib.mjs';
const words = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url)));
export const DUR = 40.2;
const T = makeT(words), phrases = buildPhrases(words, 4);
const AMB = '#FFD36E', OK = '#7CFFB0', GUM = '#FF7FB0', GUMD = '#D94F86', FLESH = '#F3A6A0';
function scene(t, a0, a1, fn) { if (t < a0 - 0.2 || t > a1 + 0.2) return; x.save(); x.globalAlpha = (a0 <= 0 ? 1 : P(t, a0 - 0.2, a0 + 0.15)) * (1 - P(t, a1 - 0.15, a1 + 0.15)); fn(); x.restore(); }

// ---- the digestive tract as one path (local coords, origin = chest centre) ----
const PATH = (() => { const pts = []; const add = (px, py) => pts.push([px, py]);
  for (let i = 0; i <= 10; i++) add(-10, -430 + i * 26);                       // oesophagus
  for (let i = 0; i <= 24; i++) { const q = -Math.PI * 0.95 + i / 24 * Math.PI * 1.25; add(40 + Math.cos(q) * 90, -110 + Math.sin(q) * -95 + i * 2); } // stomach curve
  for (let i = 0; i <= 90; i++) { const q = i / 90 * Math.PI * 7, r = 70 - i * 0.35; add(10 + Math.cos(q) * r * 1.6, 70 + i * 0.9 + Math.sin(q) * r * 0.45); } // small-intestine coil
  [[-150, 200], [-170, 60], [-150, -40], [150, -40], [170, 60], [150, 220], [40, 260], [0, 300], [0, 360]].forEach(p => add(...p));     // colon frame + exit
  const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  return { pts, L, at(f) { const d = cl(f) * L[L.length - 1]; let i = 1; while (i < L.length - 1 && L[i] < d) i++; const p = (d - L[i - 1]) / (L[i] - L[i - 1] || 1); return [lerp(pts[i - 1][0], pts[i][0], p), lerp(pts[i - 1][1], pts[i][1], p)]; } }; })();
function torso(cx, cy, s, a) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s);
  glowLine(() => { x.lineWidth = 4; x.beginPath(); x.moveTo(-50, -470); x.lineTo(-60, -430); x.bezierCurveTo(-200, -420, -250, -380, -260, -300); x.lineTo(-240, 380); x.moveTo(30, -470); x.lineTo(40, -430); x.bezierCurveTo(180, -420, 230, -380, 240, -300); x.lineTo(220, 380); x.stroke(); }, 4, 'rgba(234,242,255,0.55)');
  x.restore(); }
function tract(cx, cy, s, a, draw = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s); x.lineJoin = x.lineCap = 'round';
  const n = Math.max(2, Math.floor(PATH.pts.length * draw));
  [[30, 'rgba(243,166,160,0.35)'], [18, 'rgba(243,166,160,0.85)']].forEach(([w, c]) => { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); PATH.pts.slice(0, n).forEach(([px, py], i) => i ? x.lineTo(px, py) : x.moveTo(px, py)); x.stroke(); });
  glowLine(() => { x.beginPath(); PATH.pts.slice(0, n).forEach(([px, py], i) => i ? x.lineTo(px, py) : x.moveTo(px, py)); x.stroke(); }, 3);
  x.restore(); }
function gumWad(px, py, r, a = 1, sq = 0) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(px, py); x.scale(1 + sq, 1 - sq * 0.6); const g = x.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r); g.addColorStop(0, '#FFC2DA'); g.addColorStop(1, GUMD); x.fillStyle = g; x.shadowColor = GUM; x.shadowBlur = 16;
  x.beginPath(); for (let i = 0; i <= 12; i++) { const q = i / 12 * Math.PI * 2, rr2 = r * (0.86 + 0.14 * Math.sin(i * 2.7)); i ? x.lineTo(Math.cos(q) * rr2, Math.sin(q) * rr2) : x.moveTo(Math.cos(q) * rr2, Math.sin(q) * rr2); } x.closePath(); x.fill(); x.restore(); }
function stick(cx, cy, s, a = 1, peel = 0) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s); x.rotate(-0.12);
  x.fillStyle = '#FFB3D1'; x.strokeStyle = LINE; x.lineWidth = 4; rr(-170, -46, 340, 92, 10); x.fill(); x.stroke();
  x.fillStyle = 'rgba(255,255,255,0.35)'; for (let i = -150; i < 160; i += 40) x.fillRect(i, -40, 3, 80);
  if (peel < 1) { x.save(); x.translate(lerp(0, 420, eio(peel)), lerp(0, -80, eio(peel))); x.rotate(peel * 0.4); x.fillStyle = '#E9DCBE'; rr(-180, -54, 360, 108, 8); x.fill(); x.fillStyle = '#4D7CFF'; x.fillRect(-180, -14, 360, 28); x.font = '34px BC8'; x.fillStyle = INK; x.textAlign = 'center'; x.fillText('CHEWING GUM', 0, -22); x.restore(); }
  x.restore(); }
function kid(cx, cy, s, col = LINE, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s); x.strokeStyle = col; x.fillStyle = col; x.lineWidth = 6; x.lineCap = 'round';
  x.beginPath(); x.arc(0, -60, 20, 0, 7); x.fill(); x.beginPath(); x.moveTo(0, -38); x.lineTo(0, 10); x.moveTo(0, -28); x.lineTo(-22, -6); x.moveTo(0, -28); x.lineTo(22, -6); x.moveTo(0, 10); x.lineTo(-14, 46); x.moveTo(0, 10); x.lineTo(14, 46); x.stroke(); x.restore(); }

export function frame(t) {
  blueprint(t, 'CASE #016');
  const t7 = T('7'), tYears = T('years'), tThis = T('this'), tFiles = T('files'), tYour = T('your'), tDigest = T('digest'), tBase = T('base'), tRub = T('rubbery'), tChew = T('chew'),
    tIt = T('it'), tMatter = T('matter'), tGut = T('gut'), tPush = T('pushes'), tFood = T('food'), tWithin = T('within'), tDays = T('days'), tDays2 = T('days', 2), tNot = T('not'), tYears2 = T('years', 2),
    tDoc = T('doctors'), tScope = T('scope'), tStom = T('stomachs'), tColons = T('colons'), tDont = T("don't"), tYO = T('years-old'), tHabits = T('habits'), tDiff = T('different'),
    tIn2 = T('in', 2), t1998 = T('1998'), tDesc = T('described'), t3 = T('3'), tKids = T('kids'), tBlock = T('blockages'), tTwo = T('two'), tConst = T('constantly'), tOnes = T("one's"), tFine = T('fine'),
    tIf = T('if'), tSend = T('send'), tCount = T('counting'), t72 = T('7', 2);
  x.save(); shake(t, [tYears + 0.05, tDays2 + 0.05], 12);

  // S1: the claim — a gum wad parked in the stomach, a 7-year counter
  scene(t, 0, tThis, () => {
    torso(450, 1040, 1.1, eo(P(t, 0, 0.3))); tract(450, 1040, 1.1, eo(P(t, 0, 0.3)), eio(P(t, 0, 1.2)));
    const [gx, gy] = PATH.at(0.1); gumWad(450 + gx * 1.1, 1040 + gy * 1.1, 36, eb(P(t, 0.3, 0.7)), Math.sin(t * 4) * 0.05);
    tag('CLAIM: SWALLOWED GUM STAYS 7 YEARS', 80, 470, eo(P(t, 0.1, 0.4)));
    const ca = eo(P(t, t7 - 0.2, t7 + 0.1)); if (ca > 0) { x.save(); x.globalAlpha *= ca; x.translate(730, 660); x.rotate(0.06); x.fillStyle = '#F6EEDB'; x.shadowColor = 'rgba(0,10,30,0.5)'; x.shadowBlur = 20; rr(-110, -90, 220, 200, 10); x.fill(); x.shadowBlur = 0; x.fillStyle = RED; rr(-110, -90, 220, 50, 10); x.fill(); x.fillRect(-110, -60, 220, 20);
      x.textAlign = 'center'; x.font = '26px BC8'; x.fillStyle = '#fff'; x.fillText('STUCK FOR', 0, -55); x.font = '96px BC8'; x.fillStyle = INK; x.fillText('7', 0, 48); x.font = '26px BC8'; x.fillStyle = '#3A4256'; x.fillText('YEARS', 0, 88); x.restore(); }
    stamp('BUSTED', 450, 1180, 130, -0.08, t, tYears);
  });
  seriesCard(t, tThis, tFiles + 0.35, 'CASE #016');

  // S2: gum base can't be digested — wrapper off, sweetener dissolves, the rubbery base stays
  scene(t, tYour, tIt, () => {
    const sa = eo(P(t, tYour - 0.2, tYour + 0.2)); const split = eio(P(t, tBase - 0.2, tBase + 0.4));
    stick(450, 900, 1.9, sa * (1 - split), P(t, tYour, tDigest + 0.2));
    if (split > 0) { x.save(); x.globalAlpha *= split;
      // sweetener grains drift up and fade
      const r = rng(3), fade = 1 - P(t, tRub, tChew + 0.3); for (let i = 0; i < 40; i++) { const gx = 200 + r() * 220, gy = 920 - r() * 120 - P(t, tBase, tChew) * (60 + r() * 120); x.globalAlpha = split * fade * 0.9; x.fillStyle = '#FFFFFF'; x.fillRect(gx, gy, 10, 10); }
      x.globalAlpha = split; micro('SWEETENERS', 310, 1080, 1, LINE, 34); micro('DIGESTED', 310, 1126, 1, OK, 34);
      const sq = Math.max(0, Math.sin((t - tRub) * 9)) * 0.18 * (1 - P(t, tRub + 0.6, tRub + 1.2)) * (t > tRub ? 1 : 0);
      gumWad(610, 880, 115, 1, sq); micro('GUM BASE', 610, 1080, 1, GUM, 34); micro('CAN\'T BE DIGESTED', 610, 1126, 1, AMB, 28);
      glowLine(() => { x.beginPath(); x.moveTo(450, 700); x.lineTo(450, 1160); x.stroke(); }, 2, 'rgba(234,242,255,0.35)');
      x.restore(); }
    micro('ELASTOMERS, RESINS, SOFTENERS', 450, 1180, eo(P(t, tRub, tRub + 0.3)), 'rgba(234,242,255,0.7)', 24);
  });

  // S3: doesn't matter — the gut moves it along like food; days, not years
  scene(t, tIt, tDoc, () => {
    bigText("DOESN'T MATTER", 450, 930, 120, eo(P(t, tIt - 0.1, tMatter)) * (1 - P(t, tGut - 0.2, tGut)), AMB);
    const ga = eo(P(t, tGut - 0.3, tGut)) * (1 - P(t, tDays2 - 0.3, tDays2)); if (ga > 0) { torso(450, 1040, 1.1, ga); tract(450, 1040, 1.1, ga);
      const f = eio(P(t, tPush, tDays + 0.3)); [[0, 'gum'], [-0.06, 'f'], [-0.12, 'f'], [0.06, 'f']].forEach(([o, k]) => { const [px, py] = PATH.at(cl(f + o)); if (k === 'gum') gumWad(450 + px * 1.1, 1040 + py * 1.1, 30, ga); else { x.save(); x.globalAlpha *= ga; x.fillStyle = '#C9A26B'; x.beginPath(); x.arc(450 + px * 1.1, 1040 + py * 1.1, 16, 0, 7); x.fill(); x.restore(); } });
      micro('GUM', 745, 760, ga * eo(P(t, tPush, tPush + 0.3)), GUM, 26, 'left'); micro('FOOD', 745, 800, ga * eo(P(t, tFood - 0.2, tFood + 0.1)), '#C9A26B', 26, 'left');
      bigText('WITHIN DAYS', 450, 620, 72, eo(P(t, tWithin - 0.1, tDays)), OK); }
    const ca = eo(P(t, tDays2 - 0.25, tDays2)); if (ca > 0) { paper(450, 930, 560, 420, -0.03, ca); x.save(); x.globalAlpha *= ca; x.translate(450, 930); x.rotate(-0.03); x.textAlign = 'center';
      x.font = '110px BC8'; x.fillStyle = INK; x.fillText('7 YEARS', 0, -20); const st = eio(P(t, tNot, tYears2)); x.strokeStyle = RED; x.lineWidth = 12; x.beginPath(); x.moveTo(-210, -50); x.lineTo(-210 + 420 * st, -50 + 10 * st); x.stroke();
      x.font = '30px CPB'; x.fillStyle = '#3A4256'; x.fillText('USUAL TRIP THROUGH YOU:', 0, 70); x.restore(); stamp('DAYS', 450, 1100, 110, 0.06, t, tDays2 + 0.15); }
  });

  // S4: endoscope view — doctors who look inside don't find old gum
  scene(t, tDoc, tHabits, () => {
    const va = eo(P(t, tDoc - 0.2, tScope)); if (va > 0) { x.save(); x.globalAlpha *= va; const cx = 450, cy = 930, R = 330; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.save(); x.clip();
      const g = x.createRadialGradient(cx, cy, 10, cx, cy, R); g.addColorStop(0, '#2A0A10'); g.addColorStop(0.35, '#8A2E3A'); g.addColorStop(1, '#F0A3A0'); x.fillStyle = g; x.fillRect(cx - R, cy - R, 2 * R, 2 * R);
      for (let k = 0; k < 7; k++) { const ph = ((t * 0.6 + k / 7) % 1), rr2 = 20 + ph * ph * R * 1.1; x.strokeStyle = `rgba(255,200,200,${0.5 * ph})`; x.lineWidth = 3 + ph * 8; x.beginPath(); x.ellipse(cx + Math.sin(t + k) * 8, cy + Math.cos(t * 0.7 + k) * 6, rr2, rr2 * 0.9, 0, 0, 7); x.stroke(); }
      const sw = (t * 0.8) % 1; x.strokeStyle = 'rgba(124,255,176,0.55)'; x.lineWidth = 3; x.beginPath(); x.moveTo(cx - R, cy - R + sw * 2 * R); x.lineTo(cx + R, cy - R + sw * 2 * R); x.stroke(); x.restore();
      x.strokeStyle = LINE; x.lineWidth = 8; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.stroke();
      micro('● REC', cx - R + 20, cy - R - 20, (Math.sin(t * 6) > 0) ? 1 : 0.4, RED, 24, 'left');
      micro(t > tColons - 0.1 ? 'STOMACH ✓  COLON ✓' : t > tStom - 0.1 ? 'STOMACH ✓' : 'SCOPE VIEW', cx + R, cy - R - 20, 1, LINE, 24, 'right'); x.restore(); }
    const na = eb(P(t, tDont - 0.1, tYO + 0.1)); if (na > 0) { x.save(); x.translate(450, 1330); x.scale(na, na); x.fillStyle = 'rgba(6,18,44,0.8)'; rr(-280, -50, 560, 90, 10); x.fill(); x.strokeStyle = OK; x.lineWidth = 3; rr(-280, -50, 560, 90, 10); x.stroke(); x.font = '46px BC8'; x.textAlign = 'center'; x.fillStyle = OK; x.fillText('NO YEARS-OLD GUM', 0, 12); x.restore(); }
    micro('ILLUSTRATION', 450, 1430, va, 'rgba(234,242,255,0.6)', 20);
  });

  // S5: habits — a pile of gum grows
  scene(t, tHabits, tIn2, () => {
    const n = Math.floor(lerp(1, 22, eio(P(t, tHabits - 0.1, tDiff + 0.4)))); for (let i = 0; i < n; i++) { const row = Math.floor(i / 6), col = i % 6, off = row % 2 ? 40 : 0; gumWad(190 + col * 105 + off, 1330 - row * 92, 48, eb(P(t, tHabits + i * 0.04, tHabits + 0.2 + i * 0.04))); }
    bigText('HABITS ARE DIFFERENT', 450, 680, 84, eo(P(t, tHabits - 0.1, tHabits + 0.2)), AMB);
  });

  // S6: 1998 case report — 3 kids, gum blockages; two swallowed it all the time
  scene(t, tIn2, tOnes, () => {
    const ca = eo(P(t, tIn2 - 0.2, t1998)); if (ca > 0) { const sl = (1 - ca) * 500; paper(450 + sl, 760, 680, 300, -0.02, ca); x.save(); x.globalAlpha *= ca; x.translate(450 + sl, 760); x.rotate(-0.02); x.textAlign = 'left';
      x.font = '24px CPB'; x.fillStyle = '#8A2A22'; x.fillText('CASE REPORT · PEDIATRICS', -300, -90); x.font = '96px BC8'; x.fillStyle = INK; x.fillText('1998', -300, 10);
      x.font = '30px CP'; x.fillStyle = '#3A4256'; x.fillText(typed2('3 children', t, tDesc), -60, -20); x.fillText(typed2('gum blockages', t, tBlock - 0.4), -60, 26); x.fillText(typed2('Milov et al.', t, t1998 + 0.2), -300, 90); x.restore(); }
    [0, 1, 2].forEach(i => { const ka = eb(P(t, t3 + i * 0.12, t3 + 0.3 + i * 0.12)), hot = i < 2 && t > tTwo - 0.1; const cx = 250 + i * 200;
      kid(cx, 1150, 2.2, hot ? GUM : LINE, ka); if (ka > 0) { const bl = eo(P(t, tBlock - 0.2, tBlock + 0.2)); x.save(); x.globalAlpha *= ka * bl; x.strokeStyle = RED; x.lineWidth = 4; x.beginPath(); x.arc(cx, 1130, 26, 0, 7); x.stroke(); x.restore(); }
      if (hot) { const sa = eo(P(t, tTwo, tConst + 0.2)); for (let k = 0; k < 5; k++) gumWad(cx - 64 + k * 32, 1300 - (k % 2) * 20, 20, sa * eb(P(t, tTwo + k * 0.07, tTwo + 0.2 + k * 0.07))); } });
    micro('SWALLOWED GUM ALL THE TIME', 350, 1380, eo(P(t, tConst - 0.2, tConst + 0.2)), GUM, 26);
  });

  // S7: one piece is fine
  scene(t, tOnes, tIf, () => {
    gumWad(450, 900, 140, eb(P(t, tOnes - 0.2, tOnes + 0.15)), Math.sin(t * 3) * 0.04);
    const ck = eb(P(t, tFine - 0.15, tFine + 0.15)); if (ck > 0) { x.save(); x.translate(620, 760); x.scale(ck, ck); x.fillStyle = OK; x.beginPath(); x.arc(0, 0, 60, 0, 7); x.fill(); x.strokeStyle = '#0A2756'; x.lineWidth = 14; x.lineCap = 'round'; x.beginPath(); x.moveTo(-26, 2); x.lineTo(-6, 24); x.lineTo(28, -22); x.stroke(); x.restore(); }
    bigText('ONE PIECE: FINE', 450, 1150, 80, eo(P(t, tFine - 0.2, tFine + 0.1)), OK);
  });

  x.restore();
  twoExit(t, tIf, tSend, 'CASE #016');
  // loop: the 7-year counter comes back and gets struck
  const la = eo(P(t, tCount - 0.2, tCount + 0.1)); if (la > 0) { bigText('7 YEARS', 450, 650, 96, la, LINE); const st = eio(P(t, t72 + 0.1, t72 + 0.5)); if (st > 0) { x.save(); x.strokeStyle = RED; x.lineWidth = 10; x.globalAlpha = la; x.beginPath(); x.moveTo(300, 620); x.lineTo(300 + 300 * st, 616); x.stroke(); x.restore(); } }
  captions(t, phrases);
}
function typed2(s, t, t0) { const n = Math.floor((t - t0) * 30); return n <= 0 ? '' : s.slice(0, n); }
