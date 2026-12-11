// CASE #015 — You lose most of your body heat through your head?
import fs from 'fs';
import { x, W, LINE, RED, INK, cl, P, eo, eio, eb, lerp, rr, rng, blueprint, buildPhrases, captions, glowLine, stamp, shake, bigText, micro, tag, makeT, paper, label, seriesCard, twoExit } from '../lib.mjs';
const words = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url)));
export const DUR = 34.5;
const T = makeT(words), phrases = buildPhrases(words, 4);
const AMB = '#FFD36E', OK = '#7CFFB0', ICE = '#9EDBFF', OLIVE = '#5E6B3A';
function scene(t, a0, a1, fn) { if (t < a0 - 0.2 || t > a1 + 0.2) return; x.save(); x.globalAlpha = (a0 <= 0 ? 1 : P(t, a0 - 0.2, a0 + 0.15)) * (1 - P(t, a1 - 0.15, a1 + 0.15)); fn(); x.restore(); }

// thermal-camera palette 0 (cold) .. 1 (hot)
const STOPS = [[0, [20, 24, 90]], [0.25, [70, 40, 160]], [0.45, [190, 40, 140]], [0.65, [240, 80, 50]], [0.82, [255, 170, 40]], [1, [255, 245, 170]]];
function therm(v) { v = cl(v); for (let i = 1; i < STOPS.length; i++) if (v <= STOPS[i][0]) { const [a, ca] = STOPS[i - 1], [b, cb] = STOPS[i]; const p = (v - a) / (b - a); return `rgb(${ca.map((c, k) => Math.round(lerp(c, cb[k], p))).join(',')})`; } return 'rgb(255,245,170)'; }

// ---- hero: a standing person, front view. mode: 'arctic' (puffy suit, bare head) | 'swim' | 'plain'. heat(part) -> 0..1 or null for line colours ----
function person(cx, cy, s, mode, o = {}) { const { a = 1, heat = null, t = 0 } = o; if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s); x.lineJoin = x.lineCap = 'round';
  const fill = (part, def) => heat ? therm(heat(part)) : def; x.strokeStyle = LINE; x.lineWidth = 5; x.shadowColor = 'rgba(160,210,255,0.45)';
  const blob = (pts, part, def) => { x.fillStyle = fill(part, def); x.beginPath(); x.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) { const [px, py] = pts[i], [qx, qy] = pts[(i + 1) % pts.length]; x.quadraticCurveTo(px, py, (px + qx) / 2, (py + qy) / 2); } x.closePath(); x.shadowBlur = 12; x.fill(); x.shadowBlur = 0; x.stroke(); };
  if (mode === 'arctic') {
    blob([[-70, 380], [-80, 240], [-60, 200], [-10, 200], [-10, 380], [-40, 400]], 'legs', '#3C5E8C'); blob([[70, 380], [80, 240], [60, 200], [10, 200], [10, 380], [40, 400]], 'legs', '#3C5E8C');
    blob([[-150, 160], [-175, 40], [-150, -90], [-120, -110], [-95, -60], [-110, 60], [-105, 160], [-128, 185]], 'arms', '#4A74A8'); blob([[150, 160], [175, 40], [150, -90], [120, -110], [95, -60], [110, 60], [105, 160], [128, 185]], 'arms', '#4A74A8');
    blob([[-115, 230], [-130, 60], [-120, -90], [-60, -130], [60, -130], [120, -90], [130, 60], [115, 230], [0, 250]], 'body', '#4A74A8');
    if (!heat) { x.strokeStyle = 'rgba(234,242,255,0.35)'; x.lineWidth = 3; for (let k = 0; k < 4; k++) { x.beginPath(); x.moveTo(-112, -40 + k * 60); x.quadraticCurveTo(0, -20 + k * 60, 112, -40 + k * 60); x.stroke(); } x.strokeStyle = LINE; x.lineWidth = 5; }
    // fur-lined collar, hood down
    blob([[-80, -125], [-40, -160], [40, -160], [80, -125], [40, -110], [-40, -110]], 'collar', '#E9DCBE');
    blob([[-120, 175], [-140, 200], [-118, 222], [-96, 200]], 'hands', '#2A2F3A'); blob([[120, 175], [140, 200], [118, 222], [96, 200]], 'hands', '#2A2F3A');
  } else {
    // bare limbs + swimsuit / tee
    blob([[-55, 380], [-60, 230], [-45, 160], [-12, 160], [-14, 380], [-30, 396]], 'legs', '#E7B48E'); blob([[55, 380], [60, 230], [45, 160], [12, 160], [14, 380], [30, 396]], 'legs', '#E7B48E');
    blob([[-130, 120], [-130, 0], [-105, -100], [-85, -100], [-95, 0], [-100, 120], [-115, 140]], 'arms', '#E7B48E'); blob([[130, 120], [130, 0], [105, -100], [85, -100], [95, 0], [100, 120], [115, 140]], 'arms', '#E7B48E');
    blob([[-80, 170], [-85, 40], [-100, -90], [-40, -125], [40, -125], [100, -90], [85, 40], [80, 170], [0, 180]], 'body', mode === 'swim' ? '#E7B48E' : '#E8453C');
    if (mode === 'swim') blob([[-82, 120], [82, 120], [78, 185], [20, 200], [0, 180], [-20, 200], [-78, 185]], 'suit', '#2F6BFF');
  }
  // neck + head (always bare)
  blob([[-24, -170], [24, -170], [26, -120], [-26, -120]], 'head', '#E7B48E');
  x.fillStyle = fill('head', '#E7B48E'); x.beginPath(); x.ellipse(0, -235, 62, 74, 0, 0, 7); x.shadowBlur = 14; x.fill(); x.shadowBlur = 0; x.stroke();
  if (!heat) { x.fillStyle = '#3A2A1E'; x.beginPath(); x.ellipse(0, -282, 60, 30, 0, Math.PI, 0); x.fill(); x.fillStyle = '#1B1410'; x.beginPath(); x.arc(-22, -238, 6, 0, 7); x.arc(22, -238, 6, 0, 7); x.fill(); x.strokeStyle = '#7A4A32'; x.lineWidth = 4; x.beginPath(); x.moveTo(-14, -202); x.quadraticCurveTo(0, -212 + Math.sin(t * 2) * 2, 14, -202); x.stroke(); }
  x.restore(); }
// wavy heat lines leaving a point, upward/outward
function heatWaves(px, py, n, len, ang, a, t, col = '#FF9A4D', spread = 0.5) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.strokeStyle = col; x.lineCap = 'round'; x.shadowColor = col; x.shadowBlur = 14;
  for (let i = 0; i < n; i++) { const q = ang + (n > 1 ? (i / (n - 1) - 0.5) * spread * 2 : 0); const ph = (t * 1.4 + i * 0.37) % 1; x.lineWidth = 7 * (1 - ph * 0.6); x.globalAlpha = a * (1 - ph) * 0.9;
    x.beginPath(); for (let k = 0; k <= 20; k++) { const d = ph * len * 0.5 + k / 20 * len * 0.5, w = Math.sin(k * 0.9 + t * 6 + i) * 10; const qx = px + Math.cos(q) * d - Math.sin(q) * w, qy = py + Math.sin(q) * d + Math.cos(q) * w; k ? x.lineTo(qx, qy) : x.moveTo(qx, qy); } x.stroke(); }
  x.restore(); }
function snow(t, a) { if (a <= 0) return; x.save(); x.globalAlpha *= a * 0.8; x.fillStyle = '#fff'; const r = rng(11); for (let i = 0; i < 70; i++) { const sx = 60 + r() * 800, sp = 60 + r() * 80, sy = 500 + ((r() * 950 + t * sp) % 950), sz = 2 + r() * 4; x.beginPath(); x.arc(sx + Math.sin(t + i) * 10, sy, sz, 0, 7); x.fill(); } x.restore(); }
function legend(cx, cy, a) { if (a <= 0) return; x.save(); x.globalAlpha *= a; for (let i = 0; i < 300; i += 3) { x.fillStyle = therm(1 - i / 300); x.fillRect(cx, cy + i, 26, 3); } x.strokeStyle = LINE; x.lineWidth = 2; x.strokeRect(cx, cy, 26, 300); micro('HOT', cx + 13, cy - 14, 1, LINE, 20); micro('COLD', cx + 13, cy + 330, 1, LINE, 20); x.restore(); }

export function frame(t) {
  blueprint(t, 'CASE #015');
  const tHeat = T('heat'), tThis = T('this'), tFiles = T('files'), tA = T('a'), tArmy = T('army'), tManual = T('manual'), t40 = T('40'), t45 = T('45', 2), tPct = T('percent'),
    tBlame = T('blame'), tTest = T('test'), tPeople = T('people'), tCold = T('cold'), tArctic = T('arctic'), tSuits = T('suits'), tHats = T('hats'), tHeads = T('heads'), tLost = T('lost'), tMost = T('most'),
    tBare = T('bare'), tLeaks = T('leaks'), tIn3 = T('in', 3), tSwim = T('swimsuits'), tExperts = T('experts'), t10 = T('10'), tMost2 = T('most', 2), tHeads3 = T('heads', 3), tSpecial = T('special'),
    tIf = T('if'), tSend = T('send'), tHead2 = T('head', 2);
  x.save(); shake(t, [tHeat + 0.05, tTest + 0.05], 12);

  // S1: the claim. a person with a huge heat plume from the head, "45%"; busted
  scene(t, 0, tThis, () => {
    const pa = eo(P(t, 0, 0.35)); person(450, 1050, 0.95, 'plain', { a: pa, t });
    const pl = eo(P(t, 0.2, 0.9)) * (1 - 0.75 * eio(P(t, tHeat + 0.1, tHeat + 0.6)));
    heatWaves(450, 770, 7, 260 * pl, -Math.PI / 2, pl, t, '#FF8A3D', 0.45);
    bigText('45%', 450, 680, 150, eo(P(t, T('45') - 0.2, T('45') + 0.15)), AMB);
    micro('OF YOUR HEAT, OUT THE TOP?', 450, 730, eo(P(t, T('45'), T('45') + 0.3)), LINE, 26);
    tag('CLAIM: MOST HEAT LEAVES THROUGH YOUR HEAD', 70, 470, eo(P(t, 0.1, 0.4)));
    stamp('BUSTED', 450, 1120, 130, -0.08, t, tHeat);
  });
  seriesCard(t, tThis, tFiles + 0.35, 'CASE #015');

  // S2: the US Army survival manual said 40-45%
  scene(t, tA, tBlame, () => {
    const ba = eo(P(t, tA - 0.1, tArmy)); if (ba > 0) { x.save(); x.globalAlpha *= ba; x.translate(450, 900 + (1 - ba) * 200); x.rotate(-0.05);
      x.shadowColor = 'rgba(0,10,30,0.55)'; x.shadowBlur = 40; x.shadowOffsetY = 16; x.fillStyle = OLIVE; rr(-210, -280, 420, 560, 10); x.fill(); x.shadowBlur = 0; x.shadowOffsetY = 0;
      x.fillStyle = '#4C5730'; x.fillRect(-210, -280, 36, 560); x.strokeStyle = '#C9C08A'; x.lineWidth = 3; x.strokeRect(-150, -230, 320, 300);
      x.textAlign = 'center'; x.fillStyle = '#E8E0B0'; x.font = '30px CPB'; x.fillText('U.S. ARMY', 10, -170); x.font = '64px BC8'; x.fillText('SURVIVAL', 10, -90); x.font = '44px BC8'; x.fillText('MANUAL', 10, -36); x.font = '22px CP'; x.fillText('FIELD EDITION', 10, 30);
      // a simple compass-rose emblem
      x.strokeStyle = '#E8E0B0'; x.lineWidth = 3; x.beginPath(); x.arc(10, 170, 54, 0, 7); x.stroke(); x.beginPath(); x.moveTo(10, 110); x.lineTo(22, 170); x.lineTo(10, 230); x.lineTo(-2, 170); x.closePath(); x.stroke();
      x.restore(); }
    // sticky note with the number
    const na = eb(P(t, t40 - 0.15, t40 + 0.2)); if (na > 0) { x.save(); x.translate(610, 1150); x.rotate(0.08); x.scale(na, na); x.fillStyle = '#FFE27A'; x.shadowColor = 'rgba(0,10,30,0.5)'; x.shadowBlur = 20; x.fillRect(-170, -120, 340, 240); x.shadowBlur = 0;
      x.textAlign = 'center'; x.fillStyle = INK; x.font = '96px BC8'; x.fillText(t > t45 - 0.1 ? '40–45%' : '40%', 0, 10); x.font = '26px CPB'; x.fillText('OF BODY HEAT', 0, 56); x.fillText('VIA YOUR HEAD', 0, 90); x.restore(); }
    micro('AS QUOTED BY NPR AND LIVE SCIENCE', 450, 1420, eo(P(t, tPct - 0.2, tPct + 0.2)), 'rgba(234,242,255,0.7)', 22);
  });

  // S3: blame the test — a test file under a magnifier
  scene(t, tBlame, tPeople, () => {
    const pa = eo(P(t, tBlame - 0.2, tBlame + 0.2)); paper(450, 930, 620, 520, 0.03, pa);
    x.save(); x.globalAlpha *= pa; x.translate(450, 930); x.rotate(0.03); x.textAlign = 'left'; x.fillStyle = INK;
    x.font = '26px CPB'; x.fillStyle = '#8A2A22'; x.fillText('EXHIBIT A', -260, -190); x.font = '56px BC8'; x.fillStyle = INK; x.fillText('OLD MILITARY', -260, -120); x.fillText('COLD TEST', -260, -60);
    x.font = '28px CP'; x.fillStyle = '#3A4256'; ['subjects: in the cold', 'measured: heat lost', 'result: heads lost most'].forEach((l, i) => x.fillText(l, -260, 10 + i * 46));
    x.restore();
    const ma = eo(P(t, tBlame, tTest)); if (ma > 0) { x.save(); x.globalAlpha *= ma; x.translate(lerp(330, 560, ma), lerp(1010, 1060, ma)); x.strokeStyle = LINE; x.lineWidth = 10; x.beginPath(); x.arc(0, 0, 90, 0, 7); x.stroke(); x.lineWidth = 18; x.beginPath(); x.moveTo(64, 64); x.lineTo(140, 140); x.stroke(); x.fillStyle = 'rgba(158,219,255,0.15)'; x.beginPath(); x.arc(0, 0, 86, 0, 7); x.fill(); x.restore(); }
    stamp('SUSPECT', 470, 1300, 96, -0.1, t, tTest);
  });

  // S4: arctic suits, no hats; thermal view; heads lose the most; bare skin leaks
  scene(t, tPeople, tIn3, () => {
    snow(t, eo(P(t, tCold - 0.3, tCold)));
    const th = eio(P(t, tHats + 0.2, tHeads)); const pa = eo(P(t, tPeople - 0.2, tPeople + 0.3));
    const heat = p => p === 'head' ? lerp(0.6, 0.97, th) : p === 'hands' ? 0.12 : p === 'collar' ? 0.2 : lerp(0.35, 0.1, th);
    person(450, 1060, 0.9, 'arctic', { a: pa, t, heat: th > 0 ? heat : null });
    label('ARCTIC SURVIVAL SUIT', 620, 1300, 550, 1150, 'left', eo(P(t, tArctic - 0.1, tSuits)) * (1 - P(t, tHeads - 0.3, tHeads)));
    label('NO HAT', 620, 760, 505, 830, 'left', eo(P(t, tHats - 0.2, tHats + 0.1)));
    legend(790, 880, th * (1 - P(t, tBare - 0.3, tBare)));
    micro('THERMAL VIEW · ILLUSTRATION', 450, 1438, th, 'rgba(234,242,255,0.6)', 20);
    heatWaves(450, 790, 5, 190, -Math.PI / 2, eo(P(t, tHeads, tLost + 0.2)), t, '#FFB347', 0.5);
    bigText('HEADS LOST MOST', 450, 570, 72, eo(P(t, tLost - 0.1, tMost + 0.1)) * (1 - P(t, tBare - 0.2, tBare)), AMB);
    bigText('BARE SKIN LEAKS', 450, 570, 72, eo(P(t, tBare - 0.1, tLeaks)), '#FF9A4D');
  });

  // S5: same test in swimsuits — head is 10% at most
  scene(t, tIn3, tHeads3, () => {
    const pa = eo(P(t, tIn3 - 0.2, tSwim)); const heat = p => p === 'suit' ? 0.4 : p === 'head' ? 0.85 : 0.8;
    person(330, 1060, 0.95, 'swim', { a: pa, t, heat });
    const wa = eo(P(t, tSwim, tExperts)); [[330, 780, -Math.PI / 2, 130], [230, 1000, Math.PI], [430, 1000, 0], [330, 1100, -Math.PI / 2], [290, 1360, Math.PI], [370, 1360, 0]].forEach(([px, py, q, len]) => heatWaves(px, py, 3, len || 190, q, wa, t, '#FF9A4D', 0.4));
    micro('THERMAL VIEW · ILLUSTRATION', 330, 1438, pa, 'rgba(234,242,255,0.6)', 20);
    // stacked bar: share of heat lost
    const ba = eo(P(t, tExperts - 0.2, tExperts + 0.2)); if (ba > 0) { x.save(); x.globalAlpha *= ba; const bx = 640, by = 720, bh = 680, g = eio(P(t, T('heads', 2) - 0.2, t10 + 0.2));
      micro('HEAT LOST', bx + 50, by - 24, 1, LINE, 24); x.fillStyle = 'rgba(234,242,255,0.12)'; rr(bx, by, 100, bh, 10); x.fill();
      x.fillStyle = '#FF9A4D'; rr(bx, by + bh * 0.1, 100, bh * 0.9 * g, 6); x.fill(); x.fillStyle = AMB; rr(bx, by, 100, bh * 0.1 * g, 6); x.fill();
      x.strokeStyle = LINE; x.lineWidth = 3; rr(bx, by, 100, bh, 10); x.stroke();
      micro('HEAD', bx - 14, by + 50, g, AMB, 24, 'right'); micro('EVERYTHING', bx + 50, by + bh * 0.55, g, INK, 22); micro('ELSE', bx + 50, by + bh * 0.55 + 28, g, INK, 22);
      x.restore(); }
    bigText('10% AT MOST', 450, 610, 84, eb(P(t, t10 - 0.1, t10 + 0.25)), AMB);
  });

  // S6: heads aren't special — head, arm, leg tiles glow the same
  scene(t, tHeads3, tIf, () => {
    const parts = ['HEAD', 'ARM', 'LEG']; parts.forEach((p, i) => { const a = eb(P(t, tHeads3 - 0.1 + i * 0.15, tHeads3 + 0.25 + i * 0.15)); if (a <= 0) return; const cx = 190 + i * 260; x.save(); x.translate(cx, 950); x.scale(a, a);
      const g = x.createRadialGradient(0, 0, 10, 0, 0, 110); g.addColorStop(0, therm(0.92)); g.addColorStop(1, therm(0.55)); x.fillStyle = g; x.strokeStyle = LINE; x.lineWidth = 5; x.beginPath();
      if (i === 0) x.ellipse(0, 0, 80, 96, 0, 0, 7); else if (i === 1) { rr(-40, -110, 80, 220, 40); } else { rr(-48, -120, 96, 240, 44); } x.fill(); x.stroke();
      micro(p, 0, 170, 1, LINE, 28); x.restore(); if (i < 2) bigText('=', cx + 130, 975, 80, a, LINE); });
    bigText('NOTHING SPECIAL', 450, 640, 76, eo(P(t, tSpecial - 0.2, tSpecial + 0.1)), AMB);
    micro('ANY BARE SKIN LOSES HEAT', 450, 1260, eo(P(t, tSpecial, tSpecial + 0.3)), LINE, 28);
  });

  x.restore();
  // two-exit close, with the bare head looping back to the hook
  twoExit(t, tIf, tSend, 'CASE #015');
  if (t > tHead2 - 0.5) { const a = eo(P(t, tHead2 - 0.5, tHead2)); person(450, 650, 0.28, 'plain', { a, t }); heatWaves(450, 565, 3, 90, -Math.PI / 2, a, t, '#FF8A3D', 0.4); }
  captions(t, phrases);
}
