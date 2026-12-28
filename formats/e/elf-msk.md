---
id: elf-msk
name: "elf AI5WIN mask (MSK)"
also_known_as: ["MSK/AI5", "MSK/G16"]
kinds: ["raster"]
extensions: ["msk"]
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

# elf AI5WIN mask (MSK)

Masks that say how much of a picture can be seen, from visual novels by the Japanese maker elf with the engine AI5WIN. Two different layouts have the same ending.

## How to recognise it

There is no signature. If the file is exactly 4 bytes longer than the product of its first two numbers, it is the plain kind.

## Versions and variants

| Kind | Header | Data |
|---|---|---|
| plain | width, height | one byte a pixel, values from 0 to 8 |
| packed | place, width, height | LZSS, one byte a pixel, 0 to 255 |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageG24.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/elf/ImageG24.cs): the plain kind
- [GARbro, `ImageGP8.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/elf/ImageGP8.cs): the packed kind. A search of public code found only ports of this reader, and libai5 has none.

## Samples

None recorded yet.

## Original software

- [Kawarazaki-ke no Ichizoku](https://archive.org/details/Kawarazaki-ke_no_Ichizoku_Japan), elf, 1997, the CD-ROM for Windows 95. Whether it holds files of this kind was not checked

## Related formats

- [elf AI5WIN picture (G16, G24, G32)](../e/elf-g24.md) and [elf AI5WIN picture with palette (GP8)](../e/elf-gp8.md): the pictures the masks belong to
- [Silky's mask (Rmsk)](../s/silkys-rmsk.md): another format for masks with the same ending

## Technical specification

All numbers are little-endian with 2 bytes each.

**Plain:** width, height, then the pixels with the top row first. The value 0 becomes black and 8 white; the steps between are even.

**Packed:** place from the left, place from the top, width, height, then LZSS data from offset 8. The bottom row comes first.

LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageG24.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/elf/ImageG24.cs)
- [GARbro, `ImageGP8.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/elf/ImageGP8.cs)
