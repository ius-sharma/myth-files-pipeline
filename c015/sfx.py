import os, sys, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from sfxlib import *
words = json.load(open('words.json')); T = T_factory(words)
DUR = 34.5; m = Mix(DUR)
def wind(d=1.5): n = noise(d); return bp(n, 300, 1400) * env(len(n), .4, d/2) * .5
def sizzle(d=.6): return hp(noise(d), 4000) * env(int(d*sr), .05, d/3) * .4
m.add(.2, sizzle(1.0), .3); m.add(T('45') - .2, riser(.5), .2); m.add(T('heat'), stampfx(), .85)
m.add(T('this') - .2, paperslap(), .4)
m.add(T('a') - .2, whoosh(.5, 300, 3500), .3); m.add(T('army'), thud(100, .3), .4); m.add(T('40') - .1, paperslap(), .35)
for k in range(5): m.add(T('45', 2) - .3 + .06*k, typekey(), .3, .4 + .05*k)
m.add(T('blame') - .2, paperslap(), .4); m.add(T('test'), stampfx(), .6)
m.add(T('people') - .2, whoosh(.6, 200, 2500), .3); m.add(T('cold') - .3, wind(2.5), .35); m.add(T('hats'), pop(500, 800, .07), .35)
m.add(T('heads') - .1, sizzle(.8), .4); m.add(T('bare'), sizzle(.6), .3)
m.add(T('in', 3) - .2, whoosh(.5, 300, 3500), .3); m.add(T('experts'), scribble(.8), .25); m.add(T('10'), thud(110, .3), .4)
for k in range(3): m.add(T('heads', 3) + .15*k, pop(600 + 150*k, 900 + 150*k, .07), .35, .3 + .2*k)
m.add(T('if') - .2, paperslap(), .45); m.add(T('send') - .1, whoosh(.5, 600, 5000), .3); m.add(T('head', 2), sizzle(.5), .25)
m.save('sfx.wav')
save_music('music.wav', music(DUR, seed=15, swells=[(T('people'), T('most'))], dips=[(T('heat'), T('heat') + .5), (T('test'), T('test') + .4)])); print('ok')
