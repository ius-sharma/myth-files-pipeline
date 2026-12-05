import sys, json
import os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from sfxlib import *
words = json.load(open('words.json')); T = T_factory(words)
DUR = 43.2; m = Mix(DUR)
def typing(t0, n, cps, g=.3):
    for i in range(n):
        if rng.random() < .85: m.add(t0 + i / cps + rng.uniform(-.005, .005), typekey(), g, .55)
def crack(d=1.6):  # new for this case: sharp crack + rolling low rumble
    n = noise(d); t = tt(d)
    snap = hp(n, 1500) * np.exp(-t / .035) * 1.1
    roll = lp(noise(d), 180) * (np.minimum(1, t / .08) * np.exp(-t / (d * .45))) * 3.0
    return snap + roll
def rain(d, a=.04): n = noise(d); t = tt(d); return bp(n, 1500, 7000) * np.minimum(1, t / .6) * np.minimum(1, (d - t) / .6) * a * 6
tDis, tL1, t20, tYear, tNoaa, tMyth, tHere, tL2, tTall, tPointy, tIso, tEmp2, tYou, tPark, tSeven, tBetween, t1942, t1977, tSurv, tWe, tBack, tA1, tA2, tA3, tFollow = T('disagrees'), T('lightning'), T('20'), T('year'), T('noaa'), T('myth'), T("here's"), T('lightning', 2), T('tall'), T('pointy'), T('isolated'), T('empire', 2), T("you're"), T('park'), T('seven'), T('between'), T('1942'), T('1977'), T('survived'), T("we've"), T('backwards'), T('again'), T('again', 2), T('again', 3), T('follow')
m.add(0, whoosh(.5, 300, 3000), .35); m.add(.42, paperslap(), .55); typing(.6, 30, 30); typing(.6 + 1.05, 26, 30)
m.add(tDis + .05, crack(1.8), .55)
typing(tDis - .1, 19, 34, .25)
m.add(tL1 - .2, whoosh(.6, 200, 2500), .3); m.add(tL1, scribble(1.0), .18); m.add(tL1 + 1.3, crack(1.2), .4); m.add(tL1 + 1.9, crack(1.0), .3)
m.add(t20, crack(1.4), .45); m.add(t20, pop(500, 900, .08), .3)
for k in range(20): m.add(t20 + k * (tNoaa - .3 - t20) / 20, tick(rng.uniform(1800, 2600)), .14, rng.uniform(.3, .7))
m.add(tYear, crack(1.0), .3); m.add(t20 - .3, rain(tNoaa - t20 + .3), .5)
m.add(tNoaa - .2, whoosh(.5, 400, 4000), .3); m.add(tNoaa + .2, paperslap(), .5); m.add(tMyth, stampfx(), .8)
m.add(tHere, pop(600, 1000, .08), .3)
m.add(tL2, scribble(1.2), .18)
for tt0 in (tTall, tPointy, tIso): m.add(tt0, pop(500, 900, .07), .3)
m.add(tEmp2 + .05, crack(1.3), .45); m.add(tEmp2 + .1, tick(2400), .25)
m.add(tYou - .2, whoosh(.6, 200, 2500), .3); m.add(tYou, sub(1.0), .4); m.add(tPark - .3, scribble(1.4), .15)
m.add(tSeven, crack(1.1), .35)
for i in range(7): m.add(tSeven + i * .12, pop(700 + i * 60, 1100 + i * 60, .06), .25, .3 + i * .06)
m.add(t1942 - .1, scribble(1.6), .12)
m.add(tSurv, thud(120, .3), .4); m.add(tSurv + .05, pop(500, 800, .08), .3)
m.add(tWe - .2, whoosh(.5, 200, 3000), .3); m.add(tWe + .1, paperslap(), .45); m.add(tBack, stampfx(), 1.0); typing(tBack + .3, 30, 32, .25); typing(tBack + .3 + 1.0, 30, 32, .25)
m.add(tA1 - .5, whoosh(.5, 300, 3000, rev=True), .3)
for i, h in enumerate((tA1, tA2, tA3)): m.add(h, crack(1.4 + i * .3), .4 + i * .08)
m.add(tA1 - .5, rain(tFollow - tA1 + .5), .45)
m.add(tFollow - .1, paperslap(), .45); m.add(tFollow + .45, pop(600, 1000, .08), .45); m.add(tFollow + 1.55, tick(1200), .5); m.add(tFollow + 1.55, pop(500, 900, .06), .35)
m.save('sfx.wav')
save_music('music.wav', music(DUR, swells=[(tBack - 1, tBack)], dips=[(tDis, tDis + .6), (tBack - .05, tBack + .5)]))
print('ok')
