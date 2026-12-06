import { WaterMesh } from "three/addons/objects/Water2Mesh.js";

export function createWaterMesh(geometry, options) {
  const mesh = new WaterMesh(geometry, options);
  // Like the upstream pool demo, capture viewport color after the other
  // transparent draws regardless of camera position.
  mesh.renderOrder = Infinity;
  return {
    mesh,
    setRefractionDistortion(enabled) {
      if (mesh.dropViewRefractionDistortion) mesh.dropViewRefractionDistortion.value = enabled ? 1 : 0;
    },
    dispose() {
      for (const reflector of mesh.dropViewReflectors ?? []) reflector.dispose();
      mesh.dropViewReflectors?.clear();
      mesh.material.dispose();
    }
  };
}
