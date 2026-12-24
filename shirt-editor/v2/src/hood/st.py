import cv2,numpy as np
a,b,c=[cv2.imread(f'm{i}.jpg').astype(np.float32) for i in(1,2,3)]
print(a.shape); k=a.shape[1]/1024
H=round(1820*k); o=np.zeros((H,a.shape[1],3),np.float32); o[:a.shape[0]]=a; y=round(768*k); 
def best(prev,new,y):
    r=[]
    for d in range(-6,7):
        yy=y+d; n=min(prev.shape[0]-yy,new.shape[0],200)
        if n<20: r.append((1e9,d)); continue
        r.append((np.abs(prev[yy:yy+n]-new[:n]).mean(),d))
    return min(r)
o[y:y+b.shape[0]]=b[:H-y]
z=round(1052*k); e,d=best(o[:y+b.shape[0]],c,z); print('m3',e,d); z+=d; n=min(H-z,c.shape[0]); o[z+100:z+n]=c[100:n]
cv2.imwrite('model_full.png',o); print(o.shape)
f=cv2.imread('flat.jpg'); print(f.shape)
