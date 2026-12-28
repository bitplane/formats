---
id: tactics-tgf
name: "Tactics TGF packed bitmap"
also_known_as: []
kinds: ["raster"]
extensions: ["tgf"]
mime_types: []
platforms: ["Windows"]
developers: ["Tactics"]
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

# Tactics TGF packed bitmap

A Windows bitmap packed with runs, used in visual novels of the Japanese maker Tactics.

## How to recognise it

There is no signature. The first number is the length of the unpacked bitmap, the second is the number of bytes in a pixel, and the unpacked data start with `BM`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | unpacks and shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageTGF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Tactics/ImageTGF.cs)

## Samples

None recorded yet.

## Original software

Games of the maker. Which of them has `.tgf` files was not checked.

- [Suzu ga Utau Hi](https://archive.org/details/suzu_20240710), 28 May 1999, Windows, disc image. Programs for running it on newer Windows lie beside it
- [Sui Sui Sweet](https://archive.org/details/sss_20230128), 27 October 2000, Windows, with a bonus disc

## Related formats

- [BMP](../b/bmp.md): what is inside

## Technical specification

The first four bytes are the length after unpacking, and the next four are the size of a unit, which is the number of bytes per pixel. Both have the low byte first. Packed data start at offset 8:

| First byte | What follows |
|---|---|
| 0 | a count, then that many plain bytes |
| 1 | a count, then that many plain units |
| 2 to 255 | one unit, written as often as this byte says |

The result is a complete BMP file.

## Open questions and notes

- arc_unpacker and VisualNoveltools read archives of this maker, but not this picture. One search of public code found only ports of GARbro's reader.

## Sources

- Date: no source
- [GARbro, `ImageTGF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Tactics/ImageTGF.cs)
