---
id: acorn-draw
name: "Acorn Draw"
also_known_as: []
kinds: ["vector"]
extensions: ["mvg"]
mime_types: []
platforms: ["Acorn"]
developers: []
first_released: "~1988"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Acorn Draw"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["acornDraw", "magickVectorGraphic"]
opened_by: "open tool"
status: draft
needs: ["date", "versions"]
---

# Acorn Draw

Acorn Draw (or RISC OS Draw) files are the native format for vector graphics on RISC OS systems. The built-in Draw application can be used to load, edit and save files in this format. Thanks to software support from Acorn in the form of a system module for rendering Draw files and various tools and libraries written by third parties, the format was widely used. Although Draw files are used in a variety of applications, they are often used in conjunction with desktop publishing (DTP) and word processing software, and libraries of clip art would typically include drawings in this format.

## How to recognise it

On RISC OS, Draw files have a [file type](https://fileformats.archiveteam.org/wiki/RISC_OS_filetype) of aff (DrawFile).

Files begin with ASCII "`Draw`".

Names other tools give it: `RISC OS Draw file data`, `Acorn Draw vector image`, `deark: rodraw`, `Magick Vector Graphics`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| drawview | decodes the picture: GPL; "the full repertoire of objects"; saves as SVG, PDF or PostScript |
| ImageMagick (via dexvert) | separate converter |
| konvertor (run by dexvert, win7) | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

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
- [dexvert samples: magickVectorGraphic](https://sembiance.com/fileFormatSamples/image/magickVectorGraphic/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Discussion

Draw files contain a collection of objects, each of which is described by a type value, a length and a sequence of data. Groups and tagged objects also contain collections of objects that are nested inside their own definitions. Objects can be nested without limit. Object types include text, paths, [sprites](../a/acorn-sprite.md), text areas and font tables.

The file format was intended to be extensible: applications could be written to recognise custom object types, and new types could be registered with Acorn. Third party applications, such as DrawPlus, Vector and Poster, were created to provide enhanced editing and composition capabilities over the standard Draw application.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Acorn_Draw), CC0
- `sources/p3/misc/drawview.html` (survey file; public link needed)
- [dexvert: `src/format/image/magickVectorGraphic.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/magickVectorGraphic.js)
