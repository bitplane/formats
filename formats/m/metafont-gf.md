---
id: metafont-gf
name: "METAFONT generic font (GF)"
also_known_as: ["GF", "Generic Font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["gf"]
mime_types: []
platforms: ["Any"]
developers: ["David R. Fuchs", "Donald Knuth"]
first_released: "1984"
date_basis: "sourced"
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

# METAFONT generic font (GF)

The bitmap font that the program METAFONT writes. Each character is a list of commands that paint black and white runs. Other programs turn it into the smaller PK format for printing.

## How to recognise it

The first two bytes are F7 83. The file ends with at least four bytes DF. METAFONT writes so many of them that the length is a multiple of 4.

The ending often has the resolution in front, such as `.300gf`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GFtype](https://github.com/TeX-Live/texlive-source/blob/e05ca52df2ff99c9dc268b1d800db14d96326d28/texk/web2c/gftype.web) | a program of the TeX distribution. It prints the content of a file as text and small pictures |
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/metafont/gf.py) | reads the format and converts it to other font formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`gftype.web`](https://github.com/TeX-Live/texlive-source/blob/e05ca52df2ff99c9dc268b1d800db14d96326d28/texk/web2c/gftype.web): the full description of the format and a program that checks files
- [monobit, `gf.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/metafont/gf.py): a second reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the high byte first. A file is a row of commands. Each one is a byte, with parameters after some of them.

| Byte | Name | Parameters and effect |
|---|---|---|
| 0 to 63 | paint_0 to paint_63 | paint that many pixels |
| 64 to 66 | paint1 to paint3 | the number has 1, 2 or 3 bytes |
| 67 | boc | start of a character: code, pointer to an earlier character, lowest and highest column, lowest and highest row, 4 bytes each |
| 68 | boc1 | short form: code, width part, highest column, height part, highest row, 1 byte each. The lowest column is the highest minus the width part, and the same for rows |
| 69 | eoc | end of the character |
| 70 | skip0 | go to the next row |
| 71 to 73 | skip1 to skip3 | a number d with 1, 2 or 3 bytes: go down d + 1 rows |
| 74 to 238 | new_row_0 to new_row_164 | go to the next row, start that many columns from the left edge, with black |
| 239 to 242 | xxx1 to xxx4 | a note: a length with 1 to 4 bytes, then the text |
| 243 | yyy | a number with 4 bytes that belongs to a note |
| 244 | no_op | nothing |
| 245 | char_loc | metrics and place of a character: code (1 byte), then dx, dy, width and pointer, 4 bytes each |
| 246 | char_loc0 | short form: code (1 byte), dx in whole pixels (1 byte), width and pointer, 4 bytes each |
| 247 | pre | start of the file: the number 131, a length with 1 byte, and a text |
| 248 | post | start of the closing part |
| 249 | post_post | end of the closing part: a pointer to post (4 bytes), the number 131, then bytes DF |

**Painting.** A character starts in the top row, at the lowest column, with white. After each paint command the colour changes between white and black, so runs alternate. skip goes back to the lowest column and to white. Rows go downwards, and rows that nothing is painted in stay white. The picture is highest column − lowest column + 1 pixels wide, and the same for the rows.

**Closing part.** After post come: a pointer to the byte after the last eoc, the design size, a check sum, the pixels in a point across and down, and the lowest and highest column and row of all characters, 4 bytes each. The char_loc commands follow, one for each character.

**Units**

| Value | Unit |
|---|---|
| design size | 1 / 2²⁰ point |
| pixels in a point | 1 / 2¹⁶ |
| dx, dy | 1 / 2¹⁶ pixel |
| width | 1 / 2²⁰ of the design size |

There are 72.27 points in an inch. The place (0, 0) is the reference point of a character.

## Open questions and notes

- Characters whose codes differ by a multiple of 256 share one char_loc command.

## Sources

- Date: the version history at the start of `gftype.web`. The program began in March 1984. It changed to a new form of the format in December 1984 and again in February 1985
- [`gftype.web`](https://github.com/TeX-Live/texlive-source/blob/e05ca52df2ff99c9dc268b1d800db14d96326d28/texk/web2c/gftype.web)
- [monobit, `gf.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/metafont/gf.py)
