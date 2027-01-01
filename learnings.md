# Learnings (newest first)

## 2027-01-01 — run notes (January plan, baseline day 3)
- Windsor YouTube analytics quota used up again at ~09:50 IST: no avg view %, retention or comments. Buffer metrics (31 Dec 11:03 UTC) instead: 038 brushing 1,229 views, 039 dogs/grass 1,088 / 17 likes, 040 coffee 970 / 14, 041 washing hair 897 / 1, 043 closing apps 215 / 2 (only ~14 h old at that read). The ~1.1k ceiling still holds; 041 and 043 are trending under it.
- 044 dry dog nose: Ayush posted the Buffer reminder at ~19:11 IST on 31 Dec (QN6wnxVrRh8). The reminder route works when he posts it.
- 045 overnight charging never went to Windsor on 31 Dec: the morning run deferred it to "after 13:30 IST" and no run came back. Today's one try at 09:54 IST hit "Windsor's daily YouTube upload capacity is used up" again (3rd morning failure: 29 Dec, 1 Jan). The only Windsor uploads that worked (29 Dec 18:45, 30 Dec 13:32 IST) were after 13:30 IST. Morning runs can't upload to Windsor reliably; the Windsor upload needs a run after 13:30 IST, or Ayush posts it by hand.
- Variants today: 046 microwave nutrients = Buffer reminder 19:00 (odd date = control/B slot), first food "mummy says" case of January. 045 (test/A slot) stays unposted.
- detect.py: a 3-word sentence tucked inside a line ("Vitamin C especially.") plus one 18-word line took burstiness from 31 to 69 without adding a voice line.

## 2026-12-30 — run notes (January plan, baseline day 1)
- Windsor YouTube analytics quota used up again (~13:00 IST, 10th day running): no avg view %, retention or comments. Buffer metrics (30 Dec 04:48 UTC) instead.
- 041 washing hair: 678 views and 0 likes ~12 h after going public (Windsor 21:15). 040 coffee 893 views / 13 likes after ~1.5 days, 039 dogs/grass 1,072 / 17. So far the 30-35 s cases are not beating the 38-40 s ones (~1.1-1.2k): length alone doesn't break the ceiling.
- Collage vs 021-027 avg view % (Studio, 29 Dec): collage 028-040 median 59.2% vs 021-027 75.6% (only 021/024/027 have data, 027 had 10 views). Collage looks lower, but the sample is tiny; re-check when Windsor answers.
- Variants today (baseline week, no format change): 042 cats purr = Buffer reminder 19:00 (even date = test slot), 043 closing apps = Windsor 21:15 (control slot). 043 is the first phone/tech case since 032 rice (1,233, our best of the last weeks).
- Windsor analytics DID answer after the 13:30 IST reset (first time in 10 days), but its per-video numbers lag ~2-3 days (039-041 missing). So: read Windsor analytics after 13:30 IST, not in the morning.
- Retention 037 wagging tail (first collage curve, 40.7 s): 128% -> 30% at the end. Biggest cliff -4.9% at ~10 s, right after "It can also mean nerves, or even a warning." (the verdict is out by then); second slide at ~24-26 s ("a dog may bite you, even mid-wag"). Hook-area drops at 1 s and 5-6 s ("But a wag isn't a smile."). ONE change: keep the verdict back until the last line, which is exactly the 4-10 Jan test.
- detect.py: naming the source in full ("Google's Android Open Source Project", "Apple Support") gave specificity 86 without numbers; a 3-word line ("Your battery pays.") lifted burstiness enough to pass.

## 2026-12-29 (18:45 IST) — Buffer auto-posting to YouTube stopped
- Duet never scheduled 041. Scheduling it by hand (Ayush's OK) was refused by Buffer: "Automatic publishing to YouTube is not available on the Free plan right now. Use notification scheduling (Notify Me) instead, or upgrade your plan." It still worked on 28 Dec. Until this changes, the queue.json route can't post anything. Not retried.
- Ayush chose Buffer reminders (he posts by hand) + Windsor. 041 went up via Windsor at ~18:46 IST for 21:15 (SHaq7k1CJMA), so Windsor's upload capacity was there after the 13:30 IST reset. 042 is a Buffer reminder for 30 Dec 19:00 IST (post 6b33b28b83506ddaddbc0989).
- That upload used the 29 Dec Pacific day: Windsor won't take another before 30 Dec 13:30 IST.

## 2026-12-29 (evening) — YouTube Studio numbers from Ayush (read 29 Dec ~17:20 IST)
Channel, last 28 days: 29 subscribers (+25), 33.3K views, 18.4K engaged views, stayed to watch 56.8% / swiped 43.2%, 95% of Shorts traffic from the Shorts feed, 4.2% search.
case,views,avg_pct_viewed,avg_duration_s,stayed_pct,likes,comments,shares,subs
021,1098,75.6,21,52.8,20,0,0,0
024,1286,63.4,17,65.2,17,0,0,0
027,10,89.0,27,20.0,0,0,0,0
028,1094,77.8,31,58.6,13,2,0,1
029,1208,58.4,17,45.8,5,0,0,1
030,1015,69.7,21,47.9,15,0,0,3
031,1156,42.1,14,53.9,4,0,0,1
032,1233,59.4,24,55.1,12,3,1,0
033,1114,55.1,22,60.4,10,0,2,1
034,117,36.0,14,32.6,2,0,0,0
035,1134,59.2,23,67.2,9,0,0,1
036,554,60.5,23,54.6,2,0,2,0
037,1187,64.3,26,68.2,8,0,0,2
038,1192,47.7,19,72.3,5,0,0,0
039,1071,68.0,22,66.8,17,0,1,NA (new)
040,605,44.6,16,68.0,10,0,0,NA (new)
Retention (read off the graph, approx): 032 biggest drop ~4-5 s, ~29% at the end; 037 ~10 s, ~31% at the end; 034 ~5 s, ~5% at the end (44 engaged views only).
- CORRECTION: "route doesn't change views" was too strong. Collage videos in the Buffer ~19:00 slot (7) have median 64% viewed and 12 likes; the Windsor ones (6, five of them at 21:15) 46% and 4.5 likes, and all three that stayed under 1k (034, 036, 040 still new) are Windsor 21:15. Topic, time and route are mixed up here, so the cause is unknown. A/B variants must therefore swap slots daily.
- Among the 12 videos at ~1.0-1.3k, views don't follow % viewed or stayed-to-watch, so nothing here explains the ceiling yet.
- 027 has no restriction, claim or warning in Studio: cause of its 10 views still unknown.

## 2026-12-29 — run notes
- Windsor YouTube analytics quota used up again at ~09:42 IST (9th morning running). Buffer metrics (28 Dec 22:53 UTC) instead.
- Windsor route is NOT the problem: 038 brushing reached 1,160 views (Windsor) vs 037 wagging tail 1,166 (Buffer). The weak ones were topics: 034 toads 117, 036 eggs 551. So the ~1.1k ceiling holds on both routes; topic decides the floor.
- First 30-35 s cases: 039 dogs/grass hit 1,014 views + 17 likes ~5 h after posting (fastest like count of the collage cases); 040 coffee 220 ~2 h after going public. Too early to say shorter beats longer; re-read both tomorrow.
- Applied: 041 washing hair daily (hair family, lead family, Buffer 18:30, 33.4 s) and 042 cats purring (pets, 35.5 s). Both 9 voice lines.
- Windsor upload of 042 failed at 09:58 IST with "Windsor's daily YouTube upload capacity is used up" (a Windsor-wide limit, not our 1/day team limit: our last upload was a different PT day). Not retried; 042 kept for tomorrow. Like the analytics quota, Windsor's shared YouTube capacity seems to run out before our morning run: if it repeats, the Windsor upload needs to run after 13:30 IST.
- detect.py: a 3-word line ("Scarier, same hair.", "Cats Protection agrees.") plus one full expert name lifted both scripts from 51-55 to 91+.
- Backlog is thin again (cold weather, TV distance, sugar/teeth, eating late, feed a cold, bread for ducks left): Sunday's review should add new pets/hair/body mirror myths.

## 2026-12-28 — run notes
- Windsor YouTube quota used up again at ~09:45 IST (8th morning running): no avg view %, retention or comments. Buffer metrics (27 Dec 17:28 UTC) instead.
- Buffer posts keep landing at ~1.1k: 035 spiders 1,128, 037 wagging tail 1,102 (~3.5 h after posting!), 033 1,108, 032 1,229. Windsor uploads are weaker lately: 034 toads only 114 views ~2.5 days after going public, 036 eggs 455 after ~1 day, 038 brushing 456 after ~2 h (029/031 had reached 1.1-1.2k). Watch whether the Windsor route (private + scheduled publish) is getting a smaller first push, or whether toads/eggs were just weak topics; if 038 also stalls below ~600, tell Ayush and consider swapping routes (stronger topic to Buffer).
- Applied review change 1: both cases are 32-35 s with 8 lines (039 dogs eating grass 32.5 s, Buffer 18:30; 040 coffee stunts growth ~35 s, Windsor 21:15). Compare their numbers with the 38-40 s cases.
- detect.py: naming a source in the voice (UC Davis, American Kennel Club, Harvard Health, Cleveland Clinic) took both scripts from 62-63 to 65-71 without adding numbers.
- Cleaned 035 (Buffer 26 Dec) from queue/media and git-rm'd 036 (Windsor-live 26 Dec); 037 stays in queue.json until it is 24 h old.

## 2026-12-27 — run notes + weekly review
- Windsor YouTube quota used up again at ~10:05 IST (7th morning running): no avg view %, retention (021-036 pending) or comments. Buffer metrics (26 Dec 12:30 UTC) instead. Weekly review: reviews/2026-12-27.md.
- Every settled case 017-033 sits at ~1.0-1.2k views (median ~1,110, 5x ≈ 5,550): no remake due. Collage 028-033 median ~1,120 vs blueprint 021-026 ~1,137, so the style matches the old ceiling; route doesn't matter either (Windsor 029/031 1.1-1.2k). 034 toads showed only 91 views ~15 h after going public: re-check it before reading anything into it.
- Both routes worked on 26 Dec (Buffer posted 035 at 19:13 IST, 036 public via Windsor 21:15 IST). Cleaned 033 (Buffer 25 Dec) and 034 (Windsor 25 Dec) out of the queue/media repo; 035 stays in queue.json until it's 24 h old.
- Applied today: 037 wagging tail (pets, Buffer 18:30) and 038 100 brush strokes (hair family, Windsor 21:15, id gyvMz-pvnNM). Both still ran ~40 s; from tomorrow scripts are 30-35 s, max 9 lines (review change 1).
- detect.py: a named expert with city and title ("New York dermatologist Jody Levine") took specificity to 100; "you"/contractions in the description fixed a low VOICE score (63 -> 73).

## 2026-12-26 — run notes
- Windsor YouTube analytics quota used up again at ~09:40 IST (6th morning running): no avg view %, no retention reads (021-034 pending), and the 028+ vs 021-027 view % comparison is still open. Buffer metrics are stale (033/034 read minutes after posting, 0 views). The morning read keeps failing: tomorrow's Sunday review should try Windsor after 13:30 IST or ask Ayush to check what eats the quota.
- Both routes worked again on 25 Dec: Buffer posted 033 at 19:08 IST, 034 went public via Windsor 21:15 IST. Cleaned 031 (Windsor-live 24 Dec) and 032 (Buffer 24 Dec) out of the queue/media repo; 033 stays in queue.json until it is 24 h old.
- Topics: 035 spiders in your sleep (sleep/body mirror, Buffer 18:30) and 036 brown vs white eggs (food mirror, Windsor 21:15), both fresh mass-appeal myths outside the thin backlog. Both all paper art.
- Windsor upload at 09:58 IST worked (last one 25 Dec 04:27 UTC = different PT day), id fL49Wpasi5o.
- detect.py: an expert's full name ("Rod Crawford, the spider expert at the Burke Museum", "US Department of Agriculture") scores as specific, an acronym ("USDA") doesn't (57 -> 73). A 3-5-word line ("Every eggshell starts out white.", "Nothing to catch.") also fixes burstiness and saves ~2 s.

## 2026-12-25 — run notes
- Windsor YouTube analytics quota used up again at ~09:45 IST (5th morning running), so still no avg view % and no retention reads (021-032 pending). Buffer metrics are stale too: 031/032 were last read minutes after posting (0 views), 028-030 not refreshed since 24 Dec 03:34 UTC. No new numbers to act on; kept pets/animal mirror myths.
- Buffer did post 032 (24 Dec 19:03 IST) and 031 went public via Windsor 24 Dec 21:15 IST: both routes worked on the same day for the first time. 030 (sent 23 Dec 18:58 IST) cleaned out of the queue and media repo.
- Topics: 033 cats and milk (pets lead family, Buffer 18:30) and 034 toads and warts (animal/body, Windsor 21:15). Both drawn fully as paper art (no fitting CC0 photos without a browser).
- detect.py: Zack-style scripts with no names score ~38-62; naming the source in the voice (PDSA, Cats Protection, Mayo Clinic, American Academy of Dermatology) plus one 3-4-word line ("Real warts are different.") lifted them to 67-78 without adding numbers. 2-word lines are ignored by the burstiness check.
- Topic backlog is nearly empty (cold weather, TV distance, sugar/teeth, eating late, feed a cold left, all weak or unverified): Sunday's review (27 Dec) must add new mass-appeal mirror myths.

## 2026-12-24 — run notes
- Windsor YouTube analytics quota used up again at ~09:50 IST (4th morning running), so no avg view % and no retention reads (021-031 curves still pending). If it keeps happening, the morning read should move to after 13:30 IST (quota resets midnight PT) or Ayush could check the quota use on Windsor.
- Collage (028+) vs blueprint 021-027, views only (Buffer, 24 Dec 03:34 UTC): 028 dog years 1,087 and 029 five-second rule 1,130 after ~2 days, 030 sleepwalker 854 after ~15 h; blueprint 021-026 settled at ~1,000-1,280 (027 still a 3-view outlier). So far the collage style matches the old ceiling, not beats it; the avg view % comparison is still open until Windsor's quota allows.
- 028 got 2 comments and 13 likes (best like count of the collage cases): pets stays a lead family.
- Windsor upload of 031 went through at ~09:55 IST (new PT day), confirming the 1/day PT-day limit note from 23 Dec.
- 032 (wet phone in rice) is the first phone/tech mirror myth: watch whether it beats the ~1k ceiling. detect.py needs real names and numbers (first draft 40 with none): put a brand/source name and 1-2 units in the voice when the facts allow.


## 2026-12-23 — run notes
- Windsor YouTube analytics quota was used up again this morning, so no Windsor numbers and no retention reads (021-029 curves still pending). Buffer metrics (updated 22 Dec 23:34 UTC) instead.
- First collage cases look good early: 028 dog years 1,025 views / 13 likes and 029 five-second rule 1,112 views in ~10-11 h. Older blueprint cases needed days to reach ~1,000-1,300 (024 1,281, 026 1,114, 025 1,018). Keep the collage style and pets/food/body mirror myths; proper 028+ vs 021-027 comparison from 24 Dec with view %.
- 027 (spicy food) shows only 3 views in Buffer after 2 days, which doesn't fit the rest: check its real numbers in YouTube/Windsor when the quota allows (possible Buffer metric glitch or a stuck video).
- Windsor's free plan allows 1 YouTube upload per day, counted by Pacific-time day (resets 13:30 IST). 029 went up 22 Dec 16:03 IST, which is the same PT day as this morning's 09:55 IST run, so 031 was refused. From tomorrow, the morning run's Windsor upload (always before 13:30 IST) lands on a new PT day each time, so it works if no other Windsor upload happens after 13:30 IST.
- 031 is kept as the Windsor video for 24 Dec (publish_at must be changed to 24 Dec 21:15 IST), so tomorrow needs just 1 new case for Buffer.

## 2026-12-22 (afternoon) — Ayush: new paper-collage style + free Kokoro voice
- Ayush picked the paper-collage style and the Kokoro "Michael" voice for every video from 23 Dec, 2 a day. Kit and how-to: collage/GUIDE.md. Reference cases: 028 (v2) and 029.
- Voice no longer costs credits, so ElevenLabs is not a limit any more.
- Buffer's own error explains the missing second videos since 15 Dec: "maximum number of posts YouTube allows in a day (1)". Ayush approved Windsor for the second daily upload (1 a day); 029 went up that way for 22 Dec 18:15 IST.
- Compare 028/029 with 021-027 (avg view %, 15-30% drop) once Windsor has them: they are the first test of this style.

## 2026-12-22 — Buffer metrics + run notes
- Buffer did post 027 spicy food (21 Dec 18:48 IST), so the one-entry queue works; 027 removed from the queue/media repo. But Buffer showed only 2 views for 027 at 01:22 IST (~6.5 h after posting) vs 026 carrots 1,111 and 025 hair/nails 1,018. Either Buffer's metrics lag or 027 didn't get the usual first push: check it on Windsor tomorrow before reading anything into it.
- Windsor's YouTube quota was used up again at 10:40 IST, so no new avg view % and no retention read for 025-027 today.
- Applied the 21 Dec retention change: 028's "But" line is a 7-word stakes beat ("isn't a kid anymore") with its own big reveal, and the voice's long pauses (> 0.55 s) were trimmed to ~0.38 s, which cut 2.0 s and pulled the turn to 5.0 s. Compare 028's 15-30% drop with 021-024's 28-33 points once its curve is in.
- Topic: pets mirror (dog years), the family with the best retention (021 cats 75.7%).
- Gemini still blocked (no GEMINI_API_KEY, host 403): Flash. Credits 1,205 before today, 028 cost 197, ~1,008 left to the 30 Dec reset (~5 cases).
- Flash Cedric: 77 words with 3 digits = 29.5 s raw, but ~2 s of that was sentence pauses. Trimming pauses is cheaper than cutting words or atempo.

## 2026-12-21 — Windsor + Buffer metrics + retention + run notes
- Windsor (last 14 d): 024 baby bird id L8WO_0BC-_0, 1,201 views, 62.5% avg view. Zack cases still 62-76% retention but every case stops at ~1.0-1.2k views; median ≈ 1,010, 5x ≈ 5,050: no remake due. Buffer: 025 hair/nails 1,012, 026 carrots 781 after ~3 h (20 Dec 16:23 UTC).
- Buffer posted 026 (20 Dec 18:43 IST) but 027 (20 Dec 20:45) never became a post: the routine took one entry again even with the queue at 2. Per the queue rule, 027 re-slotted to 21 Dec 16:30 and no new case made today. Ayush still needs to fix the Buffer/Duet routine; until then the channel only gets 1 video every day at best.
- Retention (first read, 021-024): curves start at 128-135% (loops) and fall to 36-45% at the end. The tool's "hook leak" is start-minus-30 s, which on a <30 s Short is the whole video, so ignore that number. The real cliff is the same on all four: 15% → 30% of the video (~4-8 s) loses 28-33 points, right as the "But…" turn starts explaining the mechanism (021 "In the air, it bends in the middle…", 022 "But your hair grows from a tiny bulb…", 023 "But about 20% of your water…", 024 "But often, it's a fledgling. A young robin hops…"). 024 also slides hard 30% → 50% (80 → 49).
- ONE change: make the "But" line a stakes/surprise beat with its own big on-screen reveal (what goes wrong or what's really happening, in ≤ 8 words) before the step-by-step explanation starts, and land it by ~4 s instead of ~5-6 s.
- No voice today, so ElevenLabs credits unchanged (~1,205 left to the 30 Dec reset).

## 2026-12-20 — Windsor + Buffer metrics + weekly review + run notes
- Windsor (last 14 d): Zack cases hold retention (021 cats 75.7%, 022 67.5%, 023 65.7%) but views still stop at ~1.1-1.2k; median 005-024 ≈ 1,010, 5x ≈ 5,050: no remake due. Windsor has nothing for 024+ yet; subscriber_count 19, ~1 gained 14-17 Dec.
- Buffer: 024 baby bird 1,201 views / 17 likes. 025 went out 19 Dec 18:38 IST, but 026 (19 Dec 20:45) never became a post: the routine took one entry again. 026 re-slotted to 20 Dec 16:30, 027 spicy food at 20:45. 024 + 025 removed from the queue/media repo.
- Applied: myth tag from frame 1 (027), queue 1 entry/day from tomorrow (CLAUDE.md), backlog refilled (reviews/2026-12-20.md).
- Gemini still blocked (no GEMINI_API_KEY, host 403): ElevenLabs Flash. Credits 1,408 before today, 027 cost 203, ~1,205 left to the 30 Dec reset.
- Flash Cedric: 77 Zack words with no numbers = 30.05 s (slower than 026's 76 in 28.2 s); sped 1.05x to 28.7 s. Keep to ≤ 74 words.
- Fact check: sources disagree on whether H. pylori or NSAIDs cause most ulcers (Nobel >90% duodenal vs University Hospitals 80-90% NSAIDs), so the script names both and ranks neither.

## 2026-12-19 — Windsor + Buffer metrics + run notes
- Windsor finally has the Zack-style cases, and retention jumped: 021 cats 75.8% avg view (1,096 views), 022 hair trims 67.6% (1,140), 023 water 65.6% (1,164) vs 46-52% for the older formats (019 wet hair 46.4%, 020 swim 48.9%, 017 grey hair 51.6%) and 35% for 015/018. The Zack script works for retention; views still stall at ~1,100-1,170, so the ceiling is now reach, not the hook.
- Video ids filled in: 019 _RESjNm_RyI, 020 rpzP9kFOPmQ, 021 DZo0ZK1reU8, 022 yAUNkdrE6Qs, 023 LmzXVWKKAaA. Median still ~1,000; 5x ≈ 5,000: no remake due.
- Buffer: 024 baby bird went out 18 Dec 18:32 IST (not 16:30), but 025 (queued for 18 Dec 20:45) never became a Buffer post, same as 024 on 15 Dec. The Buffer routine seems to take only one Myth Files entry per day (the org has a 10-scheduled-post limit shared with BoringTools). 025 re-slotted to 19 Dec 16:30, 026 new at 20:45. If 025 misses again, Ayush should check the Duet routine.
- Gemini still blocked (no GEMINI_API_KEY, host 403): ElevenLabs Flash. Credits 1,727 before today, 026 cost 202, ~1,525 left with ~11 days to the 30 Dec reset: still 1 new case/day.
- Flash Cedric: 76 Zack words with one number ("10") = 28.2 s, no speed-up. ≤ 76 words is the safe Flash length.

## 2026-12-18 — Buffer metrics + run notes
- Buffer (17 Dec 06:48 UTC): 023 water 1,165 views / 17 likes, 022 hair trims 1,135, 021 cats 1,094, 019 wet hair 1,015, 020 swim 998, 016 gum 952. Every case since 016 still stalls at ~1,000-1,170; median ≈ 1,000, so 5x ≈ 5,000: no remake due. Like rate is highest on cats (1.8%) and swim (1.8%).
- 024 baby bird never reached Buffer (no post on the YouTube channel), and 023 went out at 16 Dec 01:54 IST instead of 15 Dec 16:30. The Buffer routine looks late or stuck (the org also has a 10-scheduled-post limit shared with the BoringTools Instagram posts). 024 was re-queued for 18 Dec 16:30 IST. Check tomorrow that both 024 and 025 went out on time.
- No pipeline runs on 16-17 Dec, but ElevenLabs credits fell from ~2,990 (15 Dec) to 2,186, so ~800 went elsewhere. Today cost 217, leaving ~1,970 with ~12 days to the 30 Dec reset. At ~210/case that is ~9 cases, so 1 new case a day until the reset or a top-up. Today: 1 new case (025) + the re-slotted 024.
- Windsor YouTube quota was used up again at 10:40 IST, so there's no avg view % for the Zack cases yet. Gemini is still blocked: GEMINI_API_KEY is not set and the host returns 403.
- 025 hair/nails after death: Flash Cedric read 81 Zack words in 31.7 s (slower than 021's 76 in 25.5 s), sped 1.1x to 28.9 s. Keep Zack scripts at ≤ 75 words on Flash.
- Fact check: BBC Science Focus says hair and nails could grow "a tiny bit" right after death, so the script says "barely changes", not "stops dead". Absolute verdicts need every source to agree.

## 2026-12-15 — Windsor + Buffer metrics + run notes
- Buffer (15 Dec 01:13 UTC): 021 cats 1,052 views / 20 likes in ~4 h, the fastest start yet; 022 hair trims 1,089 / 13 in ~7 h; 019 wet hair 1,014, 020 swim 969. The first two Zack-style cases started faster than any earlier case, but every recent case flattens near ~1,000: we're hitting the same first-push ceiling, not breaking out.
- Windsor (last 7 d) now has ids for 017 grey hair (bYxuOw2UNIY, 1,124 views, 51.6% avg view) and 018 dim light (VerkfQDnQRA, 112, 31.7%). Nothing for 019+ yet, so no avg view % for the Zack cases. Median 001-022 is still well under 1,000 (5x ≈ 3-4k): no remake due.
- Applied today: 023 water 8 glasses (everyday body habit, 16:30) and 024 touching baby birds (animal, 20:45, like 021 cats). Both Zack-style.
- Gemini still unusable: GEMINI_API_KEY not set and generativelanguage.googleapis.com returns 403 here, so ElevenLabs Flash again. Credits: 3,387 left before today, today cost 399 (201 + 198). ~2,990 left with ~15 days to the 30 Dec reset: at ~400/day that runs out ~22 Dec.
- Fact check: "mother bird smells you" — sources disagree on birds' sense of smell (Cornell: most smell well; SciAm/Live Science: weak), so the script states only the myth and the verdict, never a smell fact. Check the "why" behind a myth as hard as the myth.

## 2026-12-14 (later) — Ayush: voice moves to Gemini TTS
- From the next run the voice comes from Gemini TTS (tools/voice/gemini_tts.py, voice Charon) instead of ElevenLabs; word timings from faster-whisper (tools/voice/align.py, tested on c022: mean 0.14 s off ElevenLabs' own timings). ElevenLabs Flash stays only as a fallback.
- Blocker found: this cloud environment blocks generativelanguage.googleapis.com (proxy 403). It has to be added to the allowed domains, and GEMINI_API_KEY set as an environment variable (never in the repo), before Gemini can run.

## 2026-12-14 — Windsor + Buffer metrics + run notes
- Buffer (13 Dec 22:44 UTC): 019 wet hair 1,010 views / 12 likes in ~7.5 h and 020 swim-after-eating 962 / 19 in ~10 h: the first 25-28 s cases reached ~1k faster than any earlier case. 017 grey hair 1,124, but 018 dim light only 128 after ~31 h (0.2x): the eye/habit myth flopped where hair and kids myths hit.
- Windsor ids: 015 head heat GjY2u-2CFyE (731 views, 38% avg view, the lowest yet) and 016 gum aTYHbXc-7fw (566, 48%). Both were the series-card + two-exit-close cases, which backs the 13 Dec decision to drop the series line and close.
- Myth Files median 001-020 ≈ 620 views (5x = ~3,100): still no remake due. Hair is the best family (011, 017 and 019 all ≈ 1.6-1.8x), so today: 022 hair trims (hair family, 16:30) + 021 cats (approved Zack script, prepared voice, 20:45). Both are the first Zack-style scripts: compare their avg view % with 019/020 (no Windsor % for those yet).
- Credits: 3,852 left before today with ~16 days to reset, so Flash. Today cost only 207 (022; the cats voice was prepared). At ~210/case, 2 cases a day runs out around 23 Dec, ~7 days before the 30 Dec reset: from ~20 Dec drop to 1 case a day unless Ayush tops up.
- Flash Cedric: 82 Zack-style words with 3 small numbers = 27.7 s, no speed-up needed. detect.py needs ~3 digits per 80 words for SPECIFICITY ≥ 55 on a Zack script: small natural numbers ("every 6 to 8 weeks", "about 1 centimetre") do it without breaking the no-numbers feel.

## 2026-12-13 (afternoon) — Ayush: Zack D. Films script style, blueprint visuals stay
- Ayush studied Zack D. Films' 3 best Shorts and decided: copy Zack's script style for every case from 14 Dec, keep our own blueprint editing. Rules are in CLAUDE.md ("Zack script rules"): "If you…/When you…" opener, "But" turn at ~5 s, one cause-and-effect chain, every clause drawable, answer only in the last line, plain words, no CTA, no series line/card, 25–30 s.
- Zack's scripts: 74–81 words, 29–31 s, ~150–160 wpm, no numbers, no CTA, last frame = first frame (loop). Our old scripts gave the answer in second 1 and spent ~28% of the words on the series line + two-exit close.
- A 3D (Three.js + Poly Haven assets) pilot of the cats case was made and dropped: nowhere near Zack's quality on a 2-CPU cloud box without a GPU. Don't retry 3D unless Ayush asks.
- Credits: ~4,380 left after the pilot voice (191). The cats voice is reusable (myth-files-media/prepared), so the next run needs only 1 new generation.
- detect.py burstiness and hookscore are advisory for Zack-style scripts (long, even sentences and number-free openers score low by design).

## 2026-12-13 — Windsor + Buffer metrics + weekly review + run notes
- Windsor now has ids for 013 sugar (sHFe1DS0wCo, 885 views, 52%) and 014 dogs (1DGvQCP1bzs, 964, 52%); nothing for 015+ yet. Buffer (12 Dec 20:23 UTC): 017 grey hair 1,100 / 10 likes in ~9 h, the fastest case yet; 015 head heat 837, 016 gum 801, 018 dim light 88 after ~1 h. Median 001–017 = 657; no case at 5x (3,285).
- Hair/body mirror myths lead (011, 017 ≈ 1.7x), so today: 019 wet hair + cold (hair/body, contrarian flip, 20:45) and 020 swim after eating (kids/habit, negative command, 16:30). Weekly review locked contrarian flip as the main hook family and dropped history + abstract science (reviews/2026-12-13.md).
- First 20–25 s cases: Flash Cedric read 61 words in 28.7 s (019, a year + 3 numbers) and 26.2 s (020); sped 1.12x / 1.08x to 25.7 / 24.3 s. Aim for ~55 words on Flash so the speed-up stays small.
- Credits: 4,912 left before today with ~17 days to reset, so Flash. Today cost 338 (171 + 167). At ~340/day the rest (~4,570) lasts ~13 days, to ~26 Dec, 4 days short of the 30 Dec reset.
- Buffer published 017 at 16:43 IST and 018 at 20:46 IST (posts created by the Buffer routine at its own run), close enough to the slots.
- Average view % is still 46–67% on 001–014 (target 80%). Read 019/020 retention against 015–018 to see if the shorter length helps.

## 2026-12-11 — Windsor + Buffer metrics + run notes
- Windsor now has ids for 009 (v7Agy2Fv5K8, 1,021 views, 54%) and 010 (24fQo1IvGp0, 279, 50%). Myth Files median over 001–012 ≈ 373 views; no case is at 5× yet (top: 011 shaving 1,119 ≈ 3.0×, 008 bulls 1,106, 009 ostrich 1,021). Bottom: 002 Edison 111, 001 Watt 134 (history) and 012 brain 277, 010 chameleon 279 (abstract).
- Buffer (10 Dec 16:01 UTC): 011 shaving 1,119 / 12 likes is the best case, and it's a pure body mirror at 16:30. 013 sugar 345 / 17 likes in ~5 h (16:30), 014 dogs 66 after ~45 min (too early). The 16:30 slot keeps up when the topic is a mirror myth.
- Applied today: two body mirror myths (015 head heat 16:30, 016 swallowed gum 20:45), both contrarian-flip hooks with a number (81.4), first run with "This is Myth Files." series card at ~3.3 s and the two-exit close (lib.mjs seriesCard / twoExit). Watch retention at 3–5 s for the series line and comments/shares for the close.
- Credits: 7,852 left with ~19 days to reset, so Flash. Today cost only 456 (200 + 256): Flash now bills ~0.5 credit/char. At ~460/day the credits last to the reset (~30 Dec) with room for 2/day.
- Flash Cedric: 75 words = 32.5 s; 87 words with "1998" and "years-old" = 41.9 s (sped 1.1x to 38.2). The two-exit close costs ~6 s, so keep the body to ~60 words.

## 2026-12-12 — Ayush: goal is a 100k median
- New goal from Ayush: channel median 100k views per Short, clean growth only. From the next run: 20–25 s scripts, hero visual moving from frame 1, a visual change every ~2 s, mass-appeal mirror myths only, average view % target ≥ 80% (now 47–67%). Shorter scripts also roughly halve ElevenLabs credits per case.

## 2026-12-12 — Windsor + Buffer metrics + run notes
- Windsor (last 14 d, Myth Files only): 011 shaving 1,113 (49% avg view), 008 bulls 1,111 (67%), 009 ostrich 1,032, 007 knuckles 655, 005 goldfish 577; median of the 12 listed cases ~373. No case is at 5x yet (~1,865), so no remake is due. 012 10% brain is weakest of the recent ones (251, 49%): abstract brain myth, no single visual.
- Buffer (11 Dec 18:08 UTC): 013 sugar 929 / 28 likes (best like rate so far, ~3%), 014 dogs 965 / 16, 015 head heat 561 after ~7 h, 016 gum 239 after ~3 h. 013 and 014 both reached ~1k within ~30 h, level with the top cases: the mirror format is working, keep it.
- Applied today: 017 grey hair (sibling of 011 shaving, negative-command hook, 16:30) and 018 dim light (everyday habit, contrarian flip with a year in the hook, 20:45).
- Credits: 5,739 left before today with ~18 days to reset, so Flash and short scripts (~80 words, 32-34 s). Today cost 418 (214 + 204). At ~420/day the rest lasts ~12 days (to ~24 Dec), about 6 days short of the 30 Dec reset: from ~20 Dec either 1 case/day or a top-up.
- hookscore needs a number or a name in the hook (SPECIFICITY): "Reading in dim light won't ruin your eyes" scored 48.6, adding "Doctors checked in 2007" took it to 84.4. Digits in the script ("1 grey hair") also lift detect.py's specificity; Flash reads "1" as "one" fine.
- No video ids for 013-016 in Windsor yet; 011/012 filled in.

## 2026-12-10 — Nate Gaffney breakdown (Creative Mode) → growth playbook
- His growth came from one format (people "mirror" Reels, ~95% of views), one hook family (21 uses, 60% of views), a two-exit close, a series line, and re-shooting 5× winners within days while cutting how-tos. Figures are the breakdown author's own and unverified.
- Added to CLAUDE.md as the growth playbook: mirror myths first, lock a hook family after ~2 weeks of tests, two-exit close instead of "Follow for Case N", "This is Myth Files." in the first 5 s, remake ≥ 5× winners within 7 days, drop < 1× categories, milestone Shorts at 1K/5K.

## 2026-12-10 — Windsor + Buffer metrics + run notes
- Windsor now has ids up to 008: 008 bulls is the clear leader (1,091 views, 67% average view, 28 s watched, +2 subs). 007 knuckles 563 views but only 48%. Bulls had a moving visual (charging bull, flags) every 3-4 s: keep that pace.
- Buffer (9 Dec 13:57 UTC): 009 ostrich 1,020 views / 17 likes (16:30), 011 shaving 730 / 12 after only ~3 h (16:30), 010 chameleon 282 / 2 (20:45). The 16:30 slot is not weaker: topic decides. Everyday body/animal myths with one clean visual win; study-heavy, abstract ones (chameleon lineages) lose.
- Applied today: 013 sugar (everyday parenting/body, 16:30) and 014 dog colour vision (same family as bulls, 20:45), both built around one simple visual (a relabelled gauge; you-vs-dog view).
- Credits: 8,734 left with ~20 days to reset, so Flash again; today cost 882 (452 + 430). At ~880/day the rest runs out around 19-20 Dec, ~10 days before the 30 Dec reset. Either 1 case/day from ~16 Dec, shorter scripts (~65 words), or a top-up.
- Flash Cedric: 76 words with 2 years = 38.5 s, 80 words = 34.1 s (short words). Years cost ~1.2 s each.

## 2026-12-09 — Buffer metrics + Windsor + run notes
- 008 bulls (20:45, negative-command hook "Stop blaming red") is the best case yet: 1,088 views / 20 likes in ~21 h (Buffer, 8 Dec 12:16 UTC). 007 knuckles (16:30) 565 / 12. Body and animal myths with a "do X really Y?" title keep winning; 012 reuses the negative-command hook at 20:45.
- Windsor now lists the Myth Files cases (up to 006, nothing for 007+ yet): average view % is 55–63% for 001–003 but 43–48% for 004–006, and 005 goldfish (32 s) only kept ~18 s. More views, weaker retention: get to the first visual payoff by ~10 s.
- Subscribers still trickle (Windsor: +2 from 004, +1 from 006). The 20:45 slot leads on views, so it gets the stronger topic of the day.
- Credits: 12.4k left with ~21 days to reset, so Flash again. Today cost 817 (419 + 398). Flash Cedric: 73 words = 36.2 s, 69 words = 32.8 s, with 2 years each.
- No video ids for 007/008 yet (Buffer doesn't return them; Windsor lags). Fill them in on a later run.

## 2026-12-08 — Buffer metrics + run notes
- Best case so far: 005 goldfish (20:45, 32 s) with 505 views / 4 likes; 006 bats (16:30, 39 s) has 366 / 4; 004 lightning is at 264 (Buffer, 7 Dec 10:20 UTC). Animal myths lead, so both of today's cases are animals.
- 007 and 008 show 0 only because Buffer last refreshed them minutes after posting. Read them tomorrow. Windsor not queried.
- Credits: 15.2k left before today's run with ~22 days to reset. About 5.8k more went than the two cases on 7 Dec cost (935), so something else is using the account. Today cost 1,011. At ~1,000/day the rest lasts ~14 days.
- Flash Cedric read 83 words in 35.4 s but 84 words in 41.6 s when the script had a year, numbers and long words. 010 was sped up 1.07x (voice and word times).
- Captions: 5 long words can wrap to 3 lines and hit the art below. Use buildPhrases(words, 4) for scripts with long words.

## 2026-12-07 — Buffer metrics + run notes
- Case 004 (lightning, 20:45) reached 246 views / 3 likes after ~17 h (Buffer, 6 Dec 08:48 UTC), level with 003 (248). Both are science-myth question titles in the evening; the history cases had 74-114. Stayed with science/body/animal and question titles.
- Cases 005 and 006 still show 0 views only because Buffer last refreshed them minutes after posting. Not a result; read them tomorrow.
- Windsor not queried today: Buffer had the per-case numbers.
- Credits: 22.0k left for ~23 days, so Flash again (935 credits for both cases).
- Flash Cedric read 82 words in 38 s and 80 in 35 s; years and big numbers are slow. Aim for ~72 words when a script has several numbers.
- "The muleta is red to hide blood" is widely repeated, but Snopes found no evidence. Cut it: check popular "real reasons" as hard as the myth.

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
