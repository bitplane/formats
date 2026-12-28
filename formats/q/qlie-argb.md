---
id: qlie-argb
name: "QLIE ARGB picture"
also_known_as: ["ARGBSaveData1"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Windows"]
developers: ["ワームスエンタテイメント"]
first_released: "<=2008"
date_basis: "sourced limit: the date of the oldest program that has it"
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

# QLIE ARGB picture

A JPEG picture with its transparency, from the Japanese visual novel engine QLIE. The transparency is a second picture in the same file.

## How to recognise it

The file starts with `ARGBSaveData1` and a zero byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it with its transparency |
| [exfp3](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exfp3.html) by asmodean | unpacks archives and writes both pictures as files; came with its source |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | unpacks archives and writes the first picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageARGB.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Qlie/ImageARGB.cs)
- [asmodean, `exfp3`](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exfp3.html): an archived page with the tool
- [Crass, `QLIE.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/QLIE/QLIE.cpp): from December 2008; names the maker

## Samples

None recorded yet.

## Original software

QLIE is a set of tools for making games on Windows 98 SE to Vista. An [old copy of its site](https://web.archive.org/web/20080723213624/http://www.qlie.net/) of 2008, in Japanese, names the games made with it. Neither the tools nor an unchanged game was found. The Internet Archive was searched by the name of the engine and by the titles of several games.

## Related formats

- [QLIE DPNG picture](../q/qlie-dpng.md) and [QLIE ABMP picture set](../q/qlie-abmp.md): other pictures of the same engine
- [JPEG](../j/jpeg.md) and [PNG](../p/png.md): what is inside

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 16 | `ARGBSaveData1`, filled up with zeroes |
| 0x10 | 1 | 3; GARbro accepts nothing else |
| 0x11 | 4 | length of the picture |
| 0x15 | 4 | length of the mask, or 0 |
| 0x19 | | picture, then the mask |

The picture is a JPEG file. The mask is a PNG file; its grey values are the alpha of the picture. asmodean's tool finds out the kind of both by their first bytes, and Crass gives the first the ending `.bmp`, so there may be files with other formats inside.

## Open questions and notes

- Crass takes the field at 0x15 as the upper half of the length and so doesn't see the mask.

## Sources

- [GARbro, `ImageARGB.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Qlie/ImageARGB.cs)
- [asmodean, `exfp3`](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exfp3.html)
- [Crass, `QLIE.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/QLIE/QLIE.cpp)
