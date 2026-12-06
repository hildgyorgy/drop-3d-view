import * as THREE from "three";

const tuftsPerSquareMetre = 196;
const defaultTuftBudget = 6000;
export const MAX_GRASS_DENSITY = 400;
const groundDark = new THREE.Color(0x46512f);
const groundLight = new THREE.Color(0x6a7443);

function hash(x, y) {
  let value = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  value = Math.imul(value ^ (value >>> 13), 1274126177);
  return ((value ^ (value >>> 16)) >>> 0) / 4294967296;
}

function noise(x, y) {
  const ix = Math.floor(x), iy = Math.floor(y);
  const dx = x - ix, dy = y - iy;
  const u = dx * dx * (3 - 2 * dx), v = dy * dy * (3 - 2 * dy);
  const a = THREE.MathUtils.lerp(hash(ix, iy), hash(ix + 1, iy), u);
  const b = THREE.MathUtils.lerp(hash(ix, iy + 1), hash(ix + 1, iy + 1), u);
  return THREE.MathUtils.lerp(a, b, v);
}

function lawnTone(x, y) {
  return 0.62 * noise(x * 0.58, y * 0.58) + 0.28 * noise(x * 2.4 + 30, y * 2.4) +
    0.10 * noise(x * 9, y * 9 + 12);
}

function grassMap({ min, max }) {
  const width = Math.max(max.x - min.x, .001), height = Math.max(max.z - min.z, .001);
  const size = 256;
  const bytes = new Uint8Array(size * size * 4);
  const color = new THREE.Color();
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const tone = lawnTone(min.x + width * (x + .5) / size, min.z + height * (y + .5) / size);
    color.copy(groundDark).lerp(groundLight, tone).convertLinearToSRGB();
    const i = (y * size + x) * 4;
    bytes[i] = Math.round(color.r * 255);
    bytes[i + 1] = Math.round(color.g * 255);
    bytes[i + 2] = Math.round(color.b * 255);
    bytes[i + 3] = 255;
  }
  const map = new THREE.DataTexture(bytes, size, size);
  map.colorSpace = THREE.SRGBColorSpace;
  map.magFilter = THREE.LinearFilter;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.generateMipmaps = true;
  map.anisotropy = 4;
  map.needsUpdate = true;
  return map;
}

function tuftGeometry(thickness) {
  const positions = [], colors = [], indices = [], normals = [];
  for (let blade = 0; blade < 3; blade++) {
    const angle = blade * 2.4;
    const sin = Math.sin(angle), cos = Math.cos(angle);
    const base = positions.length / 3;
    const width = (.007 + blade * .001) * thickness;
    const height = .052 + (blade % 2) * .024;
    for (const [x, y, z, tint] of [
      [-width, .009, 0, .68], [width, .009, 0, .68],
      [-width * .53, .014, height * .54, .86], [width * .53, .014, height * .54, .86],
      [0, .03, height, 1]
    ]) {
      positions.push(x * cos - y * sin, x * sin + y * cos, z);
      normals.push(-sin * .16, cos * .16, .987);
      colors.push(tint, tint, tint);
    }
    // Both sides use the same sky-facing shading normal. DoubleSide would
    // flip it on back faces and turn half the blades into dark speckles.
    for (const [a, b, c] of [[0, 1, 2], [1, 3, 2], [2, 3, 4]])
      indices.push(base + a, base + b, base + c, base + c, base + b, base + a);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  return geometry;
}

function upwardTriangles(geometry) {
  const attribute = geometry.getAttribute("position");
  const index = geometry.getIndex();
  const end = Math.min(index?.count ?? attribute.count, geometry.drawRange.start + geometry.drawRange.count);
  const faces = [];
  let area = 0;
  const points = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  const normal = new THREE.Vector3(), edge = new THREE.Vector3();
  for (let i = geometry.drawRange.start; i + 2 < end; i += 3) {
    for (let k = 0; k < 3; k++) points[k].fromBufferAttribute(attribute, index?.getX(i + k) ?? i + k);
    const [a, b, c] = points;
    normal.subVectors(b, a).cross(edge.subVectors(c, a));
    const length = normal.length();
    if (!Number.isFinite(length) || length === 0 || normal.y < length * .6) continue;
    area += length * .5;
    faces.push({ corner: i, area });
  }
  return { faces, area };
}

function grassBlades(lawn, count, tuft, material, height, seed) {
  const blades = new THREE.InstancedMesh(tuft, material, count);
  const transform = new THREE.Object3D();
  transform.rotation.order = "YXZ";
  transform.rotation.x = -Math.PI / 2;
  const color = new THREE.Color();
  const { geometry, center, faces, area } = lawn;
  const positions = geometry.getAttribute("position"), index = geometry.getIndex();
  const points = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  let triangle = 0;
  for (let n = 0; n < count; n++) {
    const key = seed + n;
    const targetArea = (n + hash(key, 4)) / count * area;
    while (triangle < faces.length - 1 && faces[triangle].area <= targetArea) triangle++;
    const corner = faces[triangle].corner;
    for (let i = 0; i < 3; i++) points[i].fromBufferAttribute(positions, index?.getX(corner + i) ?? corner + i);
    const s = Math.sqrt(hash(key, 7)), t = hash(key, 11);
    transform.position.copy(points[0]).multiplyScalar(1 - s)
      .addScaledVector(points[1], s * (1 - t)).addScaledVector(points[2], s * t);
    transform.position.y -= .002;
    transform.rotation.y = hash(key, 17) * Math.PI * 2;
    transform.scale.set(.8 + .5 * hash(key, 23), .8 + .5 * hash(key, 29), height * (.58 + .85 * hash(key, 31)));
    transform.updateMatrix();
    blades.setMatrixAt(n, transform.matrix);
    const shade = .8 * lawnTone(transform.position.x + center.x, transform.position.z + center.z) + .2 * hash(key, 37);
    blades.setColorAt(n, color.copy(groundDark).lerp(groundLight, shade).multiplyScalar(1.17));
  }
  blades.receiveShadow = true;
  blades.instanceMatrix.needsUpdate = true;
  blades.instanceColor.needsUpdate = true;
  blades.computeBoundingSphere();
  return blades;
}

export function createGrassPreview(objects, settings) {
  const lawns = [];
  const bounds = new THREE.Box3();
  for (const source of objects) {
    if (source.isInstancedMesh || source.isSkinnedMesh || !source.geometry?.getAttribute("position")) continue;
    source.updateWorldMatrix(true, false);
    const geometry = source.geometry.clone().applyMatrix4(source.matrixWorld);
    geometry.computeBoundingBox();
    if (source.matrixWorld.determinant() < 0) {
      // Geometry was baked to world space, so compensate for mirrored winding.
      const count = geometry.getAttribute("position").count;
      if (!geometry.index) geometry.setIndex(Array.from({ length: count }, (_, i) => i));
      for (let i = 0; i + 2 < geometry.index.count; i += 3) {
        const second = geometry.index.getX(i + 1);
        geometry.index.setX(i + 1, geometry.index.getX(i + 2));
        geometry.index.setX(i + 2, second);
      }
    }
    if (!geometry.getAttribute("normal")) geometry.computeVertexNormals();
    bounds.union(geometry.boundingBox);
    const center = geometry.boundingBox.getCenter(new THREE.Vector3());
    geometry.translate(-center.x, -center.y, -center.z);
    lawns.push({ source, geometry, center, ...upwardTriangles(geometry) });
  }
  if (!lawns.length) throw new Error("NO SUPPORTED SURFACES FOR THIS GRASS MATERIAL");
  const totalArea = lawns.reduce((sum, lawn) => sum + lawn.area, 0);
  // Reserve room above 100% so density remains adjustable on a large lawn.
  const defaultCount = Math.min(totalArea * tuftsPerSquareMetre, defaultTuftBudget);
  const density = THREE.MathUtils.clamp(settings.density, 0, MAX_GRASS_DENSITY);
  const totalCount = Math.round(defaultCount * density / 100);
  const tuft = tuftGeometry(settings.width / 100);
  const bladeMaterial = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 });
  const groundMaterial = new THREE.MeshStandardMaterial({ map: grassMap(bounds), roughness: 1, side: THREE.DoubleSide });
  const span = bounds.getSize(new THREE.Vector3());
  const meshes = [], instances = [];
  let allocated = 0, area = 0;
  for (const [i, lawn] of lawns.entries()) {
    const { source, geometry, center } = lawn;
    const positions = geometry.getAttribute("position");
    const uv = new Float32Array(positions.count * 2);
    for (let j = 0; j < positions.count; j++) {
      uv[j * 2] = (positions.getX(j) + center.x - bounds.min.x) / Math.max(span.x, .001);
      uv[j * 2 + 1] = (positions.getZ(j) + center.z - bounds.min.z) / Math.max(span.z, .001);
    }
    geometry.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
    const ground = new THREE.Mesh(geometry, groundMaterial);
    ground.castShadow = source.castShadow;
    ground.receiveShadow = true;
    const mesh = new THREE.Group();
    mesh.position.copy(center);
    mesh.add(ground);
    area += lawn.area;
    const next = totalArea > 0 ? Math.round(totalCount * area / totalArea) : 0;
    if (next > allocated) {
      const blades = grassBlades(lawn, next - allocated, tuft, bladeMaterial, settings.height / 6, i * 12000);
      instances.push(blades);
      mesh.add(blades);
    }
    allocated = next;
    meshes.push({ source, mesh });
  }
  return {
    meshes, settings,
    dispose() {
      for (const { geometry } of lawns) geometry.dispose();
      for (const blades of instances) blades.dispose();
      tuft.dispose();
      bladeMaterial.dispose();
      groundMaterial.map.dispose();
      groundMaterial.dispose();
    }
  };
}
