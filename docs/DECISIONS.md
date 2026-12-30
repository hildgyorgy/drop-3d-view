# Decisions and useful lessons

Reconciled 2026-12-04 from current source, existing documentation and explicit product decisions. This is a decision record, not a transcript or implementation backlog. Revisit conditions are triggers to investigate, not automatic permission to change behavior.

## Browser viewer and native final renderer

**Problem:** long unattended browser renders, queues and browser download/device limits made a render station cumbersome. **Decision:** retain one-click in-app path tracing and scene save/open, but move final/batch rendering to the separate native Cycles companion. The old iframe/IndexedDB browser render queue was removed. The current IndexedDB backend handoff is unrelated and must stay. Reconsider additional browser automation only for a specific user need and measured benefit.

## Adopt WebGPU as the sole renderer

**2026-12-21.** The user selected a single WebGPU viewer on Three.js r188. Normal URLs use built-in settings. The debug flag keeps the kernel picker and tuning. Three.js's native WebGPU backend starts directly, with an explicit startup error when unavailable. The legacy renderer, tracer and build graph were removed.

The r188 release removed WebGL Water2 and changed WebGPU Water2Mesh. Use the current add-on with the viewer's connected-plane selection and depth-weighted refraction. Keep Safari's established Megakernel default and carry debug experiments forward independently of the migration. See [release notes](https://github.com/mrdoob/three.js/releases/tag/r188).

**2026-12-25.** Keep transmitted glass shadows and layered glass enabled in public raster ORIGINAL because architectural models often contain tinted and overlapping panes. Keep the existing ARCH GLASS bypass enabled in the public tracer for exporter-marked clear glazing. All three debug switches start off for comparison. The raster implementation uses the r188 transmitted shadow map and refreshes the stock transmission sampler between glass draws. Copy and mipmap costs grow with draw count and viewport size.

## Sun study

**2026-12-30.** Use the live GeoNames search service for worldwide place names, including subdivisions such as Adyliget. The static viewer sends a query only when the user explicitly searches or requests the next page. Use the application's public GeoNames Web Services username and retain manual coordinates and UTC offset when the service is unavailable.

The study uses a nonmodal panel and draws the dome in world space with the model camera. Rotating the rim applies the same north offset to the arrow, sun paths and the temporary raster light override.

## Ground level

**2026-12-30.** Adjust the viewer datum using a WebGPU clipping group and the shadow catcher height. Translating the world or model would move the authored geometry relative to cameras and exports. Keep the datum in the raster session. Render packages keep their full-model contract, with a matching default-ground thumbnail. The local path tracer needs a reset because its scene builder does not consume raster clipping groups.

## Native extension connection

**Problem:** direct HTTPS-page → HTTP-loopback access is browser/permission dependent; asking architects to manage a separate server is poor UX. **Decision:** detect the companion extension and use Native Messaging with explicit native approval. The native relay may use its own loopback HTTP service; the web page does not. SAVE A RENDER SCENE remains the file-based alternative. Do not revive the retired direct HTTP selector from historical documentation.

**Lesson (Safari, 2026-11-12):** connection tests succeeded while fast chunk submission failed with `native_unavailable` / `SFErrorDomain error 3`. An 80 ms chunk cadence allowed the same scene to reach Blender 5.3.0. Preserve pacing and acknowledged/digested chunks; do not conclude Blender is broken from a send-stage failure. Native status polling must not overwrite the actual submission error. This is observed behavior, not a universal documented Safari rate-limit constant.

## Flattened scene packages

**Problem:** embedding original plus resolved GLBs and edit history complicated an early, single-user format. **Decision:** `.dvrender` v1 carries one current materialized GLB, optional HDRI and scene/render metadata. No lossless-editing promise or legacy experimental layout support. The original source can be exported again from the authoring application. Revisit only if a real editing/archive workflow requires more than a snapshot.

## GLB patching, metadata and owner intent

**Problem:** whole-scene re-export can discard application metadata/extensions and change geometry. **Decision:** patch material/image records and append UVs in the original GLB. Keep baseline bytes, reference-count/ownership discipline and conservative resource pruning. The Workbench policy is a viewer-level statement of owner intent, not file encryption or DRM. The viewer stays useful for non-Archicad GLBs.

## Clean glass conversion

**Problem:** third-party exports may lack physical glass or carry unwanted glass settings. **Decision:** every material can become GLASS or become opaque again. GLASS clears inherited shading/maps and starts from the exporter's thin physical-glass profile. Do not preserve incompatible material state under a renamed checkbox. Keep alpha coverage distinct from transmission; never fix physical window shadows by silently converting all glass to alpha blending.

## Texture packages and meter UVs

**Problem:** loose JPG/PNG files do not provide a reliable material-slot declaration. **Decision:** recognize common filename tokens, expose editable type selectors and retain unknown images for assignment. DX normal conversion and ARM AO extraction happen for rendering/export while raw inputs remain available for undo/handoff.

**Problem:** new world-size texture mapping must not destroy authored UVs. **Decision:** keep source UV0 and append a separate meter-projected UV1. Box-projection seams on curved surfaces and occupied/incompatible UV1 cases are explicit limitations. Both raster and path tracing use the selected UV channel. Anti-tiling and broader mapping changes are deferred.

## Keep animated pool water a surface preview

WATER uses the connected planar patch under the clicked face with Three.js r188 Water2Mesh. Matching world positions across UV seams preserves the selected patch in grouped exports. Earlier whole-shell rendering let bottom and side faces compete with pool walls and floors during orbit. The raster pass hides the rest of the closed water shell and preserves disconnected parts and source geometry. Saved GLBs restore the preview using model-space plane metadata. Keep one active surface per model, as agreed on 2026-12-06. Applying WATER to another patch moves the preview there.

Lengthening the ripple tile from two to eight metres reduced obvious repeats, but regular bright bands remained visible across a single pool. Vary crest direction and strength within the tile during texture generation to soften those bands on both renderers. The user accepted the result on 2026-12-06. See [rendering](RENDERING.md#experimental-water-preview) for the current implementation.

## Give presentation grass colour variation and geometry

GRASS uses broad procedural ground colour and instanced short blades to add depth. The user accepted the shared-material preview with independent density, width and height controls on 2026-12-06. The per-material cap on the reference tuft count keeps the number of instances bounded on large lawns. On 2026-12-30, the blades were narrowed and their contrast reduced. A filtered, metre-scaled detail texture gives large lawns surface texture even where the cap limits geometry density. The preview is session-only.

Ground-level views exposed the sparse distribution from a material-wide cap. Camera-local tiles supplement it so the instance budget follows the foreground. The nearby grass uses a separate, tightly framed depth map because millimetre-wide blades have insufficient coverage in the building-scale map. Caching this map across uninterrupted camera movement also avoids repeating the main building and transmitted-glass shadow passes when a grass tile changes.

The lawn-wide tuft count is quadrupled at every DENSITY setting because the user wanted coverage even beyond the 4.4 m foreground transition. The slider starts at 1× and scales the near layer at its established rate. Visible blades and shadow casters share the world-space deformation, with a slower refresh for wind-only shadow updates so a light breeze does not trigger a depth pass every frame.

## Deliberate UI ownership

FILE owns GLB import/save and opens beneath its button. Optional Workbench, tape and Blender tools live under i. Render scenes belong to the Blender panel's IMPORT / EXPORT tab; native connection/job controls belong to RENDER. Hide only that tab on phones/tablets, not on narrow desktop windows. Keep panels nonmodal, concise and consistent; preserving easy live presentation is the design goal.

## Adaptive labels and filtered-canvas layering

**Problem:** a fixed/z-indexed or transformed UI isolates difference blending. **Decision:** release those stacking contexts after model load and sample labels on Safari where necessary. **Lesson (2026-11-28):** non-neutral CSS contrast on a late-appended WebGPU canvas created a new stacking context above the UI. Mount that canvas before `#viewerUI`; increasing arbitrary UI z-index would sacrifice the intended adaptive behavior. Recheck popup clicks after graphics/layout changes.

## Extra shadow contrast is a preview choice

The first GROUND SHADOW control affected only the empty floor and missed the architectural need. **Decision (2026-11-29):** one SHADOW STRENGTH control covers model-received and ground shadows. 100% is unchanged; >100% is explicitly artistic, shadow-mask-based darkening, not a new physical lighting solution. Keep it out of material/scene exports and preserve the original sun/HDRI strength.

## Glass lighting experiments remain separate

GLASS LIGHT's emissive windows could glow white and converge noisily. It remains hidden/off. ARCH GLASS uses a WebGPU shadow-ray bypass to approximate clear architectural glazing. WINDOW LIGHTS is an explicit area-light approximation from exporter metadata. Retire a workaround only after verifying the replacement on the pinned/proposed engine and representative scenes.

## WebGPU glass clarity

On 2026-12-05, with Three.js r187 and tracer 0.0.30, raising the general bounce limit from 6 to 12 resolved the abrupt darkening behind overlapping glass in the user's scene. Disabling glossy filtering at the authored roughness of 0.03 brought no visible sharpening. Zero roughness restored clarity, including after the filter returned to 0.35. After trying intermediate values, the user chose roughness 0.01 and glossy filtering 0.35 for the WebGPU tracer. Apply the roughness during capture of exporter-marked clear-glass materials. The live GLASS BLUR control serves the raster preview separately. See [rendering](RENDERING.md#glass-workarounds-and-their-limits) for scope.

## Native implementation and alternatives

Keep the companion UI native; Blender's bundled Python runs the adapter, with no additional Python runtime or Terminal-based user workflow. Windows support is owned by that separate project. Metal-PathTracer-arm64 is a deferred possible Cycles alternative, not a reason to replace Three.js or start building another engine now. See [roadmap](ROADMAP.md) for dated findings and the older failed compiler experiment.
