---
id: dr-halo-font
name: "Dr. Halo font"
also_known_as: ["Dr. Genius font"]
kinds: ["game graphics, sprite or bitmap font", "vector"]
extensions: ["fon", "fnt"]
mime_types: []
platforms: ["DOS"]
developers: ["Media Cybernetics"]
first_released: ">=1984"
date_basis: "sourced limit: the first version of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# Dr. Halo font

Fonts of Dr. Halo, a paint program for DOS by Media Cybernetics. Most of its fonts are made of lines. A few are made of dots, and only those can be read by the open tool that was found.

## How to recognise it

`AH`, as in the program's other files. Bitmap fonts go on with `C8 00` or `DF 00`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Dr. Halo (DOS) | the program itself |
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/drhalo.py) (Python) | reads the bitmap fonts only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [monobit: `drhalo.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/drhalo.py), source of a reader, with its author's guesses about the header

## Samples

- [DRHALO.zip](https://archive.org/details/emerson-mouse-driver-and-utilities-with-dr.-halo-iii): `CENTITAL.FON`, `CENTMED.FON` and `CURSBOLD.FON` of 1985, `F8X8A.FON` of July 1984, `F9X14.FON`, `F12X12.FON`, `F6X9.FON` (not opened)

## Original software

- [Dr. Halo III](https://archive.org/details/emerson-mouse-driver-and-utilities-with-dr.-halo-iii), 1990, with an Emerson mouse, for DOS
- [Dr. Halo III 3.0](https://archive.org/details/Dr.HaloIII3.0KyeOEM), 1988, the edition for Kye
- [Dr. Halo II 2.03](https://archive.org/details/DrHALOIIV2031985), 1985, two disks
- [Dr. Halo User's Guide 1.23](https://archive.org/details/DrHALOUsersGuideVersion1231984), 1984, the manual

## Related formats

- [Dr. Halo CUT](../d/dr-halo-cut.md) and [Dr. Halo PIC](../d/dr-halo-pic.md): pictures of the same program

## Technical specification

From the source of monobit, for bitmap fonts. Its author worked it out from files and calls it a guess. Numbers have two bytes, the low one first, except where the size says 1.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `AH` |
| 2 | 2 | `C8 00`: the first character is 0. `DF 00`: it is 32 |
| 4 | 1 | perhaps flags: `0A` or `8A` |
| 5 | 1 | perhaps the size in points |
| 6 | 2 | `00 01` in fonts from 0, `00 03` in fonts from 32 |
| 8 | 2 | perhaps a number for the font |
| 10 | 2 | `7F 00` |
| 12 | 2 | bytes for each character |
| 14 | 2 | `01 00` in fonts from 0, 2 or 3 in fonts from 32 |
| 16 | 2 | width in pixels |
| 18 | 2 | height |
| 20 | | characters |

Rows go from the top, each filled up to whole bytes. The highest bit is the left pixel.

If width or height is 0, monobit takes the file for a font made of lines. Their layout was not found.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: Dr. Halo](https://en.wikipedia.org/wiki/Dr._Halo)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html): the ending `.fnt`
- [monobit: `drhalo.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/drhalo.py)
