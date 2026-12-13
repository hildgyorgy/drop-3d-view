# Rendering

Source baseline: **2026-12-13**. Library behavior refers to the pinned packages.

## Backends and maturity

| Path | Role and current boundary |
| --- | --- |
| WebGL raster | Public/default viewer; established presentation path |
| WebGPU raster | Experimental comparison backend with separate calibration and TSL adapters |
| WebGL path tracer | In-app progressive ORIGINAL-mode renderer with pause/resume and a locked camera |
| WebGPU path tracer | Experimental adapter; not declared visually equivalent to WebGL/Cycles |
| Blender/Cycles | Native companion final render, not browser execution |

Ordinary URLs use WebGL. `?rendererDebug=1` requires WebGPU and reports a startup error if it is unavailable. The debug info panel chooses the path tracer kernel while keeping the WebGPU raster preview.

Both renderer graphs pin **Three.js 0.187.0** and build with **Vite 8.2.2**. WebGL uses **three-gpu-pathtracer 0.0.28** and **three-mesh-bvh 0.9.17** through Vite's WebGL aliases. The debug WebGPU graph uses **tracer 0.0.31** and **BVH 0.10.1**. The tracer's browser BVH traversal is shader-based; using WebGPU does not itself mean direct hardware RT-unit access.

## Raster light, color and shadows

- Both previews use subtle HDRI fill/reflections (environment intensity 0.2), a directional sun and a neutral background. The HDRI sun is aligned to the viewer's sun direction. The visible backdrop normally does not show the HDRI image.
- Both renderers output sRGB with ACES tone mapping. Color/emissive textures are sRGB; normal and packed data textures are linear. Physical pixel size and CSS viewport size differ on Retina devices.
- Environment preparation precedes showing a new model, preventing a late lighting jump. If the default HDRI cannot load, direct light remains. Shared decoded HDR data is clamped to ±65504 before half-float GPU upload; this avoids the previously observed iOS black-preview failure.
- Sun shadow maps update on demand after model/sun/group/section changes, not on every idle/camera frame. Keep shadow invalidation connected to scene edits.
- WebGL/WebGPU shadow-catcher appearance is calibrated separately. WebGPU keeps its shadow pipeline allocated when SHADOW/WIRE toggles change; toggling only the contribution avoids stale depth-texture/shader state.
- B&W uses thresholded direct sunlight, avoiding HDRI fill erasing self-shadows. Glass/cutouts have dedicated behavior; black-background mode is reversible.

## Experimental water preview

Workbench WATER replaces the selected connected planar patch of a mesh for
the raster ORIGINAL draw only. Three.js r187 uses `Water2` (512×512 planar reflection and refraction
passes) on WebGL and `Water2Mesh` (planar reflection and viewport refraction)
on WebGPU. Both use local procedural ripple maps with an eight-metre repeat
and a flow speed of 0.17 metres per second.
When generating the maps, a periodic coordinate warp bends wave crests
and their amplitudes vary across the tile to soften conspicuous bands.
Gentle normal slopes and anisotropic mip filtering reduce shimmer at grazing
angles. A raster depth bias gives the water priority over coincident triangles
without raising the waterline. The pass is
skipped for hidden groups, SECTION, other display styles and path tracing. The
source material and geometry remain the basis for export. The pinned WebGPU
adapter uses three depth-weighted taps from a shared viewport capture to soften
moving refraction edges. Foreground samples fall back to the undistorted
background at the current pixel. As in the r187 pool demo, the water draws
after other transparent objects so orbiting does not reorder its viewport
capture relative to them. The adapter also collects the add-on's
reflector nodes for disposal with the preview. Both add-ons mirror along the
water mesh's transformed local +Z, and the adapters align the Fresnel normal
with the same plane. For a closed shell, the raster preview hides the rest of
that shell to avoid competing with surrounding walls. Open or disconnected
geometry outside the selected patch is retained.

## Experimental grass preview

GRASS uses the Workbench's shared-material selection and raster-only replacement.
World-space procedural colour covers all matching meshes without repeating a
source tile. Upward-facing triangles get deterministic area-weighted instances
of short grass tufts. Density multiplies the default tuft count from 0× to 10×,
with up to 60,000 instances per material at 10×. Blade width and nominal height
are independent controls.
Grass receives scene shadows. The preview skips SECTION, hidden groups and
path tracing. It adds no asset downloads.

## WebGPU tuning

Debug WEBGPU TUNING exposes **GLASS BLUR**, 0–1, default **0.25**. Changes update a shared shader uniform live without rebuilding or recompiling; SAVE/COPY JSON/RESET include `glassBlur`. 1 restores upstream mip selection, 0 removes roughness-driven mip blur (texture filtering remains). Like other tuning controls, it is disabled during path tracing. `webgpu-lab/transmission-blur.js` injects the uniform with a version-checked Vite transform targeting only Three.js' raster `getTransmissionSample`; authored materials, exports and path-tracer shading are unchanged. This globally reduces rough transmission blur in the WebGPU raster preview, including intentionally rough glass.

`full-tuning.js` supplies baked preview defaults outside debug too. Debug exposes WEBGPU TUNING, SAVE/COPY JSON/RESET; browser overrides use `drop-view-webgpu-tuning-v3`. Controls are disabled while path tracing. These are preview controls, not Cycles quality settings or portable material properties.

Current defaults:

| Keys | Values |
| --- | --- |
| exposure / brightness / contrast / saturation | 1 / 1 / 1.1 / 1 |
| whiteSurface / whiteGlassTransparency / bwGlassTransparency | 0.9 / 85% / 96% |
| skyFill / groundBounce | 1 / 0.9 |
| shadowStrength / sunStrength / backdrop | 1 / 3 / 2 |

**SHADOW STRENGTH** jointly adjusts model-received and ground-catcher shadows. 100% preserves the existing image. Below it, native sun shadow intensity decreases; 100–200% adds an artistic shadow-mask-based darkening, including indirect fill only in shadowed model fragments, and raises ground-catcher opacity. It does not lower sun/HDRI/hemisphere intensity. The extra RGB adjustment excludes non-tone-mapped materials, including binary B&W; already black ink cannot become darker. It is not a physically stronger light-transport simulation and is not exported to GLB/Cycles.

`full-shadow-strength.js` reuses the sun's existing ShadowNode through renderer context hooks. Lighting builds lazily: getOutput must defer mask lookup through a TSL Fn. No extra shadow map/pass is introduced. Preserve chosen strength across SHADOW OFF/ON and WIRE transitions.

Non-neutral screen tuning uses a CSS filter on the WebGPU canvas. That creates a stacking context. The canvas must precede `#viewerUI` because adaptive-label CSS deliberately releases the UI's z-index after loading. Appending a filtered canvas last previously hid/intercepted every control.

## In-app path tracing

Both adapters temporarily replace preview lighting with the active HDRI and restore it on exit. Camera navigation is deliberately locked while accumulating; compose in ORIGINAL first. Path-tracer samples are never stored in GLB or `.dvrender`.

For WebGL tracing, an exported valid sun couples both direction and height to the HDRI; without one, the HDRI keeps its native sun elevation and only the azimuth follows the control. SUN HEIGHT then affects raster ORIGINAL only. The WebGPU adapter has its own environment-rotation path; do not assume the same coupling without checking it.

WebGL (`js/view/photo1.js`) builds the BVH asynchronously in a cancellable worker, uses stable noise, default 6 bounces / 10 transmissive bounces and observes imported render targets. Its meter-UV compatibility path clones geometry and aliases UV1 temporarily; original UV0 is not destroyed. Mixed UV-channel materials remain a visual-check case. The library texture-array default is 1024×1024 per layer; do not assume original 4K images imply 4K tracer sampling.

WebGPU (`full-photo.js`) uses the asynchronous `setScene` API and builds missing geometry BVHs in workers. The adapter aborts the pinned tracer's pending build before disposal and ignores results from stale activations. It retains the full canvas resolution. Raising the general bounce limit from 6 to **12** resolved the abrupt darkening behind overlapping glass in the user's December 5 scene. The separate alpha-pass limit is **10**. The user selected clear-glass roughness **0.01** and `filterGlossyFactor = 0.35` after comparing local renders. Adaptive frame budgeting is off with the viewer's r187 renderer, which does not enable GPU timestamp tracking. Vite warns about the optional r188 `GPUTimer` export on r187. The tracer checks for it and uses its r187 code path when the export is absent. Imported target parity, in-app OIDN, large-scene memory and long-run stability remain open.

Upstream 0.0.31 fixes UV1 texture sampling, opaque texture alpha handling, shared-index and multi-material geometry cases, and Firefox shader compilation. The release requires BVH 0.10.1. See the [tagged release](https://github.com/gkjohnson/three-gpu-pathtracer/releases/tag/v0.0.31).

The kernel picker remembers the last explicit choice in local storage. With a fresh profile, Safari uses Megakernel and other browsers use Wavefront. A switch during tracing restarts accumulation in place and retains the model, camera and viewer edits. The December 4 WebKit wavefront stall could not be reproduced in subsequent WebKit and native Safari 27.2 runs.

Desktop Safari uses a 500,000 megakernel or 750,000 wavefront frame budget. Both kernels use the library's 250,000 budget on other browsers and touch devices. The budget changes how much work a render step covers. Canvas resolution, sample targets and bounce counts stay fixed.

December 5 performance checks used Three.js r187 and WebGPU tracer 0.0.30 on an Apple GPU:

- **Playwright WebKit, megakernel tuning.** Separate eight-second windows at 3456×2168 with ARCH GLASS off measured **1.70 → 2.89 samples/s** on `demo_house` and **1.71 → 2.99 samples/s** on `demo_house_2` at 250,000 → 500,000. The 95th-percentile animation frame interval stayed around 18–19 ms. At 750,000, the megakernel improved on the second demo and fell to 1.26 samples/s with a 69 ms 95th-percentile interval on the first. This result motivated the 500,000 megakernel budget.
- **Native Safari 27.2, user timing.** On `demo_house_2`, the user reported about 150 displayed samples in **75 s for WebGL**, **88 s for the pre-tuning WebGPU megakernel**, and **53 s for the tuned megakernel**. The tuned runs took 53 s with ARCH GLASS off and on. These were separate runs on one machine.
- **Native Safari 27.2, instrumented kernel trial.** At 2304×1838 on `demo_house_2`, separate foreground runs reached about **5.6 samples/s with wavefront at 750,000** and **4.9 samples/s with megakernel at 500,000** after startup. All 20 wavefront compute pipelines completed, GPU queue completion and sample readback progressed, and the run reported no GPU errors. A prior hidden-tab probe stopped at compilation and is excluded from that comparison.

The native kernel comparison was short and used one model. Keep Safari's megakernel default pending repeatable foreground results across representative scenes. If the wavefront stall returns, capture page visibility, the tracer stage, pipeline completion and GPU/sample readback separately.

The former WebGL debug SAVE IMAGE control is unavailable in the WebGPU-only debug view. `.dvrender` export captures a new scene for another render, not continuation of the accumulated image.

## Glass, workarounds and their limits

The WebGPU path tracer uses roughness **0.01** for clear-glass materials marked by the exporter. It applies the value during synchronous material capture and immediately restores the authored roughness for preview and export. The setting is active at `?rendererDebug=1` and applies independently of ARCH GLASS. The temporary `glassRoughness` URL argument was retired after the comparison.

| Mechanism | Scope, reason and reconsideration |
| --- | --- |
| Physical thin glass | Keep transmission/IOR distinct from alpha coverage. Recognizable legacy alpha glass may be upgraded safely; cutout/texture transparency must not become glass indiscriminately. |
| WebGL clearcoat compatibility patch | `photo-clearcoat.js` substitutes a stable cosine-based GGX/Smith evaluation for the pinned tracer's acos/tan form. Preserves lacquer instead of deleting it; native Safari previously rendered affected surfaces black. Revalidate patch applicability and GPU appearance on dependency upgrades. |
| ARCH GLASS | Debug WebGPU tracer only, default OFF, no persistence. Entirely marked physical clear-glass meshes temporarily bypass shadow rays. After the async scene build, the adapter captures the flags in a synchronous transform update and immediately restores them. This is a lighting approximation without refractive/tinted shadow transport. |
| GLASS LIGHT | Dormant/hidden WebGL experiment; `GLASS_LIGHT_EXPERIMENT_ENABLED` is false. Emissive marked windows brightened interiors but could glow white in frame and converge noisily. Not a selected production solution. |
| WINDOW LIGHTS | Optional, default off; explicit exporter emitter metadata creates approximate area lights. No claim that these reproduce Archicad's photometric lighting. |
| HDR clear color | The tracer uses the page's neutral background. The WebGPU preview uses a separate HDR-scaled backdrop. Upstream fixed dark background quantization. HDR backdrop parity remains unmeasured. |

**Dated upstream finding (0.0.31, checked 2026-12-13).** The ordinary shadow-ray traversal attenuates partial opacity and stops at an opaque hit. Full-alpha physical transmission still needs separate validation for direct-light shadow transport. Preserve authored opaque-alpha physical glass. See the [tagged traversal code](https://github.com/gkjohnson/three-gpu-pathtracer/blob/v0.0.31/src/webgpu/nodes/PathtracerBVHComputeData.js#L596).

## Verification and release discipline

Use the shared demos plus a textured/lacquered model, clear-glass interior, mixed alpha cutouts, curved meter-UV surface and fixed-size orthographic package. Check normal WebGL and debug WebGPU separately, and real Safari where relevant. Include Workbench sphere, pause/resume, controls after load, live kernel switching, device recovery, shadow toggle/mode transitions and fixed/Retina image framing.

Historical WebKit GPU/image checks and current test scope are in [STATUS](STATUS.md). Browser-render comparisons, installed native-app compatibility and long-running memory tests are distinct from a successful build or unit suite. Upstream adoption must preserve the existing WebGL path even if a future package removes its WebGL tracer; see [roadmap](ROADMAP.md).
