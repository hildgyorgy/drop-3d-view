/*
   EDGES

   A modell éleit rajzolja ki vékony vonalakkal (ez adja a
   "hidden line" és a kontúr-vonalakat a többi nézetmódban).
*/

import * as THREE from "three";
import { State } from "../core/state.js";
import { groundClippingGroup } from "./ground-level.js";
import { forEachMesh } from "../core/model-utils.js";
import { edgeMaterial } from "../model/materials.js";

/* ======================================================
   EDGES
====================================================== */

export function buildEdges() {
  if (State.edgeGroup) State.edgeGroup.removeFromParent();

  State.edgeGroup = new THREE.Group();

  State.model.updateMatrixWorld(true);

  forEachMesh(State.model, object => {
    const geometry = new THREE.EdgesGeometry(object.geometry, 25);

    const line = new THREE.LineSegments(geometry, edgeMaterial);

    line.renderOrder = 11000;

    line.matrixAutoUpdate = false;

    line.matrix.copy(object.matrixWorld);

    let groupObject = object;
    while (groupObject.parent && groupObject.parent !== State.model) {
      groupObject = groupObject.parent;
    }
    line.userData.modelGroup = groupObject;

    State.edgeGroup.add(line);
  });

  groundClippingGroup.add(State.edgeGroup);

  State.edgeGroup.visible = false;
}

export function syncEdgeGroupVisibility() {
  State.edgeGroup?.children.forEach(line => {
    line.visible = line.userData.modelGroup?.visible !== false;
  });
}
