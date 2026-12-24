---
id: nextdaad-ani
name: "NextDAAD animated sprite (ANI)"
also_known_as: []
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: ["ani"]
mime_types: []
platforms: ["ZX Spectrum Next"]
developers: []
first_released: "2026"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# NextDAAD animated sprite (ANI)

Moving sprites for text adventures on the ZX Spectrum Next. NextDAAD plays adventures written with the DAAD system and shows these sprites over its pictures. A file is one set of frames, made of cells of 16 × 16 pixels.

## How to recognise it

The file starts with `NA` and a byte 1. Its name is a number from 000 to 254. It has nothing in common with the animated cursors of Windows, which have the same ending.

## Versions and variants

Bit 1 of the byte at 3 tells the two kinds apart:

| Kind | A pixel | Patterns in a file |
|---|---|---|
| 8 bits | one byte with its colour | 1 to 63 |
| 4 bits | a number in one of up to 15 palettes | 1 to 127 |

## What opens it

| Program | What it does |
|---|---|
| [NextDAAD](https://github.com/absent42/NextDAAD) | makes the files and plays them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Description by the maker](https://github.com/absent42/NextDAAD/blob/1f1d48c8dcd14b76442d95f32d2f1836e773f583/manual/reference/ani-format.md)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Windows Animated Cursor](../w/windows-animated-cursor.md): another format with the ending `.ani`

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `NA` |
| 2 | 1 | version, 1 |
| 3 | 1 | bit 0: play again and again; bit 1: 4 bits for a pixel. The others are 0 |
| 4 | 1 | W, width of a frame in cells, 1 to 8 |
| 5 | 1 | H, height in cells, 1 to 8 |
| 6 | 2 | place x, 0 to 319 |
| 8 | 1 | place y, 0 to 255 |
| 9 | 1 | number of frames, 1 to 255 |
| 10 | 1 | number of patterns |
| 11 | 1 | number of palettes, 0 with 8 bits |
| 12 | 2 | with 8 bits: bit b is set when a pixel that can be seen has b in its high half. With 4 bits: 0 |
| 14 | 2 | size of the frame table, at most 1024 |

The parts follow at 16 without gaps, and the file ends with the last one:

1. **Frame table**: for each frame one byte for its time (1 to 255) and W × H bytes, row by row from the top left. Each is the number of a pattern, or 255 for a cell that stays empty. The first cell of a frame can't be empty, because the hardware places the others from there.
2. Only with 4 bits: one byte for each pattern, the number of its palette.
3. Only with 4 bits: the **palettes**, 32 bytes each, with 2 bytes for each of 16 colours. The first byte has 3 bits red, 3 green and the upper 2 of blue, and bit 0 of the second is the lowest bit of blue. Number 3 is see-through.
4. The **patterns**, 16 × 16 pixels each, row by row. With 8 bits they have 256 bytes, and a byte is 3 bits red, 3 green and 2 blue. 0xE3 is see-through. With 4 bits they have 128 bytes, with the left pixel in the high half.

## Open questions and notes

- The page rests on the maker's description alone.
- The description gives no unit for the time of a frame.

## Sources

- Date: <https://github.com/absent42/NextDAAD>
- [Description by the maker](https://github.com/absent42/NextDAAD/blob/1f1d48c8dcd14b76442d95f32d2f1836e773f583/manual/reference/ani-format.md)
