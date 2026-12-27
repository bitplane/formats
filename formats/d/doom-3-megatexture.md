---
id: doom-3-megatexture
name: "MegaTexture (.mega)"
also_known_as: ["MEGA"]
kinds: ["texture"]
extensions: ["mega"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["id Software", "Splash Damage"]
first_released: "<=2007"
date_basis: "sourced limit: the year of the first game known to have such files"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "software that opens it"]
---

# MegaTexture (.mega)

One very large picture for a surface in a game, cut into tiles. The game loads only the tiles that are near the viewer. The source code of Doom 3 has a reader and a writer for a simple form. Enemy Territory: Quake Wars, by Splash Damage, uses files with the same ending and another start.

## How to recognise it

The files of Quake Wars start with `MEGA`, `09 00 00 00` and `00 80 00 00`, as TrID gives it. Those of Doom 3's code have no signature.

## Versions and variants

None recorded.

## What opens it

The games themselves read the files. No program that changes them to pictures was found. Doom 3's source code has a command that makes a small preview as a TGA file.

## Documentation

- [`MegaTexture.cpp`](https://github.com/dhewm/dhewm3/blob/505c5c85303b5db3e4a6290550c7dc239c169b6c/neo/renderer/MegaTexture.cpp) and [`MegaTexture.h`](https://github.com/dhewm/dhewm3/blob/505c5c85303b5db3e4a6290550c7dc239c169b6c/neo/renderer/MegaTexture.h), dhewm3: Doom 3's source code as published by id Software, with small changes
- [TrID's list](https://mark0.net/soft-trid-deflist-m.html)

## Samples

None recorded yet.

## Original software

- Enemy Territory: Quake Wars, Splash Damage, 2007: [demo for Windows](https://archive.org/details/enemy-territory-quake-wars-demo-client-windows), version 2.0
- [Disc image of the same game with updates](https://archive.org/details/enemy-territory-quake-wars_202304) to version 1.5 and its development kit, `ETQW-SDK-1.5.exe`

None of them was opened for this page.

## Related formats

- [TGA](../t/tga.md): the writer makes the files from this format

## Technical specification

**Doom 3.** From its source code. The header is three numbers of 4 bytes:

| Offset | Contents |
|---|---|
| 0 | width and height of a tile, 128 |
| 4 | number of tiles from left to right |
| 8 | number of tiles from top to bottom |

They are written as the computer stores them, so little-endian on a PC. A tile is 128×128 pixels with red, green, blue and alpha in one byte each, row by row. That is 65,536 bytes. The header takes the place of tile 0. The first tile is at 65,536, and the others follow row by row.

After all tiles come those of the next smaller size, and so on. For each size the numbers of tiles are halved and rounded up. The writer goes on until there is one tile.

**Quake Wars.** No layout was found.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Enemy_Territory:_Quake_Wars>, also for the systems
- [`MegaTexture.cpp`](https://github.com/dhewm/dhewm3/blob/505c5c85303b5db3e4a6290550c7dc239c169b6c/neo/renderer/MegaTexture.cpp)
- [`MegaTexture.h`](https://github.com/dhewm/dhewm3/blob/505c5c85303b5db3e4a6290550c7dc239c169b6c/neo/renderer/MegaTexture.h)
- [TrID's list](https://mark0.net/soft-trid-deflist-m.html)
