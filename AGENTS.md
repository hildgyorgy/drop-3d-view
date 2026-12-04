# Development guidance

## Start here

- The repository is the project's long-term memory. Do not rely on an earlier chat.
- Read `docs/STATUS.md` and the documents relevant to the task; inspect Git status and actual source before changing behavior. `README.md` is the user/developer entry point; `PROJECT_HANDOFF.md` is only a short navigation page.
- Source and tests establish implemented behavior. Documentation preserves intent, decisions, limitations and verification boundaries. Explicit current user instructions take precedence.
- Preserve unrelated user changes. Do not change sibling repositories as part of a viewer task.

## Product and implementation

- Keep the viewer quick, uncluttered and useful for architectural presentations. Use the existing English UI, restrained monospace labels, red actions and nonmodal panels; see `docs/DESIGN.md`.
- Preserve one shared application/UI. Ordinary URLs and AUTO use WebGL; `?rendererDebug=1` defaults to WebGPU while respecting a saved manual choice. Do not promote WebGPU to the public default without an explicit decision and compatibility verification.
- Renderer alternatives belong in the adapter/build system described in `docs/ARCHITECTURE.md`. Keep working raster and path-tracing paths intact; avoid unrelated refactors or dependency upgrades.
- Edit source, never generated `renderers/` bundles by hand. Rebuild public bundles after runtime source changes and include new hashed assets and obsolete-asset deletions together. Documentation-only changes do not require a renderer rebuild.
- Preserve source GLBs, metadata, material policy and resource ownership. Use the existing GLB patcher for edited exports. Keep the flattened `.dvrender` v1 contract; do not reintroduce original/resolved dual GLBs or editing history.
- Final rendering belongs to the separate Drop & View Render project. The browser has no unattended render queue and no direct HTTP bridge client. Browser submissions use the approved extension/native route.
- Keep experiments clearly labelled and isolated. An archived experiment or roadmap entry is not permission to implement it.

## Verification

- Use `pnpm test` for logic changes and the affected WebKit smoke checks for UI/render integration. `DVR_REQUIRE_WEBGPU=1` makes the relevant smoke check require a real adapter; without it, a passing test can mean only fallback/selection was checked.
- Rendering/material changes need representative visual verification where available. Unit tests or successful shader compilation do not establish image parity or long-run stability. Report checks not performed.
- After runtime changes, build with `pnpm --dir webgpu-lab build:public`; check `git diff --check`. Run commands and dependency setup from `README.md`; do not depend on another machine's temporary files or application-bundled Node path.
- `format:check` exists, but do not blanket-format unrelated code. For documentation-only work, validate links, source consistency and diff scope; functional builds/GPU runs are unnecessary unless a discrepancy requires them.
- Never silently reduce exported resolution, sample targets or bounce limits to make a check pass. Explicitly identified small test fixtures may use reduced settings.

## Project continuity

- On completion of a significant task, update the affected topic document and, when current state/priorities change, `docs/STATUS.md` or `docs/ROADMAP.md`.
- Record important choices and rejected approaches with reasons in `docs/DECISIONS.md`. Date external capability assessments and name the tested dependency version; recheck current upstream evidence before revisiting a limitation.
- Replace stale statements instead of adding contradictory chronological notes. Git retains history; avoid duplicating a second handoff journal.
- Update this file only for permanent guidance, not transient tasks or test logs. Keep documents concise and distinguish implemented, experimental, planned and unverified behavior.
- Do not add credentials, local tokens, private model paths, signing secrets or machine-specific setup dependencies to documentation.
- Do not infer publication from a local build or a clean checkout. Report what was committed, pushed or deployed only when verified or explicitly performed.

## Document map

| Document | Responsibility |
| --- | --- |
| `README.md` | Product, usage, setup, checks and documentation index |
| `docs/STATUS.md` | Current baseline, known limitations, verification and next-session starting point |
| `docs/ARCHITECTURE.md` | Modules, state, lifecycle, build and data flows |
| `docs/RENDERING.md` | Renderer contracts, materials/lighting, calibration, workarounds and GPU checks |
| `docs/IMPORT_EXPORT.md` | GLB/exporter metadata, `.dvrender` and companion interfaces |
| `docs/DESIGN.md` | Lasting visual and interaction intent |
| `docs/ROADMAP.md` | Agreed direction, deferred work and investigation candidates |
| `docs/DECISIONS.md` | Reasons, consequences and reconsideration conditions |
| `docs/RENDER_BROWSER_BRIDGE.md` | Web/native transport contract and boundary to the companion repo |
| `webgpu-lab/MATERIAL-WORKBENCH.md`, `webgpu-lab/MATERIAL-VARIANTS.md` | Detailed material editing and legacy variant behavior |

