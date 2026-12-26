from lib import *
import random
def mats():
    return dict(green=mat('gr','#64794f',.34,0,.5,.08,60),deep=mat('dp','#26392c',.32,0,.5,.08,60),ivory=mat('iv','#ece9da',.35,0,.5,.08,60),
      steel=mat('st','#a3a8a6',.34,1,0,.3,40,stretch=(.12,5,5)),blue=mat('bl','#1531b8',.45,0,.2,.12,25,patch='#2b48c9'))
def Z(h,w=1.15,lean=.15,t=.14): return [(w,-h),(w+lean,-t),(-w-lean,t),(-w,h)]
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
# bakery: trays of scored rolls and loaves
def crust(name,top,side,flour):
    m=mat(name,top,.62,0,.12,.55,7); nt=m.node_tree; b=nt.nodes['Principled BSDF']
    g=nt.nodes.new('ShaderNodeNewGeometry'); s=nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(g.outputs['Normal'],s.inputs[0])
    n=nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=4; n.inputs['Detail'].default_value=8
    a=nt.nodes.new('ShaderNodeMath'); a.operation='MULTIPLY_ADD'; nt.links.new(n.outputs[0],a.inputs[0]); a.inputs[1].default_value=.7; nt.links.new(s.outputs[2],a.inputs[2])
    r=nt.nodes.new('ShaderNodeValToRGB'); c=r.color_ramp; c.elements[0].position=.25; c.elements[0].color=hexc(side); c.elements[1].position=.8; c.elements[1].color=hexc(top); e=c.elements.new(1); e.color=hexc(flour)
    nt.links.new(a.outputs[0],r.inputs[0]); nt.links.new(r.outputs[0],b.inputs['Base Color']); return m
def blob(x,y,z,sx,sy,sz,rot,m,rough=.05):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64,ring_count=32,radius=1,location=(x,y,z)); o=bpy.context.object; o.scale=(sx,sy,sz); o.rotation_euler=(0,0,rot); o.data.materials.append(m)
    for v in o.data.vertices:
        v.co.z=(abs(v.co.z)**.8)*(1 if v.co.z>0 else -1)
    tx=bpy.data.textures.new('t','CLOUDS'); tx.noise_scale=.55; d=o.modifiers.new('d','DISPLACE'); d.texture=tx; d.strength=rough*3; d.texture_coords='GLOBAL'
    for p in o.data.polygons: p.use_smooth=True
    return o
random.seed(3); s=base('#3a4d3d',1200,1500,8.4,24,46); M=s
roll=crust('roll','#b06a2a','#dcae6c','#c98a45'); loaf=crust('loaf','#6f3c17','#a8652f','#d9c3a0'); crumb=mat('crumb','#ecd3a2',.8,0,0,.6,14)
def slash(x,y,z,l,w,rot): blob(x,y,z,l,w,.05,rot,crumb,.01)
for t,(tx,ty) in enumerate([(-2.6,2.7),(2.3,2.7),(-2.6,-1.5),(2.3,-1.5)]):
    box(tx,ty,.10,4.5,3.8,.1,M['steel'],.05)
    for ex in (-2.2,2.2): box(tx+ex,ty,.2,.08,3.8,.26,M['steel'],.03)
    if t in (0,3):
        for i in range(4):
            for j in range(3):
                if t==3 and i+j>3: continue
                x,y,r=tx-1.6+i*1.06,ty-1.2+j*1.2,random.uniform(-.3,.3)
                blob(x,y,.3,.47,.47,.3,r,roll); slash(x,y,.585,.33,.045,r+.8); slash(x,y,.585,.33,.045,r-.77)
    else:
        for i in range(3):
            if t==1 and i==2: continue
            x,r=tx-1.4+i*1.4,random.uniform(-.08,.08)
            blob(x,ty,.42,.55,1.55,.42,r,loaf)
            for k in (-.85,-.28,.28,.85): slash(x-k*math.sin(r),ty+k,.80-.13*k*k,.36,.065,r+.55)
s=bpy.context.scene; s.cycles.samples=56; render('out/work-bakery.png')
