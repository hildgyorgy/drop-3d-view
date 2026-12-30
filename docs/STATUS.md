# Current project status

**Reviewed: 2026-12-30.** Application **2.0.0**. The local viewer uses WebGPU with Three.js **r188**, tracer **0.0.31** and BVH **0.10.1**. Publication and installed browser coverage are separate from the local build.

## Implemented and established

- WebGPU viewer: GLB open/drop, common demos, display styles, orbit/fly, perspective/parallel/orthogonal cameras, fit/point-centering, groups and sectioning.
- **CONTROLS → GROUND LEVEL** moves the raster shadow plane and clips model geometry below it. The offset is measured in metres and resets on model load. See [ground level](RENDERING.md#ground-level).
- Public views always use **TRANSMITTED GLASS SHADOWS** and **LAYERED GLASS** in raster ORIGINAL and **ARCH GLASS** for exporter-marked clear glazing in the WebGPU path tracer. All three switches are debug-only and start off there. See [glass rendering](RENDERING.md).
- Standalone Workbench: applied material edits, clean glass conversion, source textures, dense editable map categories, DX normal conversion, separate/ARM AO, undo/reset and patched-copy GLB export. Demos are editable but cannot be saved; explicit owner policy can disable editing.
- `.dvrender` flattened v1 export/open: current GLB, view/frame, targets, optional embedded HDRI and thumbnail. No old render station or sample accumulation transfer.
- Extension/native companion client: automatic Safari/Chromium discovery, approval, chunked snapshots, frozen quality, safe retry, status/cancel/reveal. Render jobs execute in the companion project.
- File popup anchored beneath FILE; Blender scene import/export retained on phones/tablets while the local RENDER tab is hidden.

- **SUN STUDY** is complete for interactive raster sun and shadow studies and remains the fourth tool under **i → Experimental features**. It opens in HIDDEN with the 3D dome framed. Drag the base ring to rotate model north or the sun marker to change the time and shadows. Hover an hourly dot to read its time and click to jump to it. The panel sets the site, date and time and animates the daylight hours. Live GeoNames place search requires a configured Web Services username. See [sun study](RENDERING.md#sun-study).

## Implemented but experimental / bounded

- Workbench WATER previews one active connected planar patch in raster ORIGINAL. The preview uses r188 Water2Mesh with gentle, varying ripples. UNDO and REMOVE WATER are reversible. The selected plane persists as GLB metadata in saved copies and `.dvrender` snapshots. Path tracing and Cycles use the underlying geometry and material.

- Workbench GRASS previews every mesh sharing the selected GLB material in raster ORIGINAL. It adds procedural colour, filtered surface detail and slowly swaying, curved blades with adjustable density (0×–10×, default 1×), width and height. The lawn-wide layer has four times the original tuft count at each setting, and a camera-local layer adds density and blade shadows out to 4.4 m. The preview is reversible and session-only.

- WebGPU path tracing uses **12 general bounces**, **0.01 roughness** for exporter-marked clear glass, and **0.35 glossy filtering**. The user selected these values after checking overlapping glass and detail through the windows.

- WebGPU raster preview: live **GLASS BLUR** slider in debug WEBGPU TUNING, 0–1, default **0.25**; SAVE/COPY JSON/RESET supported. Material/export data and path tracing unchanged.

- Both URLs use the same WebGPU bundle. Debug keeps a persistent Wavefront/Megakernel choice and live tuning. The normal view uses built-in defaults.
- Desktop Safari defaults to the 500,000-budget Megakernel and offers Wavefront at 750,000. Foreground native Safari 27.2 ran both kernels on one demo. Sustained performance and repeatability across scenes remain open. See [measurements](RENDERING.md#in-app-path-tracing).
- SHADOW STRENGTH 0–200% jointly affects model and ground; >100% is artistic. Extra darkening is excluded for non-tone-mapped/binary B&W output.
- WINDOW LIGHTS is optional and defaults to off.
- TAPE MEASURE: one 3D segment, no snapping, source-scale dependent, not exported/persisted across model changes or GPU recovery. Real mobile interaction needs further checking.
- Website embed: same-origin host model → origin-checked viewer iframe, inline/fullscreen pilot; no hosted-model sharing service.

## Known limitations and open questions

1. **Physical glass:** WebGPU tracer 0.0.31 still uses opacity to attenuate ordinary shadow rays. Full transmission/IOR shadow transport remains open and ARCH GLASS is an approximation. Preserve authored physical glass.
2. **Render targets:** the in-app tracer uses an imported sample cap and general bounce target. The separate transmissive bounce target applies to the Cycles job, and the viewer has no in-app OIDN. See [rendering](RENDERING.md).
3. **Memory/stability:** large-model/long-run memory behavior is not resolved by upstream release notes. A prior parallel GPU run produced Metal `Impacting Interactivity` device loss; recovery worked, but long-run stability is not certified.
4. **Safari visuals:** targeted checks have passed, but a full representative LACQUERED/glass/PMREM/sphere/UV/fixed-Retina-frame parity matrix remains uncompleted. Distinguish real Safari from Playwright WebKit.
5. **Texture mapping:** box projection can seam on curves; occupied UV1 and shared geometry needing incompatible meter UVs are refused. Mixed-channel tracing merits broader visual tests. Anti-tiling and explicit texture-memory policy are deferred.
6. **Compatibility:** current package decoder requires producer identity and rejects old dual-model/edit-history layouts. Missing thumbnail/HDRI/frustum fields have specific fallbacks; do not promise arbitrary legacy-v1 compatibility.
7. **Native distribution/support:** companion source docs describe macOS releases and a Windows prototype; installed builds, signing, supported Blender versions and store distribution are not audited here. Older handoff claims that all of this is future work were stale.
8. **Separate website:** support-page coverage of newer workflows was not checked or changed in `app-support`.

## Verification ledger

| Date / scope | Evidence and limit |
| --- | --- |
| **2026-12-30, fourfold GRASS base density** | Public build, 167 logic checks and 14 real-adapter Playwright WebKit smoke checks passed. Logic checks verified the 240,000 base-tuft limit at 10× and the separate tile density. The grass smoke check covered the 1× default, 0× and 10×, removal and undo. Matched ground-level Demo 1 captures compared the lawn-wide density at 10× with a 4.4 m foreground transition. Motion timing covers the earlier variants below. |
| **2026-12-30, 6 m GRASS and breeze** | Public build, 167 logic checks and 14 real-adapter Playwright WebKit smoke checks. The same three Demo 1 motion runs averaged 59.7 FPS, compared with 60.0 FPS at 4.4 m. The 95th-percentile frame interval was 18 ms in both versions, with one 89 ms frame in the new runs. Fixed-camera captures confirmed wind motion and compared the extended blade shadows at the same wind phase. Native Safari, mobile and larger sites remain unmeasured. |
| **2026-12-30, extended GRASS reach** | The dense layer now tapers out at about 4.4 m. Public build, 167 logic checks and two real-adapter WebKit smoke checks covering grass and ground clipping. The same Demo 1 motion comparison averaged 60.0 FPS across three runs with a 95th-percentile frame interval of 18 ms. The result remains near the browser's frame-rate ceiling. |
| **2026-12-30, camera-local GRASS** | Public build, 167 logic checks and 14 Playwright WebKit smoke checks with a real adapter. Motion comparison on Demo 1 at 3456 × 2160 on M1 Max, 24 cm camera height, 10× density, 25% width and 10 cm blade height. Three runs per version sustained 59.4 FPS on average at the 60 FPS browser cadence. The 95th-percentile frame interval was 17 ms before and 17–18 ms after. Same-camera captures with and without the local shadow draw show blade shadows in the foreground. Native Safari, mobile, and larger sites remain unmeasured. |
| **2026-12-30, GRASS appearance** | Public build, 166 logic checks and 14 Playwright WebKit smoke checks with a real adapter. The grass check covers 0× and 10×, removal and undo. Before/after Demo 2 captures at 1× show finer surface detail and the terrace shadow retained. Native Safari, mobile and large-lawn performance remain unverified. |
| **2026-12-30, GROUND LEVEL** | Public build, 166 logic checks and 14 WebKit smoke checks with a real adapter. The ground check covers layered glass, HIDDEN edges, a simultaneous SECTION and reset on model load. Perspective captures on Demo 2 show the shadow moving at −1 m and the terrain base disappearing at +2 m. |
| **2026-12-30, completed SUN STUDY** | Public build, 166 logic checks and 13 WebKit smoke checks with a real adapter. The Sun Study check covers the site lookup with a fixed response, north dragging, hour jumps, shadow updates, guide visibility and BLACK BACK. Native Safari and touch dragging remain unverified. |
| **2026-12-30, live GeoNames search** | The configured Web Services account returned Adyliget in the local WebKit viewer over HTTPS. Selecting it filled the coordinates and the Europe/Budapest zone. June 21 used UTC+2 and December 21 used UTC+1. |
| **2026-12-25, 3D solar dome and place search** | Local production build, 164 logic checks and 13 WebKit smoke checks with a real adapter. The demo showed the dome in perspective and top view. Dragging the base moved the red north arrow and numeric bearing. Searching for Pécs without accents populated the coordinates and switched between UTC+2 and UTC+1 on the seasonal dates. Native Safari and touch dragging remain unverified. |
| **2026-12-25, SUN STUDY** | Local production build, 163 logic checks and 13 WebKit smoke checks with a real adapter. The demo confirmed the fourth menu entry, nonmodal panel, both projections, daylight playback and the raster lighting change below the horizon. Native Safari and mobile remain unverified. |
| **2026-12-25, public glass settings** | Local production build, 160 logic checks and 12 real-adapter WebKit smoke checks. Public raster captures confirmed tinted light, preserved opaque mullion coverage and visible overlapping panes. The public tracer accumulated samples with its debug controls hidden. Public ARCH GLASS image parity and native Safari remain unverified. |
| **2026-12-21, layered glass in r188** | Local production build, 160 logic checks and 12 WebKit smoke checks with a real adapter. Pixel comparisons confirmed that the rear pane became visible through the front pane with two double-sided panes of opposite winding. Checked both transmitted shadow settings and switching layered glass off again. The reported architectural model and native Safari remain unverified. |
| **2026-12-21, transmitted glass shadows in r188** | Local production build, 160 logic checks and 11 WebKit smoke checks with a real adapter. An opaque mullion behind the tinted pane kept its floor shadow while nearby direct light picked up the pane's color. Turning the switch off restored the original output. The effect applies only in ORIGINAL. |
| **2026-12-21, r188 WebGPU migration** | Local production build, 160 logic checks and 10 WebKit smoke checks with a real adapter. Covered startup failure without WebGPU, raster water and grass, Workbench glass and maps, both tracer kernels, BVH cancellation, recovery handoff and scene package framing. Native Safari, mobile and long-running stability remain open. |
| **2026-12-13, WebGPU tracer 0.0.31 and BVH 0.10.1** | Rebuilt both public packages locally. Generated WebGL files were byte-identical. All 169 unit checks and 13 WebKit smoke checks passed with a required WebGPU adapter, including both kernels accumulating, live switching, BVH worker cancellation and the viewer's recovery flow. A Workbench UV1 checker texture on DEMO 2 was visible in the raster reference and in both traced images. Native Safari, Firefox and long-run stability were not checked. |
| **2026-12-06, Workbench WATER and GRASS** | User accepted the final water appearance and grass controls. Both renderer packages rebuilt, with 169 unit checks and six focused WebKit smoke checks passing with a required WebGPU adapter. Checked pool animation during orbit, vertical water save/reopen/removal and shared-material grass at 10×. Inspected lawn captures and compared before/after pool renders on WebGL and WebGPU. Large-lawn frame rate, larger pools, native Safari and mobile remain unverified by these checks. |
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
2. Inspect Git status and actual source, and preserve unrelated changes. Check HEAD against the dated status above.
3. Check native Safari, Chromium and mobile compatibility for the r188 viewer. Then evaluate the Sunlit Hall lighting features separately, as described in [ROADMAP](ROADMAP.md).
4. For renderer work, use the verification matrix in [RENDERING](RENDERING.md). For interchange, start with [IMPORT_EXPORT](IMPORT_EXPORT.md) and its source validators.
5. Close a significant task by updating the affected topic/status/decision documents. Keep `PROJECT_HANDOFF.md` a short index, not another growing journal.
