from pathlib import Path
import cv2
import numpy as np

src = Path('public/images/projects/ai-ip-camera/source-exterior.jpg')
bgr = cv2.imread(str(src))
h, w = bgr.shape[:2]
print('size', w, h)

# Row energy: edges + non-white pixels
gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
edges = cv2.Canny(gray, 40, 120)
row = edges.mean(axis=1)
# smooth
k = np.ones(40) / 40
row_s = np.convolve(row, k, mode='same')
threshold = row_s.max() * 0.18
active = np.where(row_s > threshold)[0]
print('active y', active[0], active[-1], 'peak', int(row_s.argmax()))

col = edges.mean(axis=0)
col_s = np.convolve(col, np.ones(30)/30, mode='same')
threshold_c = col_s.max() * 0.18
active_c = np.where(col_s > threshold_c)[0]
print('active x', active_c[0], active_c[-1], 'peak', int(col_s.argmax()))

# Candidate crop around peak with landscape 16:10
cy = int(row_s.argmax())
cx = int(col_s.argmax())
# Prefer upper subject: clamp cy upward if peak is low
cy = min(cy, int(h * 0.38))
win_w = int(w * 0.92)
win_h = int(win_w * 10 / 16)
y0 = max(0, cy - int(win_h * 0.55))
y1 = min(h, y0 + win_h)
y0 = max(0, y1 - win_h)
x0 = max(0, (w - win_w)//2)
x1 = x0 + win_w
crop = bgr[y0:y1, x0:x1]
print('crop box', x0,y0,x1,y1, 'shape', crop.shape[1], crop.shape[0])
out = Path('public/images/projects/ai-ip-camera/_tune_hero.jpg')
cv2.imwrite(str(out), crop)
print('wrote', out)
