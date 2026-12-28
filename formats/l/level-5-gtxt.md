---
id: level-5-gtxt
name: "GTXT texture (Professor Layton, Nintendo DS)"
also_known_as: ["GPLT", "LT", "LP"]
kinds: ["texture"]
extensions: ["lt", "lp"]
mime_types: []
platforms: ["Nintendo DS"]
developers: ["Level-5"]
first_released: "<=2009"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# GTXT texture (Professor Layton, Nintendo DS)

The pictures of Professor Layton and the Last Specter on the Nintendo DS. A picture is a pair of files: `.lt` has the tiles and the map, `.lp` the palette. The later files with `LIMG` are nearly the same in one piece.

## How to recognise it

The file `.lt` begins with the text `GTXT`, the file `.lp` with `GPLT`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Level5/plugin_level5/NDS/Image/Gtxt.cs) (Windows, Linux, macOS) | shows, exports and replaces the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2, `Gtxt.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Level5/plugin_level5/NDS/Image/Gtxt.cs) and [`GtxtSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Level5/plugin_level5/NDS/Image/GtxtSupport.cs): the only reader found

## Samples

None recorded yet.

## Original software

- [El profesor Layton y la llamada del espectro](https://archive.org/details/profesor-layton-y-la-llamada-del-espectro-spain) (Level-5, Nintendo DS): the Spanish edition of the Last Specter

It was not opened for this page.

## Related formats

- [LIMG picture (Level-5, Nintendo DS)](../l/level-5-limg.md): the later format

## Technical specification

Numbers have 2 bytes, low byte first, except where said.

The file `.lt`:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `GTXT` |
| 0x04 | 1 | format of the pixels |
| 0x05 | 3 | not known |
| 0x08 | 2 + 2 | stored width, stored height |
| 0x0C | 2 + 2 | width, height |
| 0x10 | 2 + 2 | place and number of entries of a first unknown table (8 bytes each) |
| 0x14 | 2 + 2 | the same for a second one (3 bytes each) |
| 0x18 | 2 + 2 | place of the map and number of its entries |
| 0x1C | 4 | place of the tiles |
| 0x20 | 2 | number of tiles |
| 0x22 | 2 | not known |

The map has 2 bytes for each tile of the picture: its number, counted from 0. The number −1 is an empty tile. The tiles have 8 × 8 pixels, row by row. Formats 3 and 19 are 8 bits for a pixel, and 2 is 4 bits with the left pixel in the low half. 4 has the index in the low 3 bits and alpha in the high 5, and 5 has the index in the low 5 bits and alpha in the high 3.

When it writes a file, the reader makes the stored width a power of two and the stored height a multiple of 8.

The file `.lp`: `GPLT`, number of colours, format of the palette, and the colours. Format 8 is 2 bytes for a colour: from the top 1 bit of alpha, 5 of blue, 5 of green, 5 of red.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia, Professor Layton and the Last Specter](https://en.wikipedia.org/wiki/Professor_Layton_and_the_Last_Specter): the game came out in 2009
- [Kuriimu2, `Gtxt.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Level5/plugin_level5/NDS/Image/Gtxt.cs)
- [`GtxtSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Level5/plugin_level5/NDS/Image/GtxtSupport.cs)
