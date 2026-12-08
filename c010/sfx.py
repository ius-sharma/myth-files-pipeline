import os, sys, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from sfxlib import *
words = json.load(open('words.json')); T = T_factory(words)
DUR = 40.8; m = Mix(DUR)
def rustle(d=.4): t = tt(d); return hp(noise(d), 2500) * (.4 + .6*np.abs(np.sin(2*np.pi*11*t + 2*np.sin(2*np.pi*3*t)))) * np.sin(np.pi*t/d) * .5
def glass(f=1800, d=.5): t = tt(d); return (np.sin(2*np.pi*f*t) + .5*np.sin(2*np.pi*f*2.41*t) + .3*np.sin(2*np.pi*f*3.9*t)) * env(len(t), .001, .11) * .5  # crystal ping
def hissy(d=.6): t = tt(d); return bp(noise(d), 2800, 8000) * np.minimum(1, t/.08) * np.exp(-t/.25) * .8
def shimmer(d=1.0, up=True):
    t = tt(d); u = t/d if up else 1 - t/d; f = 500 * 3**u; return (np.sin(2*np.pi*np.cumsum(f)/sr) + .5*np.sin(2*np.pi*np.cumsum(f*1.5)/sr)) * np.sin(np.pi*t/d) * (.7 + .3*np.sin(2*np.pi*14*t)) * .35
m.add(0, whoosh(.5, 300, 3000), .4); m.add(.2, tick(1100), .4); m.add(T('shirt') + .1, stampfx(), .85); m.add(T("they're"), pop(400, 800, .1), .45)
for k in range(4): m.add(T("they're") + .15 + .1*k, pop(600 + 180*k, 900 + 220*k, .07), .35)
m.add(T('sure') - .2, whoosh(.4, 400, 3500), .22)
for k in range(8): m.add(T('sure') - .1 + .2*k, rustle(.3), .4, .25 + .07*k)
m.add(T('hides'), shimmer(.8, False), .25)
m.add(T('in') - .2, whoosh(.5, 300, 3500), .28); m.add(T('2008'), thud(100, .3), .4)
for k in range(21): m.add(T('in') + .5 + .13*k, tick(1100 + 45*k), .3, .3 + .02*k)
m.add(T('dwarf') - .1, thud(120, .3), .4)
m.add(T('varied') - .15, whoosh(.4, 400, 4000), .3); m.add(T("didn't"), downer(.4), .35); m.add(T("didn't"), thud(90, .3), .45)
m.add(T('social') - .15, whoosh(.4, 400, 4000), .3); m.add(T('social'), shimmer(.8), .3); m.add(T('did') - .05, typebell(), .35)
for k in range(10): m.add(T('ten') - .35 + .06*k, pop(500 + 60*k, 800 + 60*k, .06), .28)
d0, d1 = T('faced'), T('forty-five') + .55
for k in range(45): m.add(d0 + (d1 - d0) * (.15 + .7*k/44), tick(900 + 35*k), .22, .3 + .4*(k % 5)/4)
m.add(d1, thud(95, .35), .5); m.add(T('contests') - .3, scribble(.4), .2)
m.add(T('brighter') - .15, whoosh(.4, 400, 4000), .25); m.add(T('brighter'), shimmer(.9), .4); m.add(T('usually'), hissy(.5), .3, .35); m.add(T('won'), stampfx(), .8)
m.add(T('panther') - .3, rustle(.4), .35); m.add(T('tiny') - .2, whoosh(.5, 600, 6000), .35)
for k in range(6): m.add(T('crystals') - .1 + .07*k, glass(1500 + 260*k), .25, .3 + .08*k)
m.add(T('calm'), glass(900, .8), .3); m.add(T('rival') - .2, rustle(.5), .5, .75); m.add(T('rival') + .25, hissy(), .4, .7)
m.add(T('spread') - .15, riser(1.1), .28)
for k in range(8): m.add(T('spread') - .05 + .1*k, glass(1300 + 190*k), .22, .25 + .07*k)
m.add(T('orange') + .08, thud(75, .45), .7); m.add(T('orange') + .08, shimmer(.6), .3)
f = T('follow'); m.add(f - .1, paperslap(), .45); m.add(f + .45, pop(600, 1000, .08), .4); m.add(f + 1.55, tick(1200), .5); m.add(T('match', 2), pop(500, 350, .1), .3); m.add(f + 3.6, hissy(.5), .2)
m.save('sfx.wav')
save_music('music.wav', music(DUR, seed=10, swells=[(T('ten'), T('contests')), (T('then'), T('orange'))], dips=[(T('shirt'), T('shirt') + .5), (T('won'), T('won') + .5)])); print('ok')
