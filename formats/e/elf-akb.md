---
id: elf-akb
name: "elf AI6WIN AKB"
also_known_as: ["AKB", "AKB+"]
kinds: ["raster"]
extensions: ["akb"]
mime_types: []
platforms: ["Windows"]
developers: ["elf"]
first_released: "<=2011"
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

# elf AI6WIN AKB

Pictures with 24 or 32 bits a pixel from visual novels by the Japanese maker elf, for its engine AI6WIN. Only the part of a picture that isn't empty is stored. A file can also hold only the changes to another picture.

## How to recognise it

Starts with `AKB` and a space, or with `AKB+`.

## Versions and variants

| Signature | Holds |
|---|---|
| `AKB` and a space | a whole picture |
| `AKB+` | the changes to another picture, with that picture's name |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both kinds |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns the picture into PNG |
| [elf-tools](https://github.com/nunuhara/elf-tools) | turns pictures of these games into PNG |
| [VisualNoveltools, `akb_tool.py`](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/AI6WIN/%E9%AC%BC%E4%BD%9C%20%E3%82%A2%E3%83%8B%E3%83%A1%E3%83%BC%E3%82%B7%E3%83%A7%E3%83%B3%E8%BF%BD%E5%8A%A0%E5%AE%8C%E5%85%A8%E7%89%88/akb_tool.py) | turns AKB into PNG and PNG into AKB |
| [ElfHub](https://github.com/TomorrowX6/ElfHub) | plays the games on phones and shows their pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageAKB.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Silky/ImageAKB.cs): a reader for both kinds
- [ElfHub, `ai6_rmt.c`](https://github.com/TomorrowX6/ElfHub/blob/24bffa89f93feb0fe59434d720643aaa16258034/engine/ai6_rmt.c): a reader for both kinds, with remarks on alpha
- [libai5, `akb.c`](https://github.com/nunuhara/libai5/blob/779913d775046787225b512b99f439639596d869/src/cg/akb.c): a reader for the first kind
- [arc_unpacker, `akb_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/silky/akb_image_decoder.cc): a further reader
- [ElfHub, list of games](https://github.com/TomorrowX6/ElfHub/blob/24bffa89f93feb0fe59434d720643aaa16258034/docs/elf_engine_audit.md): the games of the engine with their years

## Samples

None recorded yet.

## Original software

- [Elf in Wonderland](https://archive.org/details/elf-in-wonderland), elf, August 2011, a game that the maker gave away, for Windows. Whether it holds files of this kind was not checked

## Related formats

- [elf AI6WIN RMT](../e/elf-rmt.md): the older format of the engine
- [elf AI5WIN MMO](../e/elf-mmo.md): a format for AI5WIN with the same packing

## Technical specification

Numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | signature |
| 4 | 2 | width of the whole picture |
| 6 | 2 | height of the whole picture |
| 8 | 4 | flags; 40000000 hex: 24 bits a pixel, else 32 |
| 12 | 4 | colour for the rest of the picture: blue, green, red, alpha |
| 16 | 4 | left edge of the stored part |
| 20 | 4 | its top edge |
| 24 | 4 | its right edge |
| 28 | 4 | its bottom edge |
| 32 | 32 | only `AKB+`: name of the other picture |
| 32 or 64 | | packed pixels |

Right and bottom edge lie just outside the part. If the part has no width or no height, the picture is only the colour, or the other picture without a change.

The data is packed with LZSS. The rows are stored from the bottom up, but the differences run from the top down: in the top row every byte is added to the pixel on the left, in the others to the row above. A pixel is blue, green, red and, with 32 bits, alpha.

In `AKB+` the pure green pixels (blue 0, green 255, red 0) stand for "no change".

LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

## Open questions and notes

- The flag 80000000 hex is read in two ways. GARbro uses the alpha of a picture with 32 bits only if it is set. ElfHub says it marks a picture with a border and that alpha always counts, unless it is 0 in all pixels.
- ElfHub's reader also knows files made by a fan translation, in which the packed data is replaced by plain pixels after the letters `KYUU`.

## Sources

- [GARbro, `ImageAKB.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Silky/ImageAKB.cs)
- [ElfHub, `ai6_rmt.c`](https://github.com/TomorrowX6/ElfHub/blob/24bffa89f93feb0fe59434d720643aaa16258034/engine/ai6_rmt.c)
- [libai5, `akb.c`](https://github.com/nunuhara/libai5/blob/779913d775046787225b512b99f439639596d869/src/cg/akb.c)
- [arc_unpacker, `akb_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/silky/akb_image_decoder.cc)
- [ElfHub, list of games](https://github.com/TomorrowX6/ElfHub/blob/24bffa89f93feb0fe59434d720643aaa16258034/docs/elf_engine_audit.md)
