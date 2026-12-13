import os, sys, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from sfxlib import *
words = json.load(open('words.json')); T = T_factory(words)
DUR = 27.7; m = Mix(DUR)
def drip(): t = tt(.12); f = 1400 * (2.2 ** (t / .12)); return np.sin(2*np.pi*np.cumsum(f)/sr) * env(len(t), .001, .03) * .5
def wind(d): return lp(noise(d), 900) * np.sin(np.pi * tt(d) / d) ** 2 * .35
def sneezefx(): return bp(noise(.35), 1500, 6000) * env(int(.35*sr), .01, .08) * .8
m.add(0, wind(5.0), .35)
for k in range(6): m.add(.15 + k * .9, drip(), .3, .3 + .08*k)
m.add(T("can't") - .1, whoosh(.3, 500, 4000), .25); m.add(T('cold') + .1, stampfx(), .85)
m.add(T('only') - .2, whoosh(.6, 300, 2500), .3); m.add(T('viruses'), pop(500, 900, .1), .35)
m.add(T('this') - .2, paperslap(), .4)
m.add(T('chill') - .1, downer(1.0), .4); m.add(T('matters'), hiss(.6), .25)
m.add(T('2005') - .1, paperslap(), .4)
for k in range(10): m.add(T('90') + .06*k, tick(1400 + 80*k), .25, .3 + .04*k)
m.add(T('soaked') + .1, splash(.5), .5); m.add(T('ice'), splash(.3), .3)
m.add(T('29') - .1, thud(80, .35), .45); m.add(T('symptoms'), sneezefx(), .35, .35); m.add(T('symptoms') + .35, sneezefx(), .3, .6)
m.add(T('empty') - .1, whoosh(.4, 600, 4000), .3); m.add(T('9'), typebell(), .35)
m.add(T('researchers') - .2, whoosh(.5, 200, 2500), .3)
m.add(T('woke'), riser(.6), .3)
for k in range(5): m.add(T('virus') + .18*k, pop(700 + 60*k, 1100 + 60*k, .06), .3, .3 + .1*k)
m.add(T('noses'), stampfx(), .6)
m.add(T('if') - .2, paperslap(), .45); m.add(T('send') - .1, whoosh(.5, 600, 5000), .3)
for k in range(3): m.add(T('wet', 2) + k * .3, drip(), .3, .7)
m.save('sfx.wav')
save_music('music.wav', music(DUR, seed=19, swells=[(T('2005'), T('9'))], dips=[(T('cold'), T('cold') + .5), (T('noses'), T('noses') + .4)])); print('ok')
