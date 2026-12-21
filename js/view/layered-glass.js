import { BackSide, DoubleSide } from "three";
import { viewportOpaqueMipTexture } from "three/tsl";
import { hasAuthoredPhysicalTransmission } from "../model/material-policy.js";

export function createLayeredGlassControl(renderer) {
  const capture = viewportOpaqueMipTexture();
  let singlePassPanes = new Set();
  let enabled = false;
  let previousRender = null;
  let previousRenderObject = null;

  return (value, materialEntries = []) => {
    const panes = new Set();
    if (value) {
      for (const entry of materialEntries) {
        for (const material of Array.isArray(entry) ? entry : [entry]) {
          if (material?.side === DoubleSide && material.thickness === 0 &&
              hasAuthoredPhysicalTransmission(material)) panes.add(material);
        }
      }
    }

    for (const material of singlePassPanes) {
      if (!panes.has(material)) material.needsUpdate = true;
    }
    for (const material of panes) {
      if (!singlePassPanes.has(material)) material.needsUpdate = true;
    }
    singlePassPanes = panes;

    if (value === enabled) return;
    enabled = value;
    if (!enabled) {
      renderer.render = previousRender;
      renderer.setRenderObjectFunction(previousRenderObject);
      return;
    }

    previousRender = renderer.render;
    renderer.render = (...args) => {
      // Draw thin double-sided panes in one depth-sorted list even when their
      // faces have opposite windings. Scope the flags to this render so material
      // clones made by the Workbench retain their authored settings.
      const overridden = [];
      for (const material of singlePassPanes) {
        if (material.forceSinglePass) continue;
        material.forceSinglePass = true;
        overridden.push(material);
      }
      try {
        return previousRender.call(renderer, ...args);
      } finally {
        for (const material of overridden) material.forceSinglePass = false;
      }
    };

    previousRenderObject = renderer.getRenderObjectFunction();
    const renderObject = previousRenderObject ?? renderer.renderObject;
    renderer.setRenderObjectFunction((...args) => {
      const [, scene, , , material] = args;
      // Reuse the stock sampler so physical tint, roughness and IOR stay in
      // Three.js's transmission shader.
      if (!scene.overrideMaterial && material.side !== BackSide && material.transmission > 0)
        capture.updateBefore({ renderer });
      renderObject.call(renderer, ...args);
    });
  };
}
