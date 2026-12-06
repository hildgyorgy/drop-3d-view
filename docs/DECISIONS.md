# Decisions and useful lessons

Reconciled 2026-12-04 from current source, existing documentation and explicit product decisions. This is a decision record, not a transcript or implementation backlog. Revisit conditions are triggers to investigate, not automatic permission to change behavior.

## Browser viewer and native final renderer

**Problem:** long unattended browser renders, queues and browser download/device limits made a render station cumbersome. **Decision:** retain one-click in-app path tracing and scene save/open, but move final/batch rendering to the separate native Cycles companion. The old iframe/IndexedDB browser render queue was removed. The current IndexedDB backend handoff is unrelated and must stay. Reconsider additional browser automation only for a specific user need and measured benefit.

## Keep WebGL while developing WebGPU

**Problem:** experimental renderer capabilities, images and device stability differ. **Decision:** use one shared UI/module contract. The normal view uses WebGL and the debug view requires WebGPU. Require broad support, material/lighting checks and stability evidence before promotion; preserve normal-view WebGL path tracing during upstream API migration.

**2026-12-04:** upgrade the debug WebGPU path tracer to 0.0.30 and BVH 0.10.0 on the shared Three.js r187 pin. The upstream release removed the WebGL tracer, so the WebGL build resolves the existing 0.0.28 and BVH 0.9.17 through separate aliases. Treat r188 as a separate raster/lighting evaluation. On the tested macOS WebKit runner, the wavefront path stalled at zero samples on the demo. Use the megakernel on Safari-detected browsers and rerun the real-adapter demo check before revisiting the workaround.

**2026-12-05:** native Safari 27.2 ran both kernels in a short demo check. Retain the Safari megakernel default and expose Wavefront as an explicit debug choice until there is broader stability evidence. Kernel switching discards samples and keeps the loaded scene in place.

**2026-12-05, follow-up user comparison:** both screenshots showed 151 samples with ARCH GLASS on; the user reported 86 seconds for Megakernel and 96 seconds for Wavefront. This single run supports retaining Safari's Megakernel default, not a universal kernel ranking. Keep both selectable in debug, wait for stable Three.js r188, then evaluate and decide on public WebGPU integration. Public behavior stays unchanged in the meantime.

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

**Problem:** new world-size texture mapping must not destroy authored UVs. **Decision:** keep source UV0 and append a separate meter-projected UV1. Box-projection seams on curved surfaces and occupied/incompatible UV1 cases are explicit limitations. The WebGL tracer's UV alias is temporary geometry, not loss of the source map. Anti-tiling and broader mapping changes are deferred.

## Keep animated pool water a surface preview

WATER uses the connected planar patch under the clicked face with Three.js r187 Water2 on WebGL and Water2Mesh on WebGPU. Matching world positions across UV seams preserves the selected patch in grouped exports. The raster pass also hides any remaining faces of a closed water shell while preserving disconnected parts and the original source geometry. Saved GLBs can restore the preview using model-space plane metadata in place of unstable triangle indices. A Cycles water material requires separate visual verification.

## Give presentation grass colour variation and geometry

GRASS uses a procedural ground map to remove repeated tiles and instanced short blades to add depth. The prototype targets one selected planar lawn for predictable placement and a bounded draw cost. It stays session-only while the appearance is being evaluated. Broader terrain coverage and wind need separate tests on representative scenes.

## Deliberate UI ownership

FILE owns GLB import/save and opens beneath its button. Optional Workbench, tape and Blender tools live under i. Render scenes belong to the Blender panel's IMPORT / EXPORT tab; native connection/job controls belong to RENDER. Hide only that tab on phones/tablets, not on narrow desktop windows. Keep panels nonmodal, concise and consistent; preserving easy live presentation is the design goal.

## Adaptive labels and filtered-canvas layering

**Problem:** a fixed/z-indexed or transformed UI isolates difference blending. **Decision:** release those stacking contexts after model load and sample labels on Safari where necessary. **Lesson (2026-11-28):** non-neutral CSS contrast on a late-appended WebGPU canvas created a new stacking context above the UI. Mount that canvas before `#viewerUI`; increasing arbitrary UI z-index would sacrifice the intended adaptive behavior. Recheck popup clicks after graphics/layout changes.

## Extra shadow contrast is a preview choice

The first GROUND SHADOW control affected only the empty floor and missed the architectural need. **Decision (2026-11-29):** one SHADOW STRENGTH control covers model-received and ground shadows. 100% is unchanged; >100% is explicitly artistic, shadow-mask-based darkening, not a new physical lighting solution. Keep it out of material/scene exports and preserve the original sun/HDRI strength.

## Glass lighting experiments remain separate

GLASS LIGHT's emissive windows could glow white and converge noisily; it remains hidden/off. ARCH GLASS is an opt-in WebGPU shadow-ray bypass, not a physical glass-transport fix. WINDOW LIGHTS is an explicit area-light approximation from exporter metadata. None establishes general refractive caustics or equality with Cycles. Retire a workaround only after verifying the replacement on the pinned/proposed engine and representative scenes.

## WebGPU glass clarity

On 2026-12-05, with Three.js r187 and tracer 0.0.30, raising the general bounce limit from 6 to 12 resolved the abrupt darkening behind overlapping glass in the user's scene. Disabling glossy filtering at the authored roughness of 0.03 brought no visible sharpening. Zero roughness restored clarity, including after the filter returned to 0.35. After trying intermediate values, the user chose roughness 0.01 and glossy filtering 0.35 for the WebGPU tracer. Apply the roughness during capture of exporter-marked clear-glass materials. The live GLASS BLUR control serves the raster preview separately. See [rendering](RENDERING.md#glass-workarounds-and-their-limits) for scope.

## Native implementation and alternatives

Keep the companion UI native; Blender's bundled Python runs the adapter, with no additional Python runtime or Terminal-based user workflow. Windows support is owned by that separate project. Metal-PathTracer-arm64 is a deferred possible Cycles alternative, not a reason to replace Three.js or start building another engine now. See [roadmap](ROADMAP.md) for dated findings and the older failed compiler experiment.
