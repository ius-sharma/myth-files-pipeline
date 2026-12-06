# Case 005: Goldfish have a 3-second memory

Voice: Cedric M, **eleven_flash_v2_5** (credits rule: 22,909 left, ~24 days to reset, needed ~27.8k), no tags. 1 take, 411 credits, 30.1 s.

## Script (as spoken)
Three seconds? Your goldfish actually remembers months.
At the University of Plymouth, goldfish learned to press a lever.
It dropped food.
Then the researchers made it work just one hour a day.
Goldfish learned when.
In 2022, Ben-Gurion University put a goldfish tank on wheels.
The fish drove.
Within a few days, they'd steer it right to a target.
Follow for Case number six, and your goldfish won't forget it.

## Checks
- Hook (hookscore.py): **84.4 STRONG**, "Three seconds? Your goldfish actually remembers months." (question flip). Others: 81.4 (callout), 59.6 (curiosity).
- Beats (beats.py --target 35): no beat > 4 s, hook ≤ 3 s, loop on "goldfish". Estimate 25.5 s; real audio 30.1 s.
- detect.py: **73.7 PASS** (burstiness 55.8, specificity 100, slop 100, fingerprint 100, voice 72.6). humanize: 0 tells.
- Description detect: 91.2 PASS. Title too short for the detector.
- Mix: −18.2 dB mean.

## Facts and sources
- 3-second memory is a myth; goldfish memories last weeks to months: Live Science (Culum Brown, Macquarie Univ.), BBC Wildlife ("at least three months"), Discover ("several months").
- University of Plymouth: goldfish trained to press a lever for food; when it worked only one hour a day they learned to use it at the right time: BBC Wildlife, Country Life, Plymouth thesis (Phil Gee: 1-hour daily reinforcement periods). Year left out (sources differ: 1995 thesis vs 2003).
- Ben-Gurion University (2022, Behavioural Brain Research): goldfish drove a wheeled "fish operated vehicle" to a target after a few days of training: NPR, ScienceDaily.

Sources:
- https://www.livescience.com/goldfish-memory.html
- https://www.discoverwildlife.com/animal-facts/fish/goldfish-memory
- https://www.discovermagazine.com/planet-earth/goldfish-may-have-longer-memories-than-just-three-seconds
- https://researchportal.plymouth.ac.uk/en/studentTheses/temporally-discriminated-operant-responding-in-fish/
- https://www.countrylife.co.uk/out-and-about/curious-question-do-goldfish-really-have-a-three-second-memory-228559
- https://www.npr.org/2022/01/11/1072095219/goldfish-driving-car-israel-study
- https://www.sciencedaily.com/releases/2022/01/220104112241.htm
