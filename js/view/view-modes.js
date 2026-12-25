/*
   VIEW MODES

   A megjelenítési módok közötti váltás: eredeti, fehér,
   hidden line, drótváz, renesszánsz (fekete-fehér, napfényes).
*/

import * as THREE from "three";
import { dropViewTransmissionBlur } from "three/webgpu";
import { State } from "../core/state.js";
import { scene, renderer, hemi, sun, shadowStrength, DEFAULT_HEMI_INTENSITY, neutralBackground } from "../core/scene.js";
import { forEachMesh } from "../core/model-utils.js";
import {
  lightSection,
  sunAngle,
  sunHeight,
  shadowToggle,
  transparency
} from "../core/dom.js";
import {
  wireMaterial,
  getRenaissanceMaterial,
  hasRenaissanceCutout,
  getWhiteMaterial,
  setWhiteMaterialScale,
  renaissanceGlassMaterial,
  isEntirelyTranslucent,
  isTranslucentMaterial,
  applyTranslucentAppearance
} from "../model/materials.js";
import { transmissionFromTransparencyControl } from "../model/material-policy.js";
import { applyClipping } from "../section/section-plane.js";
import { applyGroupVisibility } from "../ui/group-filter.js";
import { deactivatePhoto1 } from "./photo1.js";
import { WEBGPU_GROUND_SHADOW_OPACITY, invalidateSunShadow } from "./ground-sun.js";
import { DEFAULT_WEBGPU_TUNING, initWebGpuTuning, syncWebGpuTuningControl } from "./webgpu-tuning.js";
import { updateTransmittedGlassShadows } from "./transmitted-glass-shadows.js";
import { createLayeredGlassControl } from "./layered-glass.js";

let shadowSettingBeforeWireframe = null;
const blackBackButton = document.querySelector("#blackBackButton");
const WEBGPU_WHITE_HEMI_INTENSITY = DEFAULT_HEMI_INTENSITY;
const WEBGPU_WHITE_GROUND_FILL = 0xc0bbb4;
const DEFAULT_HEMI_GROUND_COLOR = 0x888888;
const WEBGPU_WHITE_SHADOW_NORMAL_BIAS = 0.005;
const DEFAULT_SHADOW_NORMAL_BIAS = 0.02;
let previewTuning = null;
const rendererDebug = new URLSearchParams(location.search).get("rendererDebug") === "1";
let transmittedGlassShadows = !rendererDebug;
let layeredGlass = !rendererDebug;
const setLayeredGlass = createLayeredGlassControl(renderer);
let appliedWhiteScale = DEFAULT_WEBGPU_TUNING.whiteSurface;
let appliedWhiteGlassTransparency = DEFAULT_WEBGPU_TUNING.whiteGlassTransparency;

function refreshTransmittedGlassShadows(model = State.model) {
  const original = State.currentMode === "original";
  renderer.shadowMap.transmitted = updateTransmittedGlassShadows(
    original ? model : null, State.originalMaterials, original && transmittedGlassShadows
  );
  invalidateSunShadow();
}

window.addEventListener("dropview:model-cleared", () => {
  if (renderer.shadowMap.transmitted) refreshTransmittedGlassShadows(null);
  setLayeredGlass(false);
});

function applyPreviewTuning() {
  if (!previewTuning || State.pathTracerActive) return;
  const settings = previewTuning;
  dropViewTransmissionBlur.value = settings.glassBlur;
  renderer.toneMappingExposure = settings.exposure;
  renderer.domElement.style.filter = settings.brightness === 1 &&
    settings.contrast === 1 && settings.saturation === 1
    ? "none"
    : `brightness(${settings.brightness}) contrast(${settings.contrast}) saturate(${settings.saturation})`;
  sun.intensity = settings.sunStrength;
  shadowStrength.setStrength(settings.shadowStrength);
  if (State.ground)
    State.ground.material.opacity = shadowStrength.groundOpacity(
      State.currentMode === "renaissance" ? 1 : WEBGPU_GROUND_SHADOW_OPACITY
    );
  neutralBackground.set(0xefefed).multiplyScalar(settings.backdrop);
  updateBlackBackground();
  const whiteStudy = State.currentMode === "white" || State.currentMode === "hidden";
  hemi.intensity = State.currentMode === "renaissance" ? 0
    : whiteStudy ? settings.skyFill : DEFAULT_HEMI_INTENSITY;
  hemi.groundColor.set(whiteStudy ? WEBGPU_WHITE_GROUND_FILL : DEFAULT_HEMI_GROUND_COLOR);
  if (whiteStudy) hemi.groundColor.multiplyScalar(settings.groundBounce);
  if (settings.whiteSurface !== appliedWhiteScale) {
    setWhiteMaterialScale(settings.whiteSurface, whiteStudy ? State.model : null);
    appliedWhiteScale = settings.whiteSurface;
  }
  if (whiteStudy && settings.whiteGlassTransparency !== appliedWhiteGlassTransparency) {
    updateTransparencyAppearance();
    appliedWhiteGlassTransparency = settings.whiteGlassTransparency;
  }
  renaissanceGlassMaterial.opacity = 1 - settings.bwGlassTransparency / 100;
}

function updateTransparencyAppearance(event = null) {
  const transparencyEnabled = ["original", "white", "hidden"].includes(State.currentMode);

  if (!State.model || !transparencyEnabled) return;

  if (event?.isTrusted && ["white", "hidden"].includes(State.currentMode) && previewTuning) {
    syncWebGpuTuningControl("whiteGlassTransparency", Number(transparency.value));
  }
  const opacity = 1 - Number(transparency.value) / 100;
  const whiteOpacity = previewTuning && ["white", "hidden"].includes(State.currentMode)
    ? 1 - previewTuning.whiteGlassTransparency / 100
    : opacity;
  const physicalTransmission =
    event?.type === "input"
      ? transmissionFromTransparencyControl(
          transparency.value,
          Number(transparency.min),
          Number(transparency.max)
        )
      : null;

  State.originalMaterials.forEach(original => {
    const materials = Array.isArray(original) ? original : [original];

    const visibleMaterial =
      State.currentMode === "original" ? [] : getWhiteMaterial(original);

    const visibleMaterials = Array.isArray(visibleMaterial)
      ? visibleMaterial
      : [visibleMaterial];

    materials.forEach(material => {
      if (isTranslucentMaterial(material)) {
        applyTranslucentAppearance(material, opacity, physicalTransmission);
      }
    });
    visibleMaterials.forEach(material => {
      if (isTranslucentMaterial(material)) {
        applyTranslucentAppearance(material, whiteOpacity, physicalTransmission);
      }
    });
  });
  if (previewTuning && ["white", "hidden"].includes(State.currentMode))
    appliedWhiteGlassTransparency = previewTuning.whiteGlassTransparency;
}

transparency?.addEventListener("input", event => {
  updateTransparencyAppearance(event);
  if (renderer.shadowMap.transmitted) invalidateSunShadow();
});

// Reversible B/W black-background option. The scene's shadow catcher is
// transparent, so the background supplies both the sky and empty ground colour.
function updateBlackBackground() {
  const active =
    Boolean(State.model) &&
    State.currentMode === "renaissance" &&
    blackBackButton.getAttribute("aria-pressed") === "true";
  if (active) scene.background.set(0x000000);
  else scene.background.copy(neutralBackground);
  document.documentElement.classList.toggle("black-back-active", active);
}

blackBackButton.addEventListener("click", () => {
  const active = blackBackButton.getAttribute("aria-pressed") !== "true";
  blackBackButton.setAttribute("aria-pressed", String(active));
  blackBackButton.classList.toggle("active", active);
  updateBlackBackground();
});

/* ======================================================
   VIEW MODES
====================================================== */

document.querySelectorAll("[data-mode]").forEach(button => {
  button.addEventListener("click", () => {
    setViewMode(button.dataset.mode);
  });
});

export function setViewMode(mode) {
  deactivatePhoto1();
  State.currentMode = mode;
  setLayeredGlass(layeredGlass && mode === "original", State.originalMaterials.values());
  blackBackButton.hidden = mode !== "renaissance";
  blackBackButton.disabled = !State.model;
  updateBlackBackground();

  const wireframe = mode === "wireframe";
  const transparencyEnabled = ["original", "white", "hidden"].includes(mode);

  if (transparency) transparency.disabled = !transparencyEnabled;

  if (wireframe && shadowSettingBeforeWireframe === null) {
    shadowSettingBeforeWireframe = shadowToggle.checked;
    shadowToggle.checked = false;
    shadowToggle.dispatchEvent(new Event("change"));
  }

  if (!wireframe && shadowSettingBeforeWireframe !== null) {
    shadowToggle.checked = shadowSettingBeforeWireframe;
    shadowToggle.dispatchEvent(new Event("change"));
    shadowSettingBeforeWireframe = null;
  }

  [sunAngle, sunHeight, shadowToggle].forEach(control => {
    control.disabled = wireframe;
  });
  lightSection?.classList.toggle("disabled", wireframe);

  document.querySelectorAll("[data-mode]").forEach(button => {
    button.classList.toggle("active", button.dataset.mode === mode);
    button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
  });

  if (!State.model) {
    if (renderer.shadowMap.transmitted) refreshTransmittedGlassShadows();
    return;
  }

  State.edgeGroup.visible = false;

  // Calibrate the white study independently of ORIGINAL and the path tracer.
  // Less fill reveals the thin frame shadows; the smaller normal bias keeps
  // those narrow shadows attached to the surfaces behind the glass.
  sun.shadow.normalBias = mode === "white" || mode === "hidden"
    ? WEBGPU_WHITE_SHADOW_NORMAL_BIAS
    : DEFAULT_SHADOW_NORMAL_BIAS;
  // A warmer bounce lifts shaded vertical faces without flattening the
  // direct sun or the narrow shadows that the first calibration recovered.
  hemi.groundColor.set(mode === "white" || mode === "hidden"
    ? WEBGPU_WHITE_GROUND_FILL
    : DEFAULT_HEMI_GROUND_COLOR);

  /* ---------------------------------------------------
     LIGHTING MODE
  --------------------------------------------------- */

  if (mode === "renaissance") {
    /*
       A kulcs:

       nincs ambient / hemisphere light.

       Csak a nap dönt.
    */

    hemi.intensity = 0;

    /*
       A külön ShadowMaterial talajsíkon
       a vetett árnyék legyen tiszta fekete.
    */

    if (State.ground) State.ground.material.opacity = 1;
  } else {
    hemi.intensity = mode === "white" || mode === "hidden"
      ? WEBGPU_WHITE_HEMI_INTENSITY
      : DEFAULT_HEMI_INTENSITY;

    if (State.ground) State.ground.material.opacity = WEBGPU_GROUND_SHADOW_OPACITY;
  }

  forEachMesh(State.model, node => {
    const original = State.originalMaterials.get(node.uuid);

    switch (mode) {
      /* ----------------------------------------------
           ORIGINAL
        ---------------------------------------------- */

      case "original":
        node.material = original;

        node.visible = true;

        break;

      /* ----------------------------------------------
           WHITE
        ---------------------------------------------- */

      case "white":
        node.material = getWhiteMaterial(original);

        node.castShadow = !isEntirelyTranslucent(original);

        node.visible = true;

        break;

      /* ----------------------------------------------
           HIDDEN LINE
        ---------------------------------------------- */

      case "hidden":
        node.material = getWhiteMaterial(original);

        node.castShadow = !isEntirelyTranslucent(original);

        node.visible = true;

        State.edgeGroup.visible = true;

        break;

      /* ----------------------------------------------
           WIREFRAME
        ---------------------------------------------- */

      case "wireframe":
        node.material = wireMaterial;

        node.castShadow = true;

        node.visible = true;

        break;

      /* ----------------------------------------------
           RENAISSANCE
        ---------------------------------------------- */

      case "renaissance": {
        const original = State.originalMaterials.get(node.uuid);

        node.material = getRenaissanceMaterial(original);

        /*
     A teljesen üveg mesh ne vessen
     fekete, tömör árnyékot.
  */

        node.castShadow = !isEntirelyTranslucent(original) || hasRenaissanceCutout(original);

        node.visible = true;

        break;
      }
    }
  });

  updateTransparencyAppearance();
  if (mode === "original" || renderer.shadowMap.transmitted) refreshTransmittedGlassShadows();

  // Display modes may touch mesh visibility; restore the exported top-level
  // group switches afterwards, including direct top-level Mesh objects.
  applyGroupVisibility();

  applyClipping();
  applyPreviewTuning();
}

previewTuning = initWebGpuTuning(settings => {
  previewTuning = settings;
  applyPreviewTuning();
}, enabled => {
  transmittedGlassShadows = enabled;
  refreshTransmittedGlassShadows();
}, enabled => {
  layeredGlass = enabled;
  setLayeredGlass(enabled && State.currentMode === "original", State.originalMaterials.values());
});
