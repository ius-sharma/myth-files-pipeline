// CASE #003 — Can you see the Great Wall from space?
import fs from 'fs';
import { x, W, LINE, RED, INK, HOT, COLD, cl, P, eo, eio, eb, lerp, rng, rr, blueprint, buildPhrases, captions, glowLine, reveal, label, paper, stamp, shake, bigText, micro, outro, hookCard, verdictCard, tag, makeT } from '../lib.mjs';
const words = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url)));
export const DUR = 48.2;
const T = makeT(words); const phrases = buildPhrases(words, 5);

function earth(cy, r, night = 0) { // big earth arc from below
  x.save(); const g = x.createRadialGradient(540, cy + r, r * 0.6, 540, cy + r, r); g.addColorStop(0, night ? 'rgba(5,15,40,0.9)' : 'rgba(40,120,200,0.25)'); g.addColorStop(1, night ? 'rgba(10,30,70,0.9)' : 'rgba(90,170,255,0.25)');
  x.fillStyle = g; x.beginPath(); x.arc(540, cy + r, r, 0, 7); x.fill(); x.restore();
  glowLine(() => { x.beginPath(); x.arc(540, cy + r, r, Math.PI * 1.1, Math.PI * 1.9); x.stroke(); });
  x.save(); x.strokeStyle = 'rgba(120,200,255,0.35)'; x.lineWidth = 14; x.shadowColor = 'rgba(120,200,255,0.6)'; x.shadowBlur = 30; x.beginPath(); x.arc(540, cy + r, r + 10, Math.PI * 1.1, Math.PI * 1.9); x.stroke(); x.restore();
}
function capsule(cx, cy, s, a = 1) { x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s); glowLine(() => { x.beginPath(); x.moveTo(-40, 30); x.lineTo(-25, -30); x.lineTo(25, -30); x.lineTo(40, 30); x.closePath(); x.stroke(); x.strokeRect(-90, -8, 40, 16); x.strokeRect(50, -8, 40, 16); x.beginPath(); x.arc(0, 0, 9, 0, 7); x.stroke(); }); x.restore(); }
function wallPath(t0, t, x0, y0, len, amp) { // winding wall line drawn progressively
  const p = eio(P(t, t0, t0 + 1.4)); glowLine(() => { x.lineWidth = 3; x.beginPath(); for (let k = 0; k <= 200 * p; k++) { const u = k / 200; x.lineTo(x0 + len * u, y0 + Math.sin(u * 9) * amp + Math.sin(u * 23) * amp * 0.3); } x.stroke(); });
}
function moon(cx, cy, r, a) { if (a <= 0) return; x.save(); x.globalAlpha *= a; glowLine(() => { x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke(); x.lineWidth = 1.5; [[-.3, -.2, .18], [.25, .1, .12], [-.05, .35, .1]].forEach(([u, v, s]) => { x.beginPath(); x.arc(cx + u * r, cy + v * r, s * r, 0, 7); x.stroke(); }); }); x.restore(); }
function cross(cx, cy, s, a) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.strokeStyle = RED; x.lineWidth = 14; x.lineCap = 'round'; const k = eb(a) * s; x.beginPath(); x.moveTo(cx - k, cy - k); x.lineTo(cx + k, cy + k); x.moveTo(cx + k, cy - k); x.lineTo(cx - k, cy + k); x.stroke(); x.restore(); }

export function frame(t) {
  blueprint(t, 'CASE #003');
  const tWrong = T('wrong'), t2003 = T('2003'), tCouldnt = T("couldn't"), tNasa = T('nasa'), tLow = T('low'), tMoon = T('moon'), tDef = T('definitely'), tBut = T('but'), tThou = T('thousands'), tFew = T('few'), tFollows = T('follows'), tColours = T('colours'), t2004 = T('2004'), tZoom = T('zoom'), tSo = T('so'), tCant = T("can't"), tCity = T('city'), tFollow = T('follow');
  x.save(); shake(t, [tWrong + 0.03, tCant + 0.05], 14);
  hookCard(t, '#003', ['"The Great Wall is the', ' only man-made thing', ' visible from space."'], tWrong, t2003, () => wallPath(0.2, t, 300, 640, 720, 60));

  // S2: 2003 Yang Liwei in orbit
  if (t > t2003 - 0.2 && t < tNasa + 0.4) { const a = P(t, t2003 - 0.2, t2003 + 0.2) * (1 - P(t, tNasa - 0.1, tNasa + 0.3)); x.save(); x.globalAlpha = a;
    bigText('2003', 540, 620, 140, eo(P(t, t2003, t2003 + 0.3))); micro('YANG LIWEI  ·  CHINA\'S FIRST ASTRONAUT', 540, 668, eo(P(t, t2003 + 0.3, t2003 + 0.6)));
    reveal(P(t, t2003, t2003 + 1.2), 1150, 1900, () => earth(1250, 1400));
    capsule(540 + Math.sin(t * 0.6) * 30, 840, 1.3, eo(P(t, t2003 + 0.4, t2003 + 0.9)));
    const lp = eo(P(t, tCouldnt - 1.4, tCouldnt - 0.6)); glowLine(() => { x.setLineDash([8, 12]); x.beginPath(); x.moveTo(540, 880); x.lineTo(540, lerp(880, 1260, lp)); x.stroke(); });
    if (t > tCouldnt - 0.6) { x.save(); x.globalAlpha *= 0.6; x.strokeStyle = '#C9A77A'; x.lineWidth = 2; x.beginPath(); for (let k = 0; k <= 60; k++) x.lineTo(380 + k * 5.3, 1280 + Math.sin(k * 0.4) * 6); x.stroke(); x.restore(); }
    cross(540, 1280, 50, P(t, tCouldnt, tCouldnt + 0.3)); tag('NOT SEEN', 620, 1240, eo(P(t, tCouldnt + 0.1, tCouldnt + 0.4)));
    x.restore(); }

  // S3: NASA + Moon
  if (t > tNasa - 0.2 && t < tBut + 0.4) { const a = P(t, tNasa - 0.2, tNasa + 0.2) * (1 - P(t, tBut - 0.1, tBut + 0.3)); x.save(); x.globalAlpha = a;
    const cp = eo(P(t, tNasa, tNasa + 0.4)); x.save(); x.translate((1 - cp) * 700, 0); paper(540, 820, 820, 300, -0.02);
    x.translate(540, 820); x.rotate(-0.02); x.textAlign = 'left'; x.font = '24px CPB'; x.fillStyle = '#8A2A22'; x.fillText('NASA  ·  MAY 2005', -370, -90); x.font = '56px BC8'; x.fillStyle = INK; x.fillText('"A SPACE-BASED MYTH"', -370, -20);
    x.font = '28px CP'; x.fillStyle = '#3A4256'; x.fillText('Generally not visible to the', -370, 40); x.fillText('unaided eye in low Earth orbit.', -370, 78); x.restore();
    const mp = eo(P(t, tMoon - 0.4, tMoon)); moon(820, 1270, 110, mp);
    micro('FROM THE MOON', 820, 1430, mp); cross(820, 1270, 70, P(t, tDef, tDef + 0.3));
    x.restore(); }

  // S4: why — length vs width, colours
  if (t > tBut - 0.2 && t < t2004 + 0.4) { const a = P(t, tBut - 0.2, tBut + 0.2) * (1 - P(t, t2004 - 0.1, t2004 + 0.3)); x.save(); x.globalAlpha = a;
    wallPath(tBut + 0.1, t, 90, 760, 900, 70);
    const lp = eo(P(t, tThou - 0.1, tThou + 0.4)); if (lp > 0) { x.save(); x.globalAlpha = a * lp; glowLine(() => { x.beginPath(); x.moveTo(90, 900); x.lineTo(990, 900); x.moveTo(90, 885); x.lineTo(90, 915); x.moveTo(990, 885); x.lineTo(990, 915); x.stroke(); }); bigText('THOUSANDS OF KM LONG', 540, 960, 52, 1); x.restore(); }
    const wp = eo(P(t, tFew - 0.6, tFew)); if (wp > 0) { x.save(); x.globalAlpha = a * wp; // magnifier
      const cx = 540, cy = 1300, r = 170; glowLine(() => { x.lineWidth = 5; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.stroke(); x.beginPath(); x.moveTo(cx + r * 0.7, cy + r * 0.7); x.lineTo(cx + r * 1.1, cy + r * 1.1); x.lineWidth = 14; x.stroke(); });
      x.save(); x.beginPath(); x.arc(cx, cy, r - 4, 0, 7); x.clip(); x.fillStyle = '#B79A6B'; x.fillRect(cx - r, cy - r, 2 * r, 2 * r); x.fillStyle = '#C4A576'; x.fillRect(cx - 18, cy - r, 36, 2 * r); x.strokeStyle = '#8F7550'; x.lineWidth = 2; x.strokeRect(cx - 18, cy - r, 36, 2 * r); x.restore();
      glowLine(() => { x.beginPath(); x.moveTo(cx - 18, cy - r - 30); x.lineTo(cx + 18, cy - r - 30); x.stroke(); });
      bigText('A FEW METRES WIDE', 540, cy - r - 50, 46, 1, '#FFD27A'); x.restore(); }
    const cp2 = eo(P(t, tColours - 0.2, tColours + 0.2)); if (cp2 > 0) { x.save(); x.globalAlpha = a * cp2; [['WALL', '#C4A576', 300], ['LAND', '#B79A6B', 780]].forEach(([n, c, sx]) => { x.fillStyle = c; rr(sx - 90, 1530, 180, 80, 10); x.fill(); micro(n, sx, 1650, 1); }); bigText('≈', 540, 1590, 90, 1); x.restore(); }
    x.restore(); }

  // S5: 2004 Chiao + zoom lens
  if (t > t2004 - 0.2 && t < tSo + 0.4) { const a = P(t, t2004 - 0.2, t2004 + 0.2) * (1 - P(t, tSo - 0.1, tSo + 0.3)); x.save(); x.globalAlpha = a;
    bigText('2004', 540, 620, 140, eo(P(t, t2004, t2004 + 0.3))); micro('LEROY CHIAO  ·  INTERNATIONAL SPACE STATION', 540, 668, eo(P(t, t2004 + 0.3, t2004 + 0.6)));
    reveal(P(t, t2004 + 0.3, t2004 + 1.5), 760, 1100, () => glowLine(() => { x.strokeRect(240, 800, 200, 140); x.beginPath(); x.arc(340, 870, 45, 0, 7); x.stroke(); const zl = lerp(120, 420, eo(P(t, tZoom - 0.2, tZoom + 0.4))); x.strokeRect(440, 830, zl, 80); x.strokeRect(440 + zl, 815, 30, 110); }));
    const ph = eo(P(t, tZoom + 0.2, tZoom + 0.6)); if (ph > 0) { x.save(); x.globalAlpha = a * ph; x.translate(540, 1300); x.rotate(0.03); x.fillStyle = '#F4EEDF'; x.shadowColor = 'rgba(0,10,30,0.5)'; x.shadowBlur = 30; rr(-260, -180, 520, 360, 6); x.fill(); x.shadowBlur = 0;
      x.fillStyle = '#9C8763'; x.fillRect(-235, -155, 470, 270); x.strokeStyle = '#D9C59A'; x.lineWidth = 2.5; x.beginPath(); for (let k = 0; k <= 60; k++) x.lineTo(-235 + k * 7.8, -40 + Math.sin(k * 0.35) * 30); x.stroke();
      x.font = '26px CPB'; x.fillStyle = INK; x.textAlign = 'center'; x.fillText('WITH A ZOOM LENS', 0, 155); x.restore(); }
    x.restore(); }

  // S6: verdict then city lights
  if (t < tCity + 0.3) verdictCard(t, tSo, tCity, ['"You can see the Great', ' Wall from space."'], ['Not to the naked eye.', 'Photographed with a zoom lens.'], tCant, tCant + 0.5, () => earth(1300, 1400));
  if (t > tCity - 0.2 && t < tFollow + 0.4) { const a = P(t, tCity - 0.2, tCity + 0.3) * (1 - P(t, tFollow - 0.1, tFollow + 0.3)); x.save(); x.globalAlpha = a; earth(900, 1500, 1);
    const r = rng(12); for (let k = 0; k < 180; k++) { const an = Math.PI * (1.2 + r() * 0.6), rad = 1500 - 20 - r() * 500; const px = 540 + Math.cos(an) * rad, py = 900 + 1500 + Math.sin(an) * rad; if (py < 920) continue; const tw = 0.6 + 0.4 * Math.sin(t * 3 + k); const lp = P(t, tCity + k * 0.004, tCity + 0.2 + k * 0.004);
      x.save(); x.globalAlpha = a * lp * tw; x.fillStyle = '#FFD27A'; x.shadowColor = '#FFB347'; x.shadowBlur = 14; x.beginPath(); x.arc(px, py, 2 + r() * 4, 0, 7); x.fill(); x.restore(); }
    bigText('CITY LIGHTS: VISIBLE', 540, 820, 72, eo(P(t, T('see', 4) - 0.2, T('see', 4) + 0.2)), '#FFD27A'); x.restore(); }
  x.restore();
  if (t > tFollow - 0.2) outro(t, tFollow - 0.1, 'CASE #004');
  captions(t, phrases);
}
