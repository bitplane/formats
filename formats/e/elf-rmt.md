---
id: elf-rmt
name: "elf AI6WIN RMT"
also_known_as: ["RMT"]
kinds: ["raster"]
extensions: ["rmt"]
mime_types: []
platforms: ["Windows"]
developers: ["elf"]
first_released: "<=2008"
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

# elf AI6WIN RMT

Pictures with 32 bits a pixel from visual novels by the Japanese maker elf, for its engine AI6WIN. Newer games of the same engine use [AKB](../e/elf-akb.md) instead.

## How to recognise it

Starts with `RMT` and a space.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [ElfHub](https://github.com/TomorrowX6/ElfHub) | plays the games on phones and shows their pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageRMT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/elf/ImageRMT.cs): header and pixels
- [ElfHub, `ai6_rmt.c`](https://github.com/TomorrowX6/ElfHub/blob/24bffa89f93feb0fe59434d720643aaa16258034/engine/ai6_rmt.c): a second reader, which agrees. It also takes a zero byte in place of the space
- [ElfHub, list of games](https://github.com/TomorrowX6/ElfHub/blob/24bffa89f93feb0fe59434d720643aaa16258034/docs/elf_engine_audit.md): the games of the engine with their years

## Samples

None recorded yet.

## Original software

- [Elf in Wonderland](https://archive.org/details/elf-in-wonderland), elf, August 2011, a game that the maker gave away, for Windows. Whether it holds files of this kind was not checked

## Related formats

- [elf AI6WIN AKB](../e/elf-akb.md): the later format, with the same steps

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `RMT` and a space |
| 4 | 4 | place from the left |
| 8 | 4 | place from the top |
| 12 | 4 | width |
| 16 | 4 | height |
| 20 | | packed pixels |

Numbers are little-endian. The data is packed with LZSS. In the unpacked data every byte is a difference. In the first row it is added to the byte of the pixel on the left; in the other rows it is added to the row before. A pixel is blue, green, red and alpha. The bottom row comes first.

LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

## Open questions and notes

None recorded yet.

## Sources

- [GARbro, `ImageRMT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/elf/ImageRMT.cs)
- [ElfHub, `ai6_rmt.c`](https://github.com/TomorrowX6/ElfHub/blob/24bffa89f93feb0fe59434d720643aaa16258034/engine/ai6_rmt.c)
- [ElfHub, list of games](https://github.com/TomorrowX6/ElfHub/blob/24bffa89f93feb0fe59434d720643aaa16258034/docs/elf_engine_audit.md)
