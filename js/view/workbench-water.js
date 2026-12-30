import * as THREE from "three";
import { createWaterMesh } from "./workbench-water-renderer.js";
import { buildWaterPatch, nearestUpwardWaterFace, readWaterTriangles } from "../model/water-surface.js";

const rippleTileMetres = 8;
const rippleTexelsPerMetre = 32;
const rippleSlopeStrength = 0.44;

// Integer frequencies keep both the ripples and the warp seamless at the tile edges.
const rippleWaves = [
  [[8, 5, .012, 0], [3, -11, .008, 1.8], [19, 9, .004, 2.4],
    [6, 9, .007, 4.3], [11, -7, .005, .9], [2, -3, .011, 5.2],
    [1, 2, .009, 2.8]],
  [[6, 9, .010, 1], [10, -5, .009, 2.5], [-11, 18, .004, .7],
    [13, 3, .006, 3.8], [-4, 12, .006, 5.1], [3, 2, .011, 1.2],
    [-2, 1, .009, 4.4]]
];

function makeSurface(object, faceIndex, sceneSize, suggestUpward) {
  const data = readWaterTriangles(object, sceneSize);
  if (suggestUpward) {
    faceIndex = nearestUpwardWaterFace(data, faceIndex);
    if (faceIndex === null) throw new Error("NO UPWARD-FACING WATER SURFACE FOUND");
  }
  const patch = buildWaterPatch(data, faceIndex);
  const surface = new THREE.BufferGeometry();
  surface.setAttribute("position", new THREE.Float32BufferAttribute(patch.positions, 3));
  surface.setAttribute("uv", new THREE.Float32BufferAttribute(patch.uvs, 2));
  const remainder = patch.remainder.length ? object.geometry.clone() : null;
  remainder?.clearGroups();
  remainder?.setIndex(patch.remainder);
  return { ...patch, surface, remainder, faceIndex };
}

function rippleNormals(waves, mapIndex) {
  const size = rippleTileMetres * rippleTexelsPerMetre;
  const step = 2 * Math.PI / size;
  const phaseShift = mapIndex * 2.3;
  const heights = new Float32Array(size * size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x * step;
      const v = y * step;
      // Bend the crests and let their strength vary across the surface.
      const warpedU = u + .19 * Math.sin(2 * v + phaseShift) + .11 * Math.sin(u - 3 * v + 1.2);
      const warpedV = v + .17 * Math.sin(2 * u - v + 2.1 + phaseShift) + .12 * Math.sin(3 * u + v);
      const strength = .78 + .19 * Math.sin(2 * u + 2 * v + phaseShift) + .13 * Math.cos(3 * u - v);
      let height = 0;
      for (const [kx, ky, amplitude, phase] of waves) {
        height += amplitude * Math.sin(kx * warpedU + ky * warpedV + phase);
      }
      heights[y * size + x] = strength * height;
    }
  }

  const bytes = new Uint8Array(size * size * 4);
  const slopeScale = 127.5 * rippleSlopeStrength / (2 * step);
  for (let y = 0; y < size; y++) {
    const previousRow = ((y + size - 1) % size) * size;
    const nextRow = ((y + 1) % size) * size;
    const row = y * size;
    for (let x = 0; x < size; x++) {
      const slopeU = heights[row + (x + 1) % size] - heights[row + (x + size - 1) % size];
      const slopeV = heights[nextRow + x] - heights[previousRow + x];
      const i = (row + x) * 4;
      bytes[i] = Math.round(127.5 + slopeScale * slopeU);
      bytes[i + 1] = Math.round(127.5 + slopeScale * slopeV);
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

export function createWaterPreview(source, faceIndex, sceneSize, { suggestUpward = false } = {}) {
  const { surface, center, remainder, faces, quaternion, flow, normal, seedPoint, bounds, nonPlanar,
    faceIndex: selectedFace } = makeSurface(source, faceIndex, sceneSize, suggestUpward);
  const [normalMap0, normalMap1] = rippleWaves.map(rippleNormals);
  try {
    const water = createWaterMesh(surface, {
      normalMap0, normalMap1,
      flowDirection: flow,
      planeRotation: quaternion,
      scale: 1 / rippleTileMetres,
      flowSpeed: .17 / rippleTileMetres,
      reflectivity: .025,
      color: 0xf1fffd
    });
    water.mesh.position.copy(center);
    water.mesh.quaternion.copy(quaternion);
    // Keep coincident triangles in an export from competing with the water
    // for the same depth. The actual waterline and optical planes stay put.
    water.mesh.material.polygonOffset = true;
    water.mesh.material.polygonOffsetFactor = -1;
    water.mesh.material.polygonOffsetUnits = -4;
    return {
      source,
      sourceGeometry: source.geometry,
      faces,
      faceIndex: selectedFace,
      normal,
      seedPoint,
      bounds,
      nonPlanar,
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

export function renderWaterPreview(preview, renderer, scene, camera, parent = scene) {
  const unmount = mountSurfacePreview(preview, scene, camera, parent);
  if (!unmount) return false;
  try {
    renderer.render(scene, camera);
  } finally {
    unmount();
  }
  return true;
}

export function mountSurfacePreview(preview, scene, camera, parent = scene) {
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
  mesh.traverse(object => { object.layers.mask = mask; });
  parent.add(mesh);
  return () => {
    mesh.removeFromParent();
    source.geometry = geometry;
    source.layers.mask = mask;
  };
}
