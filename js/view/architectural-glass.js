import { isExportSelectedClearGlass } from "../model/material-policy.js";

// The visibility switch applies to a whole mesh. Never hide opaque faces in
// a mixed-material mesh, and never infer window glass from a material name.
export function isArchitecturalGlassMesh(object) {
  if (!object?.isMesh) return false;
  const materials = Array.isArray(object.material) ? object.material : [object.material];
  return materials.length > 0 && materials.every(isExportSelectedClearGlass);
}

export function countArchitecturalGlassMeshes(model) {
  let count = 0;
  model?.traverse(object => { if (isArchitecturalGlassMesh(object)) count++; });
  return count;
}

// The pinned tracer captures object shadow visibility synchronously during
// setScene/updateTransforms. Restore the live scene even if capture throws, so
// preview, GLB export, backend handoff and Cycles keep the authored scene.
export function withArchitecturalGlass(model, enabled, capture) {
  if (!enabled) return capture();
  const originals = [];
  try {
    model?.traverse(object => {
      if (!isArchitecturalGlassMesh(object)) return;
      originals.push([object, Object.getOwnPropertyDescriptor(object, "visibleToShadowRays")]);
      object.visibleToShadowRays = false;
    });
    return capture();
  } finally {
    for (const [object, descriptor] of originals) {
      if (descriptor) Object.defineProperty(object, "visibleToShadowRays", descriptor);
      else delete object.visibleToShadowRays;
    }
  }
}
