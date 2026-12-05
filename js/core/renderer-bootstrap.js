/* One document/UI, with renderer-specific module graphs selected at startup. */
import { chooseRendererBackend } from "./backend-choice.js?v=pathtracer-kernels-1";
import { clearBackendHandoff, saveBackendHandoff,
  takeBackendHandoff } from "./backend-handoff.js?v=embedded-hdri-1";
import {
  enableEmbedBridge,
  readEmbedConfiguration,
  sendEmbedEvent
} from "./embed-bridge.js";

const localRendererPorts = { webgl: "8002", webgpu: "8001" };
const localComparison = location.hostname === "127.0.0.1" &&
  Object.values(localRendererPorts).includes(location.port);
const packagedRenderers = window.__DROP_VIEW_RENDERER_PACKAGES__ || null;
const debugEnabled = new URLSearchParams(location.search).get("rendererDebug") === "1";
const recoveryKey = "drop-view-gpu-recovery";
const backend = chooseRendererBackend(debugEnabled, Boolean(navigator.gpu));
const embedConfig = readEmbedConfiguration();

async function start() {
  const recoveryRequested = sessionStorage.getItem(recoveryKey) !== null;
  if (recoveryRequested) sessionStorage.removeItem(recoveryKey);
  let recoveryCompleted = !recoveryRequested;

  let app = null;
  let deviceRecoveryStarted = false;
  window.addEventListener("dropview:gpu-device-lost", event => {
    if (deviceRecoveryStarted || !app) return;
    if (!recoveryCompleted) {
      console.error("GPU device was lost again during recovery", event.detail);
      window.alert("THE GPU WAS LOST AGAIN DURING RECOVERY. RELOAD THE PAGE AFTER CLOSING OTHER GPU-HEAVY APPLICATIONS.");
      return;
    }
    deviceRecoveryStarted = true;
    void (async () => {
      try {
        const current = await app.getBackendHandoff({ bestEffort: true });
        if (current?.file) {
          await saveBackendHandoff(
            current.file,
            current.viewSession,
            current.workbench,
            current.sourceKind,
            current.environment
          );
        } else {
          await clearBackendHandoff();
        }
        sessionStorage.setItem(recoveryKey, JSON.stringify(event.detail || {}));
        location.reload();
      } catch (error) {
        deviceRecoveryStarted = false;
        console.error("GPU recovery handoff could not be saved", error);
        window.alert("THE GPU WAS LOST AND THE SCENE COULD NOT BE PREPARED FOR RELOAD. SAVE YOUR SOURCE FILE IF POSSIBLE, THEN RELOAD THE PAGE.");
      }
    })();
  });
  if (!backend)
    throw new Error("WebGPU is unavailable. Open the viewer without rendererDebug=1 to use WebGL.");

  if (packagedRenderers) {
    const moduleUrl = new URL(packagedRenderers[backend], document.baseURI).href;
    app = await import(/* @vite-ignore */ moduleUrl);
  } else if (localComparison && location.port !== localRendererPorts[backend]) {
    const moduleUrl = `http://127.0.0.1:${localRendererPorts[backend]}/js/main.js?v=renderer-ab`;
    app = await import(/* @vite-ignore */ moduleUrl);
  } else {
    app = await import("../main.js?v=renderer-ab");
  }
  await app.bootPromise;
  enableEmbedBridge(app, embedConfig);

  const handoff = recoveryRequested ? await takeBackendHandoff() : null;
  if (handoff?.fileBytes || handoff?.file) {
    const file = new File([handoff.fileBytes ?? handoff.file], handoff.fileName,
      { type: "model/gltf-binary" });
    await app.openBackendHandoff(file, handoff);
  }
  recoveryCompleted = true;
  if (recoveryRequested)
    window.dispatchEvent(new CustomEvent("dropview:gpu-recovered"));
}

start().catch(error => {
  console.error("Renderer startup failed", error);
  const message = document.querySelector("#startMessageText");
  if (message) message.textContent = `RENDERER COULD NOT START: ${error.message}`;
  document.querySelector("#startMessage")?.classList.add("error");
  sendEmbedEvent(embedConfig, "startup-error");
});
