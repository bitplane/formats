---
id: my-disney-kitchen-spri
name: "My Disney Kitchen SPRI picture"
also_known_as: []
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["spri"]
mime_types: []
platforms: ["Windows"]
developers: ["Disney Interactive"]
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
needs: ["documentation"]
---

# My Disney Kitchen SPRI picture

Sprites of the game My Disney Kitchen: 8-bit pictures with a palette, packed row by row. A packed row can refer to the row above it.

## How to recognise it

The letters `IRPS` (`SPRI` backwards) are at offset 4.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor, `Viewer_SHOP_SPRI_IRPS.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_SHOP_SPRI_IRPS.java): the header and the packing

## Samples

- On the disc `MDKitchen.iso` of the first item below, in `MDKitchen/Assets`: 58 files with the ending `.shop`, the kind that Game Extractor opens to show such pictures, for example `GMG.shop` and `MAC.shop`

## Original software

- [My Disney Kitchen](https://archive.org/details/my-disney-kitchen-d2654-1998), Windows, 1998, image of the CD
- [My Disney Kitchen](https://archive.org/details/MDKitchen), Windows, 1998
- [My Disney Kitchen](https://archive.org/details/MyDisneyKitchenDisneyInteractive1998), Windows; its page says 2002
- [My Disney Kitchen](https://archive.org/details/psx_diskitch), PlayStation, 2002

## Related formats

None known.

## Technical specification

Numbers have the low byte first, except the first one.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 1,280, high byte first |
| 4 | 4 | `IRPS` |
| 8 | 18 | 0 |
| 26 | 2 | height |
| 28 | 2 | width |
| 30 | 2 | 0 |
| 32 | 4 | not known |
| 36 | 1,024 | palette: 256 colours of 4 bytes, blue, green, red, opacity |
| 1,060 | | rows |

**Rows.** The top row comes first. Each row starts with 2 bytes, the number of packed bytes that follow for it. The packed bytes are a series of commands. The high 6 bits of a command are a number of pixels, and the low 2 bits say what to do:

| Low 2 bits | Meaning |
|---|---|
| 0 | copy this many pixels from the same place in the row above |
| 1 | this many clear pixels |
| 2 | one byte follows, repeat its colour this many times |
| 3 | this many bytes follow, one pixel each |

The number is used as it is; nothing is added to it.

## Open questions and notes

- A search of public code found no other reader.

## Sources

- Date, maker: [My Disney Kitchen at archive.org](https://archive.org/details/my-disney-kitchen-d2654-1998)
- [Game Extractor, `Viewer_SHOP_SPRI_IRPS.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_SHOP_SPRI_IRPS.java)
