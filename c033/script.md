# Case 033 — Milk is good for cats (paper collage, Kokoro am_michael)
Route: A (Buffer via queue.json), 25 Dec 2026 18:30 IST. Duration 40.2 s (voice 39.7 s), 10 lines. All paper art, no photos.

## Script
If your cat comes running for a saucer of milk, you probably think it's the perfect treat.
But most grown-up cats can't properly digest it.
As a kitten, it makes plenty of lactase, the enzyme that breaks down the sugar in Mum's milk.
Then it's weaned.
By a few months old it's on solid food, and it makes less and less lactase.
So the sugar in cow's milk doesn't get digested properly, and vets at Britain's PDSA warn of tummy pain, vomiting and diarrhoea.
It still begs, because the fat in milk tastes great.
But Cats Protection, a British cat charity, says the one drink it needs is water.
So that saucer of milk? Pour it on your own cereal.

## Checks
- hookscore (ig-reel): top "If your cat comes running for a saucer of milk..." 29.8 WEAK (advisory; Zack openers carry no numbers). yt-script hookscore: same line 42 WEAK, weakest STAKES (the stakes land in the 'But' line at 5 s).
- beats.py: over the 28 s target; long lines covered by on-screen changes (kitten + mum, lactase strip, snip; bar race; carton pour, belly, 3 symptom strips).
- detect.py script: 67.2 REVIEW (pass bar 65; specificity 81.8, voice 72.5, slop 100, burstiness 47.5 advisory). First draft 37.7 (no names); added PDSA, Cats Protection, British, Mum.
- humanize: nothing to strip. Description 74.9 PASS. Title 62 REVIEW (short title).
- title.py: "Is Milk Really Good for Cats? #shorts" 90/100 (tied top; matches the "Is X really" winners and what the video proves).

## Fact check (2+ sources each)
- Most adult cats are lactose intolerant: Cats Protection ("most adult cats are lactose intolerant"); PDSA ("Most cats are actually lactose intolerant").
- Kittens make lactase for mum's milk, less after moving to solid food: Cats Protection; PDSA (weaned by a few months old, lack the enzyme as adults).
- Effects: PDSA (vomiting, diarrhoea, stomach pain); Cats Protection (diarrhoea most common, gurgling, bloating).
- Cats like milk for the fat: Cats Protection; PDSA.
- Adult cats only need water: Cats Protection ("The best thing for adult cats to drink is water"); PDSA ("Your cat only needs to drink water").
