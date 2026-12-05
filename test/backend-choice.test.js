import test from "node:test";
import assert from "node:assert/strict";
import { chooseRendererBackend } from "../js/core/backend-choice.js";

test("the normal viewer uses WebGL regardless of WebGPU availability", () => {
  assert.equal(chooseRendererBackend(false, true), "webgl");
  assert.equal(chooseRendererBackend(false, false), "webgl");
});

test("the debug viewer requires WebGPU and never selects WebGL", () => {
  assert.equal(chooseRendererBackend(true, true), "webgpu");
  assert.equal(chooseRendererBackend(true, false), null);
});
