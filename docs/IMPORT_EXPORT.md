# Import, export and companion interfaces

Checked against viewer source on **2026-12-04**. This document describes the viewer contract; it does not certify every version or installed build of the separate exporter/render applications.

## GLB workflow

GLB 2.0 is the only supported model input. The UI also opens `.dvrender` scene packages. A standalone `.gltf`, OBJ, FBX or Archicad project is not a supported viewer input. Prefer a self-contained GLB with embedded images; Draco-compressed geometry uses the pinned r187 jsDelivr decoder on demand and therefore needs connectivity.

Opening a GLB preserves its node hierarchy/top-level labels for GROUPS. Runtime geometry is recentered for viewing; camera metadata is translated consistently. The interchange uses glTF's Y-up world and metre convention; TAPE MEASURE assumes the file's scale is correct. Do not silently normalize arbitrary authoring-unit mistakes.

If an exported initial view is valid, the viewer uses its camera/projection/direction and fits the model. Otherwise it uses an automatic fit. Full `.dvrender` camera restoration is a different operation and preserves the composed framing.

FILE → SAVE GLB is available for applied Workbench edits on user-opened, editable models. `patchGlbMaterials` patches original records and binary resources, not a Three.js scene re-export. Source files are never overwritten. Original UV0/geometry and unrelated metadata/extensions survive; new meter UVs use UV1. Proven orphaned texture/image/sampler data is pruned conservatively; unknown extensions inhibit unsafe pruning. See [Workbench](../webgpu-lab/MATERIAL-WORKBENCH.md).

An applied WATER preview stores an optional `asset.extras.dropView.waterSurface` record in the saved GLB (including the GLB inside `.dvrender`). It records the mesh name and model-space normal, point and bounds. The viewer rematches the plane on load. The stored GLB retains the underlying material and geometry for other consumers.

## Archicad exporter boundary

Exporter repository: [archicad-glb-exporter](https://github.com/hildgyorgy/archicad-glb-exporter). Its local README, read 2026-12-04, reports **1.2.1**, Archicad **28/29/30**, Apple Silicon/macOS 26+ and Windows 11 x64. These are exporter-project claims, not build/platform checks performed in this repository. Future exporter-version support must be checked there.

The exporter captures visible bodies/effective surface appearance from the active 3D window, including applied graphical overrides/cuts. It can group by surface/layer/element type. Lighting images, shadows, environment and 2D drawings are not baked into the GLB. The viewer must remain usable with GLBs from other applications and with missing Drop & View metadata.

| Producer field | Viewer use / source |
| --- | --- |
| Standard glTF camera + `scenes[active].extras.dropView.initialView` | `camera` references the glTF camera; `projection`, target and fallback pose support exported PERSP/orthographic initial views. `drop-view-metadata.js`, `camera.js` |
| `scenes[active].extras.dropView.sun.directionToSun` | Finite normalized glTF-world direction, above the Y-up horizon. Invalid/below-horizon data is ignored, never silently reversed. `sun-metadata.js` |
| `asset.extras.dropView.designCredits` | Trimmed optional text in the About panel |
| `asset.extras.dropView.materialWorkbench.policy` | Explicit `disabled` means view-only; missing/unknown policy remains editable. This is owner intent, not DRM. |
| `material.extras.archicad.clearGlassOverride: true` | Explicitly selected clear glass; physical transmission must also be present. Used by eligible glass experiments and the companion's separate glass policy. |
| `scenes[active].extras.dropView.windowLights` | Optional enabled `archicad-window-light` records with validated `rectangularEmitter` geometry in `gltfWorld` coordinates. At most 32 are consumed. |

The viewer consumes only the documented emitter subset: center, unit normal/width/height axes, positive width/height and optional color. It does not interpret all raw Archicad/GDL lamp parameters or infer photometric intensity from them. The authoritative reader is `js/model/drop-view-metadata.js`; tests contain representative metadata fixtures.

Physical glass is transmission with IOR and zero/absent volume thickness; alpha MASK remains coverage/cutout. Workbench can create equivalent thin-glass semantics from any application's material. Different engines may calibrate eligible glass separately: viewer parameters and Cycles-only adjustments must not be conflated.

Legacy **Both** exports may contain `KHR_materials_variants`. Ordinary view retains default materials; debug selects `Maxon / Redshift PBR` when available, independently of renderer choice. The current exporter does not create these dual variants. See [variant compatibility](../webgpu-lab/MATERIAL-VARIANTS.md).

## `.dvrender` v1

This is a custom binary scene snapshot, **not ZIP and not a lossless editing archive**.

| Byte range | Meaning |
| --- | --- |
| 0–7 | ASCII `DVRENDER` |
| 8–11 | Little-endian uint32 UTF-8 manifest byte length |
| 12 onward | JSON manifest, then resource bytes in `lengths` order, without alignment padding |

Manifest fields: `version: 1`, safe `.glb` `fileName`, validated `viewSession`, `producer`, `lengths`, optional/null `renderSize`, `renderJob`, `environment`, and optional `thumbnail`.

- Resource 0 is exactly one **current materialized GLB**, using the same applied edits as SAVE GLB. One optional Radiance HDRI resource follows. No original/resolved dual model, Workbench edit history, executable renderer code or accumulated samples is included.
- `viewSession` retains camera pose/projection/target/zoom, orthographic frustum where applicable, display/navigation state, groups and ordinary scene controls. Debug preview tuning and transient ARCH GLASS overrides are not part of this contract.
- `renderSize` uses physical canvas pixels, not CSS dimensions. Imported size/aspect stays fixed across window resizing and projection changes until another model is opened.
- New jobs default to 500 samples, 6 bounces and 10 transmissive bounces. Counts are validated and must not be reduced silently.
- `producer` includes app version, renderer revision (`webgl-photo-3`) and HDRI identity. It is required by the current decoder; older descriptions promising producer-less package support are obsolete. General compatibility-warning helpers do not override decoder validation.
- Optional thumbnail: JPEG, aspect preserved, at most 640 pixels on the longer side and 256 KiB before base64 encoding. Invalid optional previews can be ignored without discarding the scene.
- Maximum file size is 2 GiB, manifest 4 MiB, resources two. Lengths, magic, names, view/settings and environment are checked before scene replacement. Legacy experimental manifests containing `workbench` or `resolvedModel` are rejected; re-export them.

The codec is `js/core/render-snapshot.js`; related validators and `test/render-snapshot.test.js` are the primary local specification. The consumer's [DVRENDER_FORMAT.md](https://github.com/hildgyorgy/drop-view-render/blob/main/docs/DVRENDER_FORMAT.md) must stay interoperable, but is maintained in its own repo.

Opening a package restores its materialized model, camera/frame, group visibility, lighting, environment and render target, then closes the dialog. Path tracing stays OFF. A packaged HDRI overrides the default only for that scene, survives re-export/backend handoff, and is cleared by opening an ordinary new GLB. Validate its identity and pixels before replacing the visible scene. SECTION must be off for scene export.

## Native render and browser bridge

The native companion reads GLB or `.dvrender`, and invokes Blender's own Python/Cycles adapter. Plain GLB lacks the viewer's composed camera/HDRI/render settings; `.dvrender` is the intended repeatable exchange.

The browser detects Safari or Chromium extensions, pairs with approval, and streams a frozen snapshot to the local native app. DENOISE/ADAPTIVE flags are a **separate per-job submission envelope**, default ON/ON, not additions to the v1 scene manifest or in-app tracer settings. Turning them off requires both app/extension `quality-controls` capability.

Safari sends acknowledged 64 KiB chunks with SHA-256 checks and a page-shared 80 ms cadence; immediate status/cancel and Chromium are not paced. A lost acknowledgement/acceptance keeps the original scene/UUID/quality for RETRY SEND. It must not capture later edits or duplicate an accepted job. See [bridge contract](RENDER_BROWSER_BRIDGE.md).

The viewer has no direct localhost HTTP client. The companion extension/native relay owns the loopback connection. A saved scene file is the supported alternative when an extension is absent or unavailable. Mobile/tablet devices retain IMPORT / EXPORT and hide the local RENDER tab; this decision is platform-based, not narrow-window-based.
