import sys, json
import os; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from sfxlib import *
words = json.load(open('words.json')); T = T_factory(words)
DUR = 32.2; m = Mix(DUR)
def typing(t0, n, cps, g=.3):
    for i in range(n):
        if rng.random() < .85: m.add(t0 + i / cps + rng.uniform(-.005, .005), typekey(), g, .55)
def bloop(f=380, d=.12):  # new for this case: water bubble pop, pitch rises
    t = tt(d); fr = f * (1 + 2.5 * t / d); return np.sin(2*np.pi*np.cumsum(fr)/sr) * env(len(t), .004, .035) * .6
def clunk():
    a = thud(140, .22) * .8; b = bp(noise(.12), 900, 3000) * env(int(.12*sr), .001, .02) * .5; a[:len(b)] += b; return a
def roll(d): n = noise(d); t = tt(d); return lp(n, 260) * np.minimum(1, t/.15) * np.minimum(1, (d-t)/.2) * 2.2
def tickfast(t0, t1, step=.09):
    k = 0
    while t0 + k*step < t1: m.add(t0 + k*step, tick(2200 if k % 2 else 1700), .16, .45 + .1*(k % 2)); k += 1
tMonths, tAt, tPly, tLever, tFood, tThen, tHour, tWhen, tIn, t2022, tWheels, tDrove, tDays, tSteer, tTarget, tFollow = T('months'), T('at'), T('plymouth'), T('lever'), T('food'), T('then'), T('hour'), T('when'), T('in'), T('2022'), T('wheels'), T('drove'), T('days'), T('steer'), T('target'), T('follow')
m.add(0, whoosh(.5, 300, 3000), .35); m.add(.42, paperslap(), .55); typing(.6, 34, 30)
tickfast(.9, tMonths - .05, .25)
m.add(tMonths, stampfx(), .9); m.add(tMonths + .05, thud(80, .4), .4)
m.add(tAt - .25, whoosh(.6, 200, 2500), .3); m.add(tAt + .1, scribble(1.0), .16)
for i in range(5): m.add(tAt + .5 + i * .45, bloop(300 + i * 40), .22, .35 + i * .08)
m.add(tLever, clunk(), .55)
for i in range(9): m.add(tFood - .1 + i * .07, pop(900 + i * 40, 1300, .04), .14, .3 + i * .05)
m.add(tThen - .2, whoosh(.5, 300, 3500), .28); tickfast(tThen + .1, tIn - .4, .12)
m.add(tHour, pop(600, 1000, .08), .35); m.add(tWhen, clunk(), .5); m.add(tWhen + .1, typebell(), .25)
m.add(tIn - .25, whoosh(.6, 200, 3000), .3); m.add(t2022, paperslap(), .4); typing(T('ben-gurion'), 20, 32, .22)
m.add(tWheels - .3, scribble(.8), .14)
m.add(tDrove - .1, roll(tTarget - tDrove + .3), .5)
for i in range(4): m.add(tDrove + .3 + i * .8, bloop(260 + i * 30, .1), .15, .6)
m.add(tSteer, pop(500, 900, .07), .25); m.add(tTarget + .05, typebell(), .45); m.add(tTarget + .05, thud(110, .3), .35)
m.add(tFollow - .1, paperslap(), .45); m.add(tFollow + .45, pop(600, 1000, .08), .45); m.add(tFollow + 1.55, tick(1200), .5); m.add(tFollow + 1.55, pop(500, 900, .06), .35)
m.save('sfx.wav')
save_music('music.wav', music(DUR, seed=5, swells=[(tIn - 1.2, tIn)], dips=[(tMonths, tMonths + .6), (tTarget, tTarget + .4)]))
print('ok')
