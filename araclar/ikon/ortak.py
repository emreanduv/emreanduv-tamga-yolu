import bpy, bmesh, math, mathutils
from math import radians as R
def M(ad,renk,purz=.5,metal=0.,es=0.,ec=None):
    m=bpy.data.materials.new(ad); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*renk,1); b.inputs['Roughness'].default_value=purz; b.inputs['Metallic'].default_value=metal
    if es: b.inputs['Emission Color'].default_value=(*(ec or renk),1); b.inputs['Emission Strength'].default_value=es
    return m
def kaya_mat(ad,r1,r2,olcek=3.,bump=1.):
    m=M(ad,r1,.9); nt=m.node_tree; P=nt.nodes['Principled BSDF']
    nz=nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=olcek; nz.inputs['Detail'].default_value=10
    cr=nt.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].color=(*r1,1); cr.color_ramp.elements[1].color=(*r2,1)
    bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump
    nt.links.new(nz.outputs['Fac'],cr.inputs['Fac']); nt.links.new(cr.outputs['Color'],P.inputs['Base Color'])
    nt.links.new(nz.outputs['Fac'],bp.inputs['Height']); nt.links.new(bp.outputs['Normal'],P.inputs['Normal']); return m
def kaya(sc,loc,olc,mat,sub=5,guc=.35,tohum=1):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=sub,radius=1,location=loc); o=bpy.context.object; o.scale=olc
    tx=bpy.data.textures.new(f'k{tohum}','CLOUDS'); tx.noise_scale=.6; tx.noise_depth=4
    d=o.modifiers.new('d','DISPLACE'); d.texture=tx; d.strength=guc; o.data.materials.append(mat)
    bpy.ops.object.shade_smooth(); return o
def kamera(sc,loc,hedef,lens):
    bpy.ops.object.camera_add(location=loc); c=bpy.context.object; sc.camera=c; c.data.lens=lens
    c.rotation_euler=(mathutils.Vector(hedef)-mathutils.Vector(loc)).to_track_quat('-Z','Y').to_euler(); return c
def bitir(sc,out,res,smp):
    sc.render.engine='CYCLES'; sc.cycles.samples=smp; sc.cycles.use_denoising=True
    sc.render.resolution_x=sc.render.resolution_y=res; sc.view_settings.view_transform='AgX'
    try: sc.view_settings.look='AgX - Punchy'
    except Exception: pass
    sc.render.filepath=out; bpy.ops.render.render(write_still=True)
