---
id: ffxiv-tex
name: "TEX and ATEX textures (Final Fantasy XIV)"
also_known_as: ["ATEX"]
kinds: ["texture"]
extensions: ["tex", "atex"]
mime_types: []
platforms: ["Windows"]
developers: ["Square Enix"]
first_released: "<=2013"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "documentation"]
---

# TEX and ATEX textures (Final Fantasy XIV)

Textures of the online game Final Fantasy XIV. Both endings have the same layout. `.atex` files are used in visual effects, `.tex` files elsewhere.

## How to recognise it

There is no signature. Width, height, depth and the number of sizes stand at offsets 8, 10, 12 and 14. In TrID's sample files of `.atex` the first size starts at offset 80, right after the header.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [VFXEditor](https://github.com/0ceal0t/Dalamud-VFXEditor) | editor for the game's effects; imports and shows the textures |
| [Lumina](https://github.com/NotAdam/Lumina) | library that reads the game's files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`TextureDataFile.cs`](https://github.com/0ceal0t/Dalamud-VFXEditor/blob/49012104303caae373ac4b37b385a3affedca472/VFXEditor/Formats/TextureFormat/TextureDataFile.cs) and [`TextureManager.cs`](https://github.com/0ceal0t/Dalamud-VFXEditor/blob/49012104303caae373ac4b37b385a3affedca472/VFXEditor/Formats/TextureFormat/TextureManager.cs), VFXEditor
- [`TexFile.cs`](https://github.com/NotAdam/Lumina/blob/3c3ef0be5c7cd5a2aaf2cc7c67fdd2cc5605ac28/src/Lumina/Data/Files/TexFile.cs), Lumina
- [TrID's list](https://mark0.net/soft-trid-deflist.html)

## Samples

None recorded yet.

## Original software

- [Final Fantasy XIV benchmarks](https://archive.org/details/ffxiv-benchmarks): for Windows, 2013 and later: free test programs with parts of the game
- [Final Fantasy XIV: Dawntrail benchmark](https://archive.org/details/ffxiv-dawntrail-bench): 2024
- [Benchmark of today](http://na.finalfantasyxiv.com/benchmark/): the maker's page

The textures are packed in the folder `game/sqpack` and are not visible by name.

None of them was opened for this page.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): has the same kinds of blocks

## Technical specification

From the two readers. Numbers are little-endian. The header has 80 bytes:

| Offset | Size | Contents |
|---|---|---|
| 0 | 4 | flags. In hex: 400000 one dimension, 800000 two dimensions, 1000000 three dimensions, 2000000 cube map, 10000000 array of pictures |
| 4 | 4 | pixel format |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 2 | depth |
| 14 | 1 | number of sizes in the low 7 bits. The highest bit is not known |
| 15 | 1 | number of pictures in the array |
| 16 | 12 | three numbers: which size to use for each of three levels of detail |
| 28 | 52 | thirteen numbers: place of each size in the file |

| Pixel format (hex) | Meaning |
|---|---|
| 1130 | grey, 8 bits |
| 1131 | alpha, 8 bits |
| 1440 | B4G4R4A4 |
| 1441 | B5G5R5A1 |
| 1450 | B8G8R8A8 |
| 1451 | B8G8R8X8 |
| 2150 | R32, float |
| 2250 | R16G16, float |
| 2260 | R32G32, float |
| 2460 | R16G16B16A16, float |
| 2470 | R32G32B32A32, float |
| 3420, 3430, 3431 | BC1, BC2, BC3 |
| 4140, 4250 | depth: D16, D24S8 |
| 6120, 6230 | BC4, BC5 |
| 6330, 6432 | BC6H, BC7 |

The names are those of Direct3D (DXGI). They give the parts of a pixel from the lowest bit up.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia](https://en.wikipedia.org/wiki/Final_Fantasy_XIV)
- [`TextureDataFile.cs`](https://github.com/0ceal0t/Dalamud-VFXEditor/blob/49012104303caae373ac4b37b385a3affedca472/VFXEditor/Formats/TextureFormat/TextureDataFile.cs)
- [`TextureManager.cs`](https://github.com/0ceal0t/Dalamud-VFXEditor/blob/49012104303caae373ac4b37b385a3affedca472/VFXEditor/Formats/TextureFormat/TextureManager.cs)
- [`TexFile.cs`](https://github.com/NotAdam/Lumina/blob/3c3ef0be5c7cd5a2aaf2cc7c67fdd2cc5605ac28/src/Lumina/Data/Files/TexFile.cs)
- [TrID's list](https://mark0.net/soft-trid-deflist.html)
