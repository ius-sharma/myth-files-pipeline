import sys, json
import os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from sfxlib import *
words = json.load(open('words.json')); T = T_factory(words)
DUR = 38.6; m = Mix(DUR)
def typing(t0, n, cps, g=.3):
    for i in range(n):
        if rng.random() < .85: m.add(t0 + i / cps + rng.uniform(-.005, .005), typekey(), g, .55)
def chirp(d=.05):  # new for this case: echolocation click, fast downward sweep
    t = tt(d); u = t / d; f = 9000 * .35**u; return np.sin(2*np.pi*np.cumsum(f)/sr) * env(len(t), .002, .012) * .5
def flutter(d=.6, rate=11):  # leathery wing beats
    t = tt(d); n = lp(noise(d), 900); return n * (.5 + .5*np.sin(2*np.pi*rate*t))**3 * np.minimum(1, t/.05) * np.minimum(1, (d-t)/.1) * 1.4
def sonar_run(t0, t1, gap=.11, g=.14):
    k = 0
    while t0 + k*gap < t1: m.add(t0 + k*gap, chirp(), g, .55 + .25*np.sin(k)); k += 1
tBlind, tDark, tThe, tPlain, tArent, tTheir, tEyes, tPitch, tWe, tMany, tSound, tMatter, tFly, tDont, tWings, tMetres, tSight, tEgy, tSharp, tSonar, tBoth, tFollow = T('blind'), T('darkness'), T('the'), T('plainly'), T("aren't"), T('their'), T('eyes'), T('pitch'), T('we'), T('many'), T('sound'), T('matter'), T('flying'), T("don't"), T('wings'), T('metres'), T('sight'), T('egyptian'), T('sharp'), T('sonar'), T('both'), T('follow')
m.add(0, whoosh(.5, 300, 3000), .35); m.add(.42, paperslap(), .55); typing(.6, 24, 30); m.add(.3, flutter(1.4), .25, .35)
m.add(tBlind, pop(500, 800, .08), .3); m.add(tDark, stampfx(), .9); m.add(tDark + .05, thud(80, .4), .4)
m.add(tThe - .2, whoosh(.5, 400, 4000), .3); m.add(tThe + .2, paperslap(), .5); typing(tPlain + .1, 22, 26, .25)
m.add(tArent + .1, stampfx(), .75)
m.add(tTheir - .2, whoosh(.6, 200, 2500), .28); m.add(tEyes, pop(800, 1400, .06), .3); m.add(tPitch - .3, downer(1.0), .35); m.add(tPitch + .3, typebell(), .2)
m.add(tWe - .1, thud(100, .35), .4)
m.add(tMany - .3, flutter(1.2, 13), .3, .3); sonar_run(tSound - .4, tMatter - .2)
m.add(tMatter, pop(400, 700, .1), .3)
m.add(tFly - .25, whoosh(.7, 200, 2500), .3); m.add(tFly + .1, flutter(2.0, 6), .35, .5); m.add(tDont, sub(.8), .35); m.add(tDont + .05, scribble(.4), .18)
m.add(tWings, scribble(1.4), .14); m.add(tMetres, pop(600, 1000, .08), .35); m.add(tSight, typebell(), .35)
m.add(tEgy - .2, whoosh(.5, 300, 3500), .28); m.add(tEgy, flutter(1.0, 12), .25, .6); m.add(tSharp, pop(900, 1500, .06), .3); sonar_run(tSonar - .1, tBoth + .6, .09, .12)
m.add(tBoth, thud(120, .3), .4); m.add(tBoth + .05, typebell(), .3)
m.add(tFollow - .1, paperslap(), .45); m.add(tFollow + .45, pop(600, 1000, .08), .45); m.add(tFollow + 1.55, tick(1200), .5); m.add(tFollow + 1.55, pop(500, 900, .06), .35)
m.save('sfx.wav')
save_music('music.wav', music(DUR, seed=6, swells=[(tFly - 1.2, tFly)], dips=[(tDark, tDark + .6), (tArent, tArent + .5)]))
print('ok')
