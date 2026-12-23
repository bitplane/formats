---
id: wgt-block
name: "WGT Block"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["blk"]
mime_types: []
platforms: ["DOS"]
developers: ["Chris Egerter"]
first_released: "1992"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "WGT Block"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# WGT Block

WGT Block File is a simple raster graphics format associated with WordUp Graphics Toolkit (WGT). For more information about WGT and its other formats, refer to [WGT Sprite](../w/wgt-sprite.md).

## How to recognise it

There is no signature. The file starts with the width and height, so it can be confused with other simple formats.

## Versions and variants

None. The description is the same in 1994 and 1995.

## What opens it

| Program | What it does |
|---|---|
| WGT | the library itself; its source code is public |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- `WGTFILES.TXT`, the maker's description of the formats: revision of 27 March 1994 in [WGT 4.0](http://cd.textfiles.com/freedom/CODE/GRAPH/LIBRARY/WGT4.ZIP) (inside `DOCS.ZIP`), and of 2 June 1995 in [WGT 5.1](https://archive.org/download/programmers-heaven-2/Programmers%20Heaven%202.iso/FILES%2FGRAPHICS%2FLIBRARY%2FWGT51_R2.ZIP) (`WGT5/DOC`). The section is "Block Files"

## Samples

- `SAMPLE.BLK` in [WGT 5.1](https://archive.org/download/programmers-heaven-2/Programmers%20Heaven%202.iso/FILES%2FGRAPHICS%2FLIBRARY%2FWGT51_R2.ZIP), in `WGT5/EXAMPLES`

## Original software

- [PCX2BLK](http://cd.textfiles.com/nopv09/027A/PCX2BLK.ZIP) (DOS), which makes these files from [PCX](../p/pcx.md) pictures
- [WGT 4.0](http://cd.textfiles.com/freedom/CODE/GRAPH/LIBRARY/WGT4.ZIP), the library itself
- [WGT source code](https://github.com/Fissuras/WGT/releases/tag/opensource): WGT 4.5, 5.1 and 95 as released by the maker in September 1999, under the GNU Library General Public License. They had been lost until the owner of that repository found them on an old hard drive

## Related formats

- [WGT Sprite](../w/wgt-sprite.md): the other picture format of the same library
- [WGT Font](../w/wgt-font.md): from the same library

## Technical specification

From the maker's description, and checked against `SAMPLE.BLK` (16 × 27 pixels, 436 bytes). Low byte first.

| Offset | Size | What it is |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | width × height | the pixels, one byte each, not packed |

There is no palette. Programs load one from a separate `.PAL` file: 256 colours, 3 bytes each for red, green and blue, from 0 to 63.

## Open questions and notes

- Egerter Software released the source of its libraries on 14 September 1999

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/WGT_Block>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/WGT_Block), CC0
- <http://fileformats.archiveteam.org/wiki/WGT_Block>
- <https://github.com/Fissuras/WGT>
- `WGTFILES.TXT` in WGT 4.0 and 5.1, read 2026-12-23
