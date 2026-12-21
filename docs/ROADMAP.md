# Roadmap

Last reconciled **2026-12-21**.

## Agreed direction

- Preserve the fast browser presentation tool and one shared UI.
- Use Three.js WebGPU for the normal viewer and keep both kernels and tuning available in the debug view.
- Keep button-driven in-app path tracing and scene save/open. Final unattended rendering belongs to the separate native companion.
- Keep the flattened `.dvrender` workflow, applied GLB editing and native browser-extension connection.

## After the WebGPU migration

1. Check native Safari, Chromium and mobile against the r188 baseline. Compare glass, clearcoat, HDRI/PMREM, transparent cutouts and the Workbench sphere on representative models.
2. Evaluate the Sunlit Hall techniques separately on imported architecture. Its transmitted shadows, pool caustics, volumetric light and baked probe grids are explicit scene and material features. Start by assessing transmitted sunlight for glazing and water in the normal raster view. See the [r188 demo source](https://github.com/mrdoob/three.js/blob/r188/examples/webgpu_demo_hall.html).
3. Measure sustained performance and GPU memory before adjusting fixed frame budgets or enabling features by default.

## Deferred by user decision

| Item | Why / condition for revisiting |
| --- | --- |
| More UV/parity and large-texture memory investigation | Workbench review initially selected filename/manual roles, AO and DX normals. Those shipped; broader UV/VRAM work was deferred. Revisit with a concrete model/problem. |
| Anti-tiling | New cross-renderer/material-export feature, not a small filename fix. Needs aligned albedo/normal/roughness treatment and a plan for GLB/Cycles consistency. |
| Native Metal renderer alternative | Investigate as a possible **Cycles alternative in the Render app**, never a replacement for the real-time viewer. User requested waiting several versions before substantive testing. |

## Investigation candidates, not promises

- Physical sun-through-glass lighting and caustics; retire approximations only when a real replacement is verified on representative scenes.
- Evaluate both debug **0.0.31** WebGPU kernels on representative models and devices. Native Safari ran both on one demo with 0.0.30. Prioritize repeatability, time to the first traced frame, sustained progress and device stability. See [rendering](RENDERING.md).
- Geographic/date/time sun studies beyond current exported/manual sun direction.
- Finer visibility selection beyond top-level groups.
- More complete support-site documentation for the native connection and newer tools, in the separate `app-support` repo.

## Native-renderer research record

[Metal-PathTracer-arm64](https://github.com/dariopagliaricci/Metal-PathTracer-arm64) was statically reviewed at **v4.1.0 on 2026-11-27**. GLB/headless/UV support looked relevant, but clearcoat import, orthographic camera transfer and `.dvrender` adaptation required work; no performance advantage over Cycles was measured. An older handoff recorded a **v3.0.0** local build/import followed by Metal shader compilation failure (`thread Ray currentRay`). This cleanup did not reproduce that run, and it is not evidence that v4.1.0 still fails.

Any future trial should compare the same materialized GLB, camera, environment, image size and quality against Cycles, then measure image correctness, time and memory on the actual device. M1 and newer hardware-RT Macs must not be conflated. The separate renderer's current releases/claims were not refreshed in this documentation-only task.

## Ownership outside this repository

Native app release/signing/notarization, browser-extension distribution, Windows tray/GPU support and Blender-version support belong to `drop-view-render`. Its local documentation already describes macOS packaging and a Windows prototype; do not repeat the obsolete claim that Windows work has not started. Availability of a source implementation is not proof of a tested installation or public release.
