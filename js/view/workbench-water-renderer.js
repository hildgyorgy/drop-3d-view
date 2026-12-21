import { WaterMesh } from "three/addons/objects/Water2Mesh.js";

export function createWaterMesh(geometry, options) {
  const mesh = new WaterMesh(geometry, options);
  // Like the upstream pool demo, capture viewport color after the other
  // transparent draws regardless of camera position.
  mesh.renderOrder = Infinity;
  return {
    mesh,
    dispose() {
      mesh.material.colorNode._reflectionSampler.dispose();
      mesh.material.dispose();
    }
  };
}
