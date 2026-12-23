---
id: wgt-sprite
name: "WGT Sprite"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["spr"]
mime_types: []
platforms: ["DOS"]
developers: ["Chris Egerter"]
first_released: "1992"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "WGT Sprite"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["wgtSprite"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# WGT Sprite

WGT Sprite File (.SPR) is a raster graphics format associated with WordUp Graphics Toolkit (WGT). It contains one or more sprite images.

WGT is a library for DOS, intended for video game development. It was developed by Chris Egerter, later Barry and Chris Egerter, later Egerter Software.

## How to recognise it

A Sprite File has ASCII "` Sprite File `" (with leading and trailing spaces) at offset 2.

The byte at offset 1 is always `0x00`, as it is the high byte of a version number that probably never exceeds 5.

Names other tools give it: `WGT Sprite`.

## Versions and variants

The version is the number at the start of the file. The last one is 5.

- **Up to 3:** sprites are counted from 1. The number in the header is the most that a file can hold: 1000 in version 3.5 of the library, 200 before.
- **4 and 5:** sprites are counted from 0, and the header has the real number.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: a full sprite reader |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- WGT
  - v1.0: [WGT_TC1.ZIP](http://cd.textfiles.com/swexplorer/disk2/A065/WGT_TC1.ZIP), [WGT_TP1.ZIP](http://cd.textfiles.com/megmonster/PASPROG/WGT_TP1.ZIP)
  - v2.0: [WGT_TC21.ZIP](http://cd.textfiles.com/nightowl/nopv08/017A/WGT_TC21.ZIP), [WGT_SPR2.ZIP](http://cd.textfiles.com/nightowl/nopv08/017A/WGT_SPR2.ZIP)
  - v4.0: [WGT4.ZIP](http://cd.textfiles.com/freedom/CODE/GRAPH/LIBRARY/WGT4.ZIP)
  - v5.1 [1996-08-02 revision]: [Programmers Heaven 2](https://archive.org/details/programmers-heaven-2) → [FILES/GRAPHICS/LIBRARY/WGT51_R2.ZIP](https://archive.org/download/programmers-heaven-2/Programmers%20Heaven%202.iso/FILES%2FGRAPHICS%2FLIBRARY%2FWGT51_R2.ZIP)
- [wuimg](https://codeberg.org/kaleido/wuimg)

## Documentation

- `WGTFILES.TXT`, the maker's description of the formats: revision of 27 March 1994 in [WGT 4.0](http://cd.textfiles.com/freedom/CODE/GRAPH/LIBRARY/WGT4.ZIP) (inside `DOCS.ZIP`), and of 2 June 1995 in [WGT 5.1](https://archive.org/download/programmers-heaven-2/Programmers%20Heaven%202.iso/FILES%2FGRAPHICS%2FLIBRARY%2FWGT51_R2.ZIP) (`WGT5/DOC`). The section is "Sprite Files"

## Samples

- [WGT4.ZIP](http://cd.textfiles.com/freedom/CODE/GRAPH/LIBRARY/WGT4.ZIP) → {EXAMPLE.ZIP, SPR.ZIP} → *.SPR
- [DentureMan](https://archive.org/details/DMAN10S) → *.SPR
- [The Arsenal Files 3](https://archive.org/details/the-arsenal-files-3) → [SINARIA.ZIP](https://archive.org/download/the-arsenal-files-3/The%20Arsenal%20Files%203.iso/GAMES%2FSINARIA.ZIP) → *.SPR
- [dexvert samples: wgtSprite](https://sembiance.com/fileFormatSamples/image/wgtSprite/)
- 40 `.SPR` files in [WGT 5.1](https://archive.org/download/programmers-heaven-2/Programmers%20Heaven%202.iso/FILES%2FGRAPHICS%2FLIBRARY%2FWGT51_R2.ZIP), in its example, map and sprite editor folders

## Original software

- WGT with its sprite editor; the versions are listed above
- [WGT source code](https://github.com/Fissuras/WGT/releases/tag/opensource): WGT 4.5, 5.1 and 95 as released by the maker in September 1999, under the GNU Library General Public License. They had been lost until the owner of that repository found them on an old hard drive

## Related formats

Other WGT formats include:
- [WGT Block](../w/wgt-block.md) (.blk)
- [WGT Font](../w/wgt-font.md): from the same library

## Technical specification

From the maker's description and wuimg's reader. Numbers have the low byte first.

- The version, 2 bytes, up to 5.
- The text ` Sprite File `, 13 letters long with the spaces.
- A palette of 256 colours, 3 bytes each with 6 bits used.
- The number of sprites, 2 bytes. From version 4 on, one more sprite follows than the number says.
- For each sprite: 2 bytes that say whether it is used; if it is, the width and height, 2 bytes each, and the pixels, one byte each and not packed.

## Open questions and notes

- WGT also has a format for the tile maps of games (`.WMP`), which hold tile numbers and no pictures. `WGTFILES.TXT` describes it.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/WGT_Sprite>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/WGT_Sprite), CC0
- [wuimg: `src/lib/wgtspr.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/wgtspr.c)
- [WGT source code](https://github.com/Fissuras/WGT/releases/tag/opensource)
- `WGTFILES.TXT` in WGT 4.0 and 5.1, read 2026-12-23
