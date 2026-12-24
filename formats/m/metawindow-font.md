---
id: metawindow-font
name: "MetaWINDOW font (FNT)"
also_known_as: ["Metagraphics font"]
kinds: ["game graphics, sprite or bitmap font", "vector"]
extensions: ["fnt"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Metagraphics Software"]
first_released: "<=1989"
date_basis: "sourced limit: the maker's own header file for this format is from November 1989"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "no known tool"
status: researched
needs: ["date", "samples", "original software"]
---

# MetaWINDOW font (FNT)

The fonts of MetaWINDOW, a library for drawing on the screen that programmers built into their DOS programs. Its maker, Metagraphics, also sold an editor for them, FontWINDOW. A font holds either pixels or strokes, and the header is the same for both.

## How to recognise it

The eight letters `METAFONT` stand at byte 50. The first byte is `02` for version 2.0 and `12` for version 2.1.

## Versions and variants

| Version | Used by |
|---|---|
| 2.0 | MetaWINDOW 2.0 to 3.3 |
| 2.1 | MetaWINDOW 3.4 and later, which also read 2.0 |

## What opens it

None known. MetaWINDOW itself drew the fonts.

## Documentation

- [Metagraphics: .fnt font file specification](https://www.metagraphics.com/metawindow/fonts/fnt-specs.htm), a chapter of the FontWINDOW manual
- Metagraphics, [`GRFONTS.H`](https://github.com/rudyrucker/chaos/blob/aef9d3a36a0bb36a6cd958a2f21618494e9c1683/Start_Menu/GRFONTS.H): the same structure in the header file of version 3.4, with comments

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

This is version 2.1. Numbers have the low byte first. Places count from the start of the file.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | version: main number in the low four bits, the rest in the high four |
| 1 | 1 | revision of the font |
| 2 | 1 | length of the name |
| 3 | 16 | name, ends with a zero |
| 19 | 3 × 10 | additions to the name for weight, slope and width |
| 49 | 1 | styles that MetaWINDOW must not make by itself |
| 50 | 8 | `METAFONT` |
| 58 | 1 | weight, 0 light to 255 black |
| 59 | 1 | code: 0 ANSI, 1 EBCDIC, 2 IBM, 3 Adobe, 4 Mac, 5 Kanji |
| 60 | 4 | memory needed for the font |
| 64 | 2 | last character |
| 66 | 2 | first character |
| 68 | 2 | size in points |
| 70 | 2 | family |
| 72 | 2 | style: bold 1, italic 2, condensed 4, extended 8, underline 16, strikeout 32, outline 64, shadow 128 |
| 74 | 2 | flags, see below |
| 76 | 2 × 4 | colours of the letters and the ground |
| 84 | 2 × 1 | first and last character once more, as single bytes |
| 86 | 2 | width, for a font of fixed width |
| 88 | 2 | height of the picture |
| 90 | 2 | shift, for a font of fixed width |
| 92 | 2 × 2 | rows above and below the baseline |
| 96 | 2 | distance from line to line |
| 98 | 2 | character to show for a missing one |
| 100 | 2 × 2 | centre, for symbols |
| 104 | 2 | slant for a made-up italic, in tenths of a degree |
| 106 | 2 × 2 | place of the underline, and the gap it leaves around descenders |
| 110 | 4 | place of the location table |
| 114 | 4 | place of the table of widths |
| 118 | 4 | place of the kerning table, not used |
| 122 | 4 | place of a table of sizes, for strokes |
| 126 | 4 | place of the bitmap record |
| 130 | 4 | place of the row table |
| 134 | 4 | place of the pixels or strokes |
| 138 | 5 × 4 | places of the texts: copyright, supplier, author, remarks, date |
| 158 | 8 × 4 | measures of the design as fixed-point numbers |
| 190 | 2 | not used |
| 192 | 16 × 4 | places of tables of widths for other styles |

**Flags**

| Bits | Meaning |
|---|---|
| 0 to 2 | 0 pixels, 1 or 2 strokes or outlines |
| 3 | letters have their own widths |
| 4, 5 | 0 not packed, 1 run lengths in rows, 2 run lengths in two dimensions |
| 8, 9 | unit of the widths: 0 pixel, 1 is 1/256, 2 is 1/65535 |
| 10, 11 | 0 the left pixel is the highest bit, 1 the lowest |

**Pixels.** All characters stand side by side in one wide picture, with the top row first. The location table has a number of 2 bytes for each character: the column where it starts. There is one more at the end, so the next number minus this one is the width of the picture. The bitmap record gives the number of bytes per row, at its byte 8 (2 bytes). The row table is only room for the program's own use, and what the file has there means nothing. The pixels are the last thing in the file.

The table of widths has two bytes for each character: the step to the next one, and a shift of the picture to the right, with sign. Both are `FF` if there is no such character.

**Strokes.** There is no bitmap record and no row table. The location table says where each character starts, counted from the start of the strokes. A character is a list of points, one byte with sign for x and one for y, and y goes up from the lower left corner. Each point is joined to the one before. The pair −1, −2 lifts the pen, so the next point is not joined, and −1, −1 ends the character. The field at 98 is now the width of the grid, the one at 96 its height, and the one at 100 the origin. The missing character is the one that follows the last.

## Open questions and notes

- The offsets were added up from the sizes of the fields. They come to 256 bytes, which is the size that the header file names.
- The way the packed pixels are stored is not described.
- For strokes the text says that the flags are 2, while its table gives 1 for "outline/stroked" and 2 for outline.

## Sources

- Date: [`GRFONTS.H`](https://github.com/rudyrucker/chaos/blob/aef9d3a36a0bb36a6cd958a2f21618494e9c1683/Start_Menu/GRFONTS.H), dated 13 November 1989
- [Metagraphics: .fnt font file specification](https://www.metagraphics.com/metawindow/fonts/fnt-specs.htm)
