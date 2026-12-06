import * as THREE from "three";
import { createWaterMesh } from "./workbench-water-renderer.js";

const flatSurfaceError = "SELECT A SINGLE HORIZONTAL SURFACE FOR WATER";

function makeSurface(object) {
  const geometry = object.geometry;
  const input = geometry?.getAttribute("position");
  const index = geometry?.getIndex();
  const count = index?.count ?? input?.count;
  if (!input || input.itemSize !== 3 || !count || count % 3 ||
      object.isSkinnedMesh || object.isInstancedMesh || Array.isArray(object.material) ||
      geometry.drawRange.start || geometry.drawRange.count < count ||
      geometry.morphAttributes.position?.length)
    throw new Error(flatSurfaceError);

  object.updateWorldMatrix(true, false);
  const bounds = new THREE.Box3();
  const point = new THREE.Vector3();
  for (let i = 0; i < input.count; i++) {
    point.fromBufferAttribute(input, i).applyMatrix4(object.matrixWorld);
    bounds.expandByPoint(point);
  }
  const size = bounds.getSize(new THREE.Vector3());
  if (!Number.isFinite(size.lengthSq()) || size.x < 0.01 || size.z < 0.01 || size.y > 0.002)
    throw new Error(flatSurfaceError);

  const center = bounds.getCenter(new THREE.Vector3());
  const positions = new Float32Array(input.count * 3);
  const uvs = new Float32Array(input.count * 2);
  for (let i = 0; i < input.count; i++) {
    point.fromBufferAttribute(input, i).applyMatrix4(object.matrixWorld).sub(center);
    positions[i * 3] = point.x;
    positions[i * 3 + 1] = -point.z;
    uvs[i * 2] = point.x;
    uvs[i * 2 + 1] = -point.z;
  }
  const IndexArray = input.count > 65536 ? Uint32Array : Uint16Array;
  const triangles = new IndexArray(count);
  let hasArea = false;
  for (let i = 0; i < count; i += 3) {
    const a = index?.getX(i) ?? i;
    const b = index?.getX(i + 1) ?? i + 1;
    const c = index?.getX(i + 2) ?? i + 2;
    const abx = positions[b * 3] - positions[a * 3];
    const aby = positions[b * 3 + 1] - positions[a * 3 + 1];
    const acx = positions[c * 3] - positions[a * 3];
    const acy = positions[c * 3 + 1] - positions[a * 3 + 1];
    const area = abx * acy - aby * acx;
    if (!Number.isFinite(area)) throw new Error(flatSurfaceError);
    hasArea ||= area !== 0;
    triangles[i] = a;
    triangles[i + 1] = area < 0 ? c : b;
    triangles[i + 2] = area < 0 ? b : c;
  }
  if (!hasArea) throw new Error(flatSurfaceError);

  const surface = new THREE.BufferGeometry();
  surface.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  surface.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  surface.setIndex(new THREE.BufferAttribute(triangles, 1));
  return { surface, center };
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
      bytes[i] = Math.round(127.5 + 127.5 * u);
      bytes[i + 1] = Math.round(127.5 + 127.5 * v);
      bytes[i + 2] = bytes[i + 3] = 255;
    }
  }
  const texture = new THREE.DataTexture(bytes, size, size);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
}

export function createWaterPreview(source) {
  const { surface, center } = makeSurface(source);
  const normalMap0 = rippleNormals([[2, 1, .06, 0], [1, -3, .035, 1.8], [5, 2, .016, 2.4]]);
  const normalMap1 = rippleNormals([[1, 2, .06, 1], [3, -1, .04, 2.5], [-2, 5, .018, .7]]);
  try {
    const water = createWaterMesh(surface, {
      normalMap0, normalMap1,
      flowDirection: new THREE.Vector2(.8, .6),
      flowSpeed: .085,
      reflectivity: .025,
      color: 0xf1fffd
    });
    water.mesh.position.copy(center);
    water.mesh.rotation.x = -Math.PI / 2;
    return {
      source,
      mesh: water.mesh,
      dispose() {
        water.dispose();
        surface.dispose();
        normalMap0.dispose();
        normalMap1.dispose();
      }
    };
  } catch (error) {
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
  source.layers.mask = 0;
  mesh.layers.mask = mask;
  scene.add(mesh);
  try {
    renderer.render(scene, camera);
  } finally {
    scene.remove(mesh);
    source.layers.mask = mask;
  }
  return true;
}
