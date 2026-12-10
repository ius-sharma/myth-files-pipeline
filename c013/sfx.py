import os, sys, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from sfxlib import *
words = json.load(open('words.json')); T = T_factory(words)
DUR = 40.5; m = Mix(DUR)
def clink(f=2600): t = tt(.5); return (np.sin(2*np.pi*f*t) + .5*np.sin(2*np.pi*f*1.5*t)) * env(len(t), .001, .09) * .4   # cube / glass clink
def needle(d=.5, up=True): t = tt(d); f = (500 + 900*t/d) if up else (1400 - 900*t/d); return np.sin(2*np.pi*np.cumsum(f)/sr) * np.sin(np.pi*t/d) * .25
def flip(): w = whoosh(.25, 800, 5000) * .6; k = tick(3000) * .5; w[:len(k)] += k; return w
for k in range(5): m.add(.1 + .12*k + .3, clink(2200 + 180*k), .35, .3 + .1*k)
m.add(.5, needle(T('hyper') - .4), .45); m.add(T('hyper'), thud(80, .35), .35)
m.add(T('expectations') - .1, flip(), .45); m.add(T('do'), stampfx(), .85)
m.add(T('in') - .2, whoosh(.5, 300, 3500), .3); m.add(T('1994'), thud(100, .3), .4)
for k in range(12): m.add(T('35') - .3 + .1*k, pop(500 + 40*k, 800 + 40*k, .05), .2, .2 + .05*k)
for k in range(8): m.add(T('placebo') - .2 + .1*k, clink(3000 + 60*k), .15, .3 + .05*k)
for k in range(12): m.add(T('every') + .09*k, tick(1600 + 50*k), .25, .25 + .04*k)
m.add(T('their') - .2, whoosh(.5, 300, 3500), .3); m.add(T('convinced'), paperslap(), .4)
m.add(T('half') - .2, scribble(.5), .25); m.add(T('told') + .1, paperslap(), .5); m.add(T('fooled'), thud(90, .3), .45)
m.add(T('same') - .2, whoosh(.5, 300, 3500), .3); m.add(T('placebo', 2), typebell(), .35)
m.add(T('rated') - .1, riser(1.0), .25); m.add(T('hyperactive'), pop(600, 1200, .1), .4)
m.add(T('in', 2) - .2, whoosh(.5, 300, 3500), .3); m.add(T('1995'), thud(100, .3), .4)
for k in range(10): m.add(T('23') - .4 + .12*k, paperslap(), .18, .3 + .04*k)
m.add(T('no') - .3, downer(.6), .3); m.add(T('effect'), thud(85, .35), .45)
f = T('follow'); m.add(f - .1, paperslap(), .45); m.add(f + .45, pop(600, 1000, .08), .4); m.add(f + 1.55, tick(1200), .5)
m.add(T('hyper', 2) - .1, needle(.6, False), .35); m.add(T('story'), typebell(), .3)
m.save('sfx.wav')
save_music('music.wav', music(DUR, seed=13, swells=[(T('their'), T('fooled')), (T('in', 2), T('studies'))], dips=[(T('do'), T('do') + .5), (T('fooled'), T('fooled') + .4)])); print('ok')
