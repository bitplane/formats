---
id: heroes-3-def
name: "Heroes of Might and Magic III sprite (DEF, D32)"
also_known_as: ["DEF", "D32"]
kinds: ["game graphics, sprite or bitmap font", "animation"]
extensions: ["def", "d32"]
mime_types: []
platforms: ["Windows"]
developers: ["New World Computing"]
first_released: "<=1999"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "specification"]
---

# Heroes of Might and Magic III sprite (DEF, D32)

Moving pictures of the strategy game Heroes of Might and Magic III: creatures, heroes, things on the map, ground, buttons and mouse pointers. A file holds groups of frames, such as walking or fighting. The fan-made extension HotA has added a second kind for true colour, D32.

## How to recognise it

A DEF file starts with a number from 0x40 to 0x49, with 4 bytes. A D32 file starts with `D32F`.

## Versions and variants

| Number | Used for |
|---|---|
| 0x40 | spells |
| 0x41 | sprites |
| 0x42 | creatures in battle |
| 0x43 | things on the map |
| 0x44 | heroes on the map |
| 0x45 | ground |
| 0x46 | mouse pointers |
| 0x47 | buttons and the like |
| 0x48 | single frames |
| 0x49 | heroes in battle |

A frame is packed in one of four ways, see below.

## What opens it

| Program | What it does |
|---|---|
| [VCMI](https://github.com/vcmi/vcmi) | a new engine for the game; reads DEF |
| [homm3data](https://github.com/Laserlicht/homm3data) | reads DEF and D32, writes DEF |
| [FreeHeroes](https://github.com/mapron/FreeHeroes) | reads and writes both |
| [lodextract](https://github.com/josch/lodextract) | takes DEF files apart |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- VCMI: [reader](https://github.com/vcmi/vcmi/blob/39c550700261f64216d3b5a01fb4e23acc6f3462/client/render/CDefFile.cpp), [its header file](https://github.com/vcmi/vcmi/blob/39c550700261f64216d3b5a01fb4e23acc6f3462/client/render/CDefFile.h) and [special colours](https://github.com/vcmi/vcmi/blob/39c550700261f64216d3b5a01fb4e23acc6f3462/clientsdl2/render/ScalableImage.cpp)
- homm3data: [reader and writer](https://github.com/Laserlicht/homm3data/blob/13edfe9d62cad3591e0380ecd1797e93a728f888/homm3data/deffile.py)
- FreeHeroes: [reader and writer](https://github.com/mapron/FreeHeroes/blob/01537e2a8f529285c43ffbda567c188450b0edbd/src/Gui/Resource/SpriteFile.cpp)
- lodextract: [reader](https://github.com/josch/lodextract/blob/3538f4d4dd5d00622f81fc1156d470c38613b576/defextract.py)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Heroes of Might and Magic III PCX](../h/heroes-3-pcx.md): single pictures of the same game
- [Heroes of Might and Magic II ICN](../h/heroes-2-icn.md)

## Technical specification

Numbers have the low byte first and 4 bytes, unless said otherwise.

**DEF header**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number from the table above |
| 4 | 4 | width |
| 8 | 4 | height |
| 12 | 4 | number of groups |
| 16 | 768 | palette: 256 colours of red, green, blue |
| 784 | | groups |

A group has its number (4 bytes), the number of its frames (4) and 8 bytes that nobody uses. Then come the names of all its frames, 13 bytes each, filled up with 0. After these come their offsets, 4 bytes each, counted from the start of the file. Several frames can share one offset.

**Frame**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size of the data |
| 4 | 4 | way of packing, 0 to 3 |
| 8 | 4 | full width |
| 12 | 4 | full height |
| 16 | 4 | width of the stored part |
| 20 | 4 | height of the stored part |
| 24 | 4 | empty columns to its left, with sign |
| 28 | 4 | empty rows above it, with sign |
| 32 | | data |

Two files that the game seems not to use, `SGTWMTA.DEF` and `SGTWMTB.DEF`, have only the first 16 bytes. Readers notice it because the stored part would be larger than the full size. Then the stored part is the full size.

**Data.** Rows run from top to bottom. The offsets in it count from the start of the data.

| Way | Content |
|---|---|
| 0 | one byte for each pixel |
| 1 | an offset of 4 bytes for each row. A row is made of pairs: a colour and a length less 1. The colour 255 means that so many plain pixels follow |
| 2 | an offset of 2 bytes for each row. A row is made of single bytes: the upper 3 bits are the colour, the lower 5 the length less 1. The colour 7 means that so many plain pixels follow |
| 3 | the bytes of way 2, but each row is cut into pieces of 32 pixels. There is an offset of 2 bytes for each piece, row by row |

So in ways 2 and 3 only the colours 0 to 6 can be packed as runs.

**Special colours.** The first eight colours of the palette aren't shown as they are:

| Colour | In the palette | Shown as |
|---|---|---|
| 0 | 0, 255, 255 | see-through |
| 1 | 255, 150, 255 | edge of a shadow, black at a quarter |
| 2 | 255, 100, 255 | the same, for unexplored ground |
| 3 | 255, 50, 255 | shadow, black at half, for unexplored ground |
| 4 | 255, 0, 255 | shadow, black at half |
| 5 | 255, 255, 0 | mark around a chosen creature, or colour of the owner |
| 6 | 180, 0, 255 | shadow under the mark |
| 7 | 0, 255, 0 | edge of a shadow under the mark |

According to VCMI the game seems to change 0, 1 and 4 always, and the others only when the palette has about that colour there.

**D32**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `D32F` |
| 4 | 4 | 1 |
| 8 | 4 | 24 |
| 12 | 4 | width |
| 16 | 4 | height |
| 20 | 4 | number of groups |
| 24 | 4 | 8 |
| 28 | 4 | not known |

A group has a header of 16 bytes: its size (17 × number of frames + 16), its number, the number of frames and 4. Names and offsets follow as in a DEF file. A frame has 40 bytes in front of its pixels: bits for a pixel (32), size of the pixels, full width, full height, stored width, stored height, empty columns, empty rows, 8, and a number that is 0 or 1. The pixels are blue, green, red and opacity, and the lowest row comes first.

## Open questions and notes

- VCMI reads ways 2 and 3 from the first offset of the picture or row and goes on from there. The other readers go to every offset. For files without gaps the result is the same.
- FreeHeroes gives colours 2 and 3 other strengths of shadow (0x50 and 0x60 of 255) than the others (0x40 and 0x80).

## Sources

- Date: <https://en.wikipedia.org/wiki/Heroes_of_Might_and_Magic_III>
- [reader](https://github.com/vcmi/vcmi/blob/39c550700261f64216d3b5a01fb4e23acc6f3462/client/render/CDefFile.cpp)
- [its header file](https://github.com/vcmi/vcmi/blob/39c550700261f64216d3b5a01fb4e23acc6f3462/client/render/CDefFile.h)
- [special colours](https://github.com/vcmi/vcmi/blob/39c550700261f64216d3b5a01fb4e23acc6f3462/clientsdl2/render/ScalableImage.cpp)
- [reader and writer](https://github.com/Laserlicht/homm3data/blob/13edfe9d62cad3591e0380ecd1797e93a728f888/homm3data/deffile.py)
- [reader and writer](https://github.com/mapron/FreeHeroes/blob/01537e2a8f529285c43ffbda567c188450b0edbd/src/Gui/Resource/SpriteFile.cpp)
- [reader](https://github.com/josch/lodextract/blob/3538f4d4dd5d00622f81fc1156d470c38613b576/defextract.py)
