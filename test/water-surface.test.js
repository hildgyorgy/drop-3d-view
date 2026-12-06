import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import test from "node:test";
import * as THREE from "../webgpu-lab/node_modules/three/build/three.module.js";

const hook = registerHooks({
  resolve(specifier, context, next) {
    return next(specifier === "three"
      ? new URL("../webgpu-lab/node_modules/three/build/three.module.js", import.meta.url).href
      : specifier, context);
  }
});
const { buildWaterPatch, findSavedWaterSurface, nearestUpwardWaterFace, readWaterTriangles, waterSurfaceRecord } =
  await import("../js/model/water-surface.js");
hook.deregister();

const near = (a, b) => assert.ok(a.distanceTo(b) < 0.00001, `${a.toArray()} ≈ ${b.toArray()}`);

for (const [label, angle] of [["horizontal", -Math.PI / 2], ["vertical", 0], ["slanted", -Math.PI / 4]]) {
  test(`water patch aligns world-space ${label} geometry and UVs`, () => {
    const parent = new THREE.Group();
    parent.position.set(13, -2, 4);
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(4, 2));
    mesh.rotation.x = angle;
    mesh.scale.set(2, 3, 1);
    parent.add(mesh);
    const patch = buildWaterPatch(readWaterTriangles(mesh, 10), 0);
    assert.equal(patch.faces.size, 2);
    assert.equal(patch.remainder.length, 0);
    near(new THREE.Vector3(0, 0, 1).applyQuaternion(patch.quaternion), patch.normal);
    near(patch.normal, new THREE.Vector3(0, -Math.sin(angle), Math.cos(angle)));
    near(patch.center, parent.position);
    for (let i = 0; i < patch.positions.length / 3; i++) {
      assert.equal(patch.positions[i * 3 + 2], 0);
      assert.deepEqual(patch.uvs.slice(i * 2, i * 2 + 2), patch.positions.slice(i * 3, i * 3 + 2));
    }
    assert.ok(Math.max(...patch.uvs.filter((_, i) => i % 2 === 0)) < 4);
    if (angle === 0) near(new THREE.Vector3(patch.flow.x, patch.flow.y, 0), new THREE.Vector3(0, 1, 0));
  });
}

test("water welds duplicated box vertices and renders only the selected side of a closed body", () => {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2).toNonIndexed());
  const data = readWaterTriangles(mesh, 2);
  const upward = nearestUpwardWaterFace(data, 0);
  const patch = buildWaterPatch(data, upward);
  assert.equal(patch.faces.size, 2);
  assert.equal(patch.positions.length, 18);
  assert.deepEqual(patch.remainder, []);
  assert.equal(patch.nonPlanar, false);
  near(patch.normal, new THREE.Vector3(0, 1, 0));
  const grass = buildWaterPatch(data, upward, { inset: false, hideClosedShell: false });
  assert.equal(grass.faces.size, 2);
  assert.equal(grass.remainder.length, 30);
  assert.ok(Math.max(...grass.uvs) > Math.max(...patch.uvs));
});

test("water leaves disconnected coplanar faces and warns at a gradual bend", () => {
  const geometry = new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute([
    0, 0, 0, 1, 0, 0, 0, 1, 0,
    1, 0, 0, 1, 1, 0.05, 0, 1, 0,
    2, 0, 0, 3, 0, 0, 2, 1, 0
  ], 3));
  const patch = buildWaterPatch(readWaterTriangles(new THREE.Mesh(geometry), 3), 0);
  assert.equal(patch.faces.size, 1);
  assert.deepEqual(patch.remainder, [3, 4, 5, 6, 7, 8]);
  assert.equal(patch.nonPlanar, true);
});

test("water rematches a saved plane after recentering and retessellation", () => {
  const model = new THREE.Group();
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(4, 3));
  model.position.set(10, -5, 3);
  mesh.name = "Pool";
  model.add(mesh);
  const patch = buildWaterPatch(readWaterTriangles(mesh, 4), 1);
  const record = waterSurfaceRecord({ ...patch, source: mesh }, model);
  assert.equal("faceIndex" in record, false);
  model.position.set(-20, 1, 8);
  mesh.geometry = new THREE.PlaneGeometry(4, 3, 3, 2);
  const match = findSavedWaterSurface(model, record, 4);
  assert.equal(match.object, mesh);
  assert.equal(buildWaterPatch(readWaterTriangles(mesh, 4), match.face).faces.size, 12);
  mesh.position.z = 1;
  assert.equal(findSavedWaterSurface(model, record, 4), null);
});
