---
id: tag-font
name: "TAG font"
also_known_as: ["TIG font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["9", "24", "40", "cga", "h&e"]
mime_types: []
platforms: ["MS-DOS"]
developers: ["Spółdzielnia Pracy Informatyków InfoService"]
first_released: "~1989"
date_basis: "first release of the word processor"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "samples"]
---

# TAG font

Fonts of TAG, a word processor for DOS that was very common in Poland. There are separate fonts for the screen and for the printer. Users could draw their own with the font editor TAGER.

## How to recognise it

A printer font starts with three zero bytes, `TAG` and the bytes `C8 44`. At offset 50 stands `czcionka TAG/TIG 2.0`. This is from the TrID definition, which was made from 21 files.

The extension tells the kind:

| Extension | Use |
|---|---|
| `.9` | printers with 9 pins |
| `.24` | printers with 24 pins |
| `.40` | laser printers and some others |
| `.CGA` | screen, characters of 8 by 8 pixels |
| `.H&E` | screen, characters of 8 by 14 pixels |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [TAG](http://fileformats.archiveteam.org/wiki/TAG) | the word processor itself, up to version 3.16 of 1996 |
| TAGER | the font editor that came with it |

## Documentation

- [Manual of TAGER 2.0](https://archive.org/details/tager-2.0-instrukcja) (1991, in Polish): the font editor and the kinds of fonts
- [Just Solve the File Format Problem: TAG](http://fileformats.archiveteam.org/wiki/TAG): the program and its file extensions
- [TrID: TAG font](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/t/tag-font.trid.xml): the first bytes

## Samples

None recorded yet.

## Original software

- [TAG 1.51](https://archive.org/details/tag_151), four disks of 1989

## Related formats

None known.

## Technical specification

Not described in the sources opened here.

## Open questions and notes

None of the programs was opened for this page.

## Sources

- [Manual of TAGER 2.0](https://archive.org/details/tager-2.0-instrukcja)
- [Just Solve the File Format Problem: TAG](http://fileformats.archiveteam.org/wiki/TAG)
- [TrID: TAG font](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/t/tag-font.trid.xml)
