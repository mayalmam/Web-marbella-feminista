"""Static, editable frontal study traced against the approved web asset.
Run with Blender 4.3: blender -b --python modelar_frontal_referencia.py
The back is a support volume only; it has not been reconstructed or approved.
"""
import bpy, math, os, json
from mathutils import Vector
from pathlib import Path
ROOT=Path(__file__).resolve().parent
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
scene=bpy.context.scene
scene.render.engine='CYCLES';scene.cycles.samples=64;scene.cycles.use_denoising=False
scene.render.resolution_x=1600;scene.render.resolution_y=1000;scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG';scene.render.film_transparent=False
scene.view_settings.view_transform='Standard';scene.view_settings.look='Medium High Contrast';scene.view_settings.exposure=0;scene.view_settings.gamma=1
world=bpy.data.worlds.new('Estudio blanco');scene.world=world;world.use_nodes=True
world.node_tree.nodes['Background'].inputs['Color'].default_value=(.94,.94,.94,1);world.node_tree.nodes['Background'].inputs['Strength'].default_value=.30
nodes=world.node_tree.nodes;links=world.node_tree.links;ambient=nodes.get('Background');out=nodes.get('World Output');camera_bg=nodes.new('ShaderNodeBackground');camera_bg.inputs['Color'].default_value=(1,1,1,1);camera_bg.inputs['Strength'].default_value=1;ray=nodes.new('ShaderNodeLightPath');mix=nodes.new('ShaderNodeMixShader');links.new(ray.outputs['Is Camera Ray'],mix.inputs[0]);links.new(ambient.outputs[0],mix.inputs[1]);links.new(camera_bg.outputs[0],mix.inputs[2]);links.new(mix.outputs[0],out.inputs[0])
def material(name,color,roughness=.85):
 m=bpy.data.materials.new(name);m.diffuse_color=(*color,1);m.use_nodes=True
 p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*color,1);p.inputs['Roughness'].default_value=roughness;p.inputs['Specular IOR Level'].default_value=.18
 return m
clay=material('Arcilla neutra · SOLO forma',(.44,.44,.44));dark=material('Volumen bajo las hebras',(.27,.27,.27));white=material('Fondo',(.96,.96,.96));ink=material('Rótulos',(.065,.055,.075))
model=bpy.data.collections.new('FRONTAL · geometría guiada');scene.collection.children.link(model)
def move_to_model(o):
 for c in list(o.users_collection):c.objects.unlink(o)
 model.objects.link(o)
OFFSET=1.45
def xy(px,py):return ((px-406)/255,(411-py)/255)
contour_px=[(407,157),(365,162),(320,168),(276,185),(239,210),(209,245),(182,290),(162,340),(155,390),(162,440),(177,475),(177,520),(200,570),(235,611),(286,643),(345,657),(410,663),(473,654),(525,637),(570,607),(604,566),(626,519),(640,467),(649,411),(650,355),(634,306),(611,264),(578,228),(535,196),(493,176),(447,163)]
contour=sorted([(math.atan2(z,x)%(2*math.pi),math.hypot(x,z)) for x,z in map(lambda p:xy(*p),contour_px)])
def radius(a):
 a%=2*math.pi;pts=contour+[(contour[0][0]+2*math.pi,contour[0][1])]
 if a<pts[0][0]:a+=2*math.pi
 for (a0,r0),(a1,r1) in zip(pts,pts[1:]):
  if a0<=a<=a1:return r0+(r1-r0)*(a-a0)/(a1-a0)
 return 1
def depth(x,z,layer=0):
 r=radius(math.atan2(z,x));rho=min(.999,(x*x+z*z)/(r*r))
 angle=math.atan2(z+.035,x+.025);irregular=1+.13*math.sin(angle*3)+.065*math.sin(angle*5+.8)
 cavity=math.exp(-(((x+.025)/.19)**2+((z+.035)/.235)**2)/(irregular*irregular))
 return -.74*math.sqrt(max(0,1-rho))+.96*cavity-layer
# Support body follows the approved frontal contour and an off-centre cavity.
verts=[];faces=[];nu=128;nv=96
for i in range(nv+1):
 a=i/nv*math.pi
 for j in range(nu):
  b=j/nu*2*math.pi;r=math.sin(a)*radius(b)*.965;x=r*math.cos(b);z=r*math.sin(b)
  y=depth(x,z)+.032 if a<=math.pi/2 else -.74*math.cos(a)
  verts.append((x+OFFSET,y,z))
for i in range(nv):
 for j in range(nu):a=i*nu+j;b=i*nu+(j+1)%nu;faces.append((a,b,b+nu,a+nu))
mesh=bpy.data.meshes.new('Silhueta tomada de referencia');mesh.from_pydata(verts,[],faces);mesh.update();body=bpy.data.objects.new('Cuerpo de apoyo · espalda NO validada',mesh);model.objects.link(body);body.data.materials.append(dark)
for p in mesh.polygons:p.use_smooth=True
paths=[]
def cord(name,points,width=.014,layer=.015):
 curve=bpy.data.curves.new(name,'CURVE');curve.dimensions='3D';curve.resolution_u=18;curve.bevel_depth=width;curve.bevel_resolution=4;curve.use_fill_caps=True
 spline=curve.splines.new('BEZIER');spline.bezier_points.add(len(points)-1)
 for i,(p,(px,py)) in enumerate(zip(spline.bezier_points,points)):
  x,z=xy(px,py);r=radius(math.atan2(z,x));rho=math.hypot(x,z)
  if rho>r*.995:x*=r*.995/rho;z*=r*.995/rho
  fade=.10*(math.exp(-(i/max(1,len(points)-1)/.13)**2)+math.exp(-((1-i/max(1,len(points)-1))/.13)**2)) if not name.startswith('Imagen') and name[1:4]!=' · ' else 0
  p.co=(x+OFFSET,depth(x,z,layer)+fade,z);p.handle_left_type=p.handle_right_type='AUTO';p.radius=(1+.035*math.sin(i*2.7+len(paths)))*(min(1,i*.7,(len(points)-1-i)*.7) if name.startswith('Imagen') else 1)
 o=bpy.data.objects.new(name,curve);model.objects.link(o);o.data.materials.append(clay);paths.append({'name':name,'reference_pixels':points,'width':width,'layer':layer});return o
# Visible image ridge guides constrain the front; hidden winding is deliberately not invented.
guides=json.loads((ROOT/'ovillo-frontal-guias-imagen.json').read_text())['paths']
for i,g in enumerate(guides):cord(f'Imagen {i+1:03}',g['pixels'],max(.009,g['radius']),.035)
# The visually dominant individual cords are traced independently.
major=[
 ('A · diagonal dominante',[(188,535),(215,468),(283,383),(378,318),(471,284),(558,279),(615,296),(638,329)],.019,.090),
 ('B · vertical frontal',[(483,197),(508,259),(517,331),(514,412),(503,498),(477,571),(427,632),(383,645)],.018,.108),
 ('C · arco izquierdo',[(346,189),(307,253),(294,322),(295,405),(280,493),(237,564),(222,591)],.0175,.102),
 ('D · arco exterior derecho',[(433,173),(487,186),(537,223),(563,280),(576,345),(573,427),(550,499),(520,576),(476,631)],.017,.084),
 ('E · paso bajo el hueco',[(184,435),(226,481),(309,522),(404,539),(497,525),(570,493),(615,453)],.0175,.095),
 ('F · cruce superior',[(252,246),(296,224),(353,232),(415,265),(477,306),(535,349),(582,407)],.0155,.065),
 ('G · diagonal cercana',[(176,476),(213,426),(281,369),(365,325),(449,294),(532,284),(604,297)],.015,.075),
]
for name,points,width,layer in major:cord(name,points,width,layer)
# Reference photo is displayed untouched using UV coordinates on a comparison plane.
ref=bpy.data.images.load(str((ROOT/'ovillo-referencia-web.webp' if (ROOT/'ovillo-referencia-web.webp').exists() else ROOT.parents[1]/'assets/hilos/hilo-0e22f8e9cec604.webp')));ref.pack()
refmat=bpy.data.materials.new('Referencia original · sin retoques');refmat.use_nodes=True;nt=refmat.node_tree;nt.nodes.clear();out=nt.nodes.new('ShaderNodeOutputMaterial');em=nt.nodes.new('ShaderNodeEmission');tex=nt.nodes.new('ShaderNodeTexImage');tex.image=ref;nt.links.new(tex.outputs['Color'],em.inputs['Color']);nt.links.new(em.outputs[0],out.inputs['Surface'])
pm=bpy.data.meshes.new('Plano referencia');pm.from_pydata([(-2.55,.6,-1.1),(-.35,.6,-1.1),(-.35,.6,1.1),(-2.55,.6,1.1)],[],[(0,1,2,3)]);pm.uv_layers.new()
uvs=[(126/1536,1-691/1536),(686/1536,1-691/1536),(686/1536,1-131/1536),(126/1536,1-131/1536)]
for loop,uv in zip(pm.uv_layers.active.data,uvs):loop.uv=uv
po=bpy.data.objects.new('Referencia aprobada · frontal de la web',pm);scene.collection.objects.link(po);po.data.materials.append(refmat)
def label(text,x,z,size):
 c=bpy.data.curves.new(text,'FONT');c.body=text;c.align_x='CENTER';c.size=size;c.extrude=0;o=bpy.data.objects.new(text,c);scene.collection.objects.link(o);o.location=(x,-1.2,z);o.rotation_euler=(math.pi/2,0,0);o.data.materials.append(ink)
label('Referencia aprobada',-1.45,1.30,.16);label('Trazado frontal sobre volumen',1.45,1.30,.16)
label('Misma imagen de la portada',-1.45,-1.42,.09);label('Sin fibras ni material final',1.45,-1.42,.09)
label('MARBELLA DIVERSA · Comparación de silueta, hueco y hebras principales',0,1.69,.105)
def light(name,location,power,size):
 bpy.ops.object.light_add(type='AREA',location=location);o=bpy.context.object;o.name=name;o.data.energy=power;o.data.shape='DISK';o.data.size=size;o.rotation_euler=(Vector((OFFSET,0,0))-o.location).to_track_quat('-Z','Y').to_euler()
light('Luz de estudio suave',(OFFSET-2,-3,4),330,4);light('Relleno',(OFFSET+2,-1,2),90,3)
bpy.ops.object.camera_add(location=(0,-8,.12));cam=bpy.context.object;cam.rotation_euler=(Vector((0,0,.12))-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=6.0;scene.camera=cam
scene.render.filepath=str(ROOT/'ovillo-frontal-comparacion.png')
(ROOT/'ovillo-frontal-trazado.json').write_text(json.dumps({'reference':'assets/hilos/hilo-0e22f8e9cec604.webp','reference_crop':[126,131,560,560],'origin_pixels':[406,411],'scale_pixels_per_unit':255,'contour':contour_px,'paths':paths,'status':'Estudio frontal, no modelo completo ni acabado aprobado'},ensure_ascii=False,indent=2))
bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/'ovillo-frontal-guiado.blend'),compress=True)
bpy.ops.render.render(write_still=True)
print('FRONTAL_STUDY_SAVED',len(paths),'editable cords')
