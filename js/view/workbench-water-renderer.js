import { Water } from "three/addons/objects/Water2.js";
import { Matrix3, Matrix4 } from "three";

export function createWaterMesh(geometry, options) {
  const { fragmentShader, uniforms, ...shader } = Water.WaterShader;
  const fresnel = "dot( toEye, normal )";
  if (fragmentShader.split(fresnel).length !== 2)
    throw new Error("Water2 Fresnel shader is incompatible with the plane adapter.");
  const rotation = new Matrix4().makeRotationFromQuaternion(options.planeRotation);
  const mesh = new Water(geometry, {
    ...options, textureWidth: 512, textureHeight: 512,
    shader: {
      ...shader,
      uniforms: { ...uniforms, waterPlaneRotation: { value: new Matrix3().setFromMatrix4(rotation) } },
      fragmentShader: `uniform mat3 waterPlaneRotation;\n${fragmentShader.replace(fresnel,
        "dot( toEye, waterPlaneRotation * vec3( normal.x, -normal.z, normal.y ) )")}`
    }
  });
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
