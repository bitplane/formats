---
id: amiga-bitmap-font
name: "Amiga bitmap font (strike)"
also_known_as: ["Amiga colour font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["font"]
mime_types: []
platforms: ["Amiga"]
developers: ["Commodore"]
first_released: "~1985"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["amigaBitmapFont"]
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Amiga bitmap font (strike)

The fonts of the Amiga's system, stored as pictures of letters. A font is a small `.font` file that lists the sizes, and a folder of the same name with one file for each size, named by its height in pixels.

## How to recognise it

The `.font` file begins `0F 00`, or `0F 02` if it also stores the shape of pixels. `0F 03` marks an outline font, which is something else. The size files begin like any Amiga program, `00 00 03 F3`, and have `0F 80` further in.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `0F 00` | not found | Name, height and style of each size | [AmigaOS documentation](https://wiki.amigaos.net/wiki/Graphics_Library_and_Text#Composition_of_a_Bitmap_Font_on_Disk) |
| `0F 02` | not found | Adds tags, used for the horizontal and vertical resolution | as above |
| Colour font | not found | Several bit planes and a colour table in the size file | [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/amiga.py) |

## What opens it

| Program | What it does |
|---|---|
| monobit (Python, open source) | decodes the picture: reads and writes Amiga fonts |
| Fony (Windows font editor) | another old program: dexvert's converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [AmigaOS documentation: Composition of a bitmap font on disk](https://wiki.amigaos.net/wiki/Graphics_Library_and_Text#Composition_of_a_Bitmap_Font_on_Disk)
- [monobit: `amiga.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/amiga.py), a readable description in code

## Samples

- [monobit's test font](https://github.com/robhagemans/monobit/tree/806eb16420ab541cd10ea76045e25b43cce14eef/tests/fonts/wbfont.amiga)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From the AmigaOS documentation. Numbers are big-endian.

- `.font` file: identifier and number of sizes, 2 bytes each. Each size takes 260 bytes: a file name such as `sapphire/19` (256), the height (2), style (1) and flags (1).
- Size file: a program file that holds a font header in place of code. The header gives the height, width, baseline, first and last character, and the places of the letter picture and of the tables of positions, spacing and kerning.

All letters stand side by side in one wide picture with one bit per pixel. The position table gives each letter's start and width in pixels, 2 bytes each.

After the bytes `00 00 03 E9` (or `EA`) and the length of the program part, the header begins with 4 bytes that aren't used. All addresses in it count from the place after these 4 bytes, called R here:

| Offset from R | Size | Field |
| ---: | ---: | --- |
| 0 | 4 | a small program, usually `70 FF 4E 75` |
| 18 | 2 | `0F 80` |
| 26 | 32 | name |
| 78 | 2 | height |
| 80, 81 | 1 each | style (1 underlined, 2 bold, 4 italic, 8 wide, `40` colour font) and flags |
| 82 | 2 | usual width |
| 84 | 2 | baseline |
| 90, 91 | 1 each | first and last character |
| 92 | 4 | address of the picture |
| 96 | 2 | bytes per row of the picture |
| 98 | 4 | address of the position table |
| 102, 106 | 4 each | addresses of the tables of spacing and kerning, or 0 |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- <https://github.com/robhagemans/monobit>
- [dexvert: `src/format/font/amigaBitmapFont.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/font/amigaBitmapFont.js)
- [AmigaOS documentation: Graphics Library and Text](https://wiki.amigaos.net/wiki/Graphics_Library_and_Text)
- [monobit: `amiga.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/amiga.py)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Amiga bitmap Font`
