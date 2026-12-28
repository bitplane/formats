---
id: csware-b5
name: "C's ware B5 picture"
also_known_as: ["B5"]
kinds: ["raster"]
extensions: ["b5"]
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

# C's ware B5 picture

A picture with 15-bit colour from visual novels of the Japanese maker C's ware.

## How to recognise it

Starts with `b5` and a third letter. If that letter is `w` the colours are in the normal order; with any other, red and blue are exchanged.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageB5.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/CsWare/ImageB5.cs). A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

- [Desire](https://archive.org/details/desire-cd-disc-1-2), C's ware, June 1998, two CDs, for Windows
- [Re-Leaf Plus](https://archive.org/details/re-leaf-plus), C's ware, November 1998, for Windows
- [Fatal Relations](https://archive.org/details/fatal-relations-win-en-full-audio-version), the English edition, 1998, for Windows
- [Love Potion](https://archive.org/details/love-potion), the English edition, 1999, for Windows

None of them was opened for this page. Whether they hold pictures of this kind was not checked.

## Related formats

- [C's ware BPC picture](../c/csware-bpc.md) and [CsWare GDT](../c/csware-gdt.md): other pictures by the same maker

## Technical specification

Low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `b5` |
| 2 | 1 | `w`, or another letter: red and blue are exchanged |
| 3 | 1 | 0 |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | | the pixels |

The data are u16 values, and the rows go from the top down.

- If the highest bit is set, the value is one pixel, with 5 bits for each colour.
- If not, it is a copy of pixels that are already there. The low byte is the number of pixels. The high byte, 0 to 127, picks the place to copy from: 0 to 7 are 1 to 8 pixels back; the rest are eight groups of 15, one for each of the eight rows above, the nearest row first, and in a group the places go from 6 pixels to the right to 8 pixels to the left.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageB5.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/CsWare/ImageB5.cs)
