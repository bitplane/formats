---
id: playdate-compiled-image
name: "Playdate compiled image"
also_known_as: ["PDI", "PDT", "Playdate image table"]
kinds: ["raster", "game graphics, sprite or bitmap font", "animation"]
extensions: ["pdi", "pdt"]
mime_types: []
platforms: ["Playdate"]
developers: ["Panic"]
first_released: "<=2022"
date_basis: "sourced limit: the year the console came out"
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

# Playdate compiled image

Pictures for games on the Playdate, a small console from Panic with a black and white screen. `.pdi` files hold one picture. `.pdt` files hold an image table: the frames of an animation or the tiles of a map.

## How to recognise it

A picture starts with `Playdate IMG`, a table with `Playdate IMT`.

## Versions and variants

| Kind | Holds |
|---|---|
| `.pdi` | one picture |
| `.pdt`, sequence | numbered pictures, which may differ in size |
| `.pdt`, matrix | a grid of pictures of one size |

Both kinds of file can be compressed.

## What opens it

| Program | What it does |
|---|---|
| [`pdi2png.py`](https://github.com/jaames/playdate-reverse-engineering/blob/e7be3ff0141b7cd3b9f008737eda1f0539aca45c/tools/pdi2png.py) (open source, Python) | turns `.pdi` into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

Panic has not described the files, as far as is known. These were worked out by others:

- [playdate-reverse-engineering: pdi](https://github.com/jaames/playdate-reverse-engineering/blob/e7be3ff0141b7cd3b9f008737eda1f0539aca45c/formats/pdi.md): one picture, with its cells
- [playdate-reverse-engineering: pdt](https://github.com/jaames/playdate-reverse-engineering/blob/e7be3ff0141b7cd3b9f008737eda1f0539aca45c/formats/pdt.md): image tables

## Samples

None recorded yet.

## Original software

The compiler `pdc` from Panic's development kit makes the files. No link was checked.

## Related formats

Other formats with the extension `.pdt`: [RealLive PDT](../r/reallive-pdt-g00.md) and [UK2 engine image](../u/uk2-engine-image.md). `.pdi` is also used for [NAPLPS](../n/naplps.md) files.

## Technical specification

All numbers are little-endian. Both files start with 12 letters and 4 bytes of flags. If the top bit of the flags (`80000000`) is set, the file is compressed. Another 16 bytes follow, and everything after them is one zlib stream:

| Offset | Size | Meaning |
|---|---|---|
| 16 | 4 | size of the data when unpacked |
| 20 | 4 | width; in a table, of the first picture |
| 24 | 4 | height; the same |
| 28 | 4 | `.pdi`: seen as 0. `.pdt`: number of pictures |

A `.pdi` then holds one cell.

A `.pdt` holds the number of pictures and the number of pictures in a row (2 bytes each). In a sequence both are the same. A list of 4-byte places follows, for the second picture up to the last and for the end of the data. They count from the end of the list. The first picture starts right there, so its place is not stored. Then come the cells.

### Cell

The empty edges of a picture are cut off before it is stored. The cell says how much to add again.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | stored width |
| 2 | 2 | stored height |
| 4 | 2 | bytes per row, a multiple of 4 |
| 6 | 2 | empty columns on the left |
| 8 | 2 | empty columns on the right |
| 10 | 2 | empty rows at the top |
| 12 | 2 | empty rows at the bottom |
| 14 | 2 | flags; if one of the lowest two bits is set, there is a mask |
| 16 | | pixels, then the mask |

The full width is left + stored width + right, and the full height is top + stored height + bottom.

Pixels have one bit each: 0 is black, 1 is white. The left pixel is the top bit of a byte. The mask has the same size, and there 1 is opaque and 0 transparent.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: Playdate](https://en.wikipedia.org/wiki/Playdate_(console)) (year the console came out, maker)
- [playdate-reverse-engineering: pdi](https://github.com/jaames/playdate-reverse-engineering/blob/e7be3ff0141b7cd3b9f008737eda1f0539aca45c/formats/pdi.md), [pdt](https://github.com/jaames/playdate-reverse-engineering/blob/e7be3ff0141b7cd3b9f008737eda1f0539aca45c/formats/pdt.md)
- [playdate-reverse-engineering: `pdi2png.py`](https://github.com/jaames/playdate-reverse-engineering/blob/e7be3ff0141b7cd3b9f008737eda1f0539aca45c/tools/pdi2png.py) (order of the bits)
