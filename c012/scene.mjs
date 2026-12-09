// CASE #012 — We only use 10% of our brain?
import fs from 'fs';
import { x, W, LINE, RED, INK, cl, P, eo, eio, eb, lerp, rr, rng, blueprint, buildPhrases, captions, glowLine, stamp, shake, bigText, micro, outro, tag, makeT } from '../lib.mjs';
const words = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url)));
export const DUR = 34.8;
const T = makeT(words), phrases = buildPhrases(words, 4);
const AMB = '#FFD36E', OK = '#7CFFB0', HOTC = [255, 150, 70], CYN = [92, 200, 255], DIM = [22, 52, 104];
const mix = (a, b, p) => a.map((v, i) => Math.round(lerp(v, b[i], cl(p)))), rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
function scene(t, a0, a1, fn) { if (t < a0 - 0.2 || t > a1 + 0.2) return; x.save(); x.globalAlpha = (a0 <= 0 ? 1 : P(t, a0 - 0.2, a0 + 0.15)) * (1 - P(t, a1 - 0.15, a1 + 0.15)); fn(); x.restore(); }

// ---- hero: brain in profile, facing left (frontal lobe on the left). 10 wedge regions round a centre; lit[i] 0..1 ----
function brainPath() { x.beginPath(); x.moveTo(-250, 40); x.bezierCurveTo(-300, -60, -250, -190, -140, -222); x.bezierCurveTo(-60, -262, 60, -262, 140, -226); x.bezierCurveTo(240, -186, 300, -90, 284, 10); x.bezierCurveTo(276, 70, 236, 104, 180, 110); x.bezierCurveTo(120, 118, 70, 110, 30, 124); x.bezierCurveTo(-30, 146, -110, 150, -170, 128); x.bezierCurveTo(-220, 112, -240, 80, -250, 40); x.closePath(); }
function brain(cx, cy, s, lit, o = {}) { const { a = 1, hot = HOTC, pulse = 0, t = 0 } = o; if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s); x.lineJoin = x.lineCap = 'round';
  // cerebellum + stem
  x.fillStyle = rgb(mix(DIM, hot, Math.max(...lit) * 0.6)); x.strokeStyle = LINE; x.lineWidth = 5; x.beginPath(); x.moveTo(60, 140); x.lineTo(40, 250); x.lineTo(96, 250); x.lineTo(118, 130); x.fill(); x.stroke();
  x.beginPath(); x.ellipse(176, 118, 92, 56, 0.15, 0, 7); x.fill(); x.stroke(); x.strokeStyle = 'rgba(234,242,255,0.45)'; x.lineWidth = 3; for (let i = 0; i < 4; i++) { x.beginPath(); x.ellipse(176, 118, 80 - i * 16, 44 - i * 9, 0.15, 3.4, 6.0); x.stroke(); }
  x.save(); x.shadowColor = 'rgba(160,210,255,0.6)'; x.shadowBlur = 18; brainPath(); x.fillStyle = rgb(DIM); x.fill(); x.restore();
  x.save(); brainPath(); x.clip(); const cx0 = 10, cy0 = -40;
  for (let i = 0; i < 10; i++) { const a0 = -Math.PI + i * Math.PI * 2 / 10 - 0.3, a1 = a0 + Math.PI * 2 / 10, v = cl(lit[i] * (1 + pulse * 0.25 * Math.sin(t * 6 + i * 1.7))); x.fillStyle = rgb(mix(DIM, hot, v)); x.beginPath(); x.moveTo(cx0, cy0); x.arc(cx0, cy0, 500, a0, a1); x.closePath(); x.fill(); if (v > 0.05) { x.save(); x.globalAlpha *= v * 0.5; x.fillStyle = 'rgba(255,255,255,0.6)'; x.beginPath(); x.moveTo(cx0, cy0); x.arc(cx0, cy0, 500, a0 + 0.15, a1 - 0.15); x.closePath(); x.fill(); x.restore(); } }
  // gyri
  const r = rng(12); x.strokeStyle = 'rgba(8,22,50,0.38)'; x.lineWidth = 6; for (let k = 0; k < 18; k++) { const px = -230 + (k % 6) * 88 + r() * 30, py = -200 + Math.floor(k / 6) * 105 + r() * 30; x.beginPath(); x.moveTo(px, py); for (let j = 1; j <= 6; j++) x.quadraticCurveTo(px + j * 13 - 6, py + (j % 2 ? -26 : 26), px + j * 13, py + (j % 2 ? 4 : -4)); x.stroke(); }
  x.strokeStyle = 'rgba(234,242,255,0.35)'; x.lineWidth = 2; x.setLineDash([8, 8]); for (let i = 0; i < 10; i++) { const q = -Math.PI + i * Math.PI * 2 / 10 - 0.3; x.beginPath(); x.moveTo(cx0, cy0); x.lineTo(cx0 + Math.cos(q) * 500, cy0 + Math.sin(q) * 500); x.stroke(); } x.setLineDash([]); x.restore();
  x.strokeStyle = LINE; x.lineWidth = 6; brainPath(); x.stroke(); x.restore(); }
const all = v => Array(10).fill(v);
function bolt(cx, cy, s, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s); x.fillStyle = AMB; x.strokeStyle = '#fff'; x.lineWidth = 3; x.beginPath(); x.moveTo(8, -40); x.lineTo(-18, 6); x.lineTo(2, 6); x.lineTo(-8, 40); x.lineTo(20, -8); x.lineTo(0, -8); x.closePath(); x.fill(); x.stroke(); x.restore(); }
function card(cx, cy, w, h, rot, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.rotate(rot); x.shadowColor = 'rgba(0,10,30,0.5)'; x.shadowBlur = 34; x.shadowOffsetY = 14; const g = x.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#F6EEDB'); g.addColorStop(1, '#E9DCBE'); x.fillStyle = g; rr(-w / 2, -h / 2, w, h, 6); x.fill(); x.restore(); }

export function frame(t) {
  blueprint(t, 'CASE #012');
  const tMyth = T('myth'), tScans = T('scans'), tDis = T('disagree'), tYour = T('your'), t20 = T('20'), tEn = T('energy'), tHung = T('hungry'), tOrg = T('organ'), tAcr = T('across'), tDay = T('day'), tScans2 = T('scans', 2), tEvery = T('every'), tWork = T('working'), tEven = T('even'), tSleep = T('sleep'), tIn = T('in'), t1907 = T('1907'), tJames = T('james'), tWrote = T('wrote'), tSmall = T('small'), tNo = T('no'), tNum = T('number'), tGiven = T('given'), tEin = T('einstein'), tBlamed = T('blamed'), tRec = T('record'), tSaid = T('said'), tF = T('follow'), tAll = T('all');
  x.save(); shake(t, [tDis + 0.05, tRec + 0.05], 13);

  // S1: one wedge lit = "10%". Scans light the rest; BUSTED
  scene(t, 0, tYour, () => {
    const lit = all(0); lit[1] = eo(P(t, 0.1, 0.6)); for (let i = 0; i < 10; i++) if (i !== 1) lit[i] = eo(P(t, tScans + i * 0.07, tScans + 0.25 + i * 0.07));
    brain(450, 980, 1.25, lit, { t, pulse: P(t, tDis, tDis + 0.4) });
    const q = eo(P(t, 0.3, 0.7)) * (1 - P(t, tScans, tScans + 0.3)); if (q > 0) { x.save(); x.globalAlpha *= q; x.strokeStyle = AMB; x.lineWidth = 4; x.beginPath(); x.moveTo(300, 720); x.lineTo(250, 650); x.lineTo(215, 650); x.stroke(); x.restore(); bigText('10%', 140, 680, 96, q, AMB); }
    tag('CLAIM: YOU USE ONLY 10%', 80, 470, eo(P(t, 0.1, 0.4))); micro('BRAIN SCAN, ILLUSTRATION', 450, 620, eo(P(t, tScans, tScans + 0.3)), LINE, 26); stamp('BUSTED', 450, 1400, 110, -0.06, t, tDis);
  });

  // S2: 20% of the body's energy. Ring chart, bolts fly into a hungry brain
  scene(t, tYour, tAcr, () => {
    const cx = 450, cy = 1010, R = 260, f = eio(P(t, t20 - 0.1, tEn + 0.2)) * 0.2;
    x.save(); x.lineWidth = 70; x.strokeStyle = 'rgba(234,242,255,0.14)'; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.stroke(); x.strokeStyle = AMB; x.lineCap = 'butt'; x.shadowColor = 'rgba(255,211,110,0.6)'; x.shadowBlur = 20; x.beginPath(); x.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + f * Math.PI * 2); x.stroke(); x.restore();
    const bp = P(t, tHung - 0.3, tOrg + 0.6); brain(cx, cy + 10 + Math.sin(t * 9) * 6 * bp, 0.62, all(0.35 + 0.5 * bp), { t, pulse: bp });
    for (let i = 0; i < 6; i++) { const p = P(t, tHung - 0.2 + i * 0.16, tHung + 0.35 + i * 0.16); if (p <= 0 || p >= 1) continue; const q = i * 1.05 + 0.3; bolt(cx + Math.cos(q) * lerp(420, 60, eio(p)), cy + Math.sin(q) * lerp(420, 60, eio(p)), lerp(1.2, 0.4, p), 1 - p * 0.3); }
    bigText(`${Math.round(f * 100)}%`, 450, 610, 140, eo(P(t, t20 - 0.2, t20 + 0.1)), AMB); micro('OF YOUR ENERGY', 450, 660, eo(P(t, tEn - 0.2, tEn + 0.1)), LINE, 28);
    micro('SCIENTIFIC AMERICAN · MIT McGOVERN INSTITUTE', 450, 1345, eo(P(t, tEn, tEn + 0.3)), 'rgba(234,242,255,0.7)', 23);
    bigText('HUNGRY', 450, 1420, 100, eo(P(t, tHung - 0.1, tHung + 0.2)), OK);
  });

  // S3: 24-hour dial. As the hand sweeps, every region takes a turn; sleep keeps it going
  scene(t, tAcr, tIn, () => {
    const night = eio(P(t, tEven - 0.2, tSleep + 0.3)); if (night > 0) { x.save(); x.globalAlpha *= night * 0.45; x.fillStyle = '#020A1E'; x.fillRect(0, 0, W, 1920); x.restore(); }
    const dx = 450, dy = 640, R = 150, h = eio(P(t, tAcr, tWork + 0.3)) * 0.75 + night * 0.25;
    x.save(); x.strokeStyle = LINE; x.lineWidth = 5; x.fillStyle = 'rgba(234,242,255,0.08)'; x.beginPath(); x.arc(dx, dy, R, 0, 7); x.fill(); x.stroke(); for (let i = 0; i < 24; i++) { const q = i / 24 * 6.283 - 1.571; x.lineWidth = i % 6 ? 2 : 5; x.beginPath(); x.moveTo(dx + Math.cos(q) * (R - (i % 6 ? 14 : 26)), dy + Math.sin(q) * (R - (i % 6 ? 14 : 26))); x.lineTo(dx + Math.cos(q) * R, dy + Math.sin(q) * R); x.stroke(); }
    x.strokeStyle = AMB; x.lineWidth = 10; x.lineCap = 'round'; x.beginPath(); x.arc(dx, dy, R + 22, -1.571, -1.571 + h * 6.283); x.stroke(); const q = -1.571 + h * 6.283; x.strokeStyle = LINE; x.lineWidth = 8; x.beginPath(); x.moveTo(dx, dy); x.lineTo(dx + Math.cos(q) * (R - 30), dy + Math.sin(q) * (R - 30)); x.stroke(); x.restore();
    x.font = '30px PM'; x.textAlign = 'center'; x.fillStyle = LINE; x.fillText(String(Math.min(24, Math.floor(h * 24))).padStart(2, '0') + ':00', dx, dy + 60);
    if (night > 0) { x.save(); x.globalAlpha *= night; x.fillStyle = '#F3F0D8'; x.beginPath(); x.arc(dx + 240, dy - 70, 52, 0, 7); x.fill(); x.fillStyle = '#0B1B3A'; x.beginPath(); x.arc(dx + 266, dy - 90, 46, 0, 7); x.fill(); x.font = '56px BC8'; x.fillStyle = LINE; ['Z', 'z', 'z'].forEach((z, i) => x.fillText(z, dx - 260 + i * 40 + Math.sin(t * 2 + i) * 6, dy - 40 - i * 46)); x.restore(); }
    const lit = all(0).map((_, i) => { const c = (i * 0.37) % 1; return Math.max(0.25 + 0.15 * night, Math.exp(-Math.pow((h * 2.5 - c * 2.5 - Math.floor(h * 2.5 - c * 2.5 + 0.5)) * 4, 2))) * eo(P(t, tAcr - 0.1, tAcr + 0.4)); });
    brain(450, 1110, 0.92, lit, { t, hot: night > 0.5 ? CYN : HOTC, pulse: 0.6 });
    const seen = Math.min(10, Math.floor(eio(P(t, tScans2, tWork + 0.2)) * 10)); micro(`REGIONS ACTIVE TODAY: ${seen}/10`, 450, 1420, eo(P(t, tScans2 - 0.2, tScans2 + 0.1)), seen === 10 ? OK : LINE, 30);
    bigText('EVEN ASLEEP', 450, 1350, 84, eo(P(t, tSleep - 0.2, tSleep + 0.1)), '#9EDBFF');
  });

  // S4: 1907, William James. A small part... no number anywhere
  scene(t, tIn, tEin, () => {
    bigText('1907', 450, 560, 150, eo(P(t, tIn - 0.1, t1907 + 0.2)), AMB);
    const ca = eo(P(t, t1907, tJames)); card(450, 960, 640, 640, -0.025, ca);
    if (ca > 0) { x.save(); x.globalAlpha *= ca; x.translate(450, 960); x.rotate(-0.025); x.textAlign = 'left'; x.font = '26px CPB'; x.fillStyle = '#8A2A22'; x.fillText('THE ENERGIES OF MEN', -270, -250); x.font = '38px CPB'; x.fillStyle = INK; x.fillText('WILLIAM JAMES', -270, -200);
      x.fillStyle = 'rgba(58,66,86,0.35)'; const r = rng(3); for (let i = 0; i < 9; i++) { if (i === 4) continue; x.fillRect(-270, -130 + i * 46, 400 + r() * 140, 14); }
      const hp = P(t, tSmall - 0.4, tSmall + 0.2); x.fillStyle = 'rgba(255,211,110,0.75)'; x.fillRect(-276, -130 + 4 * 46 - 30, 560 * eio(hp), 44); x.font = '36px CP'; x.fillStyle = INK; x.fillText('"...only a small part..."', -270, -130 + 4 * 46 + 4); x.restore(); }
    // magnifier hunting for a %
    const mp = P(t, tNo - 0.25, tGiven + 0.4); if (mp > 0) { const mx = lerp(300, 620, Math.sin(mp * 5) * 0.5 + 0.5), my = lerp(830, 1120, mp), R = 95; x.save(); x.strokeStyle = LINE; x.lineWidth = 9; x.fillStyle = 'rgba(160,210,255,0.18)'; x.beginPath(); x.arc(mx, my, R, 0, 7); x.fill(); x.stroke(); x.lineWidth = 16; x.lineCap = 'round'; x.beginPath(); x.moveTo(mx + R * 0.7, my + R * 0.7); x.lineTo(mx + R * 1.15, my + R * 1.15); x.stroke(); x.restore(); }
    const np = eb(P(t, tGiven - 0.05, tGiven + 0.25)); if (np > 0) { x.save(); x.translate(450, 1380); x.scale(np, np); bigText('%', -120, 30, 120, 1, AMB); x.strokeStyle = '#FF6A60'; x.lineWidth = 16; x.lineCap = 'round'; x.beginPath(); x.moveTo(-170, -60); x.lineTo(-70, 40); x.moveTo(-70, -60); x.lineTo(-170, 40); x.stroke(); bigText('NO NUMBER', 110, 26, 76, 1, LINE); x.restore(); }
  });

  // S5: attribution card for Einstein with an empty source line
  scene(t, tEin, tF, () => {
    const ca = eo(P(t, tEin - 0.2, tEin + 0.25)); card(450, 960, 700, 560, 0.03, ca);
    if (ca > 0) { x.save(); x.globalAlpha *= ca; x.translate(450, 960); x.rotate(0.03); x.textAlign = 'left'; x.font = '28px CPB'; x.fillStyle = '#8A2A22'; x.fillText('QUOTE CHECK', -300, -200); x.font = '30px CPB'; x.fillStyle = INK; x.fillText('QUOTE:', -300, -130); x.font = '40px CP'; x.fillText('"We only use 10%"', -300, -80);
      x.font = '30px CPB'; x.fillText('ATTRIBUTED TO:', -300, 0); x.font = '40px CP'; x.fillStyle = '#3A4256'; const nm = 'Albert Einstein'; x.fillText(nm.slice(0, Math.max(0, Math.floor((t - tEin) * 26))), -300, 50);
      x.font = '30px CPB'; x.fillStyle = INK; x.fillText('SOURCE:', -300, 140); x.strokeStyle = '#3A4256'; x.lineWidth = 3; x.setLineDash([12, 10]); x.beginPath(); x.moveTo(-160, 140); x.lineTo(300, 140); x.stroke(); x.setLineDash([]); if (t > tRec - 0.4 && Math.sin(t * 14) > 0) { x.fillStyle = INK; x.fillRect(-150, 108, 4, 38); } x.restore(); }
    stamp('NO RECORD', 470, 1040, 120, -0.1, t, tRec);
    bigText('BLAMED', 450, 610, 110, eo(P(t, tBlamed - 0.15, tBlamed + 0.1)) * (1 - P(t, tRec - 0.2, tRec)), AMB);
  });

  x.restore();
  if (t > tF - 0.2) { x.save(); x.translate(-90, 0); outro(t, tF - 0.1, 'CASE #013'); x.restore(); const a = eo(P(t, tF + 0.3, tF + 0.7)); brain(450, 700, 0.55, all(eo(P(t, tAll - 0.2, tAll + 0.4))), { a, t, pulse: 1 }); bigText('100%', 450, 520, 90, eo(P(t, tAll, tAll + 0.3)), OK); }
  captions(t, phrases);
}
