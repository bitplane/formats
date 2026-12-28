---
id: elf-gpx
name: "elf AI5WIN GPX"
also_known_as: ["GPX"]
kinds: ["raster"]
extensions: ["gpx"]
mime_types: []
platforms: ["Windows"]
developers: ["elf"]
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

# elf AI5WIN GPX

Pictures with 236 colours from Windows games of the Japanese maker elf with the engine AI5WIN. The packing copies parts of the picture that lie to the left or a few rows higher.

## How to recognise it

There is no signature. The first 8 bytes are place and size, and the palette starts at offset 10.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [elf-tools](https://github.com/nunuhara/elf-tools) | turns pictures of these games into PNG |
| [ElfHub](https://github.com/TomorrowX6/ElfHub) | plays the games on phones; it has a copy of libai5 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [libai5, `gpx.c`](https://github.com/nunuhara/libai5/blob/779913d775046787225b512b99f439639596d869/src/cg/gpx.c): the reader behind elf-tools. A search of public code found no other reader, only copies.

## Samples

None recorded yet.

## Original software

- [Kawarazaki-ke no Ichizoku](https://archive.org/details/Kawarazaki-ke_no_Ichizoku_Japan), elf, 1997, the CD-ROM for Windows 95. Whether it holds files of this kind was not checked

## Related formats

- [elf GPR (R15n, R15m)](../e/elf-gpr.md): the same packing for 15 bits a pixel
- [Silky's mask (Rmsk)](../s/silkys-rmsk.md): masks with the same packing
- [Elf GP4 (GP4, ADA)](../e/elf-gp4.md): the older format for the PC-98

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | place from the left |
| 2 | 2 | place from the top |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 2 | not 0: stored column by column |
| 10 | 708 | 236 colours: red, green, blue |
| 718 | | packed pixels |

Numbers are little-endian. The colours in the file have the numbers 10 to 245. The ones below and above aren't in the file.

The data is a stream of bits, read from the highest bit of each byte. A picture stored by rows starts at the top left and goes row by row. Each step starts with one bit:

- **1:** 8 bits follow, the number of one pixel's colour
- **0:** a copy; a distance and a length follow

| Bits | Rows up | Place in the row |
|---|---|---|
| `1`, `0`, 3 bits | 0 | 1, 2, 4, 6, 8, 12, 16 or 20 to the left |
| `1`, `1`, 4 bits | 1 | from the table |
| `0`, `1`, 1 bit n, 4 bits | n + 2 | from the table |
| `0`, `0`, 2 bits n, 4 bits | n + 4 | from the table |

The table for the 4 bits is: -20, -16, -12, -8, -6, -4, -2, -1, 0, 1, 2, 4, 6, 8, 12, 16.

The length depends on the number of 0 bits before the next 1. After five of them no 1 follows.

| 0 bits | Bits that follow | Length |
|---|---|---|
| 0 | 1 | 2 to 3 |
| 1 | 2 | 4 to 7 |
| 2 | 3 | 8 to 15 |
| 3 | 6 | 16 to 79 |
| 4 | 8 | 80 to 335 |
| 5 | 10 | 336 to 1,359 |

In a picture stored by columns, rows and columns change places.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [libai5, `gpx.c`](https://github.com/nunuhara/libai5/blob/779913d775046787225b512b99f439639596d869/src/cg/gpx.c)
