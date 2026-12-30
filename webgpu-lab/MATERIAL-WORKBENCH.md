# Material Workbench

Open the standalone viewer's red **i** panel and choose **MATERIAL WORKBENCH**.
Click a visible model surface to select its glTF material. Material edits affect
every primitive sharing that material. The WATER preview targets the clicked
mesh only. Embedded viewers never load the
Workbench. The built-in demos allow the complete editing preview but keep
**FILE → SAVE GLB** disabled.

Exporter-created files can set
`asset.extras.dropView.materialWorkbench.policy` to `disabled`. The Workbench
then shows a view-only message and does not permit editing. An explicit
`enabled` value, a missing policy or an unknown future value remains editable
for compatibility with older and third-party GLBs. Only a user-opened file can
be saved; demos, embeds and comparison fixtures cannot.

Selecting a surface also imports its original base-color, normal, metallic/roughness,
occlusion and emissive maps into the list and sphere. Embedded JPEG/PNG bytes are
retained; decoded image formats are converted to PNG when possible. Original maps
keep their own UV channel, wrapping and `KHR_texture_transform` on APPLY and export.
Texture-size changes scale that original mapping relative to the neutral 2.0 setting;
it is not a measurement of the source UVs in metres. CLEAR MAPS removes them from
the staging area, APPLY removes them from the model, and UNDO/RESET can restore them.

Drop JPEG/PNG maps onto the panel or choose files, individually or as a set.
The box lists each filename beside its editable map type: COLOR, NORMAL · GL,
NORMAL · DX, ARM / ORM, ROUGHNESS, METALNESS or AO. Existing GLB emissive maps
remain listed as EMISSIVE. Common filename
tokens include `color`/`diff`/`albedo`/`basecolor`, `rough`/`roughness`,
`nor_gl`/`normalgl`/`normal`, `nor_dx`/`normaldx`, `arm`/`orm`, and
`ao`/`ambientocclusion`/`occlusion`. Unrecognized JPEG/PNG files remain in the box
with CHOOSE MAP TYPE; they are not applied until assigned. Other file formats
are rejected with a message. Generic normal names are treated as OpenGL.
NORMAL · DX converts the green channel for preview and GLB export, without
altering the uploaded file or applying the conversion twice. Selecting a type
manually overrides filename recognition; a displaced map remains unassigned.
Adding another file replaces only its map type (GL and DX share one normal slot).
If both a standalone roughness map and an ARM map are supplied, ARM takes
precedence. Uploaded ARM/ORM red becomes AO unless a separate AO map is present.
Original GLB metallic-roughness images are not assumed to contain AO in red.
Uploaded maps
appear immediately on the small material sphere, before APPLY changes the
selected model material. The sphere uses the viewer's Three.js renderer backend
using WebGPU, including when no maps are selected. Drag it or use the arrow
keys while it is focused to rotate it independently of the model. Color,
roughness, material type and texture controls update it immediately. It renders
on demand under fixed studio lighting; sphere UVs approximate a two-metre sample
and do not use the model's box projection. The maps
are used in **SURFACE** and **LACQUERED** modes. Both modes also allow the
native **COLOR** picker: without an uploaded color map it makes a solid base
color; with one, it tints the map (white is neutral). **LACQUERED** adds a
clear coat over either base. **POLISHED METAL** remains solid-colored and
ignores uploaded maps. **GLASS** is available for every material, regardless of
the source application. Selecting it clears staged maps and sets white color,
0.98 transmission and 0.03 roughness. APPLY creates a new physical material with
IOR 1.5, zero metalness, no volume, emission or inherited shading/maps, and the
thin-glass marker understood by the viewer and Cycles. Tint, physical transmission
(TRANSPARENCY) and roughness remain adjustable. Every glass material can also be
converted to SURFACE, POLISHED METAL or LACQUERED; transmission and volume are
removed. UNDO/RESET restore previous/original materials. TEXTURE SIZE sets the repeat width in metres
(0.1–20 m, initially 2 m). Rotation and X/Y shift apply to uploaded maps as
one aligned set. Click
**APPLY** for a live preview in ORIGINAL mode, then **FILE → SAVE GLB** to download
`*_pbr.glb`. The Workbench itself offers APPLY, UNDO and RESET; saving is in the FILE popup beneath its button.

## Experimental WATER preview

Click a flat horizontal, slanted or vertical face and select **WATER → APPLY**.
The preview uses the connected coplanar triangles in the clicked mesh, including
triangles with coincident edges split by UV seams. Its boundary is inset by
up to 1.5 mm. If the selected patch belongs to a closed shell within the same
mesh, the rest of that shell is hidden in the raster preview. Disconnected
geometry is preserved. Curved neighboring triangles trigger a warning and the
preview stays on the planar patch. Tilted surfaces flow downhill.
Click a different face and apply WATER to move the effect there. **USE UPWARD
WATER FACE** offers the nearest upward face on materials whose name starts
with `WATER`. One surface is active at a time. **UNDO** reverses the last
Workbench action and **REMOVE WATER** restores the original appearance.
WATER appears in raster ORIGINAL with SECTION off. GLB copies and `.dvrender`
snapshots retain the selected node name and model-space plane as GLB metadata.
On reopening, the Workbench rematches the selection and reports missing geometry.
Other renderers, including Cycles, use the authored geometry and material.

## Experimental GRASS preview

Click a lawn surface, select **GRASS**, set **DENSITY** (0×–10×, default 1×), **WIDTH**
(25–200%) and **HEIGHT** (1–18 cm nominal), then click **APPLY**. The preview
applies to every mesh sharing the selected GLB material. Only upward-facing
triangles grow short 3D blades. DENSITY controls both the lawn-wide blade count
and the extra blades near the camera. The lawn-wide layer uses four times the
original tuft count at each slider value. The extra blades and their local sun
shadows fade out by 4.4 m. The blades sway gently in world space with their
roots anchored. A density of zero shows the textured ground alone.
**REMOVE GRASS** acts on the shared material, and **UNDO** restores the last
Workbench action. WATER takes precedence on its selected mesh. GRASS appears
in raster ORIGINAL with SECTION off and lasts for the session. Path tracing,
GLB and `.dvrender` export use the underlying material. See the [rendering
details](../docs/RENDERING.md#experimental-grass-preview).

## Texture mapping and exports

After CLEAR MAPS, newly uploaded maps use real-world metre mapping instead of scaling the exporter's
original UVs. The preview projects from mesh positions and
normals into a separate UV set. GLB export appends those coordinates as
`TEXCOORD_1`, and the replacement maps read them. Maps added to an original
texture set instead use that set’s existing UV basis. The original
`TEXCOORD_0` and source geometry bytes stay intact. This is a box projection:
curved surfaces can show seams where the projection axis changes. Meshes that
already have `TEXCOORD_1` are refused, to avoid overwriting their existing
maps. The WebGPU path tracer samples the selected UV channel directly.

To use a different package on the next surface, click **CLEAR MAPS**, then
choose or drop the new files. This clears only the pending map selection;
the small preview sphere returns to the selected solid color. Materials already applied to the
model remain in the preview and saved edits.
**UNDO** reverses the most recent APPLY or RESET MATERIAL action. **RESET
MATERIAL** restores only the currently selected material to the source GLB
appearance; all other edited materials remain in place. Reload the page to
discard the whole editing session.

The original file is never modified. The downloaded GLB is based on the
original JSON and binary geometry, not a Three.js scene re-export, so scene
metadata and custom extensions survive. Edits are written to both the default
material and its debug Maxon variant (when present); the PBR appearance is
therefore visible in either viewer after saving. Uploaded map transforms are
stored with `KHR_texture_transform`, and LACQUERED uses
`KHR_materials_clearcoat`. GLASS replaces the material's shading with clean
`KHR_materials_transmission` and `KHR_materials_ior` records in the downloaded copy.

This deliberately small first version does not repair source UV coordinates, perform
displacement/subdivision, edit non-clear transparent materials, or show changes in the active
progressive path-tracing session. Leave PATH TRACER before applying edits.

Architecture, scene exchange and current verification are documented in
[ARCHITECTURE](../docs/ARCHITECTURE.md), [IMPORT_EXPORT](../docs/IMPORT_EXPORT.md)
and [STATUS](../docs/STATUS.md). This file remains the detailed editing specification.
