import { viewportOpaqueMipTexture } from "three/tsl";

export function createLayeredGlassControl(renderer) {
  const capture = viewportOpaqueMipTexture();
  let enabled = false;
  let previousRenderObject = null;

  return value => {
    if (value === enabled) return;
    enabled = value;
    if (!enabled) {
      renderer.setRenderObjectFunction(previousRenderObject);
      return;
    }

    previousRenderObject = renderer.getRenderObjectFunction();
    const renderObject = previousRenderObject ?? renderer.renderObject;
    renderer.setRenderObjectFunction((...args) => {
      const [, scene, , , material] = args;
      if (!scene.overrideMaterial && material.transmission > 0) capture.updateBefore({ renderer });
      renderObject.call(renderer, ...args);
    });
  };
}
