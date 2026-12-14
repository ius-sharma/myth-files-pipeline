#!/usr/bin/env python3
"""Gemini TTS -> voice.mp3 (one request, no retry).
usage: GEMINI_API_KEY=... python3 tools/voice/gemini_tts.py cNNN/script.txt cNNN/voice.mp3 [--voice Charon] [--model gemini-2.5-flash-preview-tts] [--style "..."]
The key is read from the GEMINI_API_KEY environment variable only. Never commit it."""
import argparse, base64, json, os, subprocess, sys, urllib.request, urllib.error
ap = argparse.ArgumentParser()
ap.add_argument('script'); ap.add_argument('out')
ap.add_argument('--voice', default=os.environ.get('GEMINI_VOICE', 'Charon'))
ap.add_argument('--model', default=os.environ.get('GEMINI_TTS_MODEL', 'gemini-2.5-flash-preview-tts'))
ap.add_argument('--style', default='Read this like a calm, curious documentary narrator, at a steady, slightly brisk pace:')
a = ap.parse_args()
key = os.environ.get('GEMINI_API_KEY')
if not key: sys.exit('GEMINI_API_KEY is not set')
text = ' '.join(open(a.script).read().split())
body = {"contents": [{"parts": [{"text": f"{a.style}\n\n{text}"}]}],
        "generationConfig": {"responseModalities": ["AUDIO"],
                             "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": a.voice}}}}}
req = urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{a.model}:generateContent",
                             data=json.dumps(body).encode(), headers={"Content-Type": "application/json", "x-goog-api-key": key})
try:
    r = json.load(urllib.request.urlopen(req, timeout=180))
except urllib.error.HTTPError as e:
    sys.exit(f'Gemini HTTP {e.code}: {e.read()[:500].decode(errors="replace")}')
part = r['candidates'][0]['content']['parts'][0]['inlineData']
pcm = base64.b64decode(part['data']); mime = part.get('mimeType', '')
rate = 24000
for p in mime.split(';'):
    if p.strip().startswith('rate='): rate = int(p.split('=')[1])
raw = a.out + '.pcm'; open(raw, 'wb').write(pcm)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(rate), '-ac', '1', '-i', raw,
                '-af', 'silenceremove=start_periods=1:start_threshold=-50dB', '-c:a', 'libmp3lame', '-b:a', '192k', a.out], check=True)
os.remove(raw)
print(f'ok {a.out} voice={a.voice} model={a.model} {len(pcm)/2/rate:.1f}s')
