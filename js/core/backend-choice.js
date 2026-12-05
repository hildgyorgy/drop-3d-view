export function chooseRendererBackend(debugEnabled, webgpuAvailable) {
  if (!debugEnabled) return "webgl";
  return webgpuAvailable ? "webgpu" : null;
}
