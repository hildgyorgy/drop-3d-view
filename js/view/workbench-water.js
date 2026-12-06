import * as THREE from "three";
import { createWaterMesh } from "./workbench-water-renderer.js";
import { buildWaterPatch, nearestUpwardWaterFace, readWaterTriangles } from "../model/water-surface.js";

const rippleTileMetres = 8;
const rippleTexelsPerMetre = 32;
const rippleSlopeStrength = 0.55;

// Integer frequencies wrap seamlessly. A mix of directions and wavelengths
// breaks up the regular crests while keeping the short ripples at pool scale.
const rippleWaves = [
  [[8, 5, .012, 0], [3, -11, .008, 1.8], [19, 9, .004, 2.4],
    [6, 9, .007, 4.3], [11, -7, .005, .9], [2, -3, .011, 5.2],
    [1, 2, .009, 2.8]],
  [[5, 8, .012, 1], [13, -3, .008, 2.5], [-9, 19, .004, .7],
    [9, 6, .007, 3.8], [-7, 11, .005, 5.1], [3, 2, .011, 1.2],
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

function rippleNormals(waves) {
  const size = rippleTileMetres * rippleTexelsPerMetre;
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
      flowSpeed: .085 / rippleTileMetres,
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

export function renderWaterPreview(preview, renderer, scene, camera) {
  const unmount = mountSurfacePreview(preview, scene, camera);
  if (!unmount) return false;
  try {
    renderer.render(scene, camera);
  } finally {
    unmount();
  }
  return true;
}

export function mountSurfacePreview(preview, scene, camera) {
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
  scene.add(mesh);
  return () => {
    scene.remove(mesh);
    source.geometry = geometry;
    source.layers.mask = mask;
  };
}
