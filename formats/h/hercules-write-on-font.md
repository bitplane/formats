---
id: hercules-write-on-font
name: "Hercules Write On! font"
also_known_as: ["WOF"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["wof"]
mime_types: []
platforms: ["DOS"]
developers: ["Hercules"]
first_released: "<=1988"
date_basis: "sourced limit: a book of 1988 names the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Hercules Write On! font

Fonts for Write On!, a program for printing text that came on the disk of the InColor graphics card by Hercules. An advertisement in PC World offered a free copy with every Graphics Card Plus or InColor Card. A program named `CVF.EXE` made them from other fonts.

## How to recognise it

`45 53 01 00`, which is `ES` and two bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [PSF Tools](https://www.seasip.info/Unix/PSF/index.html) (C) | turns them into PSF fonts and back |
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/writeon.py) (Python) | reads and writes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [monobit: `writeon.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/writeon.py), source of a reader, with quotes from the program's README
- [John Elliott: PSF Tools](https://www.seasip.info/Unix/PSF/index.html)

## Samples

None recorded yet.

## Original software

Not found. The Internet Archive was searched for the program's name and for the cards of Hercules. The [two diskettes of the Graphics Card Plus](https://archive.org/details/hercules-graphics-card-plus-gb-112) there have fonts of the card (`RAMFONT/*.FNT`), but not Write On!. The maker's driver page, saved in 1998, only covers later cards.

## Related formats

- [PC Screen Font (PSF)](../p/pc-screen-font.md): what PSF Tools turns it into

## Technical specification

From the source of monobit. Numbers have two bytes, the low one first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `45 53 01 00` |
| 4 | 2 | size of this header: 22 |
| 6 | 2 | width of a character in pixels, a multiple of 8 |
| 8 | 2 | height, a multiple of 14 |
| 10 | 2 | height of a tile, always 14 |
| 12 | 2 | code of the first character |
| 14 | 2 | code of the last character |
| 16 | 2 | not known |
| 18 | 2 | perhaps the width again |
| 20 | 2 | not known |

The characters follow, each a row of whole bytes at a time, from the top. The highest bit is the left pixel.

**Tiles.** The card shows characters of 8 × 14 pixels. Write On! puts larger ones together from several of these. monobit reads a large character as one picture.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [Desktop publishing](https://archive.org/details/desktoppublishin0000barr), 1988, found by its text
- The free copy: [PC World](https://archive.org/details/pcworld61unse), an advertisement, found by its text
- [monobit: `writeon.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/writeon.py)
- [John Elliott: PSF Tools](https://www.seasip.info/Unix/PSF/index.html)
