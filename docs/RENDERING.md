# Rendering

Source baseline: **2026-12-21**. Library behavior refers to the pinned packages.

## Backends and maturity

| Path | Role and current boundary |
| --- | --- |
| WebGPU raster | Default interactive presentation path |
| WebGPU path tracer | In-app progressive ORIGINAL mode with pause/resume and a locked camera |
| Blender/Cycles | Native companion final render |

The viewer requires WebGPU. `?rendererDebug=1` exposes the kernel picker, WEBGPU TUNING and ARCH GLASS. The normal view uses the built-in calibration.

The bundle uses **Three.js 0.188.0**, **three-gpu-pathtracer 0.0.31**, **three-mesh-bvh 0.10.1** and **Vite 8.4.5**. The browser tracer traverses the BVH in shaders.

## Raster light, color and shadows

- The raster preview uses subtle HDRI fill/reflections (environment intensity 0.2), a directional sun and a neutral background. The HDRI sun is aligned to the viewer's sun direction. The visible backdrop normally does not show the HDRI image.
- The viewer outputs sRGB with ACES tone mapping. Color/emissive textures are sRGB; normal and packed data textures are linear. Physical pixel size and CSS viewport size differ on Retina devices.
- Environment preparation precedes showing a new model, preventing a late lighting jump. If the default HDRI cannot load, direct light remains. Shared decoded HDR data is clamped to ±65504 before half-float GPU upload; this avoids the previously observed iOS black-preview failure.
- Sun shadow maps update on demand after model/sun/group/section changes, not on every idle/camera frame. Keep shadow invalidation connected to scene edits.
- The renderer keeps its shadow pipeline allocated when SHADOW/WIRE toggles change; toggling only the contribution avoids stale depth-texture/shader state.
- B&W uses thresholded direct sunlight, avoiding HDRI fill erasing self-shadows. Glass/cutouts have dedicated behavior; black-background mode is reversible.

## Experimental water preview

Workbench WATER replaces the selected connected planar patch in raster ORIGINAL using
r188 `Water2Mesh`, with planar reflection and viewport refraction. Its local procedural
ripple maps have an eight-metre repeat and a flow speed of 0.17 metres per second.
When generating the maps, a periodic coordinate warp bends wave crests
and their amplitudes vary across the tile to soften conspicuous bands.
Gentle normal slopes and anisotropic mip filtering reduce shimmer at grazing
angles. A raster depth bias gives the water priority over coincident triangles
without raising the waterline. The pass is
skipped for hidden groups, SECTION, other display styles and path tracing. The
source material and geometry remain the basis for export. The pinned WebGPU
adapter uses three depth-weighted taps from a shared viewport capture to soften
moving refraction edges. Foreground samples fall back to the undistorted
background. Water draws after other transparent objects. The adapter disposes
the add-on's reflector and aligns its Fresnel normal with the selected plane.
For a closed shell, the raster preview hides the rest of that
shell to avoid competing with surrounding walls. Open or disconnected
geometry outside the selected patch is retained.

## Experimental grass preview

GRASS uses the Workbench's shared-material selection and raster-only replacement.
Broad world-space colour variation covers all matching meshes. A second
procedural texture adds centimetre-scale detail at a fixed world scale across
meshes. Anisotropic mip filtering softens that detail at distance and at
grazing angles. The textured ground is visible at all density settings.
Upward-facing triangles get deterministic, area-weighted instances of narrow,
curved blades. The blades use the ground palette with a subtle root-to-tip
gradient and nearly up-facing normals. DENSITY ranges from 0× to 10× and
defaults to 1×. The lawn-wide layer uses four times the original reference
count at each slider value, with up to 240,000 base instances per material at
10×. Nearby 2.25 m tiles add deterministic, jittered tufts from the same
geometry at their own rate, scaled directly by the slider.
Their height tapers into the surface between 1.7 m and 4.4 m from the camera,
and neighbouring tiles reuse existing instances as the camera crosses a tile
boundary. Blade width and nominal height are independent controls. Two slow
world-space waves bend the blades in the vertex shader. Roots stay planted and
the largest tip displacement is on the order of a centimetre.

The ground and blades receive scene shadows. A separate 4096² depth map
captures nearby tufts in the sun's direction. The result softens direct sun on
the grass material and fades between 3.3 m and 4.4 m. It follows the scene's
shadow strength and ground clipping. The map uses the same vertex deformation
as the visible blades. It refreshes after tile, sun or clipping changes, and
at most about seven times per second for wind alone. The preview skips
SECTION, hidden groups and path tracing. It adds no asset downloads.

## WebGPU tuning

Debug WEBGPU TUNING exposes **GLASS BLUR**, 0–1, default **0.25**. Changes update a shared shader uniform live without rebuilding or recompiling; SAVE/COPY JSON/RESET include `glassBlur`. 1 restores upstream mip selection, 0 removes roughness-driven mip blur (texture filtering remains). Like other tuning controls, it is disabled during path tracing. `webgpu-lab/transmission-blur.js` injects the uniform with a version-checked Vite transform targeting only Three.js' raster `getTransmissionSample`; authored materials, exports and path-tracer shading are unchanged. This globally reduces rough transmission blur in the WebGPU raster preview, including intentionally rough glass.

`js/view/webgpu-tuning.js` supplies the preview defaults. Debug exposes WEBGPU TUNING with SAVE, COPY JSON and RESET. Browser overrides use `drop-view-webgpu-tuning-v3`. Controls are disabled while path tracing and affect the local preview.

**TRANSMITTED GLASS SHADOWS** is always enabled in public raster ORIGINAL. The debug switch starts off on reload and RESET. When enabled, physical glass participates in Three.js r188's transmitted shadow map. The approximation uses the pane's base color and transmission, including the corresponding textures, to tint and attenuate direct light along the original shadow direction. See the [Three.js shadow material API](https://threejs.org/docs/pages/NodeMaterial.html#castShadowNode).

The transmitted map stores the closest caster toward the sun. The renderer also captures opaque depth from the same sun camera, excluding the participating glass materials. Opaque depth limits the light reaching the receiver even where a pane overlaps a solid frame in projection. Both maps update on the sun's existing shadow invalidation schedule.

**LAYERED GLASS** is always enabled in public raster ORIGINAL. The debug switch starts off on reload and RESET. Three.js r188 normally samples a shared opaque background for transmission. Layered glass refreshes that texture before each front transmission draw so a pane can show a farther pane already drawn in camera-depth order. Thin double-sided glass uses a single sorted draw to handle opposite face windings. The cost scales with viewport size and glass draw count. Intersecting surfaces and thick solids remain cases for visual evaluation. See the [Three.js transmission sampler](https://github.com/mrdoob/three.js/blob/r188/src/nodes/functions/PhysicalLightingModel.js#L63).

Current defaults:

| Keys | Values |
| --- | --- |
| exposure / brightness / contrast / saturation | 1 / 1 / 1.1 / 1 |
| whiteSurface / whiteGlassTransparency / bwGlassTransparency | 0.9 / 85% / 96% |
| skyFill / groundBounce | 1 / 0.9 |
| shadowStrength / sunStrength / backdrop | 1 / 3 / 2 |

**SHADOW STRENGTH** jointly adjusts model-received and ground-catcher shadows. 100% preserves the existing image. Below it, native sun shadow intensity decreases; 100–200% adds an artistic shadow-mask-based darkening, including indirect fill only in shadowed model fragments, and raises ground-catcher opacity. It does not lower sun/HDRI/hemisphere intensity. The extra RGB adjustment excludes non-tone-mapped materials, including binary B&W; already black ink cannot become darker. It is not a physically stronger light-transport simulation and is not exported to GLB/Cycles.

`js/view/shadow-strength.js` reuses the sun's existing ShadowNode through renderer context hooks. Lighting builds lazily, so getOutput defers mask lookup through a TSL Fn. Preserve chosen strength across SHADOW OFF/ON and WIRE transitions.

Non-neutral screen tuning uses a CSS filter on the WebGPU canvas. That creates a stacking context. The canvas must precede `#viewerUI` because adaptive-label CSS deliberately releases the UI's z-index after loading. Appending a filtered canvas last previously hid/intercepted every control.

## In-app path tracing

The tracer temporarily replaces preview lighting with the active HDRI and restores it on exit. Camera navigation locks while samples accumulate. Samples stay in the viewer.

`js/view/photo1.js` builds missing geometry BVHs in workers via asynchronous `setScene`. It aborts pending builds before disposal and ignores results from stale activations. It renders at the full canvas resolution. Default limits are **12 general bounces** and **10 transparent passes**. An opened render package supplies the tracer's sample cap and general bounce limit. Its separate Cycles transmissive-bounce target remains in the package. Clear-glass roughness is **0.01** and `filterGlossyFactor` is **0.35**. The viewer keeps fixed frame budgets on r188 and uses the tracer's native UV1 support.

The kernel picker remembers the last explicit choice in local storage. With a fresh profile, Safari uses Megakernel and other browsers use Wavefront. A switch during tracing restarts accumulation in place and retains the model, camera and viewer edits. The December 4 WebKit wavefront stall could not be reproduced in subsequent WebKit and native Safari 27.2 runs.

Desktop Safari uses a 500,000 megakernel or 750,000 wavefront frame budget. Both kernels use the library's 250,000 budget on other browsers and touch devices. The budget changes how much work a render step covers. Canvas resolution, sample targets and bounce counts stay fixed.

December 5 performance checks used Three.js r187 and WebGPU tracer 0.0.30 on an Apple GPU:

- **Playwright WebKit, megakernel tuning.** Separate eight-second windows at 3456×2168 with ARCH GLASS off measured **1.70 → 2.89 samples/s** on `demo_house` and **1.71 → 2.99 samples/s** on `demo_house_2` at 250,000 → 500,000. The 95th-percentile animation frame interval stayed around 18–19 ms. At 750,000, the megakernel improved on the second demo and fell to 1.26 samples/s with a 69 ms 95th-percentile interval on the first. This result motivated the 500,000 megakernel budget.
- **Native Safari 27.2, user timing.** On `demo_house_2`, the user reported about 150 displayed samples in **75 s for WebGL**, **88 s for the pre-tuning WebGPU megakernel**, and **53 s for the tuned megakernel**. The tuned runs took 53 s with ARCH GLASS off and on. These were separate runs on one machine.
- **Native Safari 27.2, instrumented kernel trial.** At 2304×1838 on `demo_house_2`, separate foreground runs reached about **5.6 samples/s with wavefront at 750,000** and **4.9 samples/s with megakernel at 500,000** after startup. All 20 wavefront compute pipelines completed, GPU queue completion and sample readback progressed, and the run reported no GPU errors. A prior hidden-tab probe stopped at compilation and is excluded from that comparison.

The native kernel comparison was short and used one model. Keep Safari's megakernel default pending repeatable foreground results across representative scenes. If the wavefront stall returns, capture page visibility, the tracer stage, pipeline completion and GPU/sample readback separately.

A `.dvrender` export captures a fresh scene for the companion renderer.

## Ground level

Open **CONTROLS → GROUND LEVEL** to raise or lower the raster shadow catcher from the normalized model base. The signed value is in metres using the GLB scale. The slider range adapts to model height. A positive offset cuts away geometry below the raised level, including edges, workbench surface previews and shadow casters. This is a planar cut with open cross sections. The section tool can be used at the same time. The Sun Study dome base follows the adjusted level.

**RESET** restores 0.00 m. Opening another model or render package also resets the setting. GLB and render package exports keep the full model, and the render package thumbnail uses the default ground. The in-app path tracer requires a reset before starting because its scene builder does not apply the raster clipping plane.

## Sun study

Open **i → Experimental features → SUN STUDY** after loading a model. The diagram and shadows support interactive visual studies in the raster viewer. Opening the panel switches to HIDDEN and frames the dome with a short eased camera move. The dome shares the model camera in perspective, axonometric and orthographic views. Its black base circle is centered on the model bounds and has twice the diameter of the circle enclosing the projected model. Instanced or deformed content uses the enclosing bounds. The light-gray grid uses 1.5 CSS pixel strokes and marks altitudes every 15° through 75°. The red cardinal letters lie beyond the outer azimuth circle and point inward. Drag the base ring to rotate the compass, sun paths and light together. Drag the yellow marker along the selected black daytime path or click one of its whole-hour dots to update the time slider and raster shadows. Hover a whole-hour dot to see its local time. Playback evaluates the sun at fractional minutes on each render frame. Direct sun turns off below the geometric horizon. Existing scene geometry, materials and shadow settings determine the shadow image.

The seasonal presets use March 20, June 21, September 23 and December 21. Both equinox dates use zero solar declination to share an identical path. The marker and light follow that same idealized path, with the selected date's equation of time and UTC offset still determining the position at each clock time. Other dates use the computed solar declination.

Turn off **SHOW DOME GUIDES** to isolate the active sun path, sun marker and model lighting. Grid lines, labels, reference paths, compass and hour dots are hidden together. Four cardinal spokes run from the center to the base circle. The north spoke is red. In **B&W** with **BLACK BACK** on, the sun paths, hour dots, azimuth band, base circle and the east, south and west spokes switch to white. The dome grid, projections, dashed solar-hour curves and labels use gray.

The base plane shows unlabeled projections of the altitude rings. The degree labels sit along the dome’s north meridian, parallel to the altitude rings. The triangular north marker shares the base plane, with its base fitted to the inner ring and its tip on the outer rim. The narrow azimuth band has black borders and radial dividers. Bearing labels appear every 30° clockwise from north, with 0° just beside the north marker. Thin black guides show seven month arcs with paired months at their mean declination and abbreviated English labels. Dashed curves mark equal solar hours and use compact labels such as 8h and 12h. The month and solar-hour labels lie tangent to the dome and follow their respective curves. The solar-hour labels use normal weight and sit outside the ends of the dashed guides, clear of the month arcs. Month labels sit above the curve with clearance from its sunset end at the horizon. The diagram uses the viewer menu’s monospace font family. The active path, time slider and clickable hour dots use the selected date's civil time.

Under **SITE & ORIENTATION**, find a town or city to fill in coordinates and use the civil time zone's offset at local noon on the selected date. You can also enter coordinates and UTC offset manually. Enter a manual offset for a study across an intraday clock change. Fields start with a Budapest example at UTC+1. Numeric model north runs clockwise from world −Z toward +X. The solar preview uses fractional-year equations and a flat geometric horizon. The compass uses geographic directions in both hemispheres. The solar geometry places the midday sun north or south of the site according to latitude and date. The tool displays geometric sun and shade and provides no measured irradiance or compliance report. See [NOAA solar equations](https://www.gml.noaa.gov/grad/solcalc/solareqns.PDF).

Closing the panel, adjusting the manual sun controls, replacing the model, starting the path tracer or exporting a render scene restores normal lighting. The study inputs are session-only. The ordinary sun sliders supply portable view state and render inputs.

FIND sends the query to GeoNames over HTTPS. The viewer requests full-text results across countries and feature classes, with MORE RESULTS paging through the provider's limit. If a selected result omits its time zone, the viewer sends its coordinates to the GeoNames timezone endpoint. Set the application's public GeoNames username in the `geonames-username` meta element in `index.html`. The account must have Web Services enabled. The free service has shared per-account limits, and manual coordinates and UTC offset remain available. [GeoNames search API](https://www.geonames.org/export/geonames-search.html) · [Service terms and attribution](https://www.geonames.org/export/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## Glass, workarounds and their limits

The WebGPU path tracer uses roughness **0.01** for clear-glass materials marked by the exporter. It applies the value during synchronous material capture and immediately restores the authored roughness for preview and export. Both URLs use this roughness independently of ARCH GLASS.

| Mechanism | Scope, reason and reconsideration |
| --- | --- |
| Physical thin glass | Keep transmission/IOR distinct from alpha coverage. Recognizable legacy alpha glass may be upgraded safely; cutout/texture transparency must not become glass indiscriminately. |
| ARCH GLASS | Always enabled in the public WebGPU tracer. The debug switch starts off on page load. Entirely marked physical clear-glass meshes temporarily bypass shadow rays. After the async scene build, the adapter captures the flags in a synchronous transform update and immediately restores them. This is a lighting approximation without refractive/tinted shadow transport. |
| WINDOW LIGHTS | Optional, default off; explicit exporter emitter metadata creates approximate area lights. No claim that these reproduce Archicad's photometric lighting. |
| HDR clear color | The tracer uses the page's neutral background. The WebGPU preview uses a separate HDR-scaled backdrop. Upstream fixed dark background quantization. HDR backdrop parity remains unmeasured. |

**Dated upstream finding (0.0.31, checked 2026-12-13).** The ordinary shadow-ray traversal attenuates partial opacity and stops at an opaque hit. Full-alpha physical transmission still needs separate validation for direct-light shadow transport. Preserve authored opaque-alpha physical glass. See the [tagged traversal code](https://github.com/gkjohnson/three-gpu-pathtracer/blob/v0.0.31/src/webgpu/nodes/PathtracerBVHComputeData.js#L596).

## Verification and release discipline

Use the shared demos plus a textured/lacquered model, clear-glass interior, mixed alpha cutouts, curved meter-UV surface and fixed-size orthographic package. Check the normal and debug views separately, and real Safari where relevant. Include Workbench sphere, pause/resume, controls after load, live kernel switching, device recovery, shadow toggle/mode transitions and fixed/Retina image framing.

Historical WebKit GPU/image checks and current test scope are in [STATUS](STATUS.md). Browser-render comparisons, installed native-app compatibility and long-running memory tests are distinct from a successful build or unit suite. See the [roadmap](ROADMAP.md) for further rendering work.
