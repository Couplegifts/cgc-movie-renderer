import cv2,numpy as np
rng=np.random.default_rng(3); G=lambda a,s:cv2.GaussianBlur(a,(0,0),s)
f=cv2.imread('flat.jpg')[:,:908].astype(np.float32); W,H=1320,1420; s=1.585; ox=(W-774*s)/2-68*s; oy=(H-866*s)/2-33*s+4
A=np.float32([[s,0,ox],[0,s,oy]]); t=cv2.warpAffine(f,A,(W,H),flags=cv2.INTER_CUBIC,borderValue=(255,255,255)); g=t.mean(2)
X=lambda x:x*s+ox; Y=lambda y:y*s+oy
# clean silhouette
z=np.zeros((H,W),np.uint8); cv2.rectangle(z,(int(X(262)),int(Y(222))),(int(X(658)),int(Y(752))),255,-1)
m=((G(g,1.2)<120)|(z>0)).astype(np.uint8); m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((7,7),np.uint8)); n,l,st,_=cv2.connectedComponentsWithStats(m); m=(l==1+np.argmax(st[1:,4])).astype(np.float32)
m=(G(m,2.2)>.5).astype(np.float32); ma=G(m,1.3)
yy,xx=np.mgrid[0:H,0:W].astype(np.float32); hgt=np.zeros((H,W),np.float32)
def fold(p,amp,w0,w1):
    global hgt
    p=np.array([[X(a),Y(b)] for a,b in p],np.float32); ts=np.linspace(0,1,60); c=np.outer((1-ts)**2,p[0])+np.outer(2*ts*(1-ts),p[1])+np.outer(ts**2,p[2]); lay=np.zeros((H,W),np.float32)
    for i in range(59): cv2.line(lay,tuple(int(v) for v in c[i]),tuple(int(v) for v in c[i+1]),float(np.sin(np.pi*min(1,ts[i]*1.05+.03))**.8),int(w0+(w1-w0)*ts[i]),cv2.LINE_AA)
    hgt+=amp*G(lay,(w0+w1)*.24)
for q in (0,1):
    Q=(lambda p:p) if q==0 else (lambda p:[(908-a+2,b) for a,b in p])
    fold(Q([(225,430),(290,520),(320,700)]),.8,26,46); fold(Q([(228,320),(300,350),(430,330)]),.5,22,40); fold(Q([(240,740),(290,650),(330,560)]),.7,44,24)
    fold(Q([(190,240),(150,420),(120,620)]),.9,30,40); fold(Q([(205,360),(180,520),(150,760)]),.7,34,44); fold(Q([(90,700),(130,740),(205,730)]),.9,24,34); fold(Q([(85,770),(130,790),(200,770)]),.7,20,30); fold(Q([(130,520),(150,600),(200,640)]),.6,22,34)
    fold(Q([(300,70),(330,130),(430,170)]),.9,24,34); fold(Q([(320,55),(380,90),(440,100)]),.5,22,30); fold(Q([(240,190),(300,205),(380,230)]),.5,24,34)
fold([(430,760),(440,640),(400,500)],.6,50,26); fold([(560,760),(540,660),(580,560)],.7,46,26); fold([(330,740),(450,730),(600,745)],.7,24,24)
for sg,a in ((42,.06),(16,.03)): nz=G(rng.standard_normal((H,W)).astype(np.float32),sg); hgt+=nz/nz.std()*a
gx=cv2.Sobel(G(hgt,3),cv2.CV_32F,1,0,ksize=3); gy=cv2.Sobel(G(hgt,3),cv2.CV_32F,0,1,ksize=3); sh=-(gx*.75+gy*.65); sh/=np.percentile(np.abs(sh[m>0]),97); sh=np.clip(sh,-1.6,1.8)
amb=1-.24*np.clip(1-G(m,34),0,1); tex=G(rng.standard_normal((H,W)).astype(np.float32),.8); tex/=tex.std()
big=np.clip(1.15-((xx-560)/900)**2-((yy-520)/1100)**2,.55,1.15); base=39*big*amb+sh*14+np.clip(sh,0,2)**2*6+tex*2.4
# seams, drawn: armholes, hood edge and centre, hem and cuff ribs (their places are read from the store's mock-up)
seam=np.zeros((H,W),np.float32); hi=np.zeros((H,W),np.float32)
def line(pts,w=4,v=1.):
    p=np.array([[X(a),Y(b)] for a,b in pts],np.float32); ts=np.linspace(0,1,80); n=len(p)-1; out=[]
    from math import comb
    for u in ts: out.append(sum(comb(n,i)*(1-u)**(n-i)*u**i*p[i] for i in range(n+1)))
    o=np.round(out).astype(np.int32); cv2.polylines(seam,[o],False,v,w,cv2.LINE_AA); cv2.polylines(hi,[o+[4,3]],False,v,max(2,w-1),cv2.LINE_AA)
mir=lambda p:[(909-a,b) for a,b in p]
arm=[(222,186),(212,330),(222,560),(236,772)]; line(arm); line(mir(arm))
line([(278,148),(380,170),(400,212),(454,204),(508,212),(530,170),(631,148)],6)          # hood lies on the back
line([(454,36),(456,90),(454,120),(455,199)],3,.8)                                        # hood centre seam
line([(236,755),(454,764),(672,755)],4); cu=[(70,829),(110,838),(178,858)]; line(cu,4); line(mir(cu),4)
base+=-G(seam,2.0)*34-G(seam,14)*20+G(hi,1.6)*20
und=np.zeros((H,W),np.float32); cv2.fillPoly(und,[np.array([[X(a),Y(b)] for a,b in [(285,156),(360,172),(420,206),(454,214),(490,206),(550,172),(625,156),(560,205),(454,238),(350,205)]],np.int32)],1.); base-=G(und,13)*15
rib=np.zeros((H,W),np.float32); cv2.rectangle(rib,(int(X(238)),int(Y(762))),(int(X(670)),int(Y(806))),1,-1)
rp=np.sin(xx*2*np.pi/9); base+=G(rib,2)*rp*5
for pl in ([(70,833),(180,860),(150,905),(66,885)],mir([(70,833),(180,860),(150,905),(66,885)])):
    r=np.zeros((H,W),np.float32); cv2.fillPoly(r,[np.array([[X(a),Y(b)] for a,b in pl],np.int32)],1.); base+=G(r,2)*np.sin((xx+(yy*.25 if pl[0][0]<400 else -yy*.25))*2*np.pi/9)*5
base=np.clip(base,6,120); rgb=np.dstack([base*1.03,base*.99,base*.98])
sd=G(np.roll(np.roll(m,24,0),10,1),24); bg=255-sd[...,None]*58; out=bg*(1-ma[...,None])+rgb*ma[...,None]
cv2.imwrite('hood2.jpg',np.clip(out,0,255).astype(np.uint8),[1,87])
pw=.40; px=.5-pw/2; print('shoulders',X(222)/W,X(687)/W,'hood bottom',Y(210)/H,'hem',Y(755)/H)
w=.445*W; h=w*4252/3189; x0=.5*W-w/2+.5; y0=Y(226); print('SH l,t,w',x0/W,y0/H,w/W,'bottom',(y0+h)/H)
S=(1+sh*.13+tex*.025)*(.90+.1*big); c=S[int(y0):int(y0+h),int(x0):int(x0+w)]; cv2.imwrite('sh_hood.jpg',np.clip(cv2.resize(c,(600,800))*225,0,255).astype(np.uint8),[1,85])
