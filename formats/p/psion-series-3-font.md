---
id: psion-series-3-font
name: "Psion Series 3 font"
also_known_as: ["Psion font", "Psion fast font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fon"]
mime_types: []
platforms: ["Psion"]
developers: ["Psion"]
first_released: "<=1991"
date_basis: "sourced limit: the programming manual"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
---

# Psion Series 3 font

Dot fonts for the Psion Series 3, a pocket computer of the 1990s. Programs in its language OPL load them with the command `GLOADFONT`. A second kind, the fast font, is laid out so that letters up to 8 pixels wide are drawn more quickly.

## How to recognise it

`46 4F 4E E3 30 30` (`FON` and three bytes) for the common kind, `46 4E 31 C5 10 10` (`FN1` and three bytes) for the fast one

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Psion Series 3 | programs load them |
| Fonteditor by Steve Godfrey (Psion Series 3a, closed) | opens, changes and saves them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Psionics Files: FONT.FMT](http://www.davros.org/psion/psionics/font.fmt), a description by the collectors of these papers, 13 September 1994
- [The physical structure of font files](https://archive.org/download/palmtop-cd-2/palmtop%20cd2.zip/palmtop%20cd2%2Flibrary%2Fprog%2FOPLEXAMP%2FFONTFORM.TXT), a text of 1993 on [Palmtop User Magazine CD 2](https://archive.org/details/palmtop-cd-2): the header as a structure in C, and both kinds of font
- [Psion Series 3 Programming Manual](https://archive.org/details/psion-series-3-programming-manual) (1991): how programs load a font

## Samples

- [Psion software from cdtextfiles.com](https://archive.org/details/psion-cdtextfiles.com): many `.FON` files, for example in `PSION/GAMES/INFOCOM/FONTS`
- [Palmtop User Magazine CD 2](https://archive.org/details/palmtop-cd-2) (1998): `library/vault/FONTS1.ZIP` and others

## Original software

- Fonteditor 1.31 by Steve Godfrey (1994), for the Series 3a: folder `PSIPROG/FONTED` on [Koch Psion Series 3/3a Shareware 2](https://archive.org/details/koch-psion-series-3-3a-shareware-vol-2) (1995)
- [PC emulation of the Psion Series 3](https://archive.org/details/s3-emul) by Psion (1992), for DOS
- [Psion ODE](https://archive.org/details/psion-ode), Psion's Windows editor and translators for OPL programs

None of them was opened for this page.

## Related formats

None known.

## Technical specification

From the Psionics paper. Numbers have two bytes, the low one first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 6 | mark, see above |
| 6 | 2 | checksum (CRC with x^16 + x^12 + x^5 + 1) of widths and picture |
| 8 | 2 | length of the file from offset 10 on |
| 10 | 2 | first character |
| 12 | 2 | last character |
| 14 | 2 | height in rows |
| 16 | 2 | rows below the baseline |
| 18 | 2 | rows above it |
| 20 | 2 | width of the figures |
| 22 | 2 | largest width |
| 24 | 2 | flags |
| 26 | 16 | name, filled up with spaces |
| 42 | 2 | perhaps the length of the widths |
| 44 | 18 | not known. Offset 50 seems to have the height, 52 the bytes for each row and 56 the height × 8 |
| 62 | | widths, then the picture |

**Flags.** 0: ASCII. 1: code page 850 for the upper half. 2: bold. 3: italic. 4: with serifs. 5: letters of the same width.

**Widths, common kind.** One number for each character and one more: twice the column in the picture where the character begins. The last number is twice the width of the picture. An odd number means that the character is missing.

**Widths, fast kind.** 256 bytes with the width of each character, 0 to 8.

**Picture.** All characters stand side by side in one picture, rows from the top. The lowest bit is the left pixel. In a fast font each character has its own byte in the row, and it is at the left of these 8 pixels.

## Open questions and notes

- The two descriptions agree on the mark, the checksum, the widths and the picture. Only the Psionics paper gives the bytes from offset 42 to 61.

## Sources

- Date: [Psion Series 3 Programming Manual](https://archive.org/details/psion-series-3-programming-manual), November 1991: fonts of one's own and `gLOADFONT`
- [The physical structure of font files](https://archive.org/download/palmtop-cd-2/palmtop%20cd2.zip/palmtop%20cd2%2Flibrary%2Fprog%2FOPLEXAMP%2FFONTFORM.TXT)
- [Psionics Files: FONT.FMT](http://www.davros.org/psion/psionics/font.fmt)
