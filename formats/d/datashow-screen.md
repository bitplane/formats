---
id: datashow-screen
name: "DataShow screen"
also_known_as: []
kinds: ["raster"]
extensions: ["scr"]
mime_types: []
platforms: ["DOS"]
developers: ["René Michael Plambek"]
first_released: "~1991"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["dataShowScreen"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# DataShow screen

A text-mode screen saved by DataShow, a DOS presentation program by René Michael Plambek. It stores characters and colour attributes, not pixels.

## How to recognise it

Extension `.scr`. dexvert found the bytes `01 01 19 50` at offset 2 in all its samples and says it is not sure that always holds. The last two of those are the size of the screen, 25 rows by 80 columns.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| abydosconvert | decodes the picture: draws the text in an 8 by 16 PC font; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://github.com/Sembiance/dexvert/blob/9bf9cc42f2bd7f02c18d07bf0de8919cda49c876/SUPPORTED.md>

## Samples

- [dexvert samples: dataShowScreen](https://sembiance.com/fileFormatSamples/image/dataShowScreen/)

## Original software

See [DataShow GRA](../d/datashow-gra.md) for the list of DataShow versions.

## Related formats

- [DataShow GRA](../d/datashow-gra.md) and [DataShow Sprite](../d/datashow-sprite.md): picture formats from the same program

## Technical specification

Little-endian, from abydos:

| Offset | Size | Contents |
|---|---|---|
| 0 | 2 | size |
| 2 | 2 | not explained; `01 01` in dexvert's samples |
| 4 | 1 | rows |
| 5 | 1 | columns |
| 6 | 2 | size of the packed text, plus 1 |
| 8 | 2 | length of the first plain run in the text |
| 10 | 2 | length of the first plain run in the attributes |
| 12 | | packed characters, then packed attributes |

Characters and attributes are packed separately with the same scheme: a plain run, then a 5-byte code, and so on. The code is the length of the next plain run (2 bytes), a byte to repeat, and how often (2 bytes). The repeated bytes come first, then the plain run. Nothing is added to the counts. Every stored byte of a character or an attribute is inverted (255 minus the value).

The packed attributes start at 12 + the size at offset 6 - 1. Cells go from left to right and from top to bottom. The upper four bits of an attribute are the background colour, the lower four the text colour.

## Open questions and notes

The oldest DataShow version known is 1.5B (June 1991, per the ArchiveTeam wiki). Whether that version already used this screen format was not checked, so the year is still an estimate.

## Sources

- [abydos' format list](http://snisurset.net/code/abydos/)
- Date: estimate from the list of DataShow versions, [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DataShow_GRA)
- [abydos 0.2.12](http://snisurset.net/code/abydos/files/abydos-0.2.12.tar.xz), `plugins/datashow.c`
- [dexvert: `src/format/image/dataShowScreen.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/dataShowScreen.js)
