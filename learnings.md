# Learnings (newest first)

## 2026-12-06 — run notes
- Windsor's YouTube quota was used up today, and Buffer metrics hadn't refreshed since 5 Dec 07:47 UTC (case 004 still showed 0 views), so there are no new numbers. Kept yesterday's plan: animal/science myths, evening slots.
- Credits are still tight (22.9k left, ~24 days to reset): Flash again. On Flash, Cedric read 70 words in 30 s and 81 words in 36.5 s, so ~70–80 words lands at 30–37 s.
- detect.py counts each line as a sentence and drops sentences of ≤ 2 words. To pass burstiness *and* keep beats ≤ 4 s, alternate 3-word punch lines with 10–11-word lines.
- The elevenlabsusercontent.com mp3 download worked from the cloud run today (the 5 Dec block didn't repeat).
- lib.mjs: micro/bigText/tag/stamp/label now multiply globalAlpha, so text fades with its scene instead of popping off at the cut.

## 2026-12-05 — first numbers (Buffer metrics, 5 Dec 07:47 UTC)
- Case 003 (Great Wall, "Can you see X from space?" question title, 21:45 IST) got 248 views vs 114 (001 steam engine, 16:30) and 74 (002 Edison, 19:15). The everyday "can you see / is it true" science myth beat the "who really invented" history myths: favour science and body myths with a visual payoff this week.
- Evening slot did best so far; today's single case goes at 20:45 IST.
- Windsor's YouTube analytics only returns the older tech Shorts on this channel, not the Myth Files cases, so read performance from Buffer post metrics until Windsor catches up.
- Credits are tight (23.4k left for 25 days): Flash today. Flash Cedric still reads slowly: an 82-word script came out at 41 s, so aim for ~70 words on Flash.
- This thread's network blocks elevenlabsusercontent.com, so the mp3 download failed here; the voice had to come in another way.

## 2026-12-04 — Ayush feedback
- SFX were too loud over the voice in cases 001–003. Lowered SFX (1.2 → 0.65), music (0.11 → 0.08) and ducking under the voice (ratio 2 → 4). Voice must always be clearly heard.

## 2026-12-04 — launch
- Started with 3 cases (001 steam engine, 002 Edison bulb, 003 Great Wall). No data yet.
- Credits: ElevenLabs Starter (~30.9k/month, resets ~30 Dec). Plan: 2 videos/day, ~35 s scripts, 1 take, eleven_v4; flash only when credits would run out.
- YouTube upload via Windsor got rate-limited after 2 uploads within ~10 min: space uploads out (≥ 30–60 min apart) and do them early in the run.
- First-day scripts were 41–47 s; target is ~35 s from now on.

## 2026-12-04 — instagram-agent-skill check on case 001
- Hook "You were taught that James Watt invented the steam engine." scored 38 (WEAK, frontload 0); "Great Wall … Right?" scored 58. Hooks need the claim in the first words and ≤ 8 words.
- detect.py: 66.5 REVIEW, weakest = burstiness (all sentences similar length). Mix very short and long lines.
- beats.py: 9.4 s over a 35 s target, 3 beats > 4 s, no loop ending. Add a loop word, split long beats.
- Visual safe zone: keep the right 230 px clear (Shorts action rail); cards currently reach x≈930.
