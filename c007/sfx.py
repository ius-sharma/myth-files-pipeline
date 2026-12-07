import os, sys, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from sfxlib import *
words = json.load(open('words.json')); T = T_factory(words)
DUR = 39.8; m = Mix(DUR)
def typing(t0, n, cps, g=.3):
    for i in range(n):
        if rng.random() < .85: m.add(t0 + i / cps, typekey(), g, .55)
def knuckle():  # new for this case: dry joint pop = short click + hollow body
    t = tt(.09); return bp(noise(.09), 900, 4500) * env(len(t), .0003, .005) * 1.1 + np.sin(2*np.pi*310*t) * env(len(t), .0008, .014) * .9
def cracks(t0, n, gap, g=.5):
    for i in range(n): m.add(t0 + i*gap, knuckle(), g * rng.uniform(.7, 1), .35 + .1*i)
cracks(.18, 4, .26, .6); m.add(0, whoosh(.5, 300, 3000), .3); m.add(.42, paperslap(), .45); typing(.6, 34, 30, .25); cracks(T('cracking') - .05, 4, .24, .45)
m.add(T('cause') + .05, stampfx(), .9)
m.add(T('donald') - .2, whoosh(.5, 400, 4000), .3)
for w, d in (('family', -.1), ('warned', -.05), ('would', -.2)): m.add(T(w) + d + .15, paperslap(), .4)
m.add(T('so') - .2, whoosh(.5, 300, 3500), .28); m.add(T('so'), scribble(1.1), .15)
for i in range(12): m.add(T('fifty') + i * .09, tick(1500 + i*40), .25)
for k in range(6): cracks(T('cracked') - .1 + k*.95, 4, .23, .28)
m.add(T('twice'), pop(600, 1000, .08), .35)
for i in range(16): m.add(T('36500') - .3 + i * .06, tick(1800 + i*50), .28)
m.add(T('cracks') + .1, typebell(), .35); m.add(T('cracks') + .1, thud(90, .4), .4)
m.add(T('he') - .2, whoosh(.5, 300, 3500), .28); m.add(T('right') - .3, whoosh(.4, 500, 3000), .22); m.add(T('alone') + .5, riser(.9), .2)
m.add(T('neither') + .6, pop(800, 1300, .07), .3); m.add(T('arthritis', 2) + .05, typebell(), .35)
m.add(T("he's"), thud(100, .35), .4); m.add(T('2011') - .1, pop(500, 900, .08), .3)
for i in range(26): m.add(T('215') - .5 + i * .06, pop(700 + 25*i, 1000 + 25*i, .04), .14, .2 + .02*i)
m.add(T('found') - .2, scribble(.6), .18); m.add(T('link'), stampfx(), .85)
m.add(T('that') - .2, whoosh(.5, 300, 3500), .28); m.add(T('gas'), hiss(.5), .22); m.add(T('pull') - .1, creak(.9), .35)
m.add(T('bubble'), knuckle(), 1.0); m.add(T('bubble') + .02, sub(.8), .35); m.add(T('fluid'), splash(.35), .2)
f = T('follow'); m.add(f - .1, paperslap(), .45); m.add(f + .45, pop(600, 1000, .08), .45); m.add(f + 1.55, tick(1200), .5); cracks(f + 2.9, 4, .22, .3)
m.save('sfx.wav')
save_music('music.wav', music(DUR, seed=7, swells=[(T('so'), T('36500'))], dips=[(T('cause'), T('cause') + .6), (T('link'), T('link') + .5)])); print('ok')
