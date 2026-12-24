import cv2,numpy as np,json
G=lambda a,s:cv2.GaussianBlur(a,(0,0),s); rng=np.random.default_rng(5)
oy=236; im=cv2.imread('model_full.png')[oy:oy+1614].astype(np.float32); h,w=im.shape[:2]
P=lambda p:np.array([[x,y-oy] for x,y in p],np.int32)
zone=np.zeros((h,w),np.uint8); cv2.fillPoly(zone,[P([(280,690),(945,622),(948,760),(925,850),(950,1440),(945,1590),(385,1595),(350,1420),(285,900)])],255)
photo=np.zeros((h,w),np.uint8); cv2.fillPoly(photo,[P([(288,885),(918,850),(950,1440),(700,1405),(352,1396)])],255)
g=im.mean(2); base=cv2.morphologyEx(g,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(61,61)))
ink=((g-G(base,8)>10)&(zone>0)).astype(np.uint8)*255; ink=cv2.dilate(cv2.morphologyEx(ink,cv2.MORPH_CLOSE,np.ones((7,7),np.uint8)),np.ones((13,13),np.uint8)); bad=cv2.bitwise_or(ink,photo); bad[cv2.dilate(zone,np.ones((9,9),np.uint8))==0]=0
sh=(g<75).astype(np.uint8); sh=cv2.erode(cv2.morphologyEx(sh,cv2.MORPH_OPEN,np.ones((9,9),np.uint8)),np.ones((7,7),np.uint8)); ok=((bad==0)&(sh>0)).astype(np.float32)
fill=np.zeros_like(im); wt=np.zeros((h,w),np.float32)
for s in (6,12,24,48,96,190):
    k=G(ok,s); f=np.dstack([G(im[...,c]*ok,s) for c in range(3)])/np.maximum(k,1e-5)[...,None]; a=np.clip(k*5,0,1)*(1-wt); fill+=f*a[...,None]; wt+=a
fill/=np.maximum(wt,1e-4)[...,None]; fill=np.dstack([G(fill[...,c],7) for c in range(3)])
smp=(g-G(g,3))[P([(500,0)])[0][1]+590:P([(500,0)])[0][1]+625,500:800]; sd=float(smp.std()); print('grain',sd)
n=G(rng.standard_normal((h,w)).astype(np.float32),.9); n*=sd/n.std()
a=G((bad>0).astype(np.float32),2.5)[...,None]; out=im*(1-a)+(fill+n[...,None])*a
W,H=1000,1333; k=W/w; o=cv2.resize(np.clip(out,0,255).astype(np.uint8),(W,H),interpolation=cv2.INTER_AREA); cv2.imwrite('hmodel.jpg',o,[1,86])
src=np.float32([[40,292],[960,292],[960,1008],[40,1008]]); q=np.float32(P([(304,890),(908,858),(931,1378),(355,1344)]))*k
M=cv2.getPerspectiveTransform(src,q); json.dump(M.tolist(),open('hmodel.json','w'))
b=lambda x,y:(M@[x,y,1])[:2]/(M@[x,y,1])[2]; print([b(*p).round().tolist() for p in [(40,22),(960,22),(960,1310),(40,1310)]])
L=G(cv2.resize(fill.mean(2),(W,H)),12); u=cv2.warpPerspective(L,np.linalg.inv(M),(1000,1333),borderMode=cv2.BORDER_REPLICATE); lo,hi=np.percentile(u,[3,97]); u=np.clip((u-lo)/(hi-lo),0,1)
S=.86+.12*u; cv2.imwrite('sh_hmodel.jpg',np.clip(cv2.resize(S,(600,800))*255,0,255).astype(np.uint8),[1,88])
pr=cv2.imread('/home/claude/tee/a/print_full.png'); pr=cv2.resize(pr,(1000,1333)); wp=cv2.warpPerspective(pr,M,(W,H)).astype(np.float32); v=255-(255-wp)*(255-o)/255
cv2.imwrite('v.jpg',np.hstack([o,np.clip(o.astype(np.float32)*3,0,255).astype(np.uint8),v.astype(np.uint8)])[:, ::1])
