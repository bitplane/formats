---
id: magnetic-scrolls-graphics
name: "Magnetic Scrolls graphics"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["gfx"]
mime_types: []
platforms: ["Magnetic Scrolls adventures"]
developers: ["Magnetic Scrolls"]
first_released: "~1985"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["magneticGraphics"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples"]
---

# Magnetic Scrolls graphics

Pictures from the text adventures of Magnetic Scrolls, a British company active from 1984 to 1990. The files described here are the ones used by Magnetic, a program that plays these games on modern computers. They were taken out of the original games.

## How to recognise it

- Older games: begins with `MaPi`.
- Later games ("Magnetic Windows"): begins with `MaP2`.

The extension is `.gfx`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `MaPi` | not found | For the older games; pictures have numbers | [Magnetic source](https://github.com/DavidKinder/Magnetic/blob/ee993a9c0ff76bce69b6fe59ecf7012f1ec0c835/Generic/emu.c) |
| `MaP2` | not found | For the later games; pictures have names and can move | [Magnetic source](https://github.com/DavidKinder/Magnetic/blob/ee993a9c0ff76bce69b6fe59ecf7012f1ec0c835/Generic/emu.c) |

## What opens it

| Program | What it does |
|---|---|
| [Magnetic](https://github.com/DavidKinder/Magnetic) by Niclas Karlsson and others (GPL-2.0) | shows the pictures while playing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. Magnetic's source is the only description.

- [Magnetic Scrolls Memorial](https://msmemorial.if-legends.org/magnetic.php): the interpreter, and the graphics files of the games
- [Magnetic Scrolls on Wikipedia](https://en.wikipedia.org/wiki/Magnetic_Scrolls)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From Magnetic's source. Pictures have 16 colours.

`MaPi`: numbers have the high byte first. After the letters and the length of the file (4 bytes) comes a list of offsets, 4 bytes each, counted from the start of the file. The place in the list is the number of the picture. In a picture:

| Offset | Size | Meaning |
|---|---|---|
| 2 | 2 | left edge |
| 4 | 2 | right edge; the width is right - left |
| 6 | 2 | height |
| 28 | 32 | 16 colours, `0RGB`, 3 bits for each part |
| 60 | 2 | number of the last entry in the table |
| 62 | 4 | length of the packed pixels |
| 66 | | the table, 2 bytes for each entry, then the pixels |

The table is a tree. Start at its last entry for every code. Take bits from the highest down: 1 leads to the first byte of the entry, 0 to the second. A byte below 80 (hex) is the number of the next entry. Otherwise the code ends, and the lower 7 bits are its value: 0 to 15 is the colour of one pixel, and from 16 on the last colour is repeated value - 16 times. The last colour is 0 at the start. Then each row but the first is combined (XOR) with the finished row above. Magnetic leaves out empty rows at the top and the bottom.

`MaP2`: after the letters come the length of the list (2 bytes) and the list, with 16 bytes for each picture: a name (8 bytes, of which Magnetic compares 6), the offset from the start of the file and the length (4 bytes each). These numbers have the high byte first, but those in the pictures the low byte first. A picture has 16 colours at byte 4 (2 bytes each), the length of its pixels at 38 (4 bytes), the width at 42, the height at 44, and the pixels from 48. They are not packed. A row has length / height bytes, a quarter of it for each of four bit planes, the lowest plane first and the highest bit on the left. An animation can follow.

## Open questions and notes

- How the pictures are stored on the original game disks was not looked into. It differs from one computer to another.

## Sources

- Date: no source
- <https://github.com/DavidKinder/Magnetic/blob/ee993a9c0ff76bce69b6fe59ecf7012f1ec0c835/Generic/emu.c>
- <https://msmemorial.if-legends.org/magnetic.php>
- <https://en.wikipedia.org/wiki/Magnetic_Scrolls>
