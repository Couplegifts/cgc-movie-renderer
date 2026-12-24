import cv2,numpy as np,json
G=lambda a,s:cv2.GaussianBlur(a,(0,0),s)
im=cv2.imread('ai.jpg').astype(np.float32); h,w=im.shape[:2]
# the made-up brand word: fabric from just below it, with the light of its own place
x0,x1,y0,y1=535,662,640,682; dy=62; f=im.copy()
src=np.roll(im,-dy,0); m=np.zeros((h,w),np.float32); m[y0:y1,x0:x1]=1; a=G(m,4)[...,None]
k=G((1-cv2.dilate(m,np.ones((7,7)))),14); low=np.dstack([G(im[...,c]*(1-cv2.dilate(m,np.ones((7,7)))),14) for c in range(3)])/np.maximum(k,1e-3)[...,None]
slow=np.dstack([G(src[...,c],14) for c in range(3)]); f=im*(1-a)+(low+src-slow)*a
# black, not charcoal: only the fabric is taken down a little
g=f.mean(2); hsv=cv2.cvtColor(np.clip(f,0,255).astype(np.uint8),cv2.COLOR_BGR2HSV); fab=((g<105)&(hsv[...,1]<90)).astype(np.uint8); n,l,st,_=cv2.connectedComponentsWithStats(cv2.morphologyEx(fab,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))); fab=G((l==1+np.argmax(st[1:,4])).astype(np.float32),1.5)[...,None]
gray=f.mean(2,keepdims=True); d=(f*.55+gray*.45)*.74; f=f*(1-fab)+d*fab
W,H=1000,1333; s=W/w; o=cv2.resize(np.clip(f,0,255).astype(np.uint8),(W,H),interpolation=cv2.INTER_AREA); cv2.imwrite('hmodel.jpg',o,[1,88])
D=np.float32([[0,0],[1000,0],[1000,1333.3],[0,1333.3]]); q=np.float32([[290,478],[888,474],[884,1270],[296,1270]])*s
M=cv2.getPerspectiveTransform(D,q); json.dump(M.tolist(),open('hmodel.json','w'))
L=cv2.resize(f.mean(2),(W,H)); u=G(L,7); u=cv2.warpPerspective(u,np.linalg.inv(M),(1000,1333),borderMode=cv2.BORDER_REPLICATE); lo,hi=np.percentile(u,[2,98]); u=np.clip((u-lo)/(hi-lo),0,1)
fine=L-G(L,3); fine=cv2.warpPerspective(fine,np.linalg.inv(M),(1000,1333),borderMode=cv2.BORDER_REPLICATE); S=np.clip(.82+.17*u+fine*.008,0,1); cv2.imwrite('sh_hmodel.jpg',(cv2.resize(S,(750,1000),interpolation=cv2.INTER_AREA)*255).astype(np.uint8),[1,86])
pr=cv2.imread('../a/print_none.png' if 0 else 'pr.png').astype(np.float32); pr=cv2.resize(pr,(1000,1333))*S[...,None]; wp=cv2.warpPerspective(pr,M,(W,H),flags=cv2.INTER_AREA); v=255-(255-wp)*(255-o.astype(np.float32))/255
cv2.imwrite('v.jpg',np.hstack([o.astype(np.float32),v]).astype(np.uint8),[1,90])
# a wider picture (1200x1333): more studio background at the sides, so the whole print fits a phone's picture area
P=100; rng=np.random.default_rng(2); of=o.astype(np.float32); wide=np.zeros((H,W+2*P,3),np.float32); wide[:,P:P+W]=of
for side in (0,1):
    e=of[:,:14] if side==0 else of[:,-14:]; c=e.mean(1,keepdims=True); c=np.dstack([cv2.GaussianBlur(c[...,i],(1,0),0,sigmaY=12) if 0 else cv2.GaussianBlur(np.repeat(c[...,i],3,1),(0,0),10)[:,1:2] for i in range(3)])
    st=np.repeat(c,P+14,1); sl=(of[:,40:41] if 0 else 0); n=G(rng.standard_normal(st.shape[:2]).astype(np.float32),.8); st=st+(n/n.std()*1.1)[...,None]
    r=np.linspace(1,0,14)[None,:,None]
    if side==0: wide[:,:P]=st[:,:P]; wide[:,P:P+14]=st[:,P:]*r+of[:,:14]*(1-r)
    else: wide[:,P+W:]=st[:,14:]; wide[:,P+W-14:P+W]=st[:,:14]*r[:,::-1]+of[:,-14:]*(1-r[:,::-1])
cv2.imwrite('cgse-hood-model-3.jpg',np.clip(wide,0,255).astype(np.uint8),[1,88])
M2=np.array([[1,0,P],[0,1,0],[0,0,1.]])@M; json.dump(M2.tolist(),open('hmodel.json','w'))
