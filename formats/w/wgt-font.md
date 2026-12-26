---
id: wgt-font
name: "WGT Font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["wfn"]
mime_types: []
platforms: ["DOS"]
developers: ["Chris Egerter"]
first_released: "<=1993"
date_basis: "sourced"
registry_ids:
  just_solve: "WGT Font"
  pronom: []
  wikidata: ["Q105856586"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# WGT Font

Fonts for games made with the WordUp Graphics Toolkit (WGT), a library for DOS by Chris Egerter. They are pixel fonts, made with the library's sprite editor.

## How to recognise it

Begins with `WGT Font File` and two spaces, 15 bytes. All six fonts that come with WGT 5.1 do.

## Versions and variants

Fonts came with version 3.5 of the library in 1993. Its example code names files with the endings `.fnt` and `.wfn`. Whether fonts of 3.5 are built like those of 5.1 wasn't checked.

## What opens it

| Program | What it does |
|---|---|
| WGT | the library itself, and its sprite editor; the source code is public |

This comes from the tool's own source, documentation or format list.

## Documentation

- A comment in `WLOADFON.C`, in the [WGT 5.1 source](https://github.com/Fissuras/WGT/releases/tag/opensource) (`wgt51_sc.zip`, inside `SOURCE/WGT5S.ZIP`)
- [FONT.DOC](https://archive.org/download/WGT35/WGT35.zip/FONT.DOC) of version 3.5: fonts are drawn as 128 sprites in the sprite editor, and the program `spr2fnt` turns that file into a font
- `WGTFILES.TXT`, the maker's description of its other formats, leaves the fonts out

## Samples

- Six fonts in [WGT 5.1](https://archive.org/download/programmers-heaven-2/Programmers%20Heaven%202.iso/FILES%2FGRAPHICS%2FLIBRARY%2FWGT51_R2.ZIP), in `WGT5/SPR5`: `DIGITAL.WFN`, `LITTLE.WFN`, `MEDIUM.WFN`, `OUTLINE.WFN`, `SYSTEM.WFN`, `TINY.WFN`. Each is there as a `.SPR` file too

## Original software

- [WGT 5.1](https://archive.org/download/programmers-heaven-2/Programmers%20Heaven%202.iso/FILES%2FGRAPHICS%2FLIBRARY%2FWGT51_R2.ZIP), with the sprite editor
- [WGT source code](https://github.com/Fissuras/WGT/releases/tag/opensource): WGT 4.5, 5.1 and 95 as released by the maker in September 1999, under the GNU Library General Public License. They had been lost until the owner of that repository found them on an old hard drive
- [WGT 3.5](https://archive.org/details/WGT35) (1993), with `spr2fnt` and the sprite editor

## Related formats

- [WGT Sprite](../w/wgt-sprite.md)
- [WGT Block](../w/wgt-block.md)

## Technical specification

From the source of WGT 5.1 and checked against the six fonts that come with it. Low byte first.

| Offset | Size | What it is |
|---|---|---|
| 0 | 15 | `WGT Font File` and two spaces |
| 15 | 2 | position of the offset table |
| 17 | | the characters |

There are 128 characters. Each one has its width and its height, 2 bytes each, and then its picture: 1 bit a pixel, highest bit first, each row rounded up to a whole byte. The comment in the source gives the size as width × height bytes, but the files use bits.

The offset table is at the end of the file: 128 numbers of 2 bytes, the position of each character from the start of the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://fileformats.archiveteam.org/wiki/WGT_Font> (1993 or earlier)
- [EDM/2: WordUp Graphics Toolkit](https://www.edm2.com/index.php/WordUp_Graphics_Toolkit)
- [WGT source code](https://github.com/Fissuras/WGT/releases/tag/opensource), read 2026-12-23
- [FONT.DOC](https://archive.org/download/WGT35/WGT35.zip/FONT.DOC) and [WGT35.DOC](https://archive.org/download/WGT35/WGT35.zip/WGT35.DOC) of version 3.5
