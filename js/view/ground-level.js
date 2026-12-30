import { Plane, Vector3 } from "three";
import { ClippingGroup } from "three/webgpu";
import { scene, sun } from "../core/scene.js";
import { State } from "../core/state.js";
import { invalidateShadow } from "../core/shadow-update.js";

const defaultGroundY = 0.001;
const groundPlane = new Plane(new Vector3(0, 1, 0), 0);
export const groundClippingGroup = new ClippingGroup();
groundClippingGroup.enabled = false;
groundClippingGroup.clipShadows = true;
groundClippingGroup.clippingPlanes = [groundPlane];
scene.add(groundClippingGroup);

const slider = document.querySelector("#groundLevel");
const value = document.querySelector("#groundLevelValue");
const reset = document.querySelector("#groundLevelReset");

function applyGroundLevel(level) {
  groundClippingGroup.enabled = level !== 0;
  groundPlane.constant = -level;
  if (State.ground) State.ground.position.y = level || defaultGroundY;
  invalidateShadow(sun.shadow);
}

function setGroundLevel(level) {
  State.groundLevel = level;
  slider.value = String(level);
  value.textContent = `${level > 0 ? "+" : ""}${level.toFixed(2)} m`;
  slider.setAttribute("aria-valuetext", value.textContent);
  reset.disabled = !State.ground || State.pathTracerActive || level === 0;
  applyGroundLevel(level);
  window.dispatchEvent(new Event("dropview:ground-level-changed"));
}

export function configureGroundLevel() {
  const height = State.ground ? State.modelSize.y : 0;
  const step = Math.max(0.01, 10 ** Math.floor(Math.log10(height / 100 || 0.01)));
  const limit = Math.max(0.5, Math.ceil(height / step) * step);
  slider.min = String(-limit);
  slider.max = String(limit);
  slider.step = String(step);
  updateGroundLevelAvailability();
  setGroundLevel(0);
}

export function updateGroundLevelAvailability() {
  slider.disabled = !State.ground || State.pathTracerActive;
  reset.disabled = slider.disabled || State.groundLevel === 0;
}

// A render package contains the full GLB. Capture its thumbnail at the
// default ground level so it depicts the same geometry when reopened.
export function withDefaultGroundLevel(capture) {
  if (State.groundLevel === 0) return capture();
  applyGroundLevel(0);
  try {
    return capture();
  } finally {
    applyGroundLevel(State.groundLevel);
  }
}

slider.addEventListener("input", () => {
  if (!slider.disabled) setGroundLevel(Number(slider.value));
});
reset.addEventListener("click", () => setGroundLevel(0));
