---
id: adobe-prebuilt-font
name: "Adobe prebuilt font (BEPF and LEPF)"
also_known_as: ["prebuilt format"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["bepf", "lepf"]
mime_types: []
platforms: ["Solaris", "NeXTSTEP"]
developers: ["Adobe"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Adobe prebuilt font (BEPF and LEPF)

Screen fonts by Adobe with letters as ready dots, in one or more sizes. The tool `prebuild` made them from BDF fonts. NeXTSTEP had this tool.

## How to recognise it

In `.bepf` files the high byte of a number comes first, and the file begins with two bytes that are not both zero, then `00 03`. A `.lepf` file has the low byte first and begins with `00 00 03 00`.

## Versions and variants

| Ending | Order of bytes and bits |
|---|---|
| `.bepf` | high byte first; the highest bit is the left pixel |
| `.lepf` | low byte first; the lowest bit is the left pixel |

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/unix/prebuilt.py) (Python) | reads both kinds, without the parts for writing from top to bottom |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [monobit: `prebuilt.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/unix/prebuilt.py), source of a reader, with the meaning of each field

## Samples

None recorded yet.

## Original software

- [NEXTSTEP 3.0](https://archive.org/details/NEXTSTEP30), NeXT, 1992
- [NEXTSTEP 3.3](https://archive.org/details/NeXTSTEP33CISC), 1994, with the developer tools

None of them was opened for this page.

## Related formats

None known.

## Technical specification

From the source of monobit. Numbers have 4 bytes where nothing else is said. "Fixed" means a number × 65,536.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 0 if the low byte comes first |
| 2 | 2 | version, 3 |
| 4 | 4 | number of the font |
| 8 | 4 | place of the font's name |
| 12 | 4 | place of the name of the character set: `ISOLatin1CharacterSet` or the font's name again |
| 16 | 2 | number of characters |
| 18 | 2 | number of sizes |
| 20 | 4 | place of the widths |
| 24 | 4 | place of the character names |
| 28 | 4 | length of all names together |
| 32 | 4 | place of the sizes |
| 36 | 4 | place of the list of pictures |
| 40 | 4 | place of the widths for writing down the page, or 0 |
| 44 | 4 | place of the measures for writing down the page, or 0 |
| 48 | 4 | length of all pictures |

Places are counted from the start of the file. Names end with a zero byte, and those of the characters are sorted by the alphabet.

**Sizes.** 28 bytes each: six fixed numbers, the matrix a, b, c, d, tx, ty as in PostScript, and the bits for each pixel.

**Widths.** 8 bytes for each character: two fixed numbers, across and up, for a font of size 1.

**List of pictures.** For the first size all characters, then for the next. An entry has 12 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | width in pixels |
| 1 | 1 | height |
| 2 | 2 | offset of the picture from the origin, signed: x, then y. monobit counts x to the left and y up to the top edge |
| 4 | 2 | how far to move on, signed: x, then y |
| 6 | 2 | not used |
| 8 | 4 | place of the picture |

**Pictures.** Rows from the top, each filled up to whole bytes.

## Open questions and notes

- The discs under "Original software" are those of the system. Their file lists could not be read, so it is not known on which of them `prebuild` is.

None recorded yet.

## Sources

- Date: no source
- [monobit: `prebuilt.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/unix/prebuilt.py)
