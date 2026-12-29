# Case 041 — Washing your hair every day makes it fall out (paper collage, Kokoro am_michael)
Route: A (Buffer via queue.json), 29 Dec 2026 18:30 IST. Duration 33.4 s (voice 33.0 s), 9 voice lines. All paper art, no photos. Hair family (lead family).

## Script
If you find a clump of hair in the shower drain, you probably blame washing it every day.
But that hair was leaving anyway.
Every hair grows, rests, then lets go.
The American Academy of Dermatology says you shed dozens of them every day.
Most stay tangled in your hair until shampoo rinses them loose.
Cleveland Clinic's Wilma Bergfeld says washing only frees hairs that were already resting,
so skip a few washes and you'll see days of hair fall out at once.
Scarier, same hair.
So your shampoo didn't steal that hair. It just gave it a ride to the drain.

## Checks
- hookscore (ig-reel): 31.1 / 28.4 (used) / 25.5, all WEAK (advisory; it rewards numbers). yt-script hookscore: used line is the winner, 42 WEAK, weakest STAKES. Scorers disagree; kept the drain line because it is the hero image of frame 1. "But" turn at 5.0 s.
- beats.py (--target 33): 4.1 s over its target; long lines covered by motion (spinning clump + shower water, walking suitcase, raining hairs, rising suds, calendar Xs, clump dropping into the drain, shampoo-bottle ride).
- detect.py script: 91.3 PASS (first draft 50.6; naming AAD + a 3-word line fixed it). Description 73.8 PASS.
- title.py: all 5 at 76; picked "Does Washing Your Hair Every Day Make It Fall Out? #shorts" (do-X-really format, matches what the video proves).

## Fact check (2+ sources each)
- Normal daily shedding is dozens of hairs: AAD (50-100 a day), Cleveland Clinic (about 50-150; different estimates, so the voice says "dozens"), GoodRx dermatologist Megan Couvillion (up to 100).
- Hairs grow, rest, then shed; washing only dislodges resting hairs, it doesn't cause the loss: Cleveland Clinic (Wilma Bergfeld: shampooing massages follicles whose hairs are already in the resting/shedding phase); GoodRx (showering isn't increasing hair release; loose hairs get caught in the rest of the hair).
- Washing less often shows several days of shedding at once: GoodRx ("several days' worth of shedding at once"); Cleveland Clinic (more shedding on wash days if you wash only once or twice a week).
- Note: Cleveland Clinic also says very frequent washing can increase shedding on the day; the video doesn't claim daily washing is ideal, only that it doesn't cause hair loss.

## Sources
- https://www.aad.org/public/diseases/hair-loss/insider/shedding
- https://health.clevelandclinic.org/how-much-hair-is-normal-to-lose-in-the-shower/
- https://www.goodrx.com/health-topic/hair/how-much-hair-is-normal-to-lose-in-the-shower
