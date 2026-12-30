// Public standalone material editor. The opened GLB is never overwritten; download is
// a copy with material records patched into the original binary container.
import { groundClippingGroup } from "../view/ground-level.js";
import * as THREE from "three";
import { State } from "../core/state.js";
import { renderer, scene, sun } from "../core/scene.js";
import { invalidateShadow } from "../core/shadow-update.js";
import { setViewMode } from "../view/view-modes.js";
import { firstVisibleRaycastHit } from "../view/raycast-hit-filter.js";
import { patchGlbMaterials } from "../model/glb-material-patch.js";
import { deduplicateMeterUvs, makeMeterUvs } from "../model/meter-uv.js";
import {
  disposeOwnedResources,
  disposeTextureResources
} from "../model/model-resource-disposal.js";
import {
  detectSupportedImageFileMime,
  detectSupportedImageMime,
  readSupportedImage
} from "../model/image-format.js";
import {
  captureWorkbenchOperation,
  isWorkbenchOperationCurrent
} from "./workbench-operation.js";
import { disposeUnusedWorkbenchEdit } from "./workbench-resource-lifecycle.js";
import { readSourceMaterialMaps, sourceMapSettings } from "./workbench-source-maps.js";
import { createWorkbenchSpherePreview } from "./workbench-sphere-preview.js";
import { getMaterialWorkbenchAccess } from "../model/material-workbench-policy.js";
import { createWaterPreview, mountSurfacePreview, renderWaterPreview } from "../view/workbench-water.js";
import { createGrassPreview, grassTileSize, MAX_GRASS_DENSITY } from "../view/workbench-grass.js";
import { createGrassShadows } from "../view/grass-shadows.js";
import { findSavedWaterSurface, waterSurfaceRecord } from "../model/water-surface.js";
import { setStatus } from "./status.js";
import { CLEAR_GLASS, glassProfileExtras } from "../model/clear-glass-profile.js";
import { MAP_TYPES, classifyMap, normalMapAlternatives, preparedMapImages } from "./workbench-map-types.js";

const variantName = "Maxon / Redshift PBR";
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const edits = new Map();
const baselineMaterials = new Map();
const baselineGeometries = new Map();
let gltf = null;
let sourceFile = null;
let selectedIndex = null;
let selectedObject = null;
let selectedFace = null;
let waterPreview = null;
let grassPreviews = new Map();
let grassShadows = null;
const grassShadowCenter = new THREE.Vector3();
const grassDefaults = { density: 1, width: 100, height: 6 };
let packageImages = {};
let unassignedMaps = [];
let sourceMaps = null;
let selectionGeneration = 0;
let loadingMaps = false;
let mapLoadFailed = false;
let lastAction = null;
let busy = false;
let fileAcceptGeneration = 0;
let spherePreviewGeneration = 0;

const stylesheet = document.createElement("link");
stylesheet.rel = "stylesheet";
stylesheet.href = new URL(
  "../../css/material-workbench.css?v=2.0-workbench-export-2",
  import.meta.url
).href;
document.head.append(stylesheet);

const panel = document.createElement("section");
panel.id = "materialWorkbench";
panel.hidden = true;
panel.setAttribute("aria-label", "Material Workbench");
panel.innerHTML = `<div class="workbench-header">
    <span>MATERIAL WORKBENCH</span>
    <button id="workbenchClose" class="workbench-close" type="button" aria-label="Close Material Workbench">X</button>
  </div>
  <div class="workbench-body">
    <p id="workbenchLockMessage" class="workbench-lock-message" hidden>THIS MODEL IS VIEW-ONLY · ASK THE MODEL OWNER FOR AN EDITABLE GLB TO USE MATERIAL WORKBENCH</p>
    <div id="workbenchEditor" class="workbench-editor">
    <div class="workbench-selection">
      <div class="workbench-field-label">SELECTED MATERIAL</div>
      <div id="workbenchMaterial" class="workbench-selected">—</div>
    </div>
    <button id="workbenchSuggestWater" type="button" hidden>USE UPWARD WATER FACE</button>
    <div id="workbenchStatus" role="status"></div>
    <div class="workbench-preview-stage">
      <div id="workbenchSpherePreview" class="workbench-sphere-preview" role="group" aria-label="Material preview">
        <canvas width="88" height="88" hidden tabindex="0" role="img" aria-label="Material preview: drag or use arrow keys to rotate"></canvas>
      </div>
    </div>
    <div class="workbench-map-row">
      <div class="workbench-map-upload">
        <div class="workbench-map-heading">
          <span>DROP MAPS</span>
          <button id="workbenchClearMaps" type="button" disabled>CLEAR MAPS</button>
        </div>
        <div class="workbench-file">
          <input id="workbenchFiles" aria-label="Material maps" type="file" accept=".jpg,.jpeg,.png,image/jpeg,image/png" multiple>
          <div id="workbenchMaps" class="workbench-maps"></div>
          <button id="workbenchAddMaps" type="button">DROP TEXTURE MAPS OR CHOOSE FILES</button>
        </div>
      </div>
    </div>
    <div class="workbench-type-color-row">
      <label class="workbench-type-label"><span>TYPE</span><select id="workbenchType">
        <option value="surface">SURFACE</option><option value="metal">POLISHED METAL</option>
        <option value="lacquered">LACQUERED</option><option value="glass">GLASS</option>
        <option value="water">WATER</option>
        <option value="grass">GRASS</option>
      </select></label>
      <label class="workbench-color-label"><span>COLOR</span><input id="workbenchColor" type="color" value="#ffffff" aria-label="Material color"></label>
    </div>
    <section class="workbench-texture-settings" aria-labelledby="workbenchTextureTitle">
    <h3 id="workbenchTextureTitle" class="workbench-field-label">TEXTURE SETTINGS</h3>
    <div id="workbenchGrassControls" hidden>
      <label>DENSITY <input id="workbenchGrassDensity" type="range" min="0" max="${MAX_GRASS_DENSITY}" step="0.05" value="${grassDefaults.density}"><output>${grassDefaults.density}×</output></label>
      <label>WIDTH <input id="workbenchGrassWidth" type="range" min="25" max="200" step="5" value="100"><output>100%</output></label>
      <label>HEIGHT <input id="workbenchGrassHeight" type="range" min="1" max="18" step="1" value="6"><output>6 cm</output></label>
    </div>
    <label>ROUGHNESS <input id="workbenchRoughness" type="range" min="0.02" max="1" step="0.01" value="0.75"><output id="workbenchRoughnessValue">0.75</output></label>
    <label id="workbenchGlassTransparencyRow" hidden>TRANSPARENCY <input id="workbenchGlassTransparency" type="range" min="0.05" max="1" step="0.01" value="0.98"><output id="workbenchGlassTransparencyValue">98%</output></label>
    <label>TEXTURE SIZE <input id="workbenchTileMetres" type="range" min="0.1" max="20" step="0.1" value="2"><output id="workbenchTileMetresValue">2.0 m</output></label>
    <label>ROTATION <input id="workbenchRotation" type="range" min="-180" max="180" step="1" value="0"><output id="workbenchRotationValue">0°</output></label>
    <label>SHIFT X <input id="workbenchOffsetX" type="range" min="-1" max="1" step="0.01" value="0"><output id="workbenchOffsetXValue" for="workbenchOffsetX">0 m</output></label>
    <label>SHIFT Y <input id="workbenchOffsetY" type="range" min="-1" max="1" step="0.01" value="0"><output id="workbenchOffsetYValue" for="workbenchOffsetY">0 m</output></label>
    </section>
    <div class="workbench-actions"><button id="workbenchApply" type="button">APPLY</button>
      <button id="workbenchUndo" type="button" disabled>UNDO</button>
      <button id="workbenchReset" type="button" disabled>RESET</button></div>
    </div>
  </div>`;
document.body.append(panel);
const $ = id => panel.querySelector(`#${id}`);
const grassControls = {
  density: $("workbenchGrassDensity"), width: $("workbenchGrassWidth"), height: $("workbenchGrassHeight")
};
const spherePreview = createWorkbenchSpherePreview($("workbenchSpherePreview"));
const status = message => {
  $("workbenchStatus").textContent = message;
};
const controls = [
  "workbenchRoughness",
  "workbenchGlassTransparency",
  "workbenchTileMetres",
  "workbenchRotation",
  "workbenchOffsetX",
  "workbenchOffsetY"
];
const textureControls = [
  "workbenchTileMetres",
  "workbenchRotation",
  "workbenchOffsetX",
  "workbenchOffsetY"
];
const entry = document.querySelector("#materialWorkbenchEntry");
const aboutMenu = document.querySelector("#aboutMenu");

function currentAccess() {
  return getMaterialWorkbenchAccess({
    policy: State.materialWorkbenchPolicy,
    sourceKind: State.currentFileSourceKind
  });
}

function updateWorkbenchAccess() {
  const access = currentAccess();
  if (entry) entry.hidden = !access.visible;
  aboutMenu?.classList.toggle("has-workbench-entry", access.visible);
  const locked = Boolean(State.model) && !access.canEdit;
  $("workbenchLockMessage").hidden = !locked;
  $("workbenchEditor").hidden = locked;
  spherePreview.setVisible(Boolean(panel.open) && !locked && !isSurfacePreviewType());
  updateButtons();
  return access;
}

function setWorkbenchOpen(open) {
  panel.open = open;
  panel.hidden = !open;
  entry?.setAttribute("aria-pressed", String(open));
  showValues();
}

function toggleWorkbench() {
  const access = updateWorkbenchAccess();
  if (!access.visible) return;
  setWorkbenchOpen(panel.hidden);
}

function closeWorkbench() {
  setWorkbenchOpen(false);
}

entry?.addEventListener("click", toggleWorkbench);

function updateButtons() {
  const access = currentAccess();
  const waterName = gltf?.parser.json.materials?.[selectedIndex]?.name;
  $("workbenchSuggestWater").hidden = !/^water/i.test(waterName ?? "") || selectedFace === null;
  $("workbenchSuggestWater").disabled = busy || !access.canEdit;
  $("workbenchReset").textContent = hasSelectedWater() ? "REMOVE WATER" : hasSelectedGrass() ? "REMOVE GRASS" : "RESET";
  $("workbenchApply").disabled = selectedIndex === null || busy ||
    (!isSurfacePreviewType() && (loadingMaps || mapLoadFailed)) || !access.canEdit;
  $("workbenchUndo").disabled = !lastAction || busy || !access.canEdit;
  $("workbenchReset").disabled =
    selectedIndex === null || (!hasSelectedWater() && !hasSelectedGrass() && !edits.has(selectedIndex)) || busy || !access.canEdit;
  const mapsDisabled = busy || loadingMaps || !access.canEdit ||
    !["surface", "lacquered"].includes($("workbenchType").value);
  $("workbenchFiles").disabled = mapsDisabled;
  $("workbenchAddMaps").disabled = mapsDisabled;
  $("workbenchClearMaps").disabled = mapsDisabled ||
    !(Object.values(packageImages).some(Boolean) || unassignedMaps.length);
  for (const control of $("workbenchMaps").querySelectorAll("select, button"))
    control.disabled = mapsDisabled;
  window.dispatchEvent(new Event("dropview:workbench-changed"));
}

export function canSaveWorkbenchGlb() {
  return Boolean(sourceFile && (edits.size || waterPreview || originalWaterSurface() !== undefined) && !busy && currentAccess().canSave);
}

function originalWaterSurface() {
  return gltf?.parser.json.asset.extras?.dropView?.waterSurface;
}

function restoreWaterSurface(record) {
  if (!record) return;
  try {
    const match = findSavedWaterSurface(State.model, record, State.maxModelSize);
    if (!match) throw new Error("saved plane no longer matches the model");
    if (waterPreview?.source === match.object && waterPreview.faces.has(match.face)) return;
    const preview = createWaterPreview(match.object, match.face, State.maxModelSize);
    waterPreview?.dispose();
    waterPreview = preview;
    invalidateShadow(sun.shadow);
  } catch (error) {
    const message = "SAVED WATER SURFACE NOT FOUND · SELECT THE FACE AGAIN";
    status(message);
    setStatus(message);
    console.warn(message, error);
  }
}

export function isWorkbenchBusy() {
  return busy;
}

export function renderWorkbenchSurfaces() {
  if ((!waterPreview && !grassPreviews.size) || State.currentMode !== "original" ||
      State.pathTracerActive || State.sectionEnabled) return false;
  const unmountGrass = [];
  const grassCasters = [];
  try {
    for (const preview of grassPreviews.values()) for (const entry of preview.meshes) {
      if (entry.source === waterPreview?.source) continue;
      const unmount = mountSurfacePreview(entry, scene, State.camera, groundClippingGroup);
      if (unmount) {
        unmountGrass.push(unmount);
        entry.updateNear(State.camera.position, grassCasters);
      }
    }
    if (grassPreviews.size) {
      grassShadows.windTime.value = performance.now() * .001;
      const focus = grassShadows.focus.value.copy(State.camera.position);
      grassShadowCenter.set(
        (Math.floor(focus.x / grassTileSize) + .5) * grassTileSize,
        (Math.floor(focus.y / grassTileSize) + .5) * grassTileSize,
        (Math.floor(focus.z / grassTileSize) + .5) * grassTileSize
      );
      grassShadows.render(renderer, sun, groundClippingGroup, grassShadowCenter, grassCasters);
    }
    if (waterPreview && renderWaterPreview(waterPreview, renderer, scene, State.camera, groundClippingGroup))
      return true;
    if (!unmountGrass.length) return false;
    renderer.render(scene, State.camera);
    return true;
  } finally {
    for (const unmount of unmountGrass) unmount();
  }
}

function hasSelectedWater() {
  return Boolean(waterPreview?.source === selectedObject && waterPreview?.faces.has(selectedFace));
}

function hasSelectedGrass() {
  return grassPreviews.has(selectedIndex);
}

function isSurfacePreviewType() {
  return ["water", "grass"].includes($("workbenchType").value);
}

function updateModeControls() {
  const glass = $("workbenchType").value === "glass";
  const surfacePreview = isSurfacePreviewType();
  const grass = $("workbenchType").value === "grass";
  $("workbenchTextureTitle").textContent = grass ? "GRASS SETTINGS" : "TEXTURE SETTINGS";
  $("workbenchGrassControls").hidden = !grass;
  for (const id of controls) $(id).closest("label").hidden = grass;
  const usesMaps =
    $("workbenchType").value === "surface" || $("workbenchType").value === "lacquered";
  $("workbenchGlassTransparencyRow").hidden = !glass;
  $("workbenchGlassTransparency").disabled = !glass;
  $("workbenchFiles").disabled = !usesMaps;
  $("workbenchColor").disabled = surfacePreview;
  $("workbenchRoughness").disabled = surfacePreview;
  for (const id of textureControls) $(id).disabled = !usesMaps;
}

function selectedGlassMaterial(index = selectedIndex, sourceGltf = gltf) {
  if (index === null || !sourceGltf) return false;
  const material = sourceGltf.parser.json.materials?.[index];
  return (
    Number(material?.extensions?.KHR_materials_transmission?.transmissionFactor) > 0
  );
}

function materialIndexFor(object) {
  const association = gltf?.parser?.associations?.get(object);
  const primitive =
    gltf?.parser?.json?.meshes?.[association?.meshes]?.primitives?.[
      association?.primitives
    ];
  if (!primitive) return null;
  const variants = gltf.parser.json.extensions?.KHR_materials_variants?.variants;
  const variantIndex = variants?.findIndex(item => item.name === variantName) ?? -1;
  const mapping = primitive.extensions?.KHR_materials_variants?.mappings?.find(item =>
    item.variants?.includes(variantIndex)
  );
  return Number.isInteger(mapping?.material) ? mapping.material : primitive.material;
}

function materialTargets(index) {
  const json = gltf.parser.json;
  const targets = new Set([index]);
  for (const mesh of json.meshes || [])
    for (const primitive of mesh.primitives || []) {
      if (
        primitive.material === index ||
        primitive.extensions?.KHR_materials_variants?.mappings?.some(
          item => item.material === index
        )
      )
        targets.add(primitive.material);
    }
  return [...targets].filter(Number.isInteger);
}

function materialObjects(index) {
  const objects = [];
  State.model?.traverse(object => {
    if (object.isMesh && materialIndexFor(object) === index) objects.push(object);
  });
  return objects;
}

function captureMaterial(index) {
  return {
    index,
    objects: materialObjects(index).map(object => ({
      object,
      material: object.material,
      geometry: object.geometry,
      originalMaterial: State.originalMaterials.get(object.uuid)
    })),
    edit: edits.get(index)
  };
}

function restoreSurfacePreviews(snapshot) {
  if ("waterBefore" in snapshot) waterPreview = snapshot.waterBefore;
  if ("grassBefore" in snapshot) grassPreviews = snapshot.grassBefore;
}

function setGrassPreview(index, preview) {
  grassPreviews = new Map(grassPreviews);
  if (preview) grassPreviews.set(index, preview);
  else grassPreviews.delete(index);
}

function disposeUnusedGrass(previous) {
  for (const [index, preview] of previous ?? []) {
    if (preview !== grassPreviews.get(index) && preview !== lastAction?.grassBefore?.get(index))
      preview.dispose();
  }
}

function restoreMaterial(snapshot) {
  restoreSurfacePreviews(snapshot);
  for (const { object, material, geometry, originalMaterial } of snapshot.objects) {
    object.material = material;
    object.geometry = geometry;
    if (originalMaterial) State.originalMaterials.set(object.uuid, originalMaterial);
    else State.originalMaterials.delete(object.uuid);
  }
  if (snapshot.edit) edits.set(snapshot.index, snapshot.edit);
  else edits.delete(snapshot.index);
  setViewMode("original");
  updateButtons();
}

function createWorkbenchResources() {
  return { textures: new Set(), materials: new Set(), geometries: new Set() };
}

function disposeEditResourcesIfUnused(edit) {
  disposeUnusedWorkbenchEdit(edit, edits.values(), lastAction?.edit);
}

function disposeSnapshotResourcesIfUnused(snapshot) {
  disposeEditResourcesIfUnused(snapshot?.edit);
  if (snapshot?.waterBefore && snapshot.waterBefore !== waterPreview &&
      snapshot.waterBefore !== lastAction?.waterBefore)
    snapshot.waterBefore.dispose();
  disposeUnusedGrass(snapshot?.grassBefore);
}

async function select(object, { loadSourceMaps = true, face = object === selectedObject ? selectedFace : null } = {}) {
  if (busy) return;
  const index = materialIndexFor(object);
  if (!Number.isInteger(index)) return;
  const generation = ++selectionGeneration;
  ++fileAcceptGeneration;
  loadingMaps = true;
  mapLoadFailed = false;
  sourceMaps = null;
  packageImages = {};
  unassignedMaps = [];
  clearSpherePreview();
  selectedIndex = index;
  selectedObject = object;
  selectedFace = face;
  const name = gltf.parser.json.materials[index]?.name || `MATERIAL ${index}`;
  $("workbenchMaterial").textContent = `${name} · #${index}`;
  const saved = edits.get(index);
  if (saved) {
    for (const [id, value] of Object.entries(saved.inputs)) {
      if ($(id)) $(id).value = value;
    }
    sourceMaps = saved.inputs.workbenchSourceMaps
      ? JSON.parse(saved.inputs.workbenchSourceMaps) : null;
    // Keep the staging area independent from the last applied edit: choosing
    // another file must not silently alter what GLB export would save.
    packageImages = { ...saved.images };
  } else {
    $("workbenchType").value = selectedGlassMaterial(index) ? "glass" : "surface";
    $("workbenchRoughness").value = "0.75";
    $("workbenchGlassTransparency").value = "0.98";
    $("workbenchTileMetres").value = "2";
    $("workbenchRotation").value = "0";
    $("workbenchOffsetX").value = "0";
    $("workbenchOffsetY").value = "0";
    const original = baselineMaterials.get(object.uuid);
    const material = Array.isArray(original) ? original[0] : original;
    if (selectedGlassMaterial(index)) {
      const authored = gltf.parser.json.materials[index];
      $("workbenchRoughness").value = String(
        authored.pbrMetallicRoughness?.roughnessFactor ?? 0.03
      );
      $("workbenchGlassTransparency").value = String(
        authored.extensions.KHR_materials_transmission.transmissionFactor
      );
    }
    $("workbenchRoughness").value = String(material?.roughness ?? 0.75);
    $("workbenchColor").value = material?.color
      ? `#${material.color.getHexString(THREE.SRGBColorSpace)}`
      : "#ffffff";
  }
  if (hasSelectedWater()) $("workbenchType").value = "water";
  if (hasSelectedGrass() && !hasSelectedWater()) $("workbenchType").value = "grass";
  const savedGrass = grassPreviews.get(index)?.settings ?? grassDefaults;
  for (const [key, input] of Object.entries(grassControls)) input.value = savedGrass[key];
  showMaps();
  showValues();
  updateModeControls();
  updateButtons();
  status("");
  try {
    if (loadSourceMaps && !saved && !selectedGlassMaterial(index)) {
      const result = await readSourceMaterialMaps(gltf.parser, index);
      if (generation !== selectionGeneration) return;
      packageImages = result.images;
      sourceMaps = result.settings;
    }
    if (generation !== selectionGeneration) return;
    showMaps();
    void refreshSpherePreview();
    showValues();
  } catch (error) {
    if (generation === selectionGeneration) {
      mapLoadFailed = true;
      status(`COULD NOT LOAD ORIGINAL MAPS: ${error.message}`);
      console.error("Original material maps unavailable", error);
    }
  } finally {
    if (generation === selectionGeneration) {
      loadingMaps = false;
      updateButtons();
    }
  }
}

function onCanvasClick(event) {
  if (
    busy ||
    !panel.open ||
    !State.model ||
    !gltf ||
    State.pathTracerActive ||
    !currentAccess().canEdit
  )
    return;
  const rect = renderer.domElement.getBoundingClientRect();
  pointer.set(
    ((event.clientX - rect.left) / rect.width) * 2 - 1,
    (-(event.clientY - rect.top) / rect.height) * 2 + 1
  );
  raycaster.setFromCamera(pointer, State.camera);
  const hit = firstVisibleRaycastHit(
    raycaster.intersectObject(State.model, true).filter(item => item.object.isMesh),
    {
      model: State.model,
      sectionEnabled: State.sectionEnabled,
      sectionPlane: State.sectionPlane,
      groundLevel: State.groundLevel
    }
  );
  if (hit) select(hit.object, { face: hit.faceIndex });
}

function showMaps() {
  const list = $("workbenchMaps");
  list.replaceChildren();
  const rows = MAP_TYPES.filter(([kind]) => packageImages[kind])
    .map(([kind]) => ({ kind, file: packageImages[kind] }));
  if (packageImages.emissive) rows.push({ kind: "emissive", file: packageImages.emissive });
  rows.push(...unassignedMaps.map(file => ({ kind: "", file })));
  for (const { kind, file } of rows) {
    const row = document.createElement("div");
    row.className = "workbench-map-item";
    const select = document.createElement("select");
    select.setAttribute("aria-label", `Map type for ${file.name}`);
    select.add(new Option("CHOOSE MAP TYPE", ""));
    for (const [value, label] of MAP_TYPES) select.add(new Option(label, value));
    if (kind === "emissive") select.add(new Option("EMISSIVE", "emissive"));
    select.value = kind;
    select.addEventListener("change", () => {
      if (busy || loadingMaps) return;
      if (kind) {
        delete packageImages[kind];
        discardSourceMapSettings(kind);
      } else unassignedMaps = unassignedMaps.filter(item => item !== file);
      if (select.value) assignMap(select.value, file, true);
      else unassignedMaps.push(file);
      showMaps();
      status(unassignedMaps.length ? "CHOOSE A MAP TYPE FOR UNASSIGNED FILES" : "");
      void refreshSpherePreview();
    });
    const name = document.createElement("span");
    name.textContent = file.name;
    name.title = file.name;
    row.append(select, name);
    list.append(row);
  }
  $("workbenchAddMaps").textContent = rows.length ? "ADD MAPS" : "DROP TEXTURE MAPS OR CHOOSE FILES";
  updateButtons();
}

function discardSourceMapSettings(kind) {
  if (!sourceMaps) return;
  sourceMaps = { ...sourceMaps };
  const slot = kind === "arm" || kind === "metalness" ? "roughness"
    : kind === "normalDx" ? "normal" : kind;
  delete sourceMaps[slot];
  if (kind === "arm") delete sourceMaps.uploadedArm;
}

function assignMap(kind, file, preserveDisplaced = false) {
  for (const alternative of normalMapAlternatives(kind)) {
    if (preserveDisplaced && packageImages[alternative] && packageImages[alternative] !== file)
      unassignedMaps.push(packageImages[alternative]);
    delete packageImages[alternative];
  }
  packageImages[kind] = file;
  discardSourceMapSettings(kind);
  if (kind === "arm" && sourceMaps) sourceMaps.uploadedArm = true;
}

function clearSpherePreview() {
  ++spherePreviewGeneration;
  spherePreview.clear();
}

async function refreshSpherePreview() {
  const generation = ++spherePreviewGeneration;
  const images = { ...packageImages };
  if (!Object.values(images).some(Boolean)) {
    spherePreview.clear();
    return;
  }
  const metalness = sourceMaps?.metalness ?? (images.arm || images.metalness ? 1 : 0);
  let textures = [];
  try {
    const packed = await packedRoughnessImage(images, metalness);
    const prepared = await preparedMapImages(images, { armOcclusion: !sourceMaps || sourceMaps.uploadedArm });
    textures = await previewImages(prepared, packed);
    if (generation !== spherePreviewGeneration) {
      disposeTextureResources(textures);
      return;
    }
    spherePreview.show({
      colorMap: textures[0], roughMap: textures[1],
      normalMap: textures[2], aoMap: textures[3], emissiveMap: textures[4], metalness
    });
    textures = [];
  } catch (error) {
    disposeTextureResources(textures);
    if (generation !== spherePreviewGeneration) return;
    clearSpherePreview();
    console.warn("Workbench map sphere preview unavailable", error);
  }
}

const grassUnits = { density: "×", width: "%", height: " cm" };

function showValues() {
  spherePreview.setVisible(Boolean(panel.open) && !$("workbenchEditor").hidden && !isSurfacePreviewType());
  for (const [key, input] of Object.entries(grassControls)) {
    const text = `${input.value}${grassUnits[key]}`;
    input.nextElementSibling.textContent = text;
    input.setAttribute("aria-valuetext", text);
  }
  $("workbenchRoughnessValue").textContent = Number(
    $("workbenchRoughness").value
  ).toFixed(2);
  $("workbenchGlassTransparencyValue").textContent =
    `${Math.round(Number($("workbenchGlassTransparency").value) * 100)}%`;
  $("workbenchTileMetresValue").textContent =
    `${Number($("workbenchTileMetres").value).toFixed(1)} m`;
  $("workbenchRotationValue").textContent = `${$("workbenchRotation").value}°`;
  // Offsets are stored as UV fractions of a tile; show their physical distance.
  const tileMetres = Number($("workbenchTileMetres").value);
  for (const axis of ["X", "Y"]) {
    const input = $(`workbenchOffset${axis}`);
    const metres = Number((Number(input.value) * tileMetres).toFixed(3));
    const text = `${metres} m`;
    $(`workbenchOffset${axis}Value`).textContent = text;
    input.setAttribute("aria-valuetext", text);
  }
  spherePreview.setValues({
    type: $("workbenchType").value,
    color: $("workbenchColor").value,
    roughness: Number($("workbenchRoughness").value),
    transparency: Number($("workbenchGlassTransparency").value),
    tileMetres,
    rotation: Number($("workbenchRotation").value),
    offsetX: Number($("workbenchOffsetX").value),
    offsetY: Number($("workbenchOffsetY").value),
    sourceMaps
  });
}

function imageBitmap(file) {
  return createImageBitmap(file);
}

async function packedRoughnessImage(images, metalness) {
  const source = images.arm || images.roughness || images.metalness;
  if (!source) return null;
  const bitmap = await imageBitmap(source);
  let canvas;
  let context;
  let pixels;
  try {
    canvas = document.createElement("canvas");
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    context = canvas.getContext("2d", { willReadFrequently: true });
    if (!context) throw new Error("Texture canvas is not available.");
    context.drawImage(bitmap, 0, 0);
    pixels = context.getImageData(0, 0, canvas.width, canvas.height);
  } finally {
    bitmap.close();
  }
  let metalPixels = null;
  if (images.metalness && images.metalness !== source) {
    const metalBitmap = await imageBitmap(images.metalness);
    try {
      const other = document.createElement("canvas");
      other.width = canvas.width;
      other.height = canvas.height;
      const otherContext = other.getContext("2d", { willReadFrequently: true });
      if (!otherContext) throw new Error("Texture canvas is not available.");
      otherContext.drawImage(metalBitmap, 0, 0, canvas.width, canvas.height);
      metalPixels = otherContext.getImageData(0, 0, canvas.width, canvas.height).data;
    } finally {
      metalBitmap.close();
    }
  }
  for (let i = 0; i < pixels.data.length; i += 4) {
    const rough = images.arm
      ? pixels.data[i + 1]
      : images.roughness
        ? pixels.data[i + 1]
        : 255;
    const metal = metalPixels
      ? metalPixels[i]
      : images.arm
        ? pixels.data[i + 2]
        : images.metalness
          ? pixels.data[i]
          : 255;
    pixels.data[i] = 255;
    pixels.data[i + 1] = rough;
    pixels.data[i + 2] = metalness > 0 ? metal : 255;
    pixels.data[i + 3] = 255;
  }
  context.putImageData(pixels, 0, 0);
  const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw new Error("The combined roughness texture could not be created.");
  return blob;
}

function transformFromInputs(inputs) {
  return {
    scale: 1,
    rotation: (Number(inputs.workbenchRotation) * Math.PI) / 180,
    offsetX: Number(inputs.workbenchOffsetX),
    offsetY: Number(inputs.workbenchOffsetY)
  };
}

async function imageForPreview(blob, color = false) {
  if (!blob) return null;
  const image = await imageBitmap(blob);
  try {
    const texture = new THREE.Texture(image);
    texture.flipY = false;
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.colorSpace = color ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    texture.needsUpdate = true;
    return texture;
  } catch (error) {
    image.close();
    throw error;
  }
}

async function previewImages(images, packed) {
  const settled = await Promise.allSettled([
    imageForPreview(images.color, true),
    imageForPreview(packed),
    imageForPreview(images.normal),
    imageForPreview(images.occlusion),
    imageForPreview(images.emissive, true)
  ]);
  const textures = settled
    .filter(item => item.status === "fulfilled")
    .map(item => item.value)
    .filter(Boolean);
  const failure = settled.find(item => item.status === "rejected");
  if (failure) {
    disposeTextureResources(textures);
    throw failure.reason;
  }
  return settled.map(item => item.value);
}

function setTransform(texture, transform) {
  if (!texture) return;
  texture.repeat.set(transform.scaleX ?? transform.scale, transform.scaleY ?? transform.scale);
  if (transform.wrapS !== undefined) texture.wrapS = transform.wrapS;
  if (transform.wrapT !== undefined) texture.wrapT = transform.wrapT;
  if (transform.texCoord !== undefined) texture.channel = transform.texCoord;
  if (transform.minFilter !== undefined) texture.minFilter = transform.minFilter;
  if (transform.magFilter !== undefined) texture.magFilter = transform.magFilter;
  texture.rotation = transform.rotation;
  texture.offset.set(transform.offsetX, transform.offsetY);
  texture.needsUpdate = true;
}

function meterGeometry(object, tileMetres) {
  const original = baselineGeometries.get(object.uuid);
  const position = original?.getAttribute("position");
  const normal = original?.getAttribute("normal");
  if (original?.getAttribute("uv1"))
    throw new Error(
      "This mesh already uses a second UV set; meter UVs would replace it."
    );
  if (!position || !normal || position.count !== normal.count)
    throw new Error("This mesh has no matching positions and normals for meter UVs.");
  object.updateWorldMatrix(true, false);
  const normalMatrix = new THREE.Matrix3().getNormalMatrix(object.matrixWorld);
  const point = new THREE.Vector3();
  const direction = new THREE.Vector3();
  const positions = new Float32Array(position.count * 3);
  const normals = new Float32Array(normal.count * 3);
  for (let i = 0; i < position.count; i++) {
    point
      .fromBufferAttribute(position, i)
      .applyMatrix4(object.matrixWorld)
      .toArray(positions, i * 3);
    direction
      .fromBufferAttribute(normal, i)
      .applyMatrix3(normalMatrix)
      .normalize()
      .toArray(normals, i * 3);
  }
  const uv = makeMeterUvs(positions, normals, tileMetres);
  const geometry = original.clone();
  geometry.setAttribute("uv1", new THREE.BufferAttribute(uv, 2));
  return { geometry, uv };
}

function editableMaterial(original) {
  if (original.isMeshPhysicalMaterial) return original.clone();
  // MeshPhysicalMaterial.copy() expects physical-only colour and vector fields;
  // GLTFLoader often supplies MeshStandardMaterial, so promote explicitly.
  const material = new THREE.MeshPhysicalMaterial();
  for (const key of [
    "map",
    "lightMap",
    "aoMap",
    "emissiveMap",
    "normalMap",
    "bumpMap",
    "displacementMap",
    "roughnessMap",
    "metalnessMap",
    "alphaMap",
    "envMap",
    "vertexColors",
    "side",
    "transparent",
    "opacity",
    "alphaTest",
    "depthWrite",
    "flatShading",
    "envMapIntensity",
    "lightMapIntensity",
    "aoMapIntensity",
    "emissiveIntensity",
    "normalMapType"
  ])
    if (original[key] !== undefined) material[key] = original[key];
  material.color.copy(original.color);
  if (original.emissive) material.emissive.copy(original.emissive);
  if (original.normalScale) material.normalScale.copy(original.normalScale);
  material.userData = { ...original.userData };
  material.roughness = original.roughness ?? 0.75;
  material.metalness = original.metalness ?? 0;
  return material;
}

async function apply({ suggestUpward = false } = {}) {
  const water = suggestUpward || $("workbenchType").value === "water";
  const grass = !water && $("workbenchType").value === "grass";
  if (busy || (!water && !grass && (loadingMaps || mapLoadFailed)) || selectedIndex === null || !gltf || !sourceFile) return;
  if (!currentAccess().canEdit) {
    status("THIS MODEL IS VIEW-ONLY");
    return;
  }
  if (State.pathTracerActive) {
    status("EXIT PATH TRACER BEFORE EDITING");
    return;
  }
  if (water || grass) {
    const type = water ? "WATER" : "GRASS";
    if (State.sectionEnabled) {
      status(`TURN OFF SECTION TO PREVIEW ${type}`);
      return;
    }
    try {
      if (grass || suggestUpward || !hasSelectedWater()) {
        const next = water
          ? createWaterPreview(selectedObject, selectedFace, State.maxModelSize, { suggestUpward })
          : createGrassPreview(materialObjects(selectedIndex), Object.fromEntries(
            Object.entries(grassControls).map(([key, input]) => [key, Number(input.value)])),
          grassShadows ??= createGrassShadows());
        const discardedAction = lastAction;
        lastAction = { waterBefore: waterPreview, grassBefore: grassPreviews, surfaceOnly: true, objects: [] };
        if (water) {
          waterPreview = next;
          selectedFace = next.faceIndex;
        } else {
          setGrassPreview(selectedIndex, next);
          if (hasSelectedWater()) waterPreview = null;
        }
        disposeSnapshotResourcesIfUnused(discardedAction);
      }
      $("workbenchType").value = type.toLowerCase();
      updateModeControls();
      showValues();
      if (State.currentMode !== "original") setViewMode("original");
      invalidateShadow(sun.shadow);
      status(water && waterPreview.nonPlanar ? "WATER · ONLY THE PLANAR PATCH IS PREVIEWED" : `${type} · RASTER PREVIEW ONLY`);
      updateButtons();
    } catch (error) {
      status(`COULD NOT APPLY: ${error.message}`);
    }
    return;
  }
  const operation = captureWorkbenchOperation(selectedIndex, gltf, State.model);
  const materialIndex = operation.materialIndex;
  busy = true;
  updateButtons();
  let before = null;
  const resources = createWorkbenchResources();
  try {
    const inputs = Object.fromEntries(
      [...controls, "workbenchType", "workbenchColor"].map(id => [id, $(id).value])
    );
    const type = inputs.workbenchType;
    const glass = type === "glass";
    const usesMaps = type === "surface" || type === "lacquered";
    if (sourceMaps && usesMaps) inputs.workbenchSourceMaps = JSON.stringify(sourceMaps);
    const metalness = type === "metal" ? 1 : sourceMaps?.metalness ??
      (packageImages.arm || packageImages.metalness ? 1 : 0);
    const clearcoat = type === "lacquered" ? 1 : 0;
    const images = usesMaps ? { ...packageImages } : {};
    const meterUv =
      usesMaps && !sourceMaps &&
      Boolean(
        images.color ||
        images.normal ||
        images.normalDx ||
        images.arm ||
        images.roughness ||
        images.metalness || images.occlusion || images.emissive
      );
    const packed = usesMaps ? await packedRoughnessImage(images, metalness) : null;
    if (!isWorkbenchOperationCurrent(operation, gltf, State.model)) return;
    const transform = transformFromInputs(inputs);
    const prepared = await preparedMapImages(images, { armOcclusion: !sourceMaps || sourceMaps.uploadedArm });
    const [colorMap, roughMap, normalMap, aoMap, emissiveMap] = await previewImages(prepared, packed);
    [colorMap, roughMap, normalMap, aoMap, emissiveMap]
      .filter(Boolean)
      .forEach(texture => resources.textures.add(texture));
    if (!isWorkbenchOperationCurrent(operation, gltf, State.model)) {
      disposeOwnedResources(resources);
      return;
    }
    for (const [kind, texture] of Object.entries({color: colorMap, roughness: roughMap, normal: normalMap, occlusion: aoMap, emissive: emissiveMap})) {
      const settingsKind = kind === "occlusion" && !images.occlusion ? "roughness" : kind;
      setTransform(texture, sourceMaps ? sourceMapSettings(sourceMaps, settingsKind, inputs) : transform);
      if (texture && meterUv) texture.channel = 1;
    }
    before = captureMaterial(materialIndex);
    if (!before.objects.length)
      throw new Error("No model part uses the selected material.");
    const applied = new Map();
    const meterUvs = [];
    for (const { object } of before.objects) {
      if (meterUv) {
        const projected = meterGeometry(object, Number(inputs.workbenchTileMetres));
        resources.geometries.add(projected.geometry);
        object.geometry = projected.geometry;
        const association = operation.gltf.parser.associations.get(object);
        if (
          !Number.isInteger(association?.meshes) ||
          !Number.isInteger(association?.primitives)
        )
          throw new Error("Could not identify this mesh primitive for GLB export.");
        meterUvs.push({
          meshIndex: association.meshes,
          primitiveIndex: association.primitives,
          coordinates: projected.uv
        });
      } else {
        object.geometry = baselineGeometries.get(object.uuid);
      }
      const baseline = baselineMaterials.get(object.uuid);
      const original = Array.isArray(baseline) ? baseline[0] : baseline;
      if (!original) throw new Error("The original material is no longer available.");
      let material = applied.get(original);
      if (!material) {
        material = glass ? new THREE.MeshPhysicalMaterial({
          ior: CLEAR_GLASS.ior, side: THREE.DoubleSide
        }) : editableMaterial(original);
        material.name = `${original.name} · workbench`;
        material.userData = glassProfileExtras(original.userData, glass);
        if (!glass) material.metalness = metalness;
        material.roughness = Number(inputs.workbenchRoughness);
        if (!glass) {
          material.transmission = 0;
          material.transmissionMap = null;
          material.thickness = 0;
          material.thicknessMap = null;
          material.attenuationDistance = Infinity;
          material.attenuationColor.set(0xffffff);
          material.ior = CLEAR_GLASS.ior;
          material.dispersion = 0;
          if (Number(original.transmission) > 0) {
            material.opacity = 1;
            material.transparent = false;
            material.alphaTest = 0;
            material.alphaMap = null;
            material.depthWrite = true;
          }
          material.clearcoat = clearcoat;
          material.clearcoatRoughness = clearcoat ? 0.08 : 0;
          material.clearcoatMap = null;
          material.clearcoatRoughnessMap = null;
          material.clearcoatNormalMap = null;
        }
        if (glass) {
          material.transmission = Number(inputs.workbenchGlassTransparency);
          material.opacity = 1;
          material.transparent = false;
          material.depthWrite = true;
        }
        if (!usesMaps && !glass) {
          material.map = null;
          material.roughnessMap = null;
          material.metalnessMap = null;
          material.normalMap = null;
          material.bumpMap = null;
          material.displacementMap = null;
        } else if (usesMaps) {
          // No uploaded base-color map means a solid color, not the source GLB's old map.
          material.map = colorMap;
          // A newly applied package replaces the former surface maps as a set.
          // Otherwise an old UV0 roughness/normal map would conflict with UV1.
          material.roughnessMap = null;
          material.metalnessMap = null;
          material.normalMap = null;
          material.bumpMap = null;
          material.displacementMap = null;
        }
        if (!glass) {
          material.aoMap = aoMap;
          material.emissiveMap = emissiveMap;
        }
        material.color.set(inputs.workbenchColor);
        if (roughMap) material.roughnessMap = roughMap;
        if (roughMap) material.metalnessMap = roughMap;
        if (normalMap) material.normalMap = normalMap;
        material.needsUpdate = true;
        applied.set(original, material);
        resources.materials.add(material);
      }
      object.material = material;
      State.originalMaterials.set(object.uuid, material);
    }
    const discardedAction = lastAction;
    edits.set(materialIndex, {
      inputs,
      images,
      packed,
      resources,
      meterUvs: deduplicateMeterUvs(meterUvs),
      materialIndices: materialTargets(materialIndex)
    });
    if (hasSelectedWater()) {
      before.waterBefore = waterPreview;
      waterPreview = null;
    }
    if (hasSelectedGrass()) {
      before.grassBefore = grassPreviews;
      setGrassPreview(materialIndex, null);
    }
    setViewMode("original");
    lastAction = before;
    disposeSnapshotResourcesIfUnused(discardedAction);
    status("");
  } catch (error) {
    if (before) restoreMaterial(before);
    disposeOwnedResources(resources);
    console.error("Material preview failed", error);
    status(`COULD NOT APPLY: ${error.message}`);
  } finally {
    busy = false;
    updateButtons();
  }
}

async function imageRecord(file) {
  if (!file) return null;
  return readSupportedImage(file);
}

export async function captureWorkbenchHandoff() {
  if (!edits.size && !waterPreview && originalWaterSurface() === undefined) return null;
  return {
    version: 1,
    selectedIndex,
    waterSurface: waterPreview ? waterSurfaceRecord(waterPreview, State.model) : null,
    edits: await Promise.all(
      [...edits.entries()].map(async ([index, edit]) => ({
        index,
        inputs: { ...edit.inputs },
        images: await Promise.all(
          Object.entries(edit.images)
            .filter(([, file]) => file)
            .map(async ([kind, file]) => ({
              kind,
              name: file.name,
              type: file.type,
              bytes: await file.arrayBuffer()
            }))
        )
      }))
    )
  };
}

export async function restoreWorkbenchHandoff(handoff) {
  if (!currentAccess().canEdit)
    throw new Error("Material Workbench is disabled for this model.");
  if (handoff?.version !== 1 || !Array.isArray(handoff.edits))
    throw new Error("Unsupported material workbench handoff.");
  for (const entry of handoff.edits) {
    const object = materialObjects(entry.index)[0];
    if (!object)
      throw new Error(`Material ${entry.index} is missing after renderer switching.`);
    await select(object, { loadSourceMaps: false });
    for (const [id, value] of Object.entries(entry.inputs)) {
      const control = $(id);
      if (control) control.value = value;
    }
    sourceMaps = entry.inputs.workbenchSourceMaps
      ? JSON.parse(entry.inputs.workbenchSourceMaps) : null;
    packageImages = Object.fromEntries(
      entry.images.map(({ kind, name, bytes }) => {
        const mimeType = detectSupportedImageMime(bytes);
        if (!mimeType)
          throw new Error(`Texture ${name} is not a genuine JPEG or PNG file.`);
        return [kind, new File([bytes], name, { type: mimeType })];
      })
    );
    showMaps();
    void refreshSpherePreview();
    showValues();
    updateModeControls();
    await apply();
    if (!edits.has(entry.index))
      throw new Error(
        `Material ${entry.index} could not be restored after renderer switching.`
      );
  }
  const selected = materialObjects(handoff.selectedIndex)[0];
  if (selected) await select(selected);
  status("");
  if (handoff.waterSurface === null && waterPreview) {
    waterPreview.dispose();
    waterPreview = null;
    invalidateShadow(sun.shadow);
  } else restoreWaterSurface(handoff.waterSurface);
  updateButtons();
}

async function buildWorkbenchGlbBuffer() {
  const file = sourceFile;
  const sourceGltf = gltf;
  const savedEdits = [...edits.values()];
  const waterSurface = waterPreview ? waterSurfaceRecord(waterPreview, State.model) :
    originalWaterSurface() === undefined ? undefined : null;
  const patches = [];
  for (const edit of savedEdits) {
    const sourceSettings = edit.inputs.workbenchSourceMaps
      ? JSON.parse(edit.inputs.workbenchSourceMaps) : null;
    const prepared = await preparedMapImages(edit.images, { armOcclusion: !sourceSettings || sourceSettings.uploadedArm });
    const [color, roughness, normal, occlusion, emissive] = await Promise.all([
      imageRecord(edit.images.color),
      imageRecord(edit.packed),
      imageRecord(prepared.normal),
      imageRecord(prepared.occlusion),
      imageRecord(edit.images.emissive)
    ]);
    for (const [targetIndex, materialIndex] of edit.materialIndices.entries())
      patches.push({
        materialIndex,
        images: { color, roughness, normal, occlusion, emissive },
        mapSettings: sourceSettings ? Object.fromEntries(
          ["color", "roughness", "normal", "occlusion", "emissive"].map(kind => [kind, sourceMapSettings(sourceSettings,
            kind === "occlusion" && !edit.images.occlusion ? "roughness" : kind, edit.inputs)])
        ) : undefined,
        normalScale: sourceSettings?.normalScale,
        occlusionStrength: sourceSettings?.occlusionStrength,
        meterUvs: targetIndex === 0 ? edit.meterUvs : undefined,
        texCoord: edit.meterUvs?.length ? 1 : 0,
        ignoreMaps: edit.inputs.workbenchType === "metal",
        glassTransmission:
          edit.inputs.workbenchType === "glass"
            ? Number(edit.inputs.workbenchGlassTransparency)
            : undefined,
        color: new THREE.Color(edit.inputs.workbenchColor).toArray(),
        roughness: Number(edit.inputs.workbenchRoughness),
        metalness: edit.inputs.workbenchType === "metal" ? 1 :
          sourceSettings?.metalness ?? (edit.images.arm || edit.images.metalness ? 1 : 0),
        clearcoat: edit.inputs.workbenchType === "lacquered" ? 1 : 0,
        clearcoatRoughness: 0.08,
        transform: transformFromInputs(edit.inputs)
      });
  }
  const fileBytes = await file.arrayBuffer();
  if (sourceFile !== file || gltf !== sourceGltf)
    throw new Error("Model changed during export");
  return patchGlbMaterials(fileBytes, patches, { waterSurface });
}

export async function captureResolvedWorkbenchGlb() {
  return edits.size || waterPreview || originalWaterSurface() !== undefined ? buildWorkbenchGlbBuffer() : null;
}

export async function saveWorkbenchGlb() {
  if (!canSaveWorkbenchGlb()) return null;
  const file = sourceFile;
  busy = true;
  updateButtons();
  status("");
  try {
    const buffer = await buildWorkbenchGlbBuffer();
    const url = URL.createObjectURL(new Blob([buffer], { type: "model/gltf-binary" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = file.name.replace(/\.glb$/i, "") + "_pbr.glb";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
    status("");
    return link.download;
  } catch (error) {
    console.error("Workbench export failed", error);
    status(`SAVE FAILED: ${error.message}`);
    throw error;
  } finally {
    busy = false;
    updateButtons();
  }
}

function undo() {
  if (busy || !lastAction) return;
  if (State.pathTracerActive) {
    status("EXIT PATH TRACER BEFORE EDITING");
    return;
  }
  const previous = lastAction;
  const discardedWater = waterPreview;
  const discardedGrass = grassPreviews;
  const discardedEdit = edits.get(previous.index);
  lastAction = null;
  if (previous.surfaceOnly) {
    restoreSurfacePreviews(previous);
    invalidateShadow(sun.shadow);
    if (selectedObject) select(selectedObject);
  } else {
    restoreMaterial(previous);
    if (selectedIndex === previous.index && previous.objects[0])
      select(selectedObject ?? previous.objects[0].object);
  }
  if (discardedWater !== waterPreview) discardedWater?.dispose();
  disposeUnusedGrass(discardedGrass);
  disposeEditResourcesIfUnused(discardedEdit);
  status("");
  updateButtons();
}

function resetMaterial() {
  if (busy || selectedIndex === null || (!hasSelectedWater() && !hasSelectedGrass() && !edits.has(selectedIndex))) return;
  if (State.pathTracerActive) {
    status("EXIT PATH TRACER BEFORE RESETTING");
    return;
  }
  if (hasSelectedWater() || hasSelectedGrass()) {
    const discardedAction = lastAction;
    lastAction = { waterBefore: waterPreview, grassBefore: grassPreviews, surfaceOnly: true, objects: [] };
    if (hasSelectedWater()) waterPreview = null;
    else setGrassPreview(selectedIndex, null);
    invalidateShadow(sun.shadow);
    disposeSnapshotResourcesIfUnused(discardedAction);
    select(selectedObject);
    return;
  }
  const previous = captureMaterial(selectedIndex);
  const discardedAction = lastAction;
  if (previous.objects.some(({ object }) => !baselineMaterials.has(object.uuid))) {
    status("ORIGINAL MATERIAL IS UNAVAILABLE");
    return;
  }
  for (const { object } of previous.objects) {
    const baseline = baselineMaterials.get(object.uuid);
    object.material = baseline;
    object.geometry = baselineGeometries.get(object.uuid);
    State.originalMaterials.set(object.uuid, baseline);
  }
  edits.delete(selectedIndex);
  lastAction = previous;
  disposeSnapshotResourcesIfUnused(discardedAction);
  packageImages = {};
  unassignedMaps = [];
  $("workbenchFiles").value = "";
  setViewMode("original");
  if (previous.objects[0]) select(previous.objects[0].object);
  status("");
  updateButtons();
}

async function acceptFiles(files) {
  if (busy || loadingMaps || !currentAccess().canEdit ||
      !["surface", "lacquered"].includes($("workbenchType").value)) return;
  const generation = ++fileAcceptGeneration;
  ++selectionGeneration;
  loadingMaps = true;
  mapLoadFailed = false;
  updateButtons();
  const candidates = [...(files || [])]
    .map(file => ({ file, kind: classifyMap(file.name) }));
  status("");
  const checked = await Promise.all(
    candidates.map(async candidate => ({
      ...candidate,
      mimeType: await detectSupportedImageFileMime(candidate.file).catch(() => null)
    }))
  );
  if (generation !== fileAcceptGeneration) return;
  loadingMaps = false;
  const rejected = [];
  for (const { file, kind, mimeType } of checked) {
    if (mimeType) {
      if (kind) assignMap(kind, file);
      else unassignedMaps.push(file);
    }
    else rejected.push(file.name);
  }
  showMaps();
  void refreshSpherePreview();
  if (rejected.length)
    status(`IGNORED ${rejected.join(", ")} · USE GENUINE JPEG OR PNG FILES`);
  else status(unassignedMaps.length ? "CHOOSE A MAP TYPE FOR UNASSIGNED FILES" : "");
}
$("workbenchFiles").addEventListener("change", event => {
  void acceptFiles(event.target.files);
  event.target.value = "";
});
$("workbenchAddMaps").addEventListener("click", () => $("workbenchFiles").click());
$("workbenchClearMaps").addEventListener("click", () => {
  if (busy) return;
  ++fileAcceptGeneration;
  ++selectionGeneration;
  loadingMaps = false;
  mapLoadFailed = false;
  sourceMaps = null;
  updateButtons();
  packageImages = {};
  unassignedMaps = [];
  $("workbenchFiles").value = "";
  showMaps();
  clearSpherePreview();
  status("");
});
panel.addEventListener("dragover", event => {
  event.preventDefault();
  event.stopPropagation();
  panel.classList.add("workbench-dragging");
});
panel.addEventListener("dragleave", () => panel.classList.remove("workbench-dragging"));
panel.addEventListener("drop", event => {
  event.preventDefault();
  event.stopPropagation();
  panel.classList.remove("workbench-dragging");
  acceptFiles(event.dataTransfer.files);
});
for (const id of controls) $(id).addEventListener("input", showValues);
for (const input of Object.values(grassControls)) input.addEventListener("input", showValues);
$("workbenchColor").addEventListener("input", showValues);
$("workbenchType").addEventListener("change", event => {
  if (event.target.value === "glass") {
    // Discard any in-flight source-map/upload result as well as loaded maps.
    ++selectionGeneration;
    ++fileAcceptGeneration;
    loadingMaps = false;
    mapLoadFailed = false;
    $("workbenchColor").value = "#ffffff";
    $("workbenchGlassTransparency").value = String(CLEAR_GLASS.transmission);
    sourceMaps = null;
    packageImages = {};
    unassignedMaps = [];
    $("workbenchFiles").value = "";
    clearSpherePreview();
    showMaps();
  }
  $("workbenchRoughness").value =
    event.target.value === "metal"
      ? "0.25"
      : event.target.value === "lacquered"
        ? "0.35"
        : event.target.value === "glass"
          ? "0.03"
          : "0.75";
  showValues();
  updateModeControls();
  updateButtons();
});
$("workbenchApply").addEventListener("click", apply);
$("workbenchSuggestWater").addEventListener("click", () => apply({ suggestUpward: true }));
$("workbenchUndo").addEventListener("click", undo);
$("workbenchReset").addEventListener("click", resetMaterial);
$("workbenchClose").addEventListener("click", closeWorkbench);
renderer.domElement.addEventListener("click", onCanvasClick);
window.addEventListener("dropview:model-loaded", event => {
  ++fileAcceptGeneration;
  ++selectionGeneration;
  loadingMaps = false;
  mapLoadFailed = false;
  sourceMaps = null;
  gltf = event.detail.gltf;
  sourceFile = event.detail.file;
  selectedIndex = null;
  selectedObject = null;
  selectedFace = null;
  $("workbenchType").value = "surface";
  packageImages = {};
  unassignedMaps = [];
  $("workbenchFiles").value = "";
  clearSpherePreview();
  edits.clear();
  baselineMaterials.clear();
  baselineGeometries.clear();
  lastAction = null;
  State.model?.traverse(object => {
    if (object.isMesh) {
      baselineMaterials.set(
        object.uuid,
        State.originalMaterials.get(object.uuid) || object.material
      );
      baselineGeometries.set(object.uuid, object.geometry);
    }
  });
  $("workbenchMaterial").textContent = "—";
  showMaps();
  updateModeControls();
  const access = updateWorkbenchAccess();
  if (access.canEdit) {
    status("");
    restoreWaterSurface(originalWaterSurface());
    updateButtons();
  }
});
window.addEventListener("dropview:model-cleared", event => {
  ++fileAcceptGeneration;
  ++selectionGeneration;
  loadingMaps = false;
  mapLoadFailed = false;
  sourceMaps = null;
  const resources = event.detail;
  if (resources?.materials && resources?.geometries) {
    baselineMaterials.forEach(material => resources.materials.add(material));
    baselineGeometries.forEach(geometry => resources.geometries.add(geometry));
    for (const snapshot of [lastAction].filter(Boolean)) {
      for (const { material, geometry, originalMaterial } of snapshot.objects) {
        resources.materials.add(material);
        if (originalMaterial) resources.materials.add(originalMaterial);
        if (geometry) resources.geometries.add(geometry);
      }
    }
  }
  gltf = null;
  sourceFile = null;
  selectedIndex = null;
  selectedObject = null;
  selectedFace = null;
  for (const preview of new Set([waterPreview, lastAction?.waterBefore,
    ...grassPreviews.values(), ...(lastAction?.grassBefore?.values() ?? [])])) preview?.dispose();
  waterPreview = null;
  grassPreviews = new Map();
  grassShadows?.dispose();
  grassShadows = null;
  packageImages = {};
  unassignedMaps = [];
  clearSpherePreview();
  edits.clear();
  $("workbenchType").value = "surface";
  baselineMaterials.clear();
  lastAction = null;
  baselineGeometries.clear();
  $("workbenchFiles").value = "";
  $("workbenchMaterial").textContent = "—";
  showMaps();
  updateModeControls();
  $("workbenchLockMessage").hidden = true;
  $("workbenchEditor").hidden = false;
  updateButtons();
});
updateModeControls();
updateWorkbenchAccess();
