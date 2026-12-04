# Current project status

**Reviewed: 2026-12-04.** Application **2.0.0**. Runtime baseline at the start of this documentation cleanup: **`c1f66f4` (`shadow`, 2026-11-29)**, clean `main` matching the local `origin/main` tracking ref. This does not independently verify the live GitHub Pages deployment or a newly fetched remote state.

## Implemented and established

- Public WebGL viewer: GLB open/drop, common demos, display styles, orbit/fly, perspective/parallel/orthogonal cameras, fit/point-centering, groups and sectioning.
- Standalone Workbench: applied material edits, clean glass conversion, source textures, dense editable map categories, DX normal conversion, separate/ARM AO, undo/reset and patched-copy GLB export. Demos are editable but cannot be saved; explicit owner policy can disable editing.
- `.dvrender` flattened v1 export/open: current GLB, view/frame, targets, optional embedded HDRI and thumbnail. No old render station or sample accumulation transfer.
- Extension/native companion client: automatic Safari/Chromium discovery, approval, chunked snapshots, frozen quality, safe retry, status/cancel/reveal. Render jobs execute in the companion project.
- File popup anchored beneath FILE; Blender scene import/export retained on phones/tablets while the local RENDER tab is hidden.

## Implemented but experimental / bounded

- WebGPU raster/path-tracer adapters and debug tuning. Public AUTO remains WebGL; no blanket browser/device or image-parity claim.
- SHADOW STRENGTH 0–200% jointly affects model and ground; >100% is artistic. Extra darkening is excluded for non-tone-mapped/binary B&W output.
- ARCH GLASS WebGPU debug toggle, default OFF; WINDOW LIGHTS optional/default OFF; GLASS LIGHT dormant/hidden.
- TAPE MEASURE: one 3D segment, no snapping, source-scale dependent, not exported/persisted across model/backend changes. Real mobile interaction needs further checking.
- Website embed: same-origin host model → origin-checked viewer iframe, inline/fullscreen pilot; no hosted-model sharing service.

## Known limitations and open questions

1. **Physical glass:** opacity-shadow improvements in pinned tracer 0.0.28 do not establish full transmission/IOR shadow transport. ARCH GLASS is an approximation. Do not silently downgrade physical glass.
2. **WebGPU adapter parity:** fixed 6/10 bounce setup and synchronous scene capture do not implement every WebGL imported-target/worker feature. There is no in-app OIDN. See [rendering](RENDERING.md).
3. **Memory/stability:** large-model/long-run memory behavior is not resolved by upstream release notes. A prior parallel GPU run produced Metal `Impacting Interactivity` device loss; recovery worked, but long-run stability is not certified.
4. **Safari visuals:** targeted checks have passed, but a full representative LACQUERED/glass/PMREM/sphere/UV/fixed-Retina-frame parity matrix remains uncompleted. Distinguish real Safari from Playwright WebKit.
5. **Texture mapping:** box projection can seam on curves; occupied UV1 and shared geometry needing incompatible meter UVs are refused. Mixed-channel WebGL tracing merits visual tests. Anti-tiling and explicit texture-memory policy are deferred.
6. **Compatibility:** current package decoder requires producer identity and rejects old dual-model/edit-history layouts. Missing thumbnail/HDRI/frustum fields have specific fallbacks; do not promise arbitrary legacy-v1 compatibility.
7. **Native distribution/support:** companion source docs describe macOS releases and a Windows prototype; installed builds, signing, supported Blender versions and store distribution are not audited here. Older handoff claims that all of this is future work were stale.
8. **Separate website:** support-page coverage of newer workflows was not checked or changed in `app-support`.

## Verification ledger

| Date / scope | Evidence and limit |
| --- | --- |
| **2026-12-04, this cleanup** | Current source/docs/manifests and read-only sibling interface docs reviewed; **163/163 unit tests passed**. Checked 50 local Markdown link targets across 15 files: none missing. README licensing and third-party/contact text preserved exactly; changes limited to Markdown files. No runtime, asset, dependency or sibling-repo changes. |
| 2026-11-29, prior shadow change | 163 unit / 7 browser smoke checks passed. WebKit/WebGPU image pixels confirmed model-region darkening without backdrop changes; OFF/ON restored the 150% model-region image; mode changes and SAVE/RESET checked. Not a real-Safari/all-device certification. |
| 2026-11-28, prior layer fix | Real-adapter WebKit smoke checked FILE interaction and path-tracer progress; 163 units passed. Filtered canvas ordering fixed. |
| 2026-11-12, prior bridge check | Live Safari paced resend reached the native app and began Blender 5.3.0 rendering. This confirms that specific path/run, not all native versions or Blender compatibility. |

This documentation-only pass did **not** rerun GPU/browser renders, Blender/native packaging, exporter builds, live-site deployment checks or a current-upstream release survey. It did not rebuild the tracked renderer packages. Existing generated builds are tested by the unit asset checks; test success alone does not establish a fresh visual comparison.

## Continue from a new session

1. Read [AGENTS.md](../AGENTS.md), this page and only the relevant topic docs.
2. Inspect Git status and actual source; preserve unrelated changes. Treat the runtime baseline above as dated, not a substitute for checking HEAD.
3. Choose the next task from the user's request; there is no active feature implementation after this cleanup. [ROADMAP](ROADMAP.md) separates agreed direction from deferred candidates.
4. For renderer work, use the verification matrix in [RENDERING](RENDERING.md). For interchange, start with [IMPORT_EXPORT](IMPORT_EXPORT.md) and its source validators.
5. Close a significant task by updating the affected topic/status/decision documents. Keep `PROJECT_HANDOFF.md` a short index, not another growing journal.
