import { Renderer, StandardNodeLibrary, WebGPUBackend } from "three/webgpu";

export function createWebGpuRenderer(options) {
  const renderer = new Renderer(new WebGPUBackend(options), options);
  renderer.library = new StandardNodeLibrary();
  renderer.isWebGPURenderer = true;
  return renderer;
}
