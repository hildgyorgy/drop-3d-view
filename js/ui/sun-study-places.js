function normalize(value) {
  return value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
}

let catalogue;

export async function searchPlaces(query) {
  catalogue ??= fetch(new URL("assets/sun-study-places.json", document.baseURI))
    .then(response => {
      if (!response.ok) throw new Error("Place data unavailable");
      return response.json();
    })
    .catch(error => {
      catalogue = undefined;
      throw error;
    });
  const term = normalize(query);
  const matches = [];
  const prefixes = [];
  const other = [];
  for (const [name, country, region, latitude, longitude, zone] of await catalogue) {
    const key = normalize(name);
    if (!key.includes(term)) continue;
    const group = key === term ? matches : key.startsWith(term) ? prefixes : other;
    if (group.length < 12) group.push({ name, country, region, latitude, longitude, zone });
  }
  return [...matches, ...prefixes, ...other].slice(0, 12);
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
