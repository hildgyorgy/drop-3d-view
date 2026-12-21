import { ShadowNode } from "three/webgpu";
import { mix, reference, renderGroup, texture, vec3, vec4 } from "three/tsl";
import { forEachMesh } from "../core/model-utils.js";
import { isEntirelyTranslucent } from "../model/materials.js";

const activeMaterials = new Map();

export class TransmittedGlassShadowNode extends ShadowNode {
  #opaqueMap = null;
  #opaqueVisibility = null;

  setupShadow(builder) {
    const transmitted = super.setupShadow(builder);
    if (!this.#opaqueVisibility) return transmitted;
    const intensity = reference("intensity", "float", this.shadow).setGroup(renderGroup);
    const opaque = mix(1, this.#opaqueVisibility, intensity);
    this.#opaqueVisibility = null;
    return transmitted.min(vec3(opaque));
  }

  setupShadowFilter(builder, inputs) {
    const transmitted = super.setupShadowFilter(builder, inputs);
    if (!builder.renderer.shadowMap.transmitted) return transmitted;

    // The native color map stores only the nearest caster. Keep opaque depths
    // too so glazing closer to the sun cannot hide a solid frame behind it.
    const { width, height } = inputs.depthTexture.image;
    this.#opaqueMap = builder.createRenderTarget(width, height, { count: 0 });
    const depthTexture = inputs.depthTexture.clone();
    depthTexture.name = "Shadow / Opaque depth";
    this.#opaqueMap.depthTexture = depthTexture;
    this.#opaqueVisibility = super.setupShadowFilter(builder, { ...inputs, depthTexture });
    return transmitted;
  }

  renderShadow(frame) {
    super.renderShadow(frame);
    if (!this.#opaqueMap) return;

    const { renderer } = frame;
    const { width, height } = this.shadow.mapSize;
    const colorMap = renderer.getRenderTarget();
    const renderObject = renderer.getRenderObjectFunction();
    this.#opaqueMap.setSize(width, height);
    renderer.setRenderTarget(this.#opaqueMap);
    renderer.setRenderObjectFunction((...args) => {
      const [, , , , material] = args;
      if (!activeMaterials.has(material)) renderObject(...args);
    });
    try {
      renderer.render(frame.scene, this.shadow.camera);
    } finally {
      renderer.setRenderObjectFunction(renderObject);
      renderer.setRenderTarget(colorMap);
    }
  }

  _reset() {
    this.#opaqueMap?.dispose();
    this.#opaqueMap = null;
    this.#opaqueVisibility = null;
    super._reset();
  }
}

export function updateTransmittedGlassShadows(model, originalMaterials, enabled) {
  const glassMaterials = new Set();
  forEachMesh(model, mesh => {
    const original = originalMaterials.get(mesh.uuid);
    const materials = Array.isArray(original) ? original : [original];
    let castsTransmittedShadow = false;
    if (enabled) {
      for (const material of materials) {
        if (!material?.isMeshPhysicalMaterial || !(material.transmission > 0)) continue;
        glassMaterials.add(material);
        castsTransmittedShadow = true;
      }
    }
    mesh.castShadow = castsTransmittedShadow || !isEntirelyTranslucent(original);
  });

  for (const [material, original] of activeMaterials) {
    if (glassMaterials.has(material)) continue;
    if (original) Object.defineProperty(material, "castShadowNode", original);
    else delete material.castShadowNode;
    material.needsUpdate = true;
    activeMaterials.delete(material);
  }
  for (const material of glassMaterials) {
    if (activeMaterials.has(material)) continue;
    activeMaterials.set(material, Object.getOwnPropertyDescriptor(material, "castShadowNode"));
    // Bind to the pane's material even when Three.js renders the shadow pass.
    let tint = reference("color", "color", material);
    if (material.map) tint = tint.mul(texture(material.map).rgb);
    let transmission = reference("transmission", "float", material);
    if (material.transmissionMap) transmission = transmission.mul(texture(material.transmissionMap).r);
    material.castShadowNode = vec4(tint.mul(transmission).clamp(0, 1), 1);
    material.needsUpdate = true;
  }

  return glassMaterials.size > 0;
}
