---
id: elf-gp8
name: "elf AI5WIN picture with palette (GP8)"
also_known_as: ["GP8"]
kinds: ["raster"]
extensions: ["gp8"]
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

# elf AI5WIN picture with palette (GP8)

Pictures with 256 colours from visual novels by the Japanese maker elf, for its engine AI5WIN.

## How to recognise it

There is no signature. The first 8 bytes are place and size; a palette with four bytes a colour follows.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [elf-tools](https://github.com/nunuhara/elf-tools) | turns pictures of these games into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [libai5, `gp8.c`](https://github.com/nunuhara/libai5/blob/779913d775046787225b512b99f439639596d869/src/cg/gp8.c): the reader behind elf-tools
- [GARbro, `ImageGP8.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/elf/ImageGP8.cs): a second reader

## Samples

None recorded yet.

## Original software

- [Kawarazaki-ke no Ichizoku](https://archive.org/details/Kawarazaki-ke_no_Ichizoku_Japan), elf, 1997, the CD-ROM for Windows 95. Whether it holds files of this kind was not checked

## Related formats

- [elf AI5WIN picture (G16, G24, G32)](../e/elf-g24.md): the same without a palette
- [elf AI5WIN GPX](../e/elf-gpx.md): another format with a palette from these games
- [elf AI5WIN mask (MSK)](../e/elf-msk.md): masks for these pictures

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | place from the left |
| 2 | 2 | place from the top |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 1024 | 256 colours: blue, green, red and a byte that isn't used |
| 1032 | | one byte a pixel, packed with LZSS |

Numbers are little-endian. The bottom row comes first.

LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

## Open questions and notes

- libai5 fills the rows up to a multiple of 4 bytes, as in the formats without a palette. GARbro takes them without filling. For a width that is a multiple of 4 there is no difference.

## Sources

- Date: no source
- [libai5, `gp8.c`](https://github.com/nunuhara/libai5/blob/779913d775046787225b512b99f439639596d869/src/cg/gp8.c)
- [GARbro, `ImageGP8.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/elf/ImageGP8.cs)
