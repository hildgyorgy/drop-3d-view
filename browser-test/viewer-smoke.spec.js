import { test, expect } from "@playwright/test";
import { readFile, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { readGlb } from "../js/model/glb-material-patch.js";

const modelPath = fileURLToPath(new URL("../demo/demo_house_2.glb", import.meta.url));

function poolFixture({ vertical = false } = {}) {
  const top = [[-3, 0, -2], [-3, 0, 2], [3, 0, 2], [3, 0, -2]];
  const bottom = top.map(([x, , z]) => [x, -0.6, z]);
  const plane = [top[0], top[1], top[2], top[0], top[2], top[3]];
  const sides = top.flatMap((a, i) => {
    const j = (i + 1) % 4;
    return [top[j], a, bottom[i], top[j], bottom[i], bottom[j]];
  });
  // The closed water body shares its primitive with a disconnected face.
  // Its bottom coincides with the separate pool floor in world space.
  const positions = [...plane, ...sides, bottom[0], bottom[2], bottom[1], bottom[0], bottom[3], bottom[2],
    [3.2, 0, -2], [3.2, 0, 2], [3.8, 0, 2]].flat();
  const binary = Buffer.alloc(positions.length * 4);
  positions.forEach((value, i) => binary.writeFloatLE(value, i * 4));
  const document = {
    asset: { version: "2.0" }, scene: 0, scenes: [{ nodes: [0, 1, 2] }],
    nodes: [{ mesh: 0, translation: [0, 0.6, 0] }, { mesh: 1 },
      { mesh: 2, translation: [1, 0.01, 0], scale: [0.25, 1, 1] }],
    meshes: [0, 1, 2].map(material => ({ primitives: [{ attributes: { POSITION: material === 0 ? 1 : 0 }, material }] })),
    materials: [
      { name: "WATER · Pool surface", pbrMetallicRoughness: { baseColorFactor: [0.03, 0.2, 0.42, 1], metallicFactor: 0 } },
      { pbrMetallicRoughness: { baseColorFactor: [0.65, 0.48, 0.27, 1], metallicFactor: 0 } },
      { pbrMetallicRoughness: { baseColorFactor: [0.05, 0.02, 0.01, 1], metallicFactor: 0 } }
    ],
    buffers: [{ byteLength: binary.length }], bufferViews: [{ buffer: 0, byteLength: binary.length }],
    accessors: [
      { bufferView: 0, componentType: 5126, count: 6, type: "VEC3", min: [-3, 0, -2], max: [3, 0, 2] },
      { bufferView: 0, componentType: 5126, count: positions.length / 3, type: "VEC3", min: [-3, -0.6, -2], max: [3.8, 0, 2] }
    ]
  };
  if (vertical) {
    document.nodes.push({ children: [0, 1, 2], rotation: [0, 0, -Math.SQRT1_2, Math.SQRT1_2] });
    document.scenes[0].nodes = [3];
  }
  const json = Buffer.from(JSON.stringify(document));
  const jsonLength = (json.length + 3) & ~3;
  const glb = Buffer.alloc(28 + jsonLength + binary.length, 32);
  glb.write("glTF");
  glb.writeUInt32LE(2, 4);
  glb.writeUInt32LE(glb.length, 8);
  glb.writeUInt32LE(jsonLength, 12);
  glb.write("JSON", 16);
  json.copy(glb, 20);
  glb.writeUInt32LE(binary.length, 20 + jsonLength);
  glb.writeUInt32LE(0x004e4942, 24 + jsonLength);
  binary.copy(glb, 28 + jsonLength);
  return { name: "pool.glb", mimeType: "model/gltf-binary", buffer: glb };
}

for (const backend of ["webgl", "webgpu"]) {
  test(`Workbench previews and removes geometric grass in ${backend}`, async ({ page }, testInfo) => {
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", message => {
      if (message.type() === "error") errors.push(message.text());
    });
    await page.goto(backend === "webgpu" ? "/?rendererDebug=1" : "/");
    if (backend === "webgpu") {
      const adapter = await page.evaluate(async () => Boolean(await navigator.gpu?.requestAdapter()));
      if (process.env.DVR_REQUIRE_WEBGPU === "1") expect(adapter).toBe(true);
      else test.skip(!adapter, "WebGPU adapter unavailable");
    }
    await page.setInputFiles("#fileInput", poolFixture());
    await expect(page.locator("#startScreen")).toHaveClass(/hidden/);
    await page.locator("#aboutButton").click();
    await page.locator("#materialWorkbenchEntry").click();
    await page.locator("body > canvas").click({ position: { x: 640, y: 400 } });
    await expect(page.locator("#workbenchMaterial")).toContainText("Pool surface");

    await page.locator("#workbenchType").selectOption("grass");
    await expect(page.locator("#workbenchGrassDensity")).toHaveAttribute("aria-valuetext", "1×");
    for (const [id, value, label] of [["Density", "0", "0×"], ["Width", "150", "150%"], ["Height", "12", "12 cm"]]) {
      const input = page.locator(`#workbenchGrass${id}`);
      await input.fill(value);
      await expect(input).toHaveAttribute("aria-valuetext", label);
    }
    await page.locator("#workbenchApply").click();
    await expect(page.locator("#workbenchStatus")).toHaveText("GRASS · RASTER PREVIEW ONLY");
    const greenMinusBlue = async path => {
      const png = await page.screenshot({ clip: { x: 575, y: 365, width: 130, height: 70 }, path });
      return page.evaluate(async encoded => {
        const bitmap = await createImageBitmap(await (await fetch(`data:image/png;base64,${encoded}`)).blob());
        const canvas = new OffscreenCanvas(1, 1);
        const context = canvas.getContext("2d");
        context.drawImage(bitmap, 0, 0, 1, 1);
        bitmap.close();
        const [, green, blue] = context.getImageData(0, 0, 1, 1).data;
        return green - blue;
      }, png.toString("base64"));
    };
    await expect.poll(() => greenMinusBlue()).toBeGreaterThan(10);
    await page.locator("#workbenchGrassDensity").fill("10");
    await expect(page.locator("#workbenchGrassDensity")).toHaveAttribute("aria-valuetext", "10×");
    await page.locator("#workbenchApply").click();
    await expect.poll(() => greenMinusBlue()).toBeGreaterThan(10);
    await greenMinusBlue(testInfo.outputPath("grass.png"));
    await page.getByRole("button", { name: "REMOVE GRASS" }).click();
    await expect.poll(() => greenMinusBlue()).toBeLessThan(-10);
    await page.locator("#workbenchUndo").click();
    await expect.poll(() => greenMinusBlue()).toBeGreaterThan(10);
    await expect(page.locator("#workbenchGrassHeight")).toHaveValue("12");
    expect(errors).toEqual([]);
  });
}

for (const backend of ["webgl", "webgpu"]) {
  test(`Workbench saves, restores and removes a vertical water face in ${backend}`, async ({ page }, testInfo) => {
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", message => {
      if (message.type() === "error") errors.push(message.text());
    });
    await page.goto(backend === "webgpu" ? "/?rendererDebug=1" : "/");
    if (backend === "webgpu") {
      const adapter = await page.evaluate(async () => Boolean(await navigator.gpu?.requestAdapter()));
      if (process.env.DVR_REQUIRE_WEBGPU === "1") expect(adapter).toBe(true);
      else test.skip(!adapter, "WebGPU adapter unavailable");
    }
    await page.setInputFiles("#fileInput", poolFixture({ vertical: true }));
    await expect(page.locator("#startScreen")).toHaveClass(/hidden/);
    await page.locator("#aboutButton").click();
    await page.locator("#materialWorkbenchEntry").click();
    const pick = () => page.locator("body > canvas").click({ position: { x: 640, y: 400 } });
    await pick();
    await expect(page.locator("#workbenchMaterial")).toContainText("Pool surface");
    await expect(page.getByRole("button", { name: "USE UPWARD WATER FACE" })).toBeVisible();
    const frame = options => page.screenshot({ clip: { x: 580, y: 360, width: 120, height: 80 }, ...options });
    const source = await frame();
    await page.locator("#workbenchType").selectOption("water");
    await page.locator("#workbenchApply").click();
    await expect(page.getByRole("button", { name: "REMOVE WATER" })).toBeVisible();
    await expect.poll(async () => Buffer.compare(await frame(), source)).not.toBe(0);
    await frame({ path: testInfo.outputPath("vertical-water.png") });

    async function save() {
      await page.locator("#openAgain").click();
      const download = page.waitForEvent("download");
      await page.locator("#exportGlb").click();
      const buffer = await readFile(await (await download).path());
      await page.locator("#filePanel [data-close]").click();
      const { json } = readGlb(buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength));
      return { buffer, water: json.asset.extras?.dropView?.waterSurface };
    }
    const { buffer, water } = await save();
    expect(water.version).toBe(1);
    expect(water.normal[0]).toBeCloseTo(1);
    expect(water).not.toHaveProperty("faceIndex");

    await page.setInputFiles("#fileInput", { name: "vertical-water.glb", mimeType: "model/gltf-binary", buffer });
    await expect(page.locator("#workbenchMaterial")).toHaveText("—");
    await pick();
    await expect(page.locator("#workbenchType")).toHaveValue("water");
    await page.getByRole("button", { name: "REMOVE WATER" }).click();
    await expect(page.locator("#workbenchType")).toHaveValue("surface");
    expect((await save()).water).toBeUndefined();
    expect(errors).toEqual([]);
  });
}

for (const backend of ["webgl", "webgpu"]) {
  test(`Workbench animates pool water in ${backend} and restores it on undo`, async ({ page }, testInfo) => {
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", message => {
      if (message.type() === "error") errors.push(message.text());
    });
    await page.goto(backend === "webgpu" ? "/?rendererDebug=1" : "/");
    if (backend === "webgpu") {
      const adapter = await page.evaluate(async () => Boolean(await navigator.gpu?.requestAdapter()));
      if (process.env.DVR_REQUIRE_WEBGPU === "1") expect(adapter).toBe(true);
      else test.skip(!adapter, "WebGPU adapter unavailable");
    }
    await page.setInputFiles("#fileInput", poolFixture());
    await expect(page.locator("#startScreen")).toHaveClass(/hidden/);
    await page.locator("#aboutButton").click();
    await page.locator("#materialWorkbenchEntry").click();
    await page.locator("body > canvas").click({ position: { x: 640, y: 400 } });
    await expect(page.locator("#workbenchMaterial")).toContainText("Pool surface");
    await expect(page.locator("#workbenchApply")).toBeEnabled();
    const frame = async path => {
      const png = await page.screenshot({ clip: { x: 550, y: 360, width: 180, height: 80 }, path });
      return page.evaluate(async base64 => {
        const bitmap = await createImageBitmap(await (await fetch(`data:image/png;base64,${base64}`)).blob());
        const canvas = new OffscreenCanvas(36, 16);
        const ctx = canvas.getContext("2d");
        ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
        bitmap.close();
        return [...ctx.getImageData(0, 0, canvas.width, canvas.height).data];
      }, png.toString("base64"));
    };
    const difference = (a, b) => a.reduce((sum, value, i) => sum + Math.abs(value - b[i]), 0) / a.length;
    const original = await frame();
    await page.locator("#workbenchType").selectOption("water");
    await page.locator("#workbenchApply").click();
    await expect(page.locator("#workbenchStatus")).toHaveText("WATER · RASTER PREVIEW ONLY");
    await expect.poll(async () => difference(await frame(), original)).toBeGreaterThan(5);
    const animated = await frame(testInfo.outputPath("water.png"));
    await expect.poll(async () => difference(await frame(), animated)).toBeGreaterThan(0.1);
    await page.locator("#workbenchUndo").click();
    await expect.poll(async () => difference(await frame(), original)).toBeLessThan(2);
    await expect(page.locator("#workbenchType")).toHaveValue("surface");

    await page.locator("#workbenchType").selectOption("water");
    await page.locator("#workbenchApply").click();
    await page.locator("#workbenchClose").click();
    await page.mouse.move(640, 380);
    await page.mouse.down();
    const orbitFrames = [];
    // Sample actual raster output during a drag, including at a lower angle.
    for (let step = 1; step <= 3; step++) {
      await page.mouse.move(640 + step * 24, 380 - step * 12, { steps: 4 });
      orbitFrames.push(await frame(testInfo.outputPath(`water-orbit-${step}.png`)));
    }
    await page.mouse.up();
    await page.locator("#aboutButton").click();
    await page.locator("#materialWorkbenchEntry").click();
    for (const pixels of orbitFrames) {
      const shades = pixels.filter((_, i) => i % 4 === 0);
      expect(Math.max(...shades) - Math.min(...shades)).toBeGreaterThan(10);
    }
    expect(difference(orbitFrames[0], orbitFrames[2])).toBeGreaterThan(1);
    await expect(page.locator("#workbenchStatus")).toHaveText("WATER · RASTER PREVIEW ONLY");
    await expect(page.getByText("WATER DEBUG", { exact: true })).toHaveCount(0);
    expect(errors).toEqual([]);
  });
}

test("Workbench classifies dropped maps, accepts manual roles and exports DX normals with ARM AO", async ({ page }) => {
  const backend = process.env.DVR_TEST_RENDERER ?? "webgl";
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto(backend === "webgpu" ? "/?rendererDebug=1" : "/");
  await page.setInputFiles("#fileInput", modelPath);
  await expect(page.locator("#startScreen")).toHaveClass(/hidden/);
  await page.locator("#aboutButton").click();
  await page.locator("#materialWorkbenchEntry").click();
  await page.locator("body > canvas").click({ position: { x: 640, y: 400 } });
  await expect(page.locator("#workbenchApply")).toBeEnabled();
  await page.locator("#workbenchType").selectOption("surface");
  if (await page.locator("#workbenchClearMaps").isEnabled())
    await page.locator("#workbenchClearMaps").click();
  const index = Number((await page.locator("#workbenchMaterial").textContent()).match(/#(\d+)/)[1]);

  async function dropMaps(maps) {
    await page.evaluate(async maps => {
      const transfer = new DataTransfer();
      for (const { name, pixel } of maps) {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 2;
        const context = canvas.getContext("2d");
        context.fillStyle = `rgb(${pixel.join(",")})`;
        context.fillRect(0, 0, 2, 2);
        const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
        transfer.items.add(new File([blob], name, { type: "image/png" }));
      }
      document.querySelector(".workbench-file").dispatchEvent(new DragEvent("drop", {
        bubbles: true, cancelable: true, dataTransfer: transfer
      }));
    }, maps);
    await expect(page.locator("#workbenchAddMaps")).toBeEnabled();
  }

  await dropMaps([
    { name: "Bricks001_Color.png", pixel: [90, 60, 30] },
    { name: "wood_nor_dx_1k.png", pixel: [128, 64, 250] },
    { name: "wood_arm_1k.png", pixel: [70, 180, 220] }
  ]);
  await expect(page.getByRole("combobox", { name: "Map type for Bricks001_Color.png", exact: true })).toHaveValue("color");
  await expect(page.getByRole("combobox", { name: "Map type for wood_nor_dx_1k.png", exact: true })).toHaveValue("normalDx");
  await expect(page.locator("#workbenchMaps .workbench-map-item")).toHaveCount(3);
  await dropMaps([{ name: "my-favourite-wood.png", pixel: [100, 80, 40] }]);
  await expect(page.locator("#workbenchMaps .workbench-map-item")).toHaveCount(4);
  await page.getByRole("combobox", { name: "Map type for my-favourite-wood.png", exact: true }).selectOption("color");
  // Reassignment preserves the displaced image for a deliberate new choice.
  await expect(page.getByRole("combobox", { name: "Map type for Bricks001_Color.png", exact: true })).toHaveValue("");
  await page.getByRole("combobox", { name: "Map type for Bricks001_Color.png", exact: true }).selectOption("roughness");
  await expect(page.locator("#workbenchStatus")).toBeEmpty();
  await page.locator("#workbenchApply").click();
  await expect(page.locator("#workbenchApply")).toBeEnabled();
  await expect(page.locator("#workbenchStatus")).toBeEmpty();
  await page.locator("#materialWorkbench").evaluate(panel => { panel.scrollTop = 0; });
  await page.locator("#materialWorkbench").screenshot({ path: `test-results/workbench-map-roles-${backend}.png` });

  async function exportedPixels() {
    await page.locator("#openAgain").click();
    const download = page.waitForEvent("download");
    await page.locator("#exportGlb").click();
    const bytes = await readFile(await (await download).path());
    const { json, binary } = readGlb(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength));
    const material = json.materials[index];
    const images = {};
    for (const [kind, info] of Object.entries({
      normal: material.normalTexture, ao: material.occlusionTexture,
      packed: material.pbrMetallicRoughness.metallicRoughnessTexture
    })) {
      expect(info.texCoord).toBe(1);
      const image = json.images[json.textures[info.index].source];
      const view = json.bufferViews[image.bufferView];
      images[kind] = [...binary.slice(view.byteOffset || 0, (view.byteOffset || 0) + view.byteLength)];
    }
    await page.locator("#filePanel [data-close]").click();
    return page.evaluate(async images => {
      const pixels = {};
      for (const [kind, bytes] of Object.entries(images)) {
        const bitmap = await createImageBitmap(new Blob([new Uint8Array(bytes)], { type: "image/png" }));
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 2;
        const context = canvas.getContext("2d");
        context.drawImage(bitmap, 0, 0);
        pixels[kind] = [...context.getImageData(0, 0, 1, 1).data];
        bitmap.close();
      }
      return pixels;
    }, images);
  }
  const first = await exportedPixels();
  expect(first.normal).toEqual([128, 191, 250, 255]);
  expect(first.ao).toEqual([70, 70, 70, 255]);
  expect(first.packed).toEqual([255, 180, 220, 255]);
  // An individually added AO replaces derived ARM AO without losing other maps.
  await dropMaps([{ name: "Bricks001_AmbientOcclusion.png", pixel: [110, 110, 110] }]);
  await page.locator("#workbenchApply").click();
  await expect(page.locator("#workbenchApply")).toBeEnabled();
  const second = await exportedPixels();
  expect(second.ao).toEqual([110, 110, 110, 255]);
  expect(second.normal).toEqual([128, 191, 250, 255]);
  expect(errors).toEqual([]);
});

test("Workbench converts a surface to clean physical glass and back, with export and undo", async ({ page }) => {
  const backend = process.env.DVR_TEST_RENDERER ?? "webgl";
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.goto(backend === "webgpu" ? "/?rendererDebug=1" : "/");
  await page.setInputFiles("#fileInput", modelPath);
  await expect(page.locator("#startScreen")).toHaveClass(/hidden/);
  await page.locator("#aboutButton").click();
  await page.locator("#materialWorkbenchEntry").click();
  await page.locator("body > canvas").click({ position: { x: 640, y: 400 } });
  await expect(page.locator("#workbenchApply")).toBeEnabled();
  const materialIndex = Number((await page.locator("#workbenchMaterial").textContent()).match(/#(\d+)/)[1]);
  let lastExportPath;
  let glassPath;

  async function applyType(type) {
    await page.locator("#workbenchType").selectOption(type);
    await page.locator("#workbenchApply").click();
    await expect(page.locator("#workbenchApply")).toBeEnabled();
    await expect(page.locator("#workbenchStatus")).toBeEmpty();
  }
  async function exportedMaterial() {
    await page.locator("#openAgain").click();
    const download = page.waitForEvent("download");
    await page.locator("#exportGlb").click();
    lastExportPath = await (await download).path();
    const bytes = await readFile(lastExportPath);
    await page.locator("#filePanel [data-close]").click();
    return readGlb(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength)).json.materials[materialIndex];
  }
  await applyType("glass");
  const glass = await exportedMaterial();
  glassPath = lastExportPath;
  expect(glass.pbrMetallicRoughness).toEqual({
    baseColorFactor: [1, 1, 1, 1], metallicFactor: 0, roughnessFactor: 0.03
  });
  expect(glass.extensions).toEqual({
    KHR_materials_transmission: { transmissionFactor: 0.98 },
    KHR_materials_ior: { ior: 1.5 }
  });
  expect(glass.extras.archicad.clearGlassOverride).toBe(true);
  for (const type of ["surface", "metal", "lacquered"]) {
    await applyType(type);
    const opaque = await exportedMaterial();
    expect(opaque.extensions?.KHR_materials_transmission).toBeUndefined();
    expect(opaque.extensions?.KHR_materials_volume).toBeUndefined();
    expect(opaque.extras.archicad.clearGlassOverride).toBe(false);
    await page.locator("#workbenchUndo").click();
    await expect(page.locator("#workbenchType")).toHaveValue("glass");
  }
  await page.locator("#workbenchReset").click();
  await expect(page.locator("#workbenchReset")).toBeDisabled();

  // Reopen actual saved glass so the next edit starts from a physical-glass
  // baseline, rather than from the first model's opaque original material.
  await page.setInputFiles("#fileInput", {
    name: "saved-glass.glb", mimeType: "model/gltf-binary", buffer: await readFile(glassPath)
  });
  await expect(page.locator("#workbenchMaterial")).toHaveText("—");
  await page.locator("body > canvas").click({ position: { x: 640, y: 400 } });
  await expect(page.locator("#workbenchType")).toHaveValue("glass");
  await applyType("surface");
  const reopenedSurface = await exportedMaterial();
  expect(reopenedSurface.extensions?.KHR_materials_transmission).toBeUndefined();
  expect(reopenedSurface.extras.archicad.clearGlassOverride).toBe(false);
  await page.locator("#workbenchReset").click();
  await expect(page.locator("#workbenchType")).toHaveValue("glass");
  expect(errors).toEqual([]);
});

async function openBlenderTools(page) {
  if (!await page.locator("#blenderRenderPanel").evaluate(panel => panel.open)) {
    if (!await page.locator("#aboutMenu").isVisible())
      await page.locator("#aboutButton").click();
    await page.locator("#blenderRenderEntry").click();
  }
}

async function expectVisibleCanvas(page) {
  const canvas = page.locator("body > canvas");
  await expect(canvas).toBeVisible();
  // WebKit may clear the WebGL drawing buffer after compositing, so test the
  // actually displayed canvas rather than readPixels/drawImage afterwards.
  const screenshot = await canvas.screenshot();
  expect(screenshot.byteLength).toBeGreaterThan(20_000);
}

test("debug uses WebGPU and switches path tracer kernels without reloading", async ({ page }) => {
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.goto("/");
  await page.evaluate(() => localStorage.setItem("drop-view-renderer-mode", "webgpu"));
  await page.reload();
  await page.setInputFiles("#fileInput", modelPath);
  await expect(page.locator("#photo1Button")).toHaveAttribute("title", "Progressive path tracing");
  await expect(page.locator("#pathTracerKernelPicker")).toBeHidden();
  await expect(page.locator("#startScreen")).toHaveClass(/hidden/);

  const webGpuAvailable = await page.evaluate(async () => Boolean(await navigator.gpu?.requestAdapter()));
  if (process.env.DVR_REQUIRE_WEBGPU === "1") expect(webGpuAvailable).toBe(true);
  await page.evaluate(() => localStorage.setItem("drop-view-renderer-mode", "webgl"));
  await page.goto("/?rendererDebug=1");
  await expect(page.locator('[data-renderer-mode]')).toHaveCount(0);
  if (webGpuAvailable) {
    await page.locator("#aboutButton").click();
    const megakernel = page.locator('[data-path-tracer-kernel="megakernel"]');
    const wavefront = page.locator('[data-path-tracer-kernel="wavefront"]');
    await expect(megakernel).toHaveAttribute("aria-pressed", "true");
    await page.setInputFiles("#fileInput", modelPath);
    await expect(page.locator("#photo1Button")).toHaveAttribute("title", /WebGPU path tracing/);
    await expect(page.locator("#photo1Button")).toBeEnabled();
    await expect(page.locator("#startScreen")).toHaveClass(/hidden/);
    // Non-neutral tuning creates a canvas stacking context. Controls must
    // remain above it after the start screen releases the adaptive UI's z-index.
    await page.locator("#openAgain").click();
    await expect(page.locator("#filePanel")).toBeVisible();
    await page.locator("#filePanel [data-close]").click();

    const tuningPanel = page.locator(".webgpu-tuning");
    await tuningPanel.locator("summary").click();
    const glassBlur = tuningPanel.locator('[data-tuning="glassBlur"]');
    await expect(glassBlur).toHaveValue("0.25");
    await glassBlur.fill("0");
    await glassBlur.dispatchEvent("input");
    await expect(glassBlur.locator("..").locator("output")).toHaveText("0.00");
    await glassBlur.fill("1");
    await glassBlur.dispatchEvent("input");
    await expect(glassBlur.locator("..").locator("output")).toHaveText("1.00");
    await glassBlur.fill("0.25");
    await glassBlur.dispatchEvent("input");
    await tuningPanel.locator("summary").click();

    // Hold the first BVH jobs back so replacement reliably hits the
    // cancellation path, even on a fast machine.
    await page.evaluate(() => {
      const WorkerConstructor = window.Worker;
      window.Worker = class extends WorkerConstructor {
        postMessage() {
          document.documentElement.dataset.traceWorkerStarted = "true";
        }
        terminate() {
          document.documentElement.dataset.traceWorkerTerminated = "true";
          return super.terminate();
        }
      };
      window.restoreTraceWorker = () => { window.Worker = WorkerConstructor; };
    });
    await page.locator("#photo1Button").click();
    await expect(page.locator("html")).toHaveAttribute("data-trace-worker-started", "true");
    const replacementPath = fileURLToPath(new URL("../demo/demo_house.glb", import.meta.url));
    await page.setInputFiles("#fileInput", replacementPath);
    await expect(page.locator("html")).toHaveAttribute("data-trace-worker-terminated", "true");
    await expect(page.locator("#photo1Button")).toHaveText("PATH TRACER");
    await page.evaluate(() => window.restoreTraceWorker());

    await page.locator("#photo1Button").click();
    await expect(page.locator("#performanceStats")).toHaveText(/SAMPLES • [1-9][0-9]*/, { timeout: 60_000 });
    await page.locator("#photo1Button").click();
    await expect(page.locator("#photo1Button")).toHaveText("RESUME");
    await page.locator("#photo1Button").click();
    await expect(page.locator("#photo1Button")).toHaveText("PAUSE");

    await page.setInputFiles("#fileInput", modelPath);
    await expect(page.locator("#photo1Button")).toHaveText("PATH TRACER");
    await page.locator("#photo1Button").click();
    await expect(page.locator("#performanceStats")).toHaveText(/SAMPLES • [1-9][0-9]*/, { timeout: 20_000 });
    const openedAt = await page.evaluate(() => performance.timeOrigin);
    if (!await page.locator("#aboutMenu").isVisible()) await page.locator("#aboutButton").click();
    await wavefront.click();
    await expect(wavefront).toHaveAttribute("aria-pressed", "true");
    await expect(megakernel).toHaveAttribute("aria-pressed", "false");
    await expect(page.locator("#performanceStats")).toHaveText(/SAMPLES • [1-9][0-9]*/, { timeout: 30_000 });
    expect(await page.evaluate(() => performance.timeOrigin)).toBe(openedAt);
    await page.locator("#photo1Button").click();
    await expect(page.locator("#photo1Button")).toHaveText("RESUME");

    // Keep recovery coverage after dropping the UI's cross-backend reload.
    const recovered = page.waitForEvent("load");
    await page.evaluate(() => window.dispatchEvent(new CustomEvent(
      "dropview:gpu-device-lost", { detail: { api: "test", scope: "viewer" } }
    )));
    await recovered;
    await expect(page.locator("#startScreen")).toHaveClass(/hidden/);
    await expect(page.locator("#photo1Button")).toBeEnabled();
    await page.locator("#aboutButton").click();
    await expect(wavefront).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("body > canvas")).toBeVisible();
    expect(errors).toEqual([]);
  } else {
    await expect(page.locator("#startMessageText")).toHaveText(/could not start/i);
    await expect(page.locator("#photo1Button")).not.toHaveAttribute("title", "Progressive path tracing");
  }
});

test("a user GLB saves and reopens as a visible render package", async ({ page }) => {
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => {
    if (message.type() === "error") errors.push(message.text());
  });

  await page.goto("/");
  await page.setInputFiles("#fileInput", modelPath);
  await expect(page.locator("#startScreen")).toHaveClass(/hidden/);
  await expect(page.locator("#photo1Button")).toBeEnabled();
  await expectVisibleCanvas(page);

  await page.locator("#openAgain").click();
  await expect(page.locator("#filePanel #openModelFile")).toBeVisible();
  await expect(page.locator("#filePanel #exportGlb")).toBeVisible();
  await expect(page.locator("#filePanel #renderSnapshotExport")).toHaveCount(0);
  await expect(page.locator("#filePanel #renderPackageInput")).toHaveCount(0);
  await expect(page.locator("#filePanel #renderBridgeRender")).toHaveCount(0);
  await page.locator("#filePanel [data-close]").click();

  await openBlenderTools(page);
  await page.locator("#importTab").click();
  await expect(page.locator("#importTab")).toHaveText("IMPORT / EXPORT");
  await expect(page.locator("#exportTab")).toHaveText("RENDER");
  await expect(page.locator("#openRenderPackage")).toBeVisible();
  await expect(page.locator("#renderBridgeRender")).toBeHidden();
  await page.locator("#exportTab").click();
  await expect(page.locator("#renderBridgeRender")).toHaveText("RENDER SCENE");
  await expect(page.locator("#renderDenoise")).toBeChecked();
  await expect(page.locator("#renderAdaptive")).toBeChecked();
  await page.locator("#renderDenoise").uncheck();
  await page.locator("#renderAdaptive").uncheck();
  await expect(page.locator("#renderDenoise")).not.toBeChecked();
  await expect(page.locator("#renderAdaptive")).not.toBeChecked();
  await page.locator("#importTab").click();
  await expect(page.locator("#renderSnapshotExport")).toBeEnabled();
  const downloadPromise = page.waitForEvent("download");
  await page.locator("#renderSnapshotExport").click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("demo_house_2.dvrender");
  const packagePath = await download.path();
  expect(packagePath).toBeTruthy();
  expect((await stat(packagePath)).size).toBeGreaterThan(1_000_000);

  await page.locator("#importTab").click();
  await page.setInputFiles("#renderPackageInput", packagePath);
  await expect(page.locator("#blenderRenderPanel")).not.toHaveAttribute("open", "");
  await expect(page.locator("#photo1Button")).toBeEnabled();
  await expectVisibleCanvas(page);

  expect(errors).toEqual([]);
});

test("orthographic package preserves the zoomed portrait camera frame on reopen", async ({ page }) => {
  await page.setViewportSize({ width: 800, height: 1000 });
  await page.goto("/");
  await page.setInputFiles("#fileInput", modelPath);
  await expect(page.locator("#startScreen")).toHaveClass(/hidden/);
  await page.locator("#orthoButton").click();
  const canvas = page.locator("body > canvas");
  await canvas.hover();
  await page.mouse.wheel(0, -200);
  // OrbitControls handles the wheel synchronously; await a displayed frame.
  await expectVisibleCanvas(page);

  async function exportPackage() {
    await openBlenderTools(page);
    await page.locator("#importTab").click();
    const downloadPromise = page.waitForEvent("download");
    await page.locator("#renderSnapshotExport").click();
    const path = await (await downloadPromise).path();
    const bytes = await readFile(path);
    return { path, manifest: JSON.parse(bytes.subarray(12, 12 + bytes.readUInt32LE(8))) };
  }

  const first = await exportPackage();
  const camera = first.manifest.viewSession.camera;
  expect(camera.projection).toBe("ortho");
  expect(camera.zoom).toBeGreaterThan(1);
  const frame = camera.orthographic;
  expect((frame.right - frame.left) / (frame.top - frame.bottom))
    .toBeCloseTo(first.manifest.renderSize.width / first.manifest.renderSize.height, 6);
  await page.locator("#importTab").click();
  await page.setInputFiles("#renderPackageInput", first.path);
  await expect(page.locator("#blenderRenderPanel")).not.toHaveAttribute("open", "");
  await expectVisibleCanvas(page);
  const second = await exportPackage();
  expect(second.manifest.viewSession.camera.orthographic).toEqual(frame);
  expect(second.manifest.viewSession.camera.zoom).toBeCloseTo(camera.zoom, 6);
});

test("a lost WebGL context rebuilds the visible viewer", async ({ page }) => {
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.goto("/");
  await page.setInputFiles("#fileInput", modelPath);
  await expect(page.locator("#startScreen")).toHaveClass(/hidden/);
  await expectVisibleCanvas(page);

  const supported = await page.evaluate(() => {
    window.__dropViewGpuRecoveryEvents = [];
    window.addEventListener("dropview:gpu-context-lost", () => {
      window.__dropViewGpuRecoveryEvents.push("lost");
    });
    window.addEventListener("dropview:gpu-context-restored", () => {
      window.__dropViewGpuRecoveryEvents.push("restored");
    });
    const canvas = document.querySelector("body > canvas");
    const context = canvas?.getContext("webgl2");
    const extension = context?.getExtension("WEBGL_lose_context");
    if (!extension) return false;
    extension.loseContext();
    setTimeout(() => extension.restoreContext(), 150);
    return true;
  });
  if (!supported) {
    test.info().annotations.push({
      type: "WebGL",
      description: "WEBGL_lose_context is unavailable in this WebKit runtime."
    });
    return;
  }

  await expect.poll(() => page.evaluate(
    () => window.__dropViewGpuRecoveryEvents
  )).toEqual(["lost", "restored"]);
  await expectVisibleCanvas(page);
  await page.locator("#openAgain").click();
  await expect(page.locator("#exportModelName")).toHaveText("demo_house_2.glb");

  await page.locator("#filePanel [data-close]").click();
  await page.locator("#aboutButton").click();
  await page.locator("#materialWorkbenchEntry").click();
  const materialPreview = page.locator("#workbenchSpherePreview canvas");
  await expect(materialPreview).toBeVisible();
  const previewRecovered = await materialPreview.evaluate(canvas => {
    const context = canvas.getContext("webgl2");
    const extension = context?.getExtension("WEBGL_lose_context");
    if (!extension) return false;
    return new Promise(resolve => {
      canvas.addEventListener("webglcontextrestored", () => {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve(true)));
      }, { once: true });
      extension.loseContext();
      setTimeout(() => extension.restoreContext(), 150);
    });
  });
  if (previewRecovered) {
    const previewScreenshot = await materialPreview.screenshot();
    expect(previewScreenshot.byteLength).toBeGreaterThan(1_000);
  } else {
    test.info().annotations.push({
      type: "WebGL",
      description: "Material preview context-loss coverage is unavailable."
    });
  }
  expect(errors).toEqual([]);
});

test("the WebGL path tracer builds its BVH in a worker", async ({ page }) => {
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => {
    if (message.type() === "error") errors.push(message.text());
  });
  await page.goto("/");
  await page.setInputFiles("#fileInput", modelPath);
  await expect(page.locator("#photo1Button")).toBeEnabled();
  await page.locator("#photo1Button").click();
  await expect(page.locator("#performanceStats")).toHaveText(
    /SAMPLES • [1-9][0-9]*/,
    { timeout: 60_000 }
  );
  await expect(page.locator("#photo1Button")).not.toHaveAttribute("aria-busy", "true");
  await expectVisibleCanvas(page);
  expect(errors).toEqual([]);
});
