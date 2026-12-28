---
id: advgsys-packed-bitmap
name: "ADVGSys packed bitmap"
also_known_as: ["BMP/ADVG"]
kinds: ["raster"]
extensions: ["bmp"]
mime_types: []
platforms: ["Windows"]
developers: ["ADVGSys"]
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

# ADVGSys packed bitmap

A Windows bitmap packed with LZSS, used by the visual novel engine ADVGSys. The file keeps the ending `.bmp`, though normal programs can't open it.

## How to recognise it

The letters `BM` stand at offset 5, and the lower half of the byte at offset 4 is F. A normal bitmap has `BM` at offset 0.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | unpacks and shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageBMP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/ADVGSys/ImageBMP.cs): the check and the place where the packed data start

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for "ADVGSys" and "ADVG". The address of the maker's site was not found.

## Related formats

- [BMP](../b/bmp.md): the format inside

## Technical specification

- Offset 0, 4 bytes: not known. GARbro skips them.
- Offset 4 to the end: a whole [BMP](../b/bmp.md) file, packed with LZSS.

LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

The check at the start follows from this: the first flag byte is at offset 4, and F in its lower half says that the first four bytes are plain. So the start of the BMP file can be read behind it.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageBMP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/ADVGSys/ImageBMP.cs)
