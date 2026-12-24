---
id: postscript-type-1-font
name: "PostScript Type 1 font"
also_known_as: ["Type 1 font", "PFB", "PFA", "Adobe Type 1", "Printer Font Binary", "Printer Font ASCII"]
kinds: ["vector"]
extensions: ["pfb", "pfa"]
mime_types: []
platforms: ["DOS", "Windows", "Unix", "any"]
developers: ["Adobe"]
first_released: "1984"
date_basis: "sourced: brought out with PostScript"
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

# PostScript Type 1 font

Adobe's outline fonts for PostScript printers. The file is a small PostScript program. Its second half is scrambled, and inside it the outline of each letter is scrambled once more. PFA is the plain text form. PFB, used on PCs, stores the scrambled part as bytes, which takes half the room.

## How to recognise it

PFA starts with `%!PS-AdobeFont` or `%!FontType1`. PFB has `80 01` and 4 bytes with a length before it.

## Versions and variants

| Form | Content |
|---|---|
| PFA | text all through, the scrambled part as hexadecimal numbers |
| PFB | blocks, the scrambled part as bytes |
| LWFN | blocks in Macintosh resources, see [Macintosh Type 1 font (LWFN)](../m/mac-type-1-font.md) |

## What opens it

| Program | What it does |
|---|---|
| [FreeType](https://freetype.org/) | reads both forms and draws the letters |
| PostScript printers | run the program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Adobe Type 1 Font Format](https://adobe-type-tools.github.io/font-tech-notes/pdfs/T1_SPEC.pdf), the maker's book
- [Adobe Technical Note 5040](https://adobe-type-tools.github.io/font-tech-notes/pdfs/5040.Download_Fonts.pdf), with the blocks of PFB
- FreeType: [`t1parse.c`](https://github.com/freetype/freetype/blob/84255ea20269cfc0f92fd15cdfcd8afa1e7e9c8c/src/type1/t1parse.c) and [`t1decode.c`](https://github.com/freetype/freetype/blob/84255ea20269cfc0f92fd15cdfcd8afa1e7e9c8c/src/psaux/t1decode.c)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Macintosh Type 1 font (LWFN)](../m/mac-type-1-font.md): the same on the Macintosh
- [Compact Font Format (CFF)](../c/compact-font-format.md): a later and smaller form of the same outlines
- [Type 42 font](../t/type-42-font.md): a TrueType font packed into PostScript
- [Open CASCADE vector font (MFT)](../o/open-cascade-mft-font.md): the same drawing commands as plain numbers

## Technical specification

**Blocks of PFB.** Each starts with the byte 80 (hexadecimal) and a kind: 1 text, 2 bytes, 3 end of file. Kinds 1 and 2 have a length next (4 bytes, low byte first) and then the data. Several blocks of one kind may follow each other and belong together.

**First part.** Readable PostScript. It gives the name of the font, the box around all letters (`/FontBBox`), a matrix (`/FontMatrix`, usually 0.001 for the size, so that 1000 units are the height of the font), and `/Encoding`, a name for each of the 256 character codes. It ends with `currentfile eexec`.

**Second part.** Scrambled bytes, in PFA as hexadecimal numbers. A running number of 16 bits starts at 55665. For each byte:

- plain byte = byte exclusive or the high byte of the running number
- running number = (byte + running number) × 52845 + 22719, modulo 65536

The first 4 plain bytes are thrown away. After this part there are 512 zeros as text and `cleartomark`.

The plain text has the list `/Subrs` with shared pieces of outlines, and `/CharStrings` with one entry per letter: its name, a length, a word such as `RD` or `-|`, one space, and that number of bytes. These bytes are scrambled in the same way, but starting at 4330. The first 4 bytes are thrown away too, or as many as `/lenIV` says.

**Outline of a letter.** Numbers and commands. Numbers are put on a stack, and a command uses them and mostly empties it.

| First byte | Number |
|---|---|
| 32–246 | byte − 139 |
| 247–250 | (byte − 247) × 256 + next byte + 108 |
| 251–254 | −(byte − 251) × 256 − next byte − 108 |
| 255 | the next 4 bytes, high byte first, with sign |

| Command | Numbers | Meaning |
|---|---|---|
| 13 | left, width | start at (left, 0), step to the next letter |
| 12 7 | x, y, step x, step y | the same with y |
| 21, 22, 4 | dx dy, dx, dy | go to a new place |
| 5, 6, 7 | dx dy, dx, dy | line |
| 8 | six | curve with two control points, each point counted from the one before |
| 30 | dy1 dx2 dy2 dx3 | curve that starts upright and ends level |
| 31 | dx1 dx2 dy2 dy3 | curve that starts level and ends upright |
| 9 | | close the contour; the pen stays where it was |
| 14 | | end of the letter |
| 1, 3, 12 2, 12 1, 12 0 | | hints about stems and dots, for small sizes |
| 10, 11 | number of the piece | run a piece from `/Subrs`, and return from it |
| 12 12 | a, b | a divided by b |
| 12 6 | five | letter with an accent, made of two others |
| 12 16, 12 17 | | call one of a few PostScript routines, and get a number back |
| 12 33 | x, y | set the present place |

y goes up. In a letter with an accent (12 6) the numbers are: left space of the accent, x and y of the accent, and the codes of the letter and of the accent in Adobe's standard code.

*Flat curves.* Pieces 0 to 2 of `/Subrs` are for two curves in a row that are nearly flat. Between a call of piece 1 and one of piece 0 there are seven moves, each followed by a call of piece 2. The first goes to a reference point and draws nothing. The other six are the points of the two curves. Before piece 0 stand three numbers: the height in hundredths of a pixel below which a straight line is drawn, and the last point. FreeType always draws the curves.

*Changing hints.* Piece 3 does nothing. `n 1 3` with 12 16, 12 17 and 10 runs piece n, which has new hints.

## Open questions and notes

- FreeType checks for `%!PS-AdobeFont` and `%!FontType`, and takes the first block of a PFB always as text, though the note by Adobe does not ask for that.

## Sources

- [Adobe Type 1 Font Format](https://adobe-type-tools.github.io/font-tech-notes/pdfs/T1_SPEC.pdf)
- [Adobe Technical Note 5040](https://adobe-type-tools.github.io/font-tech-notes/pdfs/5040.Download_Fonts.pdf)
- FreeType: [`t1parse.c`](https://github.com/freetype/freetype/blob/84255ea20269cfc0f92fd15cdfcd8afa1e7e9c8c/src/type1/t1parse.c) and [`t1decode.c`](https://github.com/freetype/freetype/blob/84255ea20269cfc0f92fd15cdfcd8afa1e7e9c8c/src/psaux/t1decode.c)
- Date: <https://en.wikipedia.org/wiki/PostScript_fonts>
