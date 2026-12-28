---
id: eugen-tgv
name: "Eugen Systems texture (.tgv)"
also_known_as: ["TGV"]
kinds: ["raster", "texture"]
extensions: ["tgv"]
mime_types: []
platforms: ["Windows"]
developers: ["Eugen Systems"]
first_released: "<=2014"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# Eugen Systems texture (.tgv)

Textures of the strategy game Wargame: Red Dragon (2014) by Eugen Systems, stored in its `.ppk` archives. A file holds all sizes of a picture, and each of them can be packed with zlib.

## How to recognise it

The file starts with the number 2 in 4 bytes. The name of the kind of pixels stands as text at offset 28.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [wgrd-cons-parsers](https://github.com/ev1313/wgrd-cons-parsers) | takes the files apart and puts them together again |
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [wgrd-cons-parsers, `tgv.py`](https://github.com/ev1313/wgrd-cons-parsers/blob/6231b97101df593971939a6b05701b58ca374e00/src/wgrd_cons_parsers/tgv.py): the whole file
- [Game Extractor, `Viewer_PPK_PRXYPCPC_TGV.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PPK_PRXYPCPC_TGV.java): the header and the pixels
- [wgrd-modding-suite, `tgv.cpp`](https://github.com/ev1313/wgrd-modding-suite/blob/4ed404290ad0884af275b6e63e90ceda560b74e2/src/files/tgv.cpp): only how to recognise a file

## Samples

None recorded yet.

## Original software

- [Wargame: Red Dragon at Steam](https://store.steampowered.com/app/251060/Wargame_Red_Dragon/), Eugen Systems, for Windows, for sale

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 2, the version |
| 4 | 4 | 1 if the data are packed, 0 if not |
| 8 | 4 | width |
| 12 | 4 | height |
| 16 | 4 | width again |
| 20 | 4 | height again |
| 24 | 2 | number of sizes |
| 26 | 2 | length of the name of the kind |
| 28 | | name of the kind of pixels, then zeros |
| | 16 | checksum |
| | 4 for each size | place of the data, from the start of the file |
| | 4 for each size | length of the data |

The smallest size comes first in both lists and the full size last.

The names are `DXT1_SRGB`, `DXT1`, `DXT5_SRGB`, `DXT5`, `DXT5_LIN`, `A8R8G8B8_LIN`, `A8R8G8B8_SRGB` and `L8`. In the two DXT methods the usual 4 × 4 blocks follow. `L8` has one byte for each pixel.

Packed data start with `ZIPO` and the unpacked length in 4 bytes, and a zlib stream follows. The top row comes first.

## Open questions and notes

- The readers fill up the name differently: Game Extractor to a multiple of 4 bytes, wgrd-cons-parsers so that the checksum starts at a multiple of 8.
- For `A8R8G8B8` Game Extractor reads the bytes as opacity, red, green, blue. No second reader of the pixels was found to check this.

## Sources

- <https://en.wikipedia.org/wiki/Wargame:_Red_Dragon>
- [wgrd-cons-parsers, `tgv.py`](https://github.com/ev1313/wgrd-cons-parsers/blob/6231b97101df593971939a6b05701b58ca374e00/src/wgrd_cons_parsers/tgv.py)
- [Game Extractor, `Viewer_PPK_PRXYPCPC_TGV.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PPK_PRXYPCPC_TGV.java)
- [wgrd-modding-suite, `tgv.cpp`](https://github.com/ev1313/wgrd-modding-suite/blob/4ed404290ad0884af275b6e63e90ceda560b74e2/src/files/tgv.cpp)
