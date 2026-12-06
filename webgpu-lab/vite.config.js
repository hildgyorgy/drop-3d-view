import { defineConfig } from "vite";
import path from "node:path";
import { dependencyAliases, projectRoot } from "./dependency-aliases.js";
import { externalDracoDecoder } from "./external-draco-decoder.js";
import { transmissionBlur } from "./transmission-blur.js";

const root = projectRoot;
const replacementModules = new Map([
  ["js/core/scene.js", "webgpu-lab/full-scene.js"],
  ["js/view/photo1.js", "webgpu-lab/full-photo.js"],
  ["js/model/materials.js", "webgpu-lab/full-materials.js"],
  ["js/section/section-plane.js", "webgpu-lab/full-section-plane.js"],
  ["js/section/section-renderer.js", "webgpu-lab/full-section-renderer.js"],
  ["js/view/ground-sun.js", "webgpu-lab/full-ground-sun.js"],
  ["js/view/window-lights.js", "webgpu-lab/full-window-lights.js"],
  ["js/view/view-modes.js", "webgpu-lab/full-view-modes.js"],
  ["js/ui/adaptive-contrast.js", "webgpu-lab/full-contrast.js"],
  ["js/view/workbench-water-renderer.js", "webgpu-lab/full-workbench-water-renderer.js"],
  ["js/ui/workbench-preview-renderer.js", "webgpu-lab/full-workbench-preview-renderer.js"]
]);

// Serve the versioned demo GLBs and HDRI from the project root.
export default defineConfig({
  root,
  resolve: {
    alias: dependencyAliases(true)
  },
  plugins: [
    transmissionBlur(),
    externalDracoDecoder(),
    {
      name: "drop-view-webgpu-full-adapters",
      enforce: "pre",
      transform(code, id) {
        if (!id.split("?")[0].endsWith("/three/examples/jsm/objects/Water2Mesh.js")) return null;
        // The addon owns a reflector per compiled graph but exposes no disposal API.
        const declaration = "const reflectionSampler = reflector();";
        const imports = "viewportSafeUV, viewportSharedTexture";
        const refraction = "const refractionSampler = viewportSharedTexture( viewportSafeUV( refractorUV ) );";
        const fresnel = "dot( toEye, normal )";
        if ([declaration, imports, refraction, fresnel].some(part => code.split(part).length !== 2))
          this.error("Recheck the Water2Mesh adapter for this Three.js version.");
        return code
          .replace(imports, "cameraNear, cameraFar, linearDepth, modelWorldMatrix, smoothstep, viewportDepthTexture, viewportSharedTexture")
          .replace(fresnel, "dot( toEye, modelWorldMatrix.mul( vec4( normal.x, normal.z.negate(), normal.y, 0 ) ).xyz )")
          .replace(declaration, `${declaration}
            ( this.waterBody.dropViewReflectors ??= new Set() ).add( reflectionSampler );`)
          // Fade each refracted sample in only when the opaque surface lies
          // behind the water. Three nearby samples soften hard, moving depth
          // edges. Share one color capture and one depth capture across taps.
          .replace(refraction, `const refractionDistortion = ( this.waterBody.dropViewRefractionDistortion ??= uniform( 1 ) );
            const viewportColor = viewportSharedTexture();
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
            const inner = sampleRefracted( screenUV.add( offset.mul( 0.55 ) ) );
            const mid = sampleRefracted( screenUV.add( offset.mul( 0.8 ) ) );
            const outer = sampleRefracted( refractorUV );
            const softened = inner.add( mid.mul( 2 ) ).add( outer ).mul( 0.25 );
            const refractionSampler = mix( originalColor, softened, refractionDistortion );`);
      },
      resolveId(source, importer) {
        if (!importer || !source.startsWith(".")) return null;
        const resolved = path.resolve(
          path.dirname(importer.split("?")[0]),
          source.split("?")[0]
        );
        const relative = path.relative(root, resolved);
        const replacement = replacementModules.get(relative);
        return replacement ? path.join(root, replacement) : null;
      }
    }
  ],
  server: { host: "127.0.0.1", port: 8001, strictPort: true },
  build: {
    outDir: "/tmp/drop-view-webgpu-build",
    rollupOptions: {
      input: path.join(root, "index.html")
    }
  }
});
