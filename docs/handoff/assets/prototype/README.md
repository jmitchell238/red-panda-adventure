# Optional original art prototype

An initial static, toy-like low-poly red panda proxy created procedurally in Blender 4.3.2 for this handoff. It demonstrates a completely local, zero-paid-service modeling route.

- panda-proxy.blend: editable model source (joined static geometry).
- panda-proxy.glb: self-contained glTF 2.0 model, 2,600 triangles, 1 mesh primitive and 1 vertex-color material, 360,164 bytes.
- Generator: ../../tools/build_panda_proxy.py. Run in Blender background mode or adapt in Blender scripting workspace. No external models or textures were downloaded.

Vertex colors encode the original palette; this is not a UV-painted final animal. The overlapped primitive shape, visible seams, absence of textured atlas and rig are intentional prototype limitations. Not a finished character, no animation, not tested in Safari. Create a unified, refined mesh with UV/rig and in-place clips in Phase 2. Use this only as an early rendering/scale placeholder or reference. Inspect the forward orientation and adjust loader if needed. Blender emitted a missing optional Draco library warning but exported an uncompressed GLB; header/JSON, one embedded buffer, POSITION/COLOR_0 and triangle count independently checked. Full Khronos validator/browser/physical iPad tests still pending. A studio render was not completed; open the .blend or GLB to inspect the model visually.

Model and generator created specifically for James's project. No third-party asset claims.
