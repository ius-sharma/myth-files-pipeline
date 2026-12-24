# Case 032 — Putting a wet phone in rice (paper collage, Kokoro am_michael)
Route: A (Buffer via queue.json), 24 Dec 2026 18:30 IST. Duration 40.3 s (voice 39.8 s), 9 lines.

## Script
When your phone falls in the sink, your first move is probably a bag of rice.
But in a 2014 drying test by Gazelle, rice came dead last.
A wet sponge left out in plain air dried faster than one buried in rice for 24 hours.
Then tiny bits of rice can get inside, and Apple warns they can damage your iPhone.
So Apple's advice is simple. Tap it against your hand with the port facing down, then leave it somewhere dry with a little airflow.
Don't grab a hair dryer, don't poke a cotton bud in the port, and wait at least 30 minutes before you charge it.
That bowl of rice wasn't saving your phone. It was just keeping dinner waiting.

## Checks
- hookscore (ig-reel): picked "When your phone falls in water, your first move is probably a bag of rice." 39.6 WEAK (top of 3; advisory). yt-script hookscore: all 3 tied at 42, weakest STAKES. Final line says "sink" instead of "water" (more drawable).
- beats.py: 12 s over the 28 s target, lines 1/3/4/6/7 > 4 s -> each covered by on-screen changes (sponge, bowl, bar race; port, grains, spark; dryer -> bud -> clock).
- detect.py script: 65.2 REVIEW (pass bar 65; burstiness 44 advisory, specificity 66.7, voice 85). First draft scored 40 (no names/numbers); added Gazelle, 2014, 24 hours, 30 minutes, contractions.
- Description 79.5 PASS. Title 62 REVIEW (short title, nothing to fix without clickbait).
- title.py: 4 titles at 76/100; picked "Does Putting a Wet Phone in Rice Really Work? #shorts" (matches the "Do X really" winners).

## Fact check (2+ sources each)
- Gazelle 2014 test: wet sponge, 7 drying materials over 24 h, uncooked rice absorbed least ("worst of the seven"), open-air sponge did far better: Gazelle (primary); iFixit "Rice is for dinner, not repair".
- Apple: don't put an iPhone in rice, small rice particles could damage it: Apple Support 102643; Popular Science; MacRumors.
- Apple: tap gently with connector facing down, leave in a dry area with some airflow, wait at least 30 minutes before charging, up to 24 h: Apple Support 102643; Popular Science.
- Apple: no external heat source (hair dryer), no compressed air, no cotton swab / paper towel in the connector: Apple Support 102643; Popular Science.

## Visuals
All drawn paper art, no photos. Aqua bathroom: phone tumbling into a sink with splash, red rice bowl, PHONE IN RICE? / SAVES IT?; yellow: 2014 DRYING TEST podium, AIR 1ST (blue), grey blanks, RICE LAST (red); sky blue: OPEN AIR sponge with air swirl vs wet sponge in rice bowl + HOW WET IT STAYED bar race (no numbers), DRIED SLOWEST; lilac: giant phone base with USB port, rice grains raining in, dust in the port, spark, CAN DAMAGE IT; lime: TAP IT. PORT DOWN. phone bouncing on a palm with drips, window + phone on a towel, DRY + A LITTLE AIR; coral: NO HEAT. NO BUDS. hair dryer and cotton bud crossed, clock sweeping to 30 MIN, plug WAIT; back to the sink (loop), RICE SAVES PHONES struck, steaming pot IT'S JUST DINNER.

## Sources
- Apple Support: https://support.apple.com/en-us/102643
- Gazelle (2014): https://www.gazelle.com/thehorn/2014/05/06/gazelles-guide-water-damage-truth-rice-galaxy-everything/
- iFixit: https://www.ifixit.com/News/30047/rice-is-for-dinner-not-repair
- Popular Science: https://www.popsci.com/technology/apple-iphone-rice-disproven/
- MacRumors: https://www.macrumors.com/how-to/do-not-put-wet-iphone-in-rice/
