// CASE #019 — Does wet hair give you a cold?
import fs from 'fs';
import { x, W, LINE, RED, INK, COLD, cl, P, eo, eio, eb, lerp, rr, rng, blueprint, buildPhrases, captions, glowLine, stamp, shake, bigText, micro, tag, makeT, paper, label, seriesCard, twoExit } from '../lib.mjs';
const words = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url)));
export const DUR = 27.7;
const T = makeT(words), phrases = buildPhrases(words, 4);
const AMB = '#FFD36E', OK = '#7CFFB0', SKIN = '#F2B8A0', SKIND = '#C9826B', HAIR = '#3B2A22', VIR = '#9BE15D', ICE = '#BFE8FF';
function scene(t, a0, a1, fn) { if (t < a0 - 0.2 || t > a1 + 0.2) return; x.save(); x.globalAlpha = (a0 <= 0 ? 1 : P(t, a0 - 0.2, a0 + 0.15)) * (1 - P(t, a1 - 0.15, a1 + 0.15)); fn(); x.restore(); }

// ---- snow that never stops (frame-1 motion) ----
const flakes = (() => { const r = rng(19); return Array.from({ length: 70 }, () => ({ x: r() * 860, y: r() * 1500, s: 2 + r() * 5, v: 60 + r() * 90, w: r() * 6 })); })();
function snow(t, a = 1) { x.save(); x.globalAlpha *= a; x.fillStyle = '#fff'; flakes.forEach(f => { const yy = (f.y + t * f.v) % 1500 + 380, xx = f.x + Math.sin(t * 1.2 + f.w) * 18; x.globalAlpha = a * 0.55; x.beginPath(); x.arc(xx, yy, f.s, 0, 7); x.fill(); }); x.restore(); }

// ---- side-profile head with wet hair, drips falling ----
function head(cx, cy, s, t, a = 1, shiver = 0) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx + Math.sin(t * 40) * shiver * 4, cy); x.scale(s, s);
  // neck + face
  x.fillStyle = SKIN; x.beginPath(); x.moveTo(-60, 150); x.lineTo(-50, 260); x.lineTo(70, 260); x.lineTo(60, 140); x.fill();
  x.beginPath(); x.ellipse(0, 0, 150, 175, 0, 0, 7); x.fill();
  x.beginPath(); x.moveTo(140, -20); x.quadraticCurveTo(205, 30, 150, 60); x.fill(); // nose
  x.fillStyle = SKIND; x.beginPath(); x.arc(160, 50, 8, 0, 7); x.fill();
  x.fillStyle = INK; x.beginPath(); x.ellipse(90, -30, 10, 13, 0, 0, 7); x.fill(); // eye
  x.strokeStyle = SKIND; x.lineWidth = 5; x.beginPath(); x.moveTo(100, 100); x.quadraticCurveTo(120, 110, 135, 98); x.stroke(); // mouth
  x.fillStyle = SKIND; x.beginPath(); x.ellipse(-40, 10, 26, 36, 0, 0, 7); x.fill(); // ear
  // wet hair: dark, glossy, clumped strands hanging down the back
  x.fillStyle = HAIR; x.beginPath(); x.moveTo(-160, 40); x.bezierCurveTo(-190, -150, -40, -230, 100, -160); x.bezierCurveTo(150, -130, 160, -90, 150, -70); x.bezierCurveTo(60, -110, 0, -100, -20, -60); x.bezierCurveTo(-60, 0, -90, 120, -110, 200); x.lineTo(-160, 200); x.closePath(); x.fill();
  x.strokeStyle = 'rgba(180,220,255,0.55)'; x.lineWidth = 4; for (let k = 0; k < 5; k++) { x.beginPath(); x.moveTo(-150 + k * 14, -120 + k * 12); x.quadraticCurveTo(-170 + k * 10, 40, -150 + k * 8, 190); x.stroke(); }
  x.restore(); }
function drips(cx, cy, s, t, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.fillStyle = ICE; [0, 0.37, 0.71].forEach((o, k) => { const ph = ((t + o) * 1.1) % 1, dx = cx + (-150 + k * 16) * s, dy = cy + 200 * s + ph * 260; x.globalAlpha = a * (1 - ph); x.beginPath(); x.moveTo(dx, dy - 14); x.quadraticCurveTo(dx + 9, dy + 4, dx, dy + 8); x.quadraticCurveTo(dx - 9, dy + 4, dx, dy - 14); x.fill(); }); x.restore(); }
function breath(cx, cy, t, a = 1) { if (a <= 0) return; x.save(); for (let k = 0; k < 3; k++) { const ph = ((t * 0.7 + k / 3) % 1); x.globalAlpha = a * 0.35 * Math.sin(ph * Math.PI); x.fillStyle = '#fff'; x.beginPath(); x.arc(cx + ph * 160, cy - ph * 40, 20 + ph * 40, 0, 7); x.fill(); } x.restore(); }

// ---- virus: spiky sphere with face option ----
function virus(cx, cy, r, t, a = 1, awake = 1, col = VIR) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.rotate(t * 0.8);
  x.strokeStyle = col; x.lineWidth = r * 0.12; x.fillStyle = col; for (let k = 0; k < 12; k++) { const q = k / 12 * Math.PI * 2; x.beginPath(); x.moveTo(Math.cos(q) * r * 0.8, Math.sin(q) * r * 0.8); x.lineTo(Math.cos(q) * r * 1.35, Math.sin(q) * r * 1.35); x.stroke(); x.beginPath(); x.arc(Math.cos(q) * r * 1.4, Math.sin(q) * r * 1.4, r * 0.14, 0, 7); x.fill(); }
  const g = x.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r); g.addColorStop(0, '#D6FF9E'); g.addColorStop(1, col); x.fillStyle = g; x.beginPath(); x.arc(0, 0, r, 0, 7); x.fill();
  x.rotate(-t * 0.8); x.fillStyle = INK;
  if (awake > 0.5) { [-1, 1].forEach(s => { x.beginPath(); x.arc(s * r * 0.32, -r * 0.1, r * 0.14, 0, 7); x.fill(); }); x.lineWidth = r * 0.08; x.strokeStyle = INK; x.beginPath(); x.arc(0, r * 0.15, r * 0.3, 0.2, Math.PI - 0.2); x.stroke(); }
  else { x.lineWidth = r * 0.08; x.strokeStyle = INK; [-1, 1].forEach(s => { x.beginPath(); x.moveTo(s * r * 0.32 - r * 0.14, -r * 0.1); x.lineTo(s * r * 0.32 + r * 0.14, -r * 0.1); x.stroke(); }); }
  x.restore(); }

// ---- foot bowl ----
function bowl(cx, cy, t, iced, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy);
  // feet (two shins + feet going into the bowl)
  [-38, 38].forEach((o, i) => { x.fillStyle = SKIN; rr(o - 26, -330, 52, 300, 22); x.fill(); x.beginPath(); x.ellipse(o + 18, -30, 48, 26, 0, 0, 7); x.fill(); });
  if (iced) { x.fillStyle = 'rgba(150,210,255,0.55)'; x.beginPath(); x.moveTo(-170, -60); x.quadraticCurveTo(0, -60 + Math.sin(t * 3) * 6, 170, -60); x.lineTo(150, 40); x.lineTo(-150, 40); x.fill();
    const r = rng(4); for (let k = 0; k < 6; k++) { const bx = -130 + k * 50 + r() * 10, by = -70 + Math.sin(t * 2.4 + k) * 7; x.save(); x.translate(bx, by); x.rotate(0.3 * Math.sin(t + k)); x.fillStyle = 'rgba(235,250,255,0.9)'; rr(-18, -18, 36, 36, 6); x.fill(); x.strokeStyle = '#8ED0FF'; x.lineWidth = 2; x.stroke(); x.restore(); } }
  x.strokeStyle = LINE; x.lineWidth = 6; x.fillStyle = 'rgba(234,242,255,0.12)'; x.beginPath(); x.moveTo(-180, -80); x.lineTo(-150, 50); x.lineTo(150, 50); x.lineTo(180, -80); x.stroke(); x.beginPath(); x.ellipse(0, -80, 180, 26, 0, 0, 7); x.stroke();
  x.restore(); }
function bar(x0, y0, h, frac, col, a) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.fillStyle = 'rgba(6,18,44,0.6)'; rr(x0, y0 - h, 90, h, 8); x.fill(); x.fillStyle = col; const fh = h * frac; rr(x0, y0 - fh, 90, fh, 8); x.fill(); x.restore(); }
function sneeze(cx, cy, t, t0, a = 1) { const p = P(t, t0, t0 + 0.5); if (p <= 0 || p >= 1) return; x.save(); x.globalAlpha = a * (1 - p); x.fillStyle = '#fff'; const r = rng(3); for (let k = 0; k < 14; k++) { const q = -0.6 + r() * 1.2; x.beginPath(); x.arc(cx + Math.cos(q) * p * 140 * (0.5 + r()), cy + Math.sin(q) * p * 100, 4 + r() * 4, 0, 7); x.fill(); } x.restore(); }

export function frame(t) {
  blueprint(t, 'CASE #019');
  const tCant = T("can't"), tCold = T('cold'), tOnly = T('only'), tVir = T('viruses'), tThis = T('this'), tFiles = T('files'), tChill = T('chill'), tMat = T('matters'),
    t2005 = T('2005'), t90 = T('90'), tSoak = T('soaked'), tIce = T('ice'), t29 = T('29'), tSym = T('symptoms'), tEmpty = T('empty'), t9 = T('9'),
    tRes = T('researchers'), tChill2 = T('chill', 2), tWoke = T('woke'), tVir2 = T('virus'), tNose = T('noses'), tIf = T('if'), tSend = T('send'), tWet2 = T('wet', 2);
  x.save(); shake(t, [tCold + 0.05, t29 + 0.05], 12);
  snow(t, 1 - 0.7 * P(t, t2005 - 0.3, t2005) + 0.7 * P(t, tIf - 0.3, tIf));

  // S1 (frame 1): wet head in the snow, drips + breath fog; claim tag; BUSTED on "cold"
  scene(t, 0, tThis, () => {
    const zoom = lerp(1.15, 1.0, eo(P(t, 0, 1.2)));
    head(400, 1020, zoom * 1.3, t, 1, 1 - P(t, tCant, tCant + 0.3)); drips(400, 1020, zoom * 1.3, t); breath(400 + 240 * zoom, 1080, t);
    tag('CLAIM: WET HAIR = A COLD', 80, 470, eo(P(t, 0, 0.25)));
    stamp('BUSTED', 430, 700, 140, -0.08, t, tCold + 0.1);
    // "only viruses can": a virus drifts in towards the nose
    const vp = eio(P(t, tOnly - 0.2, tVir + 0.5)); virus(lerp(900, 640, vp), lerp(1350, 1060, vp), 46, t, vp > 0 ? 1 : 0);
    label('VIRUS', 640, 1250, lerp(900, 640, vp), lerp(1350, 1060, vp) + 60, 'left', eo(P(t, tVir - 0.1, tVir + 0.2)));
  });
  seriesCard(t, tThis, tFiles + 0.4, 'CASE #019');

  // S2: "Chill still matters" — thermometer dives, frost creeps over the frame
  scene(t, tChill - 0.1, t2005, () => {
    const d = eio(P(t, tChill - 0.1, tMat + 0.4));
    x.save(); x.translate(450, 980);
    x.fillStyle = 'rgba(6,18,44,0.6)'; rr(-50, -380, 100, 640, 50); x.fill(); x.strokeStyle = LINE; x.lineWidth = 5; rr(-50, -380, 100, 640, 50); x.stroke();
    x.beginPath(); x.arc(0, 300, 90, 0, 7); x.fillStyle = COLD; x.fill(); x.stroke();
    const top = lerp(-300, 180, d); x.fillStyle = COLD; rr(-24, top, 48, 300 - top, 24); x.fill();
    for (let k = 0; k < 9; k++) { x.strokeStyle = 'rgba(234,242,255,0.6)'; x.lineWidth = 3; x.beginPath(); x.moveTo(50, -320 + k * 60); x.lineTo(80, -320 + k * 60); x.stroke(); }
    x.restore();
    micro(Math.round(lerp(22, 0, d)) + '°C', 560, 995 + lerp(-300, 180, d), 1, ICE, 52, 'left');
    // frost crystals growing from corners
    x.save(); x.strokeStyle = 'rgba(220,240,255,0.7)'; x.lineWidth = 3; const fr = eo(P(t, tChill, tMat + 0.6)); [[60, 470, 1], [860, 1430, -1]].forEach(([fx, fy, s]) => { for (let k = 0; k < 7; k++) { const q = (k / 7) * Math.PI / 2 * s + (s < 0 ? Math.PI : 0), L = 200 * fr * (0.6 + (k % 3) * 0.2); x.beginPath(); x.moveTo(fx, fy); x.lineTo(fx + Math.cos(q) * L, fy + Math.sin(q) * L); x.stroke(); for (let j = 1; j < 4; j++) { const bx = fx + Math.cos(q) * L * j / 4, by = fy + Math.sin(q) * L * j / 4; x.beginPath(); x.moveTo(bx, by); x.lineTo(bx + Math.cos(q + 0.6) * 30 * fr, by + Math.sin(q + 0.6) * 30 * fr); x.stroke(); } } }); x.restore();
  });

  // S3: 2005 — the ice-water bowl, 90 volunteers, 20-minute timer
  scene(t, t2005 - 0.1, tEmpty, () => {
    const yr = eb(P(t, t2005 - 0.1, t2005 + 0.25)); if (yr > 0) { x.save(); x.translate(450, 520); x.scale(yr, yr); paper(0, 0, 330, 120, -0.03); x.rotate(-0.03); x.font = '84px BC8'; x.fillStyle = INK; x.textAlign = 'center'; x.fillText('2005', 0, 30); x.restore(); }
    const bp = eo(P(t, t90 - 0.4, tSoak)); const lift = (1 - eio(P(t, tSoak - 0.1, tIce))) * 260;
    x.save(); x.translate(0, lift); bowl(270, 1250, t, true, bp); x.restore();
    // 90 little people icons stacking up
    const n = Math.floor(90 * eo(P(t, t90 - 0.1, tSoak + 0.3))); if (n > 0) { x.save(); for (let k = 0; k < n; k++) { const cx = 540 + (k % 10) * 30, cy = 700 + Math.floor(k / 10) * 46; x.fillStyle = k < n ? ICE : '#556'; x.beginPath(); x.arc(cx, cy, 8, 0, 7); x.fill(); rr(cx - 8, cy + 10, 16, 22, 5); x.fill(); } x.restore(); micro(Math.min(90, n + (P(t, t90, tSoak + 0.3) >= 1 ? 1 : 0)) + ' VOLUNTEERS', 675, 1150, 1, ICE, 34); }
    const tm = eo(P(t, tIce - 0.2, tIce + 0.2)); if (tm > 0) { x.save(); x.globalAlpha *= tm; x.translate(675, 1290); x.strokeStyle = LINE; x.lineWidth = 6; x.beginPath(); x.arc(0, 0, 70, 0, 7); x.stroke(); x.strokeStyle = AMB; x.lineWidth = 14; x.beginPath(); x.arc(0, 0, 54, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * P(t, tIce, t29)); x.stroke(); x.font = '38px BC8'; x.fillStyle = LINE; x.textAlign = 'center'; x.fillText('20 MIN', 0, 14); x.restore(); }
    // results: ice group bar
    const ra = eo(P(t, t29 - 0.25, t29 + 0.1)); if (ra > 0) { x.save(); x.globalAlpha *= ra; x.fillStyle = 'rgba(6,18,44,0.82)'; x.fillRect(0, 0, W, 1920); x.restore();
      bowl(250, 1330, t, true, ra * 0.9); bar(205, 960, 300, 0.29 * eio(P(t, t29, tSym + 0.3)), RED, ra); bigText('29%', 250, 620, 110, ra, RED);
      micro('COLD SYMPTOMS · 4–5 DAYS', 450, 1430, ra * eo(P(t, tSym - 0.2, tSym + 0.2)), 'rgba(234,242,255,0.75)', 26);
      sneeze(330, 860, t, tSym, ra); sneeze(200, 760, t, tSym + 0.35, ra); }
  });
  // S4: empty bowls 9% next to it (keeps the 29% visible for the comparison)
  scene(t, tEmpty - 0.15, tRes, () => {
    x.save(); x.fillStyle = 'rgba(6,18,44,0.82)'; x.fillRect(0, 0, W, 1920); x.restore();
    bowl(250, 1330, t, true, 0.9); bar(205, 960, 300, 0.29, RED, 1); bigText('29%', 250, 620, 110, 1, RED);
    const ea = eo(P(t, tEmpty - 0.15, tEmpty + 0.25)); bowl(650, 1330, t, false, ea); bar(605, 960, 300, 0.09 * eio(P(t, t9 - 0.2, t9 + 0.4)), OK, ea); bigText('9%', 650, 620, 110, eo(P(t, t9 - 0.2, t9 + 0.1)), OK);
    micro('ICE WATER', 250, 1430, 1, ICE, 28); micro('EMPTY BOWL', 650, 1430, ea, LINE, 28);
    micro('Cardiff University, 2005', 450, 520, ea, 'rgba(234,242,255,0.6)', 24);
  });

  // S5: nose cross-section — vessels narrow in the chill, sleeping virus wakes and multiplies
  scene(t, tRes - 0.1, tIf, () => {
    const za = eo(P(t, tRes - 0.2, tRes + 0.2));
    x.save(); x.globalAlpha *= za; x.translate(450, 1000);
    x.fillStyle = SKIN; x.beginPath(); x.moveTo(-320, -360); x.quadraticCurveTo(-40, -330, 60, -40); x.quadraticCurveTo(160, 220, 260, 300); x.quadraticCurveTo(120, 380, -20, 330); x.lineTo(-320, 330); x.closePath(); x.fill();
    x.fillStyle = '#7A3E3A'; x.beginPath(); x.moveTo(-260, -250); x.quadraticCurveTo(-40, -220, 30, -10); x.quadraticCurveTo(100, 160, 150, 250); x.quadraticCurveTo(40, 280, -60, 240); x.quadraticCurveTo(-160, 40, -260, -250); x.fill(); // nasal passage
    // blood vessels: thick red, then thin + pale once chilled
    const nar = eio(P(t, tChill2 - 0.2, tWoke)); x.strokeStyle = `rgba(232,69,60,${lerp(1, 0.45, nar)})`; x.lineWidth = lerp(16, 4, nar); x.lineCap = 'round';
    for (let k = 0; k < 4; k++) { x.beginPath(); x.moveTo(-290, -200 + k * 120); x.bezierCurveTo(-200, -150 + k * 120, -150, -230 + k * 120, -60, -170 + k * 110); x.stroke(); }
    x.restore();
    label('BLOOD VESSELS', 600, 1330, 330, 1000, 'left', za * eo(P(t, tChill2 - 0.2, tChill2 + 0.2)));
    micro('NOSE · CROSS-SECTION', 450, 1440, za, 'rgba(234,242,255,0.6)', 22);
    const wake = P(t, tWoke - 0.05, tWoke + 0.15) > 0.5 ? 1 : 0; virus(470, 1050, 40, t * (wake ? 1 : 0.2), za, wake);
    if (!wake) micro('z z', 520, 990, za * (0.5 + 0.5 * Math.sin(t * 6)), LINE, 34);
    const m = P(t, tVir2, tNose + 0.6); [[560, 1150], [400, 1180], [540, 940], [380, 980], [620, 1060]].forEach(([vx, vy], k) => { const s = eb(P(t, tVir2 + k * 0.18, tVir2 + 0.3 + k * 0.18)); if (s > 0) virus(vx, vy, 26 * s, t + k, za, 1); });
    stamp('ALREADY INSIDE', 450, 620, 84, -0.05, t, tNose);
    micro('researchers’ best explanation', 450, 560, za * eo(P(t, tRes, tRes + 0.3)) * (1 - P(t, tNose - 0.2, tNose)), AMB, 28);
  });

  x.restore();
  twoExit(t, tIf, tSend, 'CASE #019');
  // loop: the wet hair drips come back next to the send card
  const la = eo(P(t, tWet2 - 0.3, tWet2)); if (la > 0) { head(700, 600, 0.42, t, la); drips(700, 600, 0.42, t, la); }
  captions(t, phrases);
}
