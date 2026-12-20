# Case 027: Does Spicy Food Really Give You Stomach Ulcers? #shorts

Voice: Cedric M, **eleven_flash_v2_5** (ElevenLabs fallback: GEMINI_API_KEY not set; generativelanguage.googleapis.com returns 403). 1 take, 203 credits, 30.05 s raw, sped 1.05x to 28.7 s (voice + word times). Publish 20 Dec 2026 20:45 IST (queued for Buffer). Hook type: zack-situation. Food/body mirror myth.

## Script (as spoken)
If you get a stomach ulcer, most people blame the spicy food you love.
But your stomach wall is coated in mucus that keeps its own acid away.
A tiny spiral germ can burrow into that layer, the wall underneath gets inflamed, and the acid eats a sore into it.
Painkillers like aspirin, taken often, can wear it down too.
So doctors kill the germ.
Spicy food can make an ulcer sting, but it doesn't cause one.

## Checks
- Openers (hookscore, advisory): 31.2 / 28.4 / 25.5, all low on SPECIFICITY (no numbers by design). Used a trimmed "If you get a stomach ulcer..." (Zack situation shape, answer withheld).
- Beats: 77 words, ~28 s estimate; the 3-clause germ sentence (~8 s) is split on screen into burrow / inflamed / sore beats.
- detect.py: 35.6 FLAGGED (specificity 0 and burstiness 37, both advisory for number-free Zack scripts, as on 025/026); slop 100, fingerprint 100, voice 60. humanize: nothing to strip. Title 62.0 REVIEW (same shape as earlier titles); description 77.8 PASS.
- Mix: -18.4 dB mean. Myth tag on screen from frame 1 (weekly review change 2).

## Facts
- Spicy food (and stress) don't cause peptic ulcers but can make symptoms worse: Mayo Clinic, Live Science ("can irritate existing ulcers"), Harvard Health (food plays a minor or negligible role), University Hospitals.
- The stomach lining is coated in a mucous layer that protects it from acid; ulcers form where acid eats into the inner surface: Mayo Clinic.
- H. pylori (a spiral-shaped bacterium) burrows into the stomach's mucosal lining and causes inflammation that can lead to an ulcer: Live Science, Mayo Clinic, Nobel press release (spiral-shaped).
- Long-term aspirin/NSAID use makes the lining prone to damage and ulcers: NIDDK, Mayo Clinic, Harvard Health.
- Ulcers from H. pylori are cured by eradicating the bacterium with antibiotics: Nobel Prize press release 2005, Harvard Health, University Hospitals.
- Left out: percentages (Nobel ">90% of duodenal ulcers" vs UH "NSAIDs 80-90%" disagree on which cause leads), so the script names both causes without ranking them.

Sources:
- Mayo Clinic: https://www.mayoclinic.org/diseases-conditions/peptic-ulcer/symptoms-causes/syc-20354223
- NIDDK: https://www.niddk.nih.gov/health-information/digestive-diseases/peptic-ulcers-stomach-ulcers/symptoms-causes
- Harvard Health: https://www.health.harvard.edu/digestive-health/medical-myths-does-food-cause-ulcers
- Nobel Prize 2005 press release: https://www.nobelprize.org/prizes/medicine/2005/press-release/
- University Hospitals: https://www.uhhospitals.org/blog/articles/2025/11/spicy-food-doesnt-cause-ulcers
- Live Science: https://www.livescience.com/22450-does-spicy-food-really-cause-ulcers.html
