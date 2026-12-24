---
id: font-mania-font
name: "Font Mania font"
also_known_as: ["FMANIA"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["com"]
mime_types: []
platforms: ["MS-DOS"]
developers: ["REXXCOM Systems"]
first_released: "1991"
date_basis: "sourced"
registry_ids:
  just_solve: "Font Mania (REXXCOM)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fontMania"]
opened_by: "open tool"
status: researched
needs: []
---

# Font Mania font

A screen font for DOS that is also a small program. Font Mania, an editor by REXXCOM Systems, saves its fonts as `.com` files. When one is started it puts the font on the screen, and Font Mania itself is not needed for that.

## How to recognise it

The first byte is `EB`. At offset 7 is the text ` FONT MANIA, VERSION` with a space in front.

## Versions and variants

| Version | Start of the file | Source |
|---|---|---|
| 1.0 | `EB 4D 01`, copyright 1991 | [TrID](https://mark0.net/soft-trid-deflist.html) |
| 2.x | `EB`, copyright 1991 or 1992 | [TrID](https://mark0.net/soft-trid-deflist.html), [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/comloaders.py) |
| 6.0 | `EB 47 A2 05`, copyright 1996. It can be taken out of memory again | [TrID](https://mark0.net/soft-trid-deflist.html) |

## What opens it

| Program | What it does |
|---|---|
| Any DOS | starting the file loads the font. With `?` it shows its options |
| [deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc-font.c) (C) | shows the font as a picture or turns it into a PSF font |
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/comloaders.py) (Python) | reads it and turns it into other font formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Just Solve the File Format Problem: Font Mania (REXXCOM)](http://fileformats.archiveteam.org/wiki/Font_Mania_(REXXCOM))
- [deark: `misc-font.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc-font.c) and [monobit: `comloaders.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/comloaders.py), sources of readers

## Samples

- [Just Solve's page](http://fileformats.archiveteam.org/wiki/Font_Mania_(REXXCOM)) names archives with fonts

## Original software

- [Just Solve's page](http://fileformats.archiveteam.org/wiki/Font_Mania_(REXXCOM)) names the versions 1.0 to 6.0

## Related formats

- [FONTEDIT font](../f/fontedit-font.md): the same idea, by PC Magazine
- [EVAfont driver](../e/evafont-driver.md): the same idea, for Cyrillic and other letters
- [PC Screen Font (PSF)](../p/pc-screen-font.md): a font file without a program

## Technical specification

From the sources of deark and monobit, whose authors worked it out from files. Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `EB` and one byte: a jump over the header |
| 2 | 2 | where the letters are, from the start of the file |
| 4 | 2 | size of the letters in bytes: 256 times their height |
| 6 | 2 | a zero byte and a space |
| 8 | 62 | name, version and copyright as text |

The letters are 256 characters, one after another, each 8 pixels wide. A character has one byte for each row, from the top, and the highest bit is the left pixel. So the height is the byte at offset 5.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Just Solve the File Format Problem: Font Mania (REXXCOM)](http://fileformats.archiveteam.org/wiki/Font_Mania_(REXXCOM))
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html): versions
- [deark: `misc-font.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc-font.c)
- [monobit: `comloaders.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/comloaders.py)
