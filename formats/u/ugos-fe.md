---
id: ugos-fe
name: "μ-GameOperationSystem picture"
also_known_as: ["uGOS", "DET bitmap"]
kinds: ["raster"]
extensions: ["bmp"]
mime_types: []
platforms: ["Windows"]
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

# μ-GameOperationSystem picture

The packed pictures of μ-GameOperationSystem (uGOS), a Japanese game engine. The files have the ending `.bmp` but are no Windows bitmaps. Large pictures can be cut into tiles, with a small text file that lists them.

## How to recognise it

The file starts with the letter `F`, then `E` or `e`, then the number of bits per pixel: 08, 18 or 20 in hexadecimal.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it, and puts tiles together |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageBMP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/uGOS/ImageBMP.cs)
- [GARbro, `ImageTXT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/uGOS/ImageTXT.cs): the list of tiles

## Samples

None recorded yet.

## Original software

Not found. Two games that GARbro names with the engine, Ippai Shimasho and Minami no Shima ni Furu Yuki, were looked for in the titles of archive.org.

## Related formats

- [BMP](../b/bmp.md): the format whose ending it uses

## Technical specification

**Header.** 16 bytes; numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `FE` or `Fe` |
| 2 | 1 | bits per pixel: 8, 24 or 32 |
| 3 | 1 | not known; 0 |
| 4 | 4 | width, height, 2 bytes each |
| 8 | 8 | not known |

**Numbers.** The bits are read from the highest one of each byte. A number is coded as k ones, a zero, and k + 1 more bits. Its value is 2 to the power k + 1, plus these bits. So the smallest number is 2 (0 0), then 3 (0 1), 4 (10 00) and so on. A signed number n is taken from a number N: 2 = 0, 3 = −1, 4 = 1, 5 = −2, 6 = 2.

**Pixels.** The bottom row comes first. The decoder always makes pixels of 24 bits; for 8 bits per pixel only the lowest byte, blue, is kept, as grey. Each step reads a number N and takes entry N − 2 of a list of 163 operations. The entry then moves two places to the front (or as far as it can). The list starts in this order, with k from 0 to 39:

| Entries | Operation |
|---|---|
| 0 | a plain pixel: red, green, blue, 8 bits each |
| 1 | copy a run: a place, then the length as a number |
| 2 | copy one pixel: a place |
| 3 to 42 | neighbour k, plus three differences |
| 43, 45 … 121 | neighbour k + left pixel − the pixel left of the neighbour, plus three differences |
| 44, 46 … 122 | neighbour k + pixel above − the pixel above the neighbour, plus three differences |
| 123 to 162 | a place S and one bit: S + neighbour k − the neighbour k of S, each colour by itself; if the bit is 1, the next pixel is made in the same way from the next place |

- The three differences are signed numbers, for red, green and blue. Pixels are added as whole numbers with red as the highest byte, so a carry goes over into the next colour.
- A place is two numbers A and B. If A is odd, it is A ÷ 2 (rounded down) rows back and B − 2 pixels to the right. If A is even, it is A ÷ 2 − 1 rows back and B − 1 pixels to the left. A copied run may overlap itself.
- "Above" and "back" mean the row that was decoded before.

The 40 neighbours lie in four rings around the pixel. As steps to the right and rows back:

- 0 to 3: (−1,0) (0,1) (1,1) (−1,1)
- 4 to 11: (−2,0) (−2,1) (−2,2) (−1,2) (0,2) (1,2) (2,2) (2,1)
- 12 to 23: (−3,0) (−3,1) (−3,2) (−3,3) (−2,3) (−1,3) (0,3) (1,3) (2,3) (3,3) (3,2) (3,1)
- 24 to 39: (−4,0) (−4,1) (−4,2) (−4,3) (−4,4) (−3,4) (−2,4) (−1,4) (0,4) (1,4) (2,4) (3,4) (4,4) (4,3) (4,2) (4,1)

With 32 bits per pixel, the alpha values follow in the same stream of bits: 8 bits for the value, then a number; the value is used for that number − 1 pixels.

**List of tiles.** A text file in Shift-JIS with the ending `.txt`. The first line has three numbers with commas: width, height, size of a tile. Every other line is the name of a tile with its place at the end: `name@row,column.ending`. Row 0 is at the bottom, because the whole picture is turned over like its tiles.

## Open questions and notes

- A search of public code found only ports of this reader.

## Sources

- Date: no source
- [GARbro, `ImageBMP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/uGOS/ImageBMP.cs)
- [GARbro, `ImageTXT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/uGOS/ImageTXT.cs)
