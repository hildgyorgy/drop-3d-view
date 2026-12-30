# Drop & View

**Version 2.0** · A lightweight browser-based architectural 3D viewer by **György Hild**.

![Drop & View – 3D model viewer](demo/drop-and-view.png)

Open a GLB, explore and materialize it, compose a view, and share the file with a client who needs no desktop viewer or account. Keep the model central and the presentation quick and uncluttered.

**[Open the viewer](https://hildgyorgy.github.io/drop-3d-view/)** · **[Usage guide and support](https://hildgyorgy.github.io/app-support/drop-view/)**

## Getting started

1. Drop a **GLB** onto the page, choose **OPEN** on the start screen, or try **DEMO 1 / DEMO 2**.
2. Left-drag to orbit, right-drag to pan, scroll or pinch to zoom. Double-click a model point to center it.
3. **ZOOM ALL** fits the model while preserving viewing direction, projection and group visibility.
4. **FILE** opens a compact panel beneath its button: **OPEN GLB** and, after applicable material edits, **SAVE GLB**.

GLB is the only supported model format. Export from the separate [Archicad GLB Exporter](https://github.com/hildgyorgy/archicad-glb-exporter), or convert another application's model to a self-contained GLB. The viewer also opens its own `.dvrender` scene packages. A valid exported initial view is used on opening; other models receive an automatic fit.

Use a browser and device with **WebGPU** support. Large models need appropriate memory and GPU capacity. The normal view uses the built-in settings. `?rendererDebug=1` exposes live tuning and remembers the selected Wavefront or Megakernel path tracer.

## Views and controls

- **ORIGINAL / WHITE / HIDDEN / WIRE / B&W** select display style.
- **PERSP / AXON / ORTHO** select perspective, orbitable parallel view, or TOP/FRONT/LEFT/RIGHT/BACK presets. Orthographic centering preserves direction.
- **ORBIT / FLY**: fly with WASD/arrows, E/Q for height and Shift for speed; drag-look is available when pointer lock is unavailable.
- **CONTROLS** contains sun, shadow, glass and camera settings. WIRE disables incompatible lighting controls.
- **CONTROLS → GROUND LEVEL** moves the shadow plane and clips the model below it. The signed value shows the offset in metres. **RESET** restores the original level. See the [Ground Level guide](docs/RENDERING.md#ground-level).
- **GROUPS** changes exported top-level visibility. **SECTION** inspects interiors with an axis-aligned cut.
- **PATH TRACER** refines ORIGINAL progressively. Compose first: camera navigation is locked while it runs. Accumulated samples stay in the browser viewer.
- **i → TAPE MEASURE** provides one experimental 3D distance segment. Drag its endpoints onto visible model surfaces; metre accuracy depends on model scale. It has no snapping or export/persistent history.

- **i → SUN STUDY** shows a 3D solar diagram around the model. Set the site, date and north direction, then drag the sun or play through the day to see the shadows move. **SHOW DOME GUIDES** controls the diagram annotations. Place-name search uses GeoNames. See the [Sun Study guide](docs/RENDERING.md#sun-study).

The three corner menus start closed; model-area clicks or Escape close them. Tool panels are nonmodal and close with X or Escape while focused. Adaptive non-red labels change contrast against the model; this is a visual aid, not an accessibility guarantee.

## Material Workbench

Open **i → MATERIAL WORKBENCH** and click a surface. All primitives sharing that material are edited together. SURFACE, POLISHED METAL, LACQUERED and GLASS can be selected in either direction. GLASS starts from a clean thin physical-glass profile, clearing inherited maps/shading; tint, transmission and roughness remain adjustable.

Drop JPEG/PNG maps individually or together. Editable categories support color, GL/DX normals, ARM/ORM, roughness, metalness and AO; unknown names remain available for manual assignment. APPLY previews the edit; UNDO and RESET restore previous/original material state. **FILE → SAVE GLB** writes a patched copy; the source file is never overwritten. Scene packages contain the same applied materials.

Demos can be edited but not saved as GLB. Explicit exporter editing policy can make a model view-only. Workbench and measurement editing are unavailable in embedded viewers. See the [Workbench specification](webgpu-lab/MATERIAL-WORKBENCH.md).

**WATER** is an experimental live preview. Click a horizontal, vertical or slanted planar face and apply WATER to preview ripples, reflections and refraction in ORIGINAL. One connected surface is active at a time. **REMOVE WATER** restores the original appearance. Saved copies retain the preview selection, while path tracing and Cycles use the underlying material.

**GRASS** is an experimental preview for a shared GLB material. Select a lawn, set density (0×–10×, default 1×), width and height, then apply GRASS. Every surface using that material gets the lawn colour, with 3D blades on upward-facing triangles and extra density near the camera. The preview lasts for the session. **REMOVE GRASS** restores the material's original appearance.

## Render scenes and the native companion

Open **i → Experimental features → RENDER WITH BLENDER**:

- **IMPORT / EXPORT** opens or saves a `.dvrender` scene: current edited GLB, camera/frame, group visibility, lighting, active HDRI, render targets and a small thumbnail.
- **RENDER** detects the companion Safari/Chrome/Edge extension and connects, with approval, to [Drop & View Render](https://github.com/hildgyorgy/drop-view-render). It sends an immutable scene to the native Blender/Cycles queue and shows progress, cancellation and output reveal. DENOISE and ADAPTIVE initially are ON; older app/extension builds may require updating to turn them off.

Mobile/tablet devices retain IMPORT / EXPORT and hide RENDER. A narrow desktop window retains both tabs. The native app/Blender must run on a supported desktop system; current platform/install instructions belong to its own repository.

New scene targets default to 500 samples, 6 bounces / 10 transmissive bounces. Image size follows the canvas's **physical pixels**; resizing is a convenient composition/resolution workflow. Imported package dimensions/aspect stay fixed until another model is opened. Turn SECTION off before saving a scene.

Opening a package restores the scene without starting the path tracer. It is a flattened snapshot, not an original-model/edit-history archive. Current packages require producer identity; old experimental layouts are rejected. The browser has no unattended batch-render station. SAVE A RENDER SCENE remains available without the extension; the scene can be opened in the native app later.

An uncertain submission offers **RETRY SEND** for the same scene/ID. Accepted renders continue when the browser disconnects. Compose another camera to queue another immutable snapshot. Native browser outputs default to **Downloads / Drop & View Render**, preserving existing images with numbered filenames. The web page uploads no model to a developer-operated server and makes no direct HTTP call to localhost.

Details: [scene/import contract](docs/IMPORT_EXPORT.md), [browser bridge](docs/RENDER_BROWSER_BRIDGE.md), [rendering and experiments](docs/RENDERING.md).

## Privacy and sharing

Selected models are processed locally. No account or model-hosting service is provided. Share the file and viewer address with your client. Static renderer packages, demos and HDRI load from the viewer site; Draco decoders load from jsDelivr when needed. External converters are independent services with their own privacy policies.

### Experimental website embed

Place this script on the architect's website:

```html
<script
  src="https://hildgyorgy.github.io/drop-3d-view/embed/drop-view-embed.js"
  data-model="/images/projects/tiszato/szabics_03.glb"
  data-title="3D walkthrough"
></script>
```

The `.glb` URL must be on the **same origin as the host page**. `data-poster="/path/to/preview.webp"` provides a cover. A click fetches the host's model and passes a Blob through an origin-checked message to the full-screen viewer iframe; no model upload or CORS setup is needed. The model remains publicly downloadable from its host.

`data-inline="true"` loads near the viewport, supports orbit/zoom without normal viewer UI, and expands the same iframe to full screen while keeping model/camera. The Tisza-tó pilot uses this mode. This remains an experimental delivery workflow.

## Free to use; proprietary code

The published Drop & View web app is **free to use for personal and commercial projects**, including client work. You retain your rights in your models and may share images of your own work produced with the viewer, subject to any third-party rights in that content.

This is not an open-source licence. Except where applicable law or separate permissions allow it, reusing the application's proprietary code in another product, distributing modified versions, or hosting copies requires prior written permission. Public access to this repository does not grant those rights. GitHub's platform permissions and third-party component licences remain applicable.

See [LICENSE](LICENSE) for the full terms. For permission requests, contact [hild.gyorgy@freemail.hu](mailto:hild.gyorgy@freemail.hu).

## Local development and checks

For the author, authorized contributors, or others with separate permission to run a local copy: use **Node.js 24** and **pnpm** (CI pins 11.25.0). Root dependencies supply tests; the separate lab dependencies supply renderer builds.

```sh
pnpm install --frozen-lockfile
pnpm --dir webgpu-lab install --frozen-lockfile
python3 -m http.server 8000
```

Open `http://127.0.0.1:8000/` or `http://127.0.0.1:8000/?rendererDebug=1`. A `file://` page is insufficient. The tracked `renderers/webgpu/` package serves both views. Regenerate it from source after changes.

After runtime-source changes, rebuild before testing the public bundle:

```sh
pnpm --dir webgpu-lab build:public
pnpm test
pnpm exec playwright install webkit  # first browser run on a new machine
pnpm test:smoke
git diff --check
```

`pnpm --dir webgpu-lab build:unified` creates an ignored standalone preview under `webgpu-lab/dist-unified/`. CI runs unit and WebKit smoke checks on pull requests and main pushes; it does not rebuild or deploy the site. Include generated additions/deletions when committing runtime changes. Root HTML/CSS are deployed too. Documentation-only changes do not need a renderer build.

The smoke suite covers model/material operations, scene packages and camera frame, device recovery, worker BVH/progressive samples and WebGPU kernel switching when an adapter exists. Set `DVR_REQUIRE_WEBGPU=1` to require one for the relevant check. Visual parity, real Safari and long-run memory are separate checks. `format:check` exists; avoid unrelated blanket formatting.

## Project documentation

Start a fresh session with [AGENTS.md](AGENTS.md) and [current status](docs/STATUS.md), then read only relevant topics:

- [Architecture and module map](docs/ARCHITECTURE.md)
- [Rendering, calibration and workarounds](docs/RENDERING.md)
- [GLB, exporter metadata and scene interchange](docs/IMPORT_EXPORT.md)
- [Design and interaction intent](docs/DESIGN.md)
- [Roadmap and deferred investigations](docs/ROADMAP.md)
- [Decisions and lessons](docs/DECISIONS.md)
- [Browser/native transport contract](docs/RENDER_BROWSER_BRIDGE.md)

[PROJECT_HANDOFF.md](PROJECT_HANDOFF.md) is a short navigation page, not another development log. Workbench, legacy material-variant and archived PBR-fixture documents remain under `webgpu-lab/`. Native renderer, exporter and support-site changes belong to their separate repositories.

## Third-party components

Drop & View uses [Three.js](https://threejs.org/) and [three-gpu-pathtracer](https://github.com/gkjohnson/three-gpu-pathtracer) under their MIT licences, [three-mesh-bvh](https://github.com/gkjohnson/three-mesh-bvh) under its MIT licence, and [Draco](https://github.com/google/draco) under its [Apache 2.0 licence](https://github.com/google/draco/blob/main/LICENSE). PATH TRACER uses the replaceable `assets/hdri/backdrop.hdr` environment image from [Poly Haven](https://polyhaven.com/hdris/pure-skies) under its [CC0 licence](https://polyhaven.com/license). These components and assets retain their own licences; the proprietary terms apply only to the project's own material.

## Contact

Questions, feedback and permission requests: **[hild.gyorgy@freemail.hu](mailto:hild.gyorgy@freemail.hu)**

Copyright © 2026 György Hild.
