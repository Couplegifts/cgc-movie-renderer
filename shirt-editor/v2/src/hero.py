import numpy as np
from PIL import Image
T=Image.open('a/tee2.jpg').convert('L')
def shirt(k,W):
    H=round(W*710/660); S=2 if W<300 else 1; w,h=W*S,H*S
    M=np.asarray(T.resize((w,h),Image.LANCZOS),float)/255; M=np.where(M>.985,1,M)
    p=Image.open(f'a/print_{k}.png').convert('RGBA'); bg=Image.new('RGBA',p.size,(0,0,0,255)); p=Image.alpha_composite(bg,p).convert('L')
    pw=round(.48*w); p=p.resize((pw,round(pw*4252/3189)),Image.LANCZOS); P=np.zeros((h,w)); x,y=round(.247*w),round(.12*h); q=np.asarray(p,float)/255; P[y:y+q.shape[0],x:x+q.shape[1]]=q[:h-y]
    a=1-M*(1-P); c=np.where(a>0,P/np.maximum(a,1e-6),0)
    im=np.dstack([c*255]*3+[a*255]).round().clip(0,255).astype('uint8'); return Image.fromarray(im,'RGBA').resize((W,H),Image.LANCZOS)
for k,n in(('full','full'),('none','empty')): shirt(k,528).save(f'v2/cgse-start-{n}.webp',quality=74,alpha_quality=92,method=6)
a,b=shirt('full',150),shirt('boy',150); c=Image.new('RGBA',(270,162)); c.alpha_composite(b,(0,0)); c.alpha_composite(a,(118,0)); c.save('v2/cgse-start-pair.webp',quality=86,method=6)
