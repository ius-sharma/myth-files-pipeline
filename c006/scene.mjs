// CASE #006 — "Blind as a bat"?
import fs from 'fs';
import { x, W, LINE, RED, INK, HOT, COLD, cl, P, eo, eio, eb, lerp, rng, rr, blueprint, buildPhrases, captions, glowLine, reveal, label, paper, stamp, shake, bigText, micro, outro, hookCard, tag, makeT } from '../lib.mjs';
const words = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url)));
export const DUR = 38.6;
const T = makeT(words); const phrases = buildPhrases(words, 5);
const AMB = '#FFD36E', GRN = '#7CFFB0', VIO = '#B79CFF';

// ---- hero: bat in plotter lines. Wing = finger bones + scalloped membrane; face 'micro' (big ears, tiny eye) or 'fox' (snout, big eye) ----
function wing(side, span, flap, col) {
  x.save(); x.scale(side, 1);
  const f = flap; // -1..1
  const sh = [34, -6], el = [span * 0.32, -40 - 50 * f], wr = [span * 0.55, -10 - 70 * f];
  const tips = [[span * 0.98, -30 - 90 * f], [span * 0.95, 60 - 40 * f], [span * 0.78, 120 - 10 * f], [span * 0.52, 140]];
  glowLine(() => {
    x.beginPath(); x.moveTo(...sh); x.lineTo(...el); x.lineTo(...wr); x.stroke();
    tips.forEach(tp => { x.beginPath(); x.moveTo(...wr); x.lineTo(...tp); x.stroke(); });
    x.beginPath(); x.moveTo(...el); x.lineTo(...tips[0]);
    const pts = [tips[0], tips[1], tips[2], tips[3], [30, 90]];
    for (let i = 0; i < pts.length - 1; i++) { const [ax, ay] = pts[i], [bx, by] = pts[i + 1]; x.moveTo(ax, ay); x.quadraticCurveTo((ax + bx) / 2 - 18, (ay + by) / 2 - 22, bx, by); }
    x.stroke();
  }, 2.6, col);
  x.restore();
}
function bat(cx, cy, s, t, opt = {}) {
  const { span = 300, face = 'micro', col = LINE, a = 1, flapSpeed = 5, eyeGlow = 0 } = opt; if (a <= 0) return;
  x.save(); x.globalAlpha *= a; x.translate(cx, cy + Math.sin(t * flapSpeed) * 8); x.scale(s, s);
  const fl = Math.sin(t * flapSpeed);
  wing(1, span, fl, col); wing(-1, span, fl, col);
  glowLine(() => {
    x.beginPath(); x.ellipse(0, 40, 34, 66, 0, 0, 7); x.stroke(); // body
    if (face === 'micro') { x.beginPath(); x.moveTo(-26, -40); x.lineTo(-36, -120); x.lineTo(-6, -60); x.moveTo(26, -40); x.lineTo(36, -120); x.lineTo(6, -60); x.stroke(); x.beginPath(); x.arc(0, -30, 32, 0, 7); x.stroke(); }
    else { x.beginPath(); x.moveTo(-22, -52); x.lineTo(-30, -96); x.lineTo(-8, -64); x.moveTo(22, -52); x.lineTo(30, -96); x.lineTo(8, -64); x.stroke(); x.beginPath(); x.moveTo(-30, -40); x.quadraticCurveTo(-32, -64, 0, -66); x.quadraticCurveTo(32, -64, 30, -40); x.lineTo(8, 4); x.lineTo(-8, 4); x.closePath(); x.stroke(); }
    x.beginPath(); x.moveTo(-14, 104); x.lineTo(-20, 130); x.moveTo(14, 104); x.lineTo(20, 130); x.stroke(); // feet
  }, 2.8, col);
  const er = face === 'micro' ? 5 : 9, ey = face === 'micro' ? -36 : -40;
  [-1, 1].forEach(k => { x.save(); x.fillStyle = eyeGlow > 0 ? AMB : col; x.shadowColor = AMB; x.shadowBlur = 30 * eyeGlow; x.beginPath(); x.arc(k * (face === 'micro' ? 12 : 14), ey, er * (1 + eyeGlow * 0.4), 0, 7); x.fill(); x.restore(); });
  x.restore();
}
function waves(cx, cy, dir, t, a, col = VIO, n = 4) { if (a <= 0) return; x.save(); x.globalAlpha *= a; for (let i = 0; i < n; i++) { const u = (t * 1.2 + i / n) % 1; x.save(); x.globalAlpha *= (1 - u); glowLine(() => { x.beginPath(); x.arc(cx, cy, 30 + u * 260, dir > 0 ? -0.5 : Math.PI - 0.5, dir > 0 ? 0.5 : Math.PI + 0.5); x.stroke(); }, 3, col); x.restore(); } x.restore(); }
function moth(cx, cy, t, a) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx + Math.sin(t * 3) * 14, cy + Math.cos(t * 4) * 10); const f = 0.6 + 0.4 * Math.abs(Math.sin(t * 14)); glowLine(() => { x.beginPath(); x.ellipse(0, 0, 6, 20, 0, 0, 7); x.stroke(); x.beginPath(); x.ellipse(-22 * f, -6, 20 * f, 14, -0.4, 0, 7); x.ellipse(22 * f, -6, 20 * f, 14, 0.4, 0, 7); x.stroke(); }, 2.2); x.restore(); }
function eyeIcon(cx, cy, s, a, col = AMB, crossed = 0) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s); glowLine(() => { x.beginPath(); x.moveTo(-50, 0); x.quadraticCurveTo(0, -42, 50, 0); x.quadraticCurveTo(0, 42, -50, 0); x.stroke(); x.beginPath(); x.arc(0, 0, 16, 0, 7); x.stroke(); }, 3.4, col); x.fillStyle = col; x.beginPath(); x.arc(0, 0, 7, 0, 7); x.fill();
  if (crossed > 0) { x.strokeStyle = RED; x.lineWidth = 8; x.lineCap = 'round'; x.beginPath(); x.moveTo(-56, -40); x.lineTo(lerp(-56, 56, crossed), lerp(-40, 40, crossed)); x.stroke(); } x.restore(); }
function check(cx, cy, s, a) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.strokeStyle = GRN; x.lineWidth = 9; x.lineCap = 'round'; const k = eb(a); x.translate(cx, cy); x.scale(k * s, k * s); x.beginPath(); x.moveTo(-18, 0); x.lineTo(-4, 16); x.lineTo(22, -20); x.stroke(); x.restore(); }
function moon(cx, cy, r, a) { if (a <= 0) return; x.save(); x.globalAlpha *= a; glowLine(() => { x.beginPath(); x.arc(cx, cy, r, 0.9, 5.4); x.arc(cx + r * 0.45, cy - r * 0.1, r * 0.82, 5.1, 1.2, true); x.stroke(); }, 2.4, AMB); x.restore(); }
function safe(fn, cx = 540, cy = 1000, tx = 490, ty = 1000, s = 0.9) { x.save(); x.translate(tx, ty); x.scale(s, s); x.translate(-cx, -cy); fn(); x.restore(); }

export function frame(t) {
  blueprint(t, 'CASE #006');
  const tBlind = T('blind'), tDark = T('darkness'), tThe = T('the'), tSurvey = T('survey'), tPlain = T('plainly'), tArent = T("aren't"), tTheir = T('their'), tEyes = T('eyes'), tPitch = T('pitch'), tWe = T('we'), tMis = T('misread'), tMany = T('many'), tSound = T('sound'), tFig = T('figured'), tEyes2 = T('eyes', 2), tMatter = T('matter'), tFly = T('flying'), tDont = T("don't"), tWings = T('wings'), tMetres = T('metres'), tUse = T('use'), tSight = T('sight'), tEgy = T('egyptian'), tSharp = T('sharp'), tSonar = T('sonar'), tBoth = T('both'), tFollow = T('follow');
  x.save(); shake(t, [tDark + 0.05, tArent + 0.05, tBoth + 0.05], 12);

  // S1 hook: case card + bat behind; BUSTED lands on "darkness"
  safe(() => hookCard(t, '#006', ['"Blind as a bat."'], tBlind + 0.2, tThe, () => { bat(540, 660, 1.0, t, { a: 1 }); }));
  if (t < tThe + 0.3) { const a = 1 - P(t, tThe - 0.1, tThe + 0.3); x.save(); x.globalAlpha = a;
    eyeIcon(720, 540, 0.9, eo(P(t, tBlind - 0.1, tBlind + 0.2)), AMB, P(t, tBlind, tBlind + 0.25) * (1 - P(t, tDark - 0.1, tDark)));
    stamp('BUSTED', 500, 1150, 170, -0.12, t, tDark); x.restore(); }

  // S2: the USGS FAQ card
  if (t > tThe - 0.2 && t < tTheir + 0.3) { const a = P(t, tThe - 0.2, tThe + 0.2) * (1 - P(t, tTheir - 0.1, tTheir + 0.3)); x.save(); x.globalAlpha = a;
    const cp = eo(P(t, tThe - 0.1, tThe + 0.35)); x.save(); x.translate(-(1 - cp) * 800, 0); paper(470, 880, 720, 440, -0.03);
    x.translate(470, 880); x.rotate(-0.03); x.textAlign = 'left';
    x.font = '24px CPB'; x.fillStyle = '#8A2A22'; x.fillText('U.S. GEOLOGICAL SURVEY  ·  FAQ', -310, -150);
    x.font = '44px CPB'; x.fillStyle = INK; x.fillText('Are bats blind?', -310, -80);
    x.font = '40px CP'; const ans = 'No, bats are not blind.'; let shown = ''; const n = Math.floor((t - tPlain) * 26); if (n > 0) shown = ans.slice(0, n); x.fillText(shown, -310, -10);
    x.font = '26px CP'; x.fillStyle = '#3A4256'; if (t > tArent) { x.fillText('Small eyes, very sensitive vision,', -310, 60); x.fillText('in conditions we might consider', -310, 96); x.fillText('pitch black.', -310, 132); }
    x.restore();
    x.save(); stamp('NOT BLIND', 600, 1180, 96, -0.1, t, tArent + 0.1); x.restore();
    x.restore(); }

  // S3: small eyes in pitch black: lights go out, the eyes stay lit
  if (t > tTheir - 0.2 && t < tWe + 0.3) { const a = P(t, tTheir - 0.2, tTheir + 0.2) * (1 - P(t, tWe - 0.1, tWe + 0.3)); x.save(); x.globalAlpha = a;
    const dk = eo(P(t, tPitch - 0.3, tPitch + 0.4)); x.save(); x.fillStyle = `rgba(2,8,24,${0.72 * dk})`; x.fillRect(0, 0, W, 1920); x.restore();
    moon(720, 620, 46, 1 - dk * 0.7);
    bat(450, 900, 1.25, t * 0.5, { face: 'micro', col: `rgba(234,242,255,${1 - dk * 0.75})`, eyeGlow: P(t, tEyes - 0.1, tEyes + 0.3), flapSpeed: 2 });
    label('SMALL EYES', 650, 760, 465, 855, 'left', eo(P(t, tEyes, tEyes + 0.3)));
    // light meter
    const mp = eo(P(t, tTheir, tTheir + 0.4)); if (mp > 0) { x.save(); x.globalAlpha *= mp; glowLine(() => { x.strokeRect(160, 1260, 600, 34); }, 2.4); const lv = lerp(0.85, 0.03, dk); x.fillStyle = AMB; x.fillRect(166, 1266, 588 * lv, 22); micro('LIGHT', 160, 1240, 1, LINE, 22, 'left'); micro(dk > 0.5 ? 'PITCH BLACK' : 'DUSK', 760, 1240, 1, AMB, 22, 'right'); x.restore(); }
    tag('STILL SEES', 160, 1340, eo(P(t, tPitch + 0.3, tPitch + 0.6)), '#1F9D6A');
    x.restore(); }

  // S4: why we got it wrong: sonar hunting at night
  if (t > tWe - 0.2 && t < tFly + 0.3) { const a = P(t, tWe - 0.2, tWe + 0.2) * (1 - P(t, tFly - 0.1, tFly + 0.3)); x.save(); x.globalAlpha = a;
    const mp = eo(P(t, tWe - 0.1, tMis + 0.2)) * (1 - P(t, tMany - 0.2, tMany + 0.2)); if (mp > 0) { bigText('OUR MISTAKE', 470, 640, 90, mp, RED); }
    bat(260, 960, 0.75, t, { face: 'micro', a: eo(P(t, tMany - 0.4, tMany)) });
    waves(330, 960, 1, t, P(t, tSound - 0.4, tSound));
    moth(700, 960, t, eo(P(t, tMany, tMany + 0.4)));
    tag('SONAR', 160, 1160, eo(P(t, tSound - 0.1, tSound + 0.25)), '#6B4FD6');
    const ep = eo(P(t, tEyes2 - 0.2, tEyes2 + 0.15)); eyeIcon(560, 1240, 0.8, ep, AMB, P(t, tMatter - 0.1, tMatter + 0.25));
    micro('"EYES DON\'T MATTER"?', 560, 1340, P(t, tMatter, tMatter + 0.3), 'rgba(234,242,255,0.8)', 26);
    x.restore(); }

  // S5: flying fox: huge wings, navigates by sight
  if (t > tFly - 0.2 && t < tEgy + 0.3) { const a = P(t, tFly - 0.2, tFly + 0.2) * (1 - P(t, tEgy - 0.1, tEgy + 0.3)); x.save(); x.globalAlpha = a;
    const np = eo(P(t, tFly - 0.1, tFly + 0.3)); if (np > 0) { bigText('FLYING FOX', 470, 580, 76, np, AMB); micro('OLD WORLD FRUIT BAT', 470, 624, np, 'rgba(234,242,255,0.7)', 22); }
    reveal(P(t, tFly, tFly + 1.0), 700, 1180, () => bat(470, 900, 1.0, t * 0.6, { face: 'fox', span: 340, col: LINE, eyeGlow: P(t, tSight - 0.1, tSight + 0.3), flapSpeed: 1.6 }));
    // crossed-out sonar
    const dp = eo(P(t, tDont - 0.1, tDont + 0.25)); if (dp > 0) { x.save(); x.globalAlpha *= dp * (1 - P(t, tWings - 0.2, tWings + 0.2)); waves(560, 860, 1, t, 0.8, VIO, 3); x.strokeStyle = RED; x.lineWidth = 9; x.lineCap = 'round'; x.beginPath(); x.moveTo(600, 760); x.lineTo(lerp(600, 800, dp), lerp(760, 960, dp)); x.stroke(); micro('NO SONAR', 700, 740, 1, RED, 26); x.restore(); }
    // wingspan dimension line
    const wp = eo(P(t, tWings - 0.1, tMetres + 0.2)); if (wp > 0) { x.save(); x.globalAlpha *= wp; const half = 340 * wp; glowLine(() => { x.beginPath(); x.moveTo(470 - half, 1220); x.lineTo(470 + half, 1220); x.moveTo(470 - half, 1200); x.lineTo(470 - half, 1240); x.moveTo(470 + half, 1200); x.lineTo(470 + half, 1240); x.stroke(); }, 2.6, AMB); x.restore();
      const mp2 = eo(P(t, tMetres - 0.2, tMetres + 0.2)); if (mp2 > 0) bigText('UP TO 1.5 M', 470, 1300, 64, mp2, AMB); }
    const sp = eo(P(t, tSight - 0.1, tSight + 0.25)); if (sp > 0) { tag('NAVIGATES BY SIGHT', 160, 1350, sp, '#1F9D6A'); }
    x.restore(); }

  // S6: Egyptian fruit bat: eyes AND sonar
  if (t > tEgy - 0.2 && t < tFollow + 0.3) { const a = P(t, tEgy - 0.2, tEgy + 0.2) * (1 - P(t, tFollow - 0.1, tFollow + 0.3)); x.save(); x.globalAlpha = a;
    const np = eo(P(t, tEgy - 0.1, tEgy + 0.3)); if (np > 0) { bigText('EGYPTIAN FRUIT BAT', 470, 580, 66, np); micro('ROUSETTUS AEGYPTIACUS', 470, 622, np, 'rgba(234,242,255,0.7)', 22); }
    bat(330, 930, 0.9, t, { face: 'fox', span: 300, eyeGlow: P(t, tSharp - 0.1, tSharp + 0.3), a: eo(P(t, tEgy, tEgy + 0.4)) });
    waves(350, 880, 1, t, P(t, tSonar - 0.2, tSonar + 0.1));
    
    tag('EYES', 160, 1310, eo(P(t, tSharp, tSharp + 0.25)), '#B8860B'); tag('SONAR', 420, 1310, eo(P(t, tSonar, tSonar + 0.25)), '#6B4FD6');
    check(300, 1342, 1, P(t, tBoth, tBoth + 0.3)); check(600, 1342, 1, P(t, tBoth + 0.1, tBoth + 0.4));
    const bp = eo(P(t, tBoth - 0.05, tBoth + 0.25)); if (bp > 0) bigText('BOTH', 690, 1120, 90, bp, GRN);
    x.restore(); }

  x.restore();
  if (t > tFollow - 0.2) { x.save(); x.translate(-40, 0); outro(t, tFollow - 0.1, 'CASE #007'); x.restore(); bat(440, 1440, 0.35, t, { a: eo(P(t, tFollow + 1.2, tFollow + 1.6)), eyeGlow: 1 }); }
  captions(t, phrases);
}
