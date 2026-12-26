import bpy, math, sys
from mathutils import Vector
def reset(w,h,samples=64,transparent=True):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.device='CPU'; s.cycles.samples=samples
    s.cycles.use_denoising=True; s.cycles.max_bounces=5; s.render.film_transparent=transparent
    s.render.resolution_x=w; s.render.resolution_y=h; s.render.image_settings.file_format='PNG'
    s.render.image_settings.color_mode='RGBA'; s.view_settings.view_transform='AgX'
    try: s.view_settings.look='AgX - Medium High Contrast'
    except Exception as e: print(e)
    s.render.use_persistent_data=True
    w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; nt=w.node_tree
    bg=nt.nodes.get('Background') or nt.nodes.new('ShaderNodeBackground')
    out=nt.nodes.get('World Output') or nt.nodes.new('ShaderNodeOutputWorld')
    tc=nt.nodes.new('ShaderNodeTexCoord'); sep=nt.nodes.new('ShaderNodeSeparateXYZ'); r=nt.nodes.new('ShaderNodeValToRGB')
    nt.links.new(tc.outputs['Generated'],sep.inputs[0]); 
    m=nt.nodes.new('ShaderNodeMapRange'); m.inputs[1].default_value=-1
    nt.links.new(sep.outputs[2],m.inputs[0]); nt.links.new(m.outputs[0],r.inputs[0])
    c=r.color_ramp; c.elements[0].color=(.10,.11,.10,1); c.elements[1].color=(.95,.97,1,1)
    e=c.elements.new(.52); e.color=(.28,.30,.28,1); e=c.elements.new(.62); e.color=(.75,.78,.78,1)
    nt.links.new(r.outputs[0],bg.inputs[0]); bg.inputs[1].default_value=.55; nt.links.new(bg.outputs[0],out.inputs[0])
    return s
def cam(az,el,scale,target=(0,0,0)):
    c=bpy.data.cameras.new('c'); c.type='ORTHO'; c.ortho_scale=scale; o=bpy.data.objects.new('c',c)
    a,e=math.radians(az),math.radians(el); d=Vector((math.sin(a)*math.cos(e),-math.cos(a)*math.cos(e),math.sin(e)))
    o.location=Vector(target)+d*40; o.rotation_euler=d.to_track_quat('Z','Y').to_euler(); c.clip_end=200
    bpy.context.scene.collection.objects.link(o); bpy.context.scene.camera=o; return o
def area(loc,size,power,color=(1,1,1),target=(0,0,0)):
    l=bpy.data.lights.new('l','AREA'); l.size=size; l.energy=power; l.color=color; o=bpy.data.objects.new('l',l); o.location=loc
    o.rotation_euler=(Vector(loc)-Vector(target)).to_track_quat('Z','Y').to_euler(); bpy.context.scene.collection.objects.link(o); return o
def lights():
    area((-5,-7,9),5,1500,(1,.98,.94)); area((9,-3,3),3,420,(.9,.95,1)); area((0,8,7),8,700)
def hexc(h):
    h=h.lstrip('#'); f=lambda v:(v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4)
    return tuple(f(int(h[i:i+2],16)/255) for i in(0,2,4))+(1,)
def mat(name,color,rough=.4,metal=0,coat=0,bump=.0,bscale=30,patch=None,stretch=None):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; b=nt.nodes.get('Principled BSDF')
    b.inputs['Base Color'].default_value=hexc(color); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.12
    tc=nt.nodes.new('ShaderNodeTexCoord'); mp=nt.nodes.new('ShaderNodeMapping'); nt.links.new(tc.outputs['Object'],mp.inputs[0])
    if stretch: mp.inputs['Scale'].default_value=stretch
    if bump:
        n=nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=bscale; n.inputs['Detail'].default_value=5
        nt.links.new(mp.outputs[0],n.inputs['Vector']); bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump; bp.inputs['Distance'].default_value=.02
        nt.links.new(n.outputs[0],bp.inputs['Height']); nt.links.new(bp.outputs[0],b.inputs['Normal'])
    if patch:
        n=nt.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=9; n.inputs['Detail'].default_value=8; nt.links.new(tc.outputs['Object'],n.inputs['Vector'])
        r=nt.nodes.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=.36; r.color_ramp.elements[1].position=.46
        r.color_ramp.elements[0].color=hexc(patch); r.color_ramp.elements[1].color=hexc(color)
        nt.links.new(n.outputs[0],r.inputs[0]); nt.links.new(r.outputs[0],b.inputs['Base Color'])
    return m
def prism(name,pts,depth,body,cut,cutset,bevel=.025):
    """pts CCW list (x,z); cutset: edge indices painted blue"""
    n=len(pts); v=[(x,-depth/2,z) for x,z in pts]+[(x,depth/2,z) for x,z in pts]
    f=[tuple(range(n)),tuple(range(2*n-1,n-1,-1))]+[(i,i+n,(i+1)%n+n,(i+1)%n) for i in range(n)]
    me=bpy.data.meshes.new(name); me.from_pydata(v,[],f); me.materials.append(body); me.materials.append(cut)
    import bmesh; bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free()
    for i in cutset: me.polygons[2+i].material_index=1
    o=bpy.data.objects.new(name,me); bpy.context.scene.collection.objects.link(o)
    b=o.modifiers.new('b','BEVEL'); b.width=bevel; b.segments=3; b.limit_method='ANGLE'; b.angle_limit=math.radians(35); b.harden_normals=False; b.material=-1
    return o
def pair(cut,L,H,depth,ma,mb,blue,bevel=.025,LB=None):
    """cut: polyline from bottom (z=-H/2) to top; A left, B right"""
    LB=LB or L; h=H/2
    A=[(-L,-h)]+list(cut)+[(-L,h)]; a=prism('A',A,depth,ma,blue,range(1,len(cut)),bevel)
    B=[(LB,h)]+list(reversed(cut))+[(LB,-h)]; b=prism('B',B,depth,mb,blue,range(1,len(cut)),bevel)
    return a,b
def render(p): bpy.context.scene.render.filepath=p; bpy.ops.render.render(write_still=True)
