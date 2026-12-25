"""Original low-poly static art proxy for feasibility testing, not final production model.
Run Blender 4.3+ in background: blender -b --python tools/build_panda_proxy.py
Output next to source package in assets/prototype. Does not touch other project files.
"""
import bpy
from pathlib import Path
from mathutils import Vector
import math

out = Path(__file__).resolve().parents[1] / "assets" / "prototype"
out.mkdir(parents=True, exist_ok=True)
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)

palette = {
    'rust': (0.68, 0.19, 0.07, 1),
    'light_rust': (0.83, 0.34, 0.15, 1),
    'cream': (0.95, 0.79, 0.59, 1),
    'dark': (0.085, 0.045, 0.055, 1),
    'ink': (0.015, 0.012, 0.015, 1),
    'pink': (0.62, 0.25, 0.22, 1),
}
mat = bpy.data.materials.new("Panda palette (vertex colors)")
mat.use_nodes = True
nodes = mat.node_tree.nodes
bsdf = nodes.get("Principled BSDF")
bsdf.inputs["Roughness"].default_value = 0.93
bsdf.inputs["Metallic"].default_value = 0
v = nodes.new("ShaderNodeVertexColor")
v.layer_name = "Color"
mat.node_tree.links.new(v.outputs["Color"], bsdf.inputs["Base Color"])

parts=[]
def ellipsoid(name, pos, scale, col, subdivisions=2, axis=None):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=subdivisions, radius=1, location=pos)
    obj=bpy.context.object
    obj.name=name
    obj.scale=scale
    if axis:
        obj.rotation_euler=Vector(axis).to_track_quat('Z','Y').to_euler()
    bpy.ops.object.transform_apply(location=False,rotation=True,scale=True)
    CA=obj.data.color_attributes.new(name="Color", type="FLOAT_COLOR", domain="CORNER")
    for datum in CA.data: datum.color=palette[col]
    obj.data.materials.append(mat)
    parts.append(obj)
    return obj

# Local world: forward -Y, up +Z. Toy proportions, feet touch ground.
ellipsoid("Torso", (0,0.09,0.45),(.29,.49,.30),'rust')
ellipsoid("Chest",(0,-.25,.48),(.27,.26,.28),'light_rust')
ellipsoid("Head",(0,-.43,.69),(.34,.28,.29),'rust')
ellipsoid("Jaw",(0,-.57,.54),(.24,.21,.15),'cream')
ellipsoid("Muzzle",(0,-.69,.61),(.18,.12,.115),'cream')
ellipsoid("Nose",(0,-.786,.66),(.076,.047,.045),'ink')
# Broad white cheek masks, eye brows, eyes.
for s in (-1,1):
    ellipsoid("Cheek"+str(s),(s*.21,-.624,.635),(.126,.068,.13),'cream')
    ellipsoid("Brow"+str(s),(s*.165,-.621,.81),(.095,.035,.041),'cream')
    ellipsoid("Eye"+str(s),(s*.157,-.67,.737),(.046,.028,.052),'ink')
    ellipsoid("Eye glint"+str(s),(s*.150,-.695,.755),(.012,.009,.012),'cream',1)
    ellipsoid("Ear"+str(s),(s*.235,-.39,.91),(.133,.081,.145),'cream')
    ellipsoid("Ear inner"+str(s),(s*.235,-.458,.935),(.076,.026,.086),'pink')
    for j,y in enumerate((-.17,.36)):
        ellipsoid("Leg"+str(s)+str(j),(s*.19,y,.24),(.113,.125,.23),'dark')
        ellipsoid("Paw"+str(s)+str(j),(s*.19,y-.04,.072),(.125,.15,.08),'dark')
# Fluffy tapered tail with color rings, overlapping low-poly pieces.
tail_centers=[(0,.46,.47),(0,.60,.48),(.03,.75,.51),(.09,.89,.56),(.17,1.02,.61),(.27,1.13,.64),(.38,1.22,.65),(.46,1.28,.63)]
for i,pos in enumerate(tail_centers):
    if i < len(tail_centers)-1: axis=Vector(tail_centers[i+1])-Vector(pos)
    else: axis=Vector(pos)-Vector(tail_centers[i-1])
    r=.185-i*.010
    col='light_rust' if i%2==0 else 'rust'
    if i==len(tail_centers)-1: col='dark'
    ellipsoid("Tail ring "+str(i),pos,(r,r,.135),col,2,axis)

bpy.ops.object.select_all(action='DESELECT')
for obj in parts: obj.select_set(True)
bpy.context.view_layer.objects.active=parts[0]
bpy.ops.object.join()
panda=bpy.context.object
panda.name="Red Panda - static art proxy"
bpy.context.scene.cursor.location=(0,0,0)
bpy.ops.object.origin_set(type='ORIGIN_CURSOR')
panda.data.calc_loop_triangles()
print("PROXY_TRIANGLES",len(panda.data.loop_triangles))
print("PROXY_VERTICES",len(panda.data.vertices))
# No animation or rig: gameplay can load it as a static placeholder. Source remains editable.
bpy.ops.wm.save_as_mainfile(filepath=str(out/"panda-proxy.blend"))
bpy.ops.export_scene.gltf(filepath=str(out/"panda-proxy.glb"), export_format='GLB', use_selection=True, export_animations=False)
print("PROXY_GLB", (out/"panda-proxy.glb").stat().st_size)
