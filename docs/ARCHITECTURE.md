# Architecture

Implementation baseline checked 2026-12-04. See [status](STATUS.md) for verification and [decisions](DECISIONS.md) for rationale.

## System boundary

Drop & View is a static, browser-side architectural GLB viewer and scene composer. It has no application backend, account system or developer-operated model storage. Model parsing, edits, sectioning and rendering run locally. Static assets and optional Draco decoder downloads still require network access.

The system has three separately maintained products:

1. **This repository:** viewer, Workbench, `.dvrender` producer/reader and browser-side companion client.
2. **[Archicad GLB Exporter](https://github.com/hildgyorgy/archicad-glb-exporter):** standard GLB plus optional Drop & View metadata.
3. **[Drop & View Render](https://github.com/hildgyorgy/drop-view-render):** native queue/UI and Blender/Cycles adapter. Its implementation and release/platform support belong to that repository.

## One UI, two module graphs

`index.html` and root CSS are shared. `js/core/renderer-bootstrap.js` chooses a generated `renderers/webgl/main.js` or `renderers/webgpu/main.js` graph and manages backend restart/recovery. [Rendering](RENDERING.md) documents the selection policy.

`js/` is the shared application and WebGL implementation. `webgpu-lab/vite.config.js` replaces selected relative imports with `full-*.js` WebGPU adapters at build time: scene, materials, lighting, view modes, path tracer, section rendering, contrast sampling and Workbench preview. This is not a second public application. Both backends use `demo/demo_house.glb` and `demo/demo_house_2.glb`.

`webgpu-lab/dependency-aliases.js` keeps the Three.js pin shared and resolves tracer and BVH imports per graph, including the worker entry. WebGL keeps the legacy tracer that upstream removed from 0.0.29 onward.

`webgpu-lab/build-unified.mjs` builds both graphs. `--public` updates only the tracked `renderers/` packages; without it, `dist-unified/` receives a standalone local preview plus root UI/assets. Root HTML/CSS and runtime modules loaded outside these bundles also remain part of the deployed app. Generated bundles are committed assets, not source to edit manually.

## Runtime map

| Area | Source and responsibility |
| --- | --- |
| Startup/frame loop | `js/main.js`: render loop, resizing, scene export/import, thumbnail capture, bridge binding |
| Mutable state | `js/core/state.js`: active camera/model, original materials, view/navigation modes, groups/section-related state |
| Scene/controls | `js/core/scene.js`, `controls.js`; WebGPU scene adapter owns its renderer and lights |
| Model lifecycle | `js/model/load.js`, `model-replacement.js`, `model-resource-disposal.js`: parse, stage, commit, retain old model on failure, dispose owned resources |
| Cameras | `js/view/camera.js`, `navigation.js`, `focus.js`, `show-all.js`: PERSP/AXON/ORTHO, orbit/fly, fit/centering |
| Views/lighting | `js/view/view-modes.js`, `ground-sun.js`, `webgl-environment.js`, `window-lights.js` and corresponding adapters |
| Environment | `js/core/environment-source.js`, `environment-texture.js`: active default/packaged HDRI, shared decoded data, ownership and sunlight direction |
| Sectioning | `js/section/`: intersections, component topology, planar contours, hole hierarchy, triangulation, fill and edges |
| Material editing | Lazy `js/ui/material-workbench.js`, source-map/operation/resource helpers, sphere preview; `js/model/glb-material-patch.js` writes edited copies |
| Scene exchange | `js/core/view-session.js`, `session-runtime.js`, `render-snapshot.js`, `render-frame.js`: portable state and fixed imported camera/image frame |
| Companion connection | `js/ui/render-bridge.js`, `js/core/extension-render-bridge.js`, `safari-render-bridge.js`, `safari-chunk-pacer.js` |
| Website embedding | `embed/drop-view-embed.js`, `js/core/embed-bridge.js`: origin-checked host/iframe Blob exchange, inline/fullscreen presentation |

## Model and material flow

GLB → GLTFLoader/optional Draco → metadata and legacy material-variant selection → bounds validation → staged model preparation → recenter/fit or exported initial view → edges, groups, ground, sun and section setup → visible scene.

Latest-request/generation checks reject stale asynchronous results. Model replacement is staged so a failed new open need not destroy the currently usable model. Disposal distinguishes shared/baseline resources from resources owned by edits; do not traverse-and-dispose indiscriminately.

Workbench APPLY creates replacement materials and, where needed, separate meter UV geometry. Staged file choices, applied edits, UNDO and baseline/reset ownership remain distinct. Export patches the original GLB records/binary, retaining geometry and metadata rather than re-exporting the Three.js scene. See [Workbench details](../webgpu-lab/MATERIAL-WORKBENCH.md).

## State and recovery

- `State` holds live GPU/application objects; `captureViewSession` produces a small validated, renderer-independent snapshot.
- WebGPU device recovery reloads with a one-shot IndexedDB handoff containing model bytes, view state, applied Workbench edits, source kind and active environment. WebGL context recovery rebuilds rendering state; repeated recovery has explicit safeguards.
- The debug kernel picker restarts the tracer in the current WebGPU scene without reloading the document or using the handoff.
- Path-tracer samples, GPU resources and TAPE MEASURE endpoints are not portable session state.
- A `.dvrender` is a flattened scene exchange file, distinct from the internal backend handoff. See [import/export](IMPORT_EXPORT.md).

## Embed and privacy boundaries

The host script accepts same-origin `.glb` URLs on the architect's site, fetches there and sends a Blob to an origin-checked viewer iframe. Inline mode hides ordinary controls and expands the same iframe, preserving camera/model. Workbench and measurement editing are unavailable in embed mode. This is public model delivery, not private file protection or a hosted sharing service.

Bridge tokens belong only to the browser/native session. Model submission requires the extension/native route and approval. See [bridge contract](RENDER_BROWSER_BRIDGE.md); do not add a direct browser fetch to localhost as a convenience fallback.
