import os, sys, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from sfxlib import *
words = json.load(open('words.json')); T = T_factory(words)
DUR = 36.0; m = Mix(DUR)
def ping(d=.12, f=3200): t = tt(d); return np.sin(2*np.pi*f*t) * env(len(t), .001, .03) * .4   # tweezer tip click
def yank():
    w = whoosh(.25, 1500, 7000) * .7; p = ping(.08, 4200); w[:len(p)] += p; return w
m.add(.2, whoosh(.5, 300, 3000), .3)
m.add(T('grey') - .35, whoosh(.4, 800, 5000), .25); m.add(T('pluck') - .2, ping(), .4); m.add(T('pluck'), yank(), .5)
m.add(T("won't") - .1, pop(600, 900, .07), .35); m.add(T("won't") + .1, pop(700, 1000, .07), .35); m.add(T('double'), stampfx(), .85)
m.add(T('this') - .2, paperslap(), .4)
for k in range(5): m.add(T('every') + .06*k, tick(1500 + 120*k), .3, .3 + .1*k)
for k in range(5): m.add(T('1', 2) - .3 + .07*k, pop(800 + 60*k, 1200 + 60*k, .06), .3, .3 + .1*k)
m.add(T('pull') + .1, ping(), .4); m.add(T('grey', 2), yank(), .5)
m.add(T('regrows'), riser(1.2), .25); m.add(T('1', 3), typebell(), .35)
m.add(T('pigment') - .25, whoosh(.5, 200, 2500), .3)
for k in range(14): m.add(T('cells') + .08*k, tick(900 - 30*k), .25, .5)
m.add(T('retired'), stampfx(), .7)
for k in range(4): m.add(T('react') + .1*k, pop(900, 1300, .06), .3, .3 + .15*k)
m.add(T("habit's") - .1, thud(90, .3), .35)
n = 0; tp = T('pluck', 2)
while tp + .33*n < T('scar') and n < 9: m.add(tp + .33*n + .1, yank(), .3, .5); n += 1
m.add(T('scar'), scribble(.4), .35); m.add(T('stop', 2), stampfx(), .7)
m.add(T('if') - .2, paperslap(), .45); m.add(T('send') - .1, whoosh(.5, 600, 5000), .3); m.add(T('1', 4), typebell(), .3)
m.save('sfx.wav')
save_music('music.wav', music(DUR, seed=17, swells=[(T('every'), T('hair', 3)), (T('pluck', 2), T('scar'))], dips=[(T('double'), T('double') + .5), (T('stop', 2), T('stop', 2) + .4)])); print('ok')
