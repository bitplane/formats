---
id: paprika-np
name: "Paprika NP picture"
also_known_as: ["NP"]
kinds: ["raster", "animation"]
extensions: ["pic"]
mime_types: []
platforms: ["Windows"]
developers: ["Paprika"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# Paprika NP picture

One or more pictures with 24 bits per pixel from the visual novel maker Paprika. They are packed with an LZ method whose codes adapt to the data.

## How to recognise it

The file starts with `NP`; the next 2 bytes hold the number of pictures, often 1.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the first picture; its reader doesn't look finished, see the notes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageNP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Paprika/ImageNP.cs): header and packing

## Samples

None recorded yet.

## Original software

Not found. The sources name no game.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | `NP` |
| 0x02 | 2 | number of pictures |
| 0x04 | 4 | width |
| 0x08 | 4 | height |
| 0x0C | 4 | where the data of the first picture start |

GARbro doesn't read the places of further pictures. At the start of the data stand the unpacked length and the packed length, 4 bytes each. The packed data follow. The first 28 unpacked bytes are skipped; their meaning isn't known. Then come the pixels: blue, green, red, the top row first, without padding.

**Packing.** The bits are read from the highest one of each byte. The text below is what GARbro's code appears to mean; it has slips (see the notes), and no second source was found.

There are 274 symbols. They stand in a list that is sorted by how often they are used. A code gives a place in that list. It starts with 4 bits, the number of a group. A group has a start and a number of further bits; the place is the start plus these bits. At first the groups are:

| Group | Bits | Start (hex) |
|---|---|---|
| 0 | 2 | 0 |
| 1 | 3 | 4 |
| 2 | 3 | C |
| 3 to 12 | 4 | 14, 24, 34 and so on up to A4 |
| 13 | 5 | B4 |
| 14 | 5 | D4 |
| 15 | 5 | F4 |

The list starts as (hex): 100 to 10F; 0, 20, 30, FF; then the other numbers from 1 to FE in rising order; then 110 and 111.

| Symbol | Meaning |
|---|---|
| 0 to 255 | a plain byte |
| 256 to 263 | a copy of 4 to 11 bytes |
| 264 to 271 | a copy; 1 to 8 further bits (one more for each symbol) are added to 12, 14, 18, 26, 42, 74, 138 or 266 to give the length |
| 272 | new groups and a new list |
| 273 | end of a block; the next code starts at a new byte |

- *Distance of a copy.* It follows the length. 3 bits d give a base of 0, 1, 2, 4, 8, 16, 32 or 64 and a number of extra bits e of 0, 0, 1, 2, 3, 4, 5 or 6. Then e + 9 bits follow. The distance is base × 512 plus these bits, in bytes; 1 is the last byte. It is 65,535 bytes at most.
- *New list.* Each use of a symbol is counted. At symbol 272 the symbols are sorted, the most used first; if two are equal, the higher symbol comes first. Then all counts are halved. For the 16 groups follow 16 numbers, each as a count of 0 bits before a 1. Each number is added to the number of bits of the group before (the first starts from 0). The groups start one after the other: each has room for 2 to the power of its bits.

## Open questions and notes

- GARbro's reader moves on by 4 bytes too many after a copy, puts only one value of the copy into its memory of past bytes, and starts to sort at a wrong place. So it can't show normal files right.
- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageNP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Paprika/ImageNP.cs)
