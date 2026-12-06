import { WaterMesh } from "three/addons/objects/Water2Mesh.js";

export function createWaterMesh(geometry, options) {
  const mesh = new WaterMesh(geometry, options);
  return {
    mesh,
    dispose() {
      for (const reflector of mesh.dropViewReflectors ?? []) reflector.dispose();
      mesh.dropViewReflectors?.clear();
      mesh.material.dispose();
    }
  };
}
