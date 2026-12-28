---
id: adobe-binary-screen-font
name: "Adobe Binary Screen Font (ABF)"
also_known_as: ["ABF", "Adobe screen font"]
kinds: ["game graphics, sprite or bitmap font", "raster"]
extensions: ["abf"]
mime_types: []
platforms: ["Atari ST", "Amiga"]
developers: ["Adobe"]
first_released: "<=1989"
date_basis: "sourced limit: the description names an earlier version of 16 January 1989"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples"]
---

# Adobe Binary Screen Font (ABF)

A bitmap font for the screen, with the same content as Adobe's text format BDF but as bytes. All letters stand side by side in one wide picture.

## How to recognise it

First byte 1 or 2, second byte 1, 2 or 4. The file must be at least 156 bytes long.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| PageStream 2 (Atari ST) | shows text with these files instead of the outlines |
| BitMaker (Atari ST) | wrote them for PageStream, from Type 1 fonts |
| FontConv 1.2 (Amiga) | wrote them from Macintosh screen fonts |

## Documentation

- [Adobe Technical Note 5006: Adobe Binary Screen Font Files Specification](https://adobe-type-tools.github.io/font-tech-notes/pdfs/5006.ABF_Spec.pdf), 31 March 1992, by the maker
- [PageStream 2 user manual](https://archive.org/details/atari-page-stream-2-user-manual-1st-ed-june-1991), June 1991: what ABF files are for, in the chapter on fonts
- [ST Report 8.20](https://archive.org/details/st-report-820), 15 May 1992: announcement of BitMaker
- [AC's Guide to the Commodore Amiga, summer 1992](https://archive.org/details/ACs_Guide_To_The_Commodore_Amiga_Summer_92_1992_PiM_Publications_US): the entry on FontConv in the list of free programs

## Samples

None recorded yet.

## Original software

- PageStream 2.1 by Soft-Logik, 1991, for the Atari ST, four disks from [TOSEC's collection](https://archive.org/details/Atari_ST_TOSEC_2012_04_23): [1](https://archive.org/download/Atari_ST_TOSEC_2012_04_23/Atari_ST_TOSEC_2012_04_23.zip/Atari%20ST%20%5BTOSEC%5D/Applications/%5BST%5D/Atari%20ST%20-%20Applications%20-%20%5BST%5D%20%28TOSEC-v2011-08-31_CM%29/Page%20Stream%20v2.1%20%281991%29%28Soft-Logik%20Publishing%29%28Disk%201%20of%204%29.zip), [2](https://archive.org/download/Atari_ST_TOSEC_2012_04_23/Atari_ST_TOSEC_2012_04_23.zip/Atari%20ST%20%5BTOSEC%5D/Applications/%5BST%5D/Atari%20ST%20-%20Applications%20-%20%5BST%5D%20%28TOSEC-v2011-08-31_CM%29/Page%20Stream%20v2.1%20%281991%29%28Soft-Logik%20Publishing%29%28Disk%202%20of%204%29.zip), [3](https://archive.org/download/Atari_ST_TOSEC_2012_04_23/Atari_ST_TOSEC_2012_04_23.zip/Atari%20ST%20%5BTOSEC%5D/Applications/%5BST%5D/Atari%20ST%20-%20Applications%20-%20%5BST%5D%20%28TOSEC-v2011-08-31_CM%29/Page%20Stream%20v2.1%20%281991%29%28Soft-Logik%20Publishing%29%28Disk%203%20of%204%29.zip), [4](https://archive.org/download/Atari_ST_TOSEC_2012_04_23/Atari_ST_TOSEC_2012_04_23.zip/Atari%20ST%20%5BTOSEC%5D/Applications/%5BST%5D/Atari%20ST%20-%20Applications%20-%20%5BST%5D%20%28TOSEC-v2011-08-31_CM%29/Page%20Stream%20v2.1%20%281991%29%28Soft-Logik%20Publishing%29%28Disk%204%20of%204%29.zip). Its manual is linked above
- BitMaker 1.1 by MegaType Software, 1992, for the Atari ST: only its announcement was found
- FontConv 1.2 by Gary Knight, 1991, for the Amiga: on [Fish disk 528 at Aminet](https://aminet.net/package/misc/fish/fish-0528), with its readme

## Related formats

- [Glyph Bitmap Distribution Format (BDF)](../g/glyph-bitmap-distribution-format.md): the same content as text

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | order of the bytes in all numbers: 1 low byte first, 2 high byte first |
| 1 | 1 | the picture is made of units of 1, 2 or 4 bytes |
| 2 | 2 | version × 256 + number after the point |
| 4 | 60 | copyright |
| 64 | 60 | name |
| 124 | 2 | size in points |
| 126 | 2 + 2 | dots per inch, x and y |
| 130 | 8 | box around all letters: width, height, left, bottom, 2 bytes each |
| 138 | 2 | number of letters |
| 140 | 2 | bytes per row of the picture |
| 142 | 2 | size of the names |
| 144 | 4 | offset of the list of letters |
| 148 | 4 | offset of the names |
| 152 | 4 | offset of the picture |

Offsets count from the start of the file. The parts follow in the order list of letters, picture, names.

An entry in the list of letters has 8 numbers of 2 bytes: step to the next letter, code, box (width, height, left, bottom), place of the name counted from the start of the names, and place in the picture. Names end with a zero.

The picture is as high as the tallest letter. Each letter takes as many columns as its box is wide. Its place is the number of *bits* from the start of the picture. In each unit the highest bit is the leftmost pixel. So with units of 2 or 4 bytes and the low byte first, the bytes of a unit are swapped.

The widths for the printer that a BDF file has are left out.

## Open questions and notes

- The description contradicts itself about the offsets at 144 to 155. A table has two of them, a drawing has three. This page follows the drawing, in which the sizes add up to its own offsets.
- It counts the place of a letter "from the beginning of the second section", which would be the list of letters. Its text says that places count from the start of the picture.
- This page rests on the maker's description alone. It was not compared with a program or a file.

## Sources

- [Adobe Technical Note 5006](https://adobe-type-tools.github.io/font-tech-notes/pdfs/5006.ABF_Spec.pdf)
- Date: <https://adobe-type-tools.github.io/font-tech-notes/pdfs/5006.ABF_Spec.pdf>
- [PageStream 2 user manual](https://archive.org/details/atari-page-stream-2-user-manual-1st-ed-june-1991)
- [ST Report 8.20](https://archive.org/details/st-report-820)
- [AC's Guide to the Commodore Amiga](https://archive.org/details/ACs_Guide_To_The_Commodore_Amiga_Summer_92_1992_PiM_Publications_US)
- [Aminet: Fish disk 528](https://aminet.net/package/misc/fish/fish-0528), description and list of contents
