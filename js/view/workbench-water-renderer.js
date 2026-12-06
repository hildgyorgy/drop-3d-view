import { Water } from "three/addons/objects/Water2.js";

export function createWaterMesh(geometry, options) {
  const mesh = new Water(geometry, { ...options, textureWidth: 512, textureHeight: 512 });
  return {
    mesh,
    dispose() {
      const { tReflectionMap, tRefractionMap } = mesh.material.uniforms;
      tReflectionMap.value.renderTarget.dispose();
      tRefractionMap.value.renderTarget.dispose();
      mesh.material.dispose();
    }
  };
}
