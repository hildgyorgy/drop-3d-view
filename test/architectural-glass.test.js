import test from "node:test";
import assert from "node:assert/strict";
import { countArchitecturalGlassMeshes, isArchitecturalGlassMesh, withArchitecturalGlass } from "../js/view/architectural-glass.js";

const glass = () => ({ isMeshPhysicalMaterial: true, transmission: .98, ior: 1.5,
  thickness: .02, attenuationDistance: 2, color: "green", userData: { archicad: { clearGlassOverride: true } } });
const model = objects => ({ traverse(callback) { objects.forEach(callback); } });

test("shadow bypass accepts only meshes entirely made of exporter-selected physical clear glass", () => {
  const selected = { isMesh: true, material: glass() };
  const unnamed = { isMesh: true, material: { ...glass(), userData: {} }, name: "Window Glass" };
  const mixed = { isMesh: true, material: [glass(), { transmission: 0 }] };
  assert.equal(isArchitecturalGlassMesh(selected), true);
  assert.equal(isArchitecturalGlassMesh(unnamed), false);
  assert.equal(isArchitecturalGlassMesh(mixed), false);
  assert.equal(isArchitecturalGlassMesh({ isMesh: true, material: [] }), false);
  assert.equal(isArchitecturalGlassMesh({ isMesh: false, material: glass() }), false);
  assert.equal(countArchitecturalGlassMeshes(model([selected, unnamed, mixed])), 1);
});

test("bypass is captured for shadow rays without changing any authored optical material values", () => {
  const material = glass();
  const original = structuredClone(material);
  const selected = { isMesh: true, material };
  const opaque = { isMesh: true, material: { transmission: 0 } };
  const value = withArchitecturalGlass(model([selected, opaque]), true, () => {
    assert.equal(selected.visibleToShadowRays, false);
    assert.equal(Object.hasOwn(opaque, "visibleToShadowRays"), false);
    assert.deepEqual(material, original);
    return "captured";
  });
  assert.equal(value, "captured");
  assert.equal(Object.hasOwn(selected, "visibleToShadowRays"), false);
  assert.deepEqual(material, original);
});

test("baseline mode and failures restore exact existing object shadow settings", () => {
  const selected = { isMesh: true, material: [glass(), glass()], visibleToShadowRays: true };
  const disabled = { isMesh: true, material: glass(), visibleToShadowRays: false };
  const before = Object.getOwnPropertyDescriptor(selected, "visibleToShadowRays");
  withArchitecturalGlass(model([selected]), false, () => assert.equal(selected.visibleToShadowRays, true));
  assert.throws(() => withArchitecturalGlass(model([selected, disabled]), true, () => {
    assert.equal(selected.visibleToShadowRays, false);
    throw new Error("capture failed");
  }), /capture failed/);
  assert.deepEqual(Object.getOwnPropertyDescriptor(selected, "visibleToShadowRays"), before);
  assert.equal(disabled.visibleToShadowRays, false);
});
