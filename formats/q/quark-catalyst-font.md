---
id: quark-catalyst-font
name: "Quark Catalyst font"
also_known_as: ["SYSTEM.FONTS"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["Apple II"]
developers: ["Quark"]
first_released: "<=1985"
date_basis: "sourced limit: the years in which Quark sold the program"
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

# Quark Catalyst font

Letters of Catalyst, a program by Quark for the Apple II. With it, programs made for floppy disks could be run from a hard disk. All its fonts are in one file, `SYSTEM.FONTS`.

## How to recognise it

No mark. The name is `SYSTEM.FONTS`, and the first byte is the number of fonts.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apps/catalyst.py) (Python) | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [monobit: `catalyst.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apps/catalyst.py), source of a reader. Its author had only one file to work it out from

## Samples

- [Catalyst 3.0 on archive.org](https://archive.org/details/3d0g_103a_Catalyst_3.0), `SYSTEM.FONTS` (4032 bytes, 17 December 1985) in the main folder of the disk image

## Original software

- [Catalyst 3.0 on archive.org](https://archive.org/details/3d0g_103a_Catalyst_3.0), one ProDOS disk of December 1985, for the Apple II

It was not opened for this page.

## Related formats

- [MouseGraphics ToolKit font](../m/mgtk-font.md): Apple's font for the same purpose
- [QuarkXPress document](../q/quarkxpress.md)

## Technical specification

From the source of monobit. Numbers of two bytes have the low one first. After the first byte the fonts follow each other:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | length of what follows |
| 2 | 256 | places of the 128 characters. monobit does not use them |
| 258 | 128 | for each character: 7 bits width, highest bit 1 if it stands one row lower |
| 386 | 1 | height in rows |
| 387 | 1 | rows between lines |
| 388 | 1 | columns after each character |
| 389 | | pictures of the characters 0 to 127 |

**Pictures.** Each row is filled up to whole bytes, rows from the top, and the lowest bit is the left pixel. After reading, monobit makes each picture an eighth narrower. That fits the 7 pixels in a byte of the Apple II's screen, but it does not explain the step.

## Open questions and notes

- How a letter wider than one byte divides its pixels is not clear from the source.

## Sources

- What the program was: [Wikipedia: Quark](https://en.wikipedia.org/wiki/Quark_(company))
- [monobit: `catalyst.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apps/catalyst.py)
