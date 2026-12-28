---
id: csware-bpc
name: "C's ware BPC picture"
also_known_as: ["BPC"]
kinds: ["raster"]
extensions: ["bpc"]
mime_types: []
platforms: ["Windows"]
developers: ["C's ware"]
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

# C's ware BPC picture

A packed bitmap from visual novels of the Japanese maker C's ware, with 1, 8 or 24 bits for each pixel.

## How to recognise it

There is no text at the start. The first u32 is 40 (28 hex), so the file begins like the information header of a Windows bitmap. [BMP](../b/bmp.md) files without their file header start in the same way.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageBPC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/CsWare/ImageBPC.cs). A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

- [Desire](https://archive.org/details/desire-cd-disc-1-2), C's ware, June 1998, two CDs, for Windows
- [Re-Leaf Plus](https://archive.org/details/re-leaf-plus), C's ware, November 1998, for Windows
- [Fatal Relations](https://archive.org/details/fatal-relations-win-en-full-audio-version), the English edition, 1998, for Windows
- [Love Potion](https://archive.org/details/love-potion), the English edition, 1999, for Windows

None of them was opened for this page. Whether they hold pictures of this kind was not checked.

## Related formats

- [C's ware B5 picture](../c/csware-b5.md) and [CsWare GDT](../c/csware-gdt.md): other pictures by the same maker
- [BMP](../b/bmp.md): has the same header

## Technical specification

Low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 40, size of the header |
| 4 | 4 | width |
| 8 | 4 | height |
| 14 | 2 | bits for each pixel: 1, 8 or 24 |
| 40 | | palette, for 1 and 8 bits: 2 or 256 entries of B, G, R and an unused byte |

GARbro does not read the other fields. The pixels follow, with the bottom row first. The rows aren't filled up.

- **1 bit**: not packed.
- **8 bits**: a u32 with the packed size, then a marker byte, and if the marker is F5 (hex) a second byte. In the data that follow, the marker and then a number repeat the byte that stands before the marker. If the marker is F5, it only counts as one when the second byte comes after it; the number follows that.
- **24 bits**: the three colours are packed apart, each as above. First come three u32 with the packed sizes, then the three markers, then the three second bytes, then the data of the three planes.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageBPC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/CsWare/ImageBPC.cs)
