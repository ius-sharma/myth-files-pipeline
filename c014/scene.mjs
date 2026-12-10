// CASE #014 — Dogs see only in black and white?
import fs from 'fs';
import { x, W, LINE, RED, INK, cl, P, eo, eio, eb, lerp, rr, rng, blueprint, buildPhrases, captions, glowLine, stamp, shake, bigText, micro, outro, tag, makeT, paper } from '../lib.mjs';
const words = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url)));
export const DUR = 36.1;
const T = makeT(words), phrases = buildPhrases(words, 3);
const AMB = '#FFD36E', OK = '#7CFFB0', DBLUE = '#4D7CFF', DYEL = '#F2D14B';
const mix = (a, b, p) => a.map((v, i) => Math.round(lerp(v, b[i], cl(p)))), rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const grey = c => { const l = Math.round(c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11); return [l, l, l]; };
// rough dog (dichromat) view: red/green collapse onto a yellow-brown axis, blue stays blue
const dogv = c => { const [r, g, b] = c; const L = 0.3 * r + 0.59 * g + 0.11 * b, yb = b - (r + g) / 2; const o = yb > 0 ? [L - yb * 0.3, L - yb * 0.15, L + yb * 0.6] : [L - yb * 0.35, L - yb * 0.25, L + yb * 0.5]; return o.map(v => Math.round(cl(v, 0, 255))); };
function scene(t, a0, a1, fn) { if (t < a0 - 0.2 || t > a1 + 0.2) return; x.save(); x.globalAlpha = (a0 <= 0 ? 1 : P(t, a0 - 0.2, a0 + 0.15)) * (1 - P(t, a1 - 0.15, a1 + 0.15)); fn(); x.restore(); }

// ---- hero: dog head in profile, facing left. fur colour passes through a "view" function ----
function dogHead(cx, cy, s, view, o = {}) { const { a = 1, t = 0, look = 0 } = o; if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s); x.lineJoin = x.lineCap = 'round';
  const fur = rgb(view(hex('#C98A4B'))), dark = rgb(view(hex('#7A4A22'))), nose = rgb(view(hex('#2A1C14')));
  x.shadowColor = 'rgba(160,210,255,0.5)'; x.shadowBlur = 16; x.strokeStyle = LINE; x.lineWidth = 6;
  // neck + head
  x.fillStyle = fur; x.beginPath(); x.moveTo(120, 260); x.bezierCurveTo(150, 150, 170, 60, 150, -20); x.bezierCurveTo(130, -110, 60, -150, -10, -140); x.bezierCurveTo(-70, -132, -110, -100, -140, -60);
  x.bezierCurveTo(-180, -50, -250, -40, -270, -10); x.bezierCurveTo(-285, 20, -260, 50, -220, 56); x.bezierCurveTo(-170, 64, -120, 60, -90, 70); x.bezierCurveTo(-60, 120, -20, 200, -10, 260); x.closePath(); x.fill(); x.shadowBlur = 0; x.stroke();
  // ear
  const sw = Math.sin(t * 3) * 0.05; x.save(); x.translate(60, -120); x.rotate(sw); x.fillStyle = dark; x.beginPath(); x.moveTo(-20, 0); x.bezierCurveTo(30, -30, 90, -10, 100, 60); x.bezierCurveTo(108, 130, 70, 170, 40, 160); x.bezierCurveTo(20, 120, 0, 60, -20, 0); x.closePath(); x.fill(); x.stroke(); x.restore();
  // nose, mouth, eye
  x.fillStyle = nose; x.beginPath(); x.ellipse(-262, -14, 22, 16, -0.2, 0, 7); x.fill();
  x.strokeStyle = 'rgba(30,20,10,0.7)'; x.lineWidth = 4; x.beginPath(); x.moveTo(-250, 30); x.quadraticCurveTo(-200, 52, -150, 44); x.stroke();
  x.fillStyle = '#1B1410'; x.beginPath(); x.ellipse(-110 + look * 6, -80, 13, 15, 0, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(-114 + look * 6, -85, 4, 0, 7); x.fill();
  // collar
  x.fillStyle = rgb(view(hex('#2F6BFF'))); x.strokeStyle = LINE; x.lineWidth = 4; x.beginPath(); x.moveTo(-40, 170); x.lineTo(150, 150); x.lineTo(152, 190); x.lineTo(-30, 212); x.closePath(); x.fill(); x.stroke();
  x.fillStyle = rgb(view(hex('#F2C230'))); x.beginPath(); x.arc(40, 222, 18, 0, 7); x.fill(); x.stroke();
  x.restore(); }
function ball(cx, cy, r, c, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; const g = x.createRadialGradient(cx - r * 0.35, cy - r * 0.35, r * 0.1, cx, cy, r); g.addColorStop(0, rgb(mix(c, [255, 255, 255], 0.35))); g.addColorStop(1, rgb(mix(c, [0, 0, 0], 0.3))); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.strokeStyle = rgb(mix(c, [255, 255, 255], 0.5), 0.6); x.lineWidth = 3; x.beginPath(); x.arc(cx, cy, r * 0.75, -0.6, 1.2); x.stroke(); x.restore(); }
// a cone photoreceptor glyph
function cone(cx, cy, s, c, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s); x.fillStyle = c; x.strokeStyle = LINE; x.lineWidth = 4; x.shadowColor = c; x.shadowBlur = 18; x.beginPath(); x.moveTo(0, -80); x.bezierCurveTo(30, -60, 34, 0, 30, 30); x.lineTo(-30, 30); x.bezierCurveTo(-34, 0, -30, -60, 0, -80); x.closePath(); x.fill(); x.shadowBlur = 0; x.stroke(); x.beginPath(); x.moveTo(0, 30); x.lineTo(0, 90); x.stroke(); x.beginPath(); x.arc(0, 98, 9, 0, 7); x.fillStyle = LINE; x.fill(); x.restore(); }

export function frame(t) {
  blueprint(t, 'CASE #014');
  const tCol = T('colour'), tJust = T('just'), tRed = T('red'), tYou = T("you've"), tThree = T('three'), tCones = T('cones'), tYour2 = T('your', 2), tTwo = T('two'),
    tIn = T('in'), t1989 = T('1989'), tLab = T('lab'), tProved = T('proved'), tApart = T('apart'), tBlues = T('blues'), tYel = T('yellows'),
    tIn2 = T('in', 2), t2013 = T('2013'), tEight = T('eight'), tChoose = T('choose'), tCol2 = T('colour', 3), tBright = T('brightness'), tWon = T('won'), tSix = T('six'), tNine = T('nine'), tTen = T('ten'),
    tReds = T("red's"), tProb = T('problem'), tBall = T('ball'), tGreen = T('green'), tBlends = T('blends'), tF = T('follow'), tBlue = T('blue'), tWins = T('wins');
  x.save(); shake(t, [tJust + 0.05, tWon + 0.05], 12);

  // S1: dog in greyscale (the claim) floods into dog-colour; a red ball stays dull
  scene(t, 0, tYou, () => {
    const c = eio(P(t, tCol - 0.3, tCol + 0.3)); const view = k => mix(grey(k), dogv(k), c);
    dogHead(520, 980, 1.25, view, { t });
    const rb = eo(P(t, tRed - 0.4, tRed - 0.1)); ball(220, 1390, 56, mix(grey(hex('#D63A2F')), dogv(hex('#D63A2F')), c), rb);
    micro('RED BALL, DOG VIEW', 300, 1400, rb, LINE, 24, 'left');
    tag('CLAIM: DOGS SEE IN BLACK & WHITE', 80, 470, eo(P(t, 0.1, 0.4)));
    micro('BLACK & WHITE', 450, 600, 1 - c, LINE, 30); micro('DOG COLOUR VISION (SIMULATED)', 450, 600, c, AMB, 28);
    stamp('BUSTED', 470, 760, 120, -0.08, t, tJust);
  });

  // S2: cones. you get 3 (S, M, L), dog gets 2
  scene(t, tYou, tIn, () => {
    const ya = eo(P(t, tYou - 0.2, tYou + 0.2)), da = eo(P(t, tYour2 - 0.2, tYour2 + 0.2));
    micro('YOU', 450, 560, ya, LINE, 34); bigText('3', 450, 660, 110, eb(P(t, tThree - 0.1, tThree + 0.2)), AMB);
    [['#5C8BFF', 290], ['#7CFF8A', 450], ['#FF5A4E', 610]].forEach(([c, cx], i) => cone(cx, 820, 1, c, eb(P(t, tThree + i * 0.12, tThree + 0.25 + i * 0.12))));
    micro('BLUE · GREEN · RED', 450, 950, eo(P(t, tCones - 0.2, tCones + 0.1)), 'rgba(234,242,255,0.75)', 24);
    glowLine(() => { x.beginPath(); x.moveTo(170, 1000); x.lineTo(lerp(170, 730, eio(P(t, tYour2 - 0.3, tYour2 + 0.2))), 1000); x.stroke(); }, 2);
    micro('YOUR DOG', 450, 1060, da, LINE, 34); bigText('2', 450, 1160, 110, eb(P(t, tTwo - 0.1, tTwo + 0.2)), AMB);
    [['#5C8BFF', 340], [DYEL, 560]].forEach(([c, cx], i) => cone(cx, 1300, 1, c, eb(P(t, tTwo - 0.1 + i * 0.12, tTwo + 0.15 + i * 0.12))));
    // the missing red one, dashed ghost
    const gh = eo(P(t, tTwo + 0.3, tTwo + 0.6)); if (gh > 0) { x.save(); x.globalAlpha *= gh * 0.6; x.setLineDash([10, 10]); x.strokeStyle = '#FF5A4E'; x.lineWidth = 4; x.beginPath(); x.arc(450, 1270, 46, 0, 7); x.stroke(); x.setLineDash([]); x.beginPath(); x.moveTo(420, 1240); x.lineTo(480, 1300); x.stroke(); x.restore(); }
  });

  // S3: 1989 lab test. three lit panels, the dog noses the odd one; then the spectrum, yours vs theirs
  scene(t, tIn, tIn2, () => {
    bigText('1989', 450, 560, 140, eo(P(t, tIn - 0.1, t1989 + 0.2)), AMB);
    micro('NEITZ, GEIST & JACOBS · UC SANTA BARBARA', 450, 610, eo(P(t, t1989, t1989 + 0.4)), 'rgba(234,242,255,0.75)', 22);
    const pa = eo(P(t, tLab - 0.2, tLab + 0.2)) * (1 - P(t, tBlues - 0.3, tBlues));
    if (pa > 0) { x.save(); x.globalAlpha *= pa; const cols = ['#E8E2C8', '#E8E2C8', '#6F9BFF']; const pick = eio(P(t, tProved, tApart));
      cols.forEach((c, i) => { const px = 250 + i * 200; x.fillStyle = '#0B1B3A'; rr(px - 80, 700, 160, 240, 10); x.fill(); x.strokeStyle = LINE; x.lineWidth = 4; x.stroke(); x.fillStyle = c; x.shadowColor = c; x.shadowBlur = 24; rr(px - 60, 720, 120, 160, 8); x.fill(); x.shadowBlur = 0; x.fillStyle = '#9AA3B5'; rr(px - 30, 900, 60, 26, 6); x.fill(); });
      dogHead(lerp(520, 640, pick), 1180, 0.55, k => dogv(k), { t, look: -1 });
      const ok = eb(P(t, tApart - 0.1, tApart + 0.2)); if (ok > 0) { x.save(); x.translate(650, 690); x.scale(ok, ok); x.strokeStyle = OK; x.lineWidth = 10; x.beginPath(); x.moveTo(-24, 0); x.lineTo(-6, 20); x.lineTo(28, -24); x.stroke(); x.restore(); }
      micro('PICK THE ODD COLOUR · ILLUSTRATION', 450, 1430, 1, 'rgba(234,242,255,0.6)', 20); x.restore(); }
    // spectra
    const sa = eo(P(t, tBlues - 0.3, tBlues)); if (sa > 0) { x.save(); x.globalAlpha *= sa; const x0 = 150, w = 600;
      for (let i = 0; i < w; i += 3) { const h = 260 - i / w * 260; const c = (() => { x.fillStyle = `hsl(${h},90%,55%)`; return x.fillStyle; })(); x.fillStyle = `hsl(${h},90%,55%)`; x.fillRect(x0 + i, 760, 3, 110); }
      const k = i => { const u = i / w; if (u < 0.45) return mix([70, 110, 255], [175, 175, 170], u / 0.45); return mix([175, 175, 170], [235, 205, 70], (u - 0.45) / 0.55); };
      const reveal = eio(P(t, tBlues, tYel + 0.2)); for (let i = 0; i < w * reveal; i += 3) { x.fillStyle = rgb(k(i)); x.fillRect(x0 + i, 1010, 3, 110); }
      x.strokeStyle = LINE; x.lineWidth = 3; x.strokeRect(x0, 760, w, 110); x.strokeRect(x0, 1010, w, 110);
      micro('YOU', x0, 740, 1, LINE, 28, 'left'); micro('YOUR DOG', x0, 990, 1, LINE, 28, 'left');
      micro('BLUE', x0 + 60, 1160, eo(P(t, tBlues, tBlues + 0.2)), DBLUE, 30); micro('YELLOW', x0 + 540, 1160, eo(P(t, tYel, tYel + 0.2)), DYEL, 30);
      micro('APPROXIMATE SIMULATION', 450, 1230, 1, 'rgba(234,242,255,0.6)', 20); x.restore(); }
  });

  // S4: 2013. dark yellow vs light blue training; test flips it; then the scoreboard of 8 dogs
  scene(t, tIn2, tReds, () => {
    bigText('2013', 450, 560, 140, eo(P(t, tIn2 - 0.1, t2013 + 0.2)), AMB);
    micro('PROC. ROYAL SOCIETY B · 8 DOGS', 450, 610, eo(P(t, t2013, t2013 + 0.4)), 'rgba(234,242,255,0.75)', 22);
    const ca = eo(P(t, tChoose - 0.4, tChoose)) * (1 - P(t, tSix - 0.3, tSix));
    if (ca > 0) { x.save(); x.globalAlpha *= ca; const sq = (cx, c, lb) => { x.fillStyle = c; x.shadowColor = 'rgba(0,10,30,0.5)'; x.shadowBlur = 20; rr(cx - 120, 740, 240, 240, 8); x.fill(); x.shadowBlur = 0; micro(lb, cx, 1020, 1, LINE, 26); };
      sq(290, '#FFE27A', 'SAME COLOUR'); sq(610, '#24408F', 'SAME BRIGHTNESS');
      micro('TRAINED ON: DARK YELLOW', 450, 700, 1, 'rgba(234,242,255,0.75)', 24);
      const pick = eio(P(t, tCol2, tBright + 0.4)); dogHead(lerp(450, 330, pick), 1230, 0.45, k => dogv(k), { t, look: -1 });
      const w = eb(P(t, tWon - 0.1, tWon + 0.2)); if (w > 0) { x.save(); x.translate(290, 860); x.scale(w, w); x.strokeStyle = OK; x.lineWidth = 12; x.beginPath(); x.moveTo(-40, 0); x.lineTo(-10, 32); x.lineTo(46, -40); x.stroke(); x.restore(); }
      x.restore(); }
    const sb = eo(P(t, tSix - 0.3, tSix)); if (sb > 0) { x.save(); x.globalAlpha *= sb; const sc = [100, 100, 100, 100, 90, 90, 80, 70];
      micro('TESTS WHERE EACH DOG CHOSE COLOUR', 450, 720, 1, LINE, 26);
      sc.forEach((v, i) => { const by = 770 + i * 72, g = eio(P(t, tSix + i * 0.08, tNine + 0.3 + i * 0.05)); const hi = v >= 90; x.fillStyle = 'rgba(234,242,255,0.1)'; rr(220, by, 500, 48, 6); x.fill(); x.fillStyle = hi ? OK : 'rgba(234,242,255,0.45)'; rr(220, by, 500 * v / 100 * g, 48, 6); x.fill();
        micro(`DOG ${i + 1}`, 205, by + 34, 1, LINE, 24, 'right'); micro(`${Math.round(v * g)}%`, 735, by + 34, 1, hi ? OK : LINE, 24, 'left'); });
      glowLine(() => { x.setLineDash([8, 8]); x.beginPath(); x.moveTo(220 + 450, 750); x.lineTo(220 + 450, 1360); x.stroke(); }, 2, AMB); micro('90%', 670, 1390, 1, AMB, 22);
      bigText('6 OF 8', 450, 1440, 70, eo(P(t, tTen - 0.2, tTen + 0.1)), OK); x.restore(); }
  });

  // S5: red ball on green grass, your view vs dog view; blends in
  scene(t, tReds, tF, () => {
    const pa = eo(P(t, tReds - 0.2, tReds + 0.2)); const grass = hex('#4CA03C'), red = hex('#D63A2F');
    const panel = (y, view, lb) => { x.save(); x.globalAlpha *= pa; x.beginPath(); rr(150, y, 600, 340, 14); x.save(); x.clip(); x.fillStyle = rgb(view([120, 170, 230])); x.fillRect(150, y, 600, 120); x.fillStyle = rgb(view(grass)); x.fillRect(150, y + 120, 600, 220);
      const r = rng(4); x.strokeStyle = rgb(view(mix(grass, [20, 60, 20], 0.4))); x.lineWidth = 3; for (let i = 0; i < 110; i++) { const gx = 150 + r() * 600, gy = y + 140 + r() * 200; x.beginPath(); x.moveTo(gx, gy); x.lineTo(gx + (r() - .5) * 10, gy - 14 - r() * 10); x.stroke(); }
      ball(450 + Math.sin(t * 2) * 8, y + 240, 46, view(red), eb(P(t, tBall - 0.4, tBall))); x.restore(); x.strokeStyle = LINE; x.lineWidth = 4; rr(150, y, 600, 340, 14); x.stroke(); micro(lb, 170, y - 16, 1, LINE, 26, 'left'); x.restore(); };
    panel(620, k => k, 'YOU SEE');
    panel(1050, k => dogv(k), 'YOUR DOG SEES (SIMULATED)');
    const bl = eo(P(t, tBlends - 0.1, tBlends + 0.3)); if (bl > 0) { x.save(); x.globalAlpha *= bl; x.strokeStyle = AMB; x.lineWidth = 5; x.setLineDash([12, 10]); x.beginPath(); x.arc(450, 1290, 80, 0, 7); x.stroke(); x.restore(); bigText('BLENDS IN', 640, 1180, 60, bl, AMB); }
  });

  x.restore();
  if (t > tF - 0.2) { x.save(); x.translate(-90, 0); outro(t, tF - 0.1, 'CASE #015'); x.restore();
    const a = eo(P(t, tF + 0.3, tF + 0.7)); dogHead(300, 690, 0.42, k => dogv(k), { a, t, look: 1 });
    const bp = P(t, tBlue - 0.3, tBlue + 0.6); if (bp > 0) ball(600, lerp(420, 700, eo(bp)) - Math.abs(Math.sin(bp * 9)) * 80 * (1 - bp), 52, dogv(hex('#2F6BFF')), cl(bp * 3));
    bigText('COLOUR WINS', 450, 540, 64, eo(P(t, tWins - 0.3, tWins)), DYEL); }
  captions(t, phrases);
}
function label(txt, lx, ly, px, py, dir, a) { if (a <= 0) return; x.save(); x.globalAlpha *= a; glowLine(() => { x.lineWidth = 1.5; x.beginPath(); x.moveTo(px, py); x.lineTo(lx, ly); x.lineTo(lx + 60, ly); x.stroke(); }); x.font = '24px PM'; x.fillStyle = LINE; x.textAlign = 'left'; x.fillText(txt, lx + 70, ly + 8); x.restore(); }
