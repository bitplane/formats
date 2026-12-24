---
id: grx-font
name: "GRX font"
also_known_as: ["FNA", "ASCII font format"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt", "fna"]
mime_types: []
platforms: ["MS-DOS", "Linux", "Windows"]
developers: ["Csaba Biegl", "Mariano Alvarez Fernandez"]
first_released: "<=1995"
date_basis: "sourced limit: copyright in the source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool; library"
status: researched
needs: ["date"]
---

# GRX font

Dot fonts of GRX, a graphics library in C. Csaba Biegl wrote it for a DOS version of the GCC compiler. There is a binary form, `.fnt`, and a text form, `.fna`, for changing letters by hand.

## How to recognise it

`.fnt`: `14 02 59 19`, or the same bytes backwards. `.fna`: a text with lines such as `name`, `family` and `isfixed`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GRX](http://grx.gnu.de/) (C) | reads both forms |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GRX User's Manual](http://grx.gnu.de/grx249um.html), on fonts
- [Source of GRX 2.4.9](http://grx.gnu.de/download/grx249.tar.gz): `doc/fna.txt` describes the text form, and `src/fonts/fdv_grx.h` and `fdv_grx.c` read the binary one

## Samples

- [Source of GRX 2.4.9](http://grx.gnu.de/download/grx249.tar.gz), folder `fonts`

## Original software

- [GRX](http://grx.gnu.de/)

## Related formats

- [Borland BGI stroked font](../b/bgi-stroked-font.md): GRX can load these too

## Technical specification

From the source and `fna.txt`.

**`.fnt`.** The low byte comes first, or the high byte if the mark stands backwards.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 19590214 hex |
| 4 | 4 | length of the pictures |
| 8 | 2 | width; the average if letters have their own widths |
| 10 | 2 | height |
| 12 | 2 | first character |
| 14 | 2 | last character |
| 16 | 2 | not 0 if all letters have the same width |
| 18 | 2 | not known |
| 20 | 2 | baseline, counted from the top |
| 22 | 2 | rows of the underline, at the bottom |
| 24 | 16 | name |
| 40 | 16 | family |
| 56 | 2 each | width of each character, only if they differ |
| | | pictures in the same order |

Rows go from the top, each filled up to whole bytes.

**`.fna`.** First lines with a word and a value: `name`, `family`, `isfixed` (0 or 1), `width` or `avgwidth`, `height`, `minchar`, `maxchar`, `baseline` (counted from 1), and perhaps `minwidth`, `maxwidth`, `undwidth` and `note`. Then for each character as many lines as the font is high, with `#` for a pixel that is on and `.` for one that is off. Empty lines and lines that begin with `;` do not count. A line has at most 127 characters.

## Open questions and notes

None recorded yet.

## Sources

- Developers: [source of GRX 2.4.9](http://grx.gnu.de/download/grx249.tar.gz)
- [GRX User's Manual](http://grx.gnu.de/grx249um.html)
