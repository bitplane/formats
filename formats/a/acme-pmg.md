---
id: acme-pmg
name: "Acme PMG picture"
also_known_as: ["PMG"]
kinds: ["raster"]
extensions: ["pmg"]
mime_types: []
platforms: ["Windows"]
developers: ["Acme"]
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

# Acme PMG picture

A packed picture in full colour, used in visual novels of the Japanese maker Acme. Blue, green and red are packed one after another as three separate planes.

## How to recognise it

There is no signature. The first four bytes are the width divided by 4. The same number must stand again at 0x14 + the number at 0x0C + the number at 0x10, where the second plane starts.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImagePMG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Acme/ImagePMG.cs): header and unpacking

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for "Acme" and the names of two of its games. The address of the maker's site was not found.

## Related formats

- [Acme ARD picture](../a/acme-ard.md): the plain format of the same maker
- [PMG Designer](../p/pmg-designer.md): another format with this ending

## Technical specification

The file holds three planes: blue, green, red. Each has its own header. All numbers have 4 bytes, the low byte first.

| Offset | Meaning |
|---|---|
| 0x00 | width ÷ 4 |
| 0x04 | height |
| 0x08 | length of the bit part |
| 0x0C | length of the bit part and the code part together |
| 0x10 | length of the pixel part |
| 0x14 | the three parts, in this order |

**Unpacking.** The work goes row by row from the top, in groups of 4 pixels.

1. Keep one code byte for each group of the row. All are 0 at the start of a plane.
2. For each group take one bit from the bit part, the highest bit of a byte first. The bits run on from row to row. If the bit is 1, XOR the kept code byte with the next byte of the code part.
3. The code byte makes two pairs of pixels: first with its upper half, then with its lower half.
4. The value 0 means: take the next two bytes from the pixel part. Every other value copies two pixels of the same plane from above or from the left:

| Value | Rows up | Pixels to the left |
|---|---|---|
| 1, 2, 3 | 0 | 2, 4, 8 |
| 4, 5 | 1 | 0, 2 |
| 6, 7, 8 | 2 | 0, 2, 4 |
| 9, 10, 11 | 4 | 0, 2, 4 |
| 12, 13, 14 | 8 | 0, 2, 4 |
| 15 | 16 | 0 |

## Open questions and notes

- GARbro starts the bits of the second and third plane at a new byte, but goes on at the bit position where the plane before ended. This only matters if the number of groups can't be divided by 8.
- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImagePMG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Acme/ImagePMG.cs)
