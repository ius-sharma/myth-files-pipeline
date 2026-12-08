// CASE #010 — Chameleons change colour to match the background?
import fs from 'fs';
import { x, W, LINE, RED, INK, cl, P, eo, eio, eb, lerp, rr, rng, blueprint, buildPhrases, captions, glowLine, stamp, shake, bigText, micro, outro, tag, makeT } from '../lib.mjs';
const words = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url)));
export const DUR = 40.8;
const T = makeT(words), phrases = buildPhrases(words, 4);
const AMB = '#FFD36E', OK = '#7CFFB0', G = [58, 168, 84], G2 = [128, 214, 120], OR = [240, 122, 36], OR2 = [255, 214, 74], DULL = [104, 112, 92], DULL2 = [134, 140, 118], LEAF = [46, 138, 70];
const mix = (a, b, p) => a.map((v, i) => Math.round(lerp(v, b[i], cl(p)))), rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;

// ---- hero: chameleon in profile facing right on a branch at y=+92. col = skin, band = stripes, hc = head colour ----
function cham(cx, cy, s, t, o = {}) { const { col = G, band = G2, hc = null, dir = 1, a = 1, look = 0, puff = 0, mini = false, mouth = 0 } = o; if (a <= 0) return;
  x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s * dir, s); x.lineJoin = x.lineCap = 'round'; const ed = mini ? 7 : 4;
  // curled tail: spiral
  const tl = () => { x.beginPath(); x.moveTo(-118, 26); x.bezierCurveTo(-190, 40, -236, 70, -232, 122); for (let i = 0; i <= 40; i++) { const q = i / 40 * 9.2, r = 50 * (1 - i / 46); x.lineTo(-182 - Math.cos(q) * r, 122 + Math.sin(q) * r); } };
  x.strokeStyle = LINE; x.lineWidth = 22 + ed; tl(); x.stroke(); x.strokeStyle = rgb(col); x.lineWidth = 21; tl(); x.stroke();
  const limb = (px, kx, fx, c) => { for (const [w, k] of [[21 + ed * 1.6, LINE], [21, c]]) { x.strokeStyle = k; x.lineWidth = w; x.beginPath(); x.moveTo(px, 40); x.lineTo(kx, 62); x.lineTo(fx, 92); x.stroke(); } x.fillStyle = c; x.strokeStyle = LINE; x.lineWidth = ed; x.beginPath(); x.ellipse(fx - 9, 96, 12, 18, 0.3, 0, 7); x.ellipse(fx + 12, 96, 12, 18, -0.3, 0, 7); x.fill(); x.stroke(); };
  const dk = rgb(mix(col, [10, 30, 60], 0.35)); limb(-70, -96, -60, dk); limb(52, 84, 70, dk);
  // body
  const bd = () => { x.beginPath(); x.moveTo(-132, 24); x.bezierCurveTo(-116, -70 - puff * 18, -30, -108 - puff * 26, 40, -84 - puff * 16); x.bezierCurveTo(74, -72, 96, -52, 112, -34); x.lineTo(112, 26); x.bezierCurveTo(80, 60 + puff * 14, 0, 78 + puff * 22, -60, 62 + puff * 12); x.bezierCurveTo(-100, 54, -126, 44, -132, 24); x.closePath(); };
  if (!mini) { x.save(); x.shadowColor = 'rgba(160,210,255,0.55)'; x.shadowBlur = 14; bd(); x.fillStyle = rgb(col); x.fill(); x.restore(); } else { bd(); x.fillStyle = rgb(col); x.fill(); }
  x.save(); bd(); x.clip(); x.strokeStyle = rgb(band, 0.95); x.lineWidth = 19; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(-92 + i * 44, -120); x.quadraticCurveTo(-112 + i * 44, -10, -84 + i * 44, 90); x.stroke(); } if (!mini) { const r = rng(8); x.fillStyle = 'rgba(255,255,255,0.22)'; for (let i = 0; i < 90; i++) { x.beginPath(); x.arc(-130 + r() * 245, -100 + r() * 175, 3.4, 0, 7); x.fill(); } } x.restore(); x.strokeStyle = LINE; x.lineWidth = ed; bd(); x.stroke();
  if (!mini) { x.fillStyle = rgb(band); x.lineWidth = 2; for (let i = 0; i < 11; i++) { const u = i / 10, bx = lerp(-108, 60, u), by = -18 - Math.sin(lerp(0.25, 2.35, u)) * (82 + puff * 24) - (u > 0.2 ? 0 : 0); x.beginPath(); x.moveTo(bx - 7, by + 9); x.lineTo(bx, by - 8); x.lineTo(bx + 7, by + 9); x.fill(); x.stroke(); } }
  limb(-44, -78, -24, rgb(col)); limb(76, 112, 112, rgb(col));
  // head with casque
  const H = hc || col; x.save(); if (hc && !mini) { x.shadowColor = rgb(H, 0.9); x.shadowBlur = 30; } x.fillStyle = rgb(H); x.strokeStyle = LINE; x.lineWidth = ed; x.beginPath(); x.moveTo(84, -30); x.bezierCurveTo(70, -76, 72, -110, 92, -128); x.bezierCurveTo(130, -110, 176, -74, 218, -34); x.quadraticCurveTo(226, -20, 210, -14); x.lineTo(214, -6 + mouth * 14); x.bezierCurveTo(180, 24 + mouth * 12, 130, 34, 96, 30); x.closePath(); x.fill(); x.shadowBlur = 0; x.stroke(); x.restore();
  x.strokeStyle = 'rgba(20,30,50,0.75)'; x.lineWidth = ed; x.beginPath(); x.moveTo(212, -13); x.quadraticCurveTo(170, 2, 132, -2); x.stroke();
  x.fillStyle = rgb(mix(H, [255, 255, 255], 0.3)); x.strokeStyle = LINE; x.lineWidth = ed; x.beginPath(); x.arc(146, -44, 27, 0, 7); x.fill(); x.stroke(); x.fillStyle = INK; x.beginPath(); x.arc(146 + Math.cos(look) * 11, -44 + Math.sin(look) * 11, 9, 0, 7); x.fill(); if (!mini) { x.fillStyle = '#fff'; x.beginPath(); x.arc(149 + Math.cos(look) * 11, -47 + Math.sin(look) * 11, 3, 0, 7); x.fill(); }
  x.restore(); }
function branch(y, x0, x1, a = 1) { x.save(); x.globalAlpha *= a; x.lineCap = 'round'; for (const [w, c] of [[32, LINE], [25, '#6B4A2A']]) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.moveTo(x0, y + 8); x.bezierCurveTo(lerp(x0, x1, 0.3), y - 6, lerp(x0, x1, 0.6), y + 12, x1, y); x.stroke(); } x.restore(); }
function leaf(cx, cy, r, rot, c, a = 1) { x.save(); x.globalAlpha *= cl(a); x.translate(cx, cy); x.rotate(rot); x.scale(eb(cl(a)), eb(cl(a))); x.fillStyle = rgb(c); x.strokeStyle = 'rgba(234,242,255,0.65)'; x.lineWidth = 3; x.beginPath(); x.moveTo(-r, 0); x.quadraticCurveTo(0, -r * 0.75, r, 0); x.quadraticCurveTo(0, r * 0.75, -r, 0); x.fill(); x.stroke(); x.beginPath(); x.moveTo(-r, 0); x.lineTo(r * 0.8, 0); x.stroke(); x.restore(); }
function shirt(cx, cy, s, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s); const p = () => { x.beginPath(); x.moveTo(-110, -300); x.quadraticCurveTo(0, -220, 110, -300); x.lineTo(210, -262); x.lineTo(372, -80); x.lineTo(268, 6); x.lineTo(212, -56); x.lineTo(212, 330); x.lineTo(-212, 330); x.lineTo(-212, -56); x.lineTo(-268, 6); x.lineTo(-372, -80); x.lineTo(-210, -262); x.closePath(); };
  x.save(); x.shadowColor = 'rgba(0,10,30,0.5)'; x.shadowBlur = 30; x.fillStyle = '#D8357A'; p(); x.fill(); x.restore(); x.save(); p(); x.clip(); x.fillStyle = '#FFF1F6'; for (let i = -6; i < 7; i++) for (let j = -5; j < 6; j++) { x.beginPath(); x.arc(i * 66 + (j & 1) * 33, j * 62, 17, 0, 7); x.fill(); } x.restore(); x.strokeStyle = LINE; x.lineWidth = 5; x.lineJoin = 'round'; p(); x.stroke(); x.restore(); }
function scene(t, a0, a1, fn) { if (t < a0 - 0.2 || t > a1 + 0.2) return; x.save(); x.globalAlpha = (a0 <= 0 ? 1 : P(t, a0 - 0.2, a0 + 0.15)) * (1 - P(t, a1 - 0.15, a1 + 0.15)); fn(); x.restore(); }
function mark(ok, cx, cy, p) { if (p <= 0) return; x.save(); x.translate(cx, cy); const k = eb(p); x.scale(k, k); x.strokeStyle = ok ? OK : '#FF6A60'; x.lineWidth = 22; x.lineCap = x.lineJoin = 'round'; x.beginPath(); if (ok) { x.moveTo(-44, 4); x.lineTo(-12, 38); x.lineTo(48, -38); } else { x.moveTo(-38, -38); x.lineTo(38, 38); x.moveTo(38, -38); x.lineTo(-38, 38); } x.stroke(); x.restore(); }

export function frame(t) {
  blueprint(t, 'CASE #010');
  const tShirt = T('shirt'), tTalk = T("they're"), tTk = T('talking'), tSure = T('sure'), tGreen = T('green'), tHides = T('hides'), tIn = T('in'), tSci = T('scientists'), t21 = T('twenty-one'), tDw = T('dwarf'), tVar = T('varied'), tBg = T('backgrounds'), tDid = T("didn't"), tBig = T('big'), tSoc = T('social'), tDid2 = T('did'), tLat = T('later'), tTen = T('ten'), tFac = T('faced'), t45 = T('forty-five'), tCon = T('contests'), tBri = T('brighter'), tWon = T('won'), tPan = T('panther') - 0.2, tTiny = T('tiny'), tCry = T('crystals'), tCalm = T('calm'), tGr2 = T('green', 2), tThen = T('then'), tRiv = T('rival'), tSpread = T('spread'), tOr = T('orange'), tF = T('follow');
  x.save(); shake(t, [tShirt + 0.12, tWon + 0.1, tOr + 0.08], 13);

  // S1: green chameleon on a pink polka-dot shirt. He does not match it
  scene(t, 0, tSure, () => {
    const b = eb(P(t, tTalk, tTalk + 0.25)); shirt(450, 940, 1.05);
    cham(440, 1010 + Math.sin(t * 3) * 4, 1.12, t, { look: t * 1.6, mouth: t > tTk ? 0.5 + 0.5 * Math.sin(t * 18) : 0 });
    tag('CLAIM: PURE CAMOUFLAGE', 100, 1345, eo(P(t, 0.1, 0.4))); stamp('BUSTED', 690, 1400, 100, -0.06, t, tShirt + 0.1);
    if (b > 0) { x.save(); x.translate(660, 800); x.scale(b, b); x.fillStyle = '#F6EEDB'; x.strokeStyle = INK; x.lineWidth = 5; x.beginPath(); x.moveTo(-40, 60); x.lineTo(-10, 120); x.lineTo(30, 60); x.fill(); rr(-170, -110, 330, 175, 34); x.fill(); [OR, OR2, [70, 150, 240], G].forEach((c, i) => { const p = eb(P(t, tTalk + 0.15 + i * 0.1, tTalk + 0.35 + i * 0.1)); if (p > 0) { x.fillStyle = rgb(c); x.beginPath(); x.arc(-113 + i * 73, -22, 30 * p, 0, 7); x.fill(); } }); x.restore(); }
  });

  // S2: concession. In leaves, resting green does work
  scene(t, tSure, tIn, () => {
    branch(1060, 40, 860); const h = eio(P(t, tGreen, tHides + 0.5)); cham(440, 960, 1.05, t, { look: 0.4, col: mix(G, LEAF, h), band: mix(G2, [70, 160, 84], h) });
    const r = rng(21); for (let i = 0; i < 34; i++) { const lx = 110 + r() * 700, ly = 760 + r() * 350, sz = 54 + r() * 36, q = r() * 6.28, c = mix([34, 112, 58], [84, 172, 92], r()); const p = P(t, tSure - 0.1 + i * 0.045, tSure + 0.15 + i * 0.045); if (p > 0 && Math.hypot(lx - 594, ly - 914) > 75) leaf(lx, ly + Math.sin(t * 2 + i) * 4, sz, q, c, p); }
    bigText('GREEN + LEAVES = HIDDEN', 450, 1330, 80, eo(P(t, tHides, tHides + 0.25)), OK);
  });

  // S3: 21 lineages pinned on a specimen board
  scene(t, tIn, tVar, () => {
    bigText('2008', 450, 610, 160, eo(P(t, tIn - 0.1, tIn + 0.2)), AMB); micro('STUART-FOX & MOUSSALLI, PLOS BIOLOGY', 450, 662, eo(P(t, tIn + 0.2, tIn + 0.5)), LINE, 27);
    const r = rng(44); for (let i = 0; i < 21; i++) { const cx = 135 + (i % 5) * 157, cy = 780 + Math.floor(i / 5) * 128, c = mix([60, 130, 80], [190, 150, 70], r()), b = mix([240, 170, 70], [90, 200, 220], r()), p = P(t, tIn + 0.5 + i * 0.13, tIn + 0.7 + i * 0.13); if (p <= 0) continue; x.save(); x.translate(cx, cy); x.scale(eb(p), eb(p)); x.fillStyle = 'rgba(234,242,255,0.10)'; rr(-70, -54, 140, 108, 8); x.fill(); cham(6, 0, 0.27, t, { col: c, band: b, mini: true, look: i }); x.restore(); }
    const q = eb(P(t, tDw - 0.1, tDw + 0.2)); if (q > 0) { x.save(); x.translate(530, 1325); x.scale(q, q); bigText('21 LINEAGES', 0, 0, 104, 1); micro('DWARF CHAMELEONS, SOUTHERN AFRICA', 0, 44, 1, LINE, 25); x.restore(); }
  });

  // S4: what predicted big colour change? two rows, two verdicts
  scene(t, tVar, tLat, () => {
    bigText('WHAT PREDICTS BIG CHANGES?', 450, 590, 72, 1); const row = (y, p, f) => { if (p <= 0) return; x.save(); x.translate((1 - eo(p)) * -700, 0); x.fillStyle = 'rgba(234,242,255,0.10)'; x.strokeStyle = 'rgba(234,242,255,0.7)'; x.lineWidth = 3; rr(80, y - 150, 740, 310, 16); x.fill(); x.stroke(); f(); x.restore(); };
    row(800, P(t, tVar - 0.1, tVar + 0.25), () => { const c = ['#4E7A3A', '#A88B4C', '#7B5B3A', '#93A85A', '#C9B27A', '#3F6348']; for (let i = 0; i < 24; i++) { x.fillStyle = c[(i * 5 + (i >> 2)) % 6]; const p = eb(P(t, tVar + i * 0.02, tVar + 0.2 + i * 0.02)); x.fillRect(115 + (i % 6) * 78, 690 + (i >> 2 ? Math.floor(i / 6) : 0) * 40, 74 * p, 36 * p); } bigText('VARIED BACKGROUNDS', 345, 920, 56, 1); mark(false, 710, 800, P(t, tDid, tDid + 0.25)); });
    row(1180, P(t, tSoc - 0.15, tSoc + 0.15), () => { const f = P(t, tSoc, tDid2); cham(225, 1150, 0.46, t, { col: mix(G, OR, f), band: mix(G2, OR2, f), puff: f, look: 0 }); cham(475, 1150, 0.46, t, { dir: -1, col: mix(G, [60, 140, 230], f), band: mix(G2, [230, 80, 120], f), puff: f, look: 0 }); bigText('SOCIAL SIGNALS', 345, 1300, 56, 1); mark(true, 710, 1180, P(t, tDid2 - 0.05, tDid2 + 0.2)); });
  });

  // S5: round robin. 10 males, every pair meets once = 45 lines
  scene(t, tLat, tBri, () => {
    const cx = 450, cy = 930, R = 285, pt = i => [cx + Math.cos(i / 10 * 6.283 - 1.571) * R, cy + Math.sin(i / 10 * 6.283 - 1.571) * R], n = 45 * eio(P(t, tFac, t45 + 0.55)); let k = 0; x.save(); x.lineWidth = 4; x.lineCap = 'round';
    for (let d = 1; d <= 5; d++) for (let i = 0; i < (d === 5 ? 5 : 10); i++, k++) { const p = cl(n - k); if (p <= 0) continue; const A = pt(i), B = pt((i + d) % 10); x.strokeStyle = `hsla(${25 + k * 3.2},95%,66%,0.75)`; x.beginPath(); x.moveTo(...A); x.lineTo(lerp(A[0], B[0], p), lerp(A[1], B[1], p)); x.stroke(); } x.restore();
    for (let i = 0; i < 10; i++) { const p = P(t, tTen - 0.35 + i * 0.06, tTen - 0.1 + i * 0.06), [px, py] = pt(i); if (p <= 0) continue; x.save(); x.translate(px, py); x.scale(eb(p), eb(p)); x.fillStyle = '#0C2148'; x.strokeStyle = LINE; x.lineWidth = 4; x.beginPath(); x.arc(0, 0, 60, 0, 7); x.fill(); x.stroke(); cham(6, 0, 0.23, t, { mini: true, dir: px > cx ? -1 : 1, col: G, band: OR2 }); x.restore(); }
    if (n > 1) { x.save(); x.fillStyle = 'rgba(8,28,64,0.92)'; x.beginPath(); x.arc(cx, cy, 98, 0, 7); x.fill(); x.restore(); bigText(String(Math.round(n)), cx, cy + 45, 130, 1, AMB); }
    bigText('EVERY MALE v EVERY OTHER', 450, 1370, 70, eo(P(t, tCon - 0.3, tCon))); micro('VEILED CHAMELEONS, LIGON & MCGRAW 2013', 450, 1418, eo(P(t, tCon - 0.3, tCon)), LINE, 26);
  });

  // S6: brighter head wins, the other dulls and backs off
  scene(t, tBri, tPan, () => {
    const b = eio(P(t, tBri, tBri + 0.6)), w = eio(P(t, tWon - 0.15, tWon + 0.5)); branch(1080, 20, 880);
    cham(lerp(230, 270, w), 1010, 0.76, t, { col: mix(G, [90, 180, 70], b), band: mix(G2, OR2, b), hc: mix(G, [255, 226, 70], b), puff: b, look: 0, mouth: w * 0.8 });
    cham(lerp(670, 780, w), 1010, 0.76, t, { dir: -1, col: mix(G, DULL, b * 0.5 + w * 0.5), band: mix(G2, DULL2, b * 0.5 + w * 0.5), look: lerp(0, 2.6, w), a: 1 - w * 0.35 });
    const g = P(t, tBri, tBri + 0.5); if (g > 0) { x.save(); x.globalAlpha *= g; x.strokeStyle = '#FFE246'; x.lineWidth = 7; x.lineCap = 'round'; for (let i = 0; i < 8; i++) { const q = -2.6 + i * 0.3; x.beginPath(); x.moveTo(lerp(340, 380, w) + Math.cos(q) * 112, 975 + Math.sin(q) * 112); x.lineTo(lerp(340, 380, w) + Math.cos(q) * (142 + Math.sin(t * 9 + i) * 9), 975 + Math.sin(q) * (142 + Math.sin(t * 9 + i) * 9)); x.stroke(); } x.restore(); }
    bigText('BRIGHTER HEAD', 450, 680, 110, eo(P(t, tBri, tBri + 0.2)), '#FFE246'); stamp('USUALLY WINS', 450, 1330, 120, -0.04, t, tWon);
  });

  // S7: skin under the lens. Lattice tight = green, lattice spread = orange
  scene(t, tPan, tF, () => {
    const z = eo(P(t, tTiny - 0.2, tTiny + 0.25)), q = eio(P(t, tSpread - 0.15, tOr + 0.15)), col = mix(G, OR, q), bd = mix(G2, OR2, q), rv = eo(P(t, tRiv - 0.2, tRiv + 0.35)); branch(770, 20, 880);
    cham(lerp(440, 270, rv), 688, 0.86, t, { col, band: bd, puff: q, look: rv > 0.3 ? 0 : t * 1.4, mouth: q * 0.6 });
    if (rv > 0) cham(lerp(1250, 735, rv), 702, 0.7, t, { dir: -1, col: [70, 120, 210], band: [224, 84, 110], look: 0, puff: 0.6 });
    if (z > 0) { const lx = 300, ly = 1120, R = 215; x.save(); x.globalAlpha *= z; const sx = lerp(400, 235, rv); x.strokeStyle = 'rgba(234,242,255,0.65)'; x.lineWidth = 3; x.beginPath(); x.moveTo(sx - 14, 705); x.lineTo(lx - R * 0.9, ly - 98); x.moveTo(sx + 14, 705); x.lineTo(lx + R * 0.9, ly - 98); x.stroke(); x.beginPath(); x.arc(sx, 694, 18, 0, 7); x.stroke();
      x.beginPath(); x.arc(lx, ly, R, 0, 7); x.fillStyle = rgb(mix(col, [8, 24, 56], 0.55)); x.fill(); x.save(); x.clip(); const sp = lerp(40, 57, q), c = P(t, tCry - 0.2, tCry + 0.3); for (let j = -7; j <= 7; j++) for (let i = -7; i <= 7; i++) { const px = lx + (i + (j & 1) * 0.5) * sp + Math.sin(t * 3 + i + j) * 1.5, py = ly + j * sp * 0.866; x.save(); x.translate(px, py); x.rotate(0.4 + (i * 3 + j) * 0.2); x.globalAlpha *= c; x.fillStyle = rgb(mix(bd, [255, 255, 255], 0.4)); x.strokeStyle = '#fff'; x.lineWidth = 2; x.beginPath(); for (let k = 0; k < 6; k++) x.lineTo(Math.cos(k * 1.047) * 13, Math.sin(k * 1.047) * 13); x.closePath(); x.fill(); x.stroke(); x.restore(); } x.restore(); x.strokeStyle = LINE; x.lineWidth = 9; x.beginPath(); x.arc(lx, ly, R, 0, 7); x.stroke(); x.restore();
      const c1 = eo(P(t, tCalm - 0.05, tCalm + 0.2)) * (1 - P(t, tThen, tThen + 0.25)), c2 = eo(P(t, tSpread, tSpread + 0.2)), c0 = z * (1 - P(t, tCalm - 0.2, tCalm)); bigText('SKIN', 690, 1080, 100, c0); bigText('CRYSTALS', 690, 1170, 88, c0, AMB); bigText('CALM', 690, 1080, 110, c1); bigText('PACKED', 690, 1170, 88, c1, OK); bigText('RIVAL!', 690, 1080, 110, P(t, tRiv, tRiv + 0.2) * (1 - P(t, tSpread - 0.15, tSpread))); bigText('EXCITED', 690, 1080, 105, c2); bigText('SPREAD', 690, 1170, 88, c2, '#FFB05C');
      micro('GUANINE NANOCRYSTALS, NOT TO SCALE', 450, 1400, z, LINE, 26); micro('TEYSSIER ET AL., NATURE COMMUNICATIONS 2015', 450, 1436, z, 'rgba(234,242,255,0.7)', 23); }
  });

  x.restore();
  if (t > tF - 0.2) { x.save(); x.translate(-90, 0); outro(t, tF - 0.1, 'CASE #011'); x.restore(); const a = eo(P(t, tF + 0.3, tF + 0.7)); shirt(450, 655, 0.52, a); cham(450, 690, 0.6, t, { a, col: OR, band: OR2, look: t * 2, puff: 0.5 }); }
  captions(t, phrases);
}
