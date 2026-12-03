import sys, json, math
import os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from sfxlib import *
words = json.load(open('words.json')); T = T_factory(words)
DUR = 49.0; m = Mix(DUR)
tDidnt, t1712, tBorn, tPump, tAnd, tAround, t1698 = T("didn't"), T('1712'), T('born'), T('pumping'), T('and'), T('around'), T('1698')
tSo, t1763, tWasted, tHeating, tAgain, tFix, tSep, tFully, tAbout = T('so'), T('1763'), T('wasted'), T('heating'), T('again', 2), T('fix'), T('separate'), T('fully'), T('about')
tSo2, tDidnt2, tMade, tFollow = T('so', 2), T("didn't", 2), T('made'), T('follow')

def typing(t0, n, cps, g=.35):
    for i in range(n):
        if rng.random() < .85: m.add(t0 + i / cps + rng.uniform(-.005, .005), typekey(), g, .55)
# hook
m.add(0.0, whoosh(.5, 300, 3000), .4, .5); m.add(0.42, paperslap(), .6)
m.add(0.2, scribble(2.0), .12, .7)
typing(0.6, 39, 30); typing(2.1, 21, 30); typing(tDidnt - 0.1, 19, 34)
m.add(tDidnt, sub(1.2), .7); m.add(tDidnt, thud(60, .5), .5)
# blueprint
m.add(t1712 - .3, whoosh(.5, 200, 2500), .35); m.add(t1712, scribble(2.6), .3, .45)
for k in range(4): m.add(t1712 + 1.2 + k * .25, tick(2200), .25, .3 + k * .15)
m.add(t1712 + .6, thud(150, .2), .3)
m.add(tBorn - .4, whoosh(.4, 500, 5000), .3, .2); m.add(tBorn, pop(500, 800, .08), .3, .2)
per = 2 * math.pi / 3.2
k = 0
while tPump + k * per / 2 < tAnd + .3:
    tt0 = tPump + k * per / 2; m.add(tt0, thud(55, .5), .45); m.add(tt0 + .05, creak(.45), .3, .6)
    if k % 2 == 0: m.add(tt0 + .2, splash(.4), .35, .85)
    k += 1
# evidence
m.add(tAnd, scribble(1.2), .2); m.add(tAnd + .2, paperslap(), .5, .6); m.add(tAround - .1, whoosh(.35, 600, 5000), .25, .7); m.add(tAround + .1, paperslap(), .5, .4)
m.add(tAround + .4, hiss(1.5), .15, .7); m.add(t1698 - .1, whoosh(.35, 600, 5000), .25, .7); m.add(t1698 + .1, paperslap(), .5, .5)
# glasgow
m.add(tSo - .3, whoosh(.6, 200, 2500, rev=True), .35); m.add(t1763, thud(70, .5), .5); m.add(t1763, scribble(1.4), .2)
m.add(tWasted, hiss(1.2, .2), .3)
half = 1 / 2.2; k = 0
while tHeating + k * half < tAgain + .4:
    m.add(tHeating + k * half, hiss(.4, .02) if k % 2 == 0 else tick(900, .05), .35 if k % 2 == 0 else .3, .5); k += 1
m.add(tHeating, riser(tAgain + .3 - tHeating), .25)
# condenser
m.add(tFix - .2, whoosh(.5, 300, 4000), .35); m.add(tFix, scribble(.9), .2); m.add(tSep, scribble(1.0), .2, .65); m.add(tSep + 1.0, hiss(2.0, .3), .12, .6)
m.add(tFully, tick(1800), .3); m.add(tFully + .1, tick(1800), .25); m.add(tAbout, downer(.8), .35); m.add(tAbout + .6, pop(400, 700, .1), .5)
# verdict
m.add(tSo2 - .2, whoosh(.5, 200, 3000), .35); m.add(tSo2 + .1, paperslap(), .5)
m.add(tDidnt2, stampfx(), 1.0)
typing(tMade - .2, 23, 30, .3); typing(tMade + .7, 26, 34, .3); m.add(tMade + .7 + 26 / 34 + .05, typebell(), .25)
# outro
m.add(tFollow - .1, paperslap(), .45); m.add(tFollow + .45, pop(600, 1000, .08), .45); m.add(tFollow + 1.55, tick(1200), .5); m.add(tFollow + 1.55, pop(500, 900, .06), .35)
m.save('sfx.wav')
save_music('music.wav', music(DUR, swells=[(tDidnt2 - 1, tDidnt2)], dips=[(tDidnt - .05, tDidnt + .6), (tDidnt2 - .05, tDidnt2 + .5)]))
print('ok')
