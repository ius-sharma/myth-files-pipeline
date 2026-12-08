import os, sys, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from sfxlib import *
words = json.load(open('words.json')); T = T_factory(words)
DUR = 37.3; m = Mix(DUR)
def sand(d=.5): t = tt(d); return bp(noise(d), 900, 5200) * (.6 + .4*np.sin(2*np.pi*13*t)) * np.sin(np.pi*t/d)**1.5 * .6
def knock(f=520): t = tt(.14); return (np.sin(2*np.pi*f*t) + .5*np.sin(2*np.pi*f*2.7*t)) * env(len(t), .001, .025)  # hollow eggshell
def boom(f=72, d=.5): t = tt(d); return np.sin(2*np.pi*f*t + 1.2*np.sin(2*np.pi*6*t)) * np.sin(np.pi*t/d) * .8  # ostrich low boom
def growl(d=.8): t = tt(d); return lp(noise(d), 420) * (.5 + .5*np.sin(2*np.pi*31*t)) * np.sin(np.pi*t/d) * 1.6
def foot(): return thud(85, .16) * .8 + sand(.16) * .5
m.add(0, sand(.6), .5); m.add(.15, boom(), .4); m.add(T('heads') + .08, stampfx(), .85); m.add(T("you're") - .1, sand(.9), .5)
for k in (0, .18, .4): m.add(T('parenting') + .1 + k, knock(480 + 300*k), .4)
m.add(T('the') - .2, whoosh(.5, 300, 3000), .25); m.add(T('nest'), sand(.7), .4)
for k in range(19): m.add(T('shallow') - .3 + .05*k, knock(420 + 25*k), .2, .3 + .02*k)
m.add(T('heads', 2) - .1, whoosh(.8, 200, 1800), .35); m.add(T('down') + .28, knock(560), .5)
m.add(T("they've") - .2, whoosh(.4, 300, 3000), .22)
for w in ('turn', 'several', 'day'): m.add(T(w) - .05, sand(.45), .35); m.add(T(w), knock(), .4)
m.add(T('three-pound'), thud(95, .35), .45)
for k in range(5): m.add(T('several') + k*.22, tick(1500 + 90*k), .35)
m.add(T('from') - .2, whoosh(.5, 400, 3500), .25); m.add(T('from'), tick(900), .4); m.add(T('swear'), pop(500, 400, .1), .3); m.add(T('buried') + .25, whoosh(.5, 500, 5000), .35); m.add(T('buried') + .75, typebell(), .22)
m.add(T('lion') - .3, growl(), .5, .25)
m.add(T('drop'), downer(.5), .25); m.add(T('flat') + .1, thud(80, .35), .6); m.add(T('flat') + .1, sand(.4), .4); m.add(T('necks'), sand(.7), .45); m.add(T('down', 2) + .05, thud(140, .2), .3)
t = T('also') - .3
while t < T('or') - .1: m.add(t, foot(), .42, .45); t += .24
m.add(T('sprint') - .1, whoosh(1.2, 300, 5000), .35); m.add(T('seventy') - .5, riser(1.0), .2)
m.add(T('or'), growl(.5), .4, .7); m.add(T('kick') - .08, whoosh(.25, 600, 6000), .5); m.add(T('kick') + .08, stampfx(), .8); m.add(T('kick') + .95, thud(65, .5), .6, .7); m.add(T('kick') + .95, sand(.5), .4, .7); m.add(T('lion', 2), stampfx(), .7)
f = T('follow'); m.add(f - .1, paperslap(), .45); m.add(f + .45, pop(600, 1000, .08), .4); m.add(f + 1.55, tick(1200), .5); m.add(f + 2.2, knock(), .25); m.add(f + 3.5, knock(620), .25); m.add(f + 4.6, boom(), .3)
m.save('sfx.wav')
save_music('music.wav', music(DUR, seed=9, swells=[(T('if'), T('drop'))], dips=[(T('heads'), T('heads') + .5), (T('kick'), T('kick') + .6)])); print('ok')
