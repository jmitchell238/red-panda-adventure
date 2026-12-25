# 06 | Research sources and limits
Checked 24 December 2026. Documentation changes; confirm exact selected software versions and installed hardware before implementation.

- [Apple first-gen iPad Pro specs](https://support.apple.com/en-ae/112024): A9X and original screen specifications.
- [Apple iPadOS 16 compatibility](https://support.apple.com/en-is/103267): first-generation 12.9-inch Pro supported.
- [Safari 15 release notes](https://developer.apple.com/documentation/safari-release-notes/safari-15-release-notes): WebGL2 introduced on iPadOS 15, on Metal. Browser support is not benchmark evidence.
- [Three.js WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer): uses WebGL2. [GLTFLoader](https://threejs.org/docs/pages/GLTFLoader.html) and [AnimationMixer](https://threejs.org/docs/pages/AnimationMixer.html): check exact release docs when pinned.
- [PlayCanvas browser support](https://developer.playcanvas.com/user-manual/engine/supported-browsers/): WebGL2 and supported JS target, mobile Safari/iPadOS requirements.
- [Godot stable web export](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html): GDScript/Compatibility, single-thread option from 4.3, C# web limitations, browser caveats.
- [Unity 6 web browser support](https://docs.unity3d.com/6000.0/Documentation/Manual/webgl-browsercompatibility.html): mobile Safari support under listed conditions. No comparative benchmark run.
- [Vite build target docs](https://vite.dev/config/build-options): explicit compatibility target; baseline changes across versions.
- [Blender glTF export manual](https://docs.blender.org/manual/en/latest/addons/scene_gltf2.html): meshes, textures, action/skin export; exporter options vary by version.
- [Blockbench](https://blockbench.net/) and [export guide](https://blockbench.net/wiki/guides/export-formats/): free model/UV/animation editor, glTF export.
- [glTF Transform CLI](https://gltf-transform.dev/cli): inspect and optimize, resize textures, targeted compression.
- [Khronos glTF Validator](https://github.com/KhronosGroup/glTF-Validator): validate exported files.
- [Kenney assets](https://kenney.nl/assets), [Quaternius](https://quaternius.com/), [Poly Pizza](https://poly.pizza/): source candidates only; license check each specific asset. Kenney site could not be opened by the search tool during check; existing Cozy Racers README records Kenney Racing Pack as CC0. Poly Pizza contains mixed licensing.
- [Beads canonical CLI create graph](https://github.com/gastownhall/beads/blob/main/docs/cli-reference/create.md) and [quickstart](https://github.com/gastownhall/beads/blob/main/docs/getting-started/quickstart.md): current graph schema, dependency direction.
- [Arcade Hub README](https://github.com/jmitchell238/arcade-hub/blob/main/README.md), [development guide](https://github.com/jmitchell238/arcade-hub/blob/main/docs/DEVELOPMENT.md), [Cozy Racers README](https://github.com/jmitchell238/cozy-racers/blob/main/README.md): observed existing hosting, catalog, version test, child-friendly game approach.

The proposed story, asset budgets, performance targets, scope and schedule are recommendations, not measured results or final choices. No assets downloaded from third-party sites. No name clearance or legal review performed.
