---
id: blitz-basic-shape
name: "Blitz Basic shape"
also_known_as: ["Blitz 2 shape"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["shp"]
mime_types: []
platforms: ["Amiga"]
developers: ["Acid Software"]
first_released: "<=1997"
date_basis: "sourced limit: the year of the CD with samples"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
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

From the CD of [Ultimate Blitz Basic 2.1](https://archive.org/details/ultimate-blitz-basic-v2_1):

- Folder `BLITZ2_PDDISK_1/ZOMBIES`: [`SCORE.SHP`](https://archive.org/download/ultimate-blitz-basic-v2_1/Ultimate%20Blitz%20Basic%202.1%20%281997%29%28Acid%20Software%29.iso/BLITZ2_PDDISK_1/ZOMBIES/SCORE.SHP) (600 bytes), [`THROWN.SHP`](https://archive.org/download/ultimate-blitz-basic-v2_1/Ultimate%20Blitz%20Basic%202.1%20%281997%29%28Acid%20Software%29.iso/BLITZ2_PDDISK_1/ZOMBIES/THROWN.SHP) (928 bytes), [`BLOOD.SHP`](https://archive.org/download/ultimate-blitz-basic-v2_1/Ultimate%20Blitz%20Basic%202.1%20%281997%29%28Acid%20Software%29.iso/BLITZ2_PDDISK_1/ZOMBIES/BLOOD.SHP) (960 bytes), [`ZOMBIES2.SHP`](https://archive.org/download/ultimate-blitz-basic-v2_1/Ultimate%20Blitz%20Basic%202.1%20%281997%29%28Acid%20Software%29.iso/BLITZ2_PDDISK_1/ZOMBIES/ZOMBIES2.SHP) (27,872 bytes)
- Folder `BLITZ2_PDDISK_2/BUZZBAR`: [`SHARDS.SHAPES`](https://archive.org/download/ultimate-blitz-basic-v2_1/Ultimate%20Blitz%20Basic%202.1%20%281997%29%28Acid%20Software%29.iso/BLITZ2_PDDISK_2/BUZZBAR/SHARDS.SHAPES) (440 bytes) and [`BOMBS.SHAPES`](https://archive.org/download/ultimate-blitz-basic-v2_1/Ultimate%20Blitz%20Basic%202.1%20%281997%29%28Acid%20Software%29.iso/BLITZ2_PDDISK_2/BUZZBAR/BOMBS.SHAPES) (450 bytes)

## Original software

- [Ultimate Blitz Basic 2.1](https://archive.org/details/ultimate-blitz-basic-v2_1) (Acid Software, 1997, Amiga): the CD
- [Blitz Basic 2, reference manual](https://archive.org/details/blitz-basic-2-reference-manual) (1992)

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

- Date, as a limit: [Ultimate Blitz Basic 2.1](https://archive.org/details/ultimate-blitz-basic-v2_1), 1997; the language itself is of 1990, says [Wikipedia](https://en.wikipedia.org/wiki/Blitz_BASIC)
- [shp2ilbm 1.1](https://aminet.net/gfx/conv/shp2ilbm.readme)
