---
id: acorn-draw
name: "Acorn Draw"
also_known_as: []
kinds: ["vector"]
extensions: []
mime_types: []
platforms: ["Acorn Archimedes", "RISC OS"]
developers: ["Acorn Computers"]
first_released: "~1988"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Acorn Draw"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["acornDraw"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Acorn Draw

Acorn Draw (or RISC OS Draw) files are the native format for vector graphics on RISC OS systems. The built-in Draw application can be used to load, edit and save files in this format. Thanks to software support from Acorn in the form of a system module for rendering Draw files and various tools and libraries written by third parties, the format was widely used. Although Draw files are used in a variety of applications, they are often used in conjunction with desktop publishing (DTP) and word processing software, and libraries of clip art would typically include drawings in this format.

## How to recognise it

Files begin with `Draw` (`44 72 61 77`) followed by the number 201 (`C9 00 00 00`). On RISC OS the file type is `aff` and there is no extension.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Major version 201, minor 0 | not found | The only version in Acorn's manual | [RISC OS manual](http://www.riscos.com/support/developers/prm/fileformats.html) |
| RISC OS 3 Draw | not found | Adds an object that stores the user's settings | [Graphics on the ARM](http://www.riscos.com/support/users/grapharm/chap17.htm) |
| DrawPlus | not found | Puts a layer number in the upper bits of each object's type | as above |
| Vector | not found | Adds types 102 to 107 for repeated, masked and radiated objects, which other programs skip | as above |

## What opens it

| Program | What it does |
|---|---|
| drawview | decodes the picture: GPL; "the full repertoire of objects"; saves as SVG, PDF or PostScript |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [DrawView - Draw File Viewer for Linux/Unix/Qt](http://www.keelhaul.me.uk/acorn/drawview/)
- [sk1](https://sk1project.net/) and [UniConvertor](https://sk1project.net/modules.php?name=Products&product=uniconvertor)
- [Drawfile](http://www.boddie.org.uk/david/Projects/Python/Drawfile/index.html) Python module

## Documentation

- [RISC OS Programmer's Reference Manual](http://www.riscos.com/support/developers/prm/fileformats.html#31018) → "Draw files"
- [Graphics on the ARM - Appendix 1: The Structure of Draw files](http://www.riscos.com/support/users/grapharm/chap17.htm)
- [ArcDraw File Format](http://www.wss.co.uk/pinknoise/Docs/Arc/Draw/DrawFiles.html)

## Samples

- [APDL DTP CD3](https://archive.org/details/cdrom-riscos-apdl-dtp3) → CLIP_ART/* - Has many Draw files (in [ArcFS](https://fileformats.archiveteam.org/wiki/ArcFS) format), along with [Sprite](../a/acorn-sprite.md) files
- [Arcade BBS: DRAW Picture Files](http://www.arcade-bbs.net/filepages/file78.htm) (Most of these files are in [Spark](https://fileformats.archiveteam.org/wiki/Spark) archives.)
- [dexvert samples: acornDraw](https://sembiance.com/fileFormatSamples/image/acornDraw/)

## Original software

None recorded yet.

## Related formats

- [Acorn Sprite](../a/acorn-sprite.md): bitmap pictures inside a drawing are stored in this format

## Technical specification

From Acorn's manual and *Graphics on the ARM*. Numbers are 32-bit, little-endian. Coordinates count in 1/46080 of an inch.

- 40-byte header: `Draw`, major version, minor version, 12 letters naming the program, and the bounding box (4 numbers)
- then objects, from the back of the picture to the front. Each has a type, its length in bytes (always a multiple of 4) and usually a bounding box

| Type | Object |
|---|---|
| 0 | font table |
| 1 | line of text |
| 2 | path |
| 5 | sprite |
| 6 | group, holding other objects |
| 9, 10 | text area and its columns |
| 11 | settings (RISC OS 3) |

Colours are 32-bit; `FFFFFFFF` means transparent. A reader should skip types it does not know.

## Open questions and notes

- The survey gave this page the extension `.mvg` and dexvert's ImageMagick entries. Those belong to Magick Vector Graphics, a different format, and have been removed.
- The date of about 1988 is an estimate. RISC OS began in 1987 as Arthur; when Draw joined it was not found.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Acorn_Draw), CC0
- [RISC OS Programmer's Reference Manual: file formats](http://www.riscos.com/support/developers/prm/fileformats.html)
- [Graphics on the ARM, Appendix 1](http://www.riscos.com/support/users/grapharm/chap17.htm), Roger Amos
- [DrawView](http://www.keelhaul.me.uk/acorn/drawview/)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Acorn Draw vector image`
- [Wikipedia: RISC OS](https://en.wikipedia.org/wiki/RISC_OS)
