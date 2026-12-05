# Roadmap

Last reconciled **2026-12-05**. This is a distinction between direction, candidates and deferred work.

## Agreed direction

- Preserve the fast browser presentation tool and one shared UI.
- Keep the normal WebGL view while WebGPU is brought to adequate compatibility, visual behavior and stability. The WebGPU-only debug view supports testing both path tracer kernels.
- Keep button-driven in-app path tracing and scene save/open. Final unattended rendering belongs to the separate native companion.
- Keep the flattened `.dvrender` workflow, applied GLB editing and native browser-extension connection.

## Before the next rendering change

1. **User decision, 2026-12-05:** retain the selectable Wavefront/Megakernel debug mode and Safari's Megakernel default. Wait for stable Three.js r188, evaluate it, then decide how to introduce WebGPU into the public view. This is the intended next milestone, not an automatic switch to a WebGPU-only app or authorization to deploy now.
2. Verify the pinned-versus-proposed Three.js/tracer/BVH API contract before upgrading anything.
3. Perform the relevant [rendering checks](RENDERING.md), including real Safari material/PMREM behavior, camera/frame preservation, and representative memory use. Do not treat a smoke run as long-run proof.
4. Document measured results and actual regressions, replacing stale status entries.

## Deferred by user decision

| Item | Why / condition for revisiting |
| --- | --- |
| More UV/parity and large-texture memory investigation | Workbench review initially selected filename/manual roles, AO and DX normals. Those shipped; broader UV/VRAM work was deferred. Revisit with a concrete model/problem. |
| Anti-tiling | New cross-renderer/material-export feature, not a small filename fix. Needs aligned albedo/normal/roughness treatment and a plan for GLB/Cycles consistency. |
| Native Metal renderer alternative | Investigate as a possible **Cycles alternative in the Render app**, never a replacement for the real-time viewer. User requested waiting several versions before substantive testing. |
| WebGPU-only public app | Wait for sufficient device/browser support and reliable rendering. Preserve WebGL until an explicit migration decision. |

## Investigation candidates, not promises

- Physical sun-through-glass lighting and caustics; retire approximations only when a real replacement is verified on representative scenes.
- Evaluate both debug **0.0.30** WebGPU kernels on representative models and devices. Native Safari ran both on one demo. Prioritize repeatability, time to the first traced frame, sustained progress and device stability. Test Three.js r188 separately once the stable package is available. The **2026-12-04** upstream check found r187 still published as latest and confirmed that 0.0.30 supports its timestamp API. See [rendering](RENDERING.md).
- Geographic/date/time sun studies beyond current exported/manual sun direction.
- Finer visibility selection beyond top-level groups.
- More complete support-site documentation for the native connection and newer tools, in the separate `app-support` repo.

## Native-renderer research record

[Metal-PathTracer-arm64](https://github.com/dariopagliaricci/Metal-PathTracer-arm64) was statically reviewed at **v4.1.0 on 2026-11-27**. GLB/headless/UV support looked relevant, but clearcoat import, orthographic camera transfer and `.dvrender` adaptation required work; no performance advantage over Cycles was measured. An older handoff recorded a **v3.0.0** local build/import followed by Metal shader compilation failure (`thread Ray currentRay`). This cleanup did not reproduce that run, and it is not evidence that v4.1.0 still fails.

Any future trial should compare the same materialized GLB, camera, environment, image size and quality against Cycles, then measure image correctness, time and memory on the actual device. M1 and newer hardware-RT Macs must not be conflated. The separate renderer's current releases/claims were not refreshed in this documentation-only task.

## Ownership outside this repository

Native app release/signing/notarization, browser-extension distribution, Windows tray/GPU support and Blender-version support belong to `drop-view-render`. Its local documentation already describes macOS packaging and a Windows prototype; do not repeat the obsolete claim that Windows work has not started. Availability of a source implementation is not proof of a tested installation or public release.
