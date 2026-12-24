---
id: blitz-basic-shape
name: "Blitz Basic shape"
also_known_as: ["Blitz 2 shape"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: [".shp"]
mime_types: []
platforms: ["Amiga"]
developers: []
first_released: "unknown"
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "documentation"]
---

# Blitz Basic shape

One or more small pictures ("shapes") of Blitz Basic on the Amiga, each a copy of the structure in memory with its bit planes. The colours are not in the file.

## How to recognise it

There is no signature. The width at position 0 must agree with the bytes per row at position 6.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [shp2ilbm 1.1](https://aminet.net/gfx/conv/shp2ilbm.readme) | changes shapes into ILBM pictures; comes with its source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [shp2ilbm 1.1](https://aminet.net/gfx/conv/shp2ilbm.readme) by Fredrik Wikstrom, with source code

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [AmiBlitz2 bitmap](../a/amiblitz2-bitmap.md): a bitmap of AmiBlitz
- [ILBM](../i/ilbm.md): the format shapes are changed to

## Technical specification

From the source of shp2ilbm. No second reader was found. High byte first. Each shape has 32 bytes in front:

| Position | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | 2 | number of bit planes |
| 6 | 2 | bytes per row of one plane: the width filled up to 16 pixels |
| 8 | 2 | size for the blitter: height × 64 plus the 16-bit words of a row that is 16 pixels wider |
| 10 | 2 | x position of the handle, signed |
| 12 | 2 | y position of the handle, signed |
| 14 | 4 | address of the pixels in memory, no use in a file |
| 18 | 4 | address of the mask in memory, no use in a file |
| 22 | 2 | bytes of one plane |
| 24 | 2 | the same for a picture one pixel wider, filled up again to 16 pixels |
| 26 | 2 | bytes of all planes |
| 28 | 2 | the same for a picture one pixel wider |
| 30 | 2 | not used |

Then come the bit planes, the whole first plane first, not packed. The next shape follows at once, up to the end of the file. The mask is not saved: a pixel is see-through if it is 0 in all planes.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [shp2ilbm 1.1](https://aminet.net/gfx/conv/shp2ilbm.readme)
