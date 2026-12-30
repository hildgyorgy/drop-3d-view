import test from "node:test";
import assert from "node:assert/strict";
import { equinoxPath, solarDiagram, solarPath, solarPosition } from "../js/view/solar-position.js";
import { offsetForDate } from "../js/ui/sun-study-places.js";

const budapest = { latitude: 47.4979, longitude: 19.0402, utcOffset: 1 };

test("solar-time meridians meet the monthly guides in both hemispheres", () => {
  for (const latitude of [47.5, -33.9]) {
    const diagram = solarDiagram(latitude);
    const june = diagram.months[0].points[180];
    const december = diagram.months.at(-1).points[180];
    const noon = diagram.hours[12].points;
    for (const [actual, expected] of [[noon.at(0), december], [noon.at(-1), june]]) {
      assert.equal(actual.azimuth, expected.azimuth);
      assert.ok(Math.abs(actual.altitude - expected.altitude) < 1e-10);
    }
    assert.equal(june.azimuth, latitude < 0 ? 0 : 180);
    assert.equal(june.altitude > december.altitude, latitude > 0);
    assert.equal(diagram.months.filter(guide => guide.declination === 0).length, 1);
  }
});

test("both equinox dates put the sun on the shared zero-declination path", () => {
  const radians = Math.PI / 180;
  const latitude = budapest.latitude * radians;
  const spring = solarPath("2026-03-20", { ...budapest, equinox: true });
  const autumn = solarPath("2026-09-23", { ...budapest, utcOffset: 2, equinox: true });
  for (const point of [...equinoxPath(budapest.latitude), ...spring, ...autumn]) {
    const altitude = point.altitude * radians;
    const azimuth = point.azimuth * radians;
    const sinDeclination = Math.sin(latitude) * Math.sin(altitude)
      + Math.cos(latitude) * Math.cos(altitude) * Math.cos(azimuth);
    assert.ok(Math.abs(sinDeclination) < 1e-12);
  }
  assert.notEqual(spring[144].azimuth, autumn[144].azimuth);
});

test("solar noon in Budapest is due south with seasonally distinct elevations", () => {
  const june = solarPosition("2026-06-21", 705, budapest);
  const december = solarPosition("2026-12-21", 705, budapest);
  assert.ok(Math.abs(june.azimuth - 180) < 1);
  assert.ok(Math.abs(december.azimuth - 180) < 1);
  assert.ok(Math.abs(june.altitude - 66) < 0.3);
  assert.ok(Math.abs(december.altitude - 19.1) < 0.3);
  assert.ok(solarPosition("2026-06-21", 0, budapest).altitude < 0);
});

test("matching local times and offsets give the same sun position across midnight", () => {
  const utc = solarPosition("2028-02-29", 1395, { ...budapest, utcOffset: 0 });
  const local = solarPosition("2028-03-01", 15, budapest);
  assert.ok(Math.abs(local.azimuth - utc.azimuth) < 1e-8);
  assert.ok(Math.abs(local.altitude - utc.altitude) < 1e-8);
});

test("the path contains all of the day and supports polar day and night", () => {
  const site = { ...budapest, latitude: 80 };
  const june = solarPath("2026-06-21", site);
  assert.equal(june[0].minute, 0);
  assert.equal(june.at(-1).minute, 1440);
  assert.ok(june.every(point => point.altitude > 0));
  assert.ok(solarPath("2026-12-21", site).every(point => point.altitude < 0));
});

test("city offsets follow the selected date and preserve fractional zones", () => {
  assert.equal(offsetForDate("2026-06-21", "Europe/Budapest"), 2);
  assert.equal(offsetForDate("2026-12-21", "Europe/Budapest"), 1);
  assert.equal(offsetForDate("2026-06-21", "Asia/Kathmandu"), 5.75);
  assert.equal(offsetForDate("2026-06-21", "Invalid/Zone"), null);
});
