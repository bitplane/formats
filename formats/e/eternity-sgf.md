---
id: eternity-sgf
name: "Eternity SGF picture"
also_known_as: ["SGF"]
kinds: ["raster"]
extensions: ["sgf"]
mime_types: []
platforms: ["Windows"]
developers: ["Studio Miris"]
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

# Eternity SGF picture

A picture without loss from visual novels that GARbro lists under Eternity and Studio Miris. Each colour is stored as the difference from the pixel before.

## How to recognise it

Starts with `SG`; the u16 at 2 is 100.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageSGF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Eternity/ImageSGF.cs). A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `SG` |
| 2 | 2 | 100 |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 4 | not 0 = there is an alpha part |
| 12 | 2 | rows in a block |
| 20 | 4 | place of the colours |
| 28 | 4 | place of the alpha part |

The rows are packed in blocks, each with the number of rows given at 12. A block starts with a u32, its length, and then the values to start from: B, G, R and one more byte.

Every other value is made from the one before: the same colour in the pixel to the left, or, at the start of a row, in the row above. One bit tells if the value stays the same (1). If not, a second bit tells if the difference is small (1): then a sign bit and 4 bits follow, and the difference is that number + 1. If it is not small, a new byte follows. The bits, the signs, the 4-bit numbers and the bytes are taken from words of 32 bits, each kind from a word of its own; when one is used up, the next word of the block takes its place.

**Alpha part.** It starts with `A` and a space, has the number of rows in a block at 8 (u16) and the place of the data at 16 (u32), and is packed in the same way with one value for each pixel; its bottom row comes first. The part can also start with `BM`, for a [bitmap](../b/bmp.md). GARbro does not read that.

## Open questions and notes

- The meaning of the values at 14 to 19 and 24 to 27 is not known.

## Sources

- Date: no source
- [GARbro, `ImageSGF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Eternity/ImageSGF.cs)
