// CASE #009 — Ostriches bury their heads in the sand?
import fs from 'fs';
import { x, W, LINE, RED, INK, cl, P, eo, eio, eb, lerp, rr, rng, blueprint, buildPhrases, captions, glowLine, stamp, shake, bigText, micro, outro, tag, makeT } from '../lib.mjs';
const words = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url)));
export const DUR = 37.3;
const T = makeT(words), phrases = buildPhrases(words, 5);
const AMB = '#FFD36E', SAND = '#C9A86A', DARK = '#8A6A3A', SKIN = '#E9B9A0', FEA = '#0B1B3A', GRN = '#7CFFB0';

// ---- hero: ostrich in profile facing right. origin = body centre, feet ~ +250. (hx,hy) = head position, so the neck can go anywhere ----
function limb(pts, w, col) { x.lineCap = x.lineJoin = 'round'; for (const [ww, c] of [[w + 7, LINE], [w, col]]) { x.strokeStyle = c; x.lineWidth = ww; x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); x.stroke(); } }
function leg(px, py, a1, a2, col) { const kx = px + Math.sin(a1) * 86, ky = py + Math.cos(a1) * 86, fx = kx + Math.sin(a2) * 112, fy = ky + Math.cos(a2) * 112; limb([[px, py], [kx, ky]], 24, col); limb([[kx, ky], [fx, fy], [fx + 34 * Math.cos(a2), fy - 34 * Math.sin(a2) * 0.6 + 2]], 11, col); }
function head(hx, hy, rot, s = 1) { x.save(); x.translate(hx, hy); x.rotate(rot); x.scale(s, s); x.lineWidth = 3.5 / s; x.strokeStyle = LINE; x.fillStyle = AMB; x.beginPath(); x.moveTo(20, -12); x.quadraticCurveTo(62, -8, 66, 6); x.quadraticCurveTo(50, 14, 18, 13); x.closePath(); x.fill(); x.stroke(); x.beginPath(); x.moveTo(24, 4); x.lineTo(60, 6); x.stroke();
  x.fillStyle = SKIN; x.beginPath(); x.ellipse(4, 0, 30, 22, 0, 0, 7); x.fill(); x.stroke(); x.fillStyle = '#fff'; x.beginPath(); x.arc(10, -6, 10, 0, 7); x.fill(); x.fillStyle = INK; x.beginPath(); x.arc(12, -6, 6.5, 0, 7); x.fill(); x.strokeStyle = INK; x.lineWidth = 2.5 / s; for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(4 + i * 6, -15); x.lineTo(1 + i * 7, -23); x.stroke(); } x.restore(); }
function ostrich(cx, cy, s, o = {}) { const { hx = 175, hy = -255, rot = 0, ph = 0, amp = 0, dir = 1, fold = 0, kick = 0, a = 1, noHead = false } = o; if (a <= 0) return;
  x.save(); x.globalAlpha *= a; x.translate(cx, cy - Math.abs(Math.sin(ph)) * 18 * amp); x.scale(s * dir, s);
  if (fold < 0.95) { x.save(); x.scale(1, 1 - fold); const g = q => { const u = Math.sin(ph + q); return [u * 0.85 * amp + 0.12, u * 0.85 * amp - 0.12 - amp * (0.5 + 0.5 * Math.cos(ph + q)) * 1.1]; }; leg(-10, 56, ...g(3.14), '#B98874'); if (kick > 0) leg(24, 50, lerp(0.12, 1.45, kick), lerp(-0.12, 1.62, kick), SKIN); else leg(22, 56, ...g(0), SKIN); x.restore(); }
  // tail plumes
  x.save(); x.shadowColor = 'rgba(160,210,255,0.5)'; x.shadowBlur = 10; x.fillStyle = '#F4F6FA'; x.strokeStyle = LINE; x.lineWidth = 3; for (let i = 0; i < 5; i++) { x.save(); x.translate(-108, -26 + i * 9); x.rotate(-0.75 + i * 0.3 + Math.sin(ph * 2 + i) * 0.06); x.beginPath(); x.ellipse(-34, 0, 42, 15, 0, 0, 7); x.fill(); x.strokeStyle = '#A9B9D6'; x.stroke(); x.restore(); } x.restore();
  // neck
  const bx = 92, by = -20, dn = hy > by; const nk = () => { x.beginPath(); x.moveTo(bx - 14, by + 4); x.bezierCurveTo(bx + 84, by + (dn ? -46 * (1 - fold) : 22), hx - (dn ? 4 + 90 * fold : 46), hy + (dn ? -130 * (1 - fold) : 120), hx, hy); };
  x.lineCap = 'round'; x.strokeStyle = LINE; x.lineWidth = 35; nk(); x.stroke(); x.strokeStyle = SKIN; x.lineWidth = 27; nk(); x.stroke(); if (!noHead) head(hx, hy, rot);
  // body + scalloped feathers + white wing tips
  x.fillStyle = FEA; x.strokeStyle = LINE; x.lineWidth = 4; x.beginPath(); x.moveTo(112, -22); x.bezierCurveTo(92, -86, -40, -108, -112, -44); x.bezierCurveTo(-150, -6, -112, 64, -40, 74); x.bezierCurveTo(40, 88, 124, 50, 112, -22); x.closePath(); x.fill(); x.stroke();
  x.strokeStyle = 'rgba(234,242,255,0.42)'; x.lineWidth = 3; for (let r = 0; r < 3; r++) for (let i = 0; i < 5; i++) { x.beginPath(); x.arc(52 - i * 34 - r * 10, -46 + r * 30, 17, 0.2, 2.9); x.stroke(); }
  x.fillStyle = '#F4F6FA'; for (let i = 0; i < 4; i++) { x.save(); x.translate(-66 + i * 26, 46 - i * 2); x.rotate(0.5); x.beginPath(); x.ellipse(0, 0, 25, 10, 0, 0, 7); x.fill(); x.restore(); }
  x.restore(); }
function egg(cx, cy, r, rot = 0, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= cl(a); x.translate(cx, cy); x.rotate(rot); x.fillStyle = '#F5E9CC'; x.strokeStyle = '#fff'; x.lineWidth = Math.max(2, r * 0.035); x.beginPath(); x.ellipse(0, 0, r * 1.18, r, 0, 0, 7); x.fill(); x.stroke(); const q = rng(31); x.fillStyle = 'rgba(140,105,50,0.5)'; for (let i = 0; i < 26; i++) { const g = q() * 6.28, d = Math.sqrt(q()) * 0.86; x.beginPath(); x.arc(Math.cos(g) * d * r * 1.15, Math.sin(g) * d * r, r * 0.03, 0, 7); x.fill(); } x.restore(); }
// lion, profile, facing right
function lion(cx, cy, s, ph = 0, amp = 0, o = {}) { const { dir = 1, rot = 0, a = 1, dizzy = false } = o; if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.rotate(rot); x.scale(s * dir, s); const L = (px, q, c) => { const u = Math.sin(ph + q) * 0.45 * amp; limb([[px, 30], [px + Math.sin(u) * 50, 78], [px + Math.sin(u * 1.3) * 84, 122], [px + Math.sin(u * 1.3) * 84 + 18, 122]], 20, c); };
  L(-100, 1, '#A87830'); L(58, 4, '#A87830'); x.strokeStyle = '#D9A24A'; x.lineWidth = 10; x.lineCap = 'round'; x.beginPath(); x.moveTo(-122, -14); x.bezierCurveTo(-190, -30, -170, 50, -214, 30 + Math.sin(ph) * 10); x.stroke(); x.fillStyle = '#7A3F16'; x.beginPath(); x.arc(-216, 30 + Math.sin(ph) * 10, 15, 0, 7); x.fill();
  x.fillStyle = '#D9A24A'; x.strokeStyle = LINE; x.lineWidth = 4; x.beginPath(); x.moveTo(-124, -24); x.bezierCurveTo(-60, -58, 40, -40, 96, -50); x.lineTo(96, 48); x.bezierCurveTo(30, 50, -50, 26, -110, 46); x.bezierCurveTo(-142, 30, -140, -8, -124, -24); x.closePath(); x.fill(); x.stroke(); L(-82, 3, '#D9A24A'); L(80, 0, '#D9A24A');
  x.fillStyle = '#7A3F16'; x.beginPath(); for (let i = 0; i <= 26; i++) { const g = i / 26 * 6.283, r = i % 2 ? 78 : 62; x.lineTo(112 + Math.cos(g) * r, -40 + Math.sin(g) * r); } x.closePath(); x.fill(); x.stroke(); x.fillStyle = '#E8B660'; x.beginPath(); x.ellipse(128, -40, 42, 40, 0, 0, 7); x.fill(); x.stroke(); x.beginPath(); x.ellipse(164, -24, 25, 18, 0, 0, 7); x.fill(); x.stroke(); x.fillStyle = INK; x.beginPath(); x.ellipse(184, -31, 8, 6, 0, 0, 7); x.fill();
  if (dizzy) { x.strokeStyle = INK; x.lineWidth = 5; x.beginPath(); x.moveTo(132, -60); x.lineTo(148, -44); x.moveTo(148, -60); x.lineTo(132, -44); x.stroke(); } else { x.beginPath(); x.arc(142, -50, 6, 0, 7); x.fill(); } x.restore(); }
function ground(y, a = 1, x1 = W) { x.save(); x.globalAlpha *= a; const g = x.createLinearGradient(0, y, 0, y + 200); g.addColorStop(0, 'rgba(201,168,106,0.55)'); g.addColorStop(1, 'rgba(201,168,106,0)'); x.fillStyle = g; x.fillRect(0, y, x1, 200); glowLine(() => { x.beginPath(); x.moveTo(0, y); x.lineTo(x1, y); x.stroke(); }, 4, '#F1DDB0'); const r = rng(5); x.fillStyle = 'rgba(255,240,205,0.5)'; for (let i = 0; i < 70; i++) x.fillRect(r() * x1, y + 10 + r() * 120, 4, 3); x.restore(); }
function scene(t, a0, a1, fn) { if (t < a0 - 0.2 || t > a1 + 0.2) return; x.save(); x.globalAlpha = (a0 <= 0 ? 1 : P(t, a0 - 0.2, a0 + 0.15)) * (1 - P(t, a1 - 0.15, a1 + 0.15)); fn(); x.restore(); }
const bowl = (cx, y, w, d) => { x.moveTo(cx - w, y); x.bezierCurveTo(cx - w * 0.7, y + d * 1.3, cx + w * 0.7, y + d * 1.3, cx + w, y); };
function sideNest(cx, y, w, d, eggs) { x.save(); x.fillStyle = '#0A2450'; x.beginPath(); bowl(cx, y, w, d); x.closePath(); x.fill(); glowLine(() => { x.beginPath(); bowl(cx, y, w, d); x.stroke(); }, 5, '#F1DDB0'); x.restore(); eggs(); }

export function frame(t) {
  blueprint(t, 'CASE #009');
  const tHeads = T('heads'), tYou = T("you're"), tPar = T('parenting'), tThe = T('the'), tSh = T('shallow'), tH2 = T('heads', 2), tDown = T('down'), tGot = T("they've"), tTurn = T('turn'), tPound = T('three-pound'), tSev = T('several'), tDay = T('day'), tFrom = T('from'), tSwear = T('swear'), tBur = T('buried'), tIf = T('if'), tLion = T('lion'), tDrop = T('drop'), tFlat = T('flat'), tNecks = T('necks'), tThey = T('also') - 0.38, tSpr = T('sprint'), t70 = T('seventy'), tHour = T('hour'), tOr = T('or'), tKick = T('kick'), tThat = T('that', 2), tKill = T('kill'), tL2 = T('lion', 2), tF = T('follow');
  x.save(); shake(t, [tHeads + 0.1, tKick + 0.12, tL2 + 0.08], 14);

  // S1: classic head-in-sand pose from frame 1, then the sand is cut away and the head is busy with eggs
  scene(t, 0, tThe, () => {
    const cut = eio(P(t, tYou - 0.1, tPar + 0.15)), bob = Math.sin(t * 5) * 5;
    ground(1050);
    if (cut > 0) { x.save(); x.beginPath(); x.rect(0, 1000, W, 20 + 260 * cut); x.clip(); sideNest(600, 1050, 210, 150, () => { [[500, 1102], [570, 1122], [702, 1104], [640, 1126]].forEach(([ex, ey], i) => egg(ex, ey, 34, i * 0.9 + (i === 1 ? Math.sin(t * 5) * 0.35 : 0))); }); x.restore(); }
    x.save(); if (cut < 1) { x.beginPath(); x.rect(0, 0, W, 1050 + cut * 260); x.clip(); } ostrich(360, 800, 1.0, { hx: 240, hy: 268 + bob, rot: 1.9 }); x.restore();
    if (cut < 0.5) { x.save(); x.globalAlpha *= 1 - cut * 2; x.fillStyle = SAND; x.strokeStyle = '#F1DDB0'; x.lineWidth = 4; x.beginPath(); x.moveTo(510, 1054); x.quadraticCurveTo(600, 1000, 690, 1054); x.closePath(); x.fill(); x.stroke(); x.restore(); }
    tag('CLAIM: HEAD IN THE SAND', 110, 1330, eo(P(t, 0.1, 0.4))); stamp('BUSTED', 660, 1390, 104, -0.06, t, tHeads + 0.08);
  });

  // S2: nest from straight above, then a head comes down into it
  scene(t, tThe, tGot, () => {
    const cx = 450, cy = 960, k = eo(P(t, tThe - 0.1, tSh)); x.save(); x.translate(cx, cy); x.scale(k, k);
    const g = x.createRadialGradient(0, 0, 40, 0, 0, 350); g.addColorStop(0, '#5E4522'); g.addColorStop(0.72, '#9A7840'); g.addColorStop(0.86, '#D9BC82'); g.addColorStop(1, 'rgba(201,168,106,0)'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, 350, 0, 7); x.fill(); x.strokeStyle = 'rgba(255,240,205,0.45)'; x.lineWidth = 4; for (let i = 0; i < 30; i++) { const q = i / 30 * 6.283; x.beginPath(); x.moveTo(Math.cos(q) * 262, Math.sin(q) * 262); x.lineTo(Math.cos(q + 0.1) * (305 + i % 3 * 12), Math.sin(q + 0.1) * (305 + i % 3 * 12)); x.stroke(); } x.restore();
    let n = 0; [[0, 1], [88, 6], [172, 12]].forEach(([r, c]) => { for (let i = 0; i < c; i++, n++) { const q = i / c * 6.283 + r, p = P(t, tSh - 0.3 + n * 0.05, tSh - 0.1 + n * 0.05); if (p > 0) egg(cx + Math.cos(q) * r, cy + Math.sin(q) * r, 37 * eb(p), q + n, 1); } });
    bigText('ONE NEST. NO BURIED HEAD.', 450, 1400, 66, eo(P(t, tH2, tH2 + 0.3)) , AMB); if (t < tH2) micro('SCRAPED INTO THE DIRT, SEEN FROM ABOVE', 450, 1395, eo(P(t, tSh, tSh + 0.3)), LINE, 28);
    const d = eio(P(t, tH2 - 0.1, tDown + 0.25)); if (d > 0) { const hy = lerp(330, 850, d) + Math.sin(t * 7) * 8 * d; x.save(); x.beginPath(); x.rect(0, 470, W, 1000); x.clip(); x.lineCap = 'round'; for (const [w, c] of [[78, LINE], [66, SKIN]]) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.moveTo(610, 440); x.quadraticCurveTo(600, hy - 150, 500, hy); x.stroke(); } head(500, hy, 1.9, 2.1); x.restore(); }
  });

  // S3: beak rolls one giant egg; weight; day dial
  scene(t, tGot, tFrom, () => {
    const roll = eio(P(t, tTurn - 0.2, tTurn + 0.5)) + eio(P(t, tSev, tSev + 0.4)) + eio(P(t, tDay - 0.1, tDay + 0.3)); ground(1130);
    egg(330 , 960, 168, roll * 1.5708 * 2 + 0.0, 1);
    x.save(); const ny = 760 + Math.sin(t * 6) * 12; x.lineCap = 'round'; for (const [w, c] of [[70, LINE], [58, SKIN]]) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.moveTo(1140, 560); x.quadraticCurveTo(800, 560, 610, ny); x.stroke(); } x.translate(610, ny); x.scale(-1, 1); head(0, 0, 0.55, 1.9); x.restore();
    x.save(); x.strokeStyle = AMB; x.lineWidth = 9; x.lineCap = 'round'; x.globalAlpha *= P(t, tTurn, tTurn + 0.2); x.beginPath(); x.arc(330, 960, 232, 2.5, 4.1); x.stroke(); x.translate(330 + Math.cos(4.1) * 232, 960 + Math.sin(4.1) * 232); x.rotate(4.1 + 1.57); x.beginPath(); x.moveTo(-26, -22); x.lineTo(4, 0); x.lineTo(-26, 22); x.stroke(); x.restore();
    const w = eb(P(t, tPound - 0.05, tPound + 0.25)); if (w > 0) { x.save(); x.translate(330, 1270); x.scale(w, w); bigText('3 POUNDS', 0, 0, 120, 1, AMB); micro('ABOUT 1.4 KG EACH', 0, 48, 1, LINE, 28); x.restore(); }
    const c = P(t, tSev - 0.15, tSev + 0.1); if (c > 0) { x.save(); x.globalAlpha *= c; x.translate(710, 1040); x.fillStyle = 'rgba(10,36,80,0.9)'; x.strokeStyle = LINE; x.lineWidth = 5; x.beginPath(); x.arc(0, 0, 112, 0, 7); x.fill(); x.stroke(); const p = P(t, tSev, tDay + 0.3); for (let i = 0; i < 5; i++) if (p > i / 5) { const q = -1.57 + i / 5 * 6.283; x.fillStyle = AMB; x.beginPath(); x.arc(Math.cos(q) * 86, Math.sin(q) * 86, 13, 0, 7); x.fill(); } x.rotate(p * 6.283); x.lineWidth = 8; x.lineCap = 'round'; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -60); x.stroke(); x.restore(); micro('24 HOURS', 710, 1200, c, LINE, 28); }
  });

  // S4: binocular view. Far away the nest lip hides the head; then the lens zooms in
  scene(t, tFrom, tIf, () => {
    const z = eio(P(t, tBur + 0.25, tBur + 0.75)), s = lerp(0.42, 0.74, z), gy = lerp(1010, 985, z);
    x.save(); x.beginPath(); x.arc(310, 930, 235, 0, 7); x.arc(600, 930, 235, 0, 7); x.fillStyle = '#2C6CC4'; x.fill(); x.clip(); x.fillStyle = '#F7C873'; x.beginPath(); x.arc(660, 790, 52, 0, 7); x.fill();
    x.fillStyle = 'rgba(12,33,72,0.55)'; x.beginPath(); x.moveTo(60, gy); x.lineTo(180, gy - 60); x.lineTo(420, gy - 84); x.lineTo(560, gy - 30); x.lineTo(860, gy); x.fill(); x.fillStyle = SAND; x.fillRect(0, gy, W, 400);
    const ox = lerp(430, 350, z), oy = gy - 246 * s; if (z > 0) { x.save(); x.globalAlpha *= z; sideNest(ox + 240 * s, gy, 170, 110, () => { egg(ox + 240 * s - 66, gy + 42, 28, 1); egg(ox + 240 * s + 66, gy + 42, 28, 2); egg(ox + 240 * s, gy + 62, 28, t * 2); }); x.restore(); }
    x.save(); x.beginPath(); x.rect(0, 0, W, gy + 200 * z); x.clip(); ostrich(ox, oy, s, { hx: 240, hy: 280 + Math.sin(t * 5) * 5, rot: 1.9 }); x.restore(); x.restore();
    x.save(); x.strokeStyle = LINE; x.lineWidth = 12; x.beginPath(); x.arc(310, 930, 235, 0.905, 5.378); x.stroke(); x.beginPath(); x.arc(600, 930, 235, 4.047, 8.519); x.stroke(); x.restore();
    if (z < 0.5) { bigText('FROM FAR AWAY', 455, 610, 92, eo(P(t, tFrom, tFrom + 0.3)) * (1 - z * 2)); bigText('HEAD: GONE?', 455, 1300, 110, eo(P(t, tSwear, tSwear + 0.2)) * (1 - z * 2), '#FF8A80'); } else { bigText('UP CLOSE', 455, 610, 92, z * 2 - 1); bigText('HEAD: ON EGG DUTY', 455, 1300, 100, z * 2 - 1, GRN); }
  });

  // S5: lion walks in, ostrich drops, neck flattens along the ground
  scene(t, tIf, tThey, () => {
    const d = eio(P(t, tDrop - 0.05, tFlat + 0.15)), n = eio(P(t, tNecks - 0.1, tNecks + 0.65)), gy = 1150; ground(gy);
    x.save(); x.fillStyle = 'rgba(12,33,72,0.6)'; [[110, 70]].forEach(([bx, r]) => { for (let i = 0; i < 4; i++) { x.beginPath(); x.arc(bx + i * r * 0.7, gy - r * 0.5, r * 0.7, Math.PI, 0); x.fill(); } }); x.restore();
    const lx = lerp(-200, 190, eo(P(t, tLion - 0.5, tLion + 0.5))); lion(lx, gy - 92, 0.72, t * 5, t < tLion + 0.5 ? 1 : 0.1);
    ostrich(530, lerp(gy - 252 * 0.82, gy - 60, d), 0.82, { hx: lerp(lerp(175, 235, d), 275, n), hy: lerp(lerp(-255, -105, d), 46, n), rot: lerp(0, 0.06, n), fold: d });
    if (n > 0) { x.save(); x.globalAlpha *= n * 0.95; x.strokeStyle = AMB; x.setLineDash([16, 12]); x.lineWidth = 5; x.beginPath(); x.moveTo(415, gy - 6); x.bezierCurveTo(430, gy - 190, 620, gy - 190, 660, gy - 60); x.lineTo(820, gy - 40); x.stroke(); x.restore(); }
    bigText('CAN\'T ESCAPE?', 450, 640, 100, eo(P(t, tIf, tIf + 0.3)) * (1 - d)); bigText('DROP FLAT', 450, 640, 130, d * (1 - n), AMB); bigText('LOOK LIKE A MOUND', 450, 640, 100, n, GRN); micro('PALE NECK BLENDS WITH THE SOIL', 450, 1340, n, LINE, 30);
  });

  // S6: sprint
  scene(t, tThey, tOr, () => {
    const gy = 1180, v = eio(P(t, tSpr - 0.1, t70 + 0.5)); ground(gy); x.save(); x.strokeStyle = 'rgba(234,242,255,0.55)'; x.lineWidth = 5; x.lineCap = 'round'; const r = rng(12); for (let i = 0; i < 16; i++) { const y = 700 + r() * 460, l = 80 + r() * 190, sx = W - ((t * (900 + r() * 900) + r() * 1500) % 1500); x.globalAlpha = v * 0.6 * (1 - P(t, tOr - 0.15, tOr + 0.15)); x.beginPath(); x.moveTo(sx, y); x.lineTo(sx + l, y); x.stroke(); } x.restore();
    x.save(); for (let i = 0; i < 7; i++) { const u = (t * 2.2 + i / 7) % 1; x.globalAlpha = (1 - u) * 0.4 * v * (1 - P(t, tOr - 0.15, tOr + 0.15)); x.fillStyle = '#E9D5A5'; x.beginPath(); x.arc(330 - u * 270, gy - 8 - u * 40 * (i % 3), 12 + u * 30, 0, 7); x.fill(); } x.restore();
    ostrich(lerp(250, 420, v), gy - 232, 0.95, { ph: t * 13, amp: 0.95, hx: 215, hy: -215 + Math.sin(t * 26) * 6 });
    bigText(String(Math.round(70 * v)), 360, 655, 210, 1, AMB); bigText('KM/H', 580, 655, 90, 1); micro('SHORT SPRINTS, ABOUT 43 MPH', 450, 1340, eo(P(t, tHour - 0.3, tHour)), LINE, 30);
  });

  // S7: kick. Ostriches kick forward
  scene(t, tOr, tF, () => {
    const gy = 1180, k = t < tKick ? -0.0 : eo(P(t, tKick, tKick + 0.14)) * (1 - 0.75 * eio(P(t, tKick + 0.7, tKick + 1.2))), f = eo(P(t, tKick + 0.1, tKick + 0.9)); ground(gy);
    lion(lerp(lerp(900, 700, eo(P(t, tOr - 0.1, tKick))), 735, f), gy - 106 - Math.sin(f * Math.PI) * 150 + f * 34, 0.82, t * 6, f > 0 ? 0 : 0.8, { dir: -1, rot: f * 3.14, dizzy: f > 0.1 });
    ostrich(250, gy - 244, 0.98, { kick: k, hx: 130, hy: -265, rot: -0.1 });
    const b = P(t, tKick + 0.06, tKick + 0.4); if (b > 0 && b < 1) { x.save(); x.translate(500, gy - 200); x.scale(0.5 + b, 0.5 + b); x.globalAlpha *= 1 - b; x.fillStyle = AMB; x.beginPath(); for (let i = 0; i < 20; i++) { const q = i / 20 * 6.283, r = i % 2 ? 150 : 62; x.lineTo(Math.cos(q) * r, Math.sin(q) * r); } x.fill(); x.restore(); }
    stamp('CAN KILL A LION', 450, 1370, 118, -0.04, t, tL2); if (t < tL2) bigText('OR KICK', 450, 1360, 130, eo(P(t, tOr, tOr + 0.25)), AMB);
  });

  x.restore();
  if (t > tF - 0.2) { x.save(); x.translate(-90, 0); outro(t, tF - 0.1, 'CASE #010'); x.restore(); const a = eo(P(t, tF + 0.4, tF + 0.8)); if (a > 0) { x.save(); x.globalAlpha = a; sideNest(570, 790, 130, 80, () => [[510, 815], [570, 830], [630, 815]].forEach(([ex, ey], i) => egg(ex, ey, 22, i === 1 ? t * 1.5 : i))); ostrich(430, 652, 0.56, { hx: 245, hy: 255 + Math.sin(t * 6) * 8, rot: 1.9 }); x.restore(); } }
  captions(t, phrases);
}
