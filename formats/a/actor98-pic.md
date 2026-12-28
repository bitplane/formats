---
id: actor98-pic
name: "Actor98 PIC picture"
also_known_as: ["PIC", "Actor98"]
kinds: ["raster"]
extensions: ["pic"]
mime_types: []
platforms: ["NEC PC-98"]
developers: ["Grocer"]
first_released: "<=1994"
date_basis: "sourced limit: the year of the game"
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

# Actor98 PIC picture

A picture with 16 colours for the PC-98, used by the visual novel maker Grocer. The header has the name `Actor98`.

## How to recognise it

The first four bytes are the number 1. The text `Actor98` stands at offset 16.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImagePIC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Grocer/ImagePIC.cs): header, palette and unpacking

## Samples

None recorded yet.

## Original software

A program called Actor98 is in the [Neo Kobe set for the PC-98](https://archive.org/details/NeoKobe-NecPc-98012017-11-17) at the Internet Archive, twice: [one copy](https://archive.org/download/NeoKobe-NecPc-98012017-11-17/Utility.zip/%5BUtility%5D%2FActor98%2FActor98%20%5BFD%5D.zip) (562,060 bytes) and [another](https://archive.org/download/NeoKobe-NecPc-98012017-11-17/Utility.zip/%5BUtility%5D%2FActor98%2FActor98%20%5BFD%5D%20%5BSet%201%5D.zip) (976,860 bytes). By its name it is the one that wrote these files, but neither was opened for this page.

## Related formats

None known.

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | 1 |
| 0x04 | 12 | not known |
| 0x10 | 7 | `Actor98` |
| 0x17 | 10 | not known |
| 0x21 | 48 | 16 colours of green, red, blue, one byte each with values from 0 to 15 |
| 0x51 | 2 | not known |
| 0x53 | 2 | width ÷ 8 |
| 0x55 | 2 | height |
| 0x57 | | packed rows |

The rows go from top to bottom. Each row has four planes, one after another. Plane 0 is the lowest bit of the colour, and the highest bit of a byte is the pixel on the left. The bytes of a plane are packed like this:

| Byte | What follows | Meaning |
|---|---|---|
| 1 | a count, a value | a run of the value |
| 2 | a count | copy from the same plane, two rows above |
| 3, 4, 5 | a count | copy from plane 0, 1 or 2 of this row |
| 6 | a byte | that byte as it is |
| other | | the byte itself |

A copy is taken from the same place in the row.

## Open questions and notes

- Who made the program Actor98 wasn't found
- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [Neo Kobe set for the PC-98](https://archive.org/details/NeoKobe-NecPc-98012017-11-17): list of the files in `Utility.zip`
- [GARbro, `ImagePIC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Grocer/ImagePIC.cs)
