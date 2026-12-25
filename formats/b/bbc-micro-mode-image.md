---
id: bbc-micro-mode-image
name: "BBC Micro mode image"
also_known_as: ["BBC Micro screen dump"]
kinds: ["raster"]
extensions: ["bb0", "bb1", "bb2", "bb4", "bb5"]
mime_types: []
platforms: ["BBC Micro"]
developers: []
first_released: "1981"
date_basis: "sourced"
registry_ids:
  just_solve: "BBC Micro mode image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["bbcMicro", "bbcDisplayRAM"]
opened_by: "open tool"
status: researched
needs: []
---

# BBC Micro mode image

The screen memory of a BBC Micro, a British home computer by Acorn, saved as it is.

## How to recognise it

There is no signature. The file has 20,480 bytes (modes 0, 1 and 2) or 10,240 bytes (modes 4 and 5). The digit in the extension is the mode. The text modes 3 and 6 use 16,384 and 8,192 bytes of memory; no extension for them was found.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `.bb0` | 1981 | 640 × 256, 2 colours | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) |
| `.bb1` | 1981 | 320 × 256, 4 colours | as above |
| `.bb2` | 1981 | 160 × 256, 8 colours and flashing ones | as above |
| `.bb4` | 1981 | 320 × 256, 2 colours | as above |
| `.bb5` | 1981 | 160 × 256, 4 colours | as above |
| mode 3 | 1981 | text, 80 × 25 characters, 2 colours | [annotated system ROM](https://tobylobster.github.io/mos/mos/S-s4.html) |
| mode 6 | 1981 | text, 40 × 25 characters, 2 colours | as above |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: plain screen memory for modes 0, 1, 2, 4 and 5; always with the usual palettes, as the files have none |
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeBb0` to `DecodeBb5`
- [Toby Lobster's annotated listing of the system ROM, MOS 1.20](https://tobylobster.github.io/mos/mos/S-s4.html): tables with the memory, row length and settings of the display chip for all eight modes

## Samples

- [dexvert samples: bbcMicro](https://sembiance.com/fileFormatSamples/image/bbcMicro/)
- [dexvert samples: bbcDisplayRAM](https://sembiance.com/fileFormatSamples/image/bbcDisplayRAM/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source and the annotated listing of the system ROM. The file is only the screen's memory; it has no palette.

| Mode | Pixels | Colours | Memory starts at | Bytes used | Bytes in a row of cells |
|---|---|---|---|---|---|
| 0 | 640 × 256 | 2 | 3000h | 20,480 | 640 |
| 1 | 320 × 256 | 4 | 3000h | 20,480 | 640 |
| 2 | 160 × 256 | 16 | 3000h | 20,480 | 640 |
| 3 | 80 × 25 characters | 2 | 4000h | 16,000 of 16,384 | 640 |
| 4 | 320 × 256 | 2 | 5800h | 10,240 | 320 |
| 5 | 160 × 256 | 4 | 5800h | 10,240 | 320 |
| 6 | 40 × 25 characters | 2 | 6000h | 8,000 of 8,192 | 320 |

The screen is a grid of cells that are 8 lines high and one byte wide. The 8 bytes of a cell come one after the other, top to bottom, then the next cell to the right, then the next row of cells. So the byte at column x (in bytes) and line y stands at (y / 8, whole number) × bytes in a row + 8 × x + (y mod 8).

- **Modes 0, 4, 3 and 6:** 8 pixels in a byte, the highest bit on the left.
- **Modes 1 and 5:** 4 pixels in a byte. The left pixel has its high bit in bit 7 and its low bit in bit 3, the next one in bits 6 and 2, and so on.
- **Mode 2:** 2 pixels in a byte. The left pixel has bits 7, 5, 3 and 1, the highest first, and the right pixel bits 6, 4, 2 and 0.

In modes 3 and 6 the display chip shows 10 lines for each row of cells, and the last two of them are empty. This is how 25 rows of text fill the height of the screen.

A program can choose other colours. If nothing is known about them, these are the usual ones:

| Colours | Usual palette |
|---|---|
| 2 | black, white |
| 4 | black, red, yellow, white |
| 16 | black, red, green, yellow, blue, magenta, cyan, white; 8 to 15 flash between such a colour and its opposite |

RECOIL shows the flashing colours as 0 to 7. It doubles the lines of mode 0 and the columns of modes 2 and 5, to come near the shape on a television. It doesn't read modes 3 and 6.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: BBC Micro](https://en.wikipedia.org/wiki/BBC_Micro) (the computer came out on 1 December 1981)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BBC_Micro_mode_image), CC0
- [recoil: `recoil.fu` line 5589](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L5589)
- [dexvert: `src/format/image/bbcDisplayRAM.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/bbcDisplayRAM.js)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
- [Toby Lobster's annotated listing of the system ROM, MOS 1.20](https://tobylobster.github.io/mos/mos/S-s4.html)
