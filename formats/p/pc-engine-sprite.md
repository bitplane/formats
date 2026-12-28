---
id: pc-engine-sprite
name: "PC Engine sprite"
also_known_as: ["TurboGrafx-16 sprite"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["PC Engine"]
developers: ["Hudson Soft", "NEC"]
first_released: "<=1987"
date_basis: "sourced limit: the year the console came out"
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

# PC Engine sprite

The way the PC Engine game console (TurboGrafx-16 in North America) keeps moving figures. They have 16 colours and are made of blocks of 16x16 pixels. The console's backgrounds use other tiles, with the layout of the Super Nintendo.

## How to recognise it

No signature. A file is only blocks of 128 bytes, so its kind has to be known.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [SuperFamiconv](https://github.com/Optiroc/SuperFamiconv) | makes tiles and palettes from pictures, in the mode `pce_sprite`; see the note below |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Beetle PCE Fast, [`vdc.c`](https://github.com/libretro/beetle-pce-fast-libretro/blob/2e08e70fdb558ad865b738d48ffab5b03c4716e7/mednafen/pce_fast/vdc.c): an emulator
- SuperFamiconv, [`tile.rs`](https://github.com/Optiroc/SuperFamiconv/blob/54f10893432f14c4fa81d7d8b8e5826f929b5f7f/src/mode/tile.rs) and [`color.rs`](https://github.com/Optiroc/SuperFamiconv/blob/54f10893432f14c4fa81d7d8b8e5826f929b5f7f/src/mode/color.rs)
- [Console Graphics Document](https://mrclick.zophar.net/TilEd/download/consolegfx.txt), chapter 6: the tiles of the background
- [PC Engine Developer Documentation](https://archive.org/details/PCEDev), NEC and Hudson, in English: among them a manual of the picture chip; not read for this page

## Samples

None recorded yet.

## Original software

A kit for writing programs that the public could buy. Whether it has a tool for sprites was not checked:

- [Develo Starter Kit: Assembler-hen](https://archive.org/details/develo-starter-kit-assembler-hen), Tokuma Shoten, 1996, for PC-9801 and MSX with a disc for the PC Engine
- [Develo Book: Assembler](https://archive.org/details/develo-book-assembler-nec-pc-engine), the book, 1996

## Related formats

- [SNES tile graphics (4bpp / mode 7)](../s/snes-tile-graphics.md): the layout of the console's background tiles (4bpp)

## Technical specification

A block is 16x16 pixels in 128 bytes. It has four planes of 32 bytes, one after the other. The first holds bit 0 of every pixel, the next bit 1, then bit 2 and bit 3. In a plane each row has 2 bytes, the top row first. They are one number with the low byte first, and its highest bit is the pixel on the left.

The console can also show figures 32 pixels wide and 32 or 64 high. It takes their blocks row by row: the left one, the right one, then the next row ([emulator](https://github.com/libretro/beetle-pce-fast-libretro/blob/2e08e70fdb558ad865b738d48ffab5b03c4716e7/mednafen/pce_fast/vdc.c)). In a figure 16 pixels wide and 32 or 64 high it uses only every second block for that reason. SuperFamiconv stores the blocks of large figures column by column instead: all of the left column from top to bottom, then those of the right one.

A colour in a palette has 2 bytes, low byte first: 7 unused bits, then 3 bits each of green, red and blue.

## Open questions and notes

- The two sources disagree on left and right. SuperFamiconv puts the pixel on the left in the lowest bit of the first byte, so its figures are mirrored compared with the emulator. This page follows the emulator, which plays the games.

## Sources

- Makers: [Wikipedia: TurboGrafx-16](https://en.wikipedia.org/wiki/TurboGrafx-16)
- Date: <https://en.wikipedia.org/wiki/TurboGrafx-16>
- [`vdc.c`](https://github.com/libretro/beetle-pce-fast-libretro/blob/2e08e70fdb558ad865b738d48ffab5b03c4716e7/mednafen/pce_fast/vdc.c)
- [`tile.rs`](https://github.com/Optiroc/SuperFamiconv/blob/54f10893432f14c4fa81d7d8b8e5826f929b5f7f/src/mode/tile.rs)
- [`color.rs`](https://github.com/Optiroc/SuperFamiconv/blob/54f10893432f14c4fa81d7d8b8e5826f929b5f7f/src/mode/color.rs)
- [Console Graphics Document](https://mrclick.zophar.net/TilEd/download/consolegfx.txt)
