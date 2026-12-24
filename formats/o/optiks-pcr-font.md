---
id: optiks-pcr-font
name: "OPTIKS PCR font"
also_known_as: ["PCR font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["pcr"]
mime_types: []
platforms: ["DOS"]
developers: ["Keith P. Graham"]
first_released: "<=1987"
date_basis: "sourced limit: the font files and the text in OKFONTS.ZIP are dated 10 July 1987"
registry_ids:
  just_solve: "PCR font"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# OPTIKS PCR font

Dot fonts of the DOS picture program OPTIKS. They are plain EGA fonts, 8 pixels wide, with 11 bytes put in front.

## How to recognise it

`4B 50 47 01 01 20 01` or `4B 50 47 01 02 20 01`. The first three bytes are the letters `KPG`. The sixth byte is hexadecimal 20 for a font and 10 for a [PCR image](../p/pcr-image.md), which has the same ending.

## Versions and variants

The fourth and fifth byte are the version of OPTIKS. The two values above are those that monobit knows.

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit) (Python) | reads and writes them |
| OPTIKS (DOS) | the program the fonts are made for |
| `OKFONTC.COM` (DOS) | comes with OPTIKS; turns a plain font into this format |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- `FONTS.DOC` in `OKFONTS.ZIP`, inside the [OPTIKS 2.20 package](http://cd.textfiles.com/simtel/simtel20/MSDOS/GRAPHICS/OKF220.ZIP): what the 11 bytes are for
- monobit, [`optiks.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/optiks.py): the order of the bytes
- ArchiveTeam wiki, [PCR font](https://fileformats.archiveteam.org/wiki/PCR_font)

## Samples

`OKFONTS.ZIP` in the [OPTIKS 2.20 package](http://cd.textfiles.com/simtel/simtel20/MSDOS/GRAPHICS/OKF220.ZIP). They were not opened.

## Original software

[OPTIKS 2.20](http://cd.textfiles.com/simtel/simtel20/MSDOS/GRAPHICS/OKF220.ZIP) (shareware)

## Related formats

- [PCR image](../p/pcr-image.md): pictures of the same program
- [OPTIKS COM image](../o/optiks-com-image.md): pictures that show themselves
- [DOS screen font (F08, F14, F16)](../d/dos-screen-font.md): the plain font without the 11 bytes

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `KPG` |
| 3 | 2 | version of OPTIKS |
| 5 | 2 | 20 01 (hexadecimal) |
| 7 | 1 | height of a letter in rows |
| 8 | 1 | 0 |
| 9 | 2 | size of the pictures in bytes, low byte first: 256 times the height |
| 11 | | 256 letters, one after the other |

A letter has one byte for a row, the top row first. The highest bit is the left pixel, and 1 is ink. A font with 14 rows makes a file of 3595 bytes.

`OKFONTC.COM` takes fonts with 8, 9, 10, 12 or 14 rows. More than 14 don't fit into the memory OPTIKS sets aside.

## Open questions and notes

None recorded yet.

## Sources

- [OPTIKS 2.20 package](http://cd.textfiles.com/simtel/simtel20/MSDOS/GRAPHICS/OKF220.ZIP), `FONTS.DOC`
- [monobit, `optiks.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/optiks.py)
- [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PCR_font)
