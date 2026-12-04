# Rendering

Source baseline: **2026-12-04**; library behavior below refers to the pinned packages, not every future Three.js/WebGPU release.

## Backends and maturity

| Path | Role and current boundary |
| --- | --- |
| WebGL raster | Public/default viewer; established presentation path |
| WebGPU raster | Experimental comparison backend with separate calibration and TSL adapters |
| WebGL path tracer | In-app progressive ORIGINAL-mode renderer; pause/resume, locked camera, debug PNG capture |
| WebGPU path tracer | Experimental adapter; not declared visually equivalent to WebGL/Cycles |
| Blender/Cycles | Native companion final render, not browser execution |

Ordinary URL and AUTO always choose WebGL. `?rendererDebug=1` initially selects WebGPU unless a valid manual AUTO/WEBGL/WEBGPU choice was saved. Explicit WebGPU requires `navigator.gpu`; without it, startup offers a recoverable error/selection path rather than silently pretending to use WebGPU. Touchscreen/viewport width does not choose the renderer.

Current `webgpu-lab/package.json` pins: **Three.js 0.187.0**, **three-gpu-pathtracer 0.0.28**, **three-mesh-bvh 0.9.17**, **Vite 8.2.2**. The lockfile fixes transitive dependencies. The tracer's browser BVH traversal is shader-based; using WebGPU does not itself mean direct hardware RT-unit access.

## Raster light, color and shadows

- Both previews use subtle HDRI fill/reflections (environment intensity 0.2), a directional sun and a neutral background. The HDRI sun is aligned to the viewer's sun direction. The visible backdrop normally does not show the HDRI image.
- Both renderers output sRGB with ACES tone mapping. Color/emissive textures are sRGB; normal and packed data textures are linear. Physical pixel size and CSS viewport size differ on Retina devices.
- Environment preparation precedes showing a new model, preventing a late lighting jump. If the default HDRI cannot load, direct light remains. Shared decoded HDR data is clamped to ±65504 before half-float GPU upload; this avoids the previously observed iOS black-preview failure.
- Sun shadow maps update on demand after model/sun/group/section changes, not on every idle/camera frame. Keep shadow invalidation connected to scene edits.
- WebGL/WebGPU shadow-catcher appearance is calibrated separately. WebGPU keeps its shadow pipeline allocated when SHADOW/WIRE toggles change; toggling only the contribution avoids stale depth-texture/shader state.
- B&W uses thresholded direct sunlight, avoiding HDRI fill erasing self-shadows. Glass/cutouts have dedicated behavior; black-background mode is reversible.

## WebGPU tuning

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

WebGPU (`full-photo.js`) currently sets 6/10 bounce counts directly and captures the scene through `setScene`; it does not use all 0.0.28 worker/target APIs. It has no in-app OIDN integration. Do not equate its adaptive frame scheduling with Cycles adaptive per-pixel sampling, or promise imported target behavior identical to the WebGL adapter. Large-scene memory and long-run device stability need measurement.

SAVE IMAGE is currently a debug WebGL feature: repaint/export the accumulated full-resolution result without adding samples or UI. `.dvrender` export captures a new scene for another render, not continuation of that image.

## Glass, workarounds and their limits

| Mechanism | Scope, reason and reconsideration |
| --- | --- |
| Physical thin glass | Keep transmission/IOR distinct from alpha coverage. Recognizable legacy alpha glass may be upgraded safely; cutout/texture transparency must not become glass indiscriminately. |
| WebGL clearcoat compatibility patch | `photo-clearcoat.js` substitutes a stable cosine-based GGX/Smith evaluation for the pinned tracer's acos/tan form. Preserves lacquer instead of deleting it; native Safari previously rendered affected surfaces black. Revalidate patch applicability and GPU appearance on dependency upgrades. |
| ARCH GLASS | Debug WebGPU tracer only, default OFF, no persistence. Entirely marked physical clear-glass meshes temporarily bypass shadow rays. Mixed/unmarked meshes stay unchanged; properties are restored after scene capture. 0.0.28 requires transform and material updates. This is a lighting approximation without refractive/tinted shadow transport. |
| GLASS LIGHT | Dormant/hidden WebGL experiment; `GLASS_LIGHT_EXPERIMENT_ENABLED` is false. Emissive marked windows brightened interiors but could glow white in frame and converge noisily. Not a selected production solution. |
| WINDOW LIGHTS | Optional, default off; explicit exporter emitter metadata creates approximate area lights. No claim that these reproduce Archicad's photometric lighting. |
| HDR clear color | WebGPU preview HDR-scaled backdrop is replaced for the tracer, whose 8-bit background packing otherwise darkens/wraps the color. Revisit when upstream background handling changes. |

**Dated upstream finding (0.0.28, checked November 2026):** shadow rays attenuate alpha-transparent surfaces by opacity. This does not establish general physical transmission/IOR-glass shadow transport or refractive caustics. Preserve authored opaque-alpha physical glass. References: [0.0.28 changelog](https://github.com/gkjohnson/three-gpu-pathtracer/blob/v0.0.28/CHANGELOG.md), [issue 897](https://github.com/gkjohnson/three-gpu-pathtracer/issues/897). A future upgrade must recheck actual source and release status, not treat this limitation as permanent.

## Verification and release discipline

Use the shared demos plus a textured/lacquered model, clear-glass interior, mixed alpha cutouts, curved meter-UV surface and fixed-size orthographic package. Check normal and debug views separately, WebGL and WebGPU, and real Safari where relevant. Include Workbench sphere, pause/resume, controls after load, backend handoff, shadow toggle/mode transitions and fixed/Retina image framing.

Historical WebKit GPU/image checks and current test scope are in [STATUS](STATUS.md). Browser-render comparisons, installed native-app compatibility and long-running memory tests are distinct from a successful build or unit suite. Upstream adoption must preserve the existing WebGL path even if a future package removes its WebGL tracer; see [roadmap](ROADMAP.md).
