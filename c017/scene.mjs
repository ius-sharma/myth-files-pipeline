// CASE #017 — Pluck one grey hair and two grow back?
import fs from 'fs';
import { x, W, LINE, RED, INK, cl, P, eo, eio, eb, lerp, rr, rng, blueprint, buildPhrases, captions, glowLine, stamp, shake, bigText, micro, tag, makeT, paper, label, seriesCard, twoExit } from '../lib.mjs';
const words = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url)));
export const DUR = 36.0;
const T = makeT(words), phrases = buildPhrases(words, 4);
const AMB = '#FFD36E', OK = '#7CFFB0', SKIN = '#F2B8A0', SKIND = '#C9826B', DARK = '#3B2A22', SILVER = '#E8EEF6', MEL = '#8B5A2B';
function scene(t, a0, a1, fn) { if (t < a0 - 0.2 || t > a1 + 0.2) return; x.save(); x.globalAlpha = (a0 <= 0 ? 1 : P(t, a0 - 0.2, a0 + 0.15)) * (1 - P(t, a1 - 0.15, a1 + 0.15)); fn(); x.restore(); }

// ---- skin cross-section: surface at y=S, follicles as tubes with a bulb at the bottom ----
const S = 820, FX = [190, 320, 450, 580, 710];
function skin(a) { if (a <= 0) return; x.save(); x.globalAlpha *= a;
  const g = x.createLinearGradient(0, S, 0, 1380); g.addColorStop(0, SKIN); g.addColorStop(1, SKIND); x.fillStyle = g;
  x.beginPath(); x.moveTo(90, S); for (let i = 0; i <= 40; i++) x.lineTo(90 + i * 18, S + Math.sin(i * 0.9) * 6); x.lineTo(810, 1380); x.lineTo(90, 1380); x.closePath(); x.fill();
  x.fillStyle = 'rgba(255,255,255,0.12)'; const r = rng(5); for (let i = 0; i < 120; i++) x.fillRect(100 + r() * 700, S + 20 + r() * 540, 3, 3);
  glowLine(() => { x.beginPath(); x.moveTo(90, S); for (let i = 0; i <= 40; i++) x.lineTo(90 + i * 18, S + Math.sin(i * 0.9) * 6); x.stroke(); }, 3);
  micro('SCALP · CROSS-SECTION', 450, 1420, 1, 'rgba(234,242,255,0.6)', 22); x.restore(); }
function follicle(fx, a, hl = 0, scar = 0) { if (a <= 0) return; x.save(); x.globalAlpha *= a;
  x.strokeStyle = hl ? AMB : '#8E4E3E'; x.lineWidth = hl ? 6 : 4; x.fillStyle = 'rgba(120,50,40,0.25)';
  x.beginPath(); x.moveTo(fx - 16, S + 4); x.lineTo(fx - 18, S + 330); x.bezierCurveTo(fx - 50, S + 350, fx - 46, S + 420, fx, S + 425); x.bezierCurveTo(fx + 46, S + 420, fx + 50, S + 350, fx + 18, S + 330); x.lineTo(fx + 16, S + 4); x.fill(); x.stroke();
  if (scar > 0) { x.strokeStyle = RED; x.lineWidth = 5; x.globalAlpha *= scar; x.beginPath(); for (let k = 0; k < 6; k++) { const yy = S + 120 + k * 50; x.moveTo(fx - 30, yy); x.lineTo(fx - 10, yy + 14); x.lineTo(fx + 10, yy - 8); x.lineTo(fx + 30, yy + 10); } x.stroke(); }
  x.restore(); }
// hair: from bulb up through the surface; len = visible length above skin, out = how far it has been pulled up
function hair(fx, col, len, a = 1, out = 0, sway = 0) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(0, -out); x.strokeStyle = col; x.lineCap = 'round';
  x.lineWidth = 9; x.beginPath(); x.moveTo(fx, S + 395); x.lineTo(fx, S); x.quadraticCurveTo(fx + sway * 0.6, S - len * 0.5, fx + sway, S - len); x.stroke();
  x.fillStyle = col; x.beginPath(); x.ellipse(fx, S + 395, 16, 22, 0, 0, 7); x.fill();
  if (col === SILVER) { x.shadowColor = '#fff'; x.shadowBlur = 14; x.lineWidth = 3; x.strokeStyle = '#fff'; x.beginPath(); x.moveTo(fx, S); x.quadraticCurveTo(fx + sway * 0.6, S - len * 0.5, fx + sway, S - len); x.stroke(); }
  x.restore(); }
function tweezers(tx, ty, a = 1, pinch = 0) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(tx, ty); x.rotate(-0.5); x.scale(1.35, 1.35);
  const g = x.createLinearGradient(-20, -360, 20, 0); g.addColorStop(0, '#C9D2E0'); g.addColorStop(1, '#8D98AC'); x.fillStyle = g; x.strokeStyle = '#5B6478'; x.lineWidth = 2;
  [-1, 1].forEach(s => { const o = s * lerp(22, 5, pinch); x.beginPath(); x.moveTo(o, 0); x.lineTo(o + s * 6, -10); x.lineTo(s * 30, -330); x.lineTo(s * 8, -340); x.closePath(); x.fill(); x.stroke(); });
  x.restore(); }
function hairs(t, skip, grey) { FX.forEach((fx, i) => { if (i === skip) return; hair(fx, DARK, 230 + (i % 2) * 30, 1, 0, Math.sin(t * 1.3 + i) * 10 + (i - 2) * 12); }); }

export function frame(t) {
  blueprint(t, 'CASE #017');
  const tStop = T('stop'), tFear = T('fearing'), t1 = T('1'), tGrey = T('grey'), tPluck = T('pluck'), tWont = T("won't"), tDouble = T('double'), tThis = T('this'), tFiles = T('files'),
    tEvery = T('every'), tOwn = T('own'), tFol = T('follicle'), tEach = T('each'), tMakes = T('makes'), t1b = T('1', 2), tHair2 = T('hair', 3),
    tPull = T('pull'), tGrey2 = T('grey', 2), tThat = T('that'), tRegrow = T('regrows'), tJust = T('just'), t1c = T('1', 3), tUsually = T('usually'), tGrey3 = T('grey', 3), tAgain = T('again'),
    tPig = T('pigment'), tCells = T('cells'), tRet = T('retired'), tFols = T('follicles'), tNext = T('next'), tDoor = T('door'), tReact = T('react'), tAll = T('all'),
    tHabit = T("habit's"), tRisk = T('risk'), tPluck2 = T('pluck', 2), tSpot = T('spot'), tNon = T('nonstop'), tScar = T('scar'), tStop2 = T('stop', 2),
    tIf = T('if'), tSend = T('send'), tScared = T('scared'), t1d = T('1', 4);
  x.save(); shake(t, [tDouble + 0.05, tStop2 + 0.05], 12);

  // S1: the claim — tweezers pull the one silver hair, two ghost hairs pop up, BUSTED
  scene(t, 0, tThis, () => {
    const sa = eo(P(t, 0, 0.35)); skin(sa); FX.forEach((fx, i) => follicle(fx, sa * 0.5)); hairs(t, 2);
    const pull = eio(P(t, tPluck, tPluck + 0.45));
    hair(450, SILVER, 260, sa * (1 - P(t, tPluck + 0.5, tPluck + 0.9)), pull * 520, Math.sin(t * 1.5) * 8);
    const tw = eo(P(t, tGrey - 0.4, tGrey)); tweezers(lerp(820, 470, tw), lerp(300, S - 220, tw) - pull * 520, tw * (1 - P(t, tPluck + 0.5, tPluck + 0.9)), P(t, tPluck - 0.25, tPluck - 0.05));
    tag('CLAIM: PLUCK 1 GREY, 2 GROW BACK', 80, 470, eo(P(t, 0.1, 0.4)));
    const ga = eb(P(t, tWont - 0.2, tWont + 0.15)) * (1 - P(t, tDouble + 0.1, tDouble + 0.4)); if (ga > 0) { [-26, 26].forEach(o => { x.save(); x.globalAlpha *= 0.7; x.setLineDash([12, 10]); hair(450 + o, SILVER, 240 * ga, ga, 0, o * 0.8); x.restore(); }); micro('×2 ?', 450, 520, ga, AMB, 48); }
    stamp('BUSTED', 450, 700, 130, -0.08, t, tDouble);
  });
  seriesCard(t, tThis, tFiles + 0.35, 'CASE #017');

  // S2: one follicle, one hair
  scene(t, tEvery, tPull, () => {
    skin(1); FX.forEach((fx, i) => { const hl = t > tOwn - 0.1 && (i === 2 || t > tEach - 0.1); follicle(fx, eo(P(t, tEvery - 0.2 + i * 0.06, tEvery + 0.2 + i * 0.06)), hl ? 1 : 0); });
    hairs(t, 2); hair(450, SILVER, 260, 1, 0, Math.sin(t * 1.5) * 8);
    label('FOLLICLE', 640, 1150, 470, 1180, 'left', eo(P(t, tFol - 0.2, tFol + 0.2)));
    FX.forEach((fx, i) => { const c = eb(P(t, t1b - 0.3 + i * 0.07, t1b + i * 0.07)); if (c > 0) { x.save(); x.translate(fx, 520); x.scale(c, c); x.fillStyle = AMB; x.beginPath(); x.arc(0, 0, 34, 0, 7); x.fill(); x.font = '44px BC8'; x.fillStyle = INK; x.textAlign = 'center'; x.fillText('1', 0, 15); x.restore(); } });
    bigText('1 FOLLICLE = 1 HAIR', 450, 640, 64, eo(P(t, tHair2 - 0.2, tHair2 + 0.1)), LINE);
  });

  // S3: pull the grey, the same follicle grows one new hair — grey again
  scene(t, tPull, tPig, () => {
    skin(1); FX.forEach(fx => follicle(fx, 0.6, fx === 450 && t > tThat - 0.1 ? 1 : 0)); hairs(t, 2);
    const pull = eio(P(t, tGrey2 - 0.1, tGrey2 + 0.4)), gone = P(t, tGrey2 + 0.4, tGrey2 + 0.7);
    hair(450, SILVER, 260, 1 - gone, pull * 600, 0); tweezers(470, S - 220 - pull * 600, eo(P(t, tPull - 0.2, tPull + 0.1)) * (1 - gone), P(t, tPull + 0.1, tGrey2 - 0.1));
    const grow = eio(P(t, tRegrow - 0.1, tHair2 + 2.2)); if (t > tRegrow - 0.1) { const col = t > tGrey3 - 0.15 ? SILVER : '#BFC6D2'; hair(450, col, 20 + 220 * grow, 1, 0, 0); }
    const cnt = eb(P(t, t1c - 0.2, t1c + 0.1)); if (cnt > 0) { x.save(); x.translate(560, 560); x.scale(cnt, cnt); x.fillStyle = 'rgba(6,18,44,0.8)'; rr(-80, -50, 260, 90, 10); x.fill(); x.font = '48px BC8'; x.fillStyle = OK; x.textAlign = 'left'; x.fillText('NEW: 1', -60, 12); x.restore(); }
    tag('GREY AGAIN', 520, 680, eo(P(t, tGrey3 - 0.1, tAgain)), '#5B6478');
  });

  // S4: zoom into the bulb — pigment cells switch off one by one
  scene(t, tPig, tFols, () => {
    const za = eo(P(t, tPig - 0.25, tPig + 0.1)); x.save(); x.globalAlpha *= za;
    x.fillStyle = 'rgba(120,50,40,0.35)'; x.strokeStyle = AMB; x.lineWidth = 6; x.beginPath(); x.ellipse(450, 950, 250, 300, 0, 0, 7); x.fill(); x.stroke();
    x.fillStyle = SILVER; x.beginPath(); x.ellipse(450, 900, 70, 200, 0, 0, 7); x.fill();
    const r = rng(11); for (let i = 0; i < 14; i++) { const q = i / 14 * Math.PI * 2, cx = 450 + Math.cos(q) * 170, cy = 980 + Math.sin(q) * 200; const off = P(t, tCells + i * 0.08, tCells + 0.25 + i * 0.08);
      x.fillStyle = off > 0.5 ? '#6E7486' : MEL; x.beginPath(); x.arc(cx, cy, 26, 0, 7); x.fill(); for (let k = 0; k < 3; k++) { x.strokeStyle = x.fillStyle; x.lineWidth = 5; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(q + 2 + k) * 46, cy + Math.sin(q + 2 + k) * 46); x.stroke(); } }
    x.restore();
    micro('HAIR BULB · ZOOM', 450, 600, za, 'rgba(234,242,255,0.7)', 24); micro('PIGMENT CELLS', 450, 1320, za * eo(P(t, tCells - 0.2, tCells + 0.1)), AMB, 34);
    stamp('RETIRED', 450, 1000, 110, -0.06, t, tRet);
  });

  // S5: the neighbours don't react — same count before and after
  scene(t, tFols, tHabit, () => {
    skin(1); FX.forEach(fx => follicle(fx, 0.6)); hairs(t, 2); hair(450, SILVER, 240, 1, 0, Math.sin(t * 1.5) * 6);
    [0, 1, 3, 4].forEach((i, k) => { const c = eb(P(t, tReact + k * 0.1, tReact + 0.25 + k * 0.1)); if (c > 0) { x.save(); x.translate(FX[i], 500); x.scale(c, c); x.fillStyle = OK; x.beginPath(); x.arc(0, 0, 32, 0, 7); x.fill(); x.strokeStyle = '#0A2756'; x.lineWidth = 8; x.lineCap = 'round'; x.beginPath(); x.moveTo(-14, 1); x.lineTo(-3, 13); x.lineTo(15, -12); x.stroke(); x.restore(); } });
    label('NEXT DOOR', 120, 1180, FX[1], 1120, 'left', eo(P(t, tNext - 0.1, tDoor + 0.1)));
    bigText('NO CHANGE', 450, 640, 84, eo(P(t, tAll - 0.25, tAll + 0.05)), OK);
  });

  // S6: habit — pluck the same follicle again and again until it scars shut
  scene(t, tHabit, tIf, () => {
    bigText("HABIT'S THE RISK", 450, 560, 84, eo(P(t, tHabit - 0.1, tRisk)), AMB);
    skin(1); const scar = eo(P(t, tScar - 0.15, tScar + 0.3)); FX.forEach(fx => follicle(fx, 0.6, 0, fx === 450 ? scar : 0)); hairs(t, 2);
    const n = Math.floor(cl((t - tPluck2) / 0.33, 0, 9)); const ph = ((t - tPluck2) / 0.33) % 1, active = t > tPluck2 && t < tScar;
    if (active) { const up = Math.sin(ph * Math.PI); hair(450, SILVER, 120, 1, up * 260, 0); tweezers(470, S - 100 - up * 260, 1, ph < 0.3 ? ph / 0.3 : 1); }
    if (t > tPluck2 - 0.1) { x.save(); x.fillStyle = 'rgba(6,18,44,0.85)'; rr(560, 620, 230, 90, 10); x.fill(); x.font = '52px BC8'; x.fillStyle = LINE; x.textAlign = 'center'; x.fillText('PLUCK ×' + Math.max(1, n), 675, 684); x.restore(); }
    label('SAME SPOT', 130, 760, 450, 840, 'left', eo(P(t, tSpot - 0.2, tSpot + 0.1)));
    label('SCAR', 640, 1250, 470, 1160, 'left', scar);
    stamp('NO REGROWTH', 450, 1000, 96, -0.06, t, tStop2);
  });

  x.restore();
  twoExit(t, tIf, tSend, 'CASE #017');
  // loop: the single grey hair comes back with its "1"
  const la = eo(P(t, tScared - 0.2, tScared + 0.1)); if (la > 0) { x.save(); x.globalAlpha = la; x.strokeStyle = SILVER; x.lineWidth = 8; x.lineCap = 'round'; x.shadowColor = '#fff'; x.shadowBlur = 16; x.beginPath(); x.moveTo(760, 720); x.quadraticCurveTo(790, 640, 770, 560); x.stroke(); x.restore();
    const c = eb(P(t, t1d - 0.1, t1d + 0.2)); if (c > 0) { x.save(); x.translate(800, 520); x.scale(c, c); x.fillStyle = AMB; x.beginPath(); x.arc(0, 0, 34, 0, 7); x.fill(); x.font = '44px BC8'; x.fillStyle = INK; x.textAlign = 'center'; x.fillText('1', 0, 15); x.restore(); } }
  captions(t, phrases);
}
