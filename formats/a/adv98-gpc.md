---
id: adv98-gpc
name: "Adv98 GPC"
also_known_as: ["GPC", "PC98 GPCFILE"]
kinds: ["raster"]
extensions: ["gpc"]
mime_types: []
platforms: ["NEC PC-98"]
developers: []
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

# Adv98 GPC

A picture in 16 colours for games on the Japanese NEC PC-98 computer. GARbro, the program that reads it, calls the engine behind these games Adv98.

## How to recognise it

The file starts with `PC98)GPCFILE`, three spaces and a zero byte. The extension is `.gpc`.

## Versions and variants

None found.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) (open source, Windows) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. [GARbro's source](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Adv98/ImageGPC.cs) is used here. One search found no other description or reader.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

[IDES GPC](../i/ides-gpc.md) uses the same extension and is a different format.

## Technical specification

All numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 16 | `PC98)GPCFILE`, three spaces, zero |
| 16 | 2 | step between rows, see below |
| 20 | 4 | place of the palette |
| 24 | 4 | place of the picture |

GARbro reads nothing from offset 18 to 19, and nothing after 28.

The palette starts with the number of colours and the size of one colour, 2 bytes each. The size has to be 2. In each colour, bits 0 to 3 are blue, 4 to 7 red and 8 to 11 green.

At the place of the picture there are 16 bytes: width and height (2 bytes each), then at 10 and 12 the horizontal and vertical place on the screen. The meaning of the others is not known. The packed pixels follow.

### Unpacking

1. A control byte is read from its top bit down. Each bit stands for 8 bytes. If it is 0, they are all zero.
2. If the bit is 1, a second control byte follows, again read from its top bit down. A 1 means the next byte of the file, a 0 means a zero byte.

The result is a list of rows. Each is one byte, then the four colour planes of the row one after the other. A plane takes (width + 7) / 8 bytes, rounded down.

Two steps then undo the changes that made the data easier to pack:

1. The first byte of the row is a distance. If it is not 0, go through the bytes after it in steps of that distance, starting from the first of them, then from the second, and so on until every byte was met once. Each byte is combined by exclusive or with the result before it. The first is combined with 0.
2. Each row except the first is combined by exclusive or with the finished row above it.

In a pixel, the first plane gives the lowest bit. The left pixel is the top bit of a byte.

### Order of the rows

The rows are not stored from top to bottom. With a step of 2, all even rows come first and then all odd ones. A step of n works the same way: rows 0, n, 2n and so on, then 1, n + 1 and so on.

## Open questions and notes

- The maker of the engine is not known.

## Sources

- Date: no source
- [GARbro: `ImageGPC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Adv98/ImageGPC.cs)
