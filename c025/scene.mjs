// CASE #025 — Do hair and nails keep growing after death? (Zack-style script, blueprint visuals)
import fs from 'fs';
import { x, W, LINE, RED, INK, cl, P, eo, eio, eb, lerp, rr, rng, blueprint, buildPhrases, captions, glowLine, stamp, shake, bigText, micro, tag, makeT, label } from '../lib.mjs';
const words = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url)));
export const DUR = 30.9;
const T = makeT(words), phrases = buildPhrases(words, 4);
const WOOD = '#6B4A33', WOODD = '#4A3222', SATIN = '#E9E4F2', SATIND = '#C9C2DA', PALE = '#E3D3C6', PALED = '#BFA897', NAIL = '#F4E7E1', NAILD = '#9C7F74', BONE = '#F5F0E0', OK = '#7CFFB0', AMB = '#FFD36E', CELL = '#FF8FA3', GREY = '#7B8090', WATER = '#5CC8FF';
function scene(t, a0, a1, fn) { if (t < a0 - 0.2 || t > a1 + 0.2) return; x.save(); x.globalAlpha = (a0 <= 0 ? 1 : P(t, a0 - 0.2, a0 + 0.15)) * (1 - P(t, a1 - 0.15, a1 + 0.15)); fn(); x.restore(); }

// open coffin seen from above, with satin lining
function coffin(cx, cy, s = 1) { x.save(); x.translate(cx, cy); x.scale(s, s);
  const pts = [[-170, -460], [170, -460], [250, -230], [190, 470], [-190, 470], [-250, -230]];
  x.fillStyle = WOODD; x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a * 1.08, b * 1.04) : x.moveTo(a * 1.08, b * 1.04)); x.closePath(); x.fill();
  x.fillStyle = WOOD; x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); x.fill();
  x.fillStyle = SATIN; x.beginPath(); pts.forEach(([a, b], i) => i ? x.lineTo(a * 0.86, b * 0.92) : x.moveTo(a * 0.86, b * 0.92)); x.closePath(); x.fill();
  x.strokeStyle = SATIND; x.lineWidth = 3; for (let k = -3; k <= 3; k++) { x.beginPath(); x.moveTo(k * 50, -400); x.quadraticCurveTo(k * 50 + 18, 0, k * 46, 410); x.stroke(); }
  x.restore(); }

// pale hand, top-down, fingers pointing up; ext = extra nail length (px), back = skin pulled back (0..1)
function hand(cx, cy, s, o = {}) { const { ext = 0, back = 0, ghost = 0, a = 1, rot = 0 } = o; if (a <= 0) return;
  x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.rotate(rot); x.scale(s, s);
  x.fillStyle = PALED; rr(-70, 40, 140, 220, 40); x.fill(); // wrist
  x.fillStyle = PALE; rr(-95, -60, 190, 170, 50); x.fill();   // palm
  const fing = [[-72, -60, 34, 120], [-28, -60, 36, 150], [16, -60, 36, 140], [58, -54, 32, 110]];
  for (const [fx, fy, fw, fl] of fing) { const bk = back * 10; x.fillStyle = PALE; rr(fx - fw / 2, fy - fl + bk, fw, fl + 20, fw / 2); x.fill();
    const nl = 34 + ext; // nail: base fixed, tip extends
    x.fillStyle = NAIL; rr(fx - fw / 2 + 5, fy - fl - ext + 6, fw - 10, nl, 9); x.fill(); x.strokeStyle = NAILD; x.lineWidth = 4; x.stroke();
    if (ghost > 0) { x.save(); x.globalAlpha *= ghost; x.setLineDash([8, 6]); x.strokeStyle = AMB; x.lineWidth = 3; x.beginPath(); x.moveTo(fx - fw / 2 + 5, fy - fl + 10); x.quadraticCurveTo(fx - 4, fy - fl - 90, fx + 22, fy - fl - 120); x.lineTo(fx + fw / 2 - 5, fy - fl + 10); x.stroke(); x.restore(); } }
  // thumb
  x.save(); x.translate(-95, 40); x.rotate(-0.9); x.fillStyle = PALE; rr(-18, -110, 38, 120, 19); x.fill(); x.fillStyle = NAIL; rr(-12, -106 - ext, 26, 30 + ext, 8); x.fill(); x.restore();
  x.strokeStyle = PALED; x.lineWidth = 3; x.beginPath(); x.moveTo(-60, 10); x.quadraticCurveTo(0, 40, 60, 0); x.stroke();
  x.restore(); }

// ruler beside a nail: vertical, with ticks; mark = y of a red marker
function ruler(rx, ry, h, mark, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.fillStyle = '#F2D46B'; rr(rx, ry, 46, h, 6); x.fill(); x.strokeStyle = INK; x.lineWidth = 2;
  for (let k = 0; k <= h; k += 12) { x.beginPath(); x.moveTo(rx, ry + k); x.lineTo(rx + (k % 60 ? 12 : 24), ry + k); x.stroke(); }
  if (mark != null) { x.strokeStyle = RED; x.lineWidth = 5; x.beginPath(); x.moveTo(rx - 30, mark); x.lineTo(rx + 46, mark); x.stroke(); } x.restore(); }

// fingertip cross-section, side view, pointing right. cells: 0 dead .. 1 alive; back: skin retraction 0..1; flow = time for cell conveyor
function tip(cx, cy, s, o = {}) { const { cells = 1, back = 0, flow = 0, a = 1, dryness = 0 } = o; if (a <= 0) return;
  x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s);
  const sb = back * 40; // how far the skin pulls back
  // skin body
  const skin = dryness > 0 ? `rgb(${lerp(227, 205, dryness)},${lerp(211, 190, dryness)},${lerp(198, 180, dryness)})` : PALE;
  x.fillStyle = skin; x.beginPath(); x.moveTo(-420, -90 + sb * 0.3); x.lineTo(60 - sb, -90 + sb * 0.3); x.quadraticCurveTo(230 - sb * 1.6, -80, 240 - sb * 1.6, 30); x.quadraticCurveTo(230 - sb * 1.6, 120 - sb * 0.4, 60, 130 - sb * 0.4); x.lineTo(-420, 130 - sb * 0.4); x.closePath(); x.fill();
  x.strokeStyle = PALED; x.lineWidth = 4; x.stroke();
  // bone
  x.fillStyle = BONE; rr(-400, -20, 470, 80, 36); x.fill();
  // nail plate (fixed length): root at -170, free edge at 270
  x.fillStyle = NAIL; x.beginPath(); x.moveTo(-170, -112); x.lineTo(250, -112); x.quadraticCurveTo(285, -108, 280, -86); x.lineTo(-170, -92); x.closePath(); x.fill(); x.strokeStyle = NAILD; x.lineWidth = 3; x.stroke();
  // nail fold (skin flap over the root)
  x.fillStyle = skin; x.beginPath(); x.moveTo(-420, -130 + sb * 0.3); x.lineTo(-60 - sb * 2.2, -130 + sb * 0.3); x.quadraticCurveTo(-30 - sb * 2.2, -118, -60 - sb * 2.2, -104); x.lineTo(-420, -96); x.closePath(); x.fill(); x.strokeStyle = PALED; x.lineWidth = 3; x.stroke();
  // matrix cells at the root
  for (let k = 0; k < 7; k++) { const cxx = -200 + (k % 4) * 16, cyy = -100 + Math.floor(k / 4) * 18 - 6; const pulse = cells > 0.5 ? 1 + Math.sin(flow * 8 + k) * 0.12 : 1;
    x.fillStyle = cells >= (k + 1) / 7 ? CELL : GREY; x.beginPath(); x.arc(cxx, cyy, 9 * pulse, 0, 7); x.fill(); }
  // conveyor: new cells riding into the plate
  if (cells > 0.05) for (let k = 0; k < 6; k++) { const f = ((flow * 0.35 + k / 6) % 1); x.fillStyle = `rgba(255,143,163,${cells * (1 - f) * 0.9})`; x.beginPath(); x.arc(-160 + f * 300, -102, 7, 0, 7); x.fill(); }
  // dark exposed-nail highlight
  x.restore(); }

// hair through skin, side view. back lowers the skin surface
function hairInset(cx, cy, s, o = {}) { const { cells = 1, back = 0, flow = 0, a = 1 } = o; if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s);
  const sy = back * 40; x.fillStyle = PALE; x.fillRect(-150, sy, 300, 260 - sy); x.strokeStyle = PALED; x.lineWidth = 3; x.strokeRect(-150, sy, 300, 260 - sy);
  x.fillStyle = '#D9B9A8'; x.beginPath(); x.ellipse(0, 170, 26, 34, 0, 0, 7); x.fill(); // bulb
  x.fillStyle = cells > 0.5 ? CELL : GREY; for (let k = 0; k < 5; k++) { x.beginPath(); x.arc(-12 + (k % 3) * 12, 176 + Math.floor(k / 3) * 12, 6, 0, 7); x.fill(); }
  x.strokeStyle = '#3A2A22'; x.lineWidth = 9; x.lineCap = 'round'; x.beginPath(); x.moveTo(0, 150); x.lineTo(0, -120); x.stroke();
  if (cells > 0.05) for (let k = 0; k < 4; k++) { const f = (flow * 0.4 + k / 4) % 1; x.fillStyle = `rgba(255,143,163,${cells * (1 - f)})`; x.beginPath(); x.arc(0, 150 - f * 140, 6, 0, 7); x.fill(); }
  x.restore(); }

// heart monitor; flat = 0..1 flatline progress
function monitor(mx, my, t, flat, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.fillStyle = '#0B1A33'; rr(mx, my, 520, 200, 18); x.fill(); x.strokeStyle = 'rgba(234,242,255,0.5)'; x.lineWidth = 3; x.stroke();
  const col = flat > 0.5 ? RED : OK; x.strokeStyle = col; x.lineWidth = 5; x.shadowColor = col; x.shadowBlur = 12; x.beginPath();
  for (let i = 0; i <= 100; i++) { const px = mx + 20 + i * 4.8, ph = (i / 100 + t * 0.9) % 1; let v = 0; if (ph > 0.42 && ph < 0.46) v = -70; else if (ph > 0.46 && ph < 0.5) v = 40; else if (ph > 0.38 && ph < 0.42) v = 10;
    const fl = i / 100 > 1 - flat ? 0 : 1; const py = my + 110 + v * fl; i ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); x.restore(); }

function heart(cx, cy, s, a = 1, col = RED) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s); x.fillStyle = col; x.beginPath(); x.moveTo(0, 30); x.bezierCurveTo(-60, -10, -30, -60, 0, -28); x.bezierCurveTo(30, -60, 60, -10, 0, 30); x.fill(); x.restore(); }
function drop(cx, cy, s, a) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.fillStyle = WATER; x.beginPath(); x.moveTo(cx, cy - 22 * s); x.quadraticCurveTo(cx + 16 * s, cy, cx, cy + 12 * s); x.quadraticCurveTo(cx - 16 * s, cy, cx, cy - 22 * s); x.fill(); x.restore(); }
function bracket(x0, x1, y, txt, a, col = AMB) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.strokeStyle = col; x.lineWidth = 4; x.beginPath(); x.moveTo(x0, y + 14); x.lineTo(x0, y); x.lineTo(x1, y); x.lineTo(x1, y + 14); x.stroke(); x.restore(); micro(txt, (x0 + x1) / 2, y - 14, a, col, 26); }

export function frame(t) {
  blueprint(t, 'CASE #025');
  const tHear = T('hear'), tNails = T('nails'), tCoffin = T('coffin'), tProb = T('probably'), tLong = T('long'), tBeard = T('beard'),
    tBut = T('but'), tLiving = T('living'), tNew = T('new'), tRoot = T('root'), tPush = T('push'), tHair = T('hair'), tNails2 = T('nails', 3), tOut = T('out'),
    tThose = T('those'), tStop = T('stop'), tWorking = T('working'), tHeart = T('heart'), tStops = T('stops'), tTheir = T('their'), tLength = T('length'), tBarely = T('barely'),
    tThen = T('then'), tDries = T('dries'), tSkin = T('skin'), tShrinks = T('shrinks'), tNail = T('nail'), tHair2 = T('hair', 2), tMore = T('more'), tShows = T('shows'),
    tThe = T('the', 6), tDidnt = T("didn't"), tCoffin2 = T('coffin', 2), tSkin2 = T('skin', 2), tPulled = T('pulled'), tBack2 = T('back', 2);
  x.save(); shake(t, [tCoffin2 + 0.1], 10);

  // S1 (frame 1): hand resting in a coffin, nails creeping longer past a ruler (the myth, in motion)
  scene(t, 0, tBut - 0.1, () => {
    const zoom = lerp(1.0, 1.12, eio(P(t, 0, tBut))); x.save(); x.translate(430, 960); x.scale(zoom, zoom); x.translate(-430, -960);
    coffin(430, 980, 0.95);
    const grow = 6 + 30 * eo(P(t, 0, tCoffin + 0.4)) + 50 * eo(P(t, tLong - 0.1, tLong + 0.5));
    hand(430, 1020, 1.45, { ext: grow});
    ruler(640, 560, 340, 1020 - 1.45 * (204 + grow), 1);
    x.restore();
    // beard sprout at "beard": stubble dots popping on a chin outline at the top of the coffin
    const ba = eo(P(t, tBeard - 0.2, tBeard + 0.2)); if (ba > 0) { x.save(); x.globalAlpha *= ba; glowLine(() => { x.beginPath(); x.arc(430, 540, 90, 0.15, Math.PI - 0.15); x.stroke(); }, 4, AMB);
      const r = rng(7); x.fillStyle = '#3A2A22'; for (let k = 0; k < 60 * ba; k++) { const an = 0.3 + r() * 2.5, rad = 60 + r() * 50; x.fillRect(430 + Math.cos(an) * rad, 540 + Math.sin(an) * rad, 4, 8 + r() * 10); } x.restore(); micro('THE BEARD?', 430, 470, ba, AMB, 26); }
    micro('KEEPS GROWING?', 700, 940, eo(P(t, tNails, tNails + 0.3)), AMB, 24);
    tag('MYTH: THEY KEEP GROWING', 60, 1374, eo(P(t, tProb - 0.1, tProb + 0.2)));
  });

  // S2: "But growing needs a living body." — heartbeat monitor + pumping heart
  scene(t, tBut - 0.15, tNew - 0.1, () => {
    const z = eo(P(t, tBut - 0.15, tBut + 0.3)); monitor(120, 640, t, 0, z);
    const beat = 1 + Math.max(0, Math.sin(t * 7.5)) * 0.18; heart(380, 1080, 2.6 * beat * z, z);
    label('ALIVE', 560, 1000, 440, 1060, 'left', eo(P(t, tLiving - 0.1, tLiving + 0.2)));
    hand(700, 1290, 0.55, { a: z * 0.9, ext: 4 });
    micro('GROWTH NEEDS A WORKING BODY', 430, 1400, eo(P(t, tLiving, tLiving + 0.3)), AMB, 26);
  });

  // S3: "New cells at the root push hair and nails out" — fingertip cross-section with a cell conveyor, then a hair inset
  scene(t, tNew - 0.15, tThose - 0.05, () => {
    const z = eo(P(t, tNew - 0.15, tNew + 0.35)); tip(470, 900, lerp(0.8, 1.35, z), { flow: t });
    label('ROOT', 120, 700, 200, 760, 'left', eo(P(t, tRoot - 0.1, tRoot + 0.2)));
    label('NEW CELLS', 330, 640, 330, 760, 'left', eo(P(t, tNew, tNew + 0.3)));
    const pa = eo(P(t, tPush - 0.1, tPush + 0.2)); if (pa > 0) glowLine(() => { x.globalAlpha *= pa; x.beginPath(); x.moveTo(300, 1100); x.lineTo(300 + 380 * pa, 1100); x.lineTo(300 + 380 * pa - 24, 1084); x.moveTo(300 + 380 * pa, 1100); x.lineTo(300 + 380 * pa - 24, 1116); x.stroke(); }, 5, OK);
    hairInset(660, 1180, 0.8, { flow: t, a: eo(P(t, tHair - 0.15, tHair + 0.2)) });
    micro('PUSHED OUT', 490, 1150, pa, OK, 26);
  });

  // S4: "and those cells stop working soon after the heart stops" — cells go grey, monitor flatlines
  scene(t, tThose - 0.15, tTheir - 0.1, () => {
    const dead = P(t, tStop - 0.1, tWorking + 0.6); tip(470, 1080, 1.1, { cells: 1 - dead, flow: t });
    const fl = eio(P(t, tHeart - 0.2, tStops + 0.3)); monitor(120, 560, t, fl, 1);
    bigText('NO NEW CELLS', 430, 1400, 64, eo(P(t, tWorking, tWorking + 0.3)), RED);
    micro('HEART STOPS', 380, 540, eo(P(t, tHeart, tHeart + 0.2)), RED, 26);
  });

  // S5: "Their length barely changes." — nail beside a ruler, clock spinning, marker stays put
  scene(t, tTheir - 0.15, tThen - 0.1, () => {
    const z = eo(P(t, tTheir - 0.15, tTheir + 0.3)); hand(360, 1150, 1.6 * lerp(0.85, 1, z), { ext: 6 });
    const top = 1150 + 1.6 * (-210); ruler(500, top - 120, 420, top, z);
    // spinning clock
    x.save(); x.globalAlpha *= z; x.translate(700, 760); x.strokeStyle = LINE; x.lineWidth = 5; x.beginPath(); x.arc(0, 0, 70, 0, 7); x.stroke(); const an = t * 9; x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(an) * 55, Math.sin(an) * 55); x.moveTo(0, 0); x.lineTo(Math.cos(an / 12) * 38, Math.sin(an / 12) * 38); x.stroke(); x.restore();
    micro('TIME PASSES', 700, 870, z, LINE, 24);
    stamp('BARELY CHANGES', 430, 620, 64, -0.06, t, tBarely + 0.1);
  });

  // S6: "Then the body dries out" — drops lifting off the fingertip, a water gauge draining
  scene(t, tThen - 0.15, tSkin - 0.25, () => {
    const d = P(t, tDries - 0.2, tOut + 0.8); tip(430, 1050, 1.0, { cells: 0, dryness: d });
    const r = rng(11); for (let k = 0; k < 10; k++) { const st = tThen + r() * 1.4, f = P(t, st, st + 1.1); drop(120 + r() * 600, 960 - f * 380, 1.2, (f > 0 ? 1 : 0) * (1 - f)); }
    x.save(); x.fillStyle = '#0B1A33'; rr(690, 560, 90, 300, 14); x.fill(); x.fillStyle = WATER; const lv = 280 * (1 - 0.7 * eo(d)); rr(700, 850 - lv, 70, lv, 8); x.fill(); x.restore();
    micro('WATER', 735, 900, 1, WATER, 24);
    bigText('DRYING OUT', 430, 1400, 64, eo(P(t, tDries - 0.1, tDries + 0.2)), WATER);
  });

  // S7: "the skin shrinks back around each nail and hair" — the nail fold and fingertip pull back, the hair's skin sinks
  scene(t, tSkin - 0.3, tMore - 0.1, () => {
    const b = eio(P(t, tShrinks - 0.1, tNail + 0.4)); tip(440, 820, 1.05, { cells: 0, back: b, dryness: 1 });
    const ha = eo(P(t, tHair2 - 0.3, tHair2)); hairInset(430, 1130, 0.9, { cells: 0, back: eio(P(t, tHair2 - 0.1, tHair2 + 0.6)), a: ha });
    if (b > 0.1) { glowLine(() => { x.globalAlpha *= b; x.beginPath(); x.moveTo(380, 640); x.lineTo(300, 640); x.lineTo(320, 626); x.moveTo(300, 640); x.lineTo(320, 654); x.stroke(); }, 5, AMB); micro('SKIN SHRINKS', 340, 610, b, AMB, 24); }
  });

  // S8: "More of them shows." — alive vs after, same nail, more of it showing
  scene(t, tMore - 0.15, tThe - 0.1, () => {
    const z = eo(P(t, tMore - 0.15, tMore + 0.3));
    tip(470, 720, 0.85, { cells: 1, flow: t, a: z }); tip(470, 1130, 0.85, { cells: 0, back: 1, dryness: 1, a: z });
    micro('ALIVE', 130, 600, z, OK, 28, 'left'); micro('AFTER', 130, 1010, z, AMB, 28, 'left');
    const sa = eo(P(t, tShows - 0.2, tShows + 0.2)); bracket(470 + 0.85 * (-60 - 0), 470 + 0.85 * 280, 610, 'SHOWING', sa * 0.8, OK); bracket(470 + 0.85 * (-60 - 88), 470 + 0.85 * 280, 1020, 'MORE SHOWING', sa, AMB);
    micro('SAME NAIL', 470, 1340, sa, LINE, 28);
  });

  // S9 (loop): back to the coffin hand; "GROWING" struck out, BUSTED, skin pulled back
  scene(t, tThe - 0.15, DUR + 1, () => {
    const zoom = lerp(1.12, 1.0, eio(P(t, tThe - 0.15, DUR))); x.save(); x.translate(430, 960); x.scale(zoom, zoom); x.translate(-430, -960);
    coffin(430, 980, 0.95); hand(430, 1020, 1.45, { ext: 6, back: eio(P(t, tSkin2 - 0.1, tBack2 + 0.2)) * 0.8 });
    ruler(640, 560, 340, 1020 - 1.45 * 210, 1); x.restore();
    const ga = eo(P(t, tThe - 0.1, tThe + 0.2)); tag('GROWING', 60, 1374, ga);
    const sx = eo(P(t, tDidnt - 0.05, tDidnt + 0.3)); if (sx > 0) { x.save(); x.strokeStyle = '#fff'; x.lineWidth = 6; x.beginPath(); x.moveTo(70, 1406); x.lineTo(70 + 190 * sx, 1406); x.stroke(); x.restore(); }
    stamp('BUSTED', 430, 640, 120, -0.08, t, tCoffin2 + 0.1);
    tag('THE SKIN PULLED BACK', 280, 1374, eo(P(t, tSkin2 - 0.1, tSkin2 + 0.2)), '#2E9E5B');
  });
  x.restore();

  captions(t, phrases, 330);
}
