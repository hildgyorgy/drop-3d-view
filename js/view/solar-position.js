const radians = Math.PI / 180;
const dayMs = 86_400_000;

// NOAA's fractional-year approximation. Altitude is geometric and azimuth is
// clockwise from true north. The offset is in hours east of UTC.
export function solarPosition(date, minute, { latitude, longitude, utcOffset }) {
  const utc = new Date(Date.parse(date) + (minute - utcOffset * 60) * 60_000);
  const year = utc.getUTCFullYear();
  const yearStart = Date.parse(`${year}-01-01`);
  const yearLength = (Date.parse(`${year + 1}-01-01`) - yearStart) / dayMs;
  const angle = 2 * Math.PI / yearLength * ((utc - yearStart) / dayMs - 0.5);
  const equationOfTime = 229.18 * (0.000075 + 0.001868 * Math.cos(angle)
    - 0.032077 * Math.sin(angle) - 0.014615 * Math.cos(2 * angle)
    - 0.040849 * Math.sin(2 * angle));
  const declination = 0.006918 - 0.399912 * Math.cos(angle) + 0.070257 * Math.sin(angle)
    - 0.006758 * Math.cos(2 * angle) + 0.000907 * Math.sin(2 * angle)
    - 0.002697 * Math.cos(3 * angle) + 0.00148 * Math.sin(3 * angle);
  const hourAngle = ((minute + equationOfTime + 4 * longitude - 60 * utcOffset) / 4 - 180) * radians;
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

export function solarPath(date, site) {
  return Array.from({ length: 289 }, (_, index) => {
    const minute = index * 5;
    return { minute, ...solarPosition(date, minute, site) };
  });
}
