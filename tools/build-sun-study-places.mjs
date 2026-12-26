import { readFile, writeFile } from "node:fs/promises";

const [worldFile, hungaryFile, regionsFile] = process.argv.slice(2);
if (!regionsFile) throw new Error("Provide cities15000.txt, HU.txt and admin1CodesASCII.txt.");
const [world, hungary, regions] = await Promise.all(
  [worldFile, hungaryFile, regionsFile].map(path => readFile(path, "utf8"))
);
const regionNames = new Map(regions.trimEnd().split("\n").map(line => {
  const [id, name] = line.split("\t");
  return [id, name];
}));
const places = new Map();
for (const line of `${world.trimEnd()}\n${hungary.trimEnd()}`.split("\n")) {
  const [id, name, , , lat, lon, feature, type, country, , region, , , , population, , , zone] = line.split("\t");
  if (feature !== "P" || !["PPL", "PPLA", "PPLA2", "PPLA3", "PPLA4", "PPLA5", "PPLC", "PPLG", "PPLL", "PPLS"].includes(type)
      || !zone || !country) continue;
  places.set(id, {
    population: Number(population),
    row: [name, country, regionNames.get(`${country}.${region}`) ?? "",
      Number(Number(lat).toFixed(5)), Number(Number(lon).toFixed(5)), zone]
  });
}
const table = [...places.values()].sort((a, b) => b.population - a.population).map(place => place.row);
await writeFile(new URL("../assets/sun-study-places.json", import.meta.url),
  `[\n${table.map(row => JSON.stringify(row)).join(",\n")}\n]\n`);
console.log(`Wrote ${table.length} GeoNames locations.`);
