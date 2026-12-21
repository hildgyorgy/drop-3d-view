import { PMREMGenerator } from "three/webgpu";
import { createWebGpuRenderer } from "../core/webgpu-renderer.js";

export async function createWorkbenchPreviewRenderer(canvas) {
  const renderer = createWebGpuRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  await renderer.init();
  const handleDeviceLost = renderer.onDeviceLost.bind(renderer);
  renderer.onDeviceLost = info => {
    handleDeviceLost(info);
    window.dispatchEvent(new CustomEvent("dropview:gpu-device-lost", {
      detail: { ...info, scope: "material-preview" }
    }));
  };
  return { renderer, PMREMGenerator };
}
