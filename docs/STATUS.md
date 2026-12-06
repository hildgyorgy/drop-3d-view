# Current project status

**Reviewed: 2026-12-05.** Application **2.0.0**. Runtime baseline at handoff is `bbbcb45` (`transparency, roughness`). Live GitHub Pages deployment was not independently checked during this handoff.

## Implemented and established

- Public WebGL viewer: GLB open/drop, common demos, display styles, orbit/fly, perspective/parallel/orthogonal cameras, fit/point-centering, groups and sectioning.
- Standalone Workbench: applied material edits, clean glass conversion, source textures, dense editable map categories, DX normal conversion, separate/ARM AO, undo/reset and patched-copy GLB export. Demos are editable but cannot be saved; explicit owner policy can disable editing.
- `.dvrender` flattened v1 export/open: current GLB, view/frame, targets, optional embedded HDRI and thumbnail. No old render station or sample accumulation transfer.
- Extension/native companion client: automatic Safari/Chromium discovery, approval, chunked snapshots, frozen quality, safe retry, status/cancel/reveal. Render jobs execute in the companion project.
- File popup anchored beneath FILE; Blender scene import/export retained on phones/tablets while the local RENDER tab is hidden.

## Implemented but experimental / bounded

- Workbench WATER previews one connected planar patch in raster ORIGINAL. WebGL uses Water2 and debug WebGPU uses Water2Mesh. UNDO and REMOVE WATER are reversible. The selected plane persists as GLB metadata in saved copies and `.dvrender` snapshots. Path tracing and Cycles use the underlying geometry and material.

- Workbench GRASS previews every mesh sharing the selected GLB material, with procedural colour and adjustable blade density, width and height in raster ORIGINAL. It is reversible and session-only. WATER's temporary diagnostic modes have been retired.

- WebGPU path tracing uses **12 general bounces**, **0.01 roughness** for exporter-marked clear glass, and **0.35 glossy filtering**. The user selected these values after checking overlapping glass and detail through the windows.

- WebGPU raster preview: live **GLASS BLUR** slider in debug WEBGPU TUNING, 0–1, default **0.25**; SAVE/COPY JSON/RESET supported. Material/export data and path tracing unchanged.

- The normal view uses WebGL. The WebGPU-only debug view uses Three.js r187, tracer 0.0.30 and BVH 0.10.0, with a persistent Wavefront/Megakernel choice in the info panel.
- Desktop Safari defaults to the 500,000-budget Megakernel and offers Wavefront at 750,000. Foreground native Safari 27.2 ran both kernels on one demo. Sustained performance and repeatability across scenes remain open. See [measurements](RENDERING.md#in-app-path-tracing).
- SHADOW STRENGTH 0–200% jointly affects model and ground; >100% is artistic. Extra darkening is excluded for non-tone-mapped/binary B&W output.
- ARCH GLASS WebGPU debug toggle, default OFF; WINDOW LIGHTS optional/default OFF; GLASS LIGHT dormant/hidden.
- TAPE MEASURE: one 3D segment, no snapping, source-scale dependent, not exported/persisted across model/backend changes. Real mobile interaction needs further checking.
- Website embed: same-origin host model → origin-checked viewer iframe, inline/fullscreen pilot; no hosted-model sharing service.

## Known limitations and open questions

1. **Physical glass:** WebGPU tracer 0.0.30 still uses opacity to attenuate ordinary shadow rays. Full transmission/IOR shadow transport remains open and ARCH GLASS is an approximation. Preserve authored physical glass.
2. **WebGPU adapter parity:** asynchronous BVH workers are available. The WebGPU tracer uses fixed limits of 12 general bounces and 10 alpha passes and lacks WebGL imported-target parity and the viewer has no in-app OIDN. See [rendering](RENDERING.md).
3. **Memory/stability:** large-model/long-run memory behavior is not resolved by upstream release notes. A prior parallel GPU run produced Metal `Impacting Interactivity` device loss; recovery worked, but long-run stability is not certified.
4. **Safari visuals:** targeted checks have passed, but a full representative LACQUERED/glass/PMREM/sphere/UV/fixed-Retina-frame parity matrix remains uncompleted. Distinguish real Safari from Playwright WebKit.
5. **Texture mapping:** box projection can seam on curves; occupied UV1 and shared geometry needing incompatible meter UVs are refused. Mixed-channel WebGL tracing merits visual tests. Anti-tiling and explicit texture-memory policy are deferred.
6. **Compatibility:** current package decoder requires producer identity and rejects old dual-model/edit-history layouts. Missing thumbnail/HDRI/frustum fields have specific fallbacks; do not promise arbitrary legacy-v1 compatibility.
7. **Native distribution/support:** companion source docs describe macOS releases and a Windows prototype; installed builds, signing, supported Blender versions and store distribution are not audited here. Older handoff claims that all of this is future work were stale.
8. **Separate website:** support-page coverage of newer workflows was not checked or changed in `app-support`.

## Verification ledger

| Date / scope | Evidence and limit |
| --- | --- |
| **2026-12-06, water crest variation** | Rebuilt both renderer packages. 169 unit checks and six water and grass WebKit smoke checks passed with a required WebGPU adapter. Compared before and after pool renders on both backends using a local GLB. The bands are less regular in the captures. Native Safari and large pools remain unverified. |
| **2026-12-06, grass density and water ripples** | Rebuilt both renderer packages. 169 unit checks and all six grass and water WebKit smoke checks passed with a required WebGPU adapter. Inspected 10× lawn and pool orbit captures on both backends. The eight-metre ripple repeat was checked on the pool fixture. Appearance on larger pools and frame rate on large lawns remain unverified. |
| **2026-12-06, Workbench GRASS** | Rebuilt both renderer packages. Shared-material coverage and the three blade controls passed 168 unit checks and the WebGL/WebGPU lawn smoke checks with a required adapter. The full WebKit run passed 12 of 13 checks; the kernel-switch check passed on retry after a 1 ms timestamp mismatch. Inspected both lawn fixture captures. Large-lawn performance and native Safari/mobile remain unverified. |
| **2026-12-06, Workbench WATER** | Rebuilt both renderer packages. **167 unit / 11 WebKit smoke checks passed** with a required WebGPU adapter. Checked animated water during orbit on a closed-shell pool fixture with an overlapping floor, and vertical water application, save, reopen and removal on both backends. Inspected fixture captures. The user-reported scene, large-model cost, native Safari and mobile remain unverified. |
| **2026-12-05, WebGPU glass** | The user verified that 12 bounces removed abrupt darkening and selected 0.01 roughness with 0.35 glossy filtering for clear glass. The final local build passed 161 unit checks and the WebKit kernel-switch smoke check with a required WebGPU adapter. Visual confirmation applies to the tested scene. |
| **2026-12-05, debug kernel picker** | **161 unit / 7 WebKit smoke checks passed** with a required WebGPU adapter. Covered both kernels accumulating, live switch without page reload, selection persistence across device recovery, and normal WebGL rendering. Rebuilt the public packages locally. An unavailable-WebGPU startup probe made no request for the WebGL bundle. |
| **2026-12-05, native Safari 27.2** | Both kernels rendered the demo in separate foreground runs. The earlier Playwright WebKit zero-sample stall was not reproduced. See [rendering](RENDERING.md#in-app-path-tracing) for buffer sizes, budgets and timing limits. |
| **2026-12-04, WebGPU tracer 0.0.30** | Both public builds produced locally, with byte-identical tracked WebGL assets. **163 unit / 7 WebKit smoke checks passed**, with a required WebGPU adapter, worker cancellation on model replacement, progressive samples, pause/resume and renderer handoff. Inspected raster and early tracer frames for both demos in WebKit and a wavefront tracer frame in Chromium. Exercised ARCH GLASS in both browsers on an Apple GPU. |
| 2026-11-29, prior shadow change | 163 unit / 7 browser smoke checks passed. WebKit/WebGPU image pixels confirmed model-region darkening without backdrop changes; OFF/ON restored the 150% model-region image; mode changes and SAVE/RESET checked. Not a real-Safari/all-device certification. |
| 2026-11-28, prior layer fix | Real-adapter WebKit smoke checked FILE interaction and path-tracer progress; 163 units passed. Filtered canvas ordering fixed. |
| 2026-11-12, prior bridge check | Live Safari paced resend reached the native app and began Blender 5.3.0 rendering. This confirms that specific path/run, not all native versions or Blender compatibility. |

Mobile, full visual parity, long-run stability and deployment remain unverified for the new tracer.

## Continue from a new session

1. Read [AGENTS.md](../AGENTS.md), this page and only the relevant topic docs.
2. Inspect Git status and actual source; preserve unrelated changes. Treat the runtime baseline above as dated, not a substitute for checking HEAD.
3. Keep both kernels selectable in the WebGPU-only debug view, with Safari's Megakernel default. The user's December 5 follow-up reached 151 displayed samples with ARCH GLASS on in 86 seconds (Megakernel) and 96 seconds (Wavefront); actual render-buffer dimensions and hardware were not independently captured for that run. Wait for stable Three.js r188, evaluate it, then decide on public WebGPU integration as agreed in [ROADMAP](ROADMAP.md). No public promotion is authorized for the current stage.
4. For renderer work, use the verification matrix in [RENDERING](RENDERING.md). For interchange, start with [IMPORT_EXPORT](IMPORT_EXPORT.md) and its source validators.
5. Close a significant task by updating the affected topic/status/decision documents. Keep `PROJECT_HANDOFF.md` a short index, not another growing journal.
