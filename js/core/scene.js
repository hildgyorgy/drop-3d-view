import * as THREE from "three";
import { createWebGpuRenderer } from "./webgpu-renderer.js";
import { DEFAULT_WEBGPU_TUNING } from "../view/webgpu-tuning.js";
import { installShadowStrength } from "../view/shadow-strength.js";
import { TransmittedGlassShadowNode } from "../view/transmitted-glass-shadows.js";
import { getSafeViewportSize } from "../view/viewport-size.js";

import { getEnvironmentSource } from "./environment-source.js";
import { loadEnvironmentTexture } from "./environment-texture.js";

export const scene = new THREE.Scene();
export const neutralBackground = new THREE.Color(0xefefed).multiplyScalar(DEFAULT_WEBGPU_TUNING.backdrop);
scene.background = neutralBackground.clone();

export const renderer = createWebGpuRenderer({ antialias: true });
const initialViewport = getSafeViewportSize(window.innerWidth, window.innerHeight);
renderer.setSize(initialViewport.width, initialViewport.height);
renderer.setPixelRatio(2);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = DEFAULT_WEBGPU_TUNING.exposure;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
// The adaptive UI deliberately has no stacking context after loading a model.
// CSS image tuning gives the canvas one, so mount it before the UI to keep
// labels and controls above the filtered image without isolating their blend.
const viewerUI = document.querySelector("#viewerUI");
if (viewerUI) viewerUI.before(renderer.domElement);
else document.body.appendChild(renderer.domElement);

export const perspectiveCamera = new THREE.PerspectiveCamera(
  42,
  initialViewport.aspect,
  0.01,
  100000
);
perspectiveCamera.position.set(10, 8, 10);
export const orthoCamera = new THREE.OrthographicCamera(-10, 10, 10, -10, 0.01, 100000);

export const DEFAULT_HEMI_INTENSITY = DEFAULT_WEBGPU_TUNING.skyFill;
export const hemi = new THREE.HemisphereLight(0xffffff, 0x888888, DEFAULT_HEMI_INTENSITY);
scene.add(hemi);

export const sun = new THREE.DirectionalLight(0xffffff, DEFAULT_WEBGPU_TUNING.sunStrength);
sun.shadow.shadowNode = new TransmittedGlassShadowNode(sun);
export const shadowStrength = installShadowStrength(renderer, sun);
sun.castShadow = true;
sun.shadow.mapSize.set(8192, 8192);
sun.shadow.bias = -0.0001;
sun.shadow.normalBias = 0.02;
scene.add(sun, sun.target);

let previewHdriSun = null;
let previewHdriLoaded = false;
let previewHdriTexture = null;
export function getWebGpuPreviewEnvironment() {
  return previewHdriTexture;
}
export function syncWebGpuEnvironmentToSun(direction) {
  if (!previewHdriLoaded || !previewHdriSun || direction.lengthSq() < 1e-8) return;
  scene.environmentRotation.setFromQuaternion(
    new THREE.Quaternion().setFromUnitVectors(previewHdriSun, direction.clone().normalize())
  );
}

let previewEnvironmentReady = null;
let previewEnvironmentUrl = null;
export function preparePreviewEnvironment() {
  const source = getEnvironmentSource();
  if (previewEnvironmentReady && previewEnvironmentUrl === source.url)
    return previewEnvironmentReady;
  previewEnvironmentUrl = source.url;
  previewEnvironmentReady = loadEnvironmentTexture(source)
  .then(({ texture, sunDirection }) => {
      if (getEnvironmentSource().url !== source.url) { texture.dispose(); return; }
      const previous = previewHdriTexture;
      previewHdriSun = sunDirection;
      previewHdriTexture = texture;
      previewHdriLoaded = true;
      // A path-tracer activation may have replaced the environment while the
      // HDRI was loading. Do not overwrite that renderer's active lighting.
      if (scene.environment === null || scene.environment === previous) {
        scene.environment = texture;
        // Restrained fill and reflections; the existing sun remains the key light.
        scene.environmentIntensity = 0.2;
        syncWebGpuEnvironmentToSun(sun.position.clone().sub(sun.target.position));
      }
      previous?.dispose();
    })
    .catch(error => {
      if (getEnvironmentSource().url !== source.url) return;
      const previous = previewHdriTexture;
      if (scene.environment === previous) scene.environment = null;
      previewHdriTexture = null;
      previewHdriLoaded = false;
      previous?.dispose();
      previewEnvironmentReady = null;
      if (source.embedded) throw error;
      console.warn("WebGPU preview HDRI unavailable", error);
    });
  return previewEnvironmentReady;
}

const defaultDeviceLost = renderer.onDeviceLost.bind(renderer);
renderer.onDeviceLost = info => {
  defaultDeviceLost(info);
  window.dispatchEvent(new CustomEvent("dropview:gpu-device-lost", {
    detail: { ...info, scope: "viewer" }
  }));
};
