# Case 035 — You swallow 8 spiders a year in your sleep (paper collage, Kokoro am_michael)
Route: A (Buffer via queue.json), 26 Dec 2026 18:30 IST. Duration 39.8 s (voice 39.3 s), 10 lines. All paper art, no photos.

## Script
If you sleep with your mouth open, you've probably heard that you swallow eight spiders a year.
But to a spider, your bed is an earthquake.
Your heart thumps, your chest rises and falls, and you might even snore.
Spiders feel the world through vibrations, so all that shaking screams danger, keep away.
They don't hunt in beds.
Nothing to catch.
And if one crawled across your face, the tickle would likely wake you, spider experts told Scientific American.
Rod Crawford, the spider expert at the Burke Museum, says there's no recorded case of it, anywhere.
So the real number you swallow is most likely zero.
The spiders are glad too.

## Checks
- hookscore (ig-reel): all 3 openers WEAK (advisory, ~28-40). yt-script hookscore: winner = line 1, 42 WEAK, weakest STAKES (the "earthquake" line carries the stakes at ~5.4 s).
- beats.py: lines 1, 3, 4, 7, 8 over 4 s, each covered by on-screen motion (dangling spider, pulsing heart/breathing lungs, vibration rings, spider crawling across the face, folder + 0 drop). Ignored hook/CTA flags per CLAUDE.md.
- detect.py script: 71.7 (burstiness 52.6 advisory, specificity 72.8, slop 100, voice 96.5). humanize: nothing to strip. Description 66.2.
- title.py: "Is the 8 Spiders a Year Myth True?" 94, "Do You Really Swallow Spiders in Your Sleep?" 76. Picked the "Do X really Y?" form (our best-performing title shape per learnings), subject inside 40 chars.

## Fact check (2+ sources each)
- Breathing, heartbeat and snoring make vibrations that warn spiders off; spiders sense the world through vibrations: Scientific American (Rod Crawford: "Vibrations are a big slice of spiders' sensory universe"); Forest Preserve District of Will County.
- Spiders don't hunt in beds (no prey there): Scientific American; Burke Museum (multiple unlikely circumstances needed).
- A spider crawling across your face would probably wake you: Scientific American; Forest Preserve District ("all but the deepest of sleepers would probably be awoken").
- No recorded case in scientific or medical literature: Burke Museum (Rod Crawford); Forest Preserve District ("no scientific record or medical evidence").
- "Most likely zero": Burke Museum says it can be ruled out for practical purposes; Scientific American experts say only possible as a "strictly random event". Hence "most likely", not "zero".

## Sources
- https://www.burkemuseum.org/collections-and-research/biology/arachnology-and-entomology/spider-myths/myth-you-swallow-spiders
- https://www.scientificamerican.com/article/fact-or-fiction-people-swallow-8-spiders-a-year-while-sleeping/
- https://www.reconnectwithnature.org/headlines/news/myth-buster-we-don-t-really-swallow-eight-spiders
