# Paper-collage style (Ayush's choice, 22 Dec 2026) — the standard for every Myth Files video
Reference cases: **c028** (dog years) and **c029** (five-second rule). Look at both `scenes.js` + `sprites.py` before starting.

**Look:** bright flat paper backgrounds (a new colour each scene, torn darker sheet below), scissor-cut photo cutouts with a white border and halftone dots (animals/objects in black & white, food in colour with `--color .85`), torn label strips (Anton), red/black marker strokes, tape, one huge number, and one "number race" bar (myth's number vs the real one). Hand-made wobble is built in.
**Voice:** Kokoro "Michael" (`am_michael`), free and local. Never ElevenLabs.
**Sound:** paper rips, slaps, thuds, marker and ticks from `snd.py`, soft music under the voice. Keep the levels.

## Steps
1. `bash collage/setup.sh` once per session (deps + ~530 MB model files, not committed).
2. `cNNN/lines.json`: `[[id, text, pause_s, speed], …]`, one idea per line, numbers as words, speed 1.0–1.12. `python3 collage/vo.py cNNN` prints the timings. Target **30–35 s, at most 9 lines** (weekly review 27 Dec: every 38–40 s case stalled at ~1.1k views).
3. Photos: reuse `collage/photos/`, or get a new one: only **CC0 / public domain** (Wikimedia Commons). With a cloud browser tool: open `https://commons.wikimedia.org/w/api.php?action=query&list=search&srnamespace=6&srlimit=25&srprop=&format=json&formatversion=2&srsearch=WORDS+haslicense:unrestricted+filetype:bitmap`, then `https://commons.wikimedia.org/wiki/Special:FilePath/NAME.jpg?width=1280` and screenshot it; crop, save to `collage/photos/`, check the licence with `prop=imageinfo&iiprop=extmetadata`, add a CREDITS.md row. No browser and no fitting photo? Draw the object as paper art in SVG (see sock, blocks, stopwatch, germs, floor swatches). Never use a photo of unclear licence, and no recognisable people.
4. `python3 collage/cut.py collage/photos/x.jpg cNNN/cut/x.png --h 900 [--flip] [--color .85]`.
5. `cNNN/sprites.py`: `S=dict(name=svg…)` from `kit.py` helpers (`bg strip torn img big mark tape g tx`), then `render(S)`. Each piece is drawn at its FINAL position in 1080x1920. Text must fit inside its strip.
6. `cNNN/scenes.js`: `CASE={scenes, ev, caps}`. Element = `[sprite, time, drop|slap|left|right|up|draw|drawr, optional exit time]`. Time with `L(line)` and `W(line,'word')`. `on:{sprite:fn(c,t)}` draws custom things (counters, bars, germs) right after that sprite.
7. `python3 collage/film.py cNNN s 0 1 3 …` → tile and LOOK at `cNNN/prev/`. Check text overflow, overlaps, frame 0 (hero + myth readable).
8. `bash collage/build.sh cNNN` → `cNNN/final.mp4` (~2 min). To redo the voice delete `vo.wav`; after changing sprites run `sprites.py` again.

## Rules
- Key content in y 170–1420; captions sit at y ≈ 1492; source strip at y ≈ 1570. Leave out `caps` for a line whose words are already the big headline.
- Something new on screen every 1–2 s, a scene change every 4–6 s. Frame 0 already shows the hero and the myth.
- Don't copy a scene layout from an earlier case: new hero, new colours order, new gag, new way to show the number. YouTube demonetises template-like series.
- Two sources giving different numbers: say on screen and in the voice that they are different estimates.
- Qualitative pictures (rows of germs) must not suggest exact numbers.
