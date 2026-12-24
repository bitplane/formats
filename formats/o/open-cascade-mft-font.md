---
id: open-cascade-mft-font
name: "Open CASCADE vector font (MFT)"
also_known_as: ["MDTV font"]
kinds: ["vector"]
extensions: ["mft"]
mime_types: []
platforms: ["Unix", "Windows"]
developers: ["Matra Datavision"]
first_released: "1997"
date_basis: "sourced: the head of `MFT_FontManager.cdl` says it was created on 7 March 1997"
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

# Open CASCADE vector font (MFT)

Outline fonts of Open CASCADE, a library for drawing and calculating solid bodies. The outlines are those of PostScript Type 1 fonts, written as plain numbers. Version 6.5.5 of the library still has the reader; version 6.7.0 has not.

## How to recognise it

The first 4 bytes are the number 30C730A3 (hexadecimal), in the byte order of the computer that wrote the file: `A3 30 C7 30` or `30 C7 30 A3`.

## Versions and variants

- **Simple font**: 256 characters, and 256 places for the parts of accented letters
- **Composite font**: 65536 characters of Unicode

## What opens it

| Program | What it does |
|---|---|
| Open CASCADE up to version 6.5.5 at least (C++) | reads and writes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Open CASCADE 6.5.5, [`MFT_FontManager.cxx`](https://github.com/Open-Cascade-SAS/OCCT/blob/1e0440a227a3f02e2ca05cb1d408a5f957139777/src/MFT/MFT_FontManager.cxx): the reader, with a description of the file in its remarks
- [`MFT.cdl`](https://github.com/Open-Cascade-SAS/OCCT/blob/1e0440a227a3f02e2ca05cb1d408a5f957139777/src/MFT/MFT.cdl) (list of the commands), [`MFT_CommandDescriptor.hxx`](https://github.com/Open-Cascade-SAS/OCCT/blob/1e0440a227a3f02e2ca05cb1d408a5f957139777/src/MFT/MFT_CommandDescriptor.hxx)

## Samples

In the source of Open CASCADE 6.5.5, folder [`src/FontMFT`](https://github.com/Open-Cascade-SAS/OCCT/tree/1e0440a227a3f02e2ca05cb1d408a5f957139777/src/FontMFT). They were not opened.

## Original software

[Open CASCADE Technology](https://github.com/Open-Cascade-SAS/OCCT) (free)

## Related formats

- [PostScript Type 1 font](../p/postscript-type-1-font.md): where the commands come from

## Technical specification

All numbers have 4 bytes. A reader that finds the mark in the wrong order turns the bytes of every number.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | mark |
| 4 | 4 | 1 = composite font |
| 8 | 4 | place of the table of letters |
| 12 | 4 | place of the commands |
| 16 | 4 | end of the commands, where new ones are added |
| 20 | 16 | box that holds all letters: smallest x and y, greatest x and y |
| 36 | 4 | 0 = filled letters |
| 40 | 4 | version, 970623 |
| 44 | 4 | 1 = all letters have the same width |
| 48 | 24 | matrix of six numbers, each times 1,000,000; usual scale 0.001 |
| 72 | 4 | slant in degrees, times 1,000,000 |
| 76 | 180 | filled with FF |
| 256 | 256 | name of the font, ended by a zero byte |

**Table.** It has 512 or 65536 numbers, each the place of a letter's first command from the start of the file. 0 means that the letter is missing. In a simple font the entries from 256 on are for the letters that accents are put on, and for the accents. Entry 0 holds the sign for missing letters.

**Commands.** Each one is a number and then its values:

| Bits | Meaning |
|---|---|
| 31 to 16 | kind of each of 8 values, 2 bits each, the first value in the highest bits: 1 whole number, 2 float, 3 text of 4 letters |
| 15 to 8 | how many values follow, 8 at most |
| 7 to 0 | command |

| Command | Name | Values |
|---|---|---|
| 1, 2 | HSTEM, VSTEM | position and width of a stem |
| 3 | VMOVETO | dy |
| 4 | RLINETO | dx, dy |
| 5 | HLINETO | dx |
| 6 | VLINETO | dy |
| 7 | RRCURVETO | dx1, dy1, dx2, dy2, dx3, dy3 |
| 8 | CLOSEPATH | none |
| 9 | HSBW | left edge, width |
| 10 | ENDCHAR | none |
| 11 | RMOVETO | dx, dy |
| 12 | HMOVETO | dx |
| 13 | VHCURVETO | dy1, dx2, dy2, dx3 |
| 14 | HVCURVETO | dx1, dx2, dy2, dy3 |
| 15 | DOTSECTION | none |
| 16, 17 | VSTEM3, HSTEM3 | three stems |
| 18 | SEAC | accent: left edge, x, y, base letter, accent |
| 19 | SBW | left edge x and y, width x and y |
| 20 | SETCURRENTPOINT | x, y |
| 21 | CHARSTRING | name of the letter |
| 22 | NUMERIC | not used by the reader |
| 23 | MINMAX | smallest x and y, greatest x and y; the first command of each letter |

In SEAC the last two values are the places of the two letters, with a minus in front. If a letter isn't known yet when the font is made, its code stands there. The reader does nothing with the stems.

## Open questions and notes

- A remark in the source puts the commands at 2100 for a simple font. The code itself puts them right after the table, at 2560.
- The numbers of the commands come from their order in `MFT.cdl`.

## Sources

- [`MFT_FontManager.cxx`](https://github.com/Open-Cascade-SAS/OCCT/blob/1e0440a227a3f02e2ca05cb1d408a5f957139777/src/MFT/MFT_FontManager.cxx)
- [`MFT_FontManager.cdl`](https://github.com/Open-Cascade-SAS/OCCT/blob/1e0440a227a3f02e2ca05cb1d408a5f957139777/src/MFT/MFT_FontManager.cdl)
- [`MFT.cdl`](https://github.com/Open-Cascade-SAS/OCCT/blob/1e0440a227a3f02e2ca05cb1d408a5f957139777/src/MFT/MFT.cdl)
- [`MFT_CommandDescriptor.hxx`](https://github.com/Open-Cascade-SAS/OCCT/blob/1e0440a227a3f02e2ca05cb1d408a5f957139777/src/MFT/MFT_CommandDescriptor.hxx)
