// Raster-only experiment: scale the transmission mip level without changing
// authored roughness or the path tracer's material/shading code.
export const TRANSMISSION_BLUR_SCALE = 0.25;

export function transmissionBlur() {
  return {
    name: "drop-view-transmission-blur",
    enforce: "pre",
    transform(code, id) {
      if (!id.split("?")[0].endsWith("/three/build/three.webgpu.js")) return null;
      const original = "const lod = log2( cameraViewport.z ).mul( applyIorToRoughness( roughness, ior ) );";
      if (code.split(original).length !== 2)
        this.error("Recheck raster transmission blur override for this Three.js version.");
      const declaration = "const getTransmissionSample =";
      if (code.split(declaration).length !== 2)
        this.error("Recheck raster transmission sampler declaration for this Three.js version.");
      return {
        code: code.replace(declaration,
          `export const dropViewTransmissionBlur = uniform( ${TRANSMISSION_BLUR_SCALE} );\n\n${declaration}`)
          .replace(original,
            "const lod = log2( cameraViewport.z ).mul( applyIorToRoughness( roughness, ior ) ).mul( dropViewTransmissionBlur );"),
        map: null
      };
    }
  };
}
