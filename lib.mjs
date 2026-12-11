// Myth Files — shared drawing library (blueprint case-file style)
import { createCanvas, GlobalFonts } from '@napi-rs/canvas';
export const W = 1080, H = 1920, FPS = 30;
const FD = new URL('./node_modules/@fontsource/', import.meta.url).pathname;
GlobalFonts.registerFromPath(FD + 'barlow-condensed/files/barlow-condensed-latin-800-normal.woff2', 'BC8');
GlobalFonts.registerFromPath(FD + 'barlow-condensed/files/barlow-condensed-latin-700-normal.woff2', 'BC7');
GlobalFonts.registerFromPath(FD + 'barlow-condensed/files/barlow-condensed-latin-500-normal.woff2', 'BC5');
GlobalFonts.registerFromPath(FD + 'courier-prime/files/courier-prime-latin-400-normal.woff2', 'CP');
GlobalFonts.registerFromPath(FD + 'courier-prime/files/courier-prime-latin-700-normal.woff2', 'CPB');
GlobalFonts.registerFromPath(FD + 'ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2', 'PM');
export const cv = createCanvas(W, H), x = cv.getContext('2d');
export const LINE = '#EAF2FF', RED = '#E8453C', INK = '#1E2533', HOT = '#FF7A3D', COLD = '#5CC8FF';
export const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const P = (t, a, b) => cl((t - a) / (b - a));
export const eo = p => 1 - Math.pow(1 - p, 3);
export const eio = p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
export const eb = p => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2); };
export const lerp = (a, b, p) => a + (b - a) * p;
export function rng(s) { return () => { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
export function rr(x0, y0, w, h, r) { x.beginPath(); x.moveTo(x0 + r, y0); x.arcTo(x0 + w, y0, x0 + w, y0 + h, r); x.arcTo(x0 + w, y0 + h, x0, y0 + h, r); x.arcTo(x0, y0 + h, x0, y0, r); x.arcTo(x0, y0, x0 + w, y0, r); x.closePath(); }

// ---------- background ----------
const grain = (() => { const c = createCanvas(W, H), g = c.getContext('2d'); const r = rng(9); for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(255,255,255,${r() * 0.05})`; g.fillRect(r() * W, r() * H, 2, 2); } return c; })();
export function blueprint(t, caseNo) {
  x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.setLineDash([]); x.filter = 'none';
  let g = x.createRadialGradient(540, 900, 100, 540, 960, 1300); g.addColorStop(0, '#1A55A8'); g.addColorStop(1, '#0A2756');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  const oy = (t * 6) % 30;
  x.lineWidth = 1; x.strokeStyle = 'rgba(200,225,255,0.07)'; x.beginPath(); for (let i = 0; i <= W; i += 30) { x.moveTo(i, 0); x.lineTo(i, H); } for (let j = -30; j <= H; j += 30) { x.moveTo(0, j + oy); x.lineTo(W, j + oy); } x.stroke();
  x.lineWidth = 1.5; x.strokeStyle = 'rgba(200,225,255,0.14)'; x.beginPath(); for (let i = 0; i <= W; i += 150) { x.moveTo(i, 0); x.lineTo(i, H); } for (let j = -150; j <= H; j += 150) { x.moveTo(0, j + (t * 6) % 150); x.lineTo(W, j + (t * 6) % 150); } x.stroke();
  x.drawImage(grain, 0, 0);
  g = x.createRadialGradient(540, 960, 700, 540, 960, 1400); g.addColorStop(0, 'rgba(0,10,30,0)'); g.addColorStop(1, 'rgba(0,10,30,0.5)'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.font = '26px BC7'; x.fillStyle = 'rgba(234,242,255,0.8)'; x.textAlign = 'left'; x.fillText('MYTH FILES', 60, 110);
  x.font = '22px PM'; x.fillStyle = 'rgba(234,242,255,0.5)'; x.fillText(caseNo, 60, 140);
  x.strokeStyle = 'rgba(234,242,255,0.5)'; x.lineWidth = 2; x.strokeRect(46, 82, 150, 72);
}

// ---------- captions: phrase groups, active word on red block ----------
export function buildPhrases(words, maxWords = 5) {
  const out = []; let cur = [];
  words.forEach((w, i) => { cur.push(w); const end = /[.?!,…]$|\.\.\.$/.test(w[0]); if (end || cur.length >= maxWords) { out.push(cur); cur = []; } });
  if (cur.length) out.push(cur);
  return out.map((ws, i, arr) => ({ ws: ws.map(([txt, s, e]) => ({ txt: txt.replace(/[.,]+$/, '').replace(/\.\.\.$/, '').toUpperCase(), s, e })), start: ws[0][1], end: i + 1 < arr.length ? arr[i + 1][0][1] : ws[ws.length - 1][2] + 0.6 }));
}
export function captions(t, phrases, y = 330) {
  const ph = phrases.find(p => t >= p.start - 0.05 && t < p.end); if (!ph) return;
  const ap = eo(P(t, ph.start - 0.05, ph.start + 0.12));
  x.save(); x.font = '84px BC8'; const sp = 22; const ws = ph.ws.map(w => x.measureText(w.txt).width);
  const lines = []; let cur = [], cw = 0; ph.ws.forEach((w, i) => { if (cw + ws[i] > 920 && cur.length) { lines.push(cur); cur = []; cw = 0; } cur.push(i); cw += ws[i] + sp; }); lines.push(cur);
  let act = -1; ph.ws.forEach((w, i) => { if (t >= w.s - 0.03) act = i; });
  lines.forEach((ln, li) => { const tw = ln.reduce((a, i) => a + ws[i], 0) + sp * (ln.length - 1); let xx = 540 - tw / 2; const yy = y + li * 96 + (1 - ap) * 20;
    ln.forEach(i => { const vis = t >= ph.ws[i].s - 0.12; x.globalAlpha = ap * (vis ? 1 : 0.55);
      if (i === act) { const pop = eb(P(t, ph.ws[i].s - 0.03, ph.ws[i].s + 0.12)); x.fillStyle = RED; x.save(); x.translate(xx + ws[i] / 2, yy - 28); x.rotate(-0.02); x.scale(pop, pop); rr(-ws[i] / 2 - 12, -46, ws[i] + 24, 88, 6); x.fill(); x.restore(); }
      x.fillStyle = '#fff'; x.shadowColor = 'rgba(0,10,40,0.55)'; x.shadowBlur = i === act ? 0 : 14; x.textAlign = 'left'; x.fillText(ph.ws[i].txt, xx, yy); x.shadowBlur = 0; xx += ws[i] + sp; }); });
  x.restore();
}

// ---------- primitives ----------
export function glowLine(fn, w = 3, col = LINE) { x.save(); x.strokeStyle = col; x.lineWidth = w; x.lineCap = 'round'; x.lineJoin = 'round'; x.shadowColor = 'rgba(160,210,255,0.6)'; x.shadowBlur = 10; fn(); x.restore(); }
// plotter-style reveal: clip a band that grows downward, with pen glow at the edge
export function reveal(p, y0, y1, fn, x0 = 0, x1 = W) {
  if (p <= 0) return; const yy = lerp(y0, y1, eio(cl(p)));
  x.save(); x.beginPath(); x.rect(x0, y0 - 20, x1 - x0, yy - y0 + 20); x.clip(); fn(); x.restore();
  if (p < 1) { x.save(); const g = x.createLinearGradient(0, yy - 30, 0, yy); g.addColorStop(0, 'rgba(160,210,255,0)'); g.addColorStop(1, 'rgba(200,230,255,0.35)'); x.fillStyle = g; x.fillRect(x0, yy - 30, x1 - x0, 30); x.restore(); }
}
export function label(txt, lx, ly, px, py, dir = 'left', a = 1) {
  if (a <= 0) return; x.save(); x.globalAlpha *= a;
  glowLine(() => { x.lineWidth = 1.5; x.beginPath(); x.moveTo(px, py); x.lineTo(lx, ly); x.lineTo(lx + (dir === 'left' ? 60 : -60), ly); x.stroke(); x.beginPath(); x.arc(px, py, 6, 0, 7); x.stroke(); });
  x.font = '26px PM'; x.fillStyle = LINE; x.textAlign = dir; x.fillText(txt, lx + (dir === 'left' ? 70 : -70), ly + 9); x.restore();
}
export function paper(cx, cy, w, h, rot = 0, a = 1) {
  x.save(); x.globalAlpha = a; x.translate(cx, cy); x.rotate(rot); x.shadowColor = 'rgba(0,10,30,0.55)'; x.shadowBlur = 40; x.shadowOffsetY = 18;
  const g = x.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#F6EEDB'); g.addColorStop(1, '#E9DCBE'); x.fillStyle = g; rr(-w / 2, -h / 2, w, h, 6); x.fill(); x.shadowBlur = 0; x.shadowOffsetY = 0;
  const r = rng((w + h) | 0); for (let i = 0; i < 700; i++) { x.fillStyle = `rgba(110,80,30,${r() * 0.07})`; x.fillRect(-w / 2 + r() * w, -h / 2 + r() * h, 1.5, 1.5); }
  x.restore();
}
export function typed(str, t, t0, cps = 28) { const n = Math.floor((t - t0) * cps); return n <= 0 ? '' : str.slice(0, n); }
export function stamp(txt, cx, cy, size, rot, t, t0) {
  const p = P(t, t0, t0 + 0.18); if (p <= 0) return; const sc = lerp(2.2, 1, eio(p));
  x.save(); x.globalAlpha *= p * 0.93; x.translate(cx, cy); x.rotate(rot); x.scale(sc, sc); x.font = `${size}px BC8`; const tw = x.measureText(txt).width;
  x.strokeStyle = RED; x.lineWidth = size * 0.07; rr(-tw / 2 - size * 0.25, -size * 0.72, tw + size * 0.5, size * 1.0, 8); x.stroke(); x.fillStyle = RED; x.textAlign = 'center'; x.fillText(txt, 0, size * 0.12);
  x.globalCompositeOperation = 'destination-out'; const r = rng(77); for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(0,0,0,${0.3 + r() * 0.6})`; x.beginPath(); x.arc((r() - .5) * (tw + size * .5), (r() - .7) * size, r() * 4, 0, 7); x.fill(); }
  x.restore();
}
export function shake(t, hits, amp = 16) { let sx = 0, sy = 0; for (const h of hits) { const d = t - h; if (d > 0 && d < 0.35) { const e = (1 - d / 0.35) ** 2 * amp; sx += Math.sin(d * 95 + h) * e; sy += Math.cos(d * 80 + h * 2) * e; } } x.translate(sx, sy); }
export function bigText(txt, cx, cy, size, a = 1, col = LINE, font = 'BC8') { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.font = `${size}px ${font}`; x.textAlign = 'center'; x.fillStyle = col; x.shadowColor = 'rgba(0,10,40,0.5)'; x.shadowBlur = 16; x.fillText(txt, cx, cy); x.restore(); }
export function micro(txt, cx, cy, a = 1, col = 'rgba(234,242,255,0.75)', size = 24, align = 'center') { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.font = `${size}px PM`; x.textAlign = align; x.fillStyle = col; x.fillText(txt, cx, cy); x.restore(); }
export function outro(t, t0, nextCase) {
  const a = eo(P(t, t0, t0 + 0.4)); if (a <= 0) return;
  paper(540, 1000, 700, 300, -0.02, a);
  x.save(); x.globalAlpha = a; x.translate(540, 1000); x.rotate(-0.02); x.textAlign = 'center'; x.font = '28px CPB'; x.fillStyle = '#8A2A22'; x.fillText('NEXT FILE', 0, -70);
  x.font = '96px BC8'; x.fillStyle = INK; x.fillText(nextCase, 0, 30); x.font = '30px CP'; x.fillStyle = '#3A4256'; x.fillText('opening soon', 0, 90); x.restore();
  const bp = eb(P(t, t0 + 0.5, t0 + 0.9)), fw = P(t, t0 + 1.5, t0 + 1.7);
  if (bp > 0) { x.save(); x.translate(540, 1260); x.scale(bp, bp); x.fillStyle = fw > .5 ? '#2A2F3A' : RED; rr(-150, -44, 300, 88, 44); x.fill(); x.font = '40px BC8'; x.textAlign = 'center'; x.fillStyle = '#fff'; x.fillText(fw > .5 ? 'FOLLOWING' : 'FOLLOW', 0, 14); x.restore(); }
}

// ---------- reusable case-file hook + verdict ----------
export function hookCard(t, caseNo, claim, statusT, endT, behind) {
  if (t >= endT + 0.4) return;
  const a = 1 - P(t, endT - 0.1, endT + 0.3), sl = (1 - eo(P(t, 0, 0.45))) * 900;
  if (behind) { x.save(); x.globalAlpha = 0.35 * a; reveal(P(t, 0.2, 2.2), 380, 900, behind); x.restore(); }
  x.save(); x.globalAlpha = a; x.translate(0, sl); paper(540, 1230, 780, 620, -0.04);
  x.translate(540, 1230); x.rotate(-0.04);
  x.fillStyle = '#D9C9A3'; rr(-390, -340, 230, 50, 6); x.fill(); x.font = '28px CPB'; x.fillStyle = INK; x.textAlign = 'left'; x.fillText('CASE FILE ' + caseNo, -375, -305);
  x.font = '30px CPB'; x.fillText('CLAIM:', -330, -200);
  let t0 = 0.6; x.font = '50px CP';
  claim.forEach((ln, i) => { x.fillText(typed(ln, t, t0, 30), -330, -130 + i * 60); t0 += ln.length / 30; });
  x.font = '30px CPB'; if (t > statusT - 0.2) x.fillText('STATUS:', -330, 150); x.font = '34px CP'; x.fillStyle = '#8A2A22'; x.fillText(typed('under investigation', t, statusT - 0.1, 34), -330, 195);
  x.strokeStyle = '#9AA3B5'; x.lineWidth = 6; x.beginPath(); x.moveTo(330, -330); x.lineTo(330, -230); x.arc(345, -230, 15, Math.PI, 0, true); x.lineTo(360, -310); x.stroke();
  x.restore();
}
export function verdictCard(t, t0, t1, claim, verdict, stampT, verdictT, bg) {
  if (t < t0 - 0.2 || t > t1 + 0.3) return;
  const a = P(t, t0 - 0.2, t0 + 0.2) * (1 - P(t, t1 - 0.1, t1 + 0.3));
  if (bg) { x.save(); x.globalAlpha = a * 0.22; bg(); x.restore(); }
  x.save(); x.globalAlpha = a; paper(540, 1020, 780, 520, 0.03);
  x.translate(540, 1020); x.rotate(0.03); x.textAlign = 'left'; x.font = '30px CPB'; x.fillStyle = INK; x.fillText('CLAIM:', -330, -170); x.font = '50px CP'; claim.forEach((l, i) => x.fillText(l, -330, -100 + i * 58));
  x.font = '30px CPB'; x.fillText('VERDICT:', -330, 70); x.font = '34px CP'; x.fillStyle = '#3A4256'; let tt0 = verdictT; verdict.forEach((l, i) => { x.fillText(typed(l, t, tt0, 32), -330, 120 + i * 42); tt0 += l.length / 32 + 0.1; });
  x.restore();
  x.save(); x.globalAlpha = a; stamp('BUSTED', 560, 965, 200, -0.12, t, stampT); x.restore();
}
export function evidenceCard(cy, rot, ex, yr, who, lines, a, icon) {
  if (a <= 0) return; const sl = (1 - eo(a)) * 700;
  x.save(); x.translate(sl, 0); paper(540, cy, 880, 230, rot, 1);
  x.translate(540, cy); x.rotate(rot); x.textAlign = 'left';
  x.font = '24px CPB'; x.fillStyle = '#8A2A22'; x.fillText(ex, -400, -64); x.font = '60px BC8'; x.fillStyle = INK; x.fillText(yr, -400, 6);
  x.font = '32px CPB'; x.fillText(who, -150, -36); x.font = '28px CP'; x.fillStyle = '#3A4256'; lines.forEach((l, i) => x.fillText(l, -150, 8 + i * 36));
  if (icon) icon(); x.restore();
}
export function tag(txt, x0, y0, a, col = RED) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.font = '34px BC8'; const w = x.measureText(txt).width + 40; x.translate(-(1 - a) * 200, 0); x.fillStyle = col; rr(x0, y0, w, 64, 8); x.fill(); x.fillStyle = '#fff'; x.textAlign = 'left'; x.fillText(txt, x0 + 20, y0 + 45); x.restore(); }
export function makeT(words) { const norm = s => s.toLowerCase().replace(/[^a-z0-9'-]/g, ''); return (w, n = 1) => { let c = 0; for (const [txt, s] of words) if (norm(txt) === w && ++c === n) return s; throw new Error('word ' + w + n); }; }

// ---------- series card ("This is Myth Files.") — same look every episode ----------
export function seriesCard(t, t0, t1, caseNo) {
  const a = eo(P(t, t0 - 0.15, t0 + 0.2)) * (1 - P(t, t1, t1 + 0.3)); if (a <= 0) return;
  x.save(); x.globalAlpha = a;
  x.fillStyle = 'rgba(6,18,44,0.55)'; x.fillRect(0, 0, W, H);
  const sl = (1 - eo(P(t, t0 - 0.15, t0 + 0.25))) * -60; x.translate(450, 900 + sl);
  x.fillStyle = '#D9C9A3'; rr(-330, -170, 220, 56, 8); x.fill();
  x.font = '28px CPB'; x.fillStyle = INK; x.textAlign = 'left'; x.fillText(caseNo, -312, -132);
  paper(0, 0, 680, 260, 0, 1);
  x.textAlign = 'center'; x.font = '132px BC8'; x.fillStyle = INK; x.fillText('MYTH FILES', 0, 48);
  x.fillStyle = RED; x.fillRect(-250 * eo(P(t, t0 + 0.1, t0 + 0.45)), 78, 500 * eo(P(t, t0 + 0.1, t0 + 0.45)), 8);
  x.restore();
}
// ---------- two-exit close: "If you just learned it, welcome" + "Send this to someone who still believes it" ----------
export function twoExit(t, tWelcome, tSend, caseNo) {
  const a = eo(P(t, tWelcome - 0.2, tWelcome + 0.2)); if (a <= 0) return;
  x.save(); x.globalAlpha = a;
  paper(450, 900, 700, 250, -0.02, 1);
  x.save(); x.translate(450, 900); x.rotate(-0.02); x.textAlign = 'center';
  x.font = '28px CPB'; x.fillStyle = '#8A2A22'; x.fillText('JUST LEARNED IT?', 0, -60);
  x.font = '74px BC8'; x.fillStyle = INK; x.fillText('WELCOME TO MYTH FILES', 0, 20);
  const sp = eb(P(t, tWelcome + 0.6, tWelcome + 0.95)); if (sp > 0) { x.save(); x.translate(0, 80); x.scale(sp, sp); x.fillStyle = RED; rr(-130, -30, 260, 60, 30); x.fill(); x.font = '32px BC8'; x.fillStyle = '#fff'; x.fillText('SUBSCRIBE', 0, 11); x.restore(); }
  x.restore();
  const b = eo(P(t, tSend - 0.2, tSend + 0.25)); if (b > 0) { x.save(); x.globalAlpha = a * b; x.translate((1 - b) * 300, 0);
    paper(450, 1230, 700, 200, 0.02, 1); x.translate(450, 1230); x.rotate(0.02);
    // paper plane
    const fl = P(t, tSend + 0.3, tSend + 1.4); x.save(); x.translate(-250 + fl * 40, -10 - fl * 20); x.rotate(-0.25); x.fillStyle = '#4D7CFF'; x.beginPath(); x.moveTo(-40, 0); x.lineTo(44, -26); x.lineTo(8, 30); x.closePath(); x.fill(); x.fillStyle = '#2F57D6'; x.beginPath(); x.moveTo(44, -26); x.lineTo(-4, 8); x.lineTo(8, 30); x.closePath(); x.fill(); x.restore();
    x.textAlign = 'left'; x.font = '26px CPB'; x.fillStyle = '#8A2A22'; x.fillText('SEND THIS TO', -170, -30);
    x.font = '46px BC8'; x.fillStyle = INK; x.fillText('SOMEONE WHO STILL', -170, 22); x.fillText('BELIEVES IT', -170, 68);
    x.restore(); }
  x.restore();
}
