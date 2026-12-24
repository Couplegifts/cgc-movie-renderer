import cv2,numpy as np,json
G=lambda a,s:cv2.GaussianBlur(a,(0,0),s); rng=np.random.default_rng(5)
im=cv2.imread('/mnt/user-data/uploads/5fd5c008-image.jpg')[440:2053,45:1255].astype(np.float32); h,w=im.shape[:2]; ox,oy=45,440
P=lambda pts:np.array([[x+360-ox,y+960-oy] for x,y in pts],np.int32)
photo=np.zeros((h,w),np.uint8); cv2.fillPoly(photo,[P([(89,239),(330,216),(582,198),(600,400),(620,596),(400,617),(131,640),(103,430)])],255)
zone=np.zeros((h,w),np.uint8); cv2.fillPoly(zone,[P([(60,70),(575,25),(588,195),(613,480),(621,600),(600,640),(585,790),(170,805),(120,650),(80,240)])],255)
g=im.mean(2); base=cv2.morphologyEx(g,cv2.MORPH_OPEN,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(45,45)))
ink=((g-G(base,8)>9)&(zone>0)).astype(np.uint8)*255; ink=cv2.dilate(cv2.morphologyEx(ink,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8)),np.ones((9,9),np.uint8)); bad=cv2.bitwise_or(ink,cv2.dilate(photo,np.ones((5,5),np.uint8)))
skin=((im[...,2]-im[...,0]>28)&(g>55)).astype(np.uint8); skin=cv2.dilate(cv2.morphologyEx(skin,cv2.MORPH_OPEN,np.ones((5,5),np.uint8)),np.ones((5,5),np.uint8)); bad[zone==0]=0
shirt=(g<70).astype(np.uint8); shirt=cv2.erode(cv2.morphologyEx(shirt,cv2.MORPH_OPEN,np.ones((9,9),np.uint8)),np.ones((9,9),np.uint8)); ok=((bad==0)&(shirt>0)).astype(np.float32)
fill=np.zeros_like(im); wt=np.zeros((h,w),np.float32)
for s in (5,10,20,40,80,160):
    k=G(ok,s); f=np.dstack([G(im[...,c]*ok,s) for c in range(3)])/np.maximum(k,1e-5)[...,None]; a=np.clip(k*5,0,1)*(1-wt); fill+=f*a[...,None]; wt+=a
fill/=np.maximum(wt,1e-4)[...,None]; fill=np.dstack([G(fill[...,c],5) for c in range(3)])
res=(g-G(g,3))[ok>0]; qq=(g-G(g,3))[P([(0,0)])[0][1]-60:P([(0,0)])[0][1]+10,P([(200,0)])[0][0]:P([(450,0)])[0][0]]; sd=.75; n=G(rng.standard_normal((h,w)).astype(np.float32),.8); n*=sd/n.std()
a=G((bad>0).astype(np.float32),2.2)[...,None]; out=im*(1-a)+(fill+n[...,None])*a; print('grain',sd,'lum',fill[600,500],fill[900,450])
W,H=1000,1333; k=W/w; o=cv2.resize(np.clip(out,0,255).astype(np.uint8),(W,H),interpolation=cv2.INTER_AREA); cv2.imwrite('model2.jpg',o,[1,88])
src=np.float32([[40,292],[960,292],[960,1008],[40,1008]]); q=np.float32(P([(93,243),(579,203),(604,592),(134,632)]))*k
M=cv2.getPerspectiveTransform(src,q); json.dump(M.tolist(),open('model2.json','w'))
b=lambda x,y:(M@[x,y,1])[:2]/(M@[x,y,1])[2]; print([b(*p).round().tolist() for p in [(40,22),(960,22),(960,1310),(40,1310)]])
L=G(cv2.resize(fill.mean(2),(W,H)),10); u=cv2.warpPerspective(L,np.linalg.inv(M),(1000,1333),borderMode=cv2.BORDER_REPLICATE); lo,hi=np.percentile(u,[3,97]); u=np.clip((u-lo)/(hi-lo),0,1)
S=.84+.13*u; cv2.imwrite('shmodel2.jpg',np.clip(cv2.resize(S,(600,800))*255,0,255).astype(np.uint8),[1,88])
cv2.imwrite('t/m1.jpg',np.hstack([o,np.clip(o.astype(np.float32)*3.5,0,255).astype(np.uint8)]))
