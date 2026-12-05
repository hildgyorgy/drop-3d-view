// Adapter for the full viewer's PATH TRACER control on the WebGPU branch.
import * as THREE from "three";
import { WebGPUPathTracer } from "three-gpu-pathtracer/src/webgpu/WebGPUPathTracer.js";
import { GenerateMeshBVHWorker } from "three-mesh-bvh/worker";
import { countArchitecturalGlassMeshes, withArchitecturalGlass } from "../js/view/architectural-glass.js";
import { isExportSelectedClearGlass } from "../js/model/material-policy.js";
import { State } from "../js/core/state.js";
import { scene, renderer, hemi, sun, getWebGpuPreviewEnvironment, syncWebGpuEnvironmentToSun } from "../js/core/scene.js";
import { photo1Button, perspectiveButton, axonButton, orthoButton,
  cameraFov, showAllButton, sunAngle, sunHeight, transparency } from "../js/core/dom.js";
import { getSunDirectionFromControls } from "../js/view/ground-sun.js";
import { setStatus } from "../js/ui/status.js";
import { getEnvironmentSource } from "../js/core/environment-source.js";
import { loadEnvironmentTexture } from "../js/core/environment-texture.js";

let environmentUrl = null;
// Keep the tracer's existing neutral background while testing 0.0.30.
// The HDR-scaled raster background has separate calibration.
const pageBackground = getComputedStyle(document.documentElement)
  .getPropertyValue("--bg").trim() || "#efefed";
const photoBackground = new THREE.Color(pageBackground);
const architecturalGlassButton = document.querySelector("#architecturalGlassButton");
const rendererDebug = new URLSearchParams(location.search).get("rendererDebug") === "1";
const CLEAR_GLASS_TRACER_ROUGHNESS = 0.01;
const safari = document.documentElement.classList.contains("safari-contrast-fallback");
const desktopSafari = safari && navigator.maxTouchPoints === 0;
const kernelStorageKey = "drop-view-path-tracer-kernel";
const DESKTOP_MEGAKERNEL_FRAME_BUDGET = 500_000;
const DESKTOP_WAVEFRONT_FRAME_BUDGET = 750_000;
let kernel = safari ? "megakernel" : "wavefront";
if (rendererDebug) {
  try {
    const savedKernel = localStorage.getItem(kernelStorageKey);
    if (savedKernel === "wavefront" || savedKernel === "megakernel") kernel = savedKernel;
  } catch {
    // The browser can block local storage. The picker still works for this page.
  }
}
let architecturalGlassEnabled = false;
let sampleGeneration = 0;
let tracer = null;
let environment = null;
let sourceSun = null;
let previewBackground = null;
let previewEnvironment = null;
let previewEnvironmentIntensity = 1;
let previewEnvironmentRotation = null;
let preparing = false;
let paused = false;
let dirty = false;
let samples = 0;
let lastCount = 0;
let countPending = false;
let groundMaterial = null;
let activation = 0;
const disabledBeforeTrace = new Map();
const cameraButtons = () => [
  ...document.querySelectorAll("[data-navigation-mode], [data-view]"),
  perspectiveButton, axonButton, orthoButton, cameraFov, showAllButton
].filter(Boolean);

function resetSampleCounts() {
  samples = 0;
  lastCount = 0;
  ++sampleGeneration;
}

function captureTracerScene(capture) {
  return withArchitecturalGlass(State.model,
    rendererDebug && architecturalGlassEnabled, capture);
}

function updateTracerMaterials() {
  captureTracerScene(() => {
    // Object shadow visibility is captured by updateTransforms.
    tracer.updateTransforms();
    captureTracerMaterials(tracer);
  });
}

function captureTracerMaterials(current) {
  // The tracer copies material values synchronously. Restore the scene for
  // raster preview and exports as soon as the copy is complete.
  const originals = new Map();
  try {
    State.model?.traverse(object => {
      if (!object.isMesh) return;
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      for (const material of materials) {
        if (!isExportSelectedClearGlass(material) || originals.has(material)) continue;
        originals.set(material, material.roughness);
        material.roughness = CLEAR_GLASS_TRACER_ROUGHNESS;
      }
    });
    current.updateMaterials();
  } finally {
    for (const [material, roughness] of originals) material.roughness = roughness;
  }
}

function updateArchitecturalGlassButton() {
  if (!architecturalGlassButton) return;
  architecturalGlassButton.hidden = !rendererDebug || !State.pathTracerActive;
  const count = countArchitecturalGlassMeshes(State.model);
  architecturalGlassButton.disabled = !tracer || preparing || !count;
  architecturalGlassButton.textContent = `ARCH GLASS · ${architecturalGlassEnabled ? "ON" : "OFF"}`;
  architecturalGlassButton.classList.toggle("active", architecturalGlassEnabled);
  architecturalGlassButton.setAttribute("aria-pressed", String(architecturalGlassEnabled));
  architecturalGlassButton.title = count
    ? "Experimental: bypass clear window glass for direct-light shadow rays; optical light loss is ignored"
    : "No exporter-selected clear-glass meshes in this model";
}

function setButton() {
  photo1Button.textContent = !State.pathTracerActive ? "PATH TRACER" : paused ? "RESUME" : "PAUSE";
  photo1Button.classList.toggle("active", State.pathTracerActive);
  photo1Button.setAttribute("aria-pressed", String(State.pathTracerActive));
  updateArchitecturalGlassButton();
}

function lockCamera(locked) {
  if (locked && State.navigationMode === "fly") {
    document.querySelector('[data-navigation-mode="orbit"]')?.click();
  }
  State.pathTracerActive = locked;
  State.controls.enabled = !locked && State.navigationMode !== "fly";
  for (const button of cameraButtons()) {
    if (locked) {
      disabledBeforeTrace.set(button, button.disabled);
      button.disabled = true;
    } else {
      button.disabled = disabledBeforeTrace.get(button) ?? false;
    }
  }
  if (!locked) disabledBeforeTrace.clear();
}

async function getEnvironment(token) {
  const source = getEnvironmentSource();
  if (environment && environmentUrl === source.url) return environment;
  const { texture, sunDirection } = await loadEnvironmentTexture(source);
  if (token !== activation) {
    texture.dispose();
    return null;
  }
  sourceSun = sunDirection;
  environment?.dispose();
  environment = texture;
  environmentUrl = source.url;
  return texture;
}

function rotateEnvironment() {
  if (!sourceSun) return;
  scene.environmentRotation.setFromQuaternion(
    new THREE.Quaternion().setFromUnitVectors(sourceSun, getSunDirectionFromControls())
  );
  if (!preparing) tracer?.updateEnvironment();
}

function restorePreview() {
  const webGpuEnvironment = getWebGpuPreviewEnvironment();
  scene.environment = webGpuEnvironment ?? previewEnvironment;
  scene.environmentIntensity = webGpuEnvironment ? 0.2 : previewEnvironmentIntensity;
  if (webGpuEnvironment)
    syncWebGpuEnvironmentToSun(getSunDirectionFromControls());
  else if (previewEnvironmentRotation)
    scene.environmentRotation.copy(previewEnvironmentRotation);
  else
    scene.environmentRotation.set(0, 0, 0);
  previewEnvironment = null;
  previewEnvironmentRotation = null;
  if (previewBackground) {
    scene.background = previewBackground;
    previewBackground = null;
  }
  hemi.visible = true;
  sun.visible = true;
  if (State.ground && groundMaterial) {
    State.ground.material.dispose();
    State.ground.material = groundMaterial;
    groundMaterial = null;
  }
}

async function activate() {
  if (State.pathTracerActive || !State.model || State.sectionEnabled) return;
  if (State.currentMode !== "original") document.querySelector('[data-mode="original"]')?.click();
  preparing = true;
  paused = false;
  const token = ++activation;
  lockCamera(true);
  photo1Button.setAttribute("aria-busy", "true");
  setButton();
  setStatus("PATH TRACER · loading HDRI…");
  // Capture before the asynchronous load so a load/initialization failure also
  // restores the local PBR preview instead of leaving it without an HDRI.
  previewEnvironment = scene.environment;
  previewEnvironmentIntensity = scene.environmentIntensity;
  previewEnvironmentRotation = scene.environmentRotation.clone();
  try {
    const loadedEnvironment = await getEnvironment(token);
    if (token !== activation || !State.model) return;
    // HDR loading can finish after a model change or a cancelled activation.
    // Only the still-current request may replace the preview environment.
    scene.environment = loadedEnvironment;
    scene.environmentIntensity = 1;
    rotateEnvironment();
    hemi.visible = false;
    sun.visible = false;
    previewBackground = scene.background.clone();
    scene.background = photoBackground;
    if (State.ground) {
      groundMaterial = State.ground.material;
      State.ground.material = new THREE.MeshStandardMaterial({
        color: photoBackground, roughness: 0.94, metalness: 0, side: THREE.DoubleSide
      });
    }
    const next = tracer = new WebGPUPathTracer(renderer);
    if (kernel === "megakernel") next.useMegakernel(true);
    // The desktop Safari profiles were measured separately for each kernel.
    // Touch devices and other browsers use the library's frame budget.
    if (desktopSafari)
      next.frameBudget = kernel === "megakernel"
        ? DESKTOP_MEGAKERNEL_FRAME_BUDGET
        : DESKTOP_WAVEFRONT_FRAME_BUDGET;
    next.setBVHWorker(GenerateMeshBVHWorker);
    next.adaptiveFrameBudget = false; // The r187 preview renderer does not enable timestamp tracking.
    next.maxBounces = 12;
    next.maxTransparentBounces = 10;
    next.filterGlossyFactor = 0.35;
    next.multipleImportanceSampling = true;
    next.renderDelay = 90;
    next.minSamples = 1;
    next.renderScale = 1;
    await prepareTracerScene(next, token);
  } catch (error) {
    reportTracerFailure(error, token);
  }
}

function reportTracerFailure(error, token) {
  if (token !== activation) return;
  console.error("WebGPU path tracer failed", error);
  deactivatePhoto1({ restoreStatus: false });
  setStatus(`PATH TRACER COULD NOT PREPARE SCENE: ${error.message}`);
}

async function prepareTracerScene(current, token) {
  preparing = true;
  dirty = false;
  resetSampleCounts();
  photo1Button.setAttribute("aria-busy", "true");
  updateArchitecturalGlassButton();
  setStatus("PATH TRACER · preparing scene…");
  await current.setScene(scene, State.camera);
  if (token !== activation) return;
  // Capture the override only after the async BVH build, before the next
  // sample. Export and raster always see the original mesh flags.
  if (rendererDebug && architecturalGlassEnabled)
    captureTracerScene(() => current.updateTransforms());
  captureTracerMaterials(current);
  preparing = false;
  photo1Button.removeAttribute("aria-busy");
  updateArchitecturalGlassButton();
  setStatus("PATH TRACER · refining image…");
}

photo1Button?.addEventListener("click", () => {
  if (!State.pathTracerActive) activate();
  else if (tracer && !preparing) {
    paused = !paused;
    tracer.pause = paused;
    setButton();
    setStatus(paused ? `PATH TRACER · paused at ${Math.floor(samples)} samples` : "PATH TRACER · refining image…");
  }
});

export function deactivatePhoto1({ restoreStatus = true } = {}) {
  if (!State.pathTracerActive && !tracer) return;
  ++activation;
  // In the pinned 0.0.30, dispose() does not cancel an in-flight setScene().
  // Cancel the scene build first so it cannot install resources after disposal.
  tracer?._sceneAbortController.abort();
  tracer?.dispose();
  tracer = null;
  preparing = false;
  paused = false;
  resetSampleCounts();
  photo1Button.removeAttribute("aria-busy");
  restorePreview();
  lockCamera(false);
  setButton();
  updatePhoto1Availability();
  if (restoreStatus) setStatus("WebGPU preview");
}

export function invalidatePhoto1Scene() {
  if (tracer) { dirty = true; paused = false; tracer.pause = false; setButton(); }
}
export function updatePhoto1Lights() {
  if (tracer && !preparing) { tracer.updateLights(); paused = false; tracer.pause = false; setButton(); }
}
export function updatePhoto1Availability() {
  if (!photo1Button) return;
  photo1Button.disabled = !State.model || State.sectionEnabled || !navigator.gpu;
  photo1Button.title = State.sectionEnabled
    ? "Turn off SECTION before using PATH TRACER"
    : "Progressive WebGPU path tracing";
}
// Render Station always opens a separate WebGL document. Keep its shared
// module interface explicit without enabling this trial in the WebGPU viewer.
export async function startPhotoRender() {
  throw new Error("Render Station requires WebGL");
}
export async function capturePhotoImage() {
  throw new Error("Render Station requires WebGL");
}
export function pausePhotoRender(value) {
  if (!State.pathTracerActive || !tracer) return;
  paused = value;
  tracer.pause = value;
  setButton();
}
export function resizePhoto1() { if (!preparing) tracer?.updateCamera(); }
export function getPhoto1Stats() {
  return State.pathTracerActive ? { preparing, compiling: tracer?.compiling ?? false, paused, samples } : null;
}
export function renderPhoto1() {
  if (!State.pathTracerActive) return false;
  // Keep the last preview frame while the raster lights are being exchanged
  // for the HDRI. Rendering that half-prepared scene can leave WebGPU's
  // directional ShadowNode without a depth texture for one frame.
  if (!tracer || preparing) return true;
  if (dirty) {
    const token = activation;
    prepareTracerScene(tracer, token).catch(error => reportTracerFailure(error, token));
    return true;
  }
  if (!paused) tracer.renderSample();
  const now = performance.now();
  if (!countPending && now - lastCount > 1200) {
    lastCount = now;
    countPending = true;
    const measuredTracer = tracer;
    const measuredGeneration = sampleGeneration;
    measuredTracer.getSampleCountsAsync().then(counts => {
      if (tracer === measuredTracer && measuredGeneration === sampleGeneration) samples = counts.avg;
    }).catch(error => console.warn("Sample count unavailable", error))
      .finally(() => { countPending = false; });
  }
  return true;
}

sunAngle?.addEventListener("input", () => { if (tracer) rotateEnvironment(); });
sunHeight?.addEventListener("input", () => { if (tracer) rotateEnvironment(); });
transparency?.addEventListener("input", () => {
  if (tracer) queueMicrotask(() => {
    if (!tracer || preparing) return;
    updateTracerMaterials();
    resetSampleCounts();
  });
});
architecturalGlassButton?.addEventListener("click", () => {
  if (!rendererDebug || !tracer || preparing || !countArchitecturalGlassMeshes(State.model)) return;
  const previous = architecturalGlassEnabled;
  architecturalGlassEnabled = !previous;
  try {
    updateTracerMaterials();
    resetSampleCounts();
    paused = false;
    tracer.pause = false;
    setButton();
    setStatus("PATH TRACER · refining image…");
  } catch (error) {
    architecturalGlassEnabled = previous;
    deactivatePhoto1({ restoreStatus: false });
    setStatus(`ARCH GLASS COULD NOT UPDATE: ${error.message}`);
  }
});

const kernelPicker = document.querySelector("#pathTracerKernelPicker");
if (rendererDebug && kernelPicker) {
  const buttons = [...kernelPicker.querySelectorAll("[data-path-tracer-kernel]")];
  const updateSelection = () => buttons.forEach(button => {
    const selected = button.dataset.pathTracerKernel === kernel;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  kernelPicker.hidden = false;
  document.querySelector("#aboutMenu")?.classList.add("has-renderer-picker");
  updateSelection();

  for (const button of buttons) {
    button.addEventListener("click", () => {
      const selected = button.dataset.pathTracerKernel;
      if (selected === kernel) return;
      kernel = selected;
      updateSelection();
      try {
        localStorage.setItem(kernelStorageKey, kernel);
      } catch {
        // Keep the new kernel for this page even when persistence is blocked.
      }
      if (State.pathTracerActive) {
        deactivatePhoto1({ restoreStatus: false });
        void activate();
      }
    });
  }
}
updatePhoto1Availability();
setButton();
