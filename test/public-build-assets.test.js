import test from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import { readGlb } from "../js/model/glb-material-patch.js";

const root = new URL("../", import.meta.url);

const renderer = new URL("renderers/webgpu/", root);

test("the single published renderer uses the two demo GLBs", async () => {
  const bundle = await readFile(new URL("main.js", renderer), "utf8");
  assert.match(bundle, /demo\/demo_house\.glb/);
  assert.match(bundle, /demo\/demo_house_2\.glb/);
  assert.doesNotMatch(bundle, /demo_house_pbr\.glb/);
  const entries = await readdir(new URL("renderers/", root), { withFileTypes: true });
  assert.deepEqual(entries.filter(entry => entry.isDirectory()).map(entry => entry.name), ["webgpu"]);
});

test("the bundled demos contain no material variants", async () => {
  for (const name of ["demo_house.glb", "demo_house_2.glb"]) {
    const file = await readFile(new URL(`demo/${name}`, root));
    const source = file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength);
    const json = readGlb(source).json;
    assert.equal(json.extensions?.KHR_materials_variants, undefined);
    for (const mesh of json.meshes || []) for (const primitive of mesh.primitives || [])
      assert.equal(primitive.extensions?.KHR_materials_variants, undefined);
  }
});

test("the published renderer reuses the root HDRI", async () => {
  await stat(new URL("assets/hdri/backdrop.hdr", root));
  const assets = await readdir(new URL("assets/", renderer));
  assert.equal(assets.some(name => name.endsWith(".hdr")), false);
});

test("Draco support uses the pinned CDN decoder without bundled copies", async () => {
  const bundle = await readFile(new URL("main.js", renderer), "utf8");
  const assets = await readdir(new URL("assets/", renderer));
  assert.match(bundle, /https:\/\/cdn\.jsdelivr\.net\/npm\/three@0\.188\.0\/examples\/jsm\/libs\/draco\/draco_decoder\.wasm/);
  assert.match(bundle, /setDecoderPath/);
  assert.equal(assets.some(name => /draco|\.wasm$/.test(name)), false);
});
