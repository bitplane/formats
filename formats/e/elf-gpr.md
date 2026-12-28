---
id: elf-gpr
name: "elf GPR (R15n, R15m)"
also_known_as: ["GPR"]
kinds: ["raster"]
extensions: ["gpr"]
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

# elf GPR (R15n, R15m)

Pictures with 15 bits a pixel from Windows games of the Japanese maker elf with the engine AI5WIN. The packing is a larger form of the one of [GPX](../e/elf-gpx.md). A mask can be part of the file.

## How to recognise it

Starts with `R15n` (without a mask) or `R15m` (with a mask).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [elf-tools](https://github.com/nunuhara/elf-tools) | turns pictures of these games into PNG |
| [ElfHub](https://github.com/TomorrowX6/ElfHub) | plays the games on phones; it has a copy of libai5 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [libai5, `gpr.c`](https://github.com/nunuhara/libai5/blob/779913d775046787225b512b99f439639596d869/src/cg/gpr.c): the reader behind elf-tools. A search of public code found no other reader, only copies.
- [libai5, `gpx.c`](https://github.com/nunuhara/libai5/blob/779913d775046787225b512b99f439639596d869/src/cg/gpx.c): the copies, which both formats share

## Samples

None recorded yet.

## Original software

- [Kawarazaki-ke no Ichizoku](https://archive.org/details/Kawarazaki-ke_no_Ichizoku_Japan), elf, 1997, the CD-ROM for Windows 95. Whether it holds files of this kind was not checked

## Related formats

- [elf AI5WIN GPX](../e/elf-gpx.md): the packing in its simple form
- [elf GCC (G24n, G24m, R24n, R24m)](../e/elf-gcc.md): named in the same way, with 24 bits a pixel
- [Silky's mask (Rmsk)](../s/silkys-rmsk.md): a mask with the same header and packing

## Technical specification

Numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | signature |
| 4 | 2 | place from the left |
| 6 | 2 | place from the top |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 2 | 1: pixels stored by columns; 2: mask stored by columns |
| 14 | | `R15n`: pixels |
| 14 | 4 | `R15m`: place of the mask in the file |
| 18 | | `R15m`: pixels |

The pixels are a stream of bits. Each step starts with 1 bits, at most two:

- **`0`:** a pixel of 15 bits: 5 each for red, green and blue, with red on top
- **`10`:** 6 bits follow: the place of one pixel nearby that is copied
- **`11`:** a copy with a distance and a length, as described for [elf AI5WIN GPX](../e/elf-gpx.md)

The places nearby are, in this order: 1, 2, 3 and 4 to the left; then for each of the six rows above, from the nearest on, the nine places from 4 to the right to 4 to the left. That makes 58. The last six lie seven rows up.

The mask has one byte a pixel and is packed exactly like GPX. A value is 0 for solid to 32 (20 hex) for clear.

In a picture stored by columns, rows and columns change places.

## Open questions and notes

- For the last six places nearby libai5 has two lists: from 1 to the left to 4 to the right for rows, and 1, 0, 1, -2, -3, -4 for columns. The second has the 1 twice, which looks like a slip.

## Sources

- Date: no source
- [libai5, `gpr.c`](https://github.com/nunuhara/libai5/blob/779913d775046787225b512b99f439639596d869/src/cg/gpr.c)
- [libai5, `gpx.c`](https://github.com/nunuhara/libai5/blob/779913d775046787225b512b99f439639596d869/src/cg/gpx.c)
