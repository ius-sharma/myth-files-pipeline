# Case 006: Blind as a bat

Voice: Cedric M, **eleven_flash_v2_5** (same credits rule), no tags. 1 take, 459 credits, 36.5 s.

## Script (as spoken)
Stop calling bats blind. They see in darkness.
The United States Geological Survey says it plainly: bats aren't blind.
Their small eyes even work in what you'd call pitch black.
We misread them.
Many bats hunt by sound, so we figured eyes didn't matter.
Flying foxes don't.
Their wings can stretch to one and a half metres.
They use sight.
Egyptian fruit bats have sharp eyes and sonar, and use both.
Follow for Case number seven, and stop calling bats blind.

## Checks
- Hook (hookscore.py): **80.2 STRONG**, "Stop calling bats blind. They see in darkness." (negative command). Others: 59.0, 56.0.
- Beats: no beat > 4 s, hook ≤ 3 s, loop on "stop calling bats blind". Estimate 29.5 s; real audio 36.5 s.
- detect.py: **75.3 PASS** (burstiness 57.4, specificity 100, slop 100, fingerprint 100, voice 78.5). humanize: 0 tells.
- Description detect: 92.2 PASS.
- Mix: −18.9 dB mean.

## Facts and sources
- Bats are not blind; small, sensitive eyes that work in near pitch-black: USGS FAQ, Britannica, Live Science.
- Many bats use echolocation at night; the myth comes from night activity + hunting by sound: Britannica, Live Science.
- Flying foxes navigate by sight rather than echolocation; wingspan up to ~1.5 m (Britannica) / 1.8 m (San Diego Zoo) -> scripted "can stretch to one and a half metres": Britannica, San Diego Zoo.
- Egyptian fruit bats have sharp vision and also echolocate, using both: Live Science (2015 Current Biology), Science News (2022 Current Biology, Tel Aviv Univ.).

Sources:
- https://www.usgs.gov/faqs/are-bats-blind
- https://www.britannica.com/story/are-bats-really-blind
- https://www.livescience.com/55986-are-bats-really-blind.html
- https://www.britannica.com/animal/flying-fox
- https://animals.sandiegozoo.org/node/186
- https://www.sciencenews.org/article/egyptian-fruit-bat-echolocation-day-light-sound-vision
