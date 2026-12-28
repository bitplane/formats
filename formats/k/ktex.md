---
id: ktex
name: "Klei texture"
also_known_as: ["KTEX", "Don't Starve texture"]
kinds: ["texture"]
extensions: ["tex"]
mime_types: []
platforms: ["Windows", "PlayStation 3", "Xbox 360"]
developers: ["Klei Entertainment"]
first_released: ""
date_basis: "no source"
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

# Klei texture

Texture of the game Don't Starve by Klei Entertainment. It holds one picture and its smaller copies, plain or packed as DXT.

## How to recognise it

The file starts with `KTEX`. The extension is `.tex`, which many other formats use too.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ktools](https://github.com/nsimplex/ktools/tree/a1d1362bdb2b9aa9146d7177fbf0e351eab414ba) | free; its program `ktech` changes the textures to PNG and back |

## Documentation

- [ktools: README](https://github.com/nsimplex/ktools/blob/a1d1362bdb2b9aa9146d7177fbf0e351eab414ba/README.md): what the tools do
- [ktools: specs.cpp](https://github.com/nsimplex/ktools/blob/a1d1362bdb2b9aa9146d7177fbf0e351eab414ba/src/common/ktex/specs.cpp): the fields of the header
- [ktools: ktex.cpp](https://github.com/nsimplex/ktools/blob/a1d1362bdb2b9aa9146d7177fbf0e351eab414ba/src/common/ktex/ktex.cpp): reading and writing, and the older form of the header

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): the common file for DXT textures

## Technical specification

From the source of ktools. After `KTEX` comes one 32-bit number with these fields, from the lowest bit up:

| Bits | Field | Values |
|---|---|---|
| 4 | platform | 0 default, 10 PlayStation 3, 11 Xbox 360, 12 PC |
| 5 | packing | 0 DXT1, 1 DXT3, 2 DXT5, 4 RGBA, 5 RGB |
| 4 | kind | 0 one-dimensional, 1 two-dimensional, 2 three-dimensional, 3 cube |
| 5 | number of pictures | the picture and its smaller copies |
| 2 | flags | normally all set |
| 12 | fill | all set |

The program tells the byte order from the fill bits. An older form has other widths: 3, 3, 3, 4 and 1 bits, then 18 bits of fill.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [ktools: README](https://github.com/nsimplex/ktools/blob/a1d1362bdb2b9aa9146d7177fbf0e351eab414ba/README.md)
- [ktools: specs.cpp](https://github.com/nsimplex/ktools/blob/a1d1362bdb2b9aa9146d7177fbf0e351eab414ba/src/common/ktex/specs.cpp)
- [ktools: ktex.cpp](https://github.com/nsimplex/ktools/blob/a1d1362bdb2b9aa9146d7177fbf0e351eab414ba/src/common/ktex/ktex.cpp)
