---
id: elf-gcc
name: "elf GCC (G24n, G24m, R24n, R24m)"
also_known_as: ["GCC"]
kinds: ["raster"]
extensions: ["gcc"]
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

# elf GCC (G24n, G24m, R24n, R24m)

Pictures with 24 bits a pixel from visual novels by the Japanese maker elf, for its engine AI5WIN. The colours are packed with LZSS or with a stronger method that sorts blocks first. A mask can be part of the file.

## How to recognise it

Starts with `G24n`, `G24m`, `R24n` or `R24m`.

## Versions and variants

| Signature | Colours | Mask |
|---|---|---|
| `G24n` | LZSS | no |
| `G24m` | LZSS | yes |
| `R24n` | sorted blocks | no |
| `R24m` | sorted blocks | yes |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all four kinds |
| [elf-tools](https://github.com/nunuhara/elf-tools) | turns pictures of these games into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGCC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/elf/ImageGCC.cs): a reader for the whole format
- [libai5, `gcc.c`](https://github.com/nunuhara/libai5/blob/779913d775046787225b512b99f439639596d869/src/cg/gcc.c): the reader behind elf-tools; its own note says it was made from GARbro's

## Samples

None recorded yet.

## Original software

- [Changed copy: Kawarazaki-ke no Ichizoku](https://archive.org/details/kawarazakike-no-ichizoku), elf, the edition of 2003 for Windows XP, with `GCC.ARC`. By its description it was made to run without an installation and patched for newer and for non-Japanese versions of Windows; no unchanged copy of this edition was found
- [Kawarazaki-ke no Ichizoku](https://archive.org/details/Kawarazaki-ke_no_Ichizoku_Japan), elf, 1997, the CD-ROM for Windows 95. Whether it holds files of this kind was not checked

## Related formats

- [elf GPR (R15n, R15m)](../e/elf-gpr.md): named in the same way, with 15 bits a pixel
- [elf AI5WIN picture (G16, G24, G32)](../e/elf-g24.md): the older format without a signature

## Technical specification

Numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | signature |
| 4 | 2 | place from the left |
| 6 | 2 | place from the top |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 4 | with a mask: its place, counted from offset 32 |
| 16 | 4 | `R24`: distance from the start of the data to its bytes |
| 20 | | data, if there is no mask |
| 24 | 2 | width of the mask |
| 26 | 2 | height of the mask |
| 28 | 4 | distance from the start of the mask to its bytes |
| 32 | | data, if there is a mask |

Pixels are blue, green, red without filled rows. The bottom row comes first.

**G24** is packed with LZSS. LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

**The mask** has flags at its start and bytes further on. Flags are read from the lowest bit. 0: one byte is taken. 1: a count follows in the flags and one byte is taken and repeated. The bottom row comes first here too. The mask is as large as the whole screen, not the picture. The part that belongs to the picture lies at the place in the header. If the mask is too small for that, readers leave it out.

**A count** is an Elias gamma code: the 0 bits up to the next 1 are counted, and as many bits follow below a leading 1.

### R24

Here too, flags stand at the start of the data and bytes at a distance. The picture is cut into pieces of 65,535 bytes. Each starts with a flag.

- **0:** the piece is made of whole pixels. 0 and three bytes are one pixel; 1, a count and three bytes are a repeated pixel.
- **1:** the piece is sorted with a Burrows-Wheeler transform. Its unpacked form has a place (2 bytes) and then the sorted bytes. To undo it, a list of the places of all bytes is made, sorted by the value of the byte and, for equal values, by place. With *p* = list[place], the byte at *p* is written, then *p* becomes list[*p*], and so on until the piece is full.

The unpacked form, with its 2 bytes for the place, is packed with two lists of the 16 values used last, one for runs and one for single bytes. At the start of each piece both lists hold 0 to 15 in this order. Places in a list are counted from 0. Each step starts with a flag:

| Flags | Meaning |
|---|---|
| `0`, `1`, count n | the byte at place n of the list for single bytes |
| `0`, `0`, then a value | one byte |
| `1`, count, `1` | a run of the first byte of the list for runs |
| `1`, count, `0`, `1`, count n | a run of the byte at place n of that list |
| `1`, count, `0`, `0`, then a value | a run of another byte |

A value is `0` and a byte of the file, or `1`, a count and a flag: the byte before plus the count, or minus it if the flag is 1. The byte before the first is taken as 255. A byte that was used moves to the front of its list, and after a run also to the front of the list for single bytes. A byte that wasn't in a list comes to the front, and the last one drops out.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageGCC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/elf/ImageGCC.cs)
- [libai5, `gcc.c`](https://github.com/nunuhara/libai5/blob/779913d775046787225b512b99f439639596d869/src/cg/gcc.c)
