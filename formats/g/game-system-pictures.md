---
id: game-system-pictures
name: "Game System pictures"
also_known_as: ["ALP", "BGD", "CGD", "CRGB", "CHR", "TEXB"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["alp", "bgd", "cgd", "crgb", "chr", "texb"]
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

# Game System pictures

Five simple pictures from a Japanese engine for visual novels that GARbro calls Game System. None has a signature. They share the order of the rows: the bottom row comes first.

## How to recognise it

There is no signature. In BGD and CHR files the first number is tied to the size of the file, see below. The readers go by the ending and test whether the sizes make sense.

## Versions and variants

| Ending | Use | Pixels |
|---|---|---|
| `.alp` | alpha | 8 bits, unpacked |
| `.bgd` | background | 24 bits, stored as differences with 12 bits per pixel |
| `.cgd`, `.crgb` | full picture | 24 bits, differences and runs |
| `.chr` | figure, with moving parts | 32 bits, runs |
| `.texb` | texture | 32 bits, unpacked |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all five; the moving parts of a CHR file appear as a folder |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageALP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/GameSystem/ImageALP.cs), [`ImageBGD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/GameSystem/ImageBGD.cs), [`ImageCGD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/GameSystem/ImageCGD.cs), [`ImageCHR.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/GameSystem/ImageCHR.cs) and [`ImageTEXB.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/GameSystem/ImageTEXB.cs): the only readers found. A search of public code found only ports of this reader.

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched on 28 December 2026 for games that GARbro names, among them Imouto de Ikou!, Large PonPon and Summer Radish Vacation!!.

## Related formats

None known.

## Technical specification

All numbers have the low byte first unless the text says otherwise, and the numbers in headers are four bytes long.

**ALP:** width, height, then one byte per pixel. **TEXB:** width, height, then blue, green, red, alpha for each pixel.

**BGD:**

| Offset | Meaning |
|---|---|
| 0x00 | file size less 0x10 |
| 0x04 | width |
| 0x08 | height |
| 0x10 | the pixels |

Two pixels take three bytes, that is four bits for each colour. The three bytes make one number; from its lowest bits up it holds blue, green and red of the first pixel, then red, blue and green of the second. Each four bits choose a step that is added to the colour before. The step comes from a table with three rows, for small, middle and large steps:

| Row | Steps 0 to 7 |
|---|---|
| 0 | 1, 2, 4, 8, 16, 38, 80, 170 |
| 1 | 2, 4, 6, 12, 24, 48, 96, 192 |
| 2 | 5, 10, 20, 30, 50, 80, 130, 210 |

The steps 8 to 15 are the same with a minus. Each colour starts with row 1 and the value 0. The step also chooses the next row, by its lower three bits:

| Row now | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 | 1 | 1 | 1 | 1 |
| 1 | 0 | 0 | 1 | 1 | 2 | 2 | 1 | 1 |
| 2 | 1 | 1 | 2 | 2 | 2 | 2 | 1 | 1 |

**CGD:** the header is the same; the first number may also be the whole file size. From 0x10 on a byte says what comes:

| Byte | Meaning |
|---|---|
| 0x00 to 0x7F | with the next byte 15 bits, high byte first: a signed difference of five bits for red, green and blue |
| 0x80 to 0xBF | the last pixel again, (byte less 0x7F) times |
| 0xC0 to 0xFE | (byte less 0xBF) plain pixels with blue, green, red |
| 0xFF | end |

**CHR:**

| Offset | Meaning |
|---|---|
| 0x00 | file size |
| 0x04 | size of the main picture's part |
| 0x08 | width |
| 0x0C | height |
| 0x10 | x position |
| 0x14 | y position |
| 0x20 | the rows |

In a row a byte says what comes:

| Byte | Meaning |
|---|---|
| 0x00 to 0x7E | one pixel with blue, green, red; its alpha is twice the byte plus 1 |
| 0x7F to 0x9E | one colour, solid, (byte less 0x7E) times |
| 0x9F to 0xFE | (byte less 0x9E) transparent pixels |
| 0xFF | end of the row |

When the file is longer than the main part, the moving parts follow it. Such a block has its length, a number that isn't known, the number of frames, then x, y, width and height with two bytes each, then the frames with blue, green, red and alpha. Here alpha goes from 0 to 128, and y counts from the bottom.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageALP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/GameSystem/ImageALP.cs)
- [`ImageBGD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/GameSystem/ImageBGD.cs)
- [`ImageCGD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/GameSystem/ImageCGD.cs)
- [`ImageCHR.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/GameSystem/ImageCHR.cs)
- [`ImageTEXB.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/GameSystem/ImageTEXB.cs)
