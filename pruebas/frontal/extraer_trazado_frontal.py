"""Read-only image analysis: estimate visible strand centre lines, not unseen 3-D geometry."""
from pathlib import Path
from PIL import Image
from scipy import ndimage as ndi
import numpy as np,json,math
root=Path(__file__).resolve().parent
img=np.asarray(Image.open((root/'ovillo-referencia-web.webp' if (root/'ovillo-referencia-web.webp').exists() else root.parents[1]/'assets/hilos/hilo-0e22f8e9cec604.webp')).convert('RGB'),dtype=float)[131:691,126:686]/255
gray=img@np.array([.2126,.7152,.0722]);mask=(img[:,:,0]-img[:,:,1]>.06)&(img[:,:,2]-img[:,:,1]>.09)
mask=ndi.binary_fill_holes(mask);mask=ndi.binary_erosion(mask,iterations=2)
best=np.zeros_like(gray);scale=np.zeros_like(gray)
for sigma in [2.,2.6,3.2,3.8]:
 xx=ndi.gaussian_filter(gray,sigma,order=(0,2))*sigma*sigma;yy=ndi.gaussian_filter(gray,sigma,order=(2,0))*sigma*sigma;xy=ndi.gaussian_filter(gray,sigma,order=(1,1))*sigma*sigma
 delta=np.sqrt((xx-yy)**2+4*xy*xy);a=(xx+yy-delta)/2;b=(xx+yy+delta)/2
 first=np.where(abs(a)<abs(b),a,b);second=np.where(abs(a)<abs(b),b,a);s2=first*first+second*second
 response=np.exp(-(first/(second+1e-10))**2/(2*.4**2))*(1-np.exp(-s2/(2*.035**2)));response[second>=0]=0;response[~mask]=0
 update=response>best;best[update]=response[update];scale[update]=sigma
binary=best>.18
# Zhang-Suen thinning, used only to turn image ridges into editable curve guides.
for _ in range(160):
 changed=0
 for phase in [0,1]:
  p=np.pad(binary,1);n=[p[:-2,1:-1],p[:-2,2:],p[1:-1,2:],p[2:,2:],p[2:,1:-1],p[2:,:-2],p[1:-1,:-2],p[:-2,:-2]]
  neighbours=sum(x.astype(int) for x in n);transitions=sum((~n[i]&n[(i+1)%8]).astype(int) for i in range(8))
  if phase==0:conditions=~(n[0]&n[2]&n[4])&~(n[2]&n[4]&n[6])
  else:conditions=~(n[0]&n[2]&n[6])&~(n[0]&n[4]&n[6])
  remove=binary&(neighbours>=2)&(neighbours<=6)&(transitions==1)&conditions;changed+=int(remove.sum());binary[remove]=False
 if not changed:break
points=set(map(tuple,np.argwhere(binary)));neighbours={}
for p in points:
 y,x=p;neighbours[p]=[(y+dy,x+dx) for dy in [-1,0,1] for dx in [-1,0,1] if (dy or dx) and (y+dy,x+dx) in points]
visited=set();paths=[]
def key(a,b):return tuple(sorted([a,b]))
for start in sorted(points,key=lambda p:len(neighbours[p])==2):
 for nxt in neighbours[start]:
  if key(start,nxt) in visited:continue
  path=[start];last=start;current=nxt
  while True:
   visited.add(key(last,current));path.append(current)
   candidates=[p for p in neighbours[current] if p!=last and key(current,p) not in visited]
   if len(neighbours[current])!=2 or not candidates:break
   last,current=current,candidates[0]
  length=sum(math.dist(a,b) for a,b in zip(path,path[1:]))
  if length>=12:
   selected=path[::3]
   if selected[-1]!=path[-1]:selected.append(path[-1])
   width=float(np.median([scale[y,x] for y,x in path]))*1.05/255
   paths.append({'pixels':[(int(x+126),int(y+131)) for y,x in selected],'length_pixels':length,'radius':width})
paths.sort(key=lambda p:-p['length_pixels'])
(root/'ovillo-frontal-guias-imagen.json').write_text(json.dumps({'reference':'assets/hilos/hilo-0e22f8e9cec604.webp','method':'Visible bright-ridge centreline guides; depth not reconstructed','paths':paths},ensure_ascii=False))
print({'paths':len(paths),'total_trace_pixels':round(sum(p['length_pixels'] for p in paths)),'longest':round(paths[0]['length_pixels']) if paths else 0})
