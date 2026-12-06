import * as THREE from "three";
import { createWaterMesh } from "./workbench-water-renderer.js";

const flatSurfaceError = "SELECT A SINGLE HORIZONTAL SURFACE FOR WATER";
const rippleTileMetres = 2;
const rippleSlopeStrength = 0.55;

function makeSurface(object, faceIndex) {
  const geometry = object.geometry;
  const input = geometry?.getAttribute("position");
  const index = geometry?.getIndex();
  const count = index?.count ?? input?.count;
  if (!input || input.itemSize !== 3 || !count || count % 3 ||
      object.isSkinnedMesh || object.isInstancedMesh || Array.isArray(object.material) ||
      geometry.drawRange.start || geometry.drawRange.count < count ||
      geometry.morphAttributes.position?.length || !Number.isInteger(faceIndex) ||
      faceIndex < 0 || faceIndex >= count / 3)
    throw new Error(flatSurfaceError);

  object.updateWorldMatrix(true, false);
  const world = new Float64Array(input.count * 3);
  const point = new THREE.Vector3();
  for (let i = 0; i < input.count; i++) {
    point.fromBufferAttribute(input, i).applyMatrix4(object.matrixWorld);
    point.toArray(world, i * 3);
  }
  const vertexAt = corner => index?.getX(corner) ?? corner;
  const height = world[vertexAt(faceIndex * 3) * 3 + 1];
  const edges = new Map();
  const faceEdges = new Map();
  const points = new Map();
  function pointKey(vertex) {
    if (!points.has(vertex)) {
      // Exporters can duplicate edge vertices at UV and normal seams.
      const i = vertex * 3;
      points.set(vertex, [world[i], world[i + 2]].map(n => Math.round(n * 1e5)).join(","));
    }
    return points.get(vertex);
  }
  for (let face = 0; face < count / 3; face++) {
    const [a, b, c] = [0, 1, 2].map(corner => vertexAt(face * 3 + corner));
    if (![a, b, c].every(vertex => Math.abs(world[vertex * 3 + 1] - height) <= 0.002)) continue;
    const ax = world[a * 3], az = world[a * 3 + 2];
    const area = (world[b * 3] - ax) * (world[c * 3 + 2] - az) -
      (world[b * 3 + 2] - az) * (world[c * 3] - ax);
    if (!Number.isFinite(area) || Math.abs(area) < 1e-10) continue;
    const keys = [[a, b], [b, c], [c, a]].map(pair => pair.map(pointKey).sort().join("/"));
    faceEdges.set(face, keys);
    for (const key of keys) {
      if (!edges.has(key)) edges.set(key, []);
      edges.get(key).push(face);
    }
  }
  if (!faceEdges.has(faceIndex)) throw new Error(flatSurfaceError);

  const faces = new Set([faceIndex]);
  const pending = [faceIndex];
  const bounds = new THREE.Box3();
  for (let i = 0; i < pending.length; i++) {
    const face = pending[i];
    for (let corner = 0; corner < 3; corner++)
      bounds.expandByPoint(point.fromArray(world, vertexAt(face * 3 + corner) * 3));
    for (const key of faceEdges.get(face)) {
      for (const neighbor of edges.get(key) ?? []) {
        if (faces.has(neighbor)) continue;
        faces.add(neighbor);
        pending.push(neighbor);
      }
      edges.delete(key);
    }
  }
  const size = bounds.getSize(new THREE.Vector3());
  if (!Number.isFinite(size.lengthSq()) || size.x < 0.01 || size.z < 0.01 || size.y > 0.002)
    throw new Error(flatSurfaceError);

  const center = bounds.getCenter(new THREE.Vector3());
  const positions = new Float32Array(faces.size * 9);
  const uvs = new Float32Array(faces.size * 6);
  const remainderIndices = [];
  let written = 0;
  for (let face = 0; face < count / 3; face++) {
    const vertices = [0, 1, 2].map(corner => vertexAt(face * 3 + corner));
    if (!faces.has(face)) {
      remainderIndices.push(...vertices);
      continue;
    }
    const [a, b, c] = vertices.map(vertex => vertex * 3);
    const area = (world[b] - world[a]) * (world[c + 2] - world[a + 2]) -
      (world[b + 2] - world[a + 2]) * (world[c] - world[a]);
    if (area > 0) [vertices[1], vertices[2]] = [vertices[2], vertices[1]];
    for (const vertex of vertices) {
      const x = world[vertex * 3] - center.x;
      const y = center.z - world[vertex * 3 + 2];
      positions.set([x, y, 0], written * 3);
      uvs.set([x, y], written * 2);
      written++;
    }
  }

  const surface = new THREE.BufferGeometry();
  surface.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  surface.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  const remainder = remainderIndices.length ? geometry.clone() : null;
  remainder?.clearGroups();
  remainder?.setIndex(remainderIndices);
  return { surface, center, remainder, faces };
}

function rippleNormals(waves) {
  const size = 64;
  const bytes = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let u = 0, v = 0;
      for (const [kx, ky, amplitude, phase] of waves) {
        const slope = amplitude * Math.cos(2 * Math.PI * (kx * x + ky * y) / size + phase);
        u += slope * kx;
        v += slope * ky;
      }
      const i = (y * size + x) * 4;
      bytes[i] = Math.round(127.5 + 127.5 * u * rippleSlopeStrength);
      bytes[i + 1] = Math.round(127.5 + 127.5 * v * rippleSlopeStrength);
      bytes[i + 2] = bytes[i + 3] = 255;
    }
  }
  const texture = new THREE.DataTexture(bytes, size, size);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  // Filter elongated samples when the pool is viewed at a grazing angle.
  texture.anisotropy = 4;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

export function createWaterPreview(source, faceIndex) {
  const { surface, center, remainder, faces } = makeSurface(source, faceIndex);
  const normalMap0 = rippleNormals([[2, 1, .06, 0], [1, -3, .035, 1.8], [5, 2, .016, 2.4]]);
  const normalMap1 = rippleNormals([[1, 2, .06, 1], [3, -1, .04, 2.5], [-2, 5, .018, .7]]);
  try {
    const water = createWaterMesh(surface, {
      normalMap0, normalMap1,
      flowDirection: new THREE.Vector2(.8, .6),
      scale: 1 / rippleTileMetres,
      flowSpeed: .085 / rippleTileMetres,
      reflectivity: .025,
      color: 0xf1fffd
    });
    water.mesh.position.copy(center);
    water.mesh.rotation.x = -Math.PI / 2;
    // Keep coincident triangles in an export from competing with the water
    // for the same depth. The actual waterline and optical planes stay put.
    water.mesh.material.polygonOffset = true;
    water.mesh.material.polygonOffsetFactor = -1;
    water.mesh.material.polygonOffsetUnits = -4;
    return {
      source,
      sourceGeometry: source.geometry,
      faces,
      remainder,
      mesh: water.mesh,
      dispose() {
        water.dispose();
        this.remainder?.dispose();
        surface.dispose();
        normalMap0.dispose();
        normalMap1.dispose();
      }
    };
  } catch (error) {
    remainder?.dispose();
    surface.dispose();
    normalMap0.dispose();
    normalMap1.dispose();
    throw error;
  }
}

export function renderWaterPreview(preview, renderer, scene, camera) {
  const { source, mesh } = preview;
  for (let object = source; object !== scene; object = object.parent) {
    if (!object?.visible) return false;
  }
  if (!source.layers.test(camera.layers)) return false;
  const mask = source.layers.mask;
  const geometry = source.geometry;
  // Meter mapping can replace the source geometry to add UVs. Keep those
  // attributes in the raster remainder with the same triangle selection.
  if (preview.remainder && preview.sourceGeometry !== geometry) {
    const updated = geometry.clone();
    updated.clearGroups();
    updated.setIndex(preview.remainder.index.clone());
    preview.remainder.dispose();
    preview.remainder = updated;
    preview.sourceGeometry = geometry;
  }
  if (preview.remainder) source.geometry = preview.remainder;
  else source.layers.mask = 0;
  mesh.layers.mask = mask;
  scene.add(mesh);
  try {
    renderer.render(scene, camera);
  } finally {
    scene.remove(mesh);
    source.geometry = geometry;
    source.layers.mask = mask;
  }
  return true;
}
