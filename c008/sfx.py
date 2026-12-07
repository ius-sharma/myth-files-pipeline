import os, sys, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from sfxlib import *
words = json.load(open('words.json')); T = T_factory(words)
DUR = 36.8; m = Mix(DUR)
def hoof(): return thud(70, .18) * .9 + lp(noise(.18), 900) * env(int(.18*sr), .001, .02) * .5
def gallop(t0, t1, g=.4):  # new for this case: three-beat gallop
    t = t0; i = 0
    while t < t1: m.add(t, hoof(), g * (1 if i % 3 == 2 else .7), .3 + .4 * (t - t0) / max(t1 - t0, .1)); t += (.09, .09, .22)[i % 3]; i += 1
def snort(): t = tt(.4); return bp(noise(.4), 250, 1600) * np.sin(np.pi * t / .4)**2 * (.6 + .4*np.sin(2*np.pi*28*t))
def flap(d=.5): t = tt(d); return lp(noise(d), 1800) * (.5 + .5*np.sin(2*np.pi*7*t))**3 * np.sin(np.pi*t/d) * .9
m.add(0, whoosh(.5, 250, 2500), .4); m.add(.1, flap(.9), .35); m.add(.7, snort(), .45, .35)
m.add(T('bulls') - .05, whoosh(.45, 500, 4000), .3); m.add(T('red-green') + .1, downer(.8), .3); m.add(T('colourblind') + .08, stampfx(), .85)
m.add(T("you've") - .2, whoosh(.4, 400, 4000), .25)
for k in range(3): m.add(T('three') - .05 + .15*k, pop(600 + 200*k, 1000 + 200*k, .07), .35)
for k in range(2): m.add(T('two') - .1 + .1*k, pop(500 + 200*k, 800 + 200*k, .07), .35)
m.add(T('two') + .2, scribble(.3), .2)
m.add(T('in') - .2, whoosh(.5, 300, 3500), .28); m.add(T('2007'), thud(100, .3), .35); m.add(T('bull'), snort(), .4, .25)
for w, n in (('red', 2), ('blue', 1), ('white', 1)): m.add(T(w, n), pop(700, 1100, .07), .3); m.add(T(w, n), flap(.35), .25)
gallop(T('charged') - .25, T('three', 2) + .5)
for h in (T('charged') + .1, T('all') + .1, T('three', 2) + .15): m.add(h, thud(110, .3), .6); m.add(h, flap(.3), .4)
m.add(T('then') - .2, whoosh(.5, 300, 3500), .28); m.add(T('someone'), pop(600, 900, .08), .3); m.add(T('still'), tick(1300), .4); m.add(T('others') - .2, pop(800, 1200, .07), .3)
gallop(T('he', 2) - .05, T('movers') + .6, .32); m.add(T('movers'), typebell(), .25)
for k in range(3): m.add(T('bullfighters') + .18*k, tick(1400 + 200*k), .4)
m.add(T('small') - .2, flap(.6), .4); m.add(T('final'), thud(120, .3), .35); m.add(T('before') - .1, whoosh(.6, 250, 3000), .35); m.add(T('before') + .2, flap(1.0), .4)
m.add(T('he', 3) - .1, snort(), .4, .3); gallop(T('charges') - .3, T('follow') - .2, .36); m.add(T("it's", 2), downer(.6), .22); m.add(T('movement'), stampfx(), .85)
f = T('follow'); m.add(f - .1, paperslap(), .45); m.add(f + .45, pop(600, 1000, .08), .4); gallop(f + .6, f + 3.4, .14); m.add(f + 1.55, tick(1200), .5)
m.save('sfx.wav')
save_music('music.wav', music(DUR, seed=8, swells=[(T('2007'), T('charged'))], dips=[(T('colourblind'), T('colourblind') + .6), (T('movement'), T('movement') + .5)])); print('ok')
