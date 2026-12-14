#!/usr/bin/env python3
"""Word timings for any voice file: faster-whisper (base.en) + snap to the script's own words.
usage: python3 tools/voice/align.py cNNN/script.txt cNNN/voice.mp3 cNNN/words.json
Output: [[text,start,end],...] using the script's exact words (punctuation kept), so makeT()/captions work as before.
Needs: pip install --break-system-packages faster-whisper (model downloads from huggingface.co)."""
import sys, re, json, wave, subprocess, tempfile, difflib, numpy as np
from faster_whisper import WhisperModel
script, audio, out = sys.argv[1:4]
toks = open(script).read().split()
tmp = tempfile.mktemp(suffix='.wav')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', audio, '-ar', '16000', '-ac', '1', tmp], check=True)
wf = wave.open(tmp); a = np.frombuffer(wf.readframes(wf.getnframes()), np.int16).astype(np.float32) / 32768
segs, _ = WhisperModel('base.en', device='cpu', compute_type='int8').transcribe(a, word_timestamps=True, initial_prompt=' '.join(toks))
hw = [(w.word.strip(), float(w.start), float(w.end)) for s in segs for w in s.words]
norm = lambda s: re.sub(r"[^a-z0-9']", '', s.lower())
A = [norm(t) for t in toks]; B = [norm(w[0]) for w in hw]
times = [None] * len(toks)
for blk in difflib.SequenceMatcher(None, A, B, autojunk=False).get_matching_blocks():
    for k in range(blk.size): times[blk.a + k] = hw[blk.b + k][1:]
# fill gaps (numbers, merged words) by spreading them evenly between known neighbours
i = 0
while i < len(toks):
    if times[i] is None:
        j = i
        while j < len(toks) and times[j] is None: j += 1
        t0 = times[i - 1][1] if i > 0 else 0.0
        t1 = times[j][0] if j < len(toks) else (hw[-1][2] if hw else t0 + 0.4 * (j - i))
        step = max(0.05, (t1 - t0) / (j - i))
        for k in range(i, j): times[k] = (t0 + (k - i) * step, t0 + (k - i + 1) * step)
        i = j
    else: i += 1
res = [[t, round(s, 3), round(e, 3)] for t, (s, e) in zip(toks, times)]
json.dump(res, open(out, 'w'))
miss = sum(1 for k in range(len(toks)) if A[k] not in B)
print(f'ok {len(res)} words, last ends {res[-1][2]:.2f}s, {miss} script words not heard verbatim (interpolated)')
