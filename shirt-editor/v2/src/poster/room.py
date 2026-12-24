import cv2,numpy as np
i=cv2.imread('/home/claude/tee/poster/room_src.jpg'); h,w=i.shape[:2]; k=1000/w; o=cv2.resize(i,(1000,round(h*k*1.0475)),interpolation=cv2.INTER_AREA)[:1333]
cv2.rectangle(o,(265,191),(737,857),(16,16,16),-1); cv2.imwrite('/home/claude/tee/v2/cgse-room.jpg',o,[1,86]); cv2.imwrite('/home/claude/tee/v2/t/cgse-room.jpg',o,[1,86]); print(o.shape)
