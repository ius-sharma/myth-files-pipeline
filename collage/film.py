"""stills: film.py cNNN s 0 1.5 3 ...   |   full: film.py cNNN r"""
import os,sys,json,base64,threading,http.server,functools,subprocess
from playwright.sync_api import sync_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));C=sys.argv[1];D=f'{ROOT}/{C}'
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
    def translate_path(s,p):
        p=p.split('?')[0].lstrip('/');return f'{D}/{p[5:]}' if p.startswith('CASE/') else f'{ROOT}/collage/{p}'
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
M=json.load(open(D+'/sp/M.json'));T=json.load(open(D+'/T.json'));END=T['end']+.5
if sys.argv[2]=='r':
    n=int(END*30);h=n//2;ps=[subprocess.Popen([sys.executable,__file__,C,'part',str(a),str(b)]) for a,b in((0,h),(h,n))]
    sys.exit(max(p.wait() for p in ps))
os.makedirs(D+'/prev',exist_ok=True)
with sync_playwright() as p:
    pg=p.chromium.launch().new_page();pg.on('pageerror',lambda e:print('JS',e));pg.goto(f'http://127.0.0.1:{srv.server_port}/player.html')
    json.dump(pg.evaluate('([m,t])=>init(m,t)',[M,T]),open(D+'/ev.json','w'))
    g=lambda t:base64.b64decode(pg.evaluate('t=>shot(t)',t).split(',')[1])
    if sys.argv[2]=='s':
        for i,t in enumerate(map(float,sys.argv[3:])):open(f'{D}/prev/s{i:02d}.jpg','wb').write(g(t))
    else:
        a,b=int(sys.argv[3]),int(sys.argv[4]);f=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','18','-preset','fast','-pix_fmt','yuv420p',f'{D}/part{a:05d}.mp4'],stdin=subprocess.PIPE)
        for i in range(a,b):f.stdin.write(g(i/30))
        f.stdin.close();sys.exit(f.wait())
