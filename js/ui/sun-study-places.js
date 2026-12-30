const endpoint = "https://secure.geonames.org/";
const pageSize = 20;

async function geoNames(service, params, signal) {
  const username = document.querySelector('meta[name="geonames-username"]')?.content.trim();
  if (!username) throw new Error("GEONAMES SEARCH HAS NO ACCOUNT CONFIGURED");
  const url = new URL(service, endpoint);
  url.search = new URLSearchParams({ ...params, username });
  const response = await fetch(url, { signal, credentials: "omit" });
  const payload = await response.json();
  if ([18, 19, 20].includes(payload.status?.value) || response.status === 429)
    throw new Error("GEONAMES SEARCH LIMIT REACHED · TRY LATER");
  if (payload.status?.value === 10 || response.status === 401)
    throw new Error("GEONAMES WEB SERVICES ACCOUNT IS UNAVAILABLE");
  if (!response.ok || payload.status) throw new Error("GEONAMES SEARCH UNAVAILABLE");
  return payload;
}

export async function searchPlaces(query, startRow, signal) {
  const result = await geoNames("searchJSON", { q: query, startRow, maxRows: pageSize, style: "FULL" }, signal);
  if (!Array.isArray(result.geonames)) throw new Error("GEONAMES SEARCH UNAVAILABLE");
  const places = result.geonames.flatMap(place => {
    const latitude = parseFloat(place.lat);
    const longitude = parseFloat(place.lng);
    const name = place.name || place.toponymName;
    if (!name || !Number.isFinite(latitude) || !Number.isFinite(longitude)) return [];
    return [{
      name, country: place.countryCode, region: place.adminName1, latitude, longitude,
      zone: place.timezone?.timeZoneId
    }];
  });
  const nextRow = startRow + result.geonames.length;
  return { places, nextRow: nextRow > startRow && nextRow < result.totalResultsCount && nextRow <= 5000
    ? nextRow : null };
}

export async function findPlaceZone({ latitude, longitude }, signal) {
  const result = await geoNames("timezoneJSON", { lat: latitude, lng: longitude }, signal);
  return result.timezoneId;
}

export function offsetForDate(date, zone) {
  try {
    const formatter = new Intl.DateTimeFormat("en", { timeZone: zone, timeZoneName: "longOffset" });
    const utcNoon = Date.parse(`${date}T12:00:00Z`);
    const offsetAt = time => {
      const label = formatter.formatToParts(time).find(part => part.type === "timeZoneName")?.value;
      if (label === "GMT") return 0;
      const match = /^GMT([+-])(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(label);
      if (!match) return null;
      const [, sign, hours, minutes, seconds = 0] = match;
      return (sign === "-" ? -1 : 1) * (Number(hours) + Number(minutes) / 60 + Number(seconds) / 3600);
    };
    const first = offsetAt(utcNoon);
    return first === null ? null : offsetAt(utcNoon - first * 3_600_000);
  } catch {
    return null;
  }
}
