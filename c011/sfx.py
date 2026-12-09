import os, sys, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from sfxlib import *
words = json.load(open('words.json')); T = T_factory(words)
DUR = 38.3; m = Mix(DUR)
def shave(d=1.4): t = tt(d); return bp(noise(d), 1800, 7500) * (.55 + .45*np.abs(np.sin(2*np.pi*22*t))) * np.sin(np.pi*t/d)**.7 * .7  # razor rasp
def snip(): t = tt(.09); return hp(noise(.09), 4000) * env(len(t), .0005, .012) + np.sin(2*np.pi*3200*t) * env(len(t), .0005, .02) * .4
def flip(): return hp(noise(.12), 2500) * env(int(.12*sr), .002, .03) * .7  # calendar page
def bristle(d=.6): t = tt(d); return bp(noise(d), 3000, 9000) * (.5 + .5*np.abs(np.sin(2*np.pi*35*t))) * np.sin(np.pi*t/d) * .5
m.add(.1, shave(1.6), .45)
for k in range(8): m.add(.2 + .19*k, snip(), .3, .2 + .08*k)
m.add(T('fakes'), stampfx(), .85)
m.add(T('in') - .2, whoosh(.5, 300, 3500), .3); m.add(T('1928'), thud(100, .3), .4)
m.add(T('trotter'), paperslap(), .35)
for k in range(int((T('four') - T('trotter')) * 8)): m.add(T('trotter') + .05 + k/8, typekey(), .2, .4 + .2*(k % 3)/2)
for k in range(4): m.add(T('four') - .45 + .12*k, pop(500 + 90*k, 800 + 90*k, .07), .35)
for k in range(3): m.add(T('nothing') - .1 + .18*k, paperslap(), .28)
m.add(T('changed'), typebell(), .35)
m.add(T('in', 2) - .2, whoosh(.5, 300, 3500), .3); m.add(T('1970'), thud(100, .3), .4)
m.add(T('leg') - .2, shave(T('months') - T('leg')), .3)
for k in range(6): m.add(T('months') - .35 + k * (T('other') - T('months') + .35)/6, flip(), .35)
m.add(T('hairy') - .2, bristle(.6), .35)
m.add(T('same'), riser(.5), .15); m.add(T('rate'), typebell(), .3)
m.add(T('width') - .2, creak(.3), .25); m.add(T('width'), tick(1400), .4)
m.add(T('hair', 3) - .25, whoosh(.5, 400, 4000), .3); m.add(T('tapers'), riser(.8), .2)
m.add(T('tip'), tick(2400), .45); m.add(T('pencil') - .4, whoosh(.3, 600, 5000), .25)
m.add(T('razors') - .1, shave(1.2), .45); m.add(T('flat') + .02, snip(), .7); m.add(T('flat') + .05, thud(110, .3), .5)
m.add(T('blunt') - .2, whoosh(.4, 500, 5000), .28); m.add(T('blunt'), pop(400, 700, .1), .35)
m.add(T('coarse') - .3, bristle(.9), .45)
f = T('follow'); m.add(f - .1, paperslap(), .45); m.add(f + .45, pop(600, 1000, .08), .4); m.add(f + 1.55, tick(1200), .5); m.add(T('razor', 2), shave(.5), .2)
m.save('sfx.wav')
save_music('music.wav', music(DUR, seed=11, swells=[(T('in', 2), T('width')), (T('razors'), T('fingers'))], dips=[(T('fakes'), T('fakes') + .5), (T('flat'), T('flat') + .4)])); print('ok')
