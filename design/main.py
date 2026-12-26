from lib import *
import random
def mats():
    return dict(green=mat('gr','#64794f',.34,0,.5,.08,60),deep=mat('dp','#26392c',.32,0,.5,.08,60),ivory=mat('iv','#ece9da',.35,0,.5,.08,60),
      steel=mat('st','#a3a8a6',.34,1,0,.3,40,stretch=(.12,5,5)),blue=mat('bl','#1531b8',.45,0,.2,.12,25,patch='#2b48c9'))
def Z(h,w=1.15,lean=.15,t=.14): return [(w,-h),(w+lean,-t),(-w-lean,t),(-w,h)]
# hero
s=reset(2600,1120,64); cam(28,30,17); lights(); M=mats()
a,b=pair(Z(.8),14,1.6,1.7,M['green'],M['ivory'],M['blue'])
b.hide_render=True; render('out/hero-a.png'); b.hide_render=False; a.hide_render=True; render('out/hero-b.png')
# span: four segments
s=reset(2800,560,64); cam(9,33,20.5); lights(); area((-8,-8,8),6,1100,target=(-6,0,0)); area((9,-8,8),6,900,target=(7,0,0)); M=mats()
h=.7; xs=[-5,0,5]; fin=['green','steel','ivory','deep']; obs=[]
def cutat(x,k): return [(p+x,z) for p,z in ([Z(h,.8,.12,.12),Z(h,1.2,.0,.0),Z(h,.6,.25,.2)][k])]
for i in range(4):
    left=[(-24,-h),(-24,h)] if i==0 else None
    pts=[];cs=[]
    if i==0: pts=[(-14,-h)]; 
    if i>0:
        c=list(reversed(cutat(xs[i-1],i-1))); pts+=c; cs+=list(range(0,len(c)-1))
    if i<3:
        c=cutat(xs[i],i); k=len(pts); pts+=c; cs+=list(range(k,k+len(c)-1))
    else: pts+=[(14,-h),(14,h)]
    if i==0: pts+=[(-14,h)]
    obs.append(prism('s%d'%i,pts,1.6,M[fin[i]],M['blue'],cs))
for i,o in enumerate(obs):
    for p in obs: p.hide_render=(p is not o)
    render('out/span-%d.png'%i)
# concepts
def base(col,w=1600,h=1200,sc=9,az=28,el=34):
    s=reset(w,h,80,False); cam(az,el,sc); lights(); 
    bpy.ops.mesh.primitive_plane_add(size=200,location=(0,0,0)); bpy.context.object.data.materials.append(mat('fl',col,.7)); return mats()
def box(x,y,z,sx,sy,sz,m,bev=.03):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z)); o=bpy.context.object; o.scale=(sx,sy,sz); bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=3; o.data.materials.append(m); return o
def cyl(x,y,z,r,d,m,rot=(0,0,0),bev=.03,v=96):
    bpy.ops.mesh.primitive_cylinder_add(vertices=v,radius=r,depth=d,location=(x,y,z),rotation=rot); o=bpy.context.object
    b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=3; b.limit_method='ANGLE'; o.data.materials.append(m)
    for p in o.data.polygons: p.use_smooth=len(p.vertices)==4
    return o
# hut: berth board with pegs
M=base('#aebd9b',sc=10.5); wood=mat('wd','#c79a63',.5,0,.1,.35,6,stretch=(.35,7,7)); random.seed(4)
box(0,0,.3,8.4,5.2,.6,wood,.06)
taken={(0,0),(0,1),(0,2),(1,3),(1,4),(2,0),(2,1),(3,5),(3,6),(3,7),(1,0),(0,6)}
for r in range(4):
    for c in range(8):
        x,y=-3.5+c,1.8-r*1.2
        if (r,c) in taken: cyl(x,y,1.0,.3,1.1,M['blue'],bev=.05)
        else: cyl(x,y,.605,.3,.02,mat('hole','#4a3520',.9),bev=.001)
cyl(3.2,-3.6,.3,.3,1.1,M['blue'],rot=(math.pi/2,0,.6),bev=.05)
render('out/work-hut.png')
# parts: exploded bearing/valve on an axis
M=base('#d9ddd3',sc=11,el=28); R=(0,math.pi/2,0)
def ring(x,ro,ri,d,m):
    o=cyl(x,0,1.7,ro,d,m,R,.04); c=cyl(x,0,1.7,ri,d*3,m,R,.0); c.hide_render=True
    o.modifiers.clear(); q=o.modifiers.new('x','BOOLEAN'); q.object=c; q.operation='DIFFERENCE'; q.solver='EXACT'
    b=o.modifiers.new('b','BEVEL'); b.width=.035; b.segments=3; b.limit_method='ANGLE'; return o
ring(-4.2,1.35,.45,.5,M['green'])
for k in range(6):
    t=k*math.pi/3; cyl(-4.2+.35,math.cos(t)*.95,1.7+math.sin(t)*.95,.13,.35,M['steel'],R,.02,6)
ring(-2.7,1.0,.6,.16,M['ivory']); ring(-1.7,1.2,.5,.55,M['steel'])
ring(-.4,1.2,.9,.5,M['steel']); 
for k in range(10):
    t=k*math.pi/5; bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=24,radius=.17,location=(.55,math.cos(t)*.85,1.7+math.sin(t)*.85)); o=bpy.context.object; o.data.materials.append(M['blue']); [setattr(p,'use_smooth',True) for p in o.data.polygons]
ring(1.4,.75,.45,.5,M['steel']); cyl(3.6,0,1.7,.42,3.4,M['steel'],R,.05); cyl(4.3,0,1.7,.62,.5,M['deep'],R,.05)
render('out/work-parts.png')
# bakery: trays
M=base('#3a4d3d',sc=10,el=42,az=24); crust=mat('cr','#b9752f',.55,0,.1,.5,5); crust2=mat('c2','#8a4f1f',.6,0,.1,.5,5)
for t,(tx,ty) in enumerate([(-3.4,1.9),(1.5,2.2),(-1.9,-2.2),(3.0,-1.9)]):
    box(tx,ty,.12,4.4,3.4,.16,M['steel'],.05)
    for i in range(4):
        for j in range(3):
            if t==3 and i+j>2: continue
            bpy.ops.mesh.primitive_uv_sphere_add(segments=48,ring_count=24,radius=1,location=(tx-1.5+i,ty-1.05+j*1.05,.42)); o=bpy.context.object
            o.scale=(.4,.44,.3) if t%2==0 else (.3,.47,.27); o.rotation_euler=(0,0,random.uniform(-.25,.25)); o.data.materials.append(crust if t%2==0 else crust2); [setattr(p,'use_smooth',True) for p in o.data.polygons]
box(5.6,.2,.25,.9,.9,.5,M['blue'],.06)
render('out/work-bakery.png')
