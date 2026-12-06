/*
   MAIN

   Ez a belépési pont: ezt tölti be az index.html.

   Két dolga van közvetlenül:
   1. Feliratkozik az ablak-átméretezésre (RESIZE).
   2. Elindítja a renderelési ciklust (RENDER LOOP).

   Emellett importálja az összes olyan modult, amelyiknek
   "magától" is van tennivalója induláskor - pl. gombokra
   való feliratkozás (dobd-ide, nézetmód gombok, panel
   gomb, stb.). Ezek a modulok a saját fájljukban maguktól
   beállítják a saját event listener-eiket, amint be
   vannak töltve - ezért elég csak importálni őket, nem
   kell semmit hívni bennük külön.
*/

import { State } from "./core/state.js";
import { backendKind, scene, renderer, perspectiveCamera, preparePreviewEnvironment,
  rebuildPreviewEnvironment } from "./core/scene.js";
import { updateOrthoFrustum } from "./view/camera.js";
import { updatePerformanceStats } from "./ui/performance.js?v=samples-label";
import { updateAdaptiveContrast } from "./ui/adaptive-contrast.js?v=glass-light-test";
import { bindNavigationCanvas, updateNavigation } from "./view/navigation.js";
import { bindFocusCanvas } from "./view/focus.js";
import { getPhoto1Stats, renderPhoto1, resizePhoto1, capturePhotoImage,
  deactivatePhoto1 } from "./view/photo1.js";
import { openFile } from "./model/load.js";
import { isRenderPackageFile, resolveComparisonModelUrl } from "./model/file-format.js";
import { captureCurrentViewSession, restoreCurrentViewSession } from "./core/session-runtime.js";
import { assertValidViewSession } from "./core/view-session.js";
import { restoreBackendHandoff } from "./core/backend-restore.js";
import { getSafeViewportSize } from "./view/viewport-size.js";
import { resizeSectionRenderer } from "./section/section-resize.js";
import { readEmbedConfiguration } from "./core/embed-bridge.js";
import { shouldLoadMaterialWorkbench, getMaterialWorkbenchAccess } from "./model/material-workbench-policy.js";
import { encodeRenderSnapshot, decodeRenderSnapshot, assertRenderSnapshotView } from "./core/render-snapshot.js";
import { captureRenderThumbnail } from "./core/render-thumbnail.js";
import { renderCompatibilityWarnings, RENDER_PRODUCER } from "./core/render-compatibility.js";
import { setStatus } from "./ui/status.js";
import { applyImportedRenderFrame, clearImportedRenderFrame,
  resizeImportedRenderFrame } from "./view/render-frame.js";
import { makeRenderJob, setRenderJob } from "./core/render-job.js";
import { bindFilePanel } from "./ui/file-panel.js";
import { bindRenderBridgeControls } from "./ui/render-bridge.js";
import { captureRenderEnvironment, environmentIdentity, getPackagedEnvironment,
  validateRenderEnvironment } from "./core/environment-source.js";
import { invalidateSunShadow } from "./view/ground-sun.js";

// mellékhatás-importok: ezek a modulok maguktól
// feliratkoznak a saját gombjaikra/eseményeikre
import "./section/section-plane.js";
import "./view/view-modes.js";
import "./view/show-all.js";
import "./ui/group-filter.js";
import "./ui/panel.js?v=about-sheet";

/* ======================================================
   RESIZE
====================================================== */

function resizeViewport() {
  const { width, height, aspect } = getSafeViewportSize(
    window.innerWidth,
    window.innerHeight
  );

  if (resizeImportedRenderFrame()) return;

  perspectiveCamera.aspect = aspect;

  perspectiveCamera.updateProjectionMatrix();

  updateOrthoFrustum();

  renderer.setSize(width, height);
  resizeSectionRenderer(width, height);
  resizePhoto1();
}

window.addEventListener("resize", resizeViewport);
const viewportObserver = globalThis.ResizeObserver
  ? new globalThis.ResizeObserver(resizeViewport)
  : null;
viewportObserver?.observe(document.documentElement);

let gpuContextRecovering = false;

function animate(time) {
  if (gpuContextRecovering) return;
  updateNavigation(time);

  // OrbitControls damping changes the camera for several frames after the
  // pointer stops. A progressive render needs a perfectly fixed camera.
  if (!State.pathTracerActive && !measurements?.isMeasurementDragging())
    State.controls.update();

  if (!renderPhoto1() && !materialWorkbench?.renderWorkbenchSurfaces())
    renderer.render(scene, State.camera);

  updatePerformanceStats(time, getPhoto1Stats());
  updateAdaptiveContrast(time);
  measurements?.updateMeasurements();
}

let materialWorkbench = null;
let measurements = null;
let openingDroppedFile = false;

function bindGpuRecovery() {
  window.addEventListener("dropview:gpu-recovered", () => {
    setStatus(`${State.currentFileName || "MODEL"} · GPU RECOVERED`);
  });
  if (backendKind !== "webgl") return;

  renderer.domElement.addEventListener("webglcontextlost", event => {
    event.preventDefault();
    if (gpuContextRecovering) return;
    gpuContextRecovering = true;
    deactivatePhoto1({ restoreStatus: false });
    setStatus("GPU CONTEXT LOST · WAITING FOR RESTORE…");
    window.dispatchEvent(new CustomEvent("dropview:gpu-context-lost"));
  });
  renderer.domElement.addEventListener("webglcontextrestored", () => {
    if (!gpuContextRecovering) return;
    void (async () => {
      setStatus("GPU CONTEXT RESTORED · REBUILDING LIGHTING…");
      try {
        await rebuildPreviewEnvironment();
        invalidateSunShadow();
        resizeViewport();
        gpuContextRecovering = false;
        renderer.render(scene, State.camera);
        setStatus(`${State.currentFileName || "MODEL"} · GPU CONTEXT RESTORED`);
        window.dispatchEvent(new CustomEvent("dropview:gpu-context-restored"));
      } catch (error) {
        console.error("WebGL context resources could not be restored", error);
        window.dispatchEvent(new CustomEvent("dropview:gpu-device-lost", {
          detail: { api: "WebGL", scope: "viewer", message: error.message }
        }));
      }
    })();
  });
}

window.addEventListener("dragover", event => {
  event.preventDefault();
  document.body.classList.add("dragging");
});

window.addEventListener("dragleave", () => {
  document.body.classList.remove("dragging");
});

window.addEventListener("drop", event => {
  event.preventDefault();
  document.body.classList.remove("dragging");
  const file = event.dataTransfer.files?.[0];
  if (!file || openingDroppedFile) return;

  openingDroppedFile = true;
  void (isRenderPackageFile(file) ? restoreRenderSnapshot(file) : openFile(file))
    .catch(error => {
      console.error("Dropped file could not be opened", error);
      setStatus(`COULD NOT OPEN ${file.name}: ${error.message}`);
    })
    .finally(() => { openingDroppedFile = false; });
});

function bindRenderSnapshotControls() {
  const glbButton = document.querySelector("#exportGlb");
  const glbHint = document.querySelector("#exportGlbHint");
  const glbStatus = document.querySelector("#exportGlbStatus");
  const exportButton = document.querySelector("#renderSnapshotExport");
  const exportHint = document.querySelector("#renderSnapshotHint");
  const exportStatus = document.querySelector("#renderSnapshotStatus");
  const reportExport = message => {
    exportStatus.textContent = message;
    setStatus(message);
  };
  const jobControls = document.querySelector("#renderJobControls");
  const targetSamples = document.querySelector("#renderTargetSamples");
  const exportSize = document.querySelector("#renderExportSize");
  exportButton.hidden = false;
  jobControls.hidden = false;
  let exporting = false;
  let bridgeControls;
  const update = () => {
    exportSize.textContent = `${renderer.domElement.width} × ${renderer.domElement.height} px`;
    const access = getMaterialWorkbenchAccess({ policy: State.materialWorkbenchPolicy,
      sourceKind: State.currentFileSourceKind });
    glbButton.disabled = exporting || !materialWorkbench.canSaveWorkbenchGlb();
    glbHint.hidden = !State.currentFile || access.canEdit;
    document.querySelector("#exportModelName").textContent = State.currentFile?.name ?? "—";
    exportButton.disabled = exporting || materialWorkbench.isWorkbenchBusy() || !State.currentFile || State.sectionEnabled;
    exportHint.hidden = !State.sectionEnabled;
    bridgeControls?.update();
    exportButton.title = State.sectionEnabled
      ? "Turn off SECTION before exporting a render package."
      : "";
  };
  new MutationObserver(update).observe(document.querySelector("#sectionButton"), {
    attributes: true, attributeFilter: ["aria-pressed"]
  });
  new MutationObserver(update).observe(renderer.domElement, {
    attributes: true, attributeFilter: ["width", "height"]
  });
  window.addEventListener("dropview:workbench-changed", update);
  window.addEventListener("dropview:model-loaded", () => {
    glbStatus.textContent = exportStatus.textContent = "";
    update();
  });
  update();
  glbButton.addEventListener("click", async () => {
    if (exporting || !materialWorkbench.canSaveWorkbenchGlb()) return;
    exporting = true;
    glbStatus.textContent = "";
    glbButton.textContent = "SAVING…";
    update();
    try {
      await materialWorkbench.saveWorkbenchGlb();
    } catch (error) {
      glbStatus.textContent = `GLB SAVE FAILED: ${error.message}`;
    } finally {
      exporting = false;
      glbButton.textContent = "SAVE GLB";
      update();
    }
  });
  bindFilePanel({ openPackage: async file => {
    exporting = true;
    update();
    try {
      const result = await restoreRenderSnapshot(file);
      exportStatus.textContent = "";
      return result;
    } finally {
      exporting = false;
      update();
    }
  } });
  async function captureSnapshot() {
    const file = State.currentFile;
    if (exporting || materialWorkbench.isWorkbenchBusy() || !file)
      throw new Error("The scene is busy or no model is open.");
    if (State.sectionEnabled) throw new Error("Turn off SECTION before rendering.");
    if (!targetSamples.reportValidity()) throw new Error("Enter a valid sample count.");
    exporting = true;
    update();
    try {
      const photo = getPhoto1Stats();
      let thumbnail;
      if (backendKind === "webgl" && photo && !photo.preparing && photo.samples >= 1) {
        // Repaint an existing (possibly paused) path-traced image without
        // adding samples or encoding a full-resolution PNG just for a thumbnail.
        thumbnail = await capturePhotoImage(captureRenderThumbnail);
      } else {
        await renderer.render(scene, State.camera);
        thumbnail = captureRenderThumbnail(renderer.domElement);
      }
      const viewSession = captureCurrentViewSession();
      assertRenderSnapshotView(viewSession);
      const renderSize = {
        width: renderer.domElement.width,
        height: renderer.domElement.height
      };
      const renderJob = makeRenderJob(Number(targetSamples.value));
      const resolvedFileBytes = await materialWorkbench.captureResolvedWorkbenchGlb();
      const environment = await captureRenderEnvironment();
      const producer = { ...RENDER_PRODUCER, hdriId: await environmentIdentity(environment) };
      const fileBytes = resolvedFileBytes ?? await file.arrayBuffer();
      if (State.currentFile !== file) throw new Error("Model changed during export");
      const snapshot = encodeRenderSnapshot({
        fileName: file.name, fileBytes, viewSession, renderSize,
        renderJob, environment, producer, thumbnail
      });
      return { snapshot, name: file.name.replace(/\.glb$/i, "") + ".dvrender" };
    } finally {
      exporting = false;
      update();
    }
  }
  bridgeControls = bindRenderBridgeControls({
    captureSnapshot,
    canCapture: () => !exporting && !materialWorkbench.isWorkbenchBusy() && !!State.currentFile && !State.sectionEnabled
  });
  update();
  exportButton.addEventListener("click", async () => {
    exportStatus.textContent = "";
    exportButton.textContent = "SAVING…";
    try {
      const { snapshot, name } = await captureSnapshot();
      const url = URL.createObjectURL(snapshot);
      const link = document.createElement("a");
      link.href = url;
      link.download = name;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
    } catch (error) {
      console.error("Render snapshot export failed", error);
      reportExport(`PACKAGE SAVE FAILED: ${error.message}`);
    } finally {
      exportButton.textContent = "SAVE A RENDER SCENE";
      update();
    }
  });
}

async function restoreRenderSnapshot(packageFile) {
  const snapshot = await decodeRenderSnapshot(packageFile);
  await validateRenderEnvironment(snapshot.environment, snapshot.producer);
  if (!await openFile(snapshot.file, { sourceKind: "user", environment: snapshot.environment }))
    throw new Error("Could not open the packaged GLB");
  restoreCurrentViewSession(snapshot.viewSession);
  applyImportedRenderFrame(snapshot.renderSize);
  const job = snapshot.renderJob ?? makeRenderJob(500);
  setRenderJob(job);
  const targetSamples = document.querySelector("#renderTargetSamples");
  if (targetSamples) targetSamples.value = String(job.samples);
  return { width: renderer.domElement.width, height: renderer.domElement.height,
    targetSamples: job.samples,
    warnings: renderCompatibilityWarnings(snapshot.producer, RENDER_PRODUCER,
      { embeddedEnvironment: Boolean(snapshot.environment) }) };
}

async function boot() {
  if (backendKind === "webgpu") {
    if (!navigator.gpu) throw new Error("This browser does not support WebGPU.");
    const message = document.querySelector("#startMessageText");
    const originalMessage = message?.textContent;
    if (message) message.textContent = "INITIALIZING WEBGPU…";
    await renderer.init();
    if (renderer.backend?.isWebGLBackend) {
      throw new Error("The WebGPU backend is unavailable in this browser.");
    }
    if (message) message.textContent = originalMessage;
  }

  bindNavigationCanvas(renderer.domElement);
  bindFocusCanvas(renderer.domElement);
  bindGpuRecovery();
  window.addEventListener("dropview:model-loaded", () => {
      clearImportedRenderFrame();
      setRenderJob(null);
    });
  // Start HDRI work while the UI and, later, the GLB load in parallel.
  void preparePreviewEnvironment().catch(error =>
    console.warn("Preview lighting unavailable; using direct lights", error)
  );
  if (shouldLoadMaterialWorkbench(readEmbedConfiguration())) {
    materialWorkbench = await import("./ui/material-workbench.js");
    measurements = await import("./ui/measurements.js");
    bindRenderSnapshotControls();
  }
  renderer.setAnimationLoop(animate);

  // Optional local comparison fixture; regular users still choose FILE/DEMO.
  const fixtureValue = new URLSearchParams(location.search).get("model");
  const fixture = resolveComparisonModelUrl(fixtureValue, location.href);
  if (fixtureValue && !fixture)
    console.warn("Ignored unsafe comparison model URL");
  if (fixture) {
    const savedView = new URLSearchParams(location.search).get("viewSession");
    let viewSession = null;
    if (savedView) {
      try {
        viewSession = assertValidViewSession(JSON.parse(savedView));
      } catch (error) {
        console.warn("Invalid comparison view session; using the fitted view", error);
      }
    }
    const response = await fetch(fixture);
    if (!response.ok)
      throw new Error(`Comparison model request failed (${response.status}).`);
    await openFile(
      new File([await response.blob()], "comparison.glb", {
        type: "model/gltf-binary"
      }),
      { viewSession, sourceKind: "comparison" }
    );
  }
}

export { openFile };

export async function getBackendHandoff({ bestEffort = false } = {}) {
  if (!State.currentFile) return null;
  let workbench = null;
  try {
    workbench = await materialWorkbench?.captureWorkbenchHandoff() ?? null;
  } catch (error) {
    if (!bestEffort) throw error;
    console.warn("Material edits could not be included in GPU recovery", error);
  }
  return { file: State.currentFile, viewSession: captureCurrentViewSession(),
    workbench, environment: getPackagedEnvironment(),
    sourceKind: State.currentFileSourceKind };
}

export async function openBackendHandoff(file, { viewSession, workbench, sourceKind, environment = null } = {}) {
  await validateRenderEnvironment(environment);
  return restoreBackendHandoff(file, { viewSession, workbench, sourceKind }, {
    openFile: (file, options) => openFile(file, { ...options, environment }),
    restoreWorkbench: materialWorkbench
      ? state => materialWorkbench.restoreWorkbenchHandoff(state)
      : null,
    restoreView: restoreCurrentViewSession,
    onError(stage, error) {
      if (stage === "workbench")
        console.warn("Material edits could not be restored after renderer switching", error);
      else
        console.warn("Saved view could not be restored; using the fitted view", error);
    }
  });
}

export const bootPromise = boot();
bootPromise.catch(error => {
  console.error(`${backendKind.toUpperCase()} viewer could not start`, error);
  const message = document.querySelector("#startMessageText");
  if (message)
    message.textContent = `${backendKind.toUpperCase()} COULD NOT START: ${error.message}`;
  document.querySelector("#startMessage")?.classList.add("error");
});
