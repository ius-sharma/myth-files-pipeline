import os, sys, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from sfxlib import *
words = json.load(open('words.json')); T = T_factory(words)
DUR = 40.2; m = Mix(DUR)
def squish(d=.3): t = tt(d); f = 260 - 160*t/d; return np.sin(2*np.pi*np.cumsum(f)/sr) * env(len(t), .01, .08) * .5 + lp(noise(d), 900) * env(len(t), .005, .05) * .3
def gurgle(d=1.5):
    s = np.zeros(int(d*sr))
    for k in range(6):
        b = squish(.25); i = int(k * d/6 * sr); s[i:i+len(b)] += b[:len(s)-i] * (.6 + .4*(k % 2))
    return lp(s, 1500)
def beep(f=880): t = tt(.12); return np.sign(np.sin(2*np.pi*f*t)) * env(len(t), .002, .04) * .2
m.add(.3, squish(), .4); m.add(T('7') - .2, paperslap(), .35); m.add(T('years'), stampfx(), .85)
m.add(T('this') - .2, paperslap(), .4)
m.add(T('your') - .1, creak(.5), .3); m.add(T('base') - .2, whoosh(.4, 400, 4000), .3); m.add(T('rubbery'), squish(), .5); m.add(T('rubbery') + .25, squish(), .35)
m.add(T('matter'), thud(100, .3), .35)
m.add(T('gut') - .2, whoosh(.5, 200, 2500), .3); m.add(T('pushes'), gurgle(2.5), .35)
m.add(T('days', 2) - .2, paperslap(), .35); m.add(T('years', 2) - .1, scribble(.4), .3); m.add(T('days', 2) + .2, stampfx(), .55)
m.add(T('doctors') - .2, whoosh(.5, 300, 3500), .3)
for k in range(3): m.add(T('scope') + .5*k, beep(700 + 100*k), .25, .5)
m.add(T("don't"), typebell(), .35)
for k in range(10): m.add(T('habits') + .07*k, pop(500 + 40*k, 800 + 40*k, .06), .3, .3 + .04*k)
m.add(T('in', 2) - .2, paperslap(), .4); m.add(T('1998'), thud(100, .3), .4)
for k in range(10): m.add(T('described') + .08*k, typekey(), .25, .5)
for k in range(3): m.add(T('3') + .12*k, pop(600 + 150*k, 900 + 150*k, .07), .35, .3 + .2*k)
m.add(T('blockages'), downer(.5), .3); m.add(T('constantly') - .2, squish(), .4)
m.add(T('fine'), typebell(), .4)
m.add(T('if') - .2, paperslap(), .45); m.add(T('send') - .1, whoosh(.5, 600, 5000), .3); m.add(T('7', 2) + .1, scribble(.4), .3)
m.save('sfx.wav')
save_music('music.wav', music(DUR, seed=16, swells=[(T('gut'), T('days')), (T('in', 2), T('blockages'))], dips=[(T('years'), T('years') + .5), (T('days', 2), T('days', 2) + .4)])); print('ok')
