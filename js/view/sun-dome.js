import * as THREE from "three";
import { Line2NodeMaterial } from "three/webgpu";
import { LineSegmentsGeometry } from "three/addons/lines/LineSegmentsGeometry.js";
import { LineSegments2 } from "three/addons/lines/webgpu/LineSegments2.js";
import { State } from "../core/state.js";
import { renderer, scene } from "../core/scene.js";

const radians = Math.PI / 180;
const altitudeSteps = [15, 30, 45, 60, 75];
const baseHeight = 0.006;
const bearingBandRadius = 1.09;
const bearingLabelRadius = (1 + bearingBandRadius) / 2;
const bearingLabelGap = 0.016;
const diagramFont = getComputedStyle(document.documentElement).getPropertyValue("--mono").trim() || "monospace";
const ring = Array.from({ length: 129 }, (_, index) => index * 360 / 128);
const toSkyPoint = ({ azimuth, altitude }) => {
  const bearing = azimuth * radians;
  const elevation = altitude * radians;
  const horizontal = Math.cos(elevation);
  return new THREE.Vector3(Math.sin(bearing) * horizontal, Math.sin(elevation),
    -Math.cos(bearing) * horizontal);
};
const basePoints = ring.map(azimuth => toSkyPoint({ azimuth, altitude: 0 }).setY(baseHeight));
const dome = new THREE.Group();
const compass = new THREE.Group();
const guides = new THREE.Group();
const contrastMaterials = new Map();
let blackBackdrop = false;
const sun = new THREE.Mesh(new THREE.SphereGeometry(0.044, 16, 8),
  new THREE.MeshBasicMaterial({ color: 0xffb21a, toneMapped: false }));
const hourDots = new THREE.InstancedMesh(new THREE.SphereGeometry(0.009, 10, 6),
  new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false }), 24);
hourDots.count = 0;
hourDots.frustumCulled = false;
useDiagramContrast(hourDots.material, 0xffffff);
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

function useDiagramContrast(material, onBlack) {
  const normalColor = material.color.clone();
  const blackBackdropColor = new THREE.Color(onBlack);
  contrastMaterials.set(material, { normalColor, blackBackdropColor });
  if (blackBackdrop) material.color.copy(blackBackdropColor);
}

const grid = [];
const cardinalMeridians = [];
const baseGrid = [];
const bearingBand = [];
for (const altitude of altitudeSteps) {
  const circle = ring.map(azimuth => toSkyPoint({ azimuth, altitude }));
  appendSegments(grid, circle);
  appendSegments(baseGrid, circle.map(point => point.clone().setY(baseHeight)));
}
appendSegments(bearingBand, basePoints.map(point => point.clone().multiplyScalar(bearingBandRadius).setY(baseHeight)));
for (let azimuth = 0; azimuth < 360; azimuth += 30) {
  appendSegments(azimuth % 90 === 0 ? cardinalMeridians : grid, Array.from({ length: 31 }, (_, index) =>
    toSkyPoint({ azimuth, altitude: index * 3 })));
  const edge = toSkyPoint({ azimuth, altitude: 0 });
  // Keep the labels centered on the bearings without drawing through the digits.
  bearingBand.push(
    edge.clone().setY(baseHeight), edge.clone().multiplyScalar(bearingLabelRadius - bearingLabelGap).setY(baseHeight),
    edge.clone().multiplyScalar(bearingLabelRadius + bearingLabelGap).setY(baseHeight),
    edge.multiplyScalar(bearingBandRadius).setY(baseHeight)
  );
}
function wideLines(points, color, linewidth, onBlack = color) {
  const geometry = new LineSegmentsGeometry().setPositions(points.flatMap(point => point.toArray()));
  const material = new Line2NodeMaterial({ color, linewidth, toneMapped: false });
  useDiagramContrast(material, onBlack);
  return new LineSegments2(geometry, material);
}

const baseSegments = [];
appendSegments(baseSegments, basePoints);
guides.add(wideLines(baseSegments, 0x000000, 1.5, 0xffffff), wideLines(grid, 0xcacaca, 1.5, 0x707070),
  wideLines(baseGrid, 0xcacaca, 1, 0x707070), wideLines(bearingBand, 0x000000, 1, 0xffffff));

const baseCenter = new THREE.Vector3(0, baseHeight, 0);
const quadrant = (basePoints.length - 1) / 4;
const cardinalSpokes = [1, 2, 3].flatMap(index => [baseCenter, basePoints[index * quadrant]]);
const meridians = wideLines(cardinalMeridians, 0xcacaca, 1.5, 0x707070);
// In top view the four meridians project onto the spokes. Keep the spokes
// above the gray guides while still letting the model occlude either line.
meridians.material.depthWrite = false;
meridians.renderOrder = 1;
const eastSouthWestSpokes = wideLines(cardinalSpokes, 0x000000, 1.25, 0xffffff);
const northSpoke = wideLines([baseCenter, basePoints[0]], 0xc92216, 1.25);
eastSouthWestSpokes.renderOrder = northSpoke.renderOrder = 2;
guides.add(meridians, eastSouthWestSpokes, northSpoke);

const monthlyLines = wideLines([], 0x202020, 1, 0xffffff);
const solarHourLines = wideLines([], 0x888888, 0.9);
const activeLine = wideLines([], 0x000000, 1.5, 0xffffff);
guides.add(monthlyLines, solarHourLines);
compass.add(guides, activeLine, sun);

function diagramLabel(text, color, height, weight = 600) {
  const image = document.createElement("canvas");
  const context = image.getContext("2d");
  const font = `${weight} 44px ${diagramFont}`;
  context.font = font;
  image.width = Math.ceil(context.measureText(text).width) + 10;
  image.height = 58;
  context.font = font;
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillStyle = "white";
  context.fillText(text, image.width / 2, image.height / 2);
  const geometry = new THREE.PlaneGeometry(height * image.width / image.height, height);
  const label = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({
    map: new THREE.CanvasTexture(image), color, alphaTest: 0.4,
    toneMapped: false
  }));
  if (color !== 0xc92216) useDiagramContrast(label.material, 0xb0b0b0);
  guides.add(label);
  return label;
}

for (let azimuth = 0; azimuth < 360; azimuth += 30) {
  const label = diagramLabel(`${azimuth}°`, 0x515151, 0.041);
  label.position.copy(toSkyPoint({ azimuth: azimuth === 0 ? 5 : azimuth, altitude: 0 }))
    .multiplyScalar(bearingLabelRadius);
  label.position.y = baseHeight + 0.003;
  label.rotation.set(-Math.PI / 2, 0, Math.PI - azimuth * radians);
}
const east = new THREE.Vector3(1, 0, 0);
for (const altitude of altitudeSteps) {
  const label = diagramLabel(`${altitude}°`, 0x515151, 0.043);
  const normal = toSkyPoint({ azimuth: 0, altitude: altitude + 1.6 });
  const up = new THREE.Vector3().crossVectors(normal, east);
  label.position.copy(normal).multiplyScalar(1.008);
  label.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(east.clone().negate(), up.clone().negate(), normal));
  // The north scale is also read through the dome from the south.
  const reverseLabel = new THREE.Mesh(label.geometry, label.material);
  reverseLabel.position.copy(label.position);
  reverseLabel.quaternion.setFromRotationMatrix(
    new THREE.Matrix4().makeBasis(east, up.negate(), normal.clone().negate())
  );
  guides.add(reverseLabel);
}
const guideLabels = new Map();

function setGuideLabel(text, points, index, color, fromHorizon = false) {
  let label = guideLabels.get(text);
  if (!label) {
    label = diagramLabel(text, color, 0.043, fromHorizon ? 600 : 400);
    if (fromHorizon) label.geometry.translate(label.geometry.parameters.width / 2, 0, 0);
    guideLabels.set(text, label);
  }
  const point = points[index];
  const altitude = Math.min(point.altitude + (fromHorizon ? 0.45 : 0), 89.5);
  const normal = toSkyPoint({ azimuth: point.azimuth, altitude });
  const before = toSkyPoint(points[Math.max(0, index - 1)]);
  const after = toSkyPoint(points[Math.min(points.length - 1, index + 1)]);
  const tangent = after.sub(before).projectOnPlane(normal).normalize();
  const beyondGuideEnd = fromHorizon ? null : tangent.clone().multiplyScalar(index === 0 ? -1 : 1);
  const bearing = point.azimuth * radians;
  if (!fromHorizon && tangent.dot(new THREE.Vector3(-Math.cos(bearing), 0, -Math.sin(bearing))) < 0)
    tangent.negate();
  const up = new THREE.Vector3().crossVectors(normal, tangent);
  label.position.copy(normal).multiplyScalar(1.008).addScaledVector(up, fromHorizon ? 0.035 : 0.04);
  if (fromHorizon) {
    label.position.addScaledVector(tangent, 0.037);
  } else {
    label.position.addScaledVector(beyondGuideEnd, 0.058);
  }
  label.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(tangent, up, normal));
  label.visible = true;
}

function monthLabelStart(points) {
  const dusk = points.findLastIndex((point, index) => point.altitude > 0 && points[index + 1]?.altitude <= 0);
  if (dusk >= 0) {
    const above = points[dusk], below = points[dusk + 1];
    const fraction = above.altitude / (above.altitude - below.altitude);
    const change = ((below.azimuth - above.azimuth + 540) % 360) - 180;
    const horizon = { azimuth: above.azimuth + fraction * change, altitude: 0 };
    const inside = points[dusk - 1]?.altitude > 0 ? points[dusk - 1] : above;
    return [horizon, inside];
  }
  // The idealized equinox may end exactly at the horizon. For polar day,
  // use the end of the guide, where midnight is closest to the base plane.
  const end = points.at(-1), inside = points.at(-2);
  return end?.altitude >= 0 && inside?.altitude > 0 ? [end, inside] : null;
}

function appendDaylightSegments(target, points, dashed = false) {
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1], b = points[i];
    if (a.altitude >= 0 && b.altitude >= 0 && (!dashed || (i - 1) % 4 < 2)) {
      target.push(toSkyPoint(a), toSkyPoint(b));
    }
  }
}

function setLineSegments(line, segments) {
  line.visible = segments.length > 0;
  if (!line.visible) return;
  line.geometry.dispose();
  line.geometry = new LineSegmentsGeometry().setPositions(segments.flatMap(point => point.toArray()));
}

const arrowGeometry = new THREE.BufferGeometry();
const arrowHalfWidth = 0.025;
// Follow the two rendered ring segments on either side of the north vertex.
const arrowBaseZ = THREE.MathUtils.lerp(basePoints[0].z, basePoints[1].z, arrowHalfWidth / basePoints[1].x);
arrowGeometry.setAttribute("position", new THREE.Float32BufferAttribute([
  0, baseHeight, -bearingBandRadius, -arrowHalfWidth, baseHeight, arrowBaseZ, 0, baseHeight, -1,
  0, baseHeight, -bearingBandRadius, 0, baseHeight, -1, arrowHalfWidth, baseHeight, arrowBaseZ
], 3));
const northArrow = new THREE.Mesh(arrowGeometry, new THREE.MeshBasicMaterial({
  color: 0xf5220b, side: THREE.DoubleSide, toneMapped: false,
  polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1
}));
guides.add(northArrow, hourDots);
for (const [index, letter] of ["N", "E", "S", "W"].entries()) {
  const label = diagramLabel(letter, 0xc92216, 0.11, 700);
  const bearing = index * Math.PI / 2;
  label.position.set(Math.sin(bearing) * 1.16, baseHeight, -Math.cos(bearing) * 1.16);
  // Lay the text on XZ with its positive-Y edge facing the center.
  label.rotation.set(-Math.PI / 2, 0, Math.PI - bearing);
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
  dome.position.y = State.groundLevel + radius * 0.001;
  dome.scale.setScalar(radius);
  scene.add(dome);
  dome.updateMatrixWorld(true);
  active = true;
  return new THREE.Sphere(dome.position.clone(), radius * 1.22)
    .union(bounds.getBoundingSphere(new THREE.Sphere()));
}

window.addEventListener("dropview:ground-level-changed", () => {
  if (!active) return;
  dome.position.y = State.groundLevel + dome.scale.x * 0.001;
  dome.updateMatrixWorld(true);
});

export function hideSunDome() {
  endDrag();
  active = false;
  dome.removeFromParent();
  canvas.classList.remove("sun-dome-rim");
  showHourLabel(null);
}

export function setSunDomeGuidesVisible(visible) {
  guides.visible = visible;
  if (!visible) {
    if (drag?.target === "north") endDrag();
    showHourLabel(null);
    canvas.classList.remove("sun-dome-rim");
  }
}

export function setSunDomePaths(diagram, selectedDay, dayPath, activePath) {
  showHourLabel(null);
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
  for (const label of guideLabels.values()) label.visible = false;
  const monthlySegments = [], hourSegments = [], activeSegments = [];
  for (const month of diagram?.months ?? []) {
    const points = month.dates.includes(selectedDay) ? activePath : month.points;
    if (points === month.points) appendDaylightSegments(monthlySegments, points);
    const start = monthLabelStart(points);
    if (start) setGuideLabel(month.label, start, 0, 0x262626, true);
  }
  for (const { hour, points } of diagram?.hours ?? []) {
    appendDaylightSegments(hourSegments, points, true);
    const daylight = points.filter(point => point.altitude >= 0);
    if (hour % 2 !== 0 || daylight.length < 5) continue;
    setGuideLabel(`${hour}h`, daylight,
      diagram.southern ? 0 : daylight.length - 1, 0x515151);
  }
  appendDaylightSegments(activeSegments, activePath);
  setLineSegments(monthlyLines, monthlySegments);
  setLineSegments(solarHourLines, hourSegments);
  setLineSegments(activeLine, activeSegments);
}

export function setSunDomePosition(position, north) {
  orientation = north;
  compass.rotation.y = -north * radians;
  sun.visible = position?.altitude >= 0;
  if (sun.visible) sun.position.copy(toSkyPoint(position));
}

export function renderSunDome(render) {
  if (active) {
    const onBlack = State.currentMode === "renaissance" && scene.background?.isColor &&
      scene.background.getHex() === 0;
    if (onBlack !== blackBackdrop) {
      blackBackdrop = onBlack;
      for (const [material, { normalColor, blackBackdropColor }] of contrastMaterials) {
        material.color.copy(onBlack ? blackBackdropColor : normalColor);
      }
    }
  }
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
  plane.constant = -(dome.position.y + baseHeight * dome.scale.y);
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
    if (!onSun && !guides.visible) return;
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
        const hour = guides.visible ? pickWholeHour(event) : null;
        showHourLabel(event.pointerType === "mouse" ? hour : null);
        canvas.classList.toggle("sun-dome-rim",
          hitsSun(event) || hour !== null || (guides.visible && hitsRim(event, closestRimPoint(event))));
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
