import * as THREE from "three";

export const WATER_SURFACE = Object.freeze({
  angleDegrees: 1,
  planeTolerance: 0.00002,
  weldTolerance: 0.000001,
  insetMetres: 0.0015,
  upwardNormal: 0.95
});

const up = new THREE.Vector3(0, 1, 0);
const front = new THREE.Vector3(0, 0, 1);
const minDot = Math.cos(THREE.MathUtils.degToRad(WATER_SURFACE.angleDegrees));
const surfaceError = "SELECT A PLANAR MODEL FACE FOR WATER";

export function readWaterTriangles(object, sceneSize) {
  const geometry = object.geometry;
  const input = geometry?.getAttribute("position");
  const index = geometry?.getIndex();
  const count = index?.count ?? input?.count;
  if (!input || input.itemSize !== 3 || !count || count % 3 ||
      object.isSkinnedMesh || object.isInstancedMesh || Array.isArray(object.material) ||
      geometry.drawRange.start || geometry.drawRange.count < count ||
      geometry.morphAttributes.position?.length) throw new Error(surfaceError);

  object.updateWorldMatrix(true, false);
  const scale = Math.max(0.01, sceneSize || 1);
  const weld = THREE.MathUtils.clamp(scale * WATER_SURFACE.weldTolerance, 1e-6, 0.0005);
  const tolerance = THREE.MathUtils.clamp(scale * WATER_SURFACE.planeTolerance, 0.00005, 0.005);
  const world = Array.from({ length: input.count }, (_, i) =>
    new THREE.Vector3().fromBufferAttribute(input, i).applyMatrix4(object.matrixWorld));
  const keys = world.map(point => point.toArray().map(value => Math.round(value / weld)).join(","));
  const edges = new Map();
  const triangles = Array.from({ length: count / 3 }, (_, face) => {
    const vertices = [0, 1, 2].map(corner => index?.getX(face * 3 + corner) ?? face * 3 + corner);
    const [a, b, c] = vertices.map(vertex => world[vertex]);
    if (!a || !b || !c) throw new Error(surfaceError);
    const normal = b.clone().sub(a).cross(c.clone().sub(a));
    const valid = Number.isFinite(normal.lengthSq()) && normal.lengthSq() > 0;
    const faceEdges = vertices.map((vertex, i) => {
      const from = keys[vertex], to = keys[vertices[(i + 1) % 3]];
      return from < to ? `${from}/${to}` : `${to}/${from}`;
    });
    if (valid) for (const edge of faceEdges) {
      if (!edges.has(edge)) edges.set(edge, []);
      edges.get(edge).push(face);
    }
    return { vertices, normal: normal.normalize(), valid, edges: faceEdges };
  });
  return { world, keys, triangles, edges, tolerance };
}

function connectedFaces(seed, triangles, edges, accepts) {
  const faces = new Set([seed]);
  const pending = [seed];
  for (let i = 0; i < pending.length; i++) {
    for (const edge of triangles[pending[i]].edges) for (const face of edges.get(edge) ?? []) {
      if (faces.has(face) || !accepts(face)) continue;
      faces.add(face);
      pending.push(face);
    }
  }
  return faces;
}

function insetBoundary(faces, triangles, edges, keys, local, inset) {
  const inward = new Map();
  for (const face of faces) {
    const { vertices, edges: faceEdges } = triangles[face];
    for (let i = 0; i < 3; i++) {
      if (edges.get(faceEdges[i]).filter(neighbor => faces.has(neighbor)).length !== 1) continue;
      const from = keys[vertices[i]], to = keys[vertices[(i + 1) % 3]];
      const edge = local.get(to).clone().sub(local.get(from));
      if (!edge.lengthSq()) continue;
      const normal = new THREE.Vector2(-edge.y, edge.x).normalize();
      for (const key of [from, to]) {
        if (!inward.has(key)) inward.set(key, []);
        inward.get(key).push(normal);
      }
    }
  }
  const shifted = new Map(local);
  for (const [key, normals] of inward) {
    if (normals.length !== 2) continue;
    const direction = normals[0].clone().add(normals[1]);
    const projection = direction.dot(normals[0]);
    if (projection < 0.125) continue;
    shifted.set(key, local.get(key).clone().addScaledVector(direction, inset / projection));
  }
  // Keep the original footprint if a narrow export sliver would invert.
  for (const face of faces) {
    const [a, b, c] = triangles[face].vertices.map(vertex => shifted.get(keys[vertex]));
    if (b.clone().sub(a).cross(c.clone().sub(a)) <= 0) return local;
  }
  return shifted;
}

export function buildWaterPatch(data, faceIndex, { inset = true, hideClosedShell = true } = {}) {
  const { world, keys, triangles, edges, tolerance } = data;
  const seed = triangles[faceIndex];
  if (!seed?.valid) throw new Error(surfaceError);
  const normal = seed.normal;
  const plane = new THREE.Plane().setFromNormalAndCoplanarPoint(normal, world[seed.vertices[0]]);
  const faces = connectedFaces(faceIndex, triangles, edges, face => {
    const triangle = triangles[face];
    return triangle.normal.dot(normal) >= minDot &&
      triangle.vertices.every(vertex => Math.abs(plane.distanceToPoint(world[vertex])) <= tolerance);
  });

  const bounds = new THREE.Box3();
  for (const face of faces) for (const vertex of triangles[face].vertices) bounds.expandByPoint(world[vertex]);
  const center = plane.projectPoint(bounds.getCenter(new THREE.Vector3()), new THREE.Vector3());
  const quaternion = new THREE.Quaternion().setFromUnitVectors(front, normal);
  const inverse = quaternion.clone().invert();
  const local = new Map();
  let nonPlanar = false;
  for (const face of faces) {
    for (const vertex of triangles[face].vertices) {
      const key = keys[vertex];
      if (local.has(key)) continue;
      const p = world[vertex].clone().sub(center).applyQuaternion(inverse);
      local.set(key, new THREE.Vector2(p.x, p.y));
    }
    for (const edge of triangles[face].edges) for (const neighbor of edges.get(edge) ?? []) {
      // Smoothly adjoining curved faces are more likely a curved sheet than
      // an intentional wall corner. Preview only the planar patch either way.
      const alignment = triangles[neighbor].normal.dot(normal);
      if (!faces.has(neighbor) && alignment > 0.9) nonPlanar = true;
    }
  }
  const insetDistance = Math.min(WATER_SURFACE.insetMetres, bounds.getSize(new THREE.Vector3()).length() / 100);
  const shifted = inset ? insetBoundary(faces, triangles, edges, keys, local, insetDistance) : local;
  const positions = [], uvs = [];
  for (const face of faces) for (const vertex of triangles[face].vertices) {
    const { x, y } = shifted.get(keys[vertex]);
    positions.push(x, y, 0);
    uvs.push(x, y);
  }
  let hidden = faces;
  if (hideClosedShell) {
    const island = connectedFaces(faceIndex, triangles, edges, () => true);
    if ([...island].every(face => triangles[face].edges.every(edge => edges.get(edge).length === 2)))
      hidden = island;
  }
  const remainder = triangles.flatMap(({ vertices }, face) => hidden.has(face) ? [] : vertices);
  const downhill = up.clone().negate().addScaledVector(normal, normal.y).applyQuaternion(inverse);
  const flow = downhill.lengthSq() < 0.0025 ? new THREE.Vector2(0.8, 0.6) :
    new THREE.Vector2(downhill.x, -downhill.y).normalize();
  const seedPoint = seed.vertices.reduce((point, vertex) => point.add(world[vertex]), new THREE.Vector3()).multiplyScalar(1 / 3);
  return { faces, remainder, positions, uvs, center, normal, quaternion, flow, seedPoint, bounds, nonPlanar };
}

export function nearestUpwardWaterFace(data, seedFace) {
  const reference = data.world[data.triangles[seedFace]?.vertices[0]];
  let nearest = null, distance = Infinity;
  if (!reference) return nearest;
  for (const [face, triangle] of data.triangles.entries()) {
    if (triangle.normal.y < WATER_SURFACE.upwardNormal) continue;
    const candidate = Math.min(...triangle.vertices.map(vertex => data.world[vertex].distanceToSquared(reference)));
    if (candidate < distance) {
      distance = candidate;
      nearest = face;
    }
  }
  return nearest;
}

export function waterSurfaceRecord(preview, model) {
  model.updateWorldMatrix(true, false);
  const inverse = model.matrixWorld.clone().invert();
  const bounds = preview.bounds.clone().applyMatrix4(inverse);
  return {
    version: 1,
    node: preview.source.name,
    normal: preview.normal.clone().applyMatrix3(new THREE.Matrix3().getNormalMatrix(inverse)).normalize().toArray(),
    point: preview.seedPoint.clone().applyMatrix4(inverse).toArray(),
    bounds: [bounds.min.toArray(), bounds.max.toArray()]
  };
}

export function findSavedWaterSurface(model, record, sceneSize) {
  const vector = value => Array.isArray(value) && value.length === 3 && value.every(Number.isFinite);
  if (record?.version !== 1 || typeof record.node !== "string" || !vector(record.normal) ||
      !vector(record.point) || !Array.isArray(record.bounds) || record.bounds.length !== 2 ||
      !record.bounds.every(vector)) return null;
  model.updateWorldMatrix(true, true);
  const normal = new THREE.Vector3().fromArray(record.normal)
    .applyMatrix3(new THREE.Matrix3().getNormalMatrix(model.matrixWorld)).normalize();
  const point = new THREE.Vector3().fromArray(record.point).applyMatrix4(model.matrixWorld);
  const bounds = new THREE.Box3(...record.bounds.map(coords => new THREE.Vector3().fromArray(coords)))
    .applyMatrix4(model.matrixWorld);
  const plane = new THREE.Plane().setFromNormalAndCoplanarPoint(normal, point);
  const matchDistance = Math.max(0.005, bounds.getSize(new THREE.Vector3()).length() * 0.02);
  const triangle = new THREE.Triangle();
  const closest = new THREE.Vector3();
  let best = null;
  model.traverse(object => {
    if (!object.isMesh || object.name !== record.node) return;
    let data;
    try { data = readWaterTriangles(object, sceneSize); } catch { return; }
    let distance = matchDistance ** 2, candidate = null;
    for (const [face, entry] of data.triangles.entries()) {
      if (!entry.valid || entry.normal.dot(normal) < minDot) continue;
      const vertices = entry.vertices.map(index => data.world[index]);
      if (vertices.some(vertex => Math.abs(plane.distanceToPoint(vertex)) > data.tolerance * 4)) continue;
      const d = triangle.set(...vertices).closestPointToPoint(point, closest).distanceToSquared(point);
      if (d < distance) {
        candidate = face;
        distance = d;
      }
    }
    if (candidate === null) return;
    const patch = buildWaterPatch(data, candidate);
    if (patch.bounds.min.distanceTo(bounds.min) > matchDistance ||
        patch.bounds.max.distanceTo(bounds.max) > matchDistance) return;
    if (!best || distance < best.distance) best = { object, face: candidate, distance };
  });
  return best;
}
