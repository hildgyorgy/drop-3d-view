import { isObjectVisibleInHierarchy } from "../model/groups.js";

export function isVisibleRaycastHit(hit, {
  model,
  sectionEnabled = false,
  sectionPlane = null,
  groundLevel = 0
} = {}) {
  if (!hit?.object || !hit.point || !isObjectVisibleInHierarchy(hit.object, model))
    return false;
  if (groundLevel !== 0 && hit.point.y < groundLevel) return false;
  return !sectionEnabled || sectionPlane?.distanceToPoint(hit.point) >= 0;
}

export function firstVisibleRaycastHit(hits, options) {
  return hits.find(hit => isVisibleRaycastHit(hit, options)) || null;
}
