import { fileURLToPath } from "node:url";
import path from "node:path";

export const projectRoot = fileURLToPath(new URL("..", import.meta.url));
const dependencies = path.join(projectRoot, "webgpu-lab/node_modules");

const threeAliases = [
  {
    find: /^three\/webgpu$/,
    replacement: path.join(dependencies, "three/build/three.webgpu.js")
  },
  {
    find: /^three\/tsl$/,
    replacement: path.join(dependencies, "three/build/three.tsl.js")
  },
  {
    find: /^three\/addons\//,
    replacement: `${path.join(dependencies, "three/examples/jsm")}/`
  },
  {
    find: /^three\/examples\/jsm\//,
    replacement: `${path.join(dependencies, "three/examples/jsm")}/`
  },
  {
    find: /^three$/,
    replacement: path.join(dependencies, "three/build/three.module.js")
  }
];

// Both graphs use the same Three.js pin. Resolve the legacy tracer's BVH
// imports here too, since its declared peer range also accepts the new BVH.
export function dependencyAliases(webgpu = false) {
  const bvh = webgpu ? "three-mesh-bvh" : "three-mesh-bvh-webgl";
  const tracer = webgpu ? "three-gpu-pathtracer" : "three-gpu-pathtracer-webgl";
  return [
    ...threeAliases,
    {
      find: /^three-mesh-bvh\/worker$/,
      replacement: path.join(dependencies, bvh, "src/workers/GenerateMeshBVHWorker.js")
    },
    {
      find: /^three-mesh-bvh$/,
      replacement: path.join(dependencies, bvh, "src/index.js")
    },
    {
      find: /^three-gpu-pathtracer\/src\//,
      replacement: `${path.join(dependencies, tracer, "src")}/`
    }
  ];
}
