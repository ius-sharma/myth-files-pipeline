# Myth Files — daily YouTube Shorts system

Owner: Ayush (talk to him in casual Hinglish). Channel: his YouTube (Windsor connector `youtube`, account `150385`).
Goal: 10k subscribers by January 2027, and a channel median of 100k views per Short (Ayush, 12 Dec 2026; median was ~373 then). Series: **Myth Files**, a 9:16 "Blueprint Case File" myth-busting Short.

## Non-negotiable rules
1. **Info must never be wrong.** Every claim in a script needs at least 2 reputable sources (encyclopedia, museum, university, NASA/space agency, peer-reviewed or a major science outlet). If a detail can't be verified, cut it. Never state a number, date, place or quote from memory alone.
2. **Must not look AI-generated or templated.** Each video gets its own hero drawing and scene layout. Rotate hook types. Never reuse a scene file unchanged.
3. YouTube only (no Instagram). English. No username in the video.
4. Never retry a paid ElevenLabs generation; never loop on a rate-limited upload.

## Growth playbook (from the Nate Gaffney breakdown, 10 Dec 2026)
He went ~10K → ~910K on Instagram in 91 days by finding one format that hit and doing only that. Applied to Myth Files:
1. **Mirror, not lecture.** Prefer myths the viewer believes or acts on in daily life (body, habits, food, pets, kids, school "facts"). The video is about *them* ("you've been told…"), not about a historical figure. Our own data agrees: body/animal myths with "Do X really Y?" titles win; abstract or history-heavy ones lose.
2. **One hook family, tested then locked.** Tag every case's hook family in tracker.csv (`hook_type`). Test the families for ~2 weeks, then use the winner for ≥ 60% of cases and keep testing new ones on the rest. Current leaders: contrarian flip ("X don't Y") and negative command ("Stop blaming X").
3. **Two-exit close** replaces "Follow for Case number N+1": `Send this to someone who still believes it. If you just learned it, welcome to Myth Files.` (or a close variant; keep the loop word from the hook in it).
4. **Series line** in the first ~5 s, right after the hook/stake: `This is Myth Files.` (≤ 1 s, also shown on screen as the series card). Same look every episode so the series is recognisable with sound off.
5. **Remake winners, cut losers.** A case at ≥ 5× the channel's median views within 7 days gets a sibling myth or "Part 2" within the next 7 days (same family, same hook family). A topic category that stays < 1× median for 2 weeks is dropped from topics.md.
6. **Retention first (100k plan, Ayush OK'd 12 Dec 2026).** Shorts get pushed to the big feed when people don't swipe away and watch to the end (and loop). So:
   - **Length 20–25 s** (≈ 55–65 words on Flash, ≈ 60–70 on v4). One myth, one proof, one payoff. Cut every beat that doesn't move the story; series line and two-exit close stay but kept tight.
   - **Frame 1 = the hero visual in motion** (the thing the myth is about, already moving: bull charging, hair being yanked, eye squinting). No paper claim card or empty blueprint as the opener; the claim tag can sit on top of the motion. Hook text readable with sound off within 0.5 s.
   - **A visual change every ~2 s** (new object, cut, zoom, counter) — never a static frame for more than 2–3 s.
   - **Mass-appeal topics only**: myths almost everyone has heard and still acts on (sleep, phones, food, water, body, kids, pets). Skip niche/abstract ones even if true.
   - Track `average_view_percentage` per case in learnings.md; target ≥ 80%. If Windsor exposes swipe-away / "stayed to watch", log it too. Below 60% means the hook/opening failed, not the topic.
   - **Clean growth only**: no bought views, bots, sub-for-sub, engagement bait or misleading titles/thumbnails. Titles must match what the video proves.
7. **Milestone Shorts** at 1K and 5K subscribers: a short results/thank-you case that asks viewers to *comment a myth they want busted* (feeds topics.md).

## Daily run (2 videos)
1. **Setup**: clone `ius-sharma/myth-files-pipeline` (this repo) and `ius-sharma/myth-files-media`, `npm install` here.
2. **Learn from yesterday**: Windsor `get_data` (connector youtube) for the channel's videos over the last 7 days: `video, video_title, views, engaged_views, average_view_percentage, average_view_duration, likes, shares, comments, subscribers_gained`, plus `subscriber_count`. If Windsor fails or doesn't list the Myth Files cases, read per-post numbers from Buffer (`list_posts` with `includeMetrics`). Write 3–5 concrete lines into `learnings.md` (date-stamped) and apply them today (hook style, topic type, length, publish time).
3. **Credits check**: ElevenLabs `account_get_usage`. remaining = character_limit − character_count. Days to reset = (next_character_count_reset_unix − now)/86400. If remaining < days × 1,150, use `eleven_flash_v2_5` today (remove the [tags]) and say so in the notification; otherwise `eleven_v4`.
4. **Pick 2 topics** from `topics.md` (not yet done), favouring what `learnings.md` says works and the growth playbook: remakes of recent ≥ 5× winners first, then mirror myths (things the viewer believes or does). Research each with web search; collect sources; drop the topic if the core claim can't be verified.
5. **Script** (**20–25 s**, ≈ 60–70 words on eleven_v4 / ≈ 55–65 on Flash, ≤ 400 characters incl. tags; see playbook 6). Use the vendored tools from instagram-agent-skill (MIT, in `tools/`):
   - **Hook**: read `tools/ig-reel/hooks.json`, write 3 hooks from 3 *different* formulas (≤ 8 words each, claim up front), put them one per line in `cNNN/hooks.txt`, run `python3 tools/ig-reel/hookscore.py cNNN/hooks.txt`. Use the top one; it must score ≥ 60, otherwise write new hooks.
   - **Body**: hook → stake → 2–3 evidence beats with years/numbers → the real story → payoff → **two-exit close** ("Send this to someone who still believes it. If you just learned it, welcome to Myth Files."). Put the series line "This is Myth Files." right after the hook/stake (first ~5 s). End with a **loop**: echo one word from the hook in the close. No rhetorical one-word question lines ("His fix?"), no "It's not X, it's Y".
   - **Time it**: `python3 tools/ig-reel/beats.py cNNN/script.txt --target 23` and fix every flag (hook ≤ 3 s, no beat > 4 s, loop present, length on target).
   - **Humanize**: `python3 tools/ig-human/humanize.py cNNN/script.txt -o cNNN/script.clean.txt --report`, rewrite the flagged structural lines by hand, then `python3 tools/ig-human/detect.py cNNN/script.txt cNNN/script.clean.txt` until **PASS** (≥ 70, no check < 55; burstiness = mix short and long sentences). Run the title and description through the same two tools.
   - Only then add the ElevenLabs tags [curious] [serious] [dramatic] [excited]. Save the final script as `cNNN/script.md` with the hook score, beat-sheet result, detect score and the source list.
6. **Voice**: ElevenLabs `creative_generate_speech` (if that tool isn't available, use `creative_generate_in_flow` with `node_type: "tts"` — same thing), voice_id `VvVVKaa2nHZpbZdtSRSX` (Cedric M), model per step 3, **generations_count 1**. One `creative_get_flow_run_status` call after ~25 s gives `media[0].url` and `words`. Download the mp3 with curl (domain elevenlabsusercontent.com is allowed) to `cNNN/voice.mp3`; write `cNNN/words.json` as `[[text,start,end],…]` excluding the `[tag]` entries.
7. **Scene** (keep text and key visuals inside the Shorts safe zone: y 230–1440, and the right 230 px clear): create `cNNN/scene.mjs` modelled on c001–c003 (import from `../lib.mjs`: hookCard, verdictCard, evidenceCard, tag, stamp, label, reveal, glowLine, captions, outro, makeT). New hero drawing for the topic, **on screen and moving from frame 1** (playbook 6). A visual change every ~2 s. Time every reveal to `T('word', n)`.
8. **Check stills**: `node render.mjs cNNN still t1,t2,…` (8–12 busiest moments), tile them and look. Fix overlaps/cut-offs once.
9. **Render**: `./seg.sh cNNN <frames>` (frames = DUR×30, DUR ≈ audio + 2 s). Then `cNNN/sfx.py` (model on c001–c003: typing, paperslap, whoosh, scribble, thud, stampfx, ticks synced to words) and `./mux.sh $PWD/cNNN final.mp4` (target ≈ −18 dB mean). **Dialogue first:** SFX and music must sit clearly under the voice (mux.sh: SFX 0.65, music 0.08, ducked 4:1 while he speaks). Never raise them back up.
10. **Upload**: copy `final.mp4` to myth-files-media as `case-NNN.mp4`, push, then Windsor `execute_action` youtube `upload_video` with `video_url=https://raw.githubusercontent.com/ius-sharma/myth-files-media/main/case-NNN.mp4`, `privacy_status=private`, `publish_at` (slots below, `+05:30`), `category_id=27`, `made_for_kids=false`, title ≤ 100 chars ending `#shorts`, tags, description = 2–3 line summary + "Myth Files: busting the myths you learned in school. New case every day." + **Sources** list + hashtags. If rate-limited: wait ~90 s and try once more; if still limited, `send_later` a retry in 60 min (don't loop).
11. **Cleanup**: after a successful upload `git rm` the mp4 from myth-files-media and push.
12. **Log**: append a row to `tracker.csv`, mark the topic done in `topics.md`, commit + push this repo (code, scene, sfx, words.json, script.md — no media).
13. **Notify**: one push/short message in Hinglish: which cases, titles, publish times, anything that failed.

**Publish slots (IST)**: 16:30 and 20:45 to start; move them only when the data says so (note it in learnings.md).

## Sunday extra: weekly review (senior social media manager)
Pull the week's data (same fields + `traffic_source`, `subscribers_gained_channel` by date). Write `reviews/YYYY-MM-DD.md`: each case's views as a multiple of the channel median (list every ≥ 5× case to remake and every category < 1× to drop), a hook-family table (uses, median multiple), what worked, what didn't and why (hook, topic type, length, time), subscriber trend vs the 10k goal, and exactly 3 changes for next week — then apply them to this file / topics.md / the lib. Send Ayush a short summary.
