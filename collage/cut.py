"""Photo -> black & white halftone paper cutout (white scissor border, transparent PNG).
usage: python3 collage/cut.py photo.jpg out.png [--h 1150] [--flip] [--border 17] [--dot 7] [--color 0.85 = keep the photo's colour, good for food]"""
import argparse,os,cv2,numpy as np,onnxruntime as ort
HERE=os.path.dirname(os.path.abspath(__file__));_s=None
def mask(im):
    global _s
    if _s is None:_s=ort.InferenceSession(HERE+'/models/isnet.onnx')
    x=cv2.resize(im,(1024,1024))[:,:,::-1].astype(np.float32);x=x/x.max()-.5
    m=_s.run(None,{_s.get_inputs()[0].name:x.transpose(2,0,1)[None]})[0][0,0];return (m-m.min())/(m.max()-m.min())
def cut(src,out,H=1150,flip=False,border=17,p=7,color=0):
    im=cv2.imread(src);im=im[:,::-1].copy() if flip else im
    m=cv2.resize(mask(im),(im.shape[1],im.shape[0]),interpolation=cv2.INTER_CUBIC)
    b=(m>.5).astype(np.uint8);n=max(3,min(im.shape[:2])//28)|1;b=cv2.morphologyEx(b,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(n,n)));_,l,st,_=cv2.connectedComponentsWithStats(b);j=1+st[1:,4].argmax();x,y,w,h=st[j][:4]
    b=(l==j).astype(np.uint8);im,m,b=[a[y:y+h,x:x+w] for a in(im,m,b)];k=H/h;R=lambda a,i:cv2.resize(a,(round(w*k),H),interpolation=i)
    im,m,b=R(im,cv2.INTER_CUBIC),R(m,cv2.INTER_LINEAR),R(b,cv2.INTER_NEAREST);m=np.clip(m,0,1)*cv2.dilate(b,np.ones((9,9)))
    g=cv2.cvtColor(im,cv2.COLOR_BGR2GRAY);lo,hi=np.percentile(g[b>0],[1,99]);g=np.clip((g.astype(np.float32)-lo)/(hi-lo),0,1)**.85
    g=cv2.addWeighted(g,1.5,cv2.GaussianBlur(g,(0,0),4),-.5,0);P=border+20
    g=cv2.copyMakeBorder(g,P,P,P,P,cv2.BORDER_REPLICATE);m=cv2.copyMakeBorder(m,P,P,P,P,cv2.BORDER_CONSTANT);b=cv2.copyMakeBorder(b,P,P,P,P,cv2.BORDER_CONSTANT)
    yy,xx=np.mgrid[:g.shape[0],:g.shape[1]];t=.7071
    d=(np.cos(2*np.pi*(xx+yy)*t/p)+np.cos(2*np.pi*(yy-xx)*t/p))/4
    v=.07+.9*(.45/(1+np.exp(-(g-.5+d*.75)*9))+.55*np.clip(g,0,1))
    ink=v[...,None]*np.array([236,243,247.])
    if color:
        c=cv2.copyMakeBorder(im,P,P,P,P,cv2.BORDER_REPLICATE).astype(np.float32);q=c.mean(2,keepdims=True);c=np.clip(q+(c-q)*1.35,0,255)
        ink=ink*(1-color)+color*np.clip(c*(.62+.55*v[...,None]),0,255)
    e=np.zeros_like(b);cs,_=cv2.findContours(cv2.dilate(b,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*border+1,)*2)),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
    cv2.fillPoly(e,[cv2.approxPolyDP(max(cs,key=cv2.contourArea),5,True)],255,cv2.LINE_AA)
    o=ink*m[...,None]+np.array([232,241,245.])*(1-m[...,None])
    r=np.dstack([o,e]).clip(0,255).astype(np.uint8);y,x=np.where(e>0);r=r[y.min():y.max()+1,x.min():x.max()+1];cv2.imwrite(out,r);print(out,r.shape[1],'x',r.shape[0])
if __name__=='__main__':
    a=argparse.ArgumentParser();a.add_argument('src');a.add_argument('out');a.add_argument('--h',type=int,default=1150);a.add_argument('--flip',action='store_true');a.add_argument('--border',type=int,default=17);a.add_argument('--dot',type=float,default=7);a.add_argument('--color',type=float,default=0);a=a.parse_args();cut(a.src,a.out,a.h,a.flip,a.border,a.dot,a.color)
