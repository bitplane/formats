---
id: discovery-pr1
name: "Discovery PR1 and AN1 picture"
also_known_as: ["PR1", "AN1"]
kinds: ["raster", "animation"]
extensions: ["pr1", "an1"]
mime_types: []
platforms: ["NEC PC-98"]
developers: ["Discovery"]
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
needs: ["date", "samples", "documentation"]
---

# Discovery PR1 and AN1 picture

Pictures with 16 colours for the PC-98 from the visual novel maker Discovery. AN1 files use the same packing for the small frames of an animation.

## How to recognise it

There is no signature. GARbro goes by the endings and the sizes in the header.

## Versions and variants

| Ending | Content |
|---|---|
| `.pr1` | one picture |
| `.an1` | frames of 32 × 32 pixels with a table before them |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both; the frames of an animation stand one below the other |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImagePR1.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Discovery/ImagePR1.cs): header, palette and unpacking
- [GARbro, `ImageAN1.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Discovery/ImageAN1.cs): the frames

## Samples

None recorded yet.

## Original software

- [Mirage](https://archive.org/details/mirage-pc98), Discovery, January 1992, for the PC-98
- [Red](https://archive.org/details/red-pc98), December 1992
- [Mirage 2](https://archive.org/details/mirage2-pc98), March 1994
- [Frontier](https://archive.org/details/frontier-pc98), August 1995. Whether these games hold pictures of this kind was not checked

## Related formats

None known.

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 1 | flags: bit 0 set = row by row, clear = column by column |
| 0x01 | 1 | number of the colour that is clear, FF = none |
| 0x02 | 4 | x, y on the screen, 2 bytes each |
| 0x06 | 2 | not known |
| 0x08 | 2 | width ÷ 8 |
| 0x0A | 2 | height |
| 0x0C | 48 | 16 colours of green, red, blue, one byte each with values from 0 to 15 |
| 0x3C | | packed pixels |

**Pixels.** A unit is 4 bytes, one for each plane, and gives 8 pixels in a row. Plane 0 is the lowest bit of the colour, and the highest bit of a byte is the pixel on the left. The units run in rows from the top, or in columns from top to bottom.

**Packing.** There are four stores with room for 256 units each. Each control byte has three parts: the lower 5 bits + 1 are the number of units to write, n. Bit 5 says if units are new or come from a store. The upper two bits, g, choose the store.

| Bit 5 | g | Meaning |
|---|---|---|
| 0 | 0 | n new units follow. They are written and added to store 0 |
| 0 | 1, 2, 3 | a pattern of 1, 2 or 4 new units follows (fewer if n is smaller). It is repeated until n units are written, and put into store g |
| 1 | 0 | n bytes follow, each the number of a unit in store 0 |
| 1 | 1, 2, 3 | one byte follows, the number of a unit in store g. From there the units of its pattern of 1, 2 or 4 are used in a circle until n are written |

Each pattern takes a place of 1, 2 or 4 units in its store, also when it is shorter. After 256 units a store is filled again from the start.

**AN1.** The unpacked planes hold a table first. The 2 bytes at offset 2 of plane 0 are the number of frames. The frames start in each plane at number × 22 + 6. Each has 32 rows of 4 bytes. The meaning of the table isn't known.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImagePR1.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Discovery/ImagePR1.cs)
- [GARbro, `ImageAN1.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Discovery/ImageAN1.cs)
