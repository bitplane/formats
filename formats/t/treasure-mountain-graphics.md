---
id: treasure-mountain-graphics
name: "Treasure Mountain graphics"
also_known_as: ["PAK Format (The Learning Company)", "Treasure Mountain Panning Image"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["pak", "pan"]
mime_types: []
platforms: ["DOS"]
developers: ["The Learning Company"]
first_released: "<=1990"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Treasure Mountain graphics

Two kinds of picture file from Treasure Mountain! (1990), a learning game for DOS. `.pak` holds figures and other pictures, and `.pan` holds the wide backgrounds, put together from small squares. Both have 16 colours.

## How to recognise it

- `.pak`: bytes 4 to 7 are 3E 00 3A 00 (hex).
- `.pan`: no signature. The first number + the fourth number + 8 is the size of the file.

## Versions and variants

| Ending | Content | Packing |
|---|---|---|
| `.pak` | many pictures, each with its own size | row by row |
| `.pan` | up to 256 maps, and one set of squares of 8 × 8 | the squares as one run |

## What opens it

| Program | What it does |
|---|---|
| [Engie File Converter](https://github.com/Nyerguds/EngieFileConverter) | reads and writes both |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ModdingWiki: [PAK Format (The Learning Company)](https://moddingwiki.shikadi.net/wiki/PAK_Format_%28The_Learning_Company%29) and [Treasure Mountain Panning Image Format](https://moddingwiki.shikadi.net/wiki/Treasure_Mountain_Panning_Image_Format)
- Source: Engie File Converter's [`FileFramesTrMntPak.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/TheLearningCompany/FileFramesTrMntPak.cs) and [`FileFramesTrMntPan.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/TheLearningCompany/FileFramesTrMntPan.cs)

## Samples

None recorded yet.

## Original software

Treasure Mountain! by The Learning Company.

## Related formats

None known.

## Technical specification

Numbers are little-endian. A byte has two pixels, the high half on the left.

**`.pak`**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | number of pictures |
| 4 | 2 | always 3E (hex) |
| 6 | 2 | always 3A (hex) |
| 8 | 2 each | offset of each picture, divided by 16 |

The list ends with FF bytes up to the next multiple of 16. Each picture:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 0 |
| 2 | 2 | width in bytes, half the width in pixels |
| 4 | 2 | height |
| 6 | 2 | signed: place of the picture from left to right, in bytes |
| 8 | 2 | signed: place from top to bottom |
| 10 | 6 | not known |
| 16 | | the rows |

Each row starts with a byte. If its top bit is set, the low 7 bits are the number of plain bytes that follow. If not, it is the number of bytes in the pairs that follow: a count, and a byte to repeat that often. Colour 0 is clear.

**`.pan`**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | size of the maps in bytes |
| 2 | 2 | width of a map in squares |
| 4 | 2 | height of a map in squares |
| 6 | 2 | size of the packed squares |
| 8 | | the maps, then the squares |

*Squares.* A byte A5 (hex) starts a run: a count and the byte to repeat. A5 A5 stands for a single A5. All other bytes are plain. A square has 32 bytes.

*Maps.* They are made of 2-byte values, and a new map starts when one is full. The low 12 bits × 16 are the place of a square in the unpacked data; the top 4 bits + 1 say how often to repeat it. The value 0FFF (hex) at the start of a row copies an earlier row: one more value follows, with the row in the low byte and the number of the map in the high byte.

**Palette.** The files have none. The game doesn't use the usual order of the 16 EGA colours:

| Number | Colour | Number | Colour |
|---|---|---|---|
| 0 | `0000AA` | 8 | `00AA00` |
| 1 | `5555FF` | 9 | `55FF55` |
| 2 | `AA5500` | 10 | `55FFFF` |
| 3 | `FF5555` | 11 | `FFFF55` |
| 4 | `AA0000` | 12 | `FFFFFF` |
| 5 | `AA00AA` | 13 | `AAAAAA` |
| 6 | `FF55FF` | 14 | `555555` |
| 7 | `00AAAA` | 15 | `000000` |

Engie File Converter shows the pictures in shades of grey unless it is given a palette.

## Open questions and notes

- The converter's author also worked on the wiki pages. A search found no other reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Treasure_Mountain!>
- [PAK Format (The Learning Company)](https://moddingwiki.shikadi.net/wiki/PAK_Format_%28The_Learning_Company%29)
- [Treasure Mountain Panning Image Format](https://moddingwiki.shikadi.net/wiki/Treasure_Mountain_Panning_Image_Format)
- [`FileFramesTrMntPak.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/TheLearningCompany/FileFramesTrMntPak.cs)
- [`FileFramesTrMntPan.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/TheLearningCompany/FileFramesTrMntPan.cs)
