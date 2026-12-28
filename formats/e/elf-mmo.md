---
id: elf-mmo
name: "elf AI5WIN MMO"
also_known_as: ["MMO"]
kinds: ["raster"]
extensions: ["mmo"]
mime_types: []
platforms: ["Windows"]
developers: ["elf"]
first_released: "<=1999"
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

# elf AI5WIN MMO

Pictures with 24 bits a pixel from visual novels by the Japanese maker elf with the engine AI5WIN. The packing is that of [AKB](../e/elf-akb.md), but the header is another one.

## How to recognise it

Starts with `MMO` and a space.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the colours |
| [VisualNoveltools, `mmo2png.py`](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/AI5WIN/mmo%20format/mmo2png.py) | turns the picture into PNG, with its mask |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [VisualNoveltools, `mmo_common.py`](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/AI5WIN/mmo%20format/mmo_common.py): a reader made from the program of a game, with a note on each step
- [GARbro, `ImageMMO.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Silky/ImageMMO.cs): the header, read in part
- [ElfHub, list of games](https://github.com/TomorrowX6/ElfHub/blob/24bffa89f93feb0fe59434d720643aaa16258034/docs/elf_engine_audit.md): the games of the engine with their years

## Samples

None recorded yet.

## Original software

- [Kawarazaki-ke no Ichizoku](https://archive.org/details/Kawarazaki-ke_no_Ichizoku_Japan), elf, 1997, the CD-ROM for Windows 95. Whether it holds files of this kind was not checked

## Related formats

- [elf AI6WIN AKB](../e/elf-akb.md): the same packing in the next engine
- [elf AI5WIN picture (G16, G24, G32)](../e/elf-g24.md): an older format of the engine

## Technical specification

Numbers are little-endian, 4 bytes each.

| Offset | Meaning |
|---|---|
| 0 | `MMO` and a space |
| 4 | picture: left, top, right and bottom edge |
| 20 | mask: left, top, right and bottom edge |
| 36 | place of the mask, counted from offset 40; 0 if there is none |
| 40 | packed colours |

Right and bottom edge lie just outside. The game uses only the lower 2 bytes of an edge.

The colours are packed with LZSS. In the first row every byte is added to the pixel on the left, in the others to the row before. A pixel is blue, green and red. The bottom row comes first. The mask is a second LZSS stream with one byte a pixel and without differences.

LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

## Open questions and notes

- GARbro takes the last two edges of the mask for the width and height of the whole picture, and the place of the mask for unknown.
- The author of `mmo_common.py` says he had no file with a mask, so that part is read from the program only.
- GARbro names Silky's as the maker, the other tool an elf game.

## Sources

- [VisualNoveltools, `mmo_common.py`](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/AI5WIN/mmo%20format/mmo_common.py)
- [GARbro, `ImageMMO.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Silky/ImageMMO.cs)
- [ElfHub, list of games](https://github.com/TomorrowX6/ElfHub/blob/24bffa89f93feb0fe59434d720643aaa16258034/docs/elf_engine_audit.md)
