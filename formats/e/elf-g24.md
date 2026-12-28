---
id: elf-g24
name: "elf AI5WIN picture (G16, G24, G32)"
also_known_as: ["G16", "G24", "G32"]
kinds: ["raster"]
extensions: ["g16", "g24", "g32"]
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

# elf AI5WIN picture (G16, G24, G32)

Pictures without a palette from visual novels by the Japanese maker elf, for its engines AI5WIN and AI6WIN. The number in the ending is the number of bits a pixel. The pixels of a Windows bitmap are packed with LZSS behind a very short header.

## How to recognise it

There is no signature. The ending tells the kind. The first 8 bytes are place and size.

## Versions and variants

| Ending | Pixel |
|---|---|
| `.g16` | 2 bytes: from the top, one bit that isn't used, then 5 bits each for red, green and blue |
| `.g24` | blue, green, red |
| `.g32` | blue, green, red, alpha |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all three |
| [elf-tools](https://github.com/nunuhara/elf-tools) | turns pictures of these games into PNG and back |
| [ElfHub](https://github.com/TomorrowX6/ElfHub) | plays the games on phones and shows their pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [libai5, `g16_24_32.c`](https://github.com/nunuhara/libai5/blob/779913d775046787225b512b99f439639596d869/src/cg/g16_24_32.c): the reader and writer behind elf-tools
- [GARbro, `ImageG24.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/elf/ImageG24.cs): a second reader
- [ElfHub, `ai6_rmt.c`](https://github.com/TomorrowX6/ElfHub/blob/24bffa89f93feb0fe59434d720643aaa16258034/engine/ai6_rmt.c): a third reader. It finds the kind without the ending, from the unpacked size

## Samples

None recorded yet.

## Original software

- [Kawarazaki-ke no Ichizoku](https://archive.org/details/Kawarazaki-ke_no_Ichizoku_Japan), elf, 1997, the CD-ROM for Windows 95. Whether it holds files of this kind was not checked

## Related formats

- [elf AI5WIN picture with palette (GP8)](../e/elf-gp8.md): the same with a palette
- [elf AI5WIN mask (MSK)](../e/elf-msk.md): masks for these pictures
- [elf GCC (G24n, G24m, R24n, R24m)](../e/elf-gcc.md): a later format with its own signature

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | place from the left |
| 2 | 2 | place from the top |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | | pixels, packed with LZSS |

Numbers are little-endian. The unpacked rows are filled up to a multiple of 4 bytes, and the bottom row comes first.

LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [libai5, `g16_24_32.c`](https://github.com/nunuhara/libai5/blob/779913d775046787225b512b99f439639596d869/src/cg/g16_24_32.c)
- [GARbro, `ImageG24.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/elf/ImageG24.cs)
- [ElfHub, `ai6_rmt.c`](https://github.com/TomorrowX6/ElfHub/blob/24bffa89f93feb0fe59434d720643aaa16258034/engine/ai6_rmt.c)
