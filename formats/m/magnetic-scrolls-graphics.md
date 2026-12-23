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
| `MaPi` | not found | For the older games; pictures have numbers | [Magnetic source](https://github.com/DavidKinder/Magnetic/blob/master/Generic/emu.c) |
| `MaP2` | not found | For the later games; pictures have names and can move | [Magnetic source](https://github.com/DavidKinder/Magnetic/blob/master/Generic/emu.c) |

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

`MaPi`: after the letters and the length of the file comes a list of offsets. Each picture has its size, 16 colours, a Huffman table and packed pixels. A pixel is a colour number or a repeat of the last one. Each row is then combined (XOR) with the row above.

`MaP2`: the header is a list of 16-byte entries with a name, an offset and a length. A picture has 16 colours, its size and four bit planes, not packed. An animation can follow.

## Open questions and notes

- How the pictures are stored on the original game disks was not looked into. It differs from one computer to another.

## Sources

- Date: no source
- <https://github.com/DavidKinder/Magnetic/blob/master/Generic/emu.c>
- <https://msmemorial.if-legends.org/magnetic.php>
- <https://en.wikipedia.org/wiki/Magnetic_Scrolls>
