"""Paper-collage drawing kit. Every helper returns an SVG string in 1080x1920 coordinates.
Case files do: from kit import *; S=dict(name=svg,...); render(S, tiny='cut/x.png')"""
import random,math,io,os,sys,json
from PIL import Image
from playwright.sync_api import sync_playwright
INK='#17161a';PAP='#f5f1e8';RED='#e0261c';YEL='#ffcf24';BLU='#2457d6';GRN='#3f9a78';AB='Archivo Black'
CASE=os.path.dirname(os.path.abspath(sys.argv[0]))
def torn(x,y,w,h,fill,seed,rot=0,edges='tblr',amp=7,sh=True):
    r=random.Random(seed);P=[]
    def side(x0,y0,x1,y1,on):
        L=math.hypot(x1-x0,y1-y0);n=max(2,int(L/13));nx,ny=(y1-y0)/L,-(x1-x0)/L;o=0
        for i in range(n):
            t=i/n;o=.6*o+r.uniform(-amp,amp)*.7 if on and i else 0
            P.append((x0+(x1-x0)*t+nx*o,y0+(y1-y0)*t+ny*o))
    side(x,y,x+w,y,'t' in edges);side(x+w,y,x+w,y+h,'r' in edges);side(x+w,y+h,x,y+h,'b' in edges);side(x,y+h,x,y,'l' in edges)
    d='M'+'L'.join(f'{a:.1f},{b:.1f}' for a,b in P)+'Z'
    rim='' if fill==PAP else f'<path d="{d}" fill="{PAP}" transform="translate(2,5)" stroke="{PAP}" stroke-width="7"/>'
    return f'<g transform="rotate({rot} {x+w/2} {y+h/2})" filter="{"url(#sh)" if sh else ""}">{rim}<path d="{d}" fill="{fill}"/></g>'
def tx(x,y,s,t,fill=INK,font='Anton',rot=0,anchor='start',extra=''):
    return f'<text x="{x}" y="{y}" font-family="{font}" font-size="{s}" fill="{fill}" text-anchor="{anchor}" transform="rotate({rot} {x} {y})" {extra}>{t}</text>'
def strip(x,y,w,h,t,s,fill,col,seed,rot=0,font='Anton'):
    cx,cy=x+w/2,y+h/2
    return torn(x,y,w,h,fill,seed,rot,'lr',6)+f'<text x="{cx}" y="{cy+s*.365}" font-family="{font}" font-size="{s}" fill="{col}" text-anchor="middle" transform="rotate({rot} {cx} {cy})">{t}</text>'
def img(f,x,y,w,rot=0,cx=540,cy=1000): return f'<image href="file://{CASE}/cut/{f}" x="{x}" y="{y}" width="{w}" filter="url(#sh2)" transform="rotate({rot} {cx} {cy})"/>'
def mark(d,w=26,c=RED): return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" filter="url(#mk)"/>'
def big(x,y,s,t,fill,rot=0,anchor='middle'):
    return f'<g filter="url(#sh2)" transform="rotate({rot} {x} {y})"><text x="{x}" y="{y}" font-family="Anton" font-size="{s}" text-anchor="{anchor}" fill="{fill}" stroke="{PAP}" stroke-width="34" stroke-linejoin="bevel" paint-order="stroke">{t}</text></g>'
def tape(x,y,w,rot): return f'<rect x="{x}" y="{y}" width="{w}" height="44" fill="#fff7d0" opacity=".72" transform="rotate({rot} {x+w/2} {y+22})"/>'

def bg(c,d,seed,side='u',ty=1100):
    """Full-screen paper sheet: side 'u' slides up (torn top), 'l' slides in from the right (torn left). d = darker lower sheet."""
    s=torn(-60,60,1200,2100,c,seed,0,'t',16) if side=='u' else torn(60,-60,1300,2100,c,seed,0,'l',16)
    return s+(torn(-60 if side=='u' else 45,ty,1300,1200,d,seed+50,[-2,2][seed%2],'t',14,False) if d else '')
def g(svg,tr): return f'<g transform="{tr}">{svg}</g>'
DEFS='''
<filter id="sh" x="-10%" y="-30%" width="120%" height="170%"><feDropShadow dx="5" dy="9" stdDeviation="6" flood-opacity=".38"/></filter>
<filter id="sh2" x="-10%" y="-10%" width="125%" height="125%"><feDropShadow dx="9" dy="15" stdDeviation="10" flood-opacity=".42"/></filter>
<filter id="mk" filterUnits="userSpaceOnUse" x="0" y="0" width="1080" height="1920"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="12" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="gr" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="3" seed="8"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  .9 0 0 0 -.18"/></filter>
<filter id="fib" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".006 .011" numOctaves="4" seed="21"/><feDiffuseLighting surfaceScale="9" lighting-color="#fff"><feDistantLight azimuth="50" elevation="58"/></feDiffuseLighting></filter>
'''
def render(S,tiny=None,tw=80):
    out=CASE+'/sp';os.makedirs(out,exist_ok=True);M={};tmp=CASE+'/_s.html'
    d=DEFS.replace('x="0" y="0" width="1080" height="1920">','x="-300" y="-300" width="1680" height="2520">')
    with sync_playwright() as p:
        pg=p.chromium.launch().new_page(viewport={'width':1680,'height':2520})
        def shot(svg,tr):
            open(tmp,'w').write(f'<!DOCTYPE html><meta charset=utf8><style>html,body{{margin:0;background:transparent}}</style><svg xmlns="http://www.w3.org/2000/svg" width="1680" height="2520" viewBox="-300 -300 1680 2520"><defs>{d}</defs>{svg}</svg>')
            pg.goto('file://'+tmp);pg.wait_for_timeout(120);return Image.open(io.BytesIO(pg.screenshot(omit_background=tr))).convert('RGBA')
        for n,s in S.items():
            im=shot(s,True);b=im.getchannel('A').point(lambda a:255 if a>3 else 0).getbbox();im.crop(b).save(f'{out}/{n}.png');M[n]=[b[0]-300,b[1]-300,b[2]-b[0],b[3]-b[1]]
        shot('<rect width="1080" height="1920" filter="url(#fib)"/>',False).crop((300,300,1380,2220)).convert('RGB').save(out+'/fib.jpg',quality=95)
        shot('<rect width="1080" height="1920" filter="url(#gr)"/>',True).crop((300,300,1380,2220)).save(out+'/gr.png')
    if tiny:
        t=Image.open(f'{CASE}/cut/{tiny}');t.resize((tw,round(tw*t.height/t.width)),Image.LANCZOS).save(out+'/tiny.png')
    json.dump(M,open(out+'/M.json','w'));os.remove(tmp);print('sprites:',len(M))
