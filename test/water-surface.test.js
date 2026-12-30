import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import test from "node:test";
import * as THREE from "../webgpu-lab/node_modules/three/build/three.webgpu.js";

const hook = registerHooks({
  resolve(specifier, context, next) {
    if (specifier === "three" || specifier === "three/tsl") {
      const build = specifier === "three" ? "three.webgpu.js" : "three.tsl.js";
      return next(new URL(`../webgpu-lab/node_modules/three/build/${build}`, import.meta.url).href, context);
    }
    return next(specifier, context);
  }
});
const { buildWaterPatch, findSavedWaterSurface, nearestUpwardWaterFace, readWaterTriangles, waterSurfaceRecord } =
  await import("../js/model/water-surface.js");
const { createGrassPreview } = await import("../js/view/workbench-grass.js");
const { uniform } = await import("three/tsl");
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

test("grass spans shared material meshes with independent density, width and height", () => {
  const material = new THREE.MeshStandardMaterial();
  const geometry = new THREE.PlaneGeometry(1, 1);
  geometry.rotateX(-Math.PI / 2);
  const meshes = [new THREE.Mesh(geometry, material), new THREE.Mesh(geometry, material)];
  meshes[1].position.x = 2;
  const base = createGrassPreview(meshes, { density: 1, width: 100, height: 6 });
  const tuned = createGrassPreview(meshes, { density: .5, width: 200, height: 12 });
  assert.deepEqual(tuned.meshes.map(entry => entry.source), meshes);
  for (let i = 0; i < meshes.length; i++) {
    const [ground, grass] = tuned.meshes[i].mesh.children;
    const baseline = base.meshes[i].mesh.children[1];
    assert.equal(baseline.count, 784);
    assert.equal(baseline.count, grass.count * 2);
    assert.notEqual(ground.geometry, meshes[i].geometry);
    assert.equal(meshes[i].material, material);
    assert.equal(grass.geometry.attributes.position.getX(0), 2 * baseline.geometry.attributes.position.getX(0));
    const matrix = new THREE.Matrix4();
    const position = new THREE.Vector3(), rotation = new THREE.Quaternion(), scale = new THREE.Vector3();
    baseline.getMatrixAt(0, matrix);
    matrix.decompose(position, rotation, scale);
    const baselineHeight = scale.z;
    grass.getMatrixAt(0, matrix);
    matrix.decompose(position, rotation, scale);
    assert.ok(Math.abs(scale.z - baselineHeight * 2) < 1e-6);
  }
  base.dispose();
  tuned.dispose();
});

test("grass density scales the fourfold base layer up to 240,000 tufts on a large lawn", () => {
  const geometry = new THREE.PlaneGeometry(10, 10).rotateX(-Math.PI / 2);
  const lawn = new THREE.Mesh(geometry);
  const count = density => {
    const preview = createGrassPreview([lawn], { density, width: 100, height: 6 });
    const result = preview.meshes[0].mesh.children[1].count;
    preview.dispose();
    return result;
  };
  assert.equal(count(1), 24000);
  assert.equal(count(8), 192000);
  assert.equal(count(10), 240000);
  geometry.dispose();
  lawn.material.dispose();
});

test("grass adds stable nearby instances and skips them at zero density", () => {
  const geometry = new THREE.PlaneGeometry(16, 16).rotateX(-Math.PI / 2);
  const lawn = new THREE.Mesh(geometry);
  const focus = uniform(new THREE.Vector3(.2, .3, .2));
  const shadows = { focus, windTime: uniform(0), receive: shadow => shadow };
  const settings = { density: 1, width: 100, height: 6 };
  const preview = createGrassPreview([lawn], settings, shadows);
  const entry = preview.meshes[0];
  const first = [];
  entry.updateNear(focus.value, first);
  const firstTiles = entry.mesh.children.slice(2);
  assert.equal(firstTiles.length, 25);
  assert.deepEqual(first.slice(1), firstTiles);
  assert.ok(firstTiles.every(blades => blades.count === 529 && blades.parent === entry.mesh));
  assert.ok(first.every(blades => blades.material.positionNode === blades.customDepthMaterial.positionNode));
  focus.value.x += 2.25;
  const next = [];
  entry.updateNear(focus.value, next);
  const nextTiles = entry.mesh.children.slice(2);
  assert.deepEqual(next.slice(1), nextTiles);
  assert.equal(nextTiles.filter(blades => firstTiles.includes(blades)).length, 20);
  assert.ok(firstTiles.filter(blades => !nextTiles.includes(blades)).every(blades => blades.parent === null));

  const flat = createGrassPreview([lawn], { ...settings, density: 0 }, shadows);
  const empty = [];
  flat.meshes[0].updateNear(focus.value, empty);
  assert.deepEqual(empty, []);
  assert.equal(flat.meshes[0].mesh.children.length, 1);
  flat.dispose();
  preview.dispose();
  geometry.dispose();
  lawn.material.dispose();
});
