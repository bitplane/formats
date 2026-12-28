---
id: level-5-limg
name: "LIMG picture (Level-5, Nintendo DS)"
also_known_as: ["CIMG"]
kinds: ["texture"]
extensions: ["cimg"]
mime_types: []
platforms: ["Nintendo DS"]
developers: ["Level-5"]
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
needs: ["date", "samples", "original software"]
---

# LIMG picture (Level-5, Nintendo DS)

The picture format of the later games by Level-5 on the Nintendo DS. Palette, map and tiles are in one file.

## How to recognise it

Begins with the text `LIMG`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Level5/plugin_level5/NDS/Image/Limg.cs) (Windows, Linux, macOS) | shows, exports and replaces the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2, `Limg.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Level5/plugin_level5/NDS/Image/Limg.cs) and [`LimgSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Level5/plugin_level5/NDS/Image/LimgSupport.cs): the reader this page follows
- [Kuriimu, `CIMG.cs`](https://github.com/IcySon55/Kuriimu/blob/ebfbf8de50755cc32a7e1ea4aee394628d49d3d2/src/image/image_cimg/CIMG.cs): the older version of the same reader

## Samples

None recorded yet.

## Original software

- [Professor Layton and the Unwound Future](https://archive.org/details/professor-layton-and-the-unwound-future.-nintendo-ds) (Level-5, Nintendo DS)
- [Professor Layton and Pandora's Box](https://archive.org/details/nds-professor-layton-and-pandoras-box) (Nintendo DS)
- [Inazuma Eleven](https://archive.org/details/056-inazuma-eleven) (Nintendo DS)
- [Inazuma Eleven 3: Sekai e no Chousen!! The Ogre](https://archive.org/details/055-inazuma-eleven-3-sekai-e-no-chousen-the-ogre) (Nintendo DS)

The sources name no game, so it isn't known which of these have LIMG files. None of them was opened for this page.

## Related formats

- [GTXT texture (Professor Layton, Nintendo DS)](../l/level-5-gtxt.md): the earlier format, with two files

## Technical specification

Numbers have 2 bytes, low byte first, except where said.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `LIMG` |
| 0x04 | 4 | place of the palette |
| 0x08 | 2 + 2 | place and number of entries of a first unknown table (8 bytes each) |
| 0x0C | 2 + 2 | the same for a second one (3 bytes each) |
| 0x10 | 2 + 2 | place of the map and number of its entries |
| 0x14 | 2 + 2 | place of the tiles and their number |
| 0x18 | 2 | format of the pixels |
| 0x1A | 2 | number of colours |
| 0x1C | 2 + 2 | width, height |
| 0x20 | 2 + 2 | stored width, stored height |
| 0x24 | 12 | not known |

The map has 2 bytes for each tile of the picture: the number of a tile, counted from 0. The tiles have 8 × 8 pixels, row by row.

| Format | Pixels |
|---|---|
| 0 | 4 bits |
| 1 | 8 bits |
| 2 | 8 bits: 3 of the index and 5 of alpha |

A colour has 2 bytes: from the top one free bit, 5 bits of blue, 5 of green, 5 of red.

## Open questions and notes

- For format 2 the reader takes the index from the high bits. In [GTXT texture (Professor Layton, Nintendo DS)](../l/level-5-gtxt.md) and [CHNK texture (Metal Max 3)](../m/metal-max-chnk.md) it is in the low ones.

## Sources

- Date: no source
- [Kuriimu2, `Limg.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Level5/plugin_level5/NDS/Image/Limg.cs)
- [`LimgSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Level5/plugin_level5/NDS/Image/LimgSupport.cs)
- [Kuriimu, `CIMG.cs`](https://github.com/IcySon55/Kuriimu/blob/ebfbf8de50755cc32a7e1ea4aee394628d49d3d2/src/image/image_cimg/CIMG.cs)
