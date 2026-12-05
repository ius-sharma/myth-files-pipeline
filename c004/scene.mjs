// CASE #004 — Lightning never strikes the same place twice?
import fs from 'fs';
import { x, W, LINE, RED, INK, HOT, COLD, cl, P, eo, eio, eb, lerp, rng, rr, blueprint, buildPhrases, captions, glowLine, reveal, label, paper, stamp, shake, bigText, micro, outro, hookCard, verdictCard, tag, makeT } from '../lib.mjs';
const words = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url)));
export const DUR = 43.2;
const T = makeT(words); const phrases = buildPhrases(words, 5);
const YEL = '#FFE27A';

// ---- hero: art-deco skyscraper (stepped setbacks + mast), drawn in plotter lines ----
const TIPX = 470;
function tower(cx, base, s = 1, p = 1, hot = 0) {
  // p: draw progress 0..1 (bottom to top reveal handled by caller), hot: highlight amount
  const tiers = [[260, 380], [200, 240], [150, 170], [104, 120], [70, 70], [40, 50]]; // [width, height]
  x.save(); x.translate(cx, base); x.scale(s, s);
  glowLine(() => {
    let y = 0;
    tiers.forEach(([w, h], i) => {
      x.strokeRect(-w / 2, y - h, w, h);
      // window columns
      x.save(); x.lineWidth = 1.2; x.globalAlpha *= 0.55; const cols = Math.max(2, Math.round(w / 26));
      for (let c = 1; c < cols; c++) { const xx = -w / 2 + (w * c) / cols; x.beginPath(); x.moveTo(xx, y - h + 8); x.lineTo(xx, y - 6); x.stroke(); }
      x.restore();
      y -= h;
    });
    // mast + spire
    x.strokeRect(-12, y - 90, 24, 90); x.beginPath(); x.moveTo(-6, y - 90); x.lineTo(0, y - 170); x.lineTo(6, y - 90); x.stroke();
  }, 3, hot > 0 ? `rgba(255,226,122,${0.5 + hot * 0.5})` : LINE);
  x.restore();
}
const TOWER_H = 380 + 240 + 170 + 120 + 70 + 50 + 170; // 1200 units to spire tip

function cloud(cx, cy, w, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; glowLine(() => { x.beginPath(); const r = rng(cx | 0); for (let k = 0; k < 7; k++) { const u = k / 6; x.arc(cx - w / 2 + u * w, cy + Math.sin(k * 1.7) * 8, 34 + r() * 26, Math.PI, 0); } x.stroke(); x.beginPath(); x.moveTo(cx - w / 2 - 40, cy + 30); x.lineTo(cx + w / 2 + 40, cy + 30); x.stroke(); }, 2.5); x.restore(); }

function bolt(x0, y0, x1, y1, seed, a, w = 5) { // jagged bolt with branches
  if (a <= 0) return; const r = rng(seed); const n = 11; const pts = [[x0, y0]];
  for (let k = 1; k < n; k++) { const u = k / n; pts.push([lerp(x0, x1, u) + (r() - 0.5) * 70, lerp(y0, y1, u) + (r() - 0.5) * 14]); }
  pts.push([x1, y1]);
  x.save(); x.globalAlpha *= a; x.lineCap = 'round'; x.lineJoin = 'round';
  [[w * 5, 'rgba(255,240,180,0.18)'], [w * 2.2, 'rgba(255,235,150,0.55)'], [w, '#FFFFFF']].forEach(([lw, c]) => { x.strokeStyle = c; x.lineWidth = lw; x.shadowColor = YEL; x.shadowBlur = 30; x.beginPath(); pts.forEach(([px, py], i) => i ? x.lineTo(px, py) : x.moveTo(px, py)); x.stroke(); });
  // two forks
  [3, 6].forEach(k => { const [bx, by] = pts[k]; x.strokeStyle = 'rgba(255,240,190,0.7)'; x.lineWidth = w * 0.5; x.beginPath(); x.moveTo(bx, by); x.lineTo(bx + (r() - 0.5) * 140, by + 60 + r() * 50); x.lineTo(bx + (r() - 0.5) * 200, by + 120 + r() * 50); x.stroke(); });
  x.restore();
}
function strike(t, t0, x0, y0, x1, y1, seed) { const d = t - t0; if (d < 0 || d > 0.55) return; const a = d < 0.06 ? 1 : d < 0.12 ? 0.35 : d < 0.18 ? 1 : 1 - P(d, 0.18, 0.55); bolt(x0, y0, x1, y1, seed, a); }
function flash(t, hits) { let f = 0; for (const h of hits) { const d = t - h; if (d >= 0 && d < 0.3) f = Math.max(f, (d < 0.06 ? 0.35 : 0.2) * (1 - d / 0.3)); } if (f > 0) { x.save(); x.fillStyle = `rgba(230,240,255,${f})`; x.fillRect(0, 0, W, 1920); x.restore(); } }
function tally(n, cx, cy, a, col = YEL) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.strokeStyle = col; x.lineWidth = 6; x.lineCap = 'round'; for (let i = 0; i < n; i++) { const g = Math.floor(i / 5), k = i % 5; const gx = cx + g * 110; if (k < 4) { x.beginPath(); x.moveTo(gx + k * 20, cy - 34); x.lineTo(gx + k * 20, cy + 34); x.stroke(); } else { x.beginPath(); x.moveTo(gx - 10, cy + 24); x.lineTo(gx + 72, cy - 24); x.stroke(); } } x.restore(); }
function house(cx, base, s) { glowLine(() => { x.strokeRect(cx - 30 * s, base - 40 * s, 60 * s, 40 * s); x.beginPath(); x.moveTo(cx - 38 * s, base - 40 * s); x.lineTo(cx, base - 72 * s); x.lineTo(cx + 38 * s, base - 40 * s); x.stroke(); }, 2.2); }
function tree(cx, base, s) { glowLine(() => { x.beginPath(); x.moveTo(cx, base); x.lineTo(cx, base - 30 * s); x.stroke(); x.beginPath(); x.arc(cx, base - 58 * s, 30 * s, 0, 7); x.stroke(); }, 2.2); }
function check(cx, cy, s, a) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.strokeStyle = '#7CFFB0'; x.lineWidth = 9; x.lineCap = 'round'; const k = eb(a); x.translate(cx, cy); x.scale(k * s, k * s); x.beginPath(); x.moveTo(-18, 0); x.lineTo(-4, 16); x.lineTo(22, -20); x.stroke(); x.restore(); }
function ranger(cx, base, s, a) { // park ranger in campaign hat, side-on silhouette lines
  if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, base); x.scale(s, s);
  glowLine(() => {
    x.beginPath(); x.moveTo(-40, 0); x.lineTo(-30, -150); x.lineTo(30, -150); x.lineTo(40, 0); x.stroke(); // legs/coat
    x.beginPath(); x.moveTo(0, -150); x.lineTo(0, -60); x.stroke();
    x.beginPath(); x.moveTo(-55, -280); x.lineTo(-48, -150); x.lineTo(48, -150); x.lineTo(55, -280); x.closePath(); x.stroke(); // torso
    x.beginPath(); x.moveTo(-55, -270); x.lineTo(-80, -170); x.moveTo(55, -270); x.lineTo(80, -170); x.stroke(); // arms
    x.beginPath(); x.arc(0, -325, 38, 0, 7); x.stroke(); // head
    x.beginPath(); x.moveTo(-85, -352); x.lineTo(85, -352); x.stroke(); // hat brim
    x.beginPath(); x.moveTo(-36, -352); x.lineTo(-22, -400); x.lineTo(0, -388); x.lineTo(22, -400); x.lineTo(36, -352); x.stroke(); // campaign crown
    x.save(); x.lineWidth = 2; x.beginPath(); x.moveTo(-28, -235); x.lineTo(-10, -235); x.lineTo(-10, -210); x.lineTo(-28, -210); x.closePath(); x.stroke(); x.restore(); // badge
  }, 3);
  x.restore();
}
function boltIcon(cx, cy, s, a, col = YEL) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); const k = eb(Math.min(1, a)); x.scale(s * k, s * k); x.fillStyle = col; x.shadowColor = col; x.shadowBlur = 16; x.beginPath(); x.moveTo(6, -30); x.lineTo(-14, 4); x.lineTo(0, 4); x.lineTo(-6, 30); x.lineTo(14, -6); x.lineTo(0, -6); x.closePath(); x.fill(); x.restore(); }
// keep lib cards inside the Shorts safe zone (shrink + shift left, away from the action rail)
function safe(fn, cx = 540, cy = 1000, tx = 490, ty = 1000, s = 0.9) { x.save(); x.translate(tx, ty); x.scale(s, s); x.translate(-cx, -cy); fn(); x.restore(); }

export function frame(t) {
  blueprint(t, 'CASE #004');
  const tDis = T('disagrees'), tL1 = T('lightning'), t20 = T('20'), tYear = T('year'), tNoaa = T('noaa'), tMyth = T('myth'), tHere = T("here's"), tL2 = T('lightning', 2), tTall = T('tall'), tPointy = T('pointy'), tIso = T('isolated'), tEmp2 = T('empire', 2), tYou = T("you're"), tPark = T('park'), tSeven = T('seven'), tBetween = T('between'), t1942 = T('1942'), t1977 = T('1977'), tSomehow = T('somehow'), tSurv = T('survived'), tWe = T("we've"), tBack = T('backwards'), tTallest = T('tallest'), tA1 = T('again'), tA2 = T('again', 2), tA3 = T('again', 3), tFollow = T('follow');
  const hits = [tDis + 0.05, tL1 + 1.3, t20, tEmp2 + 0.05, tSeven, tA1, tA2, tA3];
  x.save(); shake(t, [tDis + 0.05, tMyth + 0.05, tBack + 0.05, tA3], 14);

  // S1 hook: case card, faint tower + bolt behind
  safe(() => hookCard(t, '#004', ['"Lightning never', ' strikes the same', ' place twice."'], tDis, tL1, () => { tower(540, 900, 0.42); }));
  if (t < tL1 + 0.3) { strike(t, tDis + 0.05, 300, 470, 540, 900 - TOWER_H * 0.42, 41); }

  // S2: the tower gets hit, counter 20+ a year
  if (t > tL1 - 0.3 && t < tNoaa + 0.4) { const a = P(t, tL1 - 0.3, tL1 + 0.1) * (1 - P(t, tNoaa - 0.1, tNoaa + 0.3)); x.save(); x.globalAlpha = a;
    cloud(470, 520, 520, eo(P(t, tL1 - 0.2, tL1 + 0.4)));
    reveal(P(t, tL1, tL1 + 1.0), 1440 - TOWER_H * 0.72 - 20, 1440, () => tower(TIPX, 1440, 0.72, 1, P(t, t20, t20 + 0.2) * (1 - P(t, t20 + 0.4, t20 + 1)))) ;
    const tip = 1440 - TOWER_H * 0.72;
    [tL1 + 1.3, tL1 + 1.9, t20, tYear].forEach((h, i) => strike(t, h, 300 + i * 90, 560, TIPX, tip, 100 + i));
    label('ROOF + MAST', 640, tip + 120, TIPX + 10, tip + 40, 'left', eo(P(t, tL1 + 0.9, tL1 + 1.3)));
    const cp = eo(P(t, t20 - 0.1, t20 + 0.3)); if (cp > 0) { bigText('20+', 700, 1010, 150, cp, YEL); micro('STRIKES  /  YEAR', 700, 1060, cp, 'rgba(255,226,122,0.9)', 26); }
    tally(Math.floor(lerp(0, 20, P(t, t20, tNoaa - 0.3))), 600, 1170, cp * 0.9);
    x.restore(); }

  // S3: NOAA files it as a myth
  if (t > tNoaa - 0.2 && t < tL2 + 0.3) { const a = P(t, tNoaa - 0.2, tNoaa + 0.2) * (1 - P(t, tL2 - 0.1, tL2 + 0.3)); x.save(); x.globalAlpha = a;
    const cp = eo(P(t, tNoaa - 0.1, tNoaa + 0.35)); x.save(); x.translate(-(1 - cp) * 800, 0); paper(480, 900, 700, 460, 0.025);
    x.translate(480, 900); x.rotate(0.025); x.textAlign = 'left';
    x.font = '24px CPB'; x.fillStyle = '#8A2A22'; x.fillText('NOAA  ·  U.S. WEATHER AGENCY', -300, -160);
    x.font = '30px CPB'; x.fillStyle = INK; x.fillText('MYTH OR FACT?', -300, -100);
    x.font = '40px CP'; x.fillText('"Lightning never strikes', -300, -40); x.fillText(' the same place twice."', -300, 8);
    x.font = '28px CP'; x.fillStyle = '#3A4256'; x.fillText('Lightning often strikes the same', -300, 90); x.fillText('place repeatedly.', -300, 128);
    x.restore();
    x.save(); stamp('MYTH', 640, 1080, 110, -0.14, t, tMyth); x.restore();
    if (t > tHere - 0.2) { const hp = eo(P(t, tHere - 0.1, tHere + 0.3)); micro('WHY?  →', 480, 1250, hp, LINE, 36); }
    x.restore(); }

  // S4: tall · pointy · isolated — open field vs the tower
  if (t > tL2 - 0.2 && t < tYou + 0.3) { const a = P(t, tL2 - 0.2, tL2 + 0.2) * (1 - P(t, tYou - 0.1, tYou + 0.3)); x.save(); x.globalAlpha = a;
    const gp = eo(P(t, tL2, tL2 + 0.6)); glowLine(() => { x.beginPath(); x.moveTo(90, 1380); x.lineTo(lerp(90, 830, gp), 1380); x.stroke(); }, 2.5);
    if (gp > 0.3) { [[150, 0.8], [250, 0.65]].forEach(([hx, s]) => house(hx, 1380, s)); tree(330, 1380, 0.8); house(760, 1380, 0.7); tree(820, 1380, 0.55); }
    reveal(P(t, tL2 + 0.3, tL2 + 1.2), 1380 - TOWER_H * 0.5 - 20, 1380, () => tower(560, 1380, 0.5, 1, P(t, tEmp2, tEmp2 + 0.3)));
    const tip = 1380 - TOWER_H * 0.5;
    // measuring arrow (TALL), spire ring (POINTY), empty radius (ISOLATED)
    const p1 = eo(P(t, tTall - 0.1, tTall + 0.3)); if (p1 > 0) { x.save(); x.globalAlpha *= p1; glowLine(() => { x.setLineDash([10, 10]); x.beginPath(); x.moveTo(690, 1380); x.lineTo(690, tip); x.stroke(); x.setLineDash([]); x.beginPath(); x.moveTo(675, tip + 20); x.lineTo(690, tip); x.lineTo(705, tip + 20); x.stroke(); }, 2.5, YEL); x.restore(); }
    const p2 = eo(P(t, tPointy - 0.1, tPointy + 0.3)); if (p2 > 0) { x.save(); x.globalAlpha *= p2; glowLine(() => { x.beginPath(); x.arc(560, tip + 30, 46 * eb(p2), 0, 7); x.stroke(); }, 3, YEL); x.restore(); }
    const p3 = eo(P(t, tIso - 0.1, tIso + 0.5)); if (p3 > 0) { x.save(); x.globalAlpha *= p3 * 0.8; glowLine(() => { x.setLineDash([6, 12]); x.beginPath(); x.ellipse(560, 1380, 200 * p3, 34 * p3, 0, 0, 7); x.stroke(); }, 2, YEL); x.restore(); }
    [['TALL', tTall], ['POINTY', tPointy], ['ISOLATED', tIso]].forEach(([w, tt], i) => { const pa = eo(P(t, tt - 0.05, tt + 0.25)); if (pa <= 0) return; tag(w, 110, 560 + i * 92, pa, i === 2 ? '#2F6FD6' : RED); check(110 + (w.length * 19 + 70), 592 + i * 92, 1, P(t, tEmp2, tEmp2 + 0.3)); });
    strike(t, tEmp2 + 0.05, 380, 520, 560, tip, 210);
    const ep = eo(P(t, tEmp2 - 0.1, tEmp2 + 0.3)); if (ep > 0) micro('EMPIRE STATE BUILDING', 560, 1440, ep, YEL, 28);
    x.restore(); }

  // S5: Roy Sullivan, 7 strikes 1942–1977
  if (t > tYou - 0.2 && t < tWe + 0.3) { const a = P(t, tYou - 0.2, tYou + 0.2) * (1 - P(t, tWe - 0.1, tWe + 0.3)); x.save(); x.globalAlpha = a;
    reveal(P(t, tYou - 0.1, tPark + 0.5), 900, 1360, () => ranger(300, 1360, 1.05, 1));
    const np = eo(P(t, tPark, tPark + 0.4)); if (np > 0) { bigText('ROY SULLIVAN', 660, 760, 70, np); micro('PARK RANGER  ·  VIRGINIA, USA', 660, 806, np, 'rgba(234,242,255,0.75)', 22); }
    // seven bolts land one by one around "seven"
    for (let i = 0; i < 7; i++) { const ti = tSeven + i * 0.12; const ba = eo(P(t, ti, ti + 0.15)); boltIcon(560 + (i % 4) * 70, 900 + Math.floor(i / 4) * 86, 1, ba); }
    const cp = eo(P(t, tSeven - 0.05, tSeven + 0.25)); if (cp > 0) bigText('×7', 840, 960, 96, cp, YEL);
    strike(t, tSeven, 170, 520, 300, 960, 300);
    // timeline 1942 → 1977
    const lp = eo(P(t, t1942 - 0.1, t1977 + 0.4)); if (lp > 0) { x.save(); x.globalAlpha *= eo(P(t, tBetween - 0.1, tBetween + 0.3));
      glowLine(() => { x.beginPath(); x.moveTo(500, 1140); x.lineTo(lerp(500, 840, lp), 1140); x.stroke(); });
      const yrs = [1942, 1969, 1970, 1972, 1973, 1976, 1977]; yrs.forEach((y, i) => { const u = (y - 1942) / 35; if (u > lp) return; boltIcon(500 + u * 340, 1140 - 30 - (i % 2) * 34, 0.55, 1); });
      micro('1942', 500, 1190, 1, LINE, 26); micro('1977', 840, 1190, P(t, t1977 - 0.05, t1977 + 0.2), LINE, 26); x.restore(); }
    tag('SURVIVED ALL 7', 500, 1250, eo(P(t, tSurv - 0.05, tSurv + 0.3)), '#1F9D6A');
    x.restore(); }

  // S6: verdict
  if (t < tA1) safe(() => verdictCard(t, tWe, tA1 - 0.35, ['"Lightning never', ' strikes the same', ' place twice."'], ['Backwards. Tall, pointy,', 'isolated spots get hit', 'again and again.'], tBack, tBack + 0.3, () => tower(540, 1500, 0.45)), 540, 1020, 490, 1000, 0.9);

  // S7: again, and again, and again — same spire, counter climbs
  if (t > tA1 - 0.6 && t < tFollow + 0.4) { const a = P(t, tA1 - 0.6, tA1 - 0.2) * (1 - P(t, tFollow - 0.1, tFollow + 0.3)); x.save(); x.globalAlpha = a;
    cloud(470, 520, 560, 1); tower(TIPX, 1440, 0.72, 1, 0);
    const tip = 1440 - TOWER_H * 0.72;
    [tA1, tA2, tA3].forEach((h, i) => strike(t, h, 280 + i * 110, 560, TIPX, tip, 400 + i * 7));
    [tA1, tA2, tA3].forEach((h, i) => { const pa = eo(P(t, h - 0.03, h + 0.2)); if (pa > 0) bigText('AGAIN', 740, 840 + i * 120, 64, pa, i === 2 ? YEL : LINE); });
    x.restore(); }
  flash(t, hits);
  x.restore();
  if (t > tFollow - 0.2) { x.save(); x.translate(-40, 0); outro(t, tFollow - 0.1, 'CASE #005'); x.restore(); }
  captions(t, phrases);
}
