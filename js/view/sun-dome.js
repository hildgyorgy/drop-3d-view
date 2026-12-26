import * as THREE from "three";
import { Line2NodeMaterial } from "three/webgpu";
import { LineSegmentsGeometry } from "three/addons/lines/LineSegmentsGeometry.js";
import { LineSegments2 } from "three/addons/lines/webgpu/LineSegments2.js";
import { State } from "../core/state.js";
import { renderer, scene } from "../core/scene.js";

const radians = Math.PI / 180;
const ring = Array.from({ length: 129 }, (_, index) => index * 360 / 128);
const toSkyPoint = ({ azimuth, altitude }) => {
  const bearing = azimuth * radians;
  const elevation = altitude * radians;
  const horizontal = Math.cos(elevation);
  return new THREE.Vector3(Math.sin(bearing) * horizontal, Math.sin(elevation),
    -Math.cos(bearing) * horizontal);
};
const basePoints = ring.map(azimuth => toSkyPoint({ azimuth, altitude: 0 }));
const dome = new THREE.Group();
const compass = new THREE.Group();
const sun = new THREE.Mesh(new THREE.SphereGeometry(0.044, 16, 8),
  new THREE.MeshBasicMaterial({ color: 0xffb21a, toneMapped: false }));
const hourDots = new THREE.InstancedMesh(new THREE.SphereGeometry(0.009, 10, 6),
  new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false }), 24);
hourDots.count = 0;
hourDots.frustumCulled = false;
const canvas = renderer.domElement;
const hourLabel = document.querySelector("#sunStudyHourLabel");
const pointer = new THREE.Vector2();
const raycaster = new THREE.Raycaster();
const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0));
const projected = new THREE.Vector3();
const hit = new THREE.Vector3();
let active = false;
let orientation = 0;
let drag;
let daylightPoints = [];
let wholeHours = [];

function appendSegments(target, points) {
  for (let index = 1; index < points.length; index++) target.push(points[index - 1], points[index]);
}

const grid = [];
for (const altitude of [15, 30, 45, 60, 75]) {
  appendSegments(grid, ring.map(azimuth => toSkyPoint({ azimuth, altitude })));
}
for (let azimuth = 0; azimuth < 360; azimuth += 30) {
  appendSegments(grid, Array.from({ length: 31 }, (_, index) =>
    toSkyPoint({ azimuth, altitude: index * 3 })));
}
function wideLines(points, color, linewidth) {
  const geometry = new LineSegmentsGeometry().setPositions(points.flatMap(point => point.toArray()));
  return new LineSegments2(geometry, new Line2NodeMaterial({ color, linewidth, toneMapped: false }));
}

const baseSegments = [];
appendSegments(baseSegments, basePoints);
compass.add(wideLines(baseSegments, 0x000000, 1.5), wideLines(grid, 0xcacaca, 1.5));

const paths = [1, 1, 1, 1.5].map(width => {
  const path = wideLines([], 0x000000, width);
  compass.add(path);
  return path;
});

const arrowGeometry = new THREE.BufferGeometry();
arrowGeometry.setAttribute("position", new THREE.Float32BufferAttribute([
  0, 0.006, -1.032, -0.040, 0.006, -0.948, 0.040, 0.006, -0.948,
  -0.013, 0.006, -0.875, 0.013, 0.006, -0.875, 0.013, 0.006, -0.95,
  -0.013, 0.006, -0.875, 0.013, 0.006, -0.95, -0.013, 0.006, -0.95
], 3));
const northArrow = new THREE.Mesh(arrowGeometry, new THREE.MeshBasicMaterial({
  color: 0xf5220b, side: THREE.DoubleSide, toneMapped: false
}));
compass.add(northArrow, hourDots, sun);
const cardinalGeometry = new THREE.PlaneGeometry(0.11, 0.11);
for (const [index, letter] of ["N", "E", "S", "W"].entries()) {
  const image = document.createElement("canvas");
  image.width = image.height = 96;
  const context = image.getContext("2d");
  context.font = "bold 84px monospace";
  context.textAlign = "center";
  context.textBaseline = "alphabetic";
  context.fillStyle = "white";
  context.fillText(letter, 48, 77);
  const label = new THREE.Mesh(cardinalGeometry, new THREE.MeshBasicMaterial({
    map: new THREE.CanvasTexture(image), color: 0xc92216,
    alphaTest: 0.35, side: THREE.DoubleSide, toneMapped: false
  }));
  const bearing = index * Math.PI / 2;
  label.position.set(Math.sin(bearing) * 1.10, 0.006, -Math.cos(bearing) * 1.10);
  // Lay the text on XZ with its positive-Y edge facing the center.
  label.rotation.set(-Math.PI / 2, 0, Math.PI - bearing);
  compass.add(label);
}
dome.add(compass);
dome.visible = false;

function footprintRadius(center) {
  const bounds = State.modelBounds;
  const enclosingBounds = Math.hypot(bounds.max.x - center.x, bounds.max.z - center.z);
  let radiusSquared = 0;
  const vertex = new THREE.Vector3();
  State.model.traverse(object => {
    const positions = object.geometry?.attributes.position;
    if (!positions || radiusSquared >= enclosingBounds ** 2) return;
    if (object.isInstancedMesh || object.isSkinnedMesh || object.morphTargetInfluences?.some(Boolean)) {
      radiusSquared = enclosingBounds ** 2;
      return;
    }
    for (let index = 0; index < positions.count; index++) {
      vertex.fromBufferAttribute(positions, index).applyMatrix4(object.matrixWorld);
      radiusSquared = Math.max(radiusSquared, (vertex.x - center.x) ** 2 + (vertex.z - center.z) ** 2);
    }
  });
  return Math.sqrt(radiusSquared);
}

export function showSunDome() {
  const bounds = State.modelBounds;
  if (!State.model || !bounds) return;
  bounds.getCenter(dome.position);
  const radius = 2 * Math.max(footprintRadius(dome.position), State.maxModelSize * 0.002);
  dome.position.y = bounds.min.y + radius * 0.001;
  dome.scale.setScalar(radius);
  scene.add(dome);
  dome.updateMatrixWorld(true);
  active = true;
  return new THREE.Sphere(dome.position.clone(), radius * 1.16)
    .union(bounds.getBoundingSphere(new THREE.Sphere()));
}

export function hideSunDome() {
  endDrag();
  active = false;
  dome.removeFromParent();
  canvas.classList.remove("sun-dome-rim");
  showHourLabel(null);
}

export function setSunDomePaths(referencePaths, dayPath) {
  showHourLabel(null);
  const allPaths = [...referencePaths, dayPath];
  daylightPoints = dayPath.map(sample => ({
    minute: sample.minute, point: sample.altitude >= 0 ? toSkyPoint(sample) : null
  }));
  wholeHours = daylightPoints.filter(({ minute, point }) => point && minute < 1440 && minute % 60 === 0);
  const translation = new THREE.Matrix4();
  hourDots.count = wholeHours.length;
  for (const [index, { point }] of wholeHours.entries()) {
    hourDots.setMatrixAt(index, translation.makeTranslation(point.x, point.y, point.z));
  }
  hourDots.instanceMatrix.needsUpdate = true;
  if (!daylightPoints.some(sample => sample.point) && drag?.target === "sun") endDrag();
  for (const [index, line] of paths.entries()) {
    const points = allPaths[index] ?? [];
    const segments = [];
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1], b = points[i];
      if (a.altitude >= 0 && b.altitude >= 0) segments.push(toSkyPoint(a), toSkyPoint(b));
    }
    line.visible = segments.length > 0;
    if (!line.visible) continue;
    line.geometry.dispose();
    line.geometry = new LineSegmentsGeometry().setPositions(segments.flatMap(point => point.toArray()));
  }
}

export function setSunDomePosition(position, north) {
  orientation = north;
  compass.rotation.y = -north * radians;
  sun.visible = position?.altitude >= 0;
  if (sun.visible) sun.position.copy(toSkyPoint(position));
}

export function renderSunDome(render) {
  dome.visible = active;
  try { render(); }
  finally { dome.visible = false; }
}

// Pick in screen space so the hairline keeps a usable hit area as the
// camera zooms, including when its base projects to a narrow ellipse.
function closestProjectedSegment(event, samples, matrix) {
  const rect = canvas.getBoundingClientRect();
  State.camera.updateMatrixWorld();
  let best = null;
  let previous = null;
  for (let i = 0; i < samples.length; i++) {
    const sample = samples[i];
    let current = null;
    if (sample.point) {
      projected.copy(sample.point).applyMatrix4(matrix).project(State.camera);
      if (projected.z >= -1 && projected.z <= 1) current = [
        rect.left + (projected.x + 1) * rect.width / 2,
        rect.top + (1 - projected.y) * rect.height / 2
      ];
    }
    if (previous && current) {
      const dx = current[0] - previous[0], dy = current[1] - previous[1];
      const segmentLengthSquared = dx * dx + dy * dy;
      const fraction = segmentLengthSquared ? THREE.MathUtils.clamp(
        ((event.clientX - previous[0]) * dx + (event.clientY - previous[1]) * dy) / segmentLengthSquared, 0, 1
      ) : 0;
      const distance = Math.hypot(event.clientX - previous[0] - fraction * dx,
        event.clientY - previous[1] - fraction * dy);
      if (!best || distance < best.distance)
        best = { distance, index: i, fraction };
    }
    previous = current;
  }
  return best;
}

const rimSamples = basePoints.map(point => ({ point }));

function closestRimPoint(event) {
  const segment = closestProjectedSegment(event, rimSamples, dome.matrixWorld);
  if (!segment) return null;
  const { distance, index, fraction } = segment;
  return { distance, bearing: THREE.MathUtils.lerp(ring[index - 1], ring[index], fraction) };
}

function hitsSun(event) {
  if (!sun.visible) return false;
  const rect = canvas.getBoundingClientRect();
  State.camera.updateMatrixWorld();
  projected.setFromMatrixPosition(sun.matrixWorld).project(State.camera);
  if (projected.z < -1 || projected.z > 1) return false;
  const x = rect.left + (projected.x + 1) * rect.width / 2;
  const y = rect.top + (1 - projected.y) * rect.height / 2;
  if (Math.hypot(event.clientX - x, event.clientY - y) <= (event.pointerType === "touch" ? 20 : 13))
    return true;
  setPointerRay(event);
  return raycaster.intersectObject(sun, false).length > 0;
}

function pickWholeHour(event) {
  const rect = canvas.getBoundingClientRect();
  State.camera.updateMatrixWorld();
  let closest = event.pointerType === "touch" ? 14 : 8;
  let hour = null;
  for (const { minute, point } of wholeHours) {
    projected.copy(point).applyMatrix4(compass.matrixWorld).project(State.camera);
    if (projected.z < -1 || projected.z > 1) continue;
    const x = rect.left + (projected.x + 1) * rect.width / 2;
    const y = rect.top + (1 - projected.y) * rect.height / 2;
    const distance = Math.hypot(event.clientX - x, event.clientY - y);
    if (distance >= closest) continue;
    closest = distance;
    hour = { minute, x, y };
  }
  return hour;
}

function showHourLabel(hour) {
  hourLabel.hidden = !hour;
  if (!hour) return;
  hourLabel.textContent = `${String(hour.minute / 60).padStart(2, "0")}:00`;
  const rightEdge = window.innerWidth - 68;
  hourLabel.style.left = `${Math.min(hour.x + 9, rightEdge)}px`;
  hourLabel.style.top = `${Math.max(3, hour.y - 23)}px`;
}

function setPointerRay(event) {
  const rect = canvas.getBoundingClientRect();
  pointer.set((event.clientX - rect.left) / rect.width * 2 - 1,
    1 - (event.clientY - rect.top) / rect.height * 2);
  raycaster.setFromCamera(pointer, State.camera);
}

function hitsRim(event, rim) {
  if (rim && rim.distance <= (event.pointerType === "touch" ? 16 : 9)) return true;
  setPointerRay(event);
  return raycaster.intersectObject(northArrow, false).length > 0;
}

function pointerBearing(event) {
  setPointerRay(event);
  plane.constant = -dome.position.y;
  if (Math.abs(raycaster.ray.direction.y) > 0.04 && raycaster.ray.intersectPlane(plane, hit)) {
    if (Math.hypot(hit.x - dome.position.x, hit.z - dome.position.z) > dome.scale.x * 0.05)
      return Math.atan2(hit.x - dome.position.x, dome.position.z - hit.z) / radians;
  }
  return closestRimPoint(event)?.bearing;
}

function endDrag() {
  if (!drag) return;
  const { pointerId } = drag;
  drag = null;
  if (canvas.hasPointerCapture(pointerId)) canvas.releasePointerCapture(pointerId);
  canvas.classList.remove("sun-dome-dragging");
}

export function isSunDomeDragging() {
  return Boolean(drag);
}

export function bindSunDome({ onNorth, onSunDragStart, onTime }) {
  canvas.addEventListener("pointerdown", event => {
    if (!active || drag || event.button !== 0 || State.navigationMode === "fly") return;
    const onSun = hitsSun(event);
    const hour = onSun ? null : pickWholeHour(event);
    const rim = onSun || hour !== null ? null : closestRimPoint(event);
    if (!onSun && hour === null && !hitsRim(event, rim)) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    showHourLabel(null);
    if (hour !== null) {
      onSunDragStart();
      onTime(hour.minute);
      return;
    }
    drag = {
      pointerId: event.pointerId,
      target: onSun ? "sun" : "north",
      offset: onSun ? 0 : orientation - (pointerBearing(event) ?? rim?.bearing ?? orientation)
    };
    if (onSun) onSunDragStart();
    ++State.cameraAnimation;
    canvas.setPointerCapture(event.pointerId);
    canvas.classList.add("sun-dome-dragging");
  }, true);
  canvas.addEventListener("pointermove", event => {
    if (event.pointerId !== drag?.pointerId) {
      if (active && !event.buttons && State.navigationMode === "orbit") {
        const hour = pickWholeHour(event);
        showHourLabel(event.pointerType === "mouse" ? hour : null);
        canvas.classList.toggle("sun-dome-rim",
          hitsSun(event) || hour !== null || hitsRim(event, closestRimPoint(event)));
      } else showHourLabel(null);
      return;
    }
    event.stopImmediatePropagation();
    if (drag.target === "sun") {
      const segment = closestProjectedSegment(event, daylightPoints, compass.matrixWorld);
      if (segment) {
        const { index, fraction } = segment;
        const minute = THREE.MathUtils.lerp(daylightPoints[index - 1].minute, daylightPoints[index].minute, fraction);
        onTime(Math.min(1439, Math.round(minute)));
      }
      return;
    }
    const bearing = pointerBearing(event);
    if (bearing !== undefined) onNorth(((bearing + drag.offset) % 360 + 360) % 360);
  }, true);
  canvas.addEventListener("pointerleave", () => {
    showHourLabel(null);
    canvas.classList.remove("sun-dome-rim");
  });
  canvas.addEventListener("wheel", () => showHourLabel(null), { passive: true });
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
    canvas.addEventListener(type, event => {
      if (event.pointerId === drag?.pointerId) endDrag();
    });
  }
  window.addEventListener("blur", endDrag);
}
