---
id: impress-imagen
name: "imPRESS (Imagen printer language)"
also_known_as: ["Imagen printer data"]
kinds: ["raster", "vector"]
extensions: ["imp"]
mime_types: []
platforms: ["printers"]
developers: ["IMAGEN Corporation"]
first_released: "<=1981"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["samples", "date", "software that opens it"]
---

# imPRESS (Imagen printer language)

The page language of the laser printers of IMAGEN Corporation, which were common at universities in the 1980s. A document is a line of text with settings and then a stream of one-byte commands: characters, rules, paths and bitmaps.

## How to recognise it

The file starts with `@document(` and a list of settings, among them `language impress`. The commands follow directly after the closing bracket.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| Preliminary edition, 1981 | For the IMPRINT-10; commands as text or as bytes, with other numbers than later | IMAGEN's manual |
| Version 0 | Described in a handbook of June 1982, which was not found. It had another head | manual of 1983 |
| Version 1 | The numbers given below. The head with `@document` is new | [manual of 1983](https://archive.org/details/bitsavers_imagenIMPRg83_7233879) |

## What opens it

No program that shows these files was found. gnuplot and Ghostscript can write them.

## Documentation

- [imPRESS Manual, preliminary edition](https://archive.org/details/bitsavers_imagenimPryMay81_1540952), May 1981: the first form of the language. The scan is hard to read in places.
- [IMPRINT-10 System Manual](https://archive.org/details/bitsavers_imagenIMPRg83_7233879), August 1983. Chapter 9 describes every command of version 1 with its values, and chapter 3 the head.
- [impcodes.h](https://github.com/gnuplot/gnuplot/blob/fbeb88eadedf927a4d778b41dd118e373f33eacb/term/impcodes.h) in gnuplot: the list of command numbers, by the University of California, Berkeley, 1985.
- [imagen.trm](https://github.com/gnuplot/gnuplot/blob/fbeb88eadedf927a4d778b41dd118e373f33eacb/term/imagen.trm) in gnuplot: how to write a page with paths and text.
- [gdevimgn.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdevimgn.c) in Ghostscript: how to write bitmaps, and the quoting for a serial line.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [DVI](../d/dvi.md), whose drivers often made this data.

## Technical specification

What follows is version 1 of the language, after the manual of 1983 and the programs that write it. All numbers have the high byte first. A word is a signed number of two bytes. The start of the page is at the top left. Positions count dots: 240 to the inch on the IMPRINT-10, 300 with gnuplot and Ghostscript.

**Head.** For example `@document(language impress, paper a4)`. Upper and lower case mean the same. Ghostscript also sets `jobheader onerror` and `prerasterization off`.

**Commands.** A byte below 128 prints that character of the current family. All others are commands, and their values follow directly.

| Number | Meaning | Values |
| --- | --- | --- |
| 128, 129 | a space of the set width; the same and one dot more | none |
| 130 | small move to the right, out of date | 1 signed byte |
| 131, 132 | one dot forward, one dot back | none |
| 133, 134 | move along the line; move across the lines | word |
| 135, 136 | horizontal position: absolute, relative | word |
| 137, 138 | vertical position: absolute, relative | word |
| 192 | black rectangle, out of date | width, height, distance of its top (1 byte each) |
| 193 | rectangle, black or with the texture | width, height, distance of its top (words) |
| 195, 196 | horizontal and vertical position, out of date | 15 bits, then a bit: 1 = relative |
| 197 | new line | none |
| 198 | shape of a character, out of date | as 199, but the five sizes take one byte each |
| 199 | shape of a character | see below |
| 200 | delete a character | its name (2 bytes) |
| 203 | make a texture | name (2 bytes), first row (4 bytes), rows with it, empty rows, dots to shift right each time, how to combine (1 byte each) |
| 205 | direction of the axes | 1 byte: a zero bit, start (2 bits), relation of the axes (2 bits), turn (3 bits) |
| 206 | direction of the text | 1 byte: 5 zero bits, direction of a line in quarter turns (2 bits), side on which the next line comes (1 bit) |
| 207 | choose a family | 1 byte, 0 to 95 |
| 208, 209, 210 | distance of lines, start of line, width of a space | word |
| 211, 212 | save the state, restore it | none |
| 213 | position back to 0, 0 | none |
| 214 | what 211 saves | 2 bytes: 7 zero bits and 9 switches |
| 219 | end of page | none |
| 221 | table for a family | family, number of pairs (1 byte each); each pair is the number of a map and the name of a font, ended by a zero byte |
| 222 | map of characters | number of the map, number of groups (1 byte each); each group is the first character (1 byte), the first sign in the font (word) and how many (1 byte) |
| 230 | path | number of points (word), then x and y of each (words) |
| 231 | texture for filling | 2 bytes: 2 zero bits, family and number (7 bits each) |
| 232 | width of the pen | 1 byte, 1 to 20 |
| 233, 234 | fill the path, draw the path | how to combine (1 byte) |
| 235 | bitmap | see below |
| 236 | enlargement of the page's graphics | 1 byte: 0, 1, 2 = 1, 2, 4 times |
| 240 | really remove the characters deleted with 200 | none |
| 242 | define a macro | number (1 byte), length (word), commands |
| 243 | run a macro | number (1 byte) |
| 255 | end of document; may be missing | none |

The list from Berkeley also has 201 and 202 (delete a class, a font), 237 (dashes) and 254 (nothing). The manual of 1983 doesn't have them.

**How to combine.** 0 = white, 3 = replace what is there, 7 = add the black dots, 15 = black.

**Shape of a character (199).** First its name in 2 bytes: turn (2 bits), family (7 bits) and number (7 bits). Then five words: how far to move on, width, distance from the left, height, distance from the top. Then the rows from the top down. Each row is filled up to whole bytes, the highest bit is the left dot, and 1 is black. The textures are such shapes with 32 × 32 dots.

**Bitmap (235).** One byte says how the dots combine with the page (7 = add black). Then come two bytes: how many squares lie side by side, and how many one below the other. Each square has 32 × 32 dots in 128 bytes: 32 rows of 4 bytes, from the top down. The highest bit is the left dot, and 1 is black. The squares follow row by row. The bitmap lies at the current position, which the manual of 1983 rounds down to a multiple of 32 dots. With enlargement 1 or 2 it has 150 or 75 dots to the inch on a printer with 300.

**Quoting.** On a parallel connection some bytes have another use. If it is built for that, Ghostscript replaces 02, 04, 11 and 13 (hexadecimal) by 02 and two hexadecimal digits, and ends the stream with 04.

## Open questions and notes

- The numbers of the 1981 manual are different: 128 saves the state there and 129 restores it, for example.
- Ghostscript doesn't send empty squares, and sets the position again after them.

## Sources

- Date: the date of the preliminary manual.
- [imPRESS Manual, preliminary edition](https://archive.org/details/bitsavers_imagenimPryMay81_1540952)
- [impcodes.h](https://github.com/gnuplot/gnuplot/blob/fbeb88eadedf927a4d778b41dd118e373f33eacb/term/impcodes.h)
- [imagen.trm](https://github.com/gnuplot/gnuplot/blob/fbeb88eadedf927a4d778b41dd118e373f33eacb/term/imagen.trm)
- [gdevimgn.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdevimgn.c)
- [IMPRINT-10 System Manual](https://archive.org/details/bitsavers_imagenIMPRg83_7233879), August 1983
