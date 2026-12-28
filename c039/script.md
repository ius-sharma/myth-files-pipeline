# Case 039 — Dogs eat grass because they're sick (paper collage, Kokoro am_michael)
Route: A (Buffer via queue.json), 28 Dec 2026 18:30 IST. Duration 32.5 s (voice 32.0 s), 8 lines. All paper art, no photos. Pets family.

## Script
If your dog chews grass in the yard, you probably think its tummy hurts and it wants to throw up.
But most grass-eating dogs aren't sick at all.
In a UC Davis survey, fewer than one in ten owners saw their dog look ill first.
And most dogs didn't throw up afterwards.
The American Kennel Club says grass is a poor way to make a dog vomit.
Wolves eat plants too, and lots of dogs just like the taste.
Keep it off sprayed lawns, and see a vet if it seems sick.
Otherwise, your dog's fine. It's just having a grass salad.

## Checks
- hookscore (ig-reel): 32.4 / 29.8 / 19.8 (advisory, all WEAK: no numbers/names in Zack openers). yt-script hookscore: winner = line used, 42 WEAK, weakest STAKES (the "aren't sick at all" turn at 5.8 s carries it).
- beats.py --target 28: 4 lines > 4 s, covered by motion (chewing head, survey ticks, bar race, bouncing bucket, swaying blade, munching wolf, spray mist). Ignored hook/CTA flags.
- detect.py script: 65.4 (burstiness 48 advisory, specificity 61.5, voice 74.6). Description 66.1. humanize: nothing to strip.
- title.py: all 5 at 76; picked "Do Dogs Really Eat Grass Because They're Sick?" (our "Do X really" shape, subject inside 40 chars).

## Fact check (2+ sources each)
- Grass eating is common in healthy dogs, not a sign of illness: dvm360 (Sueda, Hart & Cliff 2008: "a common behavior in normal dogs unrelated to illness"); Popular Science ("not what the research shows"); PetMD ("most dogs do not eat grass to vomit").
- Fewer than 1 in 10 looked ill first (survey 8% per dvm360, "about 9 percent" per Popular Science; UC Davis per PopSci and Hart's UC Davis affiliation on dvm360). Said as "fewer than one in ten" so both estimates fit.
- Most didn't (regularly) vomit afterwards: dvm360 22% regularly vomit; Popular Science ~22%; AKC ("many dogs routinely eat grass and not vomit").
- Grass a poor emetic: AKC ("most grass a relatively poor emetic"); dvm360 (vomiting "incidental to, rather than caused by" plant eating).
- Wolves/wild canids eat plants: AKC (wild canid species commonly eat grass); dvm360 (plant material in wolf scats/stomachs).
- Some dogs like the taste: AKC; Popular Science (Siracusa: "a food they enjoy").
- Sprayed lawns / vet if sick: PetMD (pesticides, vet if signs of illness); Popular Science (keep off chemically treated lawns; vet if sick before eating).

## Sources
- https://www.akc.org/expert-advice/lifestyle/mythbuster-monday-why-do-dogs-eat-grass/
- https://www.dvm360.com/cvc-2008-highlights-why-do-dogs-and-cats-eat-grass
- https://www.popsci.com/environment/why-dogs-eat-grass
- https://www.petmd.com/dog/behavior/why-do-dogs-eat-grass
