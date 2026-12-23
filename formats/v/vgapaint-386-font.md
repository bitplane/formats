---
id: vgapaint-386-font
name: "VGAPaint 386 font"
also_known_as: ["VFN"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["vfn"]
mime_types: []
platforms: ["DOS"]
developers: ["Avery Lee"]
first_released: "<=1996"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["vgaPaint386Font"]
opened_by: "open tool"
status: researched
needs: []
---

# VGAPaint 386 font

Fonts of VGAPaint 386, a drawing program for DOS by Avery Lee.

## How to recognise it

Begins with `VPFF`, then the version, 4 bytes: 0 or 1. TrID only knows version 0, from 5 files.

## Versions and variants

- **Version 0:** all characters have the same width.
- **Version 1:** each character has its own width. The program reads these; its font editor only writes version 0.

## What opens it

| Program | What it does |
|---|---|
| VGAPaint 386 (open source) | the original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [VGAPaint 386 source code, `vp386src.zip`](https://www.bttr-software.de/products/vp386/vp386src.zip), release 1.4, 5 July 1998. A comment in `FONT.C` describes the layout, and `FONTED/FONTED.C` is the editor

## Samples

- Five fonts in the [source archive](https://www.bttr-software.de/products/vp386/vp386src.zip): `6X8.VFN`, `6X16.VFN`, `8X8.VFN`, `8X12.VFN`, `12X16.VFN`. All are version 0

## Original software

- [VGAPaint 386 at BTTR Software](https://www.bttr-software.de/products/vp386/): the full program with its source code, free under the GNU GPL version 2

## Related formats

- [VGAPaint 386 animation](../v/vgapaint-386-animation.md)

## Technical specification

From the program's source. The layout of version 0 was checked against the five fonts that come with it. Low byte first.

| Offset | Size | What it is |
|---|---|---|
| 0 | 4 | `VPFF` |
| 4 | 4 | version, 0 or 1 |
| 8 | 4 | width, or the greatest width |
| 12 | 4 | height |
| 16 | 4 | baseline |
| 20 | 1 | lowest character |
| 21 | 1 | highest character |
| 22 | 2 | character to show for a missing one |
| 24 | 2 | number of characters |

In version 0 the picture follows at 26. It is one wide picture with all the characters side by side, 1 bit a pixel, highest bit first. A row takes width × characters / 8 bytes, rounded up.

Version 1 goes on with seven numbers of 4 bytes. Positions are from the start of the file:

| Offset | What it is |
|---|---|
| 26 | position of the kerning table: 2 bytes for each character |
| 30 | position of the table of character widths: 2 bytes each |
| 34 | position of the table of cell widths: 2 bytes each |
| 38 | position of the table of columns: 4 bytes each, where the character starts in the wide picture, in pixels |
| 42 | size of the picture |
| 46 | position of the picture |
| 50 | bytes in a row of the picture |

## Open questions and notes

None recorded yet.

## Sources

- [TrID definitions](https://mark0.net/soft-trid-e.html): `VGAPaint 386 Font`
- <https://www.bttr-software.de/products/vp386/>
- Date: the page of the [animations](https://fileformats.archiveteam.org/wiki/VGAPaint_386_Animation) puts the program at 1996 or earlier
- [VGAPaint 386 source code, `vp386src.zip`](https://www.bttr-software.de/products/vp386/vp386src.zip), release 1.4, 5 July 1998, read 2026-12-23
