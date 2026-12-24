---
id: evafont-driver
name: "EVAfont driver"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["com"]
mime_types: []
platforms: ["MS-DOS"]
developers: ["Pete I. Kvitek"]
first_released: "1988"
date_basis: "sourced: copyright in the files"
registry_ids:
  just_solve: "EVAfont driver"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["evaFont"]
opened_by: "open tool"
status: researched
needs: []
---

# EVAfont driver

A screen font for EGA and VGA cards inside a DOS program that loads it. EVAfont by Pete I. Kvitek made these files. The copies that are known came mostly with Russian and other non-English software.

## How to recognise it

The first byte is `E9`. Version 2.01 has the text `EGA text font loader v2.01A` from offset 3. Version 3.05 has the text ` font driver v3.05c` from offset 7, with the kind of card before it.

## Versions and variants

| Version | Text in the file | Source |
|---|---|---|
| 2.01, 1988 | `v2.01A`; no fonts 8 rows high were seen | [Just Solve](http://fileformats.archiveteam.org/wiki/EVAfont_driver) |
| not found | `v2.04A` in one file | as above |
| 3.05i, about 1989 | `v3.04a` | as above |
| 3.05, about 1990 | `v3.05c` | as above |

## What opens it

| Program | What it does |
|---|---|
| Any DOS with an EGA or VGA card | starting the file loads the font |
| [deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc-font.c) (C) | shows the font as a picture, versions 2.01 to 3.05 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Just Solve the File Format Problem: EVAfont driver](http://fileformats.archiveteam.org/wiki/EVAfont_driver)
- [deark: `misc-font.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc-font.c), source of a reader

## Samples

- [Just Solve's page](http://fileformats.archiveteam.org/wiki/EVAfont_driver) names archives with fonts

## Original software

- [Just Solve's page](http://fileformats.archiveteam.org/wiki/EVAfont_driver) names archives with versions 2.01, 3.05i and 3.05

## Related formats

- [Font Mania font](../f/font-mania-font.md) and [FONTEDIT font](../f/fontedit-font.md): the same idea, by others

## Technical specification

From the source of deark. The place of the font differs with version and size, so deark looks for a piece of the program that comes right before it.

1. Search the bytes from 280 to 659 for `BA ?? ?? B1 04 D3 EA 42 B8 00 31 CD 21`, where `??` can be anything.
2. The font begins right after these 13 bytes.
3. The two free bytes, low byte first, less 256 give the end of the font in the file.
4. The length divided by 256 is the height: 8, 14 or 16.

There are 256 characters, each 8 pixels wide, with one byte for each row from the top. The highest bit is the left pixel.

## Open questions and notes

None recorded yet.

## Sources

- [TrID's definition list](https://mark0.net/soft-trid-deflist.html): copyright, texts and where they stand
- [Just Solve the File Format Problem: EVAfont driver](http://fileformats.archiveteam.org/wiki/EVAfont_driver)
- [deark: `misc-font.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc-font.c)
