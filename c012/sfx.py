import os, sys, json
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from sfxlib import *
words = json.load(open('words.json')); T = T_factory(words)
DUR = 34.8; m = Mix(DUR)
def blip(f=900): t = tt(.12); return np.sin(2*np.pi*f*t) * env(len(t), .002, .04) * .7  # scanner blip
def zap(d=.25): t = tt(d); f = 2400 * np.exp(-t*9) + 300; return np.sin(2*np.pi*np.cumsum(f)/sr) * env(len(t), .001, d/3) * .5
def hum(d=1.5, f=110): t = tt(d); return (np.sin(2*np.pi*f*t) + .4*np.sin(2*np.pi*f*2*t)) * np.sin(np.pi*t/d) * .25
def chime(f=1300): t = tt(1.2); return (np.sin(2*np.pi*f*t) + .3*np.sin(2*np.pi*f*2.76*t)) * env(len(t), .002, .35) * .4
m.add(.1, blip(700), .35); m.add(T('myth'), tick(1500), .3)
for k in range(10): m.add(T('scans') + .07*k, blip(800 + 70*k), .3, .2 + .06*k)
m.add(T('disagree'), stampfx(), .85)
m.add(T('your') - .2, whoosh(.5, 300, 3500), .3); m.add(T('20') - .1, riser(.9), .25); m.add(T('energy'), thud(110, .3), .4)
for k in range(6): m.add(T('hungry') - .2 + .16*k + .3, zap(), .3, .3 + .08*k)
m.add(T('organ'), pop(400, 300, .12), .35)
m.add(T('across') - .2, whoosh(.5, 300, 3500), .3)
n = int((T('working') - T('across')) * 6)
for k in range(n): m.add(T('across') + k/6, tick(1000 + 30*k), .25, .35 + .3*(k % 2))
m.add(T('working'), typebell(), .35); m.add(T('even') - .2, hum(1.6, 98), .4); m.add(T('sleep'), chime(880), .3)
m.add(T('in') - .2, whoosh(.5, 300, 3500), .3); m.add(T('1907'), thud(100, .3), .4); m.add(T('1907') + .3, paperslap(), .4)
m.add(T('small') - .4, scribble(.6), .3)
m.add(T('no') - .25, whoosh(.6, 500, 3000), .2); m.add(T('given'), downer(.5), .35); m.add(T('given') + .05, thud(90, .3), .4)
m.add(T('einstein') - .2, paperslap(), .45)
for k in range(int((T('blamed') - T('einstein') + .3) * 26 / 2)): m.add(T('einstein') + k*2/26, typekey(), .22, .4 + .2*(k % 3)/2)
m.add(T('record'), stampfx(), .8)
f = T('follow'); m.add(f - .1, paperslap(), .45); m.add(f + .45, pop(600, 1000, .08), .4); m.add(f + 1.55, tick(1200), .5)
for k in range(10): m.add(T('all') - .2 + .06*k, blip(900 + 80*k), .2, .3 + .04*k)
m.save('sfx.wav')
save_music('music.wav', music(DUR, seed=12, swells=[(T('across'), T('working')), (T('einstein'), T('record'))], dips=[(T('disagree'), T('disagree') + .5), (T('record'), T('record') + .4)])); print('ok')
