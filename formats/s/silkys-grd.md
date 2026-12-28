---
id: silkys-grd
name: "Silky's GRD (CMP_)"
also_known_as: ["GRD"]
kinds: ["raster"]
extensions: ["grd"]
mime_types: []
platforms: ["Windows"]
developers: ["Silky's"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# Silky's GRD (CMP_)

A whole Windows bitmap, packed with LZSS, from visual novels by the Japanese maker Silky's. The same wrapper is used for other files of the games.

## How to recognise it

Starts with `CMP_`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [VisualNoveltools, `ifl_tool_engine.py`](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/silky/flutter%20of%20birdsII%E3%80%80%E5%A4%A9%E4%BD%BF%E3%81%9F%E3%81%A1%E3%81%AE%E7%BF%BC/ifl_tool_engine.py) | unpacks the archives and, with `--decompress-grd`, the bitmaps in them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGRD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Silky/ImageGRD.cs): unpacks the file and reads the bitmap
- [VisualNoveltools, `ifl_tool_engine.py`](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/silky/flutter%20of%20birdsII%E3%80%80%E5%A4%A9%E4%BD%BF%E3%81%9F%E3%81%A1%E3%81%AE%E7%BF%BC/ifl_tool_engine.py): the wrapper with its fields, and a packer

## Samples

None recorded yet.

## Original software

GARbro's [list of games](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/docs/supported.html) puts Silky's IFLS archives, the kind these pictures come from, in three games: Flutter of Birds, Flutter of Birds II and Nikutai Ten'i.

The right edition was not found at archive.org, searched by the titles. It has [a copy of the first game](https://archive.org/details/v2379_r65881-JP) with other archives and the program `AI6WIN.exe`, a later engine. Perhaps a changed copy: a file `AI6WIN.exe.org` lies beside the program. The web archive has nothing of silkys.co.jp but its file for robots.

## Related formats

- [BMP](../b/bmp.md): what is inside
- [Silky's IGF (ZEUS)](../s/silkys-igf.md): another format from the same games

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `CMP_` |
| 4 | 4 | unpacked size, little-endian |
| 8 | 4 | not used |
| 12 | | a BMP file, packed with LZSS |

LZSS uses a window of 4,096 bytes, filled with spaces (20 hex), with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageGRD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Silky/ImageGRD.cs)
- [VisualNoveltools, `ifl_tool_engine.py`](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/silky/flutter%20of%20birdsII%E3%80%80%E5%A4%A9%E4%BD%BF%E3%81%9F%E3%81%A1%E3%81%AE%E7%BF%BC/ifl_tool_engine.py)
