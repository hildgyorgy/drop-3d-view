import { State } from "../core/state.js";
import { photo1Button, sunAngle, sunHeight } from "../core/dom.js";
import { previewStudySun, restoreStudySun } from "../view/ground-sun.js";
import { solarPath, solarPosition } from "../view/solar-position.js";
import { bindSunDome, hideSunDome, setSunDomePaths, setSunDomePosition, showSunDome } from "../view/sun-dome.js";
import { offsetForDate, searchPlaces } from "./sun-study-places.js";
import { setViewMode } from "../view/view-modes.js";
import { animateZoomToFrame } from "../view/show-all.js";

const launch = document.querySelector("#sunStudyButton");
const about = document.querySelector("#aboutButton");
const panel = document.querySelector("#sunStudyPanel");
const close = document.querySelector("#sunStudyClose");
const play = document.querySelector("#sunStudyPlay");
const date = document.querySelector("#sunStudyDate");
const minute = document.querySelector("#sunStudyMinute");
const time = document.querySelector("#sunStudyTime");
const angles = document.querySelector("#sunStudyAngles");
const latitude = document.querySelector("#sunStudyLat");
const longitude = document.querySelector("#sunStudyLon");
const utcOffset = document.querySelector("#sunStudyOffset");
const north = document.querySelector("#sunStudyNorth");
const siteFields = [latitude, longitude, utcOffset, north];
const seasons = [...panel.querySelectorAll("[data-sun-date]")];
const placeInput = document.querySelector("#sunStudyPlace");
const placeResults = document.querySelector("#sunStudyPlaces");
const placeStatus = document.querySelector("#sunStudyPlaceStatus");
let path = [];
let site;
let playback = null;
let stopOpeningZoom;
let selectedZone;
let results = [];
let searchGeneration = 0;

date.value = new Date().toISOString().slice(0, 10);

function timeLabel(value) {
  const hours = String(Math.floor(value / 60)).padStart(2, "0");
  return `${hours}:${String(value % 60).padStart(2, "0")}`;
}

function updateTime(value = Number(minute.value)) {
  const label = timeLabel(Number(minute.value));
  if (time.value !== label || !minute.hasAttribute("aria-valuetext")) {
    time.value = label;
    minute.setAttribute("aria-valuetext", label);
  }
  const position = site ? solarPosition(date.value, value, site) : null;
  setSunDomePosition(position, north.valueAsNumber || 0);
  if (!position) return;
  const altitude = position.altitude.toFixed(1);
  const azimuth = (Math.round(position.azimuth) % 360).toString().padStart(3, "0");
  angles.value = position.altitude > 0
    ? `AZ ${azimuth}° · ALT ${altitude}°`
    : `BELOW HORIZON · ALT ${altitude}°`;
  previewStudySun(position.azimuth + site.north, position.altitude);
}

function pause() {
  playback = null;
  play.textContent = "▶";
  play.setAttribute("aria-label", "Play daylight");
  play.title = "Play daylight";
}

function updateSite() {
  pause();
  if (selectedZone && date.validity.valid) {
    const offset = offsetForDate(date.value, selectedZone);
    if (offset !== null) utcOffset.value = String(offset);
  }
  const valid = date.validity.valid && siteFields.every(input => input.validity.valid);
  site = valid ? {
    latitude: latitude.valueAsNumber, longitude: longitude.valueAsNumber,
    utcOffset: utcOffset.valueAsNumber, north: north.valueAsNumber
  } : null;
  const year = date.value.slice(0, 4);
  // Draw one shared equinox guide. The selected day still uses its actual
  // date and civil time offset for the marker, path and shadows.
  const references = site ? ["03-21", "06-21", "12-21"].map(day => {
    const referenceDate = `${year}-${day}`;
    return referenceDate === date.value ? [] : solarPath(referenceDate, site);
  }) : [];
  path = site ? solarPath(date.value, site) : [];
  setSunDomePaths(references, path);
  for (const button of seasons) {
    button.setAttribute("aria-pressed", String(date.value.slice(5) === button.dataset.sunDate));
  }
  play.disabled = !path.some(sample => sample.altitude > 0);
  if (!site) {
    angles.value = "CHECK DATE AND SITE INPUTS";
    restoreStudySun();
  }
  updateTime();
}

function seek(value) {
  const displayedMinute = String(Math.round(value));
  if (minute.value !== displayedMinute) minute.value = displayedMinute;
  updateTime(value);
}

play.addEventListener("click", () => {
  if (playback) {
    pause();
    return;
  }
  const daylight = path.filter(sample => sample.altitude > 0 && sample.minute < 1440)
    .map(sample => sample.minute);
  if (!daylight.length) return;
  const currentMinute = Number(minute.value);
  let index = daylight.findIndex(value => value >= currentMinute);
  if (index < 0 || index === daylight.length - 1) index = 0;
  const previous = daylight[index - 1];
  if (currentMinute > previous && daylight[index] - previous <= 5)
    index -= (daylight[index] - currentMinute) / 5;
  play.textContent = "Ⅱ";
  play.setAttribute("aria-label", "Pause daylight");
  play.title = "Pause daylight";
  playback = { daylight, index, started: performance.now() };
});

// Five-minute samples define the daylight intervals. Evaluate the sun at
// fractional minutes between them on each renderer frame.
export function updateSunStudyPlayback(now) {
  if (!playback) return;
  const { daylight, index, started } = playback;
  const last = daylight.length - 1;
  const progress = Math.min(last, index + Math.max(0, now - started) / 80);
  const sample = Math.floor(progress);
  const current = daylight[sample];
  const next = daylight[sample + 1];
  seek(next - current <= 5 ? current + (next - current) * (progress - sample) : current);
  if (progress === last) pause();
}

minute.addEventListener("input", () => {
  pause();
  updateTime();
});
date.addEventListener("input", updateSite);
for (const input of [latitude, longitude, utcOffset]) {
  input.addEventListener("input", () => {
    selectedZone = undefined;
    placeStatus.textContent = "";
    updateSite();
  });
}

function updateNorth() {
  if (site && north.validity.valid) {
    site.north = north.valueAsNumber;
    updateTime();
  } else updateSite();
}
north.addEventListener("input", updateNorth);
bindSunDome({
  onNorth(bearing) {
    const value = bearing.toFixed(1);
    if (north.value === value) return;
    north.value = value;
    updateNorth();
  },
  onSunDragStart: pause,
  onTime: seek
});
for (const button of seasons) {
  button.addEventListener("click", () => {
    const year = date.value.slice(0, 4) || String(new Date().getFullYear());
    date.value = `${year}-${button.dataset.sunDate}`;
    updateSite();
  });
}
function clearPlaceResults() {
  ++searchGeneration;
  placeResults.hidden = true;
  placeResults.replaceChildren();
  placeStatus.textContent = "";
  results = [];
}

placeInput.addEventListener("input", clearPlaceResults);
placeInput.form.addEventListener("submit", async event => {
  event.preventDefault();
  clearPlaceResults();
  const query = placeInput.value.trim();
  if (query.length < 2) {
    placeStatus.textContent = "ENTER AT LEAST TWO CHARACTERS";
    return;
  }
  const generation = searchGeneration;
  placeStatus.textContent = "SEARCHING…";
  try {
    const matches = await searchPlaces(query);
    if (generation !== searchGeneration) return;
    if (!matches.length) {
      placeStatus.textContent = "NO MATCH · ENTER COORDINATES BELOW";
      return;
    }
    results = matches;
    placeResults.append(new Option("CHOOSE A PLACE", ""));
    for (const [index, place] of matches.entries()) {
      const label = [place.name, place.region === place.name ? "" : place.region, place.country]
        .filter(Boolean).join(" · ");
      placeResults.append(new Option(label, String(index)));
    }
    placeResults.hidden = false;
    placeStatus.textContent = "";
    placeResults.focus();
  } catch {
    if (generation === searchGeneration) placeStatus.textContent = "PLACE LIST UNAVAILABLE · ENTER COORDINATES BELOW";
  }
});
placeResults.addEventListener("change", () => {
  if (placeResults.value === "") return;
  const place = results[Number(placeResults.value)];
  if (!place) return;
  latitude.value = String(place.latitude);
  longitude.value = String(place.longitude);
  selectedZone = place.zone;
  updateSite();
  placeStatus.textContent = place.zone;
});

function syncAvailability() {
  launch.disabled = !State.model || State.pathTracerActive || photo1Button.getAttribute("aria-busy") === "true";
}

function closeStudy(restoreFocus = false) {
  if (!panel.open) return;
  stopOpeningZoom?.();
  stopOpeningZoom = undefined;
  pause();
  hideSunDome();
  clearPlaceResults();
  panel.close();
  launch.setAttribute("aria-pressed", "false");
  restoreStudySun();
  if (restoreFocus) about.focus();
}

launch.addEventListener("click", () => {
  if (launch.disabled) return;
  if (panel.open) {
    closeStudy(true);
    return;
  }
  if (about.getAttribute("aria-expanded") === "true") about.click();
  panel.show();
  setViewMode("hidden");
  const panelEdge = panel.getBoundingClientRect().right;
  const usableWidth = panelEdge < window.innerWidth / 2
    ? Math.max(0.45, 1 - 2 * (panelEdge + 10) / window.innerWidth)
    : 1;
  stopOpeningZoom = animateZoomToFrame(showSunDome(), usableWidth, 270);
  launch.setAttribute("aria-pressed", "true");
  updateSite();
  close.focus();
});
close.addEventListener("click", () => closeStudy(true));
panel.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  event.stopPropagation();
  closeStudy(true);
});
for (const input of [sunAngle, sunHeight]) input.addEventListener("input", () => closeStudy());
window.addEventListener("dropview:sun-study-stop", () => closeStudy());
window.addEventListener("dropview:model-cleared", () => {
  closeStudy();
  launch.disabled = true;
});
window.addEventListener("dropview:model-loaded", syncAvailability);
new MutationObserver(syncAvailability).observe(photo1Button, {
  attributes: true, attributeFilter: ["aria-pressed", "aria-busy"]
});
