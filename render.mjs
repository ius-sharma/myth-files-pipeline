// usage: node render.mjs <caseDir> still t1,t2,...   |   node render.mjs <caseDir> seg f0 f1 out.mp4
import fs from 'fs';
import { spawn } from 'child_process';
import { cv, x, W, H, FPS } from './lib.mjs';
const [dir, mode, ...rest] = process.argv.slice(2);
const sc = await import(`./${dir}/scene.mjs`);
if (mode === 'still') {
  fs.mkdirSync(`${dir}/prev`, { recursive: true });
  for (const ts of rest[0].split(',')) { sc.frame(+ts); fs.writeFileSync(`${dir}/prev/f_${ts}.jpg`, await cv.encode('jpeg', 88)); }
} else {
  const [f0, f1, out] = [+rest[0], +rest[1], rest[2]];
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', `${FPS}`, '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '19', '-pix_fmt', 'yuv420p', out + '.tmp.mp4'], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let f = f0; f < f1; f++) { sc.frame(f / FPS); const b = Buffer.from(x.getImageData(0, 0, W, H).data.buffer); if (!ff.stdin.write(b)) await new Promise(r => ff.stdin.once('drain', r)); }
  ff.stdin.end(); ff.on('close', c => { if (c === 0) fs.renameSync(out + '.tmp.mp4', out); process.exit(c); });
}
