// CASE #011 — Shaving makes hair grow back thicker?
import fs from 'fs';
import { x, W, LINE, RED, INK, cl, P, eo, eio, eb, lerp, rr, rng, blueprint, buildPhrases, captions, glowLine, stamp, shake, bigText, micro, outro, tag, makeT } from '../lib.mjs';
const words = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url)));
export const DUR = 38.3;
const T = makeT(words), phrases = buildPhrases(words, 4);
const AMB = '#FFD36E', OK = '#7CFFB0', SKIN = '#E8B79B', SKIN2 = '#C98F73', HAIR = '#2B1A12', STEEL = '#C9D4E6';

function scene(t, a0, a1, fn) { if (t < a0 - 0.2 || t > a1 + 0.2) return; x.save(); x.globalAlpha = (a0 <= 0 ? 1 : P(t, a0 - 0.2, a0 + 0.15)) * (1 - P(t, a1 - 0.15, a1 + 0.15)); fn(); x.restore(); }
function mark(ok, cx, cy, p, s = 1) { if (p <= 0) return; x.save(); x.translate(cx, cy); const k = eb(p) * s; x.scale(k, k); x.strokeStyle = ok ? OK : '#FF6A60'; x.lineWidth = 20; x.lineCap = x.lineJoin = 'round'; x.beginPath(); if (ok) { x.moveTo(-40, 4); x.lineTo(-10, 34); x.lineTo(44, -34); } else { x.moveTo(-34, -34); x.lineTo(34, 34); x.moveTo(34, -34); x.lineTo(-34, 34); } x.stroke(); x.restore(); }

// ---- hero: one hair shaft. base at (bx,by), full length L, root width w, tapers to a point. cut = height of a flat razor cut (null = natural tip) ----
function hair(bx, by, L, w, o = {}) { const { cut = null, lean = 0, col = HAIR, glow = true, a = 1 } = o; if (a <= 0) return; const h = cut == null ? L : Math.min(cut, L);
  const wAt = y => w * (1 - Math.pow(y / L, 1.6)) * 0.5 + (y / L > 0.9 ? 0 : 0); x.save(); x.globalAlpha *= a; x.beginPath();
  const N = 24; for (let i = 0; i <= N; i++) { const y = h * i / N; x.lineTo(bx - wAt(y) + lean * y * y / L, by - y); } for (let i = N; i >= 0; i--) { const y = h * i / N; x.lineTo(bx + wAt(y) + lean * y * y / L, by - y); } x.closePath();
  if (glow) { x.shadowColor = 'rgba(160,210,255,0.55)'; x.shadowBlur = 12; } x.fillStyle = col; x.fill(); x.shadowBlur = 0; x.strokeStyle = LINE; x.lineWidth = Math.max(2, w * 0.06); x.lineJoin = 'round'; x.stroke();
  // cuticle scales
  x.strokeStyle = 'rgba(234,242,255,0.18)'; x.lineWidth = 1.5; for (let y = 14; y < h - 10; y += 16) { const ww = wAt(y); if (ww < 4) break; x.beginPath(); x.moveTo(bx - ww + lean * y * y / L, by - y + 5); x.quadraticCurveTo(bx + lean * y * y / L, by - y - 4, bx + ww + lean * y * y / L, by - y + 5); x.stroke(); }
  if (cut != null && cut < L) { const ww = wAt(h), cx = bx + lean * h * h / L; x.strokeStyle = AMB; x.lineWidth = Math.max(3, w * 0.07); x.beginPath(); x.moveTo(cx - ww, by - h); x.lineTo(cx + ww, by - h); x.stroke(); }
  x.restore(); }
// skin block in cross-section: surface at y0, follicles below
function skin(x0, x1, y0, depth = 170, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; const g = x.createLinearGradient(0, y0, 0, y0 + depth); g.addColorStop(0, SKIN); g.addColorStop(0.25, '#D99E83'); g.addColorStop(1, '#9E5E4E'); x.fillStyle = g; x.beginPath(); x.moveTo(x0, y0); for (let xx = x0; xx <= x1; xx += 20) x.lineTo(xx, y0 + Math.sin(xx * 0.05) * 3); x.lineTo(x1, y0 + depth); x.lineTo(x0, y0 + depth); x.closePath(); x.fill();
  x.strokeStyle = LINE; x.lineWidth = 4; x.beginPath(); for (let xx = x0; xx <= x1; xx += 20) xx === x0 ? x.moveTo(xx, y0) : x.lineTo(xx, y0 + Math.sin(xx * 0.05) * 3); x.stroke(); x.strokeStyle = 'rgba(234,242,255,0.35)'; x.lineWidth = 2; x.setLineDash([10, 8]); x.beginPath(); x.moveTo(x0, y0 + 40); x.lineTo(x1, y0 + 40); x.stroke(); x.setLineDash([]); x.restore(); }
function follicle(bx, by, d = 110, w = 22) { x.save(); x.strokeStyle = 'rgba(255,235,220,0.65)'; x.lineWidth = 3; x.fillStyle = 'rgba(70,30,20,0.55)'; x.beginPath(); x.moveTo(bx - w * 0.7, by); x.lineTo(bx - w * 0.8, by + d); x.quadraticCurveTo(bx, by + d + w * 1.4, bx + w * 0.8, by + d); x.lineTo(bx + w * 0.7, by); x.fill(); x.stroke(); x.fillStyle = HAIR; x.fillRect(bx - w * 0.4, by, w * 0.8, d); x.fillStyle = '#5A2A1E'; x.beginPath(); x.arc(bx, by + d + 4, w * 0.75, 0, 7); x.fill(); x.restore(); }
// safety razor seen from the side, blade edge at (cx,cy)
function razor(cx, cy, s = 1, rot = 0, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.rotate(rot); x.scale(s, s); x.lineJoin = 'round';
  x.fillStyle = '#3A4B66'; x.strokeStyle = LINE; x.lineWidth = 4; rr(-20, -330, 40, 260, 16); x.fill(); x.stroke(); x.strokeStyle = 'rgba(234,242,255,0.35)'; x.lineWidth = 2; for (let i = 0; i < 9; i++) { x.beginPath(); x.moveTo(-18, -300 + i * 24); x.lineTo(18, -290 + i * 24); x.stroke(); }
  x.fillStyle = STEEL; x.strokeStyle = LINE; x.lineWidth = 4; x.beginPath(); x.moveTo(-110, -40); x.quadraticCurveTo(0, -110, 110, -40); x.lineTo(96, -14); x.lineTo(-96, -14); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = '#EAF2FF'; x.beginPath(); x.moveTo(-104, -14); x.lineTo(104, -14); x.lineTo(118, 0); x.lineTo(-118, 0); x.closePath(); x.fill(); x.strokeStyle = COLD(); x.lineWidth = 2; x.stroke(); x.restore(); }
const COLD = () => '#5CC8FF';
// pencil lying point up
function pencil(cx, by, L, a = 1, sharp = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, by); x.lineJoin = 'round'; const w = 46, tipH = 110 * sharp; x.fillStyle = '#F2B632'; x.strokeStyle = LINE; x.lineWidth = 4; x.fillRect(-w / 2, -L + tipH, w, L - tipH); x.strokeRect(-w / 2, -L + tipH, w, L - tipH); x.fillStyle = 'rgba(0,0,0,0.12)'; x.fillRect(-w / 6, -L + tipH, w / 3, L - tipH);
  x.fillStyle = '#E9C9A0'; x.beginPath(); x.moveTo(-w / 2, -L + tipH); x.lineTo(0, -L); x.lineTo(w / 2, -L + tipH); x.closePath(); x.fill(); x.stroke(); x.fillStyle = '#333'; x.beginPath(); x.moveTo(-w / 6, -L + tipH * 0.33); x.lineTo(0, -L); x.lineTo(w / 6, -L + tipH * 0.33); x.closePath(); x.fill(); x.fillStyle = '#E47B8A'; x.fillRect(-w / 2, -40, w, 40); x.strokeRect(-w / 2, -40, w, 40); x.restore(); }
// person bust (simple, generic), stubble dots on jaw
function bust(cx, cy, s, a = 1, k = 0) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s); x.fillStyle = '#0C2148'; x.strokeStyle = LINE; x.lineWidth = 4; x.beginPath(); x.moveTo(-90, 160); x.quadraticCurveTo(-90, 70, 0, 66); x.quadraticCurveTo(90, 70, 90, 160); x.closePath(); x.fill(); x.stroke(); x.fillStyle = SKIN; x.beginPath(); x.ellipse(0, -6, 56, 70, 0, 0, 7); x.fill(); x.stroke();
  x.fillStyle = HAIR; x.beginPath(); x.ellipse(0, -52, 58, 30, 0, Math.PI, 0); x.fill(); const r = rng(5 + k); x.fillStyle = 'rgba(43,26,18,0.75)'; for (let i = 0; i < 60; i++) { const q = 0.35 + r() * 2.45, rr2 = 40 + r() * 26; x.fillRect(Math.cos(q) * rr2 * 0.9, Math.sin(q) * rr2 + 4, 3, 3); }
  x.fillStyle = INK; x.beginPath(); x.arc(-20, -12, 6, 0, 7); x.arc(20, -12, 6, 0, 7); x.fill(); x.restore(); }
// a leg (thigh to ankle) seen from the front
function legShape(cx, cy, hairy, a = 1, seed = 1, grow = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); const sh = () => { x.beginPath(); x.moveTo(-78, -330); x.bezierCurveTo(-96, -150, -60, -40, -64, 60); x.bezierCurveTo(-84, 170, -56, 260, -40, 330); x.lineTo(30, 330); x.bezierCurveTo(54, 250, 82, 160, 66, 60); x.bezierCurveTo(64, -40, 98, -170, 80, -330); x.closePath(); };
  x.save(); x.shadowColor = 'rgba(160,210,255,0.4)'; x.shadowBlur = 14; x.fillStyle = SKIN; sh(); x.fill(); x.restore(); x.save(); sh(); x.clip(); x.fillStyle = 'rgba(160,90,70,0.25)'; x.beginPath(); x.ellipse(0, 70, 40, 46, 0, 0, 7); x.fill(); const r = rng(seed);
  for (let i = 0; i < 150; i++) { const px = -90 + r() * 180, py = -320 + r() * 640, q = -1.9 + r() * 0.6; if (hairy) { x.strokeStyle = 'rgba(43,26,18,0.85)'; x.lineWidth = 2.6; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(q) * 26 * grow, py + Math.sin(q) * 26 * grow); x.stroke(); } else { x.fillStyle = 'rgba(43,26,18,0.75)'; x.fillRect(px, py, 3, 3); } } x.restore();
  x.strokeStyle = LINE; x.lineWidth = 4; sh(); x.stroke(); x.restore(); }
function gauge(cx, cy, txt, p, ok) { if (p <= 0) return; x.save(); x.globalAlpha *= cl(p * 2); x.translate((1 - eo(p)) * -500, 0); x.fillStyle = 'rgba(234,242,255,0.10)'; x.strokeStyle = 'rgba(234,242,255,0.7)'; x.lineWidth = 3; rr(cx - 360, cy - 52, 720, 104, 14); x.fill(); x.stroke(); x.font = '50px BC8'; x.fillStyle = LINE; x.textAlign = 'left'; x.fillText(txt, cx - 330, cy + 18); x.font = '40px PM'; x.fillStyle = AMB; x.fillText('BEFORE = AFTER', cx + 10, cy + 14); x.restore(); }

export function frame(t) {
  blueprint(t, 'CASE #011');
  const tFakes = T('fakes'), tIn = T('in'), t1928 = T('1928'), tTro = T('trotter'), tFour = T('four'), tNoth = T('nothing'), tCh = T('changed'), tIn2 = T('in', 2), t1970 = T('1970'), tOne = T('one'), tLeg = T('leg'), tMon = T('months'), tOther = T('other'), tHairy = T('hairy'), tSame = T('same'), tRate = T('rate'), tSame2 = T('same', 2), tWidth = T('width'), tHair = T('hair', 3), tTap = T('tapers'), tTip = T('tip'), tPen = T('pencil'), tRaz = T('razors'), tFlat = T('flat'), tBlunt = T('blunt'), tCoarse = T('coarse'), tFing = T('fingers'), tF = T('follow');
  x.save(); shake(t, [tFakes + 0.1, tCh + 0.05, tFlat + 0.05], 13);

  // S1: skin cross-section. Razor sweeps across, hairs left behind are flat stubs. BUSTED on "fakes"
  scene(t, 0, tIn, () => {
    skin(60, 860, 1100, 220); const hx = [130, 230, 330, 430, 530, 630, 730, 810], rz = lerp(20, 940, eio(P(t, 0.15, 1.7)));
    hx.forEach((bx, i) => { follicle(bx, 1100, 120, 22); const cutNow = rz > bx + 20; hair(bx, 1102, 360 + (i % 3) * 40, 26, { cut: cutNow ? 26 : null, lean: (i % 2 ? 0.25 : -0.2) });
      if (cutNow) { const d = P(t, 0.15 + (bx + 20 - 20) / 920 * 1.55, 1.8 + i * 0.05); const fy = 1102 - 200 + d * d * 900, fx = bx + d * 160; if (d < 1) { x.save(); x.translate(fx, fy); x.rotate(d * 4); hair(0, 170, 300, 24, { lean: 0, a: 1 - d, glow: false }); x.restore(); } } });
    razor(rz, 1076, 0.9, 0.06);
    tag('CLAIM: GROWS BACK THICKER', 80, 470, eo(P(t, 0.1, 0.4))); stamp('BUSTED', 450, 1430 - 40, 110, -0.06, t, tFakes);
  });

  // S2: 1928, four men, nothing changed
  scene(t, tIn, tIn2, () => {
    const np = eo(P(t, tTro - 0.2, tTro + 0.2)) * (1 - P(t, tFour - 0.6, tFour - 0.3)); if (np > 0) { x.save(); x.globalAlpha *= np; x.translate(450, 950); x.rotate(-0.03); x.fillStyle = '#F6EEDB'; x.shadowColor = 'rgba(0,10,30,0.5)'; x.shadowBlur = 30; rr(-330, -170, 660, 340, 8); x.fill(); x.shadowBlur = 0; x.textAlign = 'left'; x.font = '28px CPB'; x.fillStyle = '#8A2A22'; x.fillText('QUESTION', -290, -110); x.font = '44px CP'; x.fillStyle = INK; ['Does shaving change', 'how hair grows back?'].forEach((l, i) => x.fillText(l.slice(0, Math.max(0, Math.floor((t - tTro) * 30 - i * 19))), -290, -40 + i * 60)); x.strokeStyle = '#9AA3B5'; x.lineWidth = 3; for (let i = 0; i < 2; i++) { x.beginPath(); x.moveTo(-290, 110 + i * 34); x.lineTo(290, 110 + i * 34); x.stroke(); } x.restore(); }
    bigText('1928', 450, 610, 170, eo(P(t, tIn - 0.1, t1928 + 0.2)), AMB); micro('MILDRED TROTTER, ANATOMICAL RECORD', 450, 664, eo(P(t, tTro - 0.3, tTro)), LINE, 27);
    const k = 1 - eio(P(t, tNoth - 0.25, tNoth + 0.2));
    for (let i = 0; i < 4; i++) { const p = P(t, tFour - 0.45 + i * 0.12, tFour - 0.15 + i * 0.12); if (p <= 0) continue; x.save(); x.translate(lerp(150 + i * 200, 150 + i * 200, 0), lerp(930, 760, 1 - k)); x.scale(eb(p), eb(p)); bust(0, 0, lerp(0.95, 0.6, 1 - k), 1, i); x.restore(); }
    if (k < 1) { const g = (j, w) => gauge(450, 990 + j * 130, w, P(t, tNoth - 0.1 + j * 0.18, tNoth + 0.25 + j * 0.18)); g(0, 'COLOUR'); g(1, 'TEXTURE'); g(2, 'GROWTH RATE'); }
    bigText('NOTHING CHANGED', 450, 1400, 92, eo(P(t, tCh - 0.1, tCh + 0.2)), OK);
  });

  // S3: 1970, one leg shaved, the other left alone. growth bars + width calipers come out equal
  scene(t, tIn2, tHair, () => {
    bigText('1970', 450, 560, 150, eo(P(t, tIn2 - 0.1, t1970 + 0.2)), AMB); micro('LYNFIELD & MACWILLIAMS, J INVEST DERMATOL', 450, 610, eo(P(t, t1970, t1970 + 0.3)), LINE, 25);
    const up = eio(P(t, tSame - 0.3, tSame + 0.2)), ls = lerp(1, 0.62, up), ly = lerp(1010, 880, up);
    const lp = eo(P(t, tOne - 0.2, tLeg + 0.1)); x.save(); x.translate(0, (1 - lp) * 300); x.globalAlpha *= lp;
    x.save(); x.translate(270, ly); x.scale(ls, ls); legShape(0, 0, false, 1, 3); x.restore(); x.save(); x.translate(630, ly); x.scale(ls, ls); legShape(0, 0, true, P(t, tOther - 0.1, tOther + 0.25), 4, eo(P(t, tHairy - 0.3, tHairy + 0.2))); x.restore();
    const sp = P(t, tLeg - 0.2, tMon - 0.2); if (sp > 0 && sp < 1) { razor(lerp(240, 320, Math.sin(sp * 18) * 0.5 + 0.5), ly - 220 + sp * 400, 0.45, 0.2); }
    x.restore();
    micro('SHAVED', 270, ly + 330 * ls + 40, lp, LINE, 30); micro('UNTOUCHED', 630, ly + 330 * ls + 40, P(t, tOther, tOther + 0.3), LINE, 30);
    // months: calendar pages flipping
    const mp = P(t, tMon - 0.35, tOther); if (mp > 0 && mp < 1) { x.save(); x.globalAlpha *= Math.sin(mp * Math.PI); x.translate(640, 880); x.fillStyle = '#F6EEDB'; rr(-60, -60, 120, 120, 10); x.fill(); x.fillStyle = RED; rr(-60, -60, 120, 34, 10); x.fill(); x.font = '64px BC8'; x.fillStyle = INK; x.textAlign = 'center'; x.fillText(String(1 + Math.floor(mp * 6)), 0, 46); x.font = '20px PM'; x.fillStyle = '#fff'; x.fillText('MONTH', 0, -36); x.restore(); }
    // results
    if (up > 0) { const b = eo(P(t, tSame, tRate + 0.2)); x.save(); x.globalAlpha *= up; micro('GROWTH RATE', 160, 1240, 1, LINE, 28, 'left'); [[270, 0], [630, 1]].forEach(([bx]) => { x.fillStyle = 'rgba(234,242,255,0.15)'; rr(bx - 150, 1262, 300, 40, 8); x.fill(); x.fillStyle = OK; rr(bx - 150, 1262, 300 * 0.72 * b, 40, 8); x.fill(); }); mark(true, 820, 1282, P(t, tRate, tRate + 0.25), 0.6);
      const c = P(t, tSame2 - 0.1, tWidth + 0.2); if (c > 0) { micro('HAIR WIDTH', 160, 1352, 1, LINE, 28, 'left'); [[270], [630]].forEach(([bx]) => { const cw = 46; x.fillStyle = HAIR; x.fillRect(bx - 12, 1370, 24, 60); x.strokeStyle = AMB; x.lineWidth = 4; const g = lerp(70, cw / 2 + 2, eio(c)); x.beginPath(); x.moveTo(bx - g, 1365); x.lineTo(bx - g, 1435); x.moveTo(bx + g, 1365); x.lineTo(bx + g, 1435); x.moveTo(bx - g, 1400); x.lineTo(bx - g - 30, 1400); x.moveTo(bx + g, 1400); x.lineTo(bx + g + 30, 1400); x.stroke(); }); mark(true, 820, 1395, P(t, tWidth, tWidth + 0.25), 0.6); }
      x.restore(); }
  });

  // S4: the trick. A hair tapers like a pencil; the razor cuts flat; blunt end feels coarse
  scene(t, tHair, tF, () => {
    const by = 1300; skin(80, 840, by, 140); follicle(330, by, 90, 40);
    const cutP = P(t, tRaz, tFlat + 0.05), cut = cutP >= 0.98 ? 150 : null; const grow = eo(P(t, tHair - 0.2, tTap + 0.5));
    hair(330, by + 2, 700 * grow + 1, 64, { cut });
    if (cutP > 0) { const d = P(t, tFlat, tFlat + 1.3); if (cutP >= 0.98 && d < 1) { x.save(); x.translate(330 + d * 260, by - 150 - d * 120 + d * d * 500); x.rotate(d * 1.8); hair(0, 0, 550, 64 * (1 - Math.pow(150 / 700, 1.6)), { a: 1 - d, glow: false }); x.restore(); } razor(lerp(-120, 700, eio(cutP)), by - 150 + 2, 0.9, 0.04, 1 - P(t, tFlat + 0.4, tFlat + 0.8)); }
    const pa = eo(P(t, tPen - 0.5, tPen)) * (1 - P(t, tRaz - 0.3, tRaz)); pencil(620, by - 10, 700, pa);
    const ta = eo(P(t, tTip - 0.3, tTip)) * (1 - P(t, tRaz - 0.3, tRaz)); if (ta > 0) { x.save(); x.globalAlpha *= ta; x.strokeStyle = AMB; x.lineWidth = 4; x.beginPath(); x.arc(330, by - 690, 54, 0, 7); x.stroke(); x.restore(); micro('FINE TIP', 210, by - 760, ta, AMB, 30); }
    bigText('TAPERED', 620, 620, 90, eo(P(t, tTap - 0.1, tTap + 0.2)) * (1 - P(t, tRaz - 0.3, tRaz)), AMB);
    bigText('RAZORS CUT FLAT', 450, 620, 88, eo(P(t, tFlat - 0.1, tFlat + 0.15)) * (1 - P(t, tBlunt - 0.3, tBlunt)), LINE);
    // magnifier on the blunt end
    const m = eo(P(t, tBlunt - 0.2, tBlunt + 0.2)); if (m > 0) { const mx = 610, my = 880, R = 175; x.save(); x.globalAlpha *= m; x.strokeStyle = 'rgba(234,242,255,0.6)'; x.lineWidth = 3; x.beginPath(); x.moveTo(330, by - 155); x.lineTo(mx - R * 0.8, my + R * 0.6); x.stroke(); x.beginPath(); x.arc(mx, my, R, 0, 7); x.fillStyle = '#0B2550'; x.fill(); x.save(); x.clip(); hair(mx, my + 260, 1400, 170, { cut: 300 }); x.restore(); x.strokeStyle = LINE; x.lineWidth = 10; x.beginPath(); x.arc(mx, my, R, 0, 7); x.stroke(); x.lineWidth = 18; x.lineCap = 'round'; x.beginPath(); x.moveTo(mx + R * 0.72, my + R * 0.72); x.lineTo(mx + R * 1.05, my + R * 1.05); x.stroke(); x.restore();
      bigText('BLUNT END', 610, 640, 92, m, AMB); }
    // fingertip brushing the stubs
    const f = eo(P(t, tCoarse - 0.35, tCoarse + 0.1)); if (f > 0) { x.save(); x.globalAlpha *= f; x.translate(lerp(150, 200, Math.sin(t * 4) * 0.5 + 0.5), by - 190); x.fillStyle = SKIN; x.strokeStyle = LINE; x.lineWidth = 4; x.beginPath(); x.ellipse(0, -40, 120, 52, -0.1, 0, 7); x.fill(); x.stroke(); x.fillStyle = 'rgba(255,255,255,0.5)'; x.beginPath(); x.ellipse(70, -52, 30, 22, -0.1, 0, 7); x.fill(); x.restore();
      for (let i = 0; i < 6; i++) { const q = -2.6 + i * 0.25; x.save(); x.globalAlpha *= f * (0.5 + 0.5 * Math.sin(t * 20 + i)); x.strokeStyle = AMB; x.lineWidth = 5; x.lineCap = 'round'; x.beginPath(); x.moveTo(200 + Math.cos(q) * 150, by - 230 + Math.sin(q) * 90); x.lineTo(200 + Math.cos(q) * 185, by - 230 + Math.sin(q) * 115); x.stroke(); x.restore(); }
      micro('FEELS COARSE', 230, by - 380, f, AMB, 32); }
  });

  x.restore();
  if (t > tF - 0.2) { x.save(); x.translate(-90, 0); outro(t, tF - 0.1, 'CASE #012'); x.restore(); const a = eo(P(t, tF + 0.3, tF + 0.7)); razor(450, 760, 0.7, -0.25, a); hair(300, 820, 260, 30, { a }); hair(600, 820, 260, 30, { a, cut: 70 }); }
  captions(t, phrases);
}
