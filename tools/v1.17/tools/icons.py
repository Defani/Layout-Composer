# Makes the globe, map and world icons from real coastlines, simplified for a 24 px box.
import json, math
from shapely.geometry import shape, box, Polygon, Point
from shapely.ops import unary_union, transform
from shapely.affinity import affine_transform
g=json.load(open('test/world.geojson',encoding='utf8'))
land=unary_union([shape(f['geometry']).buffer(0.05) for f in g['features']]).intersection(box(-170,-56,180,78))
def path(gm,mina,simp,rnd):
    o=''
    ps=list(gm.geoms) if hasattr(gm,'geoms') else [gm]
    for p in ps:
        if p.geom_type!='Polygon' or p.area<mina: continue
        q=p.simplify(simp)
        if q.geom_type!='Polygon' or len(q.exterior.coords)<4: continue
        o+='M'+' '.join(f'{x:.1f} {y:.1f}'.replace('.0 ',' ').removesuffix('.0') for x,y in list(q.exterior.coords)[:-1])+'z'
    return o
def fit(x0,y0,w,h):
    s=min(w/350,h/134); ox=x0+(w-350*s)/2; oy=y0+(h-134*s)/2
    m=affine_transform(land,[s,0,0,-s,ox+170*s,oy+78*s])
    return m.buffer(.35).buffer(-.3)
def flat(x0,y0,w,h):
    sx=w/350; sy=h/134; m=affine_transform(land,[sx,0,0,-sy,x0+170*sx,y0+78*sy]); return m.buffer(.3).buffer(-.25)
world=path(flat(1,4.5,22,15),.35,.22,1)
mapi=path(flat(3.4,6.6,17.2,10.8),.25,.2,1)
lon0,lat0=math.radians(20),math.radians(12); R=8.6
def orth(lon,lat):
    a,b=math.radians(lon)-lon0,math.radians(lat)
    return (12+R*math.cos(b)*math.sin(a), 12-R*(math.cos(lat0)*math.sin(b)-math.sin(lat0)*math.cos(b)*math.cos(a)), math.sin(lat0)*math.sin(b)+math.cos(lat0)*math.cos(b)*math.cos(a))
hemi=[]
for f in g['features']:
    s=shape(f['geometry'])
    for p in (s.geoms if hasattr(s,'geoms') else [s]):
        c=[orth(x,max(-89,min(89,y))) for x,y in p.exterior.segmentize(4).coords]
        c=[(x,y) if z>=0 else ((lambda d:(12+(x-12)/d*R,12+(y-12)/d*R))(math.hypot(x-12,y-12)/1 or 1)) for x,y,z in c]
        if any(orth(x,y)[2]>0 for x,y in p.exterior.coords):
            q=Polygon(c).buffer(0); hemi.append(q)
globe=path(unary_union(hemi).buffer(.25).buffer(-.2).intersection(Point(12,12).buffer(R)),.4,.2,1)
L='" fill="currentColor" stroke="none"/>'
S='fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"'
icons={'map':f'<rect x="1.8" y="4.4" width="20.4" height="15.2" rx="1" {S}/><path d="{mapi}{L}','world':f'<path d="{world}{L}','globe':f'<circle cx="12" cy="12" r="9.4" {S}/><path d="{globe}{L}'}
json.dump(icons,open('tools/icons.json','w'))
h=''.join(f'<svg width={z} height={z} viewBox="0 0 24 24" style="margin:8px;color:#444">{v}</svg>' for z in (160,40,20,16) for v in icons.values())
open('test/icons.html','w').write('<body style="background:#fff">'+h.replace('width="20.4"','width="20.4"'))
print({k:len(v) for k,v in icons.items()})
