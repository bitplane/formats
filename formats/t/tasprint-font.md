---
id: tasprint-font
name: "TasPrint font"
also_known_as: ["tasfont0", "font.obj"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["ZX Spectrum", "Sinclair QL", "Amstrad CPC", "Amstrad PCW"]
developers: ["Tasman Software"]
first_released: "<=1987"
date_basis: "sourced limit: the years that a later collector gives for the fonts; between 1983 and 1987"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# TasPrint font

Letters for TasPrint, a program that printed text in fancy type on dot matrix printers from small home computers of the 1980s. The dots are stored in the order in which the printer's needles strike them.

## How to recognise it

No mark of its own. The size and the header of the computer's disk system tell the kinds apart, see below.

## Versions and variants

| Computer | File | What is different |
|---|---|---|
| Spectrum 48K, QL | `tasfont0` or `font.obj`, 9,600 bytes | five fonts of 96 letters, 10 columns wide |
| Spectrum +3 | a file for each font, 3,202 bytes | 96 letters in 16 columns; the file tells the real width |
| Amstrad CPC | a file for each font, 5,248 bytes | 256 letters, 10 columns |
| Amstrad PCW | a file for each font, 4,096 bytes in monobit's test | letters in 16 columns, counted from character 1 |

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apps/tasprint.py) (Python) | reads and writes all four kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [John Elliott: TasPrint fonts](https://www.seasip.info/ZX/tasprint.html), a description of all four kinds
- [monobit: `tasprint.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apps/tasprint.py), source of a reader

## Samples

- [John Elliott: TasPrint fonts](https://www.seasip.info/ZX/tasprint.html), the original fonts and copies as PSF

## Original software

None recorded yet.

## Related formats

- [PC Screen Font (PSF)](../p/pc-screen-font.md): what John Elliott turned them into

## Technical specification

From John Elliott's page.

**A letter** is 16 rows high and stored in two halves, first the upper 8 rows and then the lower 8. A half has one byte for each column, from the left, and the highest bit is at the top. So a letter takes 20 bytes with 10 columns and 32 bytes with 16.

**Spectrum 48K, QL.** Five fonts of 1,920 bytes follow each other. Each has the characters 32 to 127.

**Spectrum +3.** 128 bytes are the header of the disk system +3DOS, for a block of code with load address 30000 and length 3,074. Then two bytes with the width, 10 to 16, low byte first. Then the characters 32 to 127, always with 16 columns.

**CPC.** 128 bytes are the header of the disk system AMSDOS, for a file of 5,120 bytes. Then the characters 0 to 255. Those from 0 to 11, 193 to 218 and 225 to 250 are not used and hold random bytes. The file `TASPRINT.DAT` has all fonts one after another.

**PCW.** 127 characters from number 1 on, with 16 columns and no word about their real width.

## Open questions and notes

None recorded yet.

## Sources

- Developer: [Centre for Computing History: Tasword 464](https://www.computinghistory.org.uk/det/32240/Tasword-464/), with Tasprint 464 among Tasman's programs
- [John Elliott: TasPrint fonts](https://www.seasip.info/ZX/tasprint.html)
- [monobit: `tasprint.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apps/tasprint.py)
