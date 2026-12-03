# Myth Files — synthesized SFX + music library
import numpy as np, json, wave
from scipy.signal import butter, sosfilt
sr = 44100
rng = np.random.default_rng(7)

class Mix:
    def __init__(s, dur): s.N = int(sr * dur); s.L = np.zeros(s.N); s.R = np.zeros(s.N)
    def add(s, t, sig, g=1.0, pan=0.5):
        i = int(t * sr)
        if i < 0: sig = sig[-i:]; i = 0
        n = min(len(sig), s.N - i)
        if n <= 0: return
        s.L[i:i+n] += sig[:n] * g * (1 - pan) * 1.4; s.R[i:i+n] += sig[:n] * g * pan * 1.4
    def save(s, path, peak=0.9):
        x = np.stack([s.L, s.R], 1); m = np.abs(x).max() or 1; x = x / m * peak
        w = wave.open(path, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((x * 32767).astype(np.int16).tobytes()); w.close()

def bp(sig, lo, hi): return sosfilt(butter(2, [lo, hi], 'bandpass', fs=sr, output='sos'), sig)
def lp(sig, f): return sosfilt(butter(2, f, 'lowpass', fs=sr, output='sos'), sig)
def hp(sig, f): return sosfilt(butter(2, f, 'highpass', fs=sr, output='sos'), sig)
def tt(d): return np.arange(int(d * sr)) / sr
def noise(d): return rng.standard_normal(int(d * sr))
def env(n, a, d=None):
    t = np.arange(n) / sr; e = np.minimum(1, t / max(a, 1e-4))
    if d: e *= np.exp(-np.maximum(0, t - a) / d)
    return e

def typekey():
    d = .05; n = int(d * sr)
    return bp(noise(d), 1500, 7000) * env(n, .0004, .006) * rng.uniform(.6, 1) + lp(noise(d), 400) * env(n, .0005, .01) * .8
def typebell(): t = tt(.8); return (np.sin(2*np.pi*2100*t) + .4*np.sin(2*np.pi*4300*t)) * env(len(t), .001, .18) * .5
def whoosh(d=.6, lo=300, hi=4000, rev=False):
    n = noise(d); u = tt(d) / d; s = (bp(n, lo, lo*3) * (1-u) + bp(noise(d), hi/3, hi) * u) * np.sin(np.pi*u)**2
    return s[::-1] if rev else s
def thud(f=90, d=.35):
    t = tt(d); return np.sin(2*np.pi*f*t*np.exp(-t*3)) * env(len(t), .002, .08) + lp(noise(d), 700) * env(len(t), .001, .03) * .7
def paperslap(): return thud(160, .25) * .6 + hp(noise(.25), 2000) * env(int(.25*sr), .001, .04) * .6
def scribble(d):
    n = noise(d); t = tt(d); s = bp(n, 2000, 7000)
    m = (0.5 + 0.5*np.sin(2*np.pi*9*t + 3*np.sin(2*np.pi*1.7*t)))**2
    return s * m * np.minimum(1, np.minimum(t, d - t) / .08).clip(0) * .5
def tick(f=2000, d=.03): t = tt(d); return np.sin(2*np.pi*f*t) * env(len(t), .001, .006)
def pop(f0=700, f1=1100, d=.07):
    t = tt(d); f = f0 * (f1/f0) ** (t/d); return np.sin(2*np.pi*np.cumsum(f)/sr) * env(len(t), .002, d/4)
def hiss(d=.5, a=.05): n = noise(d); t = tt(d); return hp(n, 3000) * np.minimum(1, t/a) * np.exp(-t/(d*.5)) * .7
def sub(d=1.4):
    t = tt(d); return np.sin(2*np.pi*45*t) * env(len(t), .003, .45) + lp(noise(d), 180) * env(len(t), .002, .08)
def stampfx():
    s = thud(70, .6) * 1.2 + sub(1.2)[:int(.6*sr)] * .6
    c = bp(noise(.08), 800, 5000) * env(int(.08*sr), .0005, .01); s[:len(c)] += c * .8; return s
def creak(d=.5):
    t = tt(d); f = 180 + 40*np.sin(2*np.pi*3*t); ph = 2*np.pi*np.cumsum(f)/sr
    saw = (ph/(2*np.pi)) % 1 * 2 - 1; return bp(saw, 300, 1500) * np.sin(np.pi*t/d) * .4
def splash(d=.4): n = noise(d); return bp(n, 600, 4000) * env(len(n), .01, .12) * .6
def riser(d=1.0):
    t = tt(d); u = t/d; f = 220 * 4**u; return (np.sin(2*np.pi*np.cumsum(f)/sr)*.3 + bp(noise(d), 1500, 8000)*.4) * u**2
def downer(d=.8):
    t = tt(d); u = t/d; f = 900 * 0.25**u; return np.sin(2*np.pi*np.cumsum(f)/sr) * (1-u) * .5

def music(dur, seed=1, swells=(), dips=()):
    """dark investigative bed: minor pad + soft clock pulse"""
    N = int(sr*dur); t = np.arange(N)/sr; L = np.zeros(N); R = np.zeros(N)
    hz = lambda m: 440*2**((m-69)/12)
    prog = [[50,57,62,65],[46,53,58,62],[53,57,60,65],[48,55,60,64]]  # Dm Bb F C
    seg = 4.0
    for k in range(int(dur/seg)+2):
        c = prog[k % 4]; st = k*seg; i0 = max(0, int((st-1)*sr)); i1 = min(N, int((st+seg+1)*sr))
        if i0 >= N: break
        u = t[i0:i1]-st; e = np.clip((u+1)/1.5, 0, 1)*np.clip((seg+1-u)/1.5, 0, 1); e = np.sin(e*np.pi/2)**2
        for m in c:
            for det, pan in [(-.15,.3),(.15,.7)]:
                s = (np.sin(2*np.pi*(hz(m)+det)*u) + .2*np.sin(4*np.pi*(hz(m)+det)*u)) * e * .04
                L[i0:i1] += s*(1-pan); R[i0:i1] += s*pan
        b = np.sin(2*np.pi*hz(c[0]-12)*u)*e*.08; L[i0:i1] += b; R[i0:i1] += b
    # clock pulse 120 bpm
    beat = .5
    for k in range(int(dur/beat)):
        i = int(k*beat*sr); n = int(.06*sr)
        if i+n >= N: break
        f = 1600 if k % 2 == 0 else 1200; c = np.sin(2*np.pi*f*np.arange(n)/sr) * np.exp(-np.arange(n)/(sr*.008)) * .05
        L[i:i+n] += c*.8; R[i:i+n] += c
    vol = np.ones(N) * .7
    for a, b in swells: vol += .35 * np.clip((t-a)/(b-a), 0, 1) * (t < b + 1.5)
    for a, b in dips: vol *= 1 - .7 * ((t > a) & (t < b))
    vol *= np.clip(t/1.0, 0, 1) * np.clip((dur-t)/1.5, 0, 1)
    L *= vol; R *= vol
    x = np.stack([L, R], 1); x /= np.abs(x).max()/0.9
    return x

def save_music(path, x):
    w = wave.open(path, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(sr); w.writeframes((x*32767).astype(np.int16).tobytes()); w.close()

def T_factory(words):
    import re
    norm = lambda s: re.sub(r"[^a-z0-9'-]", '', s.lower())
    def T(w, n=1):
        c = 0
        for txt, s, e in words:
            if norm(txt) == w:
                c += 1
                if c == n: return s
        raise Exception(w)
    return T
