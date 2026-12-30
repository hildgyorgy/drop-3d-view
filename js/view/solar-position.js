const radians = Math.PI / 180;
const dayMs = 86_400_000;

// NOAA's fractional-year approximation. Altitude is geometric and azimuth is
// clockwise from true north. The offset is in hours east of UTC.
export function solarPosition(date, minute, { latitude, longitude, utcOffset, equinox = false }) {
  const utc = new Date(Date.parse(date) + (minute - utcOffset * 60) * 60_000);
  const year = utc.getUTCFullYear();
  const yearStart = Date.parse(`${year}-01-01`);
  const yearLength = (Date.parse(`${year + 1}-01-01`) - yearStart) / dayMs;
  const angle = 2 * Math.PI / yearLength * ((utc - yearStart) / dayMs - 0.5);
  const equationOfTime = 229.18 * (0.000075 + 0.001868 * Math.cos(angle)
    - 0.032077 * Math.sin(angle) - 0.014615 * Math.cos(2 * angle)
    - 0.040849 * Math.sin(2 * angle));
  const hourAngle = ((minute + equationOfTime + 4 * longitude - 60 * utcOffset) / 4 - 180) * radians;
  return positionFromAngles(latitude, hourAngle, equinox ? 0 : solarDeclination(angle));
}

function solarDeclination(angle) {
  return 0.006918 - 0.399912 * Math.cos(angle) + 0.070257 * Math.sin(angle)
    - 0.006758 * Math.cos(2 * angle) + 0.000907 * Math.sin(2 * angle)
    - 0.002697 * Math.cos(3 * angle) + 0.00148 * Math.sin(3 * angle);
}

function positionFromAngles(latitude, hourAngle, declination) {
  const lat = latitude * radians;
  const east = -Math.cos(declination) * Math.sin(hourAngle);
  const north = Math.cos(lat) * Math.sin(declination)
    - Math.sin(lat) * Math.cos(declination) * Math.cos(hourAngle);
  const up = Math.sin(lat) * Math.sin(declination)
    + Math.cos(lat) * Math.cos(declination) * Math.cos(hourAngle);
  return {
    azimuth: (Math.atan2(east, north) / radians + 360) % 360,
    altitude: Math.atan2(up, Math.hypot(north, east)) / radians
  };
}

export function equinoxPath(latitude) {
  return Array.from({ length: 181 }, (_, index) =>
    positionFromAngles(latitude, (index - 90) * radians, 0));
}

export function solarDiagram(latitude) {
  // Paired months share a guide at their mean declination. This geometry is
  // independent of civil time and applies to either hemisphere.
  const months = [
    { label: "JUN", days: [172], dates: ["06-21"] },
    { label: "MAY/JUL", days: [141, 202], dates: [] },
    { label: "APR/AUG", days: [111, 233], dates: [] },
    { label: "MAR/SEPT", days: [], dates: ["03-20", "09-23"] },
    { label: "FEB/OCT", days: [52, 294], dates: [] },
    { label: "JAN/NOV", days: [21, 325], dates: [] },
    { label: "DEC", days: [355], dates: ["12-21"] }
  ].map(month => {
    const declination = month.days.length
      ? month.days.reduce((sum, day) => sum + solarDeclination(2 * Math.PI * (day - 1) / 365), 0) / month.days.length
      : 0;
    const points = Array.from({ length: 361 }, (_, index) =>
      positionFromAngles(latitude, (index - 180) * radians, declination));
    return { ...month, declination, points };
  });
  const from = months.at(-1).declination;
  const to = months[0].declination;
  const hours = Array.from({ length: 24 }, (_, hour) => ({
    hour,
    points: Array.from({ length: 49 }, (_, index) =>
      positionFromAngles(latitude, (hour - 12) * 15 * radians, from + (to - from) * index / 48))
  }));
  return { months, hours, southern: latitude < 0 };
}

export function solarPath(date, site) {
  return Array.from({ length: 289 }, (_, index) => {
    const minute = index * 5;
    return { minute, ...solarPosition(date, minute, site) };
  });
}
