import * as THREE from "three";
import { positionWorld, texture, uniform, vec4 } from "three/tsl";
import { nearGrassDistance } from "./workbench-grass.js";

const mapSize = 4096;
const halfExtent = nearGrassDistance + 2.1;
const depthRange = 24;
const windShadowInterval = .14;

// Keep millimetre-scale occluders out of the building-scale shadow pass.
export function createGrassShadows() {
  const depth = new THREE.DepthTexture(mapSize, mapSize);
  depth.compareFunction = THREE.LessEqualCompare;
  depth.minFilter = depth.magFilter = THREE.LinearFilter;
  const target = new THREE.RenderTarget(mapSize, mapSize, { count: 0, depthTexture: depth });
  const scene = new THREE.Scene();
  const casters = new THREE.ClippingGroup();
  scene.add(casters);
  const camera = new THREE.OrthographicCamera(-halfExtent, halfExtent, halfExtent, -halfExtent, .1, depthRange);
  const matrix = uniform(new THREE.Matrix4());
  const strength = uniform(0);
  const focus = uniform(new THREE.Vector3());
  const windTime = uniform(0);
  const direction = new THREE.Vector3();
  const previousDirection = new THREE.Vector3();
  const previousCenter = new THREE.Vector3(Infinity, Infinity, Infinity);
  let previousBlades = [];
  let previousPlane = null;
  let previousWindTime = -Infinity;

  const coord = matrix.mul(vec4(positionWorld, 1));
  const uv = coord.xy.mul(0.5).mul(new THREE.Vector2(1, -1)).add(.5);
  const inMap = uv.x.greaterThan(0).and(uv.x.lessThan(1)).and(uv.y.greaterThan(0)).and(uv.y.lessThan(1))
    .and(coord.z.greaterThan(0)).and(coord.z.lessThan(1));
  const receiverDepth = coord.z.sub(.001 / depthRange);
  const tap = (x, y) => texture(depth, uv.add(new THREE.Vector2(x / mapSize, y / mapSize))).compare(receiverDepth);
  const lit = tap(0, .66).add(tap(-.57, -.33)).add(tap(.57, -.33)).div(3);
  const fade = positionWorld.distance(focus).smoothstep(nearGrassDistance * .75, nearGrassDistance).oneMinus();
  return {
    focus,
    windTime,
    receive(shadow) {
      // Preserve indirect fill and combine with the existing building shadow.
      const local = inMap.select(lit, 1);
      return shadow.min(local.oneMinus().mul(strength).mul(fade).oneMinus());
    },
    render(renderer, sun, clipping, center, blades) {
      direction.subVectors(sun.position, sun.target.position).normalize();
      strength.value = sun.visible && sun.intensity > 0 && direction.y > 0 ? sun.shadow.intensity * .65 : 0;
      if (!blades.length || strength.value === 0) {
        strength.value = 0;
        if (!blades.length) previousBlades = [];
        return;
      }
      const plane = clipping.enabled ? clipping.clippingPlanes[0].constant : null;
      const unchanged = center.equals(previousCenter) && direction.equals(previousDirection) &&
        plane === previousPlane && blades.length === previousBlades.length &&
        blades.every((blade, index) => blade === previousBlades[index]);
      if (unchanged && windTime.value - previousWindTime < windShadowInterval) return;

      camera.coordinateSystem = renderer.coordinateSystem;
      camera.position.copy(center).addScaledVector(direction, depthRange / 2);
      camera.lookAt(center);
      camera.updateMatrixWorld();
      camera.updateProjectionMatrix();
      matrix.value.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
      casters.enabled = clipping.enabled;
      casters.clippingPlanes = clipping.clippingPlanes;
      const parents = blades.map(blade => blade.parent);
      const materials = blades.map(blade => blade.material);
      const oldTarget = renderer.getRenderTarget();
      try {
        for (const [i, blade] of blades.entries()) {
          blade.position.copy(parents[i].position);
          blade.material = blade.customDepthMaterial;
          casters.add(blade);
        }
        renderer.setRenderTarget(target);
        renderer.render(scene, camera);
      } finally {
        renderer.setRenderTarget(oldTarget);
        for (const [i, blade] of blades.entries()) {
          blade.position.set(0, 0, 0);
          blade.material = materials[i];
          parents[i].add(blade);
        }
      }
      previousCenter.copy(center);
      previousDirection.copy(direction);
      previousBlades = blades;
      previousPlane = plane;
      previousWindTime = windTime.value;
    },
    dispose() {
      target.dispose();
    }
  };
}
