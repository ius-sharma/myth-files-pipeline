# Case 043 — Closing apps saves battery (paper collage, Kokoro am_michael)
Route: Windsor, 30 Dec 21:15 IST (uploaded 13:32 IST, id sSuUKPVyLVg) (30 Dec is even, so the test slot is Buffer; this is the control/B slot. Baseline week 30 Dec-3 Jan: no format change, so both videos are the current style). Duration 32.5 s (voice 32.0 s), 9 voice lines. All paper art. Phone/tech family.

## Script
When your phone hits ten percent, you probably close every app you've got open to save it.
But most were already asleep.
Leave an app, and your phone freezes it in place, like pausing a game.
Google's Android Open Source Project says frozen apps save battery, and pop back fast.
Swipe one away, and the phone must load it again from scratch.
That restart works the processor harder.
Your battery pays.
Apple Support says to close an app only if it stops responding.
So all that app closing was mostly a workout for your thumb.

## Checks
- hookscore (ig-reel): "When your phone hits 10 percent..." 50.7 OK (used), others 33.7 / 32.4. yt-script hookscore: same line wins (48 WEAK, weakest STAKES). "But" turn at 5.2 s.
- beats.py: on target (~33 s); long lines covered by motion (thumb flicking cards, Zzz, snowflakes, pop-back, swipe + loading bar, sweating chip, draining battery, thumb lifting a dumbbell).
- detect.py script: 66.2 REVIEW (burstiness 42.5 advisory, all other checks >= 81). Description 77.7 PASS.
- title.py: all 5 scored 76; picked "Does Closing Apps Really Save Battery? #shorts" (the "Do X really Y?" shape that wins on this channel, subject in the first 40 chars).

## Fact check (2+ sources each)
- Apps you leave are kept in memory and frozen/suspended, using little CPU/power: AOSP Cached apps freezer ("stops execution for cached processes", "significant battery savings"); Android Developers memory overview (process stays cached, app switching faster); TechRadar (Central Queensland University's Chugh: "Both iOS and Android suspend idle apps in memory").
- Reopening a closed app means a cold start / loading from scratch, more processor work: AOSP (freezing "prevents a cold start"); TechRadar (Athwal: reloading "takes power from your processor and RAM").
- Close an app only if unresponsive: Apple Support 109359 ("You should close an app only if it's unresponsive"); Quartz/TechRadar report Apple and Google saying the same.
- Exception (background navigation/music/calls) kept in the description, not the voice.

## Sources
- https://support.apple.com/109359
- https://source.android.com/docs/core/perf/cached-apps-freezer
- https://developer.android.com/topic/performance/memory-overview
- https://www.techradar.com/phones/does-swiping-away-apps-actually-save-your-phones-battery-life-the-answer-isnt-what-you-think
