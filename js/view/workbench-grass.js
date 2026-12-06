import * as THREE from "three";
import { buildWaterPatch, readWaterTriangles } from "../model/water-surface.js";

const tuftsPerSquareMetre = 196;
const maxTufts = 12000;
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

function grassBase(patch) {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(patch.positions, 3));
  geometry.computeVertexNormals();
  geometry.computeBoundingBox();
  const { min, max } = geometry.boundingBox;
  const width = Math.max(max.x - min.x, .001), height = Math.max(max.y - min.y, .001);
  const uv = patch.uvs.map((value, i) => i % 2 ? (value - min.y) / height : (value - min.x) / width);
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));

  const size = 256;
  const bytes = new Uint8Array(size * size * 4);
  const color = new THREE.Color();
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const tone = lawnTone(min.x + width * (x + .5) / size, min.y + height * (y + .5) / size);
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
  const ground = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ map, roughness: 1 }));
  ground.receiveShadow = true;
  return ground;
}

function tuftGeometry() {
  const positions = [], colors = [], indices = [], normals = [];
  for (let blade = 0; blade < 3; blade++) {
    const angle = blade * 2.4;
    const sin = Math.sin(angle), cos = Math.cos(angle);
    const base = positions.length / 3;
    const width = .007 + blade * .001;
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

function grassBlades(positions) {
  const areas = [];
  let totalArea = 0;
  for (let i = 0; i < positions.length; i += 9) {
    const ax = positions[i], ay = positions[i + 1];
    totalArea += .5 * Math.abs((positions[i + 3] - ax) * (positions[i + 7] - ay) -
      (positions[i + 6] - ax) * (positions[i + 4] - ay));
    areas.push(totalArea);
  }
  const count = THREE.MathUtils.clamp(Math.round(totalArea * tuftsPerSquareMetre), 1, maxTufts);
  const blades = new THREE.InstancedMesh(tuftGeometry(), new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: 1
  }), count);
  const transform = new THREE.Object3D();
  const color = new THREE.Color();
  let triangle = 0;
  for (let n = 0; n < count; n++) {
    const targetArea = (n + hash(n, 4)) / count * totalArea;
    while (triangle < areas.length - 1 && areas[triangle] <= targetArea) triangle++;
    const i = triangle * 9;
    const s = Math.sqrt(hash(n, 7)), t = hash(n, 11);
    const a = 1 - s, b = s * (1 - t), c = s * t;
    const x = a * positions[i] + b * positions[i + 3] + c * positions[i + 6];
    const y = a * positions[i + 1] + b * positions[i + 4] + c * positions[i + 7];
    transform.position.set(x, y, -.002);
    transform.rotation.z = hash(n, 17) * Math.PI * 2;
    transform.scale.set(.8 + .5 * hash(n, 23), .8 + .5 * hash(n, 29), .58 + .85 * hash(n, 31));
    transform.updateMatrix();
    blades.setMatrixAt(n, transform.matrix);
    const shade = .8 * lawnTone(x, y) + .2 * hash(n, 37);
    blades.setColorAt(n, color.copy(groundDark).lerp(groundLight, shade).multiplyScalar(1.17));
  }
  blades.receiveShadow = true;
  blades.instanceMatrix.needsUpdate = true;
  blades.instanceColor.needsUpdate = true;
  blades.computeBoundingSphere();
  return blades;
}

export function createGrassPreview(source, faceIndex, sceneSize) {
  const data = readWaterTriangles(source, sceneSize);
  if ((data.triangles[faceIndex]?.normal.y ?? 0) < .6)
    throw new Error("SELECT AN UPWARD-FACING SURFACE FOR GRASS");
  const patch = buildWaterPatch(data, faceIndex, { inset: false, hideClosedShell: false });
  const ground = grassBase(patch);
  ground.castShadow = source.castShadow;
  const blades = grassBlades(patch.positions);
  const mesh = new THREE.Group();
  mesh.position.copy(patch.center);
  mesh.quaternion.copy(patch.quaternion);
  mesh.add(ground, blades);
  const remainder = patch.remainder.length ? source.geometry.clone() : null;
  remainder?.clearGroups();
  remainder?.setIndex(patch.remainder);
  return {
    source, sourceGeometry: source.geometry, faces: patch.faces, mesh, remainder,
    dispose() {
      this.remainder?.dispose();
      ground.material.map.dispose();
      ground.material.dispose();
      ground.geometry.dispose();
      blades.dispose();
      blades.material.dispose();
      blades.geometry.dispose();
    }
  };
}
