---
id: impress-imagen
name: "imPRESS (Imagen printer language)"
also_known_as: ["Imagen printer data"]
kinds: ["raster and vector"]
extensions: ["imp"]
mime_types: []
platforms: ["Imagen laser printers"]
developers: ["IMAGEN Corporation"]
first_released: "<=1981"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["samples", "date", "specification"]
---

# imPRESS (Imagen printer language)

The page language of the laser printers of IMAGEN Corporation, which were common at universities in the 1980s. A document is a line of text with settings and then a stream of one-byte commands: characters, rules, paths and bitmaps.

## How to recognise it

The file starts with `@document(` and a list of settings, among them `language impress`. The commands follow directly after the closing bracket.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| Preliminary edition, 1981 | For the IMPRINT-10; commands as text or as bytes, with other numbers than later | IMAGEN's manual |
| Later form | The numbers given below | gnuplot, Ghostscript |

## What opens it

No program that shows these files was found. gnuplot and Ghostscript can write them.

## Documentation

- [imPRESS Manual, preliminary edition](https://archive.org/details/bitsavers_imagenimPryMay81_1540952), May 1981: the first form of the language. The scan is hard to read in places.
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

What follows is the later form, as gnuplot and Ghostscript write it. Numbers of two bytes have the high byte first. The start of the page is at the top left, and positions count dots, 300 to the inch.

**Head.** For example `@document(language impress, paper a4)`. Ghostscript also sets `jobheader onerror` and `prerasterization off`.

**Commands.** A byte below 128 prints that character of the current family.

| Number | Meaning |
| --- | --- |
| 128 to 134 | small moves: a space, one dot more, one dot less, and moves by a given distance |
| 135, 136 | horizontal position: absolute, relative (2 bytes) |
| 137, 138 | vertical position: absolute, relative (2 bytes) |
| 192, 193 | rules |
| 197 | new line |
| 198, 199 | shape of a character, small and large |
| 200 to 202 | delete a character, a class, a font |
| 205 | direction of the axes (1 byte) |
| 206 | direction of the text (1 byte) |
| 207 | choose a family (1 byte) |
| 208, 209, 210 | distance of lines, start of line, width of a space (2 bytes each) |
| 211, 212 | save and restore the state |
| 213 | start of page: position back to 0, 0 |
| 219 | end of page |
| 221, 222 | table for a family; map of characters |
| 230 | path: number of points (2 bytes), then x and y of each (2 bytes each) |
| 231 | texture for filling |
| 232 | width of the pen (1 byte) |
| 233, 234 | fill the path, draw the path (1 byte: how to combine; 15 = black) |
| 235 | bitmap |
| 236 | enlargement of bitmaps: 0, 1, 2 = 1, 2, 4 times |
| 237 | dashes |
| 254 | nothing |
| 255 | end of document |

**Bitmap (235).** One byte says how the dots combine with the page (7 = add black). Then come two bytes: how many squares lie side by side, and how many one below the other. Each square has 32 × 32 dots in 128 bytes: 32 rows of 4 bytes, from the top down. The highest bit is the left dot, and 1 is black. The squares follow row by row. The bitmap lies at the current position, and with enlargement 1 or 2 it has 150 or 75 dots to the inch.

**Quoting.** On a parallel connection some bytes have another use. If it is built for that, Ghostscript replaces 02, 04, 11 and 13 (hexadecimal) by 02 and two hexadecimal digits, and ends the stream with 04.

## Open questions and notes

- The numbers of the 1981 manual are different: 128 saves the state there and 129 restores it, for example. No manual of the later form was found, so the parameters of the commands that gnuplot and Ghostscript don't use are missing here.
- The table leaves out some old or rare numbers: 195, 196 and 214.
- Ghostscript doesn't send empty squares, and sets the position again after them.

## Sources

- Date: the date of the preliminary manual.
- [imPRESS Manual, preliminary edition](https://archive.org/details/bitsavers_imagenimPryMay81_1540952)
- [impcodes.h](https://github.com/gnuplot/gnuplot/blob/fbeb88eadedf927a4d778b41dd118e373f33eacb/term/impcodes.h)
- [imagen.trm](https://github.com/gnuplot/gnuplot/blob/fbeb88eadedf927a4d778b41dd118e373f33eacb/term/imagen.trm)
- [gdevimgn.c](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdevimgn.c)
