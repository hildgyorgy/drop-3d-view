import { test, expect } from "@playwright/test";
import { readFile, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { readGlb } from "../js/model/glb-material-patch.js";

const modelPath = fileURLToPath(new URL("../demo/demo_house_2.glb", import.meta.url));

test("startup reports an unavailable WebGPU adapter on both URLs", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "gpu", {
      value: { requestAdapter: async () => null }
    });
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, options) {
      if (type === "webgl" || type === "webgl2") document.documentElement.dataset.glContext = type;
      return getContext.call(this, type, options);
    };
  });
  for (const url of ["/", "/?rendererDebug=1"]) {
    await page.goto(url);
    await expect(page.locator("#startMessage")).toHaveClass(/error/);
    await expect(page.locator("#startMessageText")).toHaveText(/could not start.*WebGPU/i);
    await expect(page.locator("html")).not.toHaveAttribute("data-gl-context");
  }
});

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
  return glbFixture("pool.glb", document, binary);
}

function glassShadowFixture() {
  const box = [
    [-1.05, 0, -0.35], [-0.65, 0, -0.35], [-0.65, 0, 0.35], [-1.05, 0, 0.35],
    [-1.05, 2.2, -0.35], [-0.65, 2.2, -0.35], [-0.65, 2.2, 0.35], [-1.05, 2.2, 0.35]
  ];
  const faces = [[0, 1, 2, 3], [4, 7, 6, 5], [0, 4, 5, 1],
    [1, 5, 6, 2], [2, 6, 7, 3], [3, 7, 4, 0]];
  const positions = new Float32Array([
    -6, 0, -6, -6, 0, 6, 6, 0, 6, -6, 0, -6, 6, 0, 6, 6, 0, -6,
    0, 0, -2, 0, 3, -2, 0, 3, 2, 0, 0, -2, 0, 3, 2, 0, 0, 2,
    ...faces.flatMap(([a, b, c, d]) => [a, b, c, a, c, d].flatMap(index => box[index]))
  ]);
  const document = {
    asset: { version: "2.0" },
    extensionsUsed: ["KHR_materials_transmission"],
    scene: 0,
    scenes: [{ nodes: [0, 1, 2], extras: { dropView: { sun: { directionToSun: [1, 0.65, 0] } } } }],
    nodes: [{ mesh: 0 }, { mesh: 1 }, { mesh: 2 }],
    meshes: [0, 1, 2].map(material => ({ primitives: [{ attributes: { POSITION: material }, material }] })),
    materials: [
      { pbrMetallicRoughness: { baseColorFactor: [0.6, 0.6, 0.6, 1], metallicFactor: 0 } },
      { doubleSided: true, pbrMetallicRoughness: { baseColorFactor: [0.95, 0.08, 0.04, 1], metallicFactor: 0 },
        extensions: { KHR_materials_transmission: { transmissionFactor: 0.7 } } },
      { pbrMetallicRoughness: { baseColorFactor: [0.5, 0.5, 0.5, 1], metallicFactor: 0 } }
    ],
    buffers: [{ byteLength: positions.byteLength }],
    bufferViews: [0, 72, 144].map((byteOffset, i) => ({ buffer: 0, byteOffset, byteLength: i < 2 ? 72 : 432 })),
    accessors: [
      { bufferView: 0, componentType: 5126, count: 6, type: "VEC3", min: [-6, 0, -6], max: [6, 0, 6] },
      { bufferView: 1, componentType: 5126, count: 6, type: "VEC3", min: [0, 0, -2], max: [0, 3, 2] },
      { bufferView: 2, componentType: 5126, count: 36, type: "VEC3", min: [-1.05, 0, -0.35], max: [-0.65, 2.2, 0.35] }
    ]
  };
  return glbFixture("tinted-glass.glb", document, Buffer.from(positions.buffer));
}

function layeredGlassFixture() {
  const panes = [
    { min: [-3, -4, 0.6], max: [3, 4, 0.6], color: [0.65, 0.82, 1, 1] },
    { min: [-5, -4, -0.5], max: [5, 0, -0.5], color: [0.85, 0.08, 0.55, 1] }
  ];
  const positions = new Float32Array(panes.flatMap(({ min, max }, index) => {
    const bottomRight = [max[0], min[1], min[2]];
    const topLeft = [min[0], max[1], max[2]];
    const vertices = [min, bottomRight, max, min, max, topLeft];
    return (index === 0 ? vertices.reverse() : vertices).flat();
  }));
  const document = {
    asset: { version: "2.0" },
    extensionsUsed: ["KHR_materials_transmission"],
    scene: 0,
    scenes: [{ nodes: [0, 1] }],
    nodes: panes.map((_, mesh) => ({ mesh })),
    meshes: panes.map((_, material) => ({ primitives: [{ attributes: { POSITION: material }, material }] })),
    materials: panes.map(({ color }) => ({
      doubleSided: true,
      pbrMetallicRoughness: { baseColorFactor: color, metallicFactor: 0, roughnessFactor: 0.05 },
      extensions: { KHR_materials_transmission: { transmissionFactor: 1 } }
    })),
    buffers: [{ byteLength: positions.byteLength }],
    bufferViews: panes.map((_, index) => ({ buffer: 0, byteOffset: index * 72, byteLength: 72 })),
    accessors: panes.map(({ min, max }, bufferView) => ({ bufferView, componentType: 5126, count: 6, type: "VEC3", min, max }))
  };
  return glbFixture("layered-glass.glb", document, Buffer.from(positions.buffer));
}

function glbFixture(name, document, binary) {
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
  return { name, mimeType: "model/gltf-binary", buffer: glb };
}

test.describe("WebGPU adapter available", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/site.webmanifest");
    const adapter = await page.evaluate(async () => Boolean(await navigator.gpu?.requestAdapter()));
    if (process.env.DVR_REQUIRE_WEBGPU === "1") expect(adapter).toBe(true);
    else test.skip(!adapter, "WebGPU adapter unavailable");
  });

  test("transmitted glass shadows preserve an opaque mullion in debug and public views", async ({ page }, testInfo) => {
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", message => {
      if (message.type() === "error") errors.push(message.text());
    });
    await page.goto("/?rendererDebug=1");
    await page.setInputFiles("#fileInput", glassShadowFixture());
    await expect(page.locator("#startScreen")).toHaveClass(/hidden/);
    await page.locator("#orthoButton").click();
    await page.locator('[data-view="top"]').click();
    const tuningPanel = page.locator(".webgpu-tuning");
    await tuningPanel.locator("summary").click();
    const glassShadows = page.getByRole("checkbox", { name: "TRANSMITTED GLASS SHADOWS" });
    await expect(glassShadows).not.toBeChecked();

    async function pixels(path) {
      const png = await page.screenshot({ clip: { x: 420, y: 295, width: 215, height: 210 }, path });
      return page.evaluate(async base64 => {
        const bitmap = await createImageBitmap(await (await fetch(`data:image/png;base64,${base64}`)).blob());
        const canvas = new OffscreenCanvas(54, 53);
        const context = canvas.getContext("2d");
        context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
        bitmap.close();
        return Array.from(context.getImageData(0, 0, canvas.width, canvas.height).data);
      }, png.toString("base64"));
    }

    const redPixels = data => data.filter((red, i) =>
      i % 4 === 0 && red - data[i + 1] > 20 && red - data[i + 2] > 20
    ).length;

    const off = await pixels(testInfo.outputPath("glass-shadows-off.png"));
    expect(redPixels(off)).toBeLessThan(10);
    const mullion = [];
    // Sample the shadow interior so that downsampling its edge next to newly
    // tinted pixels cannot be mistaken for a loss of opaque coverage.
    for (let y = 1; y < 52; y++) {
      for (let x = 1; x < 42; x++) {
        const i = (y * 54 + x) * 4;
        if ([i, i - 4, i + 4, i - 216, i + 216].every(index => off[index] > 35 && off[index] < 145))
          mullion.push(i);
      }
    }
    expect(mullion.length).toBeGreaterThan(30);

    await glassShadows.check();
    await expect.poll(async () => redPixels(await pixels())).toBeGreaterThan(100);
    const on = await pixels(testInfo.outputPath("glass-shadows-on.png"));
    const preserved = mullion.filter(i => [0, 1, 2].every(channel => Math.abs(off[i + channel] - on[i + channel]) < 8));
    expect(preserved.length / mullion.length).toBeGreaterThan(0.9);
    await page.locator('[data-mode="white"]').click();
    await expect.poll(async () => redPixels(await pixels())).toBeLessThan(10);
    await page.locator('[data-mode="original"]').click();
    await expect.poll(async () => redPixels(await pixels())).toBeGreaterThan(100);
    await glassShadows.uncheck();
    await expect.poll(async () => redPixels(await pixels())).toBeLessThan(10);

    await page.goto("/");
    await page.setInputFiles("#fileInput", glassShadowFixture());
    await expect(page.locator("#startScreen")).toHaveClass(/hidden/);
    await page.locator("#orthoButton").click();
    await page.locator('[data-view="top"]').click();
    await expect(glassShadows).toHaveCount(0);
    await expect.poll(async () => redPixels(await pixels())).toBeGreaterThan(100);
    const publicView = await pixels(testInfo.outputPath("glass-shadows-public.png"));
    expect(mullion.filter(i => [0, 1, 2].every(channel =>
      Math.abs(off[i + channel] - publicView[i + channel]) < 8
    )).length / mullion.length).toBeGreaterThan(0.9);
    expect(errors).toEqual([]);
  });

  test("layered glass shows a rear pane through the front pane in debug and public views", async ({ page }, testInfo) => {
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", message => {
      if (message.type() === "error") errors.push(message.text());
    });
    await page.goto("/?rendererDebug=1");
    await page.setInputFiles("#fileInput", layeredGlassFixture());
    await expect(page.locator("#startScreen")).toHaveClass(/hidden/);
    await page.locator("#orthoButton").click();
    await expect(page.locator('[data-view="front"]')).toHaveAttribute("aria-pressed", "true");
    await page.locator(".webgpu-tuning summary").click();
    const layeredGlass = page.getByRole("checkbox", { name: "LAYERED GLASS" });
    const glassShadows = page.getByRole("checkbox", { name: "TRANSMITTED GLASS SHADOWS" });
    await expect(layeredGlass).not.toBeChecked();
    await expect(glassShadows).not.toBeChecked();

    async function sample(path) {
      const screenshot = await page.screenshot({ clip: { x: 620, y: 315, width: 40, height: 170 }, path });
      return page.evaluate(async base64 => {
        const bitmap = await createImageBitmap(await (await fetch(`data:image/png;base64,${base64}`)).blob());
        const canvas = new OffscreenCanvas(2, 8);
        const context = canvas.getContext("2d");
        context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
        bitmap.close();
        const upper = context.getImageData(0, 1, 1, 1).data;
        const lower = context.getImageData(0, 6, 1, 1).data;
        return [...upper, ...lower];
      }, screenshot.toString("base64"));
    }

    const off = await sample(testInfo.outputPath("layered-glass-off.png"));
    const difference = (a, b) => [0, 1, 2].reduce((sum, channel) => sum + Math.abs(a[channel] - b[channel]), 0);
    expect(difference(off.slice(0, 3), off.slice(4, 7))).toBeLessThan(12);
    await layeredGlass.check();
    await expect.poll(async () => difference((await sample()).slice(4, 7), off.slice(4, 7))).toBeGreaterThan(35);
    const on = await sample(testInfo.outputPath("layered-glass-on.png"));
    expect(difference(on.slice(0, 3), off.slice(0, 3))).toBeLessThan(12);
    await glassShadows.check();
    await expect.poll(async () => difference((await sample()).slice(4, 7), off.slice(4, 7))).toBeGreaterThan(35);
    await glassShadows.uncheck();
    await layeredGlass.uncheck();
    await expect.poll(async () => difference((await sample()).slice(4, 7), off.slice(4, 7))).toBeLessThan(12);

    await page.goto("/");
    await page.setInputFiles("#fileInput", layeredGlassFixture());
    await expect(page.locator("#startScreen")).toHaveClass(/hidden/);
    await page.locator("#orthoButton").click();
    await expect(layeredGlass).toHaveCount(0);
    await expect.poll(async () => difference((await sample()).slice(4, 7), off.slice(4, 7))).toBeGreaterThan(35);
    await sample(testInfo.outputPath("layered-glass-public.png"));
    expect(errors).toEqual([]);
  });

  test("GROUND LEVEL clips layered glass and model edges and resets on request or model change", async ({ page }, testInfo) => {
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", message => {
      if (message.type() === "error") errors.push(message.text());
    });
    await page.goto("/");
    await page.setInputFiles("#fileInput", layeredGlassFixture());
    await expect(page.locator("#startScreen")).toHaveClass(/hidden/);
    await page.locator("#orthoButton").click();
    await page.locator("#panelButton").click();
    const slider = page.getByRole("slider", { name: "GROUND LEVEL" });
    const readout = page.locator("#groundLevelValue");
    const reset = page.getByRole("button", { name: "Reset ground level" });
    const tracer = page.getByRole("button", { name: "PATH TRACER" });
    const setLevel = level => slider.evaluate((input, level) => {
      input.value = String(level);
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }, level);

    async function bands(path) {
      const screenshot = await page.screenshot({ clip: { x: 410, y: 270, width: 460, height: 260 }, path });
      return page.evaluate(async base64 => {
        const bitmap = await createImageBitmap(await (await fetch(`data:image/png;base64,${base64}`)).blob());
        const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
        const context = canvas.getContext("2d");
        context.drawImage(bitmap, 0, 0);
        bitmap.close();
        const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
        const result = { upper: 0, lower: 0 };
        for (let i = 0; i < data.length; i += 4) {
          const pixel = i / 4;
          const row = Math.floor(pixel / canvas.width);
          if (data[i] < 244 || data[i + 1] < 244 || data[i + 2] < 244)
            result[row < canvas.height / 2 ? "upper" : "lower"]++;
        }
        return result;
      }, screenshot.toString("base64"));
    }

    await expect(readout).toHaveText("0.00 m");
    await expect(reset).toBeDisabled();
    await expect.poll(async () => (await bands()).lower).toBeGreaterThan(500);
    await setLevel(4.5);
    await expect(readout).toHaveText("+4.50 m");
    await expect(tracer).toBeDisabled();
    await expect.poll(async () => (await bands()).lower).toBeLessThan(15);
    expect((await bands(testInfo.outputPath("ground-level-glass.png"))).upper).toBeGreaterThan(500);
    await page.locator('[data-mode="hidden"]').click();
    await expect.poll(async () => (await bands()).lower).toBeLessThan(15);
    await page.locator("#sectionMenuButton").click();
    await page.locator('[data-axis="x"]').click();
    await page.locator("#sectionButton").click();
    await expect.poll(async () => (await bands()).upper).toBeGreaterThan(50);
    expect((await bands(testInfo.outputPath("ground-level-section.png"))).lower).toBeLessThan(15);
    await page.locator("#sectionButton").click();
    if (await slider.isHidden()) await page.locator("#panelButton").click();
    await reset.click();
    await expect(readout).toHaveText("0.00 m");
    await expect(tracer).toBeEnabled();
    await expect.poll(async () => (await bands()).lower).toBeGreaterThan(500);
    await setLevel(-1);
    await expect(readout).toHaveText("-1.00 m");
    await page.setInputFiles("#fileInput", modelPath);
    await expect(readout).toHaveText("0.00 m");
    await expect(reset).toBeDisabled();

    await page.locator("#perspectiveButton").click();
    if (await slider.isHidden()) await page.locator("#panelButton").click();
    const modelClip = { x: 340, y: 170, width: 660, height: 495 };
    const defaultShadow = await page.screenshot({ clip: modelClip });
    await setLevel(-1);
    await expect.poll(async () => (await page.screenshot({ clip: modelClip })).equals(defaultShadow)).toBe(false);
    await setLevel(1);
    await page.screenshot({ path: testInfo.outputPath("ground-level-demo-raised.png") });
    expect(errors).toEqual([]);
  });

  test("the fourth experimental tool opens a nonmodal sun study and moves the raster sunlight", async ({ page }, testInfo) => {
    await page.route("https://secure.geonames.org/searchJSON?*", async route => {
      const { searchParams } = new URL(route.request().url());
      expect(searchParams.get("username")).toBe("fixture-account");
      for (const filter of ["featureClass", "featureCode", "country", "cities"])
        expect(searchParams.has(filter)).toBe(false);
      const place = searchParams.get("q") === "adyliget"
        ? { name: "Adyliget", adminName1: "Budapest", lat: "47.5502", lng: "18.9279", fcode: "PPLX" }
        : { name: "Pécs", adminName1: "Baranya", lat: "46.07617", lng: "18.22814", fcode: "PPLA" };
      await route.fulfill({ json: { totalResultsCount: 1, geonames: [{
        ...place, countryCode: "HU", timezone: { timeZoneId: "Europe/Budapest" }
      }] } });
    });
    await page.goto("/");
    await page.locator('meta[name="geonames-username"]').evaluate(meta => { meta.content = "fixture-account"; });
    await page.setInputFiles("#fileInput", modelPath);
    await expect(page.locator("#startScreen")).toHaveClass(/hidden/);
    const about = page.getByRole("button", { name: "About Drop & View" });
    await about.click();
    const tools = page.locator("#aboutMenu .about-experiments button");
    await expect(tools).toHaveText(["MATERIAL WORKBENCH", "TAPE MEASURE", "RENDER WITH BLENDER", "SUN STUDY"]);
    await tools.last().click();
    const panel = page.getByRole("dialog", { name: "SUN STUDY" });
    await expect(panel).toBeVisible();
    await expect(page.locator('[data-mode="hidden"]')).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#aboutMenu")).toBeHidden();
    expect(await panel.evaluate(dialog => dialog.matches(":modal"))).toBe(false);
    await panel.getByRole("button", { name: "JUN 21" }).click();
    await expect(panel.getByRole("button", { name: "JUN 21" })).toHaveAttribute("aria-pressed", "true");
    const slider = panel.getByRole("slider", { name: "Time of day" });
    const angles = panel.locator("#sunStudyAngles");
    await expect(angles).toHaveText(/AZ .*ALT 6[0-9]/);
    await expect(panel.locator("canvas")).toHaveCount(0);
    const clip = { x: 585, y: 330, width: 110, height: 120 };
    const daylight = await page.screenshot({ clip });
    await page.screenshot({ path: testInfo.outputPath("sun-study-day.png") });
    await slider.press("Home");
    await expect(angles).toHaveText(/BELOW HORIZON/);
    await expect.poll(async () => (await page.screenshot({ clip })).equals(daylight)).toBe(false);
    await panel.getByRole("button", { name: "Play daylight" }).click();
    await expect(angles).toHaveText(/AZ .*ALT/);
    const playbackMinutes = await slider.evaluate(input => new Promise(resolve => {
      const positions = new Set();
      const start = performance.now();
      function sample(now) {
        positions.add(input.value);
        if (now - start < 300) requestAnimationFrame(sample);
        else resolve([...positions].map(Number));
      }
      requestAnimationFrame(sample);
    }));
    expect(playbackMinutes.length).toBeGreaterThan(4);
    expect(playbackMinutes.some(value => value % 5 !== 0)).toBe(true);
    await panel.getByRole("button", { name: "Pause daylight" }).click();
    await panel.getByText("SITE & ORIENTATION").click();
    const placeSearch = panel.getByRole("searchbox", { name: "PLACE NAME" });
    await placeSearch.fill("adyliget");
    await panel.getByRole("button", { name: "FIND" }).click();
    const matches = panel.getByRole("combobox", { name: "Choose a place" });
    await expect(matches.locator("option").filter({ hasText: /Adyliget · Budapest · HU/ })).toHaveCount(1);
    await matches.selectOption("0");
    await expect(panel.getByLabel("LATITUDE")).toHaveValue("47.5502");
    await placeSearch.fill("pecs");
    await panel.getByRole("button", { name: "FIND" }).click();
    await expect(matches.locator("option").filter({ hasText: /Pécs ·.*HU/ })).toHaveCount(1);
    await matches.selectOption({ label: await matches.locator("option").filter({ hasText: /Pécs ·.*HU/ }).textContent() });
    await expect(panel.getByLabel("LATITUDE")).toHaveValue(/^46\./);
    await expect(panel.getByLabel("UTC OFFSET")).toHaveValue("2");
    await panel.getByRole("button", { name: "DEC 21" }).click();
    await expect(panel.getByLabel("UTC OFFSET")).toHaveValue("1");
    await page.locator("#orthoButton").click();
    await page.locator('[data-view="top"]').click();
    await expect(page.locator('[data-view="top"]')).toHaveAttribute("aria-pressed", "true");
    const viewport = page.viewportSize();
    const rimClip = { x: 405, y: 49, width: 470, height: 551 };
    const findMarker = async (target, clip = rimClip) => {
      const capture = await page.screenshot({ clip });
      return page.evaluate(async ({ base64, clip, target }) => {
        const bitmap = await createImageBitmap(await (await fetch(`data:image/png;base64,${base64}`)).blob());
        const canvas = new OffscreenCanvas(clip.width, clip.height);
        const context = canvas.getContext("2d");
        context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
        bitmap.close();
        const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
        let count = 0, x = 0, y = 0;
        for (let i = 0; i < data.length; i += 4) {
          if (target === "sun") {
            if (data[i] < 210 || data[i + 1] < 145 || data[i + 2] > 100) continue;
          } else if (target.some((channel, index) => Math.abs(data[i + index] - channel) > 16)) continue;
          count++;
          x += i / 4 % canvas.width;
          y += Math.floor(i / 4 / canvas.width);
        }
        return count > 4 ? { x: clip.x + x / count, y: clip.y + y / count } : null;
      }, { base64: capture.toString("base64"), clip, target });
    };
    const northArrow = () => findMarker([245, 34, 11]);
    await expect.poll(northArrow).not.toBeNull();
    const before = await northArrow();
    const radius = (viewport.height / 2 - before.y) / 1.03;
    const rimX = viewport.width / 2 + radius;
    const rimY = viewport.height / 2;
    await page.mouse.move(rimX, rimY);
    await expect(page.locator("canvas.sun-dome-rim")).toHaveCount(1);
    await page.mouse.down();
    await page.mouse.move(rimX - 100, rimY + 100, { steps: 10 });
    await page.mouse.up();
    await expect(panel.getByLabel("MODEL NORTH °")).not.toHaveValue("0");
    await expect.poll(async () => Math.abs((await northArrow())?.x - before.x)).toBeGreaterThan(30);
    await page.screenshot({ path: testInfo.outputPath("sun-study-top.png") });
    for (const [label, day] of [["MAR 20", "03-20"], ["SEP 23", "09-23"]]) {
      await panel.getByRole("button", { name: label }).click();
      await expect(panel.locator("#sunStudyDate")).toHaveValue(new RegExp(`-${day}$`));
    }
    await page.screenshot({ path: testInfo.outputPath("sun-study-september.png") });
    await panel.getByRole("button", { name: "JUN 21" }).click();
    const setStudyMinute = value => slider.evaluate((input, value) => {
      input.value = value;
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }, value);
    const sunMarker = () => findMarker("sun", { x: 550, y: 440, width: 185, height: 110 });
    await setStudyMinute("660");
    await expect.poll(sunMarker).not.toBeNull();
    const elevenOClock = await sunMarker();
    await setStudyMinute("720");
    await expect.poll(async () => Math.abs((await sunMarker())?.x - elevenOClock.x)).toBeGreaterThan(15);
    await expect.poll(sunMarker).not.toBeNull();
    const start = await sunMarker();
    const modelClip = { x: 585, y: 330, width: 110, height: 60 };
    const beforeDrag = await page.screenshot({ clip: modelClip });
    await page.mouse.move(start.x, start.y);
    await page.mouse.down();
    await expect(page.locator("canvas.sun-dome-dragging")).toHaveCount(1);
    await page.mouse.move(start.x + 95, start.y, { steps: 10 });
    await expect(slider).not.toHaveValue("720");
    await page.mouse.up();
    await expect.poll(async () => (await page.screenshot({ clip: modelClip })).equals(beforeDrag)).toBe(false);
    await page.screenshot({ path: testInfo.outputPath("sun-study-drag.png") });
    await setStudyMinute("720");
    await expect.poll(async () => Math.abs((await sunMarker())?.x - elevenOClock.x)).toBeGreaterThan(15);
    const hourLabel = page.locator("#sunStudyHourLabel");
    await page.mouse.move(elevenOClock.x, elevenOClock.y);
    await expect(hourLabel).toBeVisible();
    await expect(hourLabel).toHaveText("11:00");
    await page.mouse.move(viewport.width - 30, viewport.height - 90);
    await expect(hourLabel).toBeHidden();
    await page.mouse.click(elevenOClock.x, elevenOClock.y);
    await expect(slider).toHaveValue("660");
    await expect(panel.locator("#sunStudyTime")).toHaveText("11:00");
    await expect.poll(async () => Math.abs((await sunMarker())?.x - elevenOClock.x)).toBeLessThan(3);
    await expect.poll(async () => (await page.screenshot({ clip: modelClip })).equals(beforeDrag)).toBe(false);
    await page.screenshot({ path: testInfo.outputPath("sun-study-hour.png") });
    const showGuides = panel.getByRole("checkbox", { name: "SHOW DOME GUIDES" });
    const guideClip = { x: 470, y: 145, width: 340, height: 100 };
    async function guidePixels(white) {
      const capture = await page.screenshot({ clip: guideClip });
      return page.evaluate(async ({ base64, white }) => {
        const bitmap = await createImageBitmap(await (await fetch(`data:image/png;base64,${base64}`)).blob());
        const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
        const context = canvas.getContext("2d");
        context.drawImage(bitmap, 0, 0);
        bitmap.close();
        const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
        let count = 0;
        for (let i = 0; i < data.length; i += 4) {
          if (white
            ? data[i] > 230 && data[i + 1] > 230 && data[i + 2] > 230
            : data[i] < 30 && data[i + 1] < 30 && data[i + 2] < 30) count++;
        }
        return count;
      }, { base64: capture.toString("base64"), white });
    }
    const darkGuidePixels = await guidePixels(false);
    await showGuides.uncheck();
    await expect(panel.locator("#sunStudyDiagramLegend")).toBeHidden();
    await expect.poll(() => guidePixels(false)).toBeLessThan(darkGuidePixels - 30);
    await expect.poll(sunMarker).not.toBeNull();
    await page.screenshot({ path: testInfo.outputPath("sun-study-guides-off.png") });
    await page.locator('[data-mode="renaissance"]').click();
    await page.locator("#blackBackButton").click();
    await expect(page.locator("html")).toHaveClass(/black-back-active/);
    // The active line is normally black and must become white even with the guides hidden.
    await expect.poll(() => guidePixels(true)).toBeGreaterThan(30);
    const whitePathPixels = await guidePixels(true);
    await showGuides.check();
    await expect.poll(() => guidePixels(true)).toBeGreaterThan(whitePathPixels + 30);
    await page.screenshot({ path: testInfo.outputPath("sun-study-black-back.png") });
    await panel.getByRole("button", { name: "Close sun study" }).press("Escape");
    await expect(panel).toBeHidden();
    await expect(about).toBeFocused();
  });

  test(`Workbench previews and removes geometric grass`, async ({ page }, testInfo) => {
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", message => {
      if (message.type() === "error") errors.push(message.text());
    });
    await page.goto("/");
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

  test(`Workbench saves, restores and removes a vertical water face`, async ({ page }, testInfo) => {
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", message => {
      if (message.type() === "error") errors.push(message.text());
    });
    await page.goto("/");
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

  test(`Workbench animates pool water and restores it on undo`, async ({ page }, testInfo) => {
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", message => {
      if (message.type() === "error") errors.push(message.text());
    });
    await page.goto("/");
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

  test("Workbench classifies dropped maps, accepts manual roles and exports DX normals with ARM AO", async ({ page }) => {
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto("/");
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
    await page.locator("#materialWorkbench").screenshot({ path: `test-results/workbench-map-roles.png` });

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
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", message => {
      if (message.type() === "error") errors.push(message.text());
    });
    await page.goto("/");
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
    // Test the composited view instead of reading the renderer's drawing buffer.
    const screenshot = await canvas.screenshot();
    expect(screenshot.byteLength).toBeGreaterThan(20_000);
  }

  test("debug uses WebGPU and switches path tracer kernels without reloading", async ({ page }) => {
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", message => {
      if (message.type() === "error") errors.push(message.text());
    });
    await page.goto("/?rendererDebug=1");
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
    await page.locator("html").evaluate(root => { root.dataset.beforeKernelSwitch = "true"; });
    if (!await page.locator("#aboutMenu").isVisible()) await page.locator("#aboutButton").click();
    await wavefront.click();
    await expect(wavefront).toHaveAttribute("aria-pressed", "true");
    await expect(megakernel).toHaveAttribute("aria-pressed", "false");
    await expect(page.locator("#performanceStats")).toHaveText(/SAMPLES • [1-9][0-9]*/, { timeout: 30_000 });
    await expect(page.locator("html")).toHaveAttribute("data-before-kernel-switch", "true");
    await page.locator("#photo1Button").click();
    await expect(page.locator("#photo1Button")).toHaveText("RESUME");

    // Exercise the device-loss recovery handoff.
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
      await page.locator("#exportTab").click();
      // Keep this sample-cap fixture short at the imported portrait resolution.
      await page.locator("#renderTargetSamples").fill("4");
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
    expect(second.manifest.renderJob.samples).toBe(4);
    await page.locator("#blenderRenderPanel [data-close]").click();
    await page.locator("#photo1Button").click();
    const stats = page.locator("#performanceStats");
    await expect(stats).toHaveText("SAMPLES • 4", { timeout: 60_000 });
  });

  test("the default WebGPU path tracer renders without exposing debug settings", async ({ page }) => {
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", message => {
      if (message.type() === "error") errors.push(message.text());
    });
    await page.goto("/");
    await page.setInputFiles("#fileInput", modelPath);
    await expect(page.locator("#photo1Button")).toBeEnabled();
    await expect(page.locator(".webgpu-tuning")).toHaveCount(0);
    await expect(page.locator("#pathTracerKernelPicker")).toBeHidden();
    await page.locator("#photo1Button").click();
    await expect(page.locator("#performanceStats")).toHaveText(
      /SAMPLES • [1-9][0-9]*/,
      { timeout: 60_000 }
    );
    await expect(page.locator("#photo1Button")).not.toHaveAttribute("aria-busy", "true");
    await expect(page.locator("#architecturalGlassButton")).toBeHidden();
    await expectVisibleCanvas(page);
    expect(errors).toEqual([]);
  });
});
