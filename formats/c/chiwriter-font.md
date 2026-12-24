---
id: chiwriter-font
name: "ChiWriter font"
also_known_as: ["CFT", "EFT", "SFT", "PFT"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["sft", "pft", "cft", "eft", "lft", "mft", "xft"]
mime_types: []
platforms: ["DOS"]
developers: ["Horstmann Software", "Cay Horstmann"]
first_released: "1986"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: "ChiWriter_font"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# ChiWriter font

Bitmap fonts of ChiWriter, a word processor for DOS that scientists used for formulas. Each font has one file for the screen and others for each kind of printer. Users made fonts of their own with it.

## How to recognise it

The first byte is `10` for ChiWriter 2 and 3, and `11` for ChiWriter 4. The name of the file follows as text, such as `NAME.SFT`, with a zero byte behind it. Byte 14 is often `BA` in the older kind and 0 in the newer one.

## Versions and variants

| Ending | Use | Source |
|---|---|---|
| `.sft` | screen, version 3 | [Just Solve](http://fileformats.archiveteam.org/wiki/ChiWriter_font) |
| `.pft` | printer | as above |
| `.cft` | screen, low resolution, version 4 | [ChiWriter version 4 package](https://web.archive.org/web/2005id_/http://www.xs4all.nl/~jvde/prof/v4pack.htm) |
| `.eft` | screen, high resolution, version 4 | as above |
| `.mft` | printer with 9 pins, 240 × 216 dots an inch | as above |
| `.xft` | printer with 24 pins, 360 dots an inch | as above |
| `.lft` | extra large print, or printer with 48 pins | as above |

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apps/chiwriter.py) (Python) | reads both versions and turns them into other font formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [monobit: `chiwriter.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apps/chiwriter.py), source of a reader
- [Just Solve the File Format Problem: ChiWriter font](http://fileformats.archiveteam.org/wiki/ChiWriter_font)
- [ChiWriter version 4 package](https://web.archive.org/web/2005id_/http://www.xs4all.nl/~jvde/prof/v4pack.htm), a user's page with fonts (archived 2005)
- [ChiWriter and user applications](https://web.archive.org/web/2005id_/http://www.xs4all.nl/~jvde/prof/chiappl.htm), about the program (archived 2005)

## Samples

- [cd.textfiles.com: fonts](http://cd.textfiles.com/bthevhell/300/201/), named by the ArchiveTeam wiki

## Original software

None recorded yet.

## Related formats

- [Fontrix font](../f/fontrix-font.md): ArchiveTeam's wiki takes the DOS version of Fontrix for the source of this layout. PCPaint and GRASP use a font format that is much the same
- [GRASP GL](../g/grasp-gl.md): animations by GRASP

## Technical specification

From the source of monobit. Numbers have one byte.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | `10` for version 2 and 3, `11` for version 4 |
| 1 | 13 | file name, ends with a zero byte |
| 14 | 1 | not known |
| 15 | 1 | rows from the top to the base line |
| 16 | 1 | number of characters |
| 17 | 1 | first character; add 32 to get its ASCII code |
| 18 | 1 | letters have different widths; monobit does not use this |
| 19 | 1 | width of the cell in pixels |
| 20 | 1 | height of the cell |
| 21 | 1 | normally 0 |
| 22 | 1 | width of a space, and of characters whose own width is 0 |
| 23 | 1 | gap for spaces; the meaning is not clear |
| 24 | 1 | gap for lines; the meaning is not clear |
| 344 | | the characters |

**Widths.** A byte for each character. If the first byte is `10` and there are up to 94 characters, they begin at offset 250. Else there is a table for 256 codes at offset 88. The width of the first character is then at 88 + 32 + the number at offset 17.

**Pixels.** Each character takes (width of the cell / 8, rounded up) × height bytes, whatever its own width. Rows go from the top, the highest bit is on the left, and 1 is ink. The space has no pixels in the file.

## Open questions and notes

- The fonts of GRASP and PCPaint also begin with `10`, and have the number of bytes in a row at offset 21. They keep offsets of the characters from byte 61 on, where ChiWriter 3 has zeros.
- The original manuals had pages on the font file. A site with scans of them is gone, and its archived pages show no text.

## Sources

- [Wikipedia: ChiWriter](https://en.wikipedia.org/wiki/ChiWriter), for the date
- [monobit: `chiwriter.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apps/chiwriter.py)
- [Just Solve the File Format Problem: ChiWriter font](http://fileformats.archiveteam.org/wiki/ChiWriter_font)
- [ChiWriter version 4 package](https://web.archive.org/web/2005id_/http://www.xs4all.nl/~jvde/prof/v4pack.htm)
- [ChiWriter and user applications](https://web.archive.org/web/2005id_/http://www.xs4all.nl/~jvde/prof/chiappl.htm)
