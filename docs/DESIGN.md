# Design and interaction intent

The product should stay **quick, fresh and easy to handle during a live architectural presentation**. The user has presented real concept designs with it; preserving that ease matters more than adding a broad suite of controls.

## Hierarchy

- The model is the main content. Keep controls around its edges and disclose optional tools only when needed.
- Use short English, uppercase, monospace UI labels with deliberate letter spacing. Neutral light surfaces, restrained dashed borders and red actions/active states form the existing visual system.
- Do not add routine success paragraphs, developer implementation details or large explanation panels to ordinary workflows. Keep meaningful errors, owner-policy messages, compatibility notices and progress.
- Existing CSS tokens (`--edge`, tool-panel dimensions, colors and typography) are the baseline. Do not redesign unrelated UI while fixing a feature.

## Navigation and presentation

ORBIT/FLY, PERSP/AXON/ORTHO and ORIGINAL/WHITE/HIDDEN/WIRE/B&W are distinct choices. Preserve the current direction when appropriate; ZOOM ALL fits without resetting group visibility or projection. Double-click centers a model point; ORTHO centering must not accidentally rotate the view.

Compose in raster ORIGINAL before PATH TRACER. Camera locking during accumulation is intentional. In-app tracing remains a useful one-button tool even with the native final renderer available.

GROUPS operates on exported top-level groups. SECTION is a viewer inspection tool; do not imply its cut geometry is automatically exported as a render scene. TAPE MEASURE is a light overlay with two draggable endpoints, not a CAD dimensioning system.

## Panels and ownership

- **FILE** owns GLB import/export only. Its compact, content-height popup opens 12 px below the FILE button, aligned to it and constrained to the viewport; it follows resizing.
- **i** contains About, credits, support and four experimental tools ordered as MATERIAL WORKBENCH, TAPE MEASURE, RENDER WITH BLENDER and SUN STUDY.
- SUN STUDY uses the shared nonmodal tool panel at the left edge on desktop. It opens in HIDDEN with a quick eased zoom to fit the dome. The dome shows light-gray altitude and azimuth lines, black month arcs, dashed solar-hour curves and a yellow sun marker. Altitude degrees follow the rings along the north meridian of the dome. The base projections carry no labels. Azimuth degrees sit on the black radial dividers in a narrow band inside the red cardinal letters. Small English month and solar-hour labels align with their own curves. Diagram text uses the menu’s monospace font family. Drag the base circle to turn the red triangular north marker. Drag the sun marker, click an hourly dot on the active path or scrub the time slider to see shadows move. Hover an hourly dot to read its time.
- Workbench and Blender panels share a dashed, translucent nonmodal finish. Desktop tool width is 342 px; short/narrow viewports reduce/scroll usable space. No full-screen dimming backdrop.
- Close with X or Escape while the panel has focus. Corner menus also close on model-area interaction. Do not assume every tool panel shares the corner-menu dismissal rules.
- Blender tools have **IMPORT / EXPORT** and **RENDER** tabs. The first opens/saves `.dvrender`; the second owns download/setup, connection, render quality and job controls.
- On phones/tablets, hide RENDER and its content, retaining the first tab. Handle iPad's desktop-mode identity; a narrow Mac/Windows browser must retain native-render controls.

## Material Workbench

Click a surface to edit its shared material, with a large independently rotatable material sphere. APPLY / UNDO / RESET are the core actions; saving belongs to FILE → SAVE GLB, not another Workbench save button. Source files remain untouched.

The map box is compact: type selector plus filename on each dense row, with centered ADD MAPS. Accept a full package or individual replacements. Unrecognized names stay available for manual assignment; do not silently throw away otherwise valid images. See [Workbench specification](../webgpu-lab/MATERIAL-WORKBENCH.md) for role precedence and map conversion.

GLASS is a deliberate clean material conversion, not a cosmetic checkbox layered over inherited emission/maps. Owner editing policy must remain visible and understandable; do not turn it into a claim of copy protection.

## Adaptive labels and layering

Non-red overlay words use `mix-blend-mode: difference`. Safari fallback samples beneath labels approximately twice a second and selects dark/light ink; it is a visual aid, not a certified contrast guarantee. Red states, slider thumbs and colored controls stay unchanged.

Do not introduce transforms/stacking contexts that isolate blending, or put a filtered/positioned render canvas after the adaptive UI. The 2026-11-28 WebGPU regression made controls invisible and unclickable after model load. `css/adaptive-contrast.css`, both contrast samplers and `js/view/render-frame.js` are relevant to layout changes.

## Render feedback

Keep preparation, sending, accepted/queued, rendering and finished states distinct. A successful connection ping is not a successful upload. Background status refresh must not erase a submission error. Show actual image pixels/sample limits, preserve accepted job settings and use safe retry of the same snapshot.

The user composes and selects ordinary render resolution by resizing the app window. Do not replace this workflow with arbitrary automatic downsizing. Native denoise/adaptive toggles are circular black/red controls, both initially ON; these do not tune the in-app path tracer.
