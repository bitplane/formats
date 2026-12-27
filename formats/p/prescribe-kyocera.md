---
id: prescribe-kyocera
name: "PRESCRIBE (Kyocera page description language)"
also_known_as: ["PRESCRIBE II"]
kinds: ["raster", "vector"]
extensions: ["prn"]
mime_types: []
platforms: ["printers"]
developers: ["Kyocera"]
first_released: "<=1987"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "samples"]
---

# PRESCRIBE (Kyocera page description language)

Kyocera's own printer language. Commands are short words in plain text, such as `BOX 3, 5;`, for lines, shapes, text, bar codes and bitmaps. They can stand in the middle of data in another printer language.

## How to recognise it

A sequence starts with `!R!` and ends with `EXIT;`. The `R` can be changed to another character in the printer's settings. Commands end with a semicolon.

## Versions and variants

The manual lists which printers know which commands. Colour commands need a colour printer.

## What opens it

No program that shows these files outside a printer was found. A search of public code found only a syntax file for the editor Vim.

## Documentation

- [PRESCRIBE Commands, Command Reference](https://dam.kyoceradocumentsolutions.com/content/dam/gdam_dc/dc_global/document/manual/common/PrescribeCom_KD_EN_202301.pdf), January 2023, 381 pages, from Kyocera: every command with its parameters and examples.
- [BYTE, October 1987](https://archive.org/details/byte-magazine-1987-10-rescan), page 216: a test of laser printers with a few words on the language of the Kyocera F-1010
- [PC Magazine, 10 November 1987](https://archive.org/details/PC-Mag-1987-11-10): another test of the F-1010, with more on the language

## Samples

- The manual has a short example for nearly every command.

## Original software

The language is built into Kyocera's printers. The programs for it are the printer drivers:

- [Kyocera Digital Library](https://archive.org/details/kdl_20240317), February 1999: a CD for Britain with drivers for Windows, OS/2 and WordPerfect for DOS, and manuals for many printers

It was not opened for this page.

## Related formats

- [KPDL (Kyocera)](../k/kpdl-kyocera.md), Kyocera's language that follows PostScript.

## Technical specification

After `!R!` comes a space or a new line. Commands may be written in upper or lower case. Parameters are separated by commas, and every command ends with `;`.

**Units.** `UNIT` sets them: `I` inches (at the start), `C` centimetres, `P` points (72 to the inch), `D` dots.

**Drawing.** `MAP`, `MRP` and `MZP` move the position. `MAP` counts from the top and left margins, `MRP` from the current place, `MZP` from the edges of the paper. `DAP`, `DRP` and `DZP` draw lines in the same three ways. `BOX`, `BLK` (filled), `CIR`, `ARC` and `PIE` draw shapes. `SPD` sets the line width, `DPAT` the dashes. Paths are built from commands such as `PMZP`, `PDZP`, `PCZP` and `PARC`, then closed, outlined or filled (`CLSP`, `STRK`, `FILL`). `FPAT` defines a fill pattern of 8 × 8 dots by eight numbers, one for each row, with 128 for the left dot.

**Bitmaps as text.** `STR` sets the resolution: 75 (at the start), 100, 150, 200, 300, 600 or 1200 dots to the inch. `RVRD;` begins the bitmap. Each line then gives a number from 1 to 511, how many groups of 8 dots the row has, and after it the groups as decimal numbers from 0 to 255, separated by commas. In a group 128 is the left dot, and 1 is black. An empty place means 0, and zeros at the end may be left out. `;` ends the row, `ENDR;` the bitmap. After it the position lies 1/300 inch lower. `SRO` says whether rows follow the paper or the direction of the page, and can cut the bitmap to a width and height in dots. A wrong row isn't printed, and neither are the rows after it.

**Bitmaps as bytes.** `RVCD` *mode*`;` is followed by a length, a comma and that many bytes. The manual does not say that they make up one row. The highest bit is the left dot. Without a mode, 0 holds:

| Mode | Packing |
| --- | --- |
| 0 | none |
| 1 | pairs: a number from 0 to 255, then the byte to repeat |
| 2 | PackBits: 0 to 127 = bytes to copy (one more than the number), 129 to 255 = repeat the next byte (257 minus the number), 128 = nothing |

`RVCL` does the same for colour, with three bytes for a pixel, red, green and blue. `CMOD 1;` turns colour on (it is on at the start), `CID` sets the kind of colours, and `ACLI` gives a colour of the palette.

## Open questions and notes

- For mode 1 the manual gives the range of the number but doesn't say whether one is added. For mode 2 it says only that numbers from 129 repeat the byte that follows; 257 minus the number is the rule of PackBits.
- One example in the manual writes the numbers of a bitmap row as letters (`2;GG0;`). The explanation is in Kyocera's Technical Reference, which was not opened.
- The year of the first version was not found. In October 1987 the F-1010, a printer with this language, had already been on sale longer than the others in a test.

## Sources

- Date, as a limit: [BYTE, October 1987](https://archive.org/details/byte-magazine-1987-10-rescan)
- [PRESCRIBE Commands, Command Reference](https://dam.kyoceradocumentsolutions.com/content/dam/gdam_dc/dc_global/document/manual/common/PrescribeCom_KD_EN_202301.pdf)
- [PC Magazine, 10 November 1987](https://archive.org/details/PC-Mag-1987-11-10)
