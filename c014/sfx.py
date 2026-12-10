import os, sys, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from sfxlib import *
words = json.load(open('words.json')); T = T_factory(words)
DUR = 36.1; m = Mix(DUR)
def shimmer(d=.8): t = tt(d); return sum(np.sin(2*np.pi*f*t) for f in (1320, 1760, 2210)) * env(len(t), .05, d/2) * .15
def boing(): t = tt(.35); f = 180 + 260*np.exp(-t*12); return np.sin(2*np.pi*np.cumsum(f)/sr) * env(len(t), .002, .1) * .6
def beep(f=880): t = tt(.12); return np.sign(np.sin(2*np.pi*f*t)) * env(len(t), .002, .04) * .2
m.add(T('colour') - .3, shimmer(.9), .45); m.add(T('just'), stampfx(), .85); m.add(T('red') - .3, boing(), .35)
m.add(T("you've") - .2, whoosh(.5, 300, 3500), .3)
for k in range(3): m.add(T('three') + .12*k, pop(600 + 150*k, 900 + 150*k, .07), .35, .3 + .2*k)
for k in range(2): m.add(T('two') - .1 + .12*k, pop(600 + 150*k, 900 + 150*k, .07), .35, .35 + .3*k)
m.add(T('two') + .3, downer(.5), .25)
m.add(T('in') - .2, whoosh(.5, 300, 3500), .3); m.add(T('1989'), thud(100, .3), .4)
for k in range(3): m.add(T('lab') - .1 + .15*k, beep(700 + 120*k), .3, .3 + .2*k)
m.add(T('apart') - .1, typebell(), .35); m.add(T('blues') - .3, riser(.8), .25)
m.add(T('in', 2) - .2, whoosh(.5, 300, 3500), .3); m.add(T('2013'), thud(100, .3), .4)
m.add(T('choose') - .3, paperslap(), .35); m.add(T('brightness'), paperslap(), .3); m.add(T('won'), typebell(), .35)
for k in range(8): m.add(T('six') + .08*k, tick(1300 + 70*k), .3, .3 + .05*k)
m.add(T('ten'), thud(110, .3), .35)
m.add(T("red's") - .2, whoosh(.5, 300, 3500), .3); m.add(T('ball') - .3, boing(), .35); m.add(T('blends'), downer(.6), .3)
f = T('follow'); m.add(f - .1, paperslap(), .45); m.add(f + .45, pop(600, 1000, .08), .4); m.add(f + 1.55, tick(1200), .5)
for k in range(3): m.add(T('blue') - .2 + .25*k, boing(), .3 - .07*k, .6)
m.add(T('wins'), shimmer(1.0), .4)
m.save('sfx.wav')
save_music('music.wav', music(DUR, seed=14, swells=[(T('in'), T('yellows')), (T('six'), T('ten'))], dips=[(T('just'), T('just') + .5), (T('blends'), T('blends') + .4)])); print('ok')
