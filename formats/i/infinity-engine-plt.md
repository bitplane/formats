---
id: infinity-engine-plt
name: "Infinity Engine paper doll (PLT)"
also_known_as: ["PLT V1"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["plt"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["BioWare"]
first_released: "<=1998"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Infinity Engine paper doll (PLT)

The picture of a character in the inventory screen of Baldur's Gate and later games with BioWare's Infinity Engine. Skin, hair, metal, leather and clothes have no fixed colour. The file says which material a pixel has and how bright it is, and the game puts in the colours that the player chose.

## How to recognise it

The file starts with `PLT ` and `V1  `.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Near Infinity](https://github.com/NearInfinityBrowser/NearInfinity) | shows it with colours to choose |
| [GemRB](https://github.com/gemrb/gemrb) | an open rebuild of the engine that reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [IESDP: PLT V1](https://gibberlings3.github.io/iesdp/file_formats/ie_formats/plt_v1.htm): layout and list of materials
- [`PltResource.java`](https://github.com/NearInfinityBrowser/NearInfinity/blob/50021b834e0360c6400a6a818626b50edabdd868/src/org/infinity/resource/graphics/PltResource.java) of Near Infinity
- [`PLTImporter.cpp`](https://github.com/gemrb/gemrb/blob/b64fc12440c66ed853b6ccb5a875dcc277da0ae6/gemrb/plugins/PLTImporter/PLTImporter.cpp) of GemRB

## Samples

None recorded yet.

## Original software

- [demo of Baldur's Gate](https://archive.org/details/BALDUR), Windows, 1998
- [Baldur's Gate](https://archive.org/details/rootifera-baldur-s-gate-1998), Windows, 1998, five discs
- [demo of Baldur's Gate II: Shadows of Amn](https://archive.org/details/bg2demo), 2000

None of them was opened for this page.

## Related formats

- [Infinity Engine MOS](../i/infinity-engine-mos.md) and [Infinity Engine TIS](../i/infinity-engine-tis.md): background pictures of the same engine

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `PLT ` |
| 4 | 4 | `V1  ` |
| 8 | 8 | four 2-byte numbers of unknown meaning |
| 16 | 4 | width |
| 20 | 4 | height |
| 24 | width × height × 2 | pixels |

Pixels run from left to right, rows from the bottom up. Each pixel has two bytes: first the brightness (a column of 0 to 255 in a colour table), then the material.

| Material | Meaning |
|---|---|
| 0 | skin |
| 1 | hair |
| 2 | metal |
| 3 | leather |
| 4 | metal |
| 5 | minor colour |
| 6 | major colour |
| 7–127 | shadow |

From 128 on the list repeats, so the top bit can be ignored. The colours are rows of the game's picture `MPAL256.bmp`. GemRB leaves out pixels with brightness 255.

## Open questions and notes

None recorded yet.

## Sources

- <https://en.wikipedia.org/wiki/Baldur%27s_Gate_(video_game)>: year of the game
- [IESDP: PLT V1](https://gibberlings3.github.io/iesdp/file_formats/ie_formats/plt_v1.htm)
- [`PltResource.java`](https://github.com/NearInfinityBrowser/NearInfinity/blob/50021b834e0360c6400a6a818626b50edabdd868/src/org/infinity/resource/graphics/PltResource.java)
- [`PLTImporter.cpp`](https://github.com/gemrb/gemrb/blob/b64fc12440c66ed853b6ccb5a875dcc277da0ae6/gemrb/plugins/PLTImporter/PLTImporter.cpp)
