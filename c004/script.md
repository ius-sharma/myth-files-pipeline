# Case 004: Lightning never strikes the same place twice

Voice: Cedric M, **eleven_flash_v2_5** (credits rule: 23,414 left, 25 days to reset, needed 28,806), no tags. 1 take, 505 credits, 41.2 s.

## Script (as spoken)
Never strikes twice? The Empire State Building disagrees.
Lightning hits that tower more than 20 times a year.
NOAA calls it a myth.
Here's the reason.
Lightning favours anything tall, pointy and isolated, like the Empire State.
You're not safe.
Park ranger Roy Sullivan got struck seven separate times.
Between 1942 and 1977.
Somehow, Sullivan survived.
We've had it backwards.
The tallest, loneliest spots get hit again, and again, and again.
Follow for Case number five, before lightning strikes twice.

## Checks
- Hook (hookscore.py): **83.2 STRONG**, "Never strikes twice? The Empire State Building disagrees." (formula: Contrarian Flip / Superlative-style claim). Others: 66.2, 62.6.
- Beats (beats.py --target 35): no beat > 4 s, hook ≤ 3 s, loop on "strikes twice". Estimate 29 s; real audio 41.2 s (Cedric reads slower).
- detect.py: **76.5 PASS** (burstiness 61, specificity 100, slop 100, fingerprint 100, voice 73). humanize: 0 tells.
- Description detect: see desc.txt. Title is too short for the detector to judge (defaults to 50s).

## Facts and sources
- Lightning often strikes the same place repeatedly, especially tall, pointy, isolated objects: NWS, NOAA, NASA SVS.
- Empire State Building hit ~23 (NWS, NASA) to ~25 (NOAA, Fox Weather) times a year -> scripted as "more than 20".
- Roy Sullivan, Virginia park ranger (Shenandoah), struck 7 times 1942–1977, survived all: Guinness World Records (record page + 2023 article), Fox Weather.

Sources:
- https://www.weather.gov/safety/lightning-myths
- https://www.noaa.gov/stories/5-striking-facts-versus-myths-about-lightning-you-should-know
- https://svs.gsfc.nasa.gov/30872/
- https://www.guinnessworldrecords.com/world-records/most-lightning-strikes-survived
- https://www.guinnessworldrecords.com/news/2023/1/incredible-story-of-man-who-survived-being-struck-by-lightning-seven-times-733932
- https://www.foxweather.com/learn/lightning-strike-same-place-twice-weather-sayings-lore
