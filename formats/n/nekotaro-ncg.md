---
id: nekotaro-ncg
name: "Nekotaro NCG picture"
also_known_as: ["NCG"]
kinds: ["raster"]
extensions: ["ncg"]
mime_types: []
platforms: ["NEC PC-98"]
developers: ["Nekotaro"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# Nekotaro NCG picture

A picture with 16 colours for the PC-98, from games made with the Nekotaro engine. It is built from small blocks that are stamped onto the picture in many places.

## How to recognise it

There is no signature. GARbro goes by the ending `.ncg`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageNCG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Nekotaro/ImageNCG.cs): palette and blocks
- [GARbro, `ArcNSC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Nekotaro/ArcNSC.cs): the archive around these pictures, with the date

## Samples

None recorded yet.

## Original software

Not found. The titles of the known games were searched on archive.org without success. The web archive's list of the maker's site could not be read.

## Related formats

- [Nekotaro GCmp picture](../n/nekotaro-gcmp.md): the picture format of the later engine for Windows

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | x on the screen ÷ 8 |
| 1 | 1 | y on the screen ÷ 2 |
| 2 | 1 | width ÷ 8 |
| 3 | 1 | height ÷ 2 |
| 4 | 48 | 16 colours, scrambled |
| 52 | | three parts with blocks |

**Palette.** A colour has 3 bytes in the order green, red, blue. To read a value, turn all bits of the byte round (255 less the byte) and take away the code of a letter; keep 8 bits. The result is 0 to 15. The letters are those of `NEKOTARO`, again and again, one letter per value. But they are dealt out in the order blue, red, green: the first colour uses N for blue, E for red and K for green, the second one O, T and A.

**Blocks.** A block byte holds one bit for each of 8 pixels, the highest bit on the left. The four planes together give the number of the colour; plane 0 gives its lowest bit. The top row comes first.

*Part 1: blocks of 8 × 2 pixels.* A block has 8 bytes: for each plane from 0 to 3, the upper row and then the lower one. Then follow the places where it is used. A place starts with a control byte:

- FF hex: this part ends.
- 7F hex: the next block follows.
- Otherwise the lower 6 bits and the next byte give a place of 14 bits, high part first. Its rest by 80, times 8, is x. The place divided by 80, times 2, is y. The grid always has 80 blocks in a row, no matter how wide the picture is. The upper 2 bits say what follows:

| Bits | Meaning |
|---|---|
| 0 | a width and a height, one byte each, in blocks: fill that area |
| 1 | a count: that many blocks to the right |
| 2 | a count: that many blocks down |
| 3 | nothing: one block |

*Part 2: blocks of 4 × 2 pixels.* A block has 4 bytes, one per plane; the upper half is the upper row. Then follow places:

- FF hex: this part ends.
- FE hex: the next block follows.
- Otherwise the lower 7 bits and the next byte give a place of 15 bits. The grid has 160 blocks in a row: the rest by 160, times 4, is x; the place divided by 160, times 2, is y. Bit 7 of the control byte clear: a count follows, and that many blocks go down. Bit 7 set: one block.

*Part 3: the rest.* Go through the picture in blocks of 4 × 2 pixels, from left to right and from top to bottom. For each block that no part has filled yet, 4 bytes follow, as in part 2.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageNCG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Nekotaro/ImageNCG.cs)
- [GARbro, `ArcNSC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Nekotaro/ArcNSC.cs)
