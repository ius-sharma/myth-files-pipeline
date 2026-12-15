// CASE #024 — Will a mother bird abandon a baby you touched? (Zack-style script, blueprint visuals)
import fs from 'fs';
import { x, W, LINE, RED, INK, cl, P, eo, eio, eb, lerp, rr, rng, blueprint, buildPhrases, captions, glowLine, stamp, shake, bigText, micro, tag, makeT, paper, label } from '../lib.mjs';
const words = JSON.parse(fs.readFileSync(new URL('./words.json', import.meta.url)));
export const DUR = 27.7;
const T = makeT(words), phrases = buildPhrases(words, 4);
const BROWN = '#8A6244', BROWND = '#5E4230', SPECK = '#F3E2C4', ORNG = '#E8743B', GREY = '#5B5F6B', BEAK = '#F2C14E', SKIN = '#E7A97F', SKIND = '#C9876A', PINK = '#F2A7A0', GRASS = '#2E8B57', GRASSD = '#1F6B42', BARK = '#6B4A33', OK = '#7CFFB0', AMB = '#FFD36E';
function scene(t, a0, a1, fn) { if (t < a0 - 0.2 || t > a1 + 0.2) return; x.save(); x.globalAlpha = (a0 <= 0 ? 1 : P(t, a0 - 0.2, a0 + 0.15)) * (1 - P(t, a1 - 0.15, a1 + 0.15)); fn(); x.restore(); }

// grass band with blades swaying
function grass(t, y = 1250, x0 = 40, x1 = 860) { x.fillStyle = GRASSD; x.fillRect(x0, y, x1 - x0, 140); x.fillStyle = GRASS; const r = rng(4);
  for (let gx = x0; gx < x1; gx += 14) { const h = 30 + r() * 40, sw = Math.sin(t * 2 + gx * 0.05) * 6; x.beginPath(); x.moveTo(gx, y + 10); x.quadraticCurveTo(gx + 4 + sw * 0.5, y - h * 0.5, gx + 6 + sw, y - h); x.lineTo(gx + 10, y + 10); x.closePath(); x.fill(); } }

// baby/adult robin, side view facing right; (cx,cy) = feet on the ground
function robin(cx, cy, s, t, o = {}) { const { a = 1, flap = 0, adult = false, bald = false, beakOpen = 0, dir = 1, ghost = false } = o; if (a <= 0) return;
  x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s * dir, s);
  if (ghost) { x.setLineDash([10, 8]); }
  // legs
  x.strokeStyle = adult ? '#C9A27A' : '#E0B48A'; x.lineWidth = 5; x.beginPath(); x.moveTo(-8, -24); x.lineTo(-12, 0); x.moveTo(10, -24); x.lineTo(12, 0); x.stroke();
  // tail
  x.fillStyle = adult ? GREY : (bald ? PINK : BROWND); x.beginPath(); x.moveTo(-50, -50); x.lineTo(adult ? -110 : -76, adult ? -70 : -58); x.lineTo(adult ? -104 : -72, adult ? -44 : -42); x.closePath(); x.fill();
  // body
  const bodyCol = bald ? PINK : adult ? GREY : BROWN; x.fillStyle = bodyCol; x.beginPath(); x.ellipse(0, -58, adult ? 62 : 56, adult ? 40 : 44, adult ? -0.25 : -0.1, 0, 7); x.fill();
  // breast
  x.fillStyle = bald ? '#F7C4BD' : adult ? ORNG : SPECK; x.beginPath(); x.ellipse(22, -48, 34, 30, -0.3, 0, 7); x.fill();
  if (!adult && !bald) { x.fillStyle = BROWND; const r = rng(3); for (let k = 0; k < 14; k++) { x.beginPath(); x.arc(8 + r() * 34, -66 + r() * 40, 3, 0, 7); x.fill(); } }
  // fluff
  if (!adult && !bald) { x.strokeStyle = 'rgba(243,226,196,0.6)'; x.lineWidth = 2; for (let k = 0; k < 9; k++) { const ang = -2.6 + k * 0.32; x.beginPath(); x.moveTo(Math.cos(ang) * 52, -58 + Math.sin(ang) * 42); x.lineTo(Math.cos(ang) * 64, -58 + Math.sin(ang) * 52); x.stroke(); } }
  // wing (flap)
  x.save(); x.translate(-8, -68); x.rotate(-0.2 - flap * 1.1); x.fillStyle = bald ? '#E89C93' : adult ? '#4A4E59' : BROWND; x.beginPath(); x.ellipse(-14, 8, bald ? 18 : 36, bald ? 10 : 18, 0.2, 0, 7); x.fill(); x.restore();
  // head
  const hx = adult ? 56 : 44, hy = adult ? -96 : -98; x.fillStyle = bald ? PINK : adult ? '#2F323A' : BROWN; x.beginPath(); x.arc(hx, hy, adult ? 28 : 30, 0, 7); x.fill();
  x.fillStyle = '#fff'; x.beginPath(); x.arc(hx + 10, hy - 6, 8, 0, 7); x.fill(); x.fillStyle = INK; x.beginPath(); x.arc(hx + 12, hy - 6, 5, 0, 7); x.fill();
  // beak
  x.fillStyle = BEAK; x.beginPath(); x.moveTo(hx + 24, hy - 6 - beakOpen * 8); x.lineTo(hx + 52, hy + 2 - beakOpen * 10); x.lineTo(hx + 24, hy + 2); x.closePath(); x.fill();
  x.beginPath(); x.moveTo(hx + 24, hy + 4); x.lineTo(hx + 48, hy + 6 + beakOpen * 12); x.lineTo(hx + 24, hy + 12); x.closePath(); x.fill();
  if (!adult) { x.fillStyle = '#FFE27A'; x.beginPath(); x.arc(hx + 25, hy + 5, 5, 0, 7); x.fill(); }
  x.restore(); }

// hand reaching down from top-right: fingertip at (fx, fy)
function hand(fx, fy, a = 1, open = 0) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(fx, fy);
  x.fillStyle = SKIN; x.beginPath(); x.moveTo(-10, 0); x.quadraticCurveTo(-30, -40, -20, -120); x.lineTo(140, -420); x.lineTo(320, -420); x.lineTo(150, -120); x.quadraticCurveTo(80, -60, 40, -30); x.quadraticCurveTo(20, 10, -10, 0); x.fill();
  x.strokeStyle = SKIND; x.lineWidth = 4; for (let k = 0; k < 3; k++) { x.beginPath(); x.moveTo(20 + k * 30, -60 - k * 20 - open * 20); x.quadraticCurveTo(60 + k * 30, -110 - k * 20, 90 + k * 30, -150 - k * 20); x.stroke(); }
  x.fillStyle = '#F6D2B8'; x.beginPath(); x.ellipse(2, -10, 14, 9, -0.6, 0, 7); x.fill(); x.restore(); }

function nest(cx, cy, s = 1, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s); x.fillStyle = '#7A5530'; x.beginPath(); x.ellipse(0, 0, 110, 46, 0, 0, Math.PI); x.fill();
  x.strokeStyle = '#B08550'; x.lineWidth = 4; for (let k = 0; k < 10; k++) { x.beginPath(); x.moveTo(-100 + k * 20, 4); x.quadraticCurveTo(-80 + k * 20, 30, -60 + k * 18, 8); x.stroke(); } x.fillStyle = '#5A3D22'; x.beginPath(); x.ellipse(0, 2, 96, 14, 0, 0, 7); x.fill(); x.restore(); }
function branch(t) { x.fillStyle = BARK; x.beginPath(); x.moveTo(40, 760); x.lineTo(600, 700); x.lineTo(600, 724); x.lineTo(40, 800); x.closePath(); x.fill(); x.fillStyle = '#3F8F5A'; for (const [lx, ly] of [[520, 680], [300, 700], [160, 730], [440, 720]]) { x.beginPath(); x.ellipse(lx + Math.sin(t * 2 + lx) * 3, ly, 40, 18, -0.4, 0, 7); x.fill(); } }
function check(cx, cy, s, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.translate(cx, cy); x.scale(s, s); x.fillStyle = '#2E9E5B'; x.beginPath(); x.arc(0, 0, 40, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 9; x.lineCap = 'round'; x.beginPath(); x.moveTo(-17, 1); x.lineTo(-4, 15); x.lineTo(19, -13); x.stroke(); x.restore(); }
function worm(cx, cy, t, a = 1) { if (a <= 0) return; x.save(); x.globalAlpha *= a; x.strokeStyle = '#E98A8A'; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); for (let i = 0; i < 8; i++) x.lineTo(cx + i * 5, cy + Math.sin(i + t * 10) * 6 + i * 3); x.stroke(); x.restore(); }

export function frame(t) {
  blueprint(t, 'CASE #024');
  const tFind = T('find'), tBird = T('bird'), tGround = T('ground'), tProb = T('probably'), tMother = T('mother'), tSmell = T('smell'), tHand = T('hand'), tLeave = T('leave'),
    tBut = T('but'), tOften = T('often'), tFled = T('fledgling'), tA = T('a', 3), tRobin = T('robin'), tHops = T('hops'), t2 = T('2'), tWeeks = T('weeks'), tBefore = T('before'), tFlies = T('flies'), tWell = T('well'),
    tHides = T('hides'), tParents = T('parents'), tFeed = T('feeding'), tIf = T('if', 2), tFeathers = T('feathers'), tPut = T('put'), tBack = T('back'), tNest2 = T('nest', 2),
    tAnd = T('and', 3), tParents2 = T('parents', 2), tWont = T("won't"), tAband = T('abandon'), tTouched = T('touched');
  x.save(); shake(t, [tTouched + 0.12], 10);
  const hop = (t, k = 1) => -Math.abs(Math.sin(t * 3.2 * k)) * 26;

  // S1 (frame 1): fledgling hopping on the grass, a hand already reaching down for it; mother on a branch, "smell" lines, ghost of her leaving
  scene(t, 0, tBut - 0.1, () => {
    grass(t); const bx = 360 + Math.sin(t * 0.8) * 30; robin(bx, 1250 + hop(t), 1.5, t, { flap: Math.abs(Math.sin(t * 9)) * 0.5 });
    const hd = eio(P(t, 0, tGround + 0.4)); hand(lerp(660, bx + 110, hd), lerp(820, 1090, hd), 1, Math.sin(t * 3) * 0.5 + 0.5);
    const ma = eo(P(t, tMother - 0.25, tMother + 0.1)); if (ma > 0) { x.save(); x.globalAlpha *= ma; x.fillStyle = BARK; x.fillRect(40, 660, 280, 22); x.restore();
      const fly = P(t, tLeave - 0.05, tLeave + 0.8); robin(lerp(160, -120, eio(fly)), lerp(662, 420, eio(fly)), 1.05, t, { adult: true, a: ma * (fly > 0 ? 0.55 : 1), flap: fly > 0 ? Math.abs(Math.sin(t * 14)) : 0, ghost: fly > 0 }); }
    const sa = P(t, tSmell - 0.1, tSmell + 0.2) * (1 - P(t, tLeave + 0.4, tLeave + 0.7)); if (sa > 0) { x.save(); x.globalAlpha *= sa; x.strokeStyle = AMB; x.lineWidth = 5; for (let k = 0; k < 3; k++) { x.beginPath(); for (let i = 0; i <= 20; i++) { const f = i / 20, px = lerp(620, 260, f), py = lerp(980 + k * 26, 640 + k * 16, f) + Math.sin(f * 12 - t * 8 + k) * 10; i ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); } x.restore(); bigText('?', 300, 560, 90, sa, AMB); }
    tag('MYTH: TOUCH IT AND MOM LEAVES', 60, 1374, eo(P(t, tProb - 0.1, tProb + 0.2)) * (1 - P(t, tLeave + 0.5, tBut)));
  });

  // S2: "But often, it's a fledgling." — close-up with field-guide labels
  scene(t, tBut - 0.15, tA - 0.1, () => {
    const z = eo(P(t, tBut - 0.15, tBut + 0.4)); grass(t, 1300);
    robin(430, 1300 + hop(t, 0.7) * 0.5, lerp(1.6, 3.2, z), t, { flap: Math.abs(Math.sin(t * 7)) * 0.3 });
    label('FULL FEATHERS', 540, 640, 470, 960, 'left', eo(P(t, tOften - 0.1, tOften + 0.2)));
    label('STUBBY TAIL', 120, 1080, 230, 1130, 'left', eo(P(t, tOften + 0.3, tOften + 0.6)));
    label('HOPS, CAN\'T FLY YET', 560, 1180, 470, 1250, 'left', eo(P(t, tFled - 0.3, tFled)));
    stamp('FLEDGLING', 430, 760, 110, -0.08, t, tFled + 0.2);
  });

  // S3: young robin hops out of the nest at ~2 weeks, flutters down; can't fly well yet
  scene(t, tA - 0.15, tHides - 0.1, () => {
    branch(t); grass(t); nest(330, 716, 1);
    const out = P(t, tHops - 0.05, tBefore); const fx = lerp(330, 470, eio(out)), fy = out < 0.35 ? lerp(700, 640, eo(out / 0.35)) : lerp(640, 1250, eio((out - 0.35) / 0.65));
    robin(fx, fy, 1.1, t, { flap: out > 0.2 && out < 1 ? Math.abs(Math.sin(t * 16)) : 0.1 });
    if (t > tBefore) robin(470 + Math.sin(t * 1.5) * 20, 1250 + hop(t), 1.1, t, { flap: P(t, tFlies - 0.1, tWell + 0.3) * Math.abs(Math.sin(t * 18)) * 0.9, a: 0 });
    const ca = eb(P(t, t2 - 0.15, t2 + 0.15)); if (ca > 0) { x.save(); x.translate(680, 940); x.scale(ca, ca); x.rotate(0.05); paper(0, 0, 260, 170, 0); x.fillStyle = RED; x.fillRect(-130, -85, 260, 30); x.font = '26px CPB'; x.fillStyle = '#fff'; x.textAlign = 'center'; x.fillText('AGE', 0, -62);
      const d = Math.min(13, 1 + Math.floor(P(t, t2 - 0.1, tWeeks + 0.3) * 13)); x.font = '64px BC8'; x.fillStyle = INK; x.fillText(d >= 13 ? '~2 WEEKS' : 'DAY ' + d, 0, 30); x.font = '24px CP'; x.fillStyle = '#3A4256'; x.fillText('leaves the nest', 0, 66); x.restore(); }
    // weak flight: wobble arrows + "can't fly well yet"
    const wa = eo(P(t, tFlies - 0.15, tFlies + 0.15)); if (wa > 0) { x.save(); x.globalAlpha *= wa; x.setLineDash([12, 10]); glowLine(() => { x.beginPath(); x.moveTo(420, 1150); x.quadraticCurveTo(520, 1020, 600, 1170); x.stroke(); }, 4, AMB); x.setLineDash([]); x.restore();
      micro('FLAP… FLAP… THUD', 600, 1220, wa, AMB, 28); }
    label('NOT A STRONG FLYER YET', 520, 1100, 480, 1180, 'left', eo(P(t, tWell - 0.1, tWell + 0.2)) * 0);
  });

  // S4: hides on the ground under a bush; a parent swoops down and feeds it
  scene(t, tHides - 0.15, tIf - 0.1, () => {
    grass(t);
    // bush
    x.fillStyle = '#2F7A4D'; for (const [bx, by, r] of [[300, 1180, 120], [430, 1140, 140], [560, 1190, 110], [220, 1230, 80]]) { x.beginPath(); x.arc(bx + Math.sin(t * 1.5 + bx) * 3, by, r, 0, 7); x.fill(); }
    const hide = eio(P(t, tHides - 0.1, tHides + 0.5)); robin(lerp(640, 470, hide), 1260 + hop(t) * (1 - hide), 1.1, t, { beakOpen: P(t, tFeed - 0.3, tFeed) * Math.abs(Math.sin(t * 10)) });
    const pd = P(t, tParents - 0.3, tFeed - 0.05); const px = lerp(-60, 680, eio(pd)), py = lerp(420, 1262, eio(pd));
    if (pd > 0) { robin(px, py, 1.15, t, { adult: true, dir: -1, flap: pd < 1 ? Math.abs(Math.sin(t * 15)) : 0 }); worm(px - 90, py - 100, t, pd < 1 || t < tFeed + 0.25 ? 1 : 0); }
    micro('PARENT NEARBY', 700, 1100, eo(P(t, tParents - 0.1, tParents + 0.2)), AMB, 30);
    check(560, 980, 0.9, eb(P(t, tFeed + 0.1, tFeed + 0.4))); micro('STILL FED', 560, 900, eb(P(t, tFeed + 0.1, tFeed + 0.4)), OK, 32);
  });

  // S5: a featherless nestling on the ground: scoop it up, back into the nest
  scene(t, tIf - 0.15, tAnd - 0.1, () => {
    branch(t); grass(t); nest(330, 716, 1);
    const lift = P(t, tPut - 0.05, tNest2 + 0.1), lx = lerp(560, 330, eio(lift)), ly = lerp(1250, 712, eio(lift));
    robin(lx, ly - (lift > 0 ? 30 : 0), 0.85, t, { bald: true, beakOpen: Math.abs(Math.sin(t * 6)) * 0.6 });
    if (lift > 0 && lift < 1.02) { x.save(); x.globalAlpha *= 1 - P(t, tNest2 + 0.1, tNest2 + 0.4); hand(lx + 30, ly + 10, 1, 1); x.restore(); }
    label('NO FEATHERS = NESTLING', 380, 1060, 560, 1190, 'left', eo(P(t, tFeathers - 0.15, tFeathers + 0.15)) * (1 - P(t, tPut - 0.2, tPut)));
    check(500, 600, 0.9, eb(P(t, tNest2, tNest2 + 0.3))); micro('BACK HOME', 500, 530, eb(P(t, tNest2, tNest2 + 0.3)), OK, 30);
  });

  // S6: payoff + loop — a finger touches the fledgling, the parent lands and keeps feeding it; ends on the frame-1 composition
  scene(t, tAnd - 0.15, DUR + 1, () => {
    grass(t); const bx = 360 + Math.sin(t * 0.8) * 30; robin(bx, 1250 + hop(t), 1.5, t, { flap: Math.abs(Math.sin(t * 9)) * 0.5, beakOpen: P(t, tWont, tWont + 0.3) * (1 - P(t, tTouched + 0.6, tTouched + 1)) });
    const pl = P(t, tParents2 - 0.4, tWont); if (pl > 0) { const away = P(t, tTouched + 1.1, tTouched + 1.6); robin(lerp(lerp(-60, 680, eio(pl)), 960, eio(away)), lerp(lerp(500, 1250, eio(pl)), 700, eio(away)), 1.15, t, { adult: true, dir: -1, flap: pl < 1 || away > 0 ? Math.abs(Math.sin(t * 15)) : 0, a: 1 - away }); }
    const ab = eo(P(t, tAband - 0.15, tAband + 0.15)); if (ab > 0) { bigText('ABANDON', 290, 700, 92, ab * (1 - P(t, tTouched + 1.1, tTouched + 1.4)), AMB); const cp = eio(P(t, tAband + 0.1, tAband + 0.4)); x.save(); x.globalAlpha *= ab * (1 - P(t, tTouched + 1.1, tTouched + 1.4)); x.strokeStyle = RED; x.lineWidth = 14; x.lineCap = 'round'; x.beginPath(); x.moveTo(110, 668); x.lineTo(110 + 360 * cp, 668); x.stroke(); x.restore(); }
    // finger touches at "touched", then the hand rises back to its frame-1 reach
    const down = eio(P(t, tAnd - 0.1, tTouched)), up = eio(P(t, tTouched + 0.9, DUR - 0.3));
    const hx = lerp(lerp(660, bx + 110, 0), bx + 60, down), hy = lerp(820, 1100, down); hand(lerp(hx, 660, up), lerp(hy, 820, up), 1, 0.5);
    stamp('BUSTED', 450, 900, 120, -0.1, t, tTouched + 0.1);
  });
  x.restore();
  captions(t, phrases);
}
