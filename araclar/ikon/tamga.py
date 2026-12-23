# Tamga Yolu uygulama simgesi (G153): ay ışığında bozkırda taş yazıt, üstünde altın tamga. python3 araclar/ikon/tamga.py -- cikti.png 1024 80 (pip bpy; ortak.py aynı klasörde).
import bpy, bmesh, math, sys, mathutils
sys.path.insert(0,__import__('os').path.dirname(__file__)); from ortak import *
A=sys.argv[sys.argv.index('--')+1:]; OUT,RES,SMP=A[0],int(A[1]),int(A[2])
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
# gece göğü: yıldızlar
sc.world=bpy.data.worlds.new('g'); sc.world.use_nodes=True; wn=sc.world.node_tree; bg=wn.nodes['Background']
tc=wn.nodes.new('ShaderNodeTexCoord'); vo=wn.nodes.new('ShaderNodeTexVoronoi'); vo.inputs['Scale'].default_value=140; vo.feature='DISTANCE_TO_EDGE' if False else 'F1'
cr=wn.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].position=0.0; cr.color_ramp.elements[0].color=(1,1,1,1); cr.color_ramp.elements[1].position=0.035; cr.color_ramp.elements[1].color=(0,0,0,1)
gr=wn.nodes.new('ShaderNodeTexGradient'); mp=wn.nodes.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value=(0,R(-90),0)
cg=wn.nodes.new('ShaderNodeValToRGB'); cg.color_ramp.elements[0].color=(0.035,0.05,0.10,1); cg.color_ramp.elements[1].color=(0.002,0.004,0.015,1)
ad=wn.nodes.new('ShaderNodeMix'); ad.data_type='RGBA'; ad.blend_type='ADD'; ad.inputs[0].default_value=1
L=wn.links; L.new(tc.outputs['Generated'],mp.inputs['Vector']); L.new(mp.outputs['Vector'],gr.inputs['Vector']); L.new(gr.outputs['Fac'],cg.inputs['Fac'])
L.new(tc.outputs['Window'],vo.inputs['Vector']) if False else None; L.new(vo.outputs['Distance'],cr.inputs['Fac'])
L.new(cg.outputs['Color'],ad.inputs[6]); L.new(cr.outputs['Color'],ad.inputs[7]); L.new(ad.outputs[2],bg.inputs['Color']); bg.inputs['Strength'].default_value=1.0
# dolunay
ay=M('ay',(0.9,0.88,0.82),.9,es=6.0,ec=(1.0,0.96,0.86)); nt=ay.node_tree; nz=nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=4
cr2=nt.nodes.new('ShaderNodeValToRGB'); cr2.color_ramp.elements[0].color=(0.55,0.53,0.50,1); cr2.color_ramp.elements[1].color=(1.0,0.97,0.9,1)
nt.links.new(nz.outputs['Fac'],cr2.inputs['Fac']); nt.links.new(cr2.outputs['Color'],nt.nodes['Principled BSDF'].inputs['Emission Color'])
bpy.ops.mesh.primitive_uv_sphere_add(radius=11,location=(34,150,64)); bpy.context.object.data.materials.append(ay)
# uzak dağlar (ay ışığında mavi gri)
dag=kaya_mat('dag',(0.03,0.04,0.07),(0.07,0.09,0.13),1.2,.6)
for i,(x,y,sx,sz) in enumerate([(-60,170,70,22),(40,190,90,30),(110,160,50,18),(-130,150,60,14)]): kaya(sc,(x,y,-4),(sx,25,sz),dag,6,3,i)
# taş yazıt (balbal/bengü taş): yuvarlak tepeli, kaba granit
kt=kaya_mat('kaya',(0.10,0.10,0.09),(0.36,0.34,0.30),9.0,2.2)
bm=bmesh.new(); W,D,H=1.0,0.32,2.6
prof=[(-W/2,0)]+[(-W/2*math.cos(a_),H-W/2+W/2*math.sin(a_)) for a_ in [math.pi-i*math.pi/16 for i in range(17)]][::-1]
prof=[(-W/2,0)]+[(W/2*math.cos(math.pi-i*math.pi/16),H-W/2+W/2*math.sin(math.pi-i*math.pi/16)) for i in range(17)]+[(W/2,0)]
vs=[bm.verts.new((x,0,z)) for x,z in prof]; f=bm.faces.new(vs)
ex=bmesh.ops.extrude_face_region(bm,geom=[f]); bmesh.ops.translate(bm,verts=[v for v in ex['geom'] if isinstance(v,bmesh.types.BMVert)],vec=(0,D,0))
me=bpy.data.meshes.new('tas'); bm.to_mesh(me); tas=bpy.data.objects.new('tas',me); sc.collection.objects.link(tas); me.materials.append(kt)
tas.location=(0,0,-0.05)
bv=tas.modifiers.new('b','BEVEL'); bv.width=.06; bv.segments=4
sb=tas.modifiers.new('s','SUBSURF'); sb.levels=2; sb.render_levels=3; sb.subdivision_type='SIMPLE'
tx=bpy.data.textures.new('tt','CLOUDS'); tx.noise_scale=.18; tx.noise_depth=6
dp=tas.modifiers.new('d','DISPLACE'); dp.texture=tx; dp.strength=.09
# zemin: bozkır çimeni ve taşlar
bpy.ops.mesh.primitive_plane_add(size=400,location=(0,0,-0.05)); g=bpy.context.object; g.data.materials.append(kaya_mat('bozkir',(0.012,0.016,0.010),(0.05,0.055,0.03),40.0,0.8))
for i,(x,y,s_) in enumerate([(-1.6,-0.6,.35),(1.4,-0.9,.25),(-0.9,-1.4,.18),(2.4,0.8,.45)]): kaya(sc,(x,y,0),(s_,s_*.8,s_*.6),kt,4,.15,20+i)
# altın tamga: taşın yüzüne oyulmuş (kare içinde çapraz)
alt=M('altin',(1.0,0.72,0.25),.25,1.0,es=6.0,ec=(1.0,0.6,0.16))
cx,cz,s=0.0,1.45,0.27; yy=-0.035
def cubuk(x0,z0,x1,z1,w=.055):
    L_=math.hypot(x1-x0,z1-z0); bpy.ops.mesh.primitive_cube_add(size=1,location=((x0+x1)/2,yy,(z0+z1)/2)); o=bpy.context.object
    o.scale=(L_+w,0.03,w); o.rotation_euler=(0,-math.atan2(z1-z0,x1-x0),0); o.data.materials.append(alt)
k=[(cx-s,cz-s),(cx+s,cz-s),(cx+s,cz+s),(cx-s,cz+s)]
for i in range(4): cubuk(*k[i],*k[(i+1)%4])
cubuk(*k[0],*k[2]); cubuk(*k[1],*k[3])
bpy.ops.object.light_add(type='POINT',location=(cx,-0.45,cz)); l=bpy.context.object; l.data.energy=25; l.data.color=(1,.62,.28); l.data.shadow_soft_size=.3
# ay ışığı (arkadan, kurdun kenarını parlatır) + soğuk dolgu
bpy.ops.object.light_add(type='SUN',location=(0,0,10)); s_=bpy.context.object; s_.data.energy=1.6; s_.data.color=(0.7,0.8,1.0)
s_.rotation_euler=(mathutils.Vector((0.15,-1,-0.35))).to_track_quat('-Z','Y').to_euler()
bpy.ops.object.light_add(type='AREA',location=(3,-8,3)); a_=bpy.context.object; a_.data.energy=300; a_.data.size=6; a_.data.color=(0.5,0.6,1.0)
a_.rotation_euler=(mathutils.Vector((0,0,0.5))-a_.location).to_track_quat('-Z','Y').to_euler()
kamera(sc,(0.6,-3.9,0.40),(0.30,0,1.62),34)
bitir(sc,OUT,RES,SMP)
