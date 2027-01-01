# Case 046 — Microwaving food kills the nutrients (paper collage, Kokoro am_michael)
Route: Buffer reminder, 1 Jan 2027 19:00 IST (1 Jan is odd, so Buffer = control/B slot; baseline week, no format change). Voice 35.1 s, 9 voice lines. All paper art. Food family ("mummy says").

## Script
If you microwave your veggies, your mum probably says it kills all the goodness.
But her boiling pot may be worse.
Microwaves just shake the water in your food, and that makes heat.
Any heat breaks down some vitamins. Vitamin C especially.
But in a pot, they also leak into the water, and go down the sink.
A microwave is quick and uses barely a splash of water, so more of those vitamins stay put.
Harvard Health and the US Food and Drug Administration agree.
And no, it won't make your food radioactive.
The goodness wasn't zapped. Some went down the drain.

## Checks
- hookscore (ig-reel): picked line 40.9 WEAK (top); "dead food" version 38.3. yt-script: picked 42, "dead food" 46 (weakest STAKES). Tie on rank sum; kept the "mum says" line for the January food family. Advisory. "But" turn at 4.9 s.
- beats.py: tool estimate over target; real voice 35.1 s. f1 5.9 s, covered by splash drop, spinning clock, KEPT bars.
- detect.py script: 71.7 PASS (burstiness 59.6, specificity 62.2, voice 77.3). Description 76.8 PASS.
- title.py: all 5 at 76; picked "Does Microwaving Food Really Kill the Nutrients? #shorts" (matches the Do X really Y? pattern).

## Fact check (2+ sources each)
- Heat breaks down some nutrients such as vitamin C, on any heat source: Harvard Health ("whether it is from a microwave or a regular oven", vitamin C clearest example); CSIRO (water-soluble vitamins, esp. vitamin C and thiamin, kept by short time + minimal water).
- Boiling leaches nutrients into the cooking water: Harvard Health; CSIRO (microwaving leaches fewer vitamins than boiling).
- Microwave = quick + little water, keeps as much or more: Harvard Health (better job preserving vitamin C); FDA (no more loss than conventional cooking, may keep more vitamins and minerals); CSIRO (at least as nutritious).
- Microwaves make water molecules vibrate -> heat: FDA; CSIRO (water absorbs microwaves).
- Doesn't make food radioactive: FDA; CSIRO.
- Bars on screen are qualitative (no numbers).

## Sources
- https://www.health.harvard.edu/staying-healthy/microwave-cooking-and-nutrition
- https://www.fda.gov/radiation-emittingproducts/resourcesforyouradiationemittingproducts/ucm252762.htm
- https://www.csiro.au/en/research/health-medical/nutrition/microwave-oven-safety
