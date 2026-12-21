import { Fn, float, uniform, vec4 } from "three/tsl";

// Below 1 use Three's supported shadow intensity. Above 1, darken only the
// sun-shadowed fragments, including their indirect fill, as an artistic preview
// control. Reuse the light's existing ShadowNode: no second shadow map/pass.
export function installShadowStrength(renderer, sun) {
  const extraDarkening = uniform(0);
  const shadows = new WeakMap();
  const context = renderer.contextNode.value;
  const previousShadow = context.getShadow;
  const previousOutput = context.getOutput;
  let strength = 1;
  let enabled = true;

  context.getShadow = (lightNode, builder) => {
    if (lightNode.light === sun) shadows.set(builder, lightNode.shadowNode);
    return previousShadow ? previousShadow(lightNode, builder) : lightNode.shadowColorNode;
  };
  context.getOutput = (color, builder) => {
    const result = previousOutput ? previousOutput(color, builder) : color;
    if (!builder.object?.receiveShadow || builder.material.isShadowNodeMaterial || builder.material.toneMapped === false)
      return result;
    // Lighting nodes are built lazily, after NodeMaterial calls getOutput.
    // Defer the lookup until its normal lighting output has been built.
    return Fn(() => {
      const shadow = shadows.get(builder);
      if (!shadow) return result;
      const occlusion = float(1).sub(float(shadow)).clamp(0, 1);
      const multiplier = float(1).sub(occlusion.mul(extraDarkening));
      return vec4(result.rgb.mul(multiplier), result.a);
    })();
  };

  function update() {
    sun.shadow.intensity = enabled ? Math.min(strength, 1) : 0;
    extraDarkening.value = enabled ? Math.max(0, strength - 1) : 0;
  }

  return {
    setStrength(value) {
      strength = Math.max(0, Math.min(2, value));
      update();
    },
    setEnabled(value) {
      enabled = value;
      update();
    },
    groundOpacity(baseline) {
      return Math.min(1, baseline + (1 - baseline) * Math.max(0, strength - 1));
    }
  };
}
