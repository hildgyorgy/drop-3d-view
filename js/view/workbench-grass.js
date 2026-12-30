import * as THREE from "three";
import {
  materialColor, modelWorldMatrix, positionGeometry, positionLocal, positionWorld, texture, vec2, vec3, vec4
} from "three/tsl";

const tuftsPerSquareMetre = 196;
const referenceTuftBudget = 6000;
const baseDensityMultiplier = 4;
export const MAX_GRASS_DENSITY = 10;
const groundDark = new THREE.Color(0x515e3d);
const groundLight = new THREE.Color(0x65724b);
export const grassTileSize = 2.25;
export const nearGrassDistance = 4.4;
const nearTuftsPerSquareMetre = 105;
const nearTileRadius = Math.ceil(nearGrassDistance / grassTileSize);
const tileCacheLimit = 40;

function hash(x, y) {
  let value = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  value = Math.imul(value ^ (value >>> 13), 1274126177);
  return ((value ^ (value >>> 16)) >>> 0) / 4294967296;
}

function noise(x, y, periodX, periodY) {
  const ix = Math.floor(x), iy = Math.floor(y);
  const nextX = ix + 1 === periodX ? 0 : ix + 1;
  const nextY = iy + 1 === periodY ? 0 : iy + 1;
  const dx = x - ix, dy = y - iy;
  const u = dx * dx * (3 - 2 * dx), v = dy * dy * (3 - 2 * dy);
  const a = THREE.MathUtils.lerp(hash(ix, iy), hash(nextX, iy), u);
  const b = THREE.MathUtils.lerp(hash(ix, nextY), hash(nextX, nextY), u);
  return THREE.MathUtils.lerp(a, b, v);
}

function lawnTone(x, y) {
  return 0.72 * noise(x * 0.45, y * 0.45) + 0.28 * noise(x * 1.6 + 30, y * 1.6);
}

function filteredTexture(bytes, size) {
  const map = new THREE.DataTexture(bytes, size, size);
  map.magFilter = THREE.LinearFilter;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.generateMipmaps = true;
  map.anisotropy = 4;
  map.needsUpdate = true;
  return map;
}

function grassDetailMap() {
  const size = 256;
  const bytes = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = (x + .5) / size, v = (y + .5) / size;
    // Overlap two directions so no one orientation reads as a stripe.
    const first = noise(u * 116, v * 49, 116, 49);
    const second = noise(u * 57, v * 121, 57, 121);
    const patches = noise(u * 29, v * 37, 29, 37);
    const value = Math.round(255 * (.30 * first + .25 * second + .45 * patches));
    const i = (y * size + x) * 4;
    bytes[i] = bytes[i + 1] = bytes[i + 2] = value;
    bytes[i + 3] = 255;
  }
  const map = filteredTexture(bytes, size);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  return map;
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
  const map = filteredTexture(bytes, size);
  map.colorSpace = THREE.SRGBColorSpace;
  return map;
}

function tuftGeometry(thickness) {
  const positions = [], colors = [], indices = [], normals = [];
  for (let blade = 0; blade < 3; blade++) {
    const angle = blade * 2.4;
    const sin = Math.sin(angle), cos = Math.cos(angle);
    const base = positions.length / 3;
    const width = (.0026 + blade * .0006) * thickness;
    const height = [.041, .058, .049][blade];
    const lean = [.020, .013, .029][blade];
    for (const [x, y, z, tint, tilt] of [
      [-width, .007, 0, .91, .08], [width, .007, 0, .91, .08],
      [-width * .7, .007 + lean * .29, height * .56, .99, .15],
      [width * .7, .007 + lean * .29, height * .56, .99, .15],
      [width * .3, .007 + lean, height, 1.07, .24]
    ]) {
      positions.push(x * cos - y * sin, x * sin + y * cos, z);
      normals.push(-sin * tilt, cos * tilt, Math.sqrt(1 - tilt * tilt));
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

function paintBlades(lawn, blades, height, sample) {
  const transform = new THREE.Object3D();
  transform.rotation.order = "YXZ";
  transform.rotation.x = -Math.PI / 2;
  const color = new THREE.Color();
  const { center } = lawn;
  for (let n = 0; n < blades.count; n++) {
    const key = sample(n, transform.position);
    transform.position.y -= .002;
    transform.rotation.y = hash(key, 17) * Math.PI * 2;
    transform.scale.set(.76 + .48 * hash(key, 23), .8 + .5 * hash(key, 29), height * (.72 + .42 * hash(key, 31)));
    transform.updateMatrix();
    blades.setMatrixAt(n, transform.matrix);
    const shade = .8 * lawnTone(transform.position.x + center.x, transform.position.z + center.z) + .2 * hash(key, 37);
    blades.setColorAt(n, color.copy(groundDark).lerp(groundLight, shade));
  }
  blades.receiveShadow = true;
  blades.instanceMatrix.needsUpdate = true;
  blades.instanceColor.needsUpdate = true;
  blades.computeBoundingSphere();
  return blades;
}

function grassBlades(lawn, count, tuft, material, height, seed) {
  const blades = new THREE.InstancedMesh(tuft, material, count);
  const { geometry, faces, area } = lawn;
  const positions = geometry.getAttribute("position"), index = geometry.getIndex();
  const points = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  let triangle = 0;
  return paintBlades(lawn, blades, height, (n, position) => {
    const key = seed + n;
    const targetArea = (n + hash(key, 4)) / count * area;
    while (triangle < faces.length - 1 && faces[triangle].area <= targetArea) triangle++;
    const corner = faces[triangle].corner;
    for (let i = 0; i < 3; i++) points[i].fromBufferAttribute(positions, index?.getX(corner + i) ?? corner + i);
    const s = Math.sqrt(hash(key, 7)), t = hash(key, 11);
    position.copy(points[0]).multiplyScalar(1 - s)
      .addScaledVector(points[1], s * (1 - t)).addScaledVector(points[2], s * t);
    return key;
  });
}

// Rasterize upward triangles into a jittered grid in the tile's XZ plane.
// The grid stays in model space as the camera moves between tiles.
function nearGrassTile(lawn, tileX, tileY, tileZ, cells, tuft, material, height) {
  const { geometry, center, faces } = lawn;
  const startX = tileX * grassTileSize - center.x, startZ = tileZ * grassTileSize - center.z;
  const referenceY = (tileY + .5) * grassTileSize - center.y;
  const step = grassTileSize / cells;
  const seed = Math.floor(hash(tileX, tileZ) * 0x7fffffff);
  const attribute = geometry.getAttribute("position"), index = geometry.getIndex();
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  const roots = new Map();
  for (const { corner } of faces) {
    a.fromBufferAttribute(attribute, index?.getX(corner) ?? corner);
    b.fromBufferAttribute(attribute, index?.getX(corner + 1) ?? corner + 1);
    c.fromBufferAttribute(attribute, index?.getX(corner + 2) ?? corner + 2);
    const minX = Math.max(0, Math.floor((Math.min(a.x, b.x, c.x) - startX) / step));
    const maxX = Math.min(cells - 1, Math.floor((Math.max(a.x, b.x, c.x) - startX) / step));
    const minZ = Math.max(0, Math.floor((Math.min(a.z, b.z, c.z) - startZ) / step));
    const maxZ = Math.min(cells - 1, Math.floor((Math.max(a.z, b.z, c.z) - startZ) / step));
    if (minX > maxX || minZ > maxZ ||
        Math.min(a.y, b.y, c.y) > referenceY + grassTileSize * 1.5 ||
        Math.max(a.y, b.y, c.y) < referenceY - grassTileSize * 1.5) continue;
    b.sub(a);
    c.sub(a);
    const inverseArea = 1 / (b.x * c.z - b.z * c.x);
    for (let z = minZ; z <= maxZ; z++) for (let x = minX; x <= maxX; x++) {
      const key = seed + z * cells + x;
      const px = startX + (x + hash(key, 3)) * step;
      const pz = startZ + (z + hash(key, 5)) * step;
      const dx = px - a.x, dz = pz - a.z;
      const u = (dx * c.z - dz * c.x) * inverseArea;
      const v = (b.x * dz - b.z * dx) * inverseArea;
      if (u < 0 || v < 0 || u + v > 1) continue;
      const py = a.y + u * b.y + v * c.y;
      const other = roots.get(key);
      if (!other || Math.abs(py - referenceY) < Math.abs(other.y - referenceY))
        roots.set(key, { x: px, y: py, z: pz, key });
    }
  }
  if (!roots.size) return null;
  const samples = [...roots.values()];
  const blades = new THREE.InstancedMesh(tuft, material, samples.length);
  return paintBlades(lawn, blades, height, (n, position) => {
    const { x, y, z, key } = samples[n];
    position.set(x, y, z);
    return key;
  });
}

export function createGrassPreview(objects, settings, shadows) {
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
    const worldBounds = geometry.boundingBox.clone();
    bounds.union(worldBounds);
    const center = geometry.boundingBox.getCenter(new THREE.Vector3());
    geometry.translate(-center.x, -center.y, -center.z);
    lawns.push({ source, geometry, center, worldBounds, ...upwardTriangles(geometry) });
  }
  if (!lawns.length) throw new Error("NO SUPPORTED SURFACES FOR THIS GRASS MATERIAL");
  const totalArea = lawns.reduce((sum, lawn) => sum + lawn.area, 0);
  const referenceCount = Math.min(totalArea * tuftsPerSquareMetre, referenceTuftBudget);
  const density = THREE.MathUtils.clamp(settings.density, 0, MAX_GRASS_DENSITY);
  const totalCount = Math.round(referenceCount * baseDensityMultiplier * density);
  const tuft = tuftGeometry(settings.width / 100);
  const bladeMaterial = new THREE.MeshStandardNodeMaterial({ vertexColors: true, roughness: 1 });
  const detailMap = grassDetailMap();
  const groundMaterial = new THREE.MeshStandardNodeMaterial({
    map: grassMap(bounds), roughness: 1, side: THREE.DoubleSide
  });
  // A 1.28 m tile gives 5 mm texels regardless of the lawn extent. Mipmaps
  // average the detail back to the base colour at presentation distances.
  const detail = texture(detailMap, positionWorld.xz.div(1.28)).r.sub(.5).mul(.62).add(1);
  groundMaterial.colorNode = materialColor.mul(detail);
  const nearMaterial = bladeMaterial.clone();
  const bladeDepth = new THREE.MeshBasicNodeMaterial({ colorWrite: false });
  const nearDepth = bladeDepth.clone();
  if (shadows) {
    groundMaterial.receivedShadowNode = bladeMaterial.receivedShadowNode = nearMaterial.receivedShadowNode = shadows.receive;
    const world = modelWorldMatrix.mul(vec4(positionLocal, 1)).xyz;
    // Two slow waves share the same world direction across every tile. The
    // original blade height keeps roots anchored after instancing.
    const breeze = world.xz.dot(vec2(.62, .39)).sub(shadows.windTime.mul(.7)).sin();
    const ripple = world.xz.dot(vec2(-.26, .8)).sub(shadows.windTime.mul(.43)).sin();
    const bend = positionGeometry.z.div(.058).pow(2).mul(Math.min(.014, settings.height * .0011));
    const swayed = positionLocal.add(vec3(breeze.mul(.8).add(ripple.mul(.2)), 0,
      breeze.mul(.32).add(ripple.mul(.35))).mul(bend));
    // Sink the extra tips smoothly below the lawn before their tile is removed.
    const sinkDepth = Math.max(.085, settings.height * .015);
    const sink = world.distance(shadows.focus).smoothstep(1.7, nearGrassDistance).mul(sinkDepth);
    bladeDepth.positionNode = bladeMaterial.positionNode = swayed;
    nearDepth.positionNode = nearMaterial.positionNode = swayed.sub(vec3(0, sink, 0));
  }
  const cells = Math.floor(grassTileSize * Math.sqrt(nearTuftsPerSquareMetre * density));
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
    const base = next > allocated
      ? grassBlades(lawn, next - allocated, tuft, bladeMaterial, settings.height / 6, i * 12000)
      : null;
    if (base) {
      base.customDepthMaterial = bladeDepth;
      instances.push(base);
      mesh.add(base);
    }
    allocated = next;
    const tiles = new Map();
    const active = [];
    let activeCell = "";
    meshes.push({
      source, mesh, tiles,
      updateNear(focus, casters) {
        if (!shadows || density === 0 || lawn.area === 0) return;
        const distance = lawn.worldBounds.distanceToPoint(focus);
        if (distance > nearGrassDistance) {
          for (const blades of active) blades.removeFromParent();
          active.length = 0;
          activeCell = "";
          return;
        }
        const x = Math.floor(focus.x / grassTileSize), y = Math.floor(focus.y / grassTileSize);
        const z = Math.floor(focus.z / grassTileSize);
        const cell = `${x}/${y}/${z}`;
        if (cell !== activeCell) {
          for (const blades of active) blades.removeFromParent();
          active.length = 0;
          if (cells > 0) {
            for (let dz = -nearTileRadius; dz <= nearTileRadius; dz++) {
              for (let dx = -nearTileRadius; dx <= nearTileRadius; dx++) {
                const gapX = Math.max(0, Math.abs(dx) - 1) * grassTileSize;
                const gapZ = Math.max(0, Math.abs(dz) - 1) * grassTileSize;
                if (Math.hypot(gapX, gapZ) >= nearGrassDistance) continue;
                const tx = x + dx, tz = z + dz;
                const key = `${tx}/${y}/${tz}`;
                const blades = tiles.has(key) ? tiles.get(key)
                  : nearGrassTile(lawn, tx, y, tz, cells, tuft, nearMaterial, settings.height / 6);
                tiles.delete(key);
                tiles.set(key, blades);
                if (!blades) continue;
                blades.customDepthMaterial = nearDepth;
                active.push(blades);
                mesh.add(blades);
              }
            }
          }
          while (tiles.size > tileCacheLimit) {
            const oldest = tiles.keys().next().value;
            tiles.get(oldest)?.dispose();
            tiles.delete(oldest);
          }
          activeCell = cell;
        }
        if (base) casters.push(base);
        casters.push(...active);
      }
    });
  }
  return {
    meshes, settings,
    dispose() {
      for (const { geometry } of lawns) geometry.dispose();
      for (const blades of instances) blades.dispose();
      for (const { tiles } of meshes) for (const blades of tiles.values()) blades?.dispose();
      tuft.dispose();
      bladeMaterial.dispose();
      nearMaterial.dispose();
      bladeDepth.dispose();
      nearDepth.dispose();
      detailMap.dispose();
      groundMaterial.map.dispose();
      groundMaterial.dispose();
    }
  };
}
