# Drop & View – új fejlesztési munkamenet

A projekt tartós tudástára a repository, nem a korábbi beszélgetés.
A korábbi, kronologikus átadó tartalma témánként került rendezésre
**2026-12-04-én**; a régi napló a Git történetében megmarad.

## Indulás

1. Olvasd el az [AGENTS.md](AGENTS.md) állandó szabályait és a
   [docs/STATUS.md](docs/STATUS.md) aktuális állapotát.
2. Ellenőrizd a Git státuszt és a feladathoz tartozó tényleges forráskódot.
3. Válassz témadokumentumot az alábbiak közül; ne tölts be minden leírást
   automatikusan, és ne feltételezz hozzáférést korábbi chathez.
4. A feladat végén a megfelelő témadokumentumot/állapotot frissítsd;
   ezt a fájlt ne növeld újabb fejlesztési naplóvá.

| Téma | Dokumentum |
| --- | --- |
| Használat, helyi futtatás, build és tesztek | [README](README.md) |
| Modulok, állapot, életciklus, két backend | [ARCHITECTURE](docs/ARCHITECTURE.md) |
| WebGL/WebGPU, path tracing, üveg, tuning és workaroundok | [RENDERING](docs/RENDERING.md) |
| GLB, Archicad-metaadatok, .dvrender és natív interfész | [IMPORT_EXPORT](docs/IMPORT_EXPORT.md) |
| Vizuális és interakciós szándék | [DESIGN](docs/DESIGN.md) |
| Aktuális korlátok, ellenőrzések, következő lépés | [STATUS](docs/STATUS.md) |
| Eldöntött irányok és elhalasztott ötletek | [ROADMAP](docs/ROADMAP.md) |
| Korábbi döntések indokai és zsákutcák tanulságai | [DECISIONS](docs/DECISIONS.md) |
| Böngésző-extension / natív kapcsolat | [RENDER_BROWSER_BRIDGE](docs/RENDER_BROWSER_BRIDGE.md) |

A runtime alapját és ellenőrzéseit mindig a STATUS aktuális dátumával együtt
értelmezd. A webes viewer, az Archicad-exporter, a natív renderapp és a support
oldal külön projektek; egyik repository ellenőrzése nem igazolja a többi
telepített vagy publikált változatát.

Új chat indításához: „Olvasd el az AGENTS.md-t, a docs/STATUS.md-t és a
feladathoz tartozó témadokumentumokat; ellenőrizd a kódot és a Git státuszt.
A következő feladat: …”

Egy szakasz lezárásához: „Készítsd elő a projektet új munkamenetre:
egyeztesd a dokumentációt a tényleges kóddal, rögzítsd a döntéseket,
nyitott kérdéseket és ellenőrzési korlátokat. Funkcionalitást ne módosíts.”
