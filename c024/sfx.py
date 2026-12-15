import os, sys, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from sfxlib import *
words = json.load(open('words.json')); T = T_factory(words)
DUR = 27.7; m = Mix(DUR)
def chirp(f=3200, d=.09): t = tt(d); return np.sin(2*np.pi*(f + 1800*t/d)*t) * env(len(t), .004, .03) * .6
def flutter(d=.6): n = noise(d); t = tt(d); return bp(n, 300, 2500) * (0.5 + 0.5*np.sign(np.sin(2*np.pi*18*t))) * env(len(n), .02, d*.4) * .5
for k in range(6): m.add(0.15 + k * .38, chirp(3000 + 150 * (k % 3)), .25, .4 + .1 * (k % 2))
for k in range(3): m.add(.4 + k * .98, thud(200, .1), .15)
m.add(T('probably'), paperslap(), .3); m.add(T('mother') - .1, chirp(2600, .12), .3, .25)
m.add(T('smell') - .05, whoosh(.6, 800, 3000), .25); m.add(T('leave') - .05, flutter(.8), .4, .3)
m.add(T('but') - .2, whoosh(.6, 300, 3000), .4); m.add(T('often'), scribble(.3), .25); m.add(T('fledgling') + .2, stampfx(), .7)
m.add(T('a', 3) - .2, whoosh(.5, 400, 4000), .35); m.add(T('hops'), flutter(.9), .4); m.add(T('2') - .05, paperslap(), .35)
for k in range(8): m.add(T('2') + k * .12, tick(1500 + 60 * k, .02), .2)
m.add(T('flies'), flutter(.5), .3); m.add(T('well') + .3, thud(110, .25), .4)
m.add(T('hides') - .1, hiss(.4), .25); m.add(T('parents') - .3, flutter(.9), .4, .3); m.add(T('feeding'), chirp(3400, .1), .35); m.add(T('feeding') + .15, chirp(3600, .1), .3)
m.add(T('feeding') + .2, pop(600, 1000, .07), .3)
m.add(T('if', 2) - .2, whoosh(.5, 600, 4000), .35); m.add(T('feathers'), pop(500, 900, .07), .3)
m.add(T('put') - .05, whoosh(.6, 300, 2500), .3); m.add(T('nest', 2), thud(160, .2), .35); m.add(T('nest', 2) + .1, typebell(), .25)
m.add(T('parents', 2) - .3, flutter(.8), .4, .35); m.add(T("won't"), chirp(3300, .1), .3); m.add(T('abandon') + .1, scribble(.3), .3)
m.add(T('touched') + .1, stampfx(), .7)
for k in range(4): m.add(T('touched') + .7 + k * .35, chirp(3000 + 200 * k), .22)
m.save('sfx.wav')
save_music('music.wav', music(DUR, seed=24, swells=[(T('but'), T('fledgling')), (T('parents'), T('feeding'))], dips=[(T('fledgling'), T('fledgling') + .4), (T('touched'), T('touched') + .5)])); print('ok')
