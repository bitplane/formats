---
id: r16-heightmap
name: "R16, R8 and R32 height map"
also_known_as: ["raw height map"]
kinds: ["raster", "scientific or geospatial", "game graphics, sprite or bitmap font"]
extensions: ["r16", "r8", "r32", "raw"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: []
first_released: "<=2017"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "versions"]
---

# R16, R8 and R32 height map

Heights of a terrain as a plain grid of numbers, for game engines and terrain editors. R16 has 16 bits for each point, R8 has 8 bits, and R32 has a 32-bit decimal number. The file holds nothing else.

## How to recognise it

There is no signature and no header. The size of the file is width × height × 1, 2 or 4 bytes, and most maps are square.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| R8 | 8-bit whole numbers | Krita |
| R16 | 16-bit whole numbers | Krita, Terrain3D |
| R32 | 32-bit floating point numbers | Krita |

## What opens it

| Program | What it does |
|---|---|
| Krita | opens and saves all three; asks for width, height and byte order |
| Terrain3D | imports and exports R16 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Terrain3D: Import and export](https://github.com/TokisanGames/Terrain3D/blob/ea9067bfcecf8f91d2db0cf96697b4ff7010f5a7/doc/docs/import_export.md): what R16 means, and what the file doesn't say.
- [Krita's import filter](https://github.com/KDE/krita/blob/dd8726dc78dcababb9ac6f884be5d8abd2db27a1/plugins/impex/heightmap/kis_heightmap_import.cpp), with [the kinds](https://github.com/KDE/krita/blob/dd8726dc78dcababb9ac6f884be5d8abd2db27a1/plugins/impex/heightmap/kis_heightmap_utils.cpp): the pixels and the questions to the user.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Raw bitmap](../r/raw-bitmap.md), the same idea for pictures.
- [HF2 / HFZ heightfield](../h/hf2-hfz-heightfield.md), [Leveller heightfield](../l/leveller-heightfield.md) and [Terragen terrain](../t/terragen-terrain.md) are height formats with a header.

## Technical specification

The file has one number for each point, row by row, without gaps:

| Ending | Number |
| --- | --- |
| `.r8` | 8 bits, 0 to 255 |
| `.r16` | 16 bits without a sign, 0 to 65535 |
| `.r32` | 32-bit floating point |

The byte order isn't stored. Krita suggests the low byte first and also offers the other. Width, height, and the real heights for the lowest and highest number have to be known, and are often written into the file name. When Krita can't ask, it takes the map as square.

`.raw` can be the same thing as `.r16`, and Terrain3D reads it so. But raw files may also have 8 or 32 bits, a sign, or the high byte first.

## Open questions and notes

- Krita draws the first row at the top. A terrain program may count from the other side.
- A page about `.r16` map tiles at osm2cdr.com didn't answer when it was tried.

## Sources

- Date: the copyright line of Krita's import filter, 2017.
- [Terrain3D: Import and export](https://github.com/TokisanGames/Terrain3D/blob/ea9067bfcecf8f91d2db0cf96697b4ff7010f5a7/doc/docs/import_export.md)
- [Krita's import filter](https://github.com/KDE/krita/blob/dd8726dc78dcababb9ac6f884be5d8abd2db27a1/plugins/impex/heightmap/kis_heightmap_import.cpp)
- [the kinds](https://github.com/KDE/krita/blob/dd8726dc78dcababb9ac6f884be5d8abd2db27a1/plugins/impex/heightmap/kis_heightmap_utils.cpp)
