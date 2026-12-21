import { defineConfig } from "vite";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { externalDracoDecoder } from "./external-draco-decoder.js";
import { transmissionBlur } from "./transmission-blur.js";

const root = fileURLToPath(new URL("..", import.meta.url));
const resolve = createRequire(import.meta.url).resolve;
const addons = fileURLToPath(new URL("./node_modules/three/examples/jsm/", import.meta.url));

export default defineConfig({
  root,
  // Keep the version-checked shader transforms active when serving source.
  optimizeDeps: { noDiscovery: true },
  resolve: {
    alias: [
      { find: /^three(?:\/webgpu)?$/, replacement: resolve("three/webgpu") },
      { find: /^three\/tsl$/, replacement: resolve("three/tsl") },
      { find: /^three\/(?:addons|examples\/jsm)\//, replacement: addons },
      { find: /^three-gpu-pathtracer\/webgpu$/, replacement: resolve("three-gpu-pathtracer/webgpu") },
      { find: /^three-mesh-bvh\/worker$/, replacement: resolve("three-mesh-bvh/worker") }
    ]
  },
  plugins: [
    transmissionBlur(),
    externalDracoDecoder(),
    {
      name: "drop-view-webgpu-full-adapters",
      enforce: "pre",
      transform(code, id) {
        if (!id.split("?")[0].endsWith("/three/examples/jsm/objects/Water2Mesh.js")) return null;
        const imports = "viewportSafeUV, viewportSharedTexture";
        const refraction = "const refractionSampler = viewportSharedTexture( viewportSafeUV( refractorUV ) );";
        const fresnel = "dot( toEye, normal )";
        if ([imports, refraction, fresnel].some(part => code.split(part).length !== 2))
          this.error("Recheck the Water2Mesh adapter for this Three.js version.");
        return code
          .replace(imports, "cameraNear, cameraFar, linearDepth, modelWorldMatrix, smoothstep, viewportDepthTexture, viewportSharedTexture")
          .replace(fresnel, "dot( toEye, modelWorldMatrix.mul( vec4( normal.x, normal.z.negate(), normal.y, 0 ) ).xyz )")
          // Fade each refracted sample in only when the opaque surface lies
          // behind the water. Three nearby samples soften hard, moving depth
          // edges. Share one color capture and one depth capture across taps.
          .replace(refraction, `const viewportColor = viewportSharedTexture();
            const viewportDepth = viewportDepthTexture();
            const waterDepth = linearDepth();
            const viewRange = cameraFar.sub( cameraNear );
            const originalColor = viewportColor.sample( screenUV );
            const sampleRefracted = uv => {
              const sampleUV = uv.clamp( 0, 1 );
              const gap = linearDepth( viewportDepth.sample( sampleUV ) ).sub( waterDepth ).mul( viewRange );
              const weight = smoothstep( 0.01, 0.14, gap );
              return mix( originalColor, viewportColor.sample( sampleUV ), weight );
            };
            const inner = sampleRefracted( screenUV.sub( offset.mul( 0.55 ) ) );
            const mid = sampleRefracted( screenUV.sub( offset.mul( 0.8 ) ) );
            const outer = sampleRefracted( refractorUV );
            const refractionSampler = inner.add( mid.mul( 2 ) ).add( outer ).mul( 0.25 );`);
      }
    }
  ],
  server: { host: "127.0.0.1", port: 8001, strictPort: true }
});
