---
id: silkys-igf
name: "Silky's IGF (ZEUS)"
also_known_as: ["IGF", "ZEUS"]
kinds: ["raster"]
extensions: ["igf"]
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

# Silky's IGF (ZEUS)

Pictures from visual novels by the Japanese maker Silky's. The pixels of a Windows bitmap stand behind a short header, plain or packed with LZSS.

## How to recognise it

Starts with `ZEUS`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [VisualNoveltools, `igf_tool.py`](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/silky/flutter%20of%20birdsII%E3%80%80%E5%A4%A9%E4%BD%BF%E3%81%9F%E3%81%A1%E3%81%AE%E7%BF%BC/igf_tool.py) | turns IGF into PNG and PNG into IGF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageIGF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Silky/ImageIGF.cs): header, packing and the three depths
- [VisualNoveltools, `igf_tool.py`](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/silky/flutter%20of%20birdsII%E3%80%80%E5%A4%A9%E4%BD%BF%E3%81%9F%E3%81%A1%E3%81%AE%E7%BF%BC/igf_tool.py): a reader and writer for all three depths

## Samples

None recorded yet.

## Original software

GARbro's [list of games](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/docs/supported.html) puts Silky's IFLS archives, the kind these pictures come from, in three games: Flutter of Birds, Flutter of Birds II and Nikutai Ten'i.

The right edition was not found at archive.org, searched by the titles. It has [a copy of the first game](https://archive.org/details/v2379_r65881-JP) with other archives and the program `AI6WIN.exe`, a later engine. Perhaps a changed copy: a file `AI6WIN.exe.org` lies beside the program. The web archive has nothing of silkys.co.jp but its file for robots.

## Related formats

- [Silky's GRD (CMP_)](../s/silkys-grd.md): a packed bitmap from the same games

## Technical specification

Numbers are little-endian, 4 bytes each.

| Offset | Meaning |
|---|---|
| 0 | `ZEUS` |
| 4 | width |
| 8 | height |
| 12 | unpacked size |
| 16 | lowest byte: bits a pixel, 0 stands for 32; highest bit: packed |
| 20 | pixels |

Pixels are blue, green, red and, with 32 bits, alpha. With 8 bits there is no palette in the file: GARbro shows it in grey, and `igf_tool.py` says the palette is kept elsewhere. The bottom row comes first.

LZSS uses a window of 4,096 bytes, filled with spaces (20 hex), with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

## Open questions and notes

- `igf_tool.py` fills the rows up to a multiple of 4 bytes, GARbro doesn't.
- `igf_tool.py` takes pure green (red 0, green 255, blue 0) as clear.

## Sources

- Date: no source
- [GARbro, `ImageIGF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Silky/ImageIGF.cs)
- [VisualNoveltools, `igf_tool.py`](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/silky/flutter%20of%20birdsII%E3%80%80%E5%A4%A9%E4%BD%BF%E3%81%9F%E3%81%A1%E3%81%AE%E7%BF%BC/igf_tool.py)
