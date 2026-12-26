---
id: macdraw
name: "MacDraw"
also_known_as: []
kinds: ["vector"]
extensions: ["pict", "drw"]
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Apple", "Claris"]
first_released: "1984"
date_basis: "sourced"
registry_ids:
  just_solve: "MacDraw"
  pronom: []
  wikidata: ["Q785154"]
  loc: []
  dexvert: ["macDraw"]
opened_by: "open tool"
status: researched
needs: ["specification"]
---

# MacDraw

Drawings from MacDraw, a drawing program for the Macintosh that Apple released with the first Macintosh in 1984. It was based on LisaDraw. Later versions were MacDraw II and MacDraw Pro, and then [ClarisDraw](../c/clarisdraw.md).

## How to recognise it

| Version | Begins with |
|---|---|
| MacDraw 0.9 | `MD`, then `00 04` |
| MacDraw 1 | `DRWGMD` |
| MacDraw II | `DRWGD2`; templates begin with `STATD2` |
| MacDraw Pro | `dDocD2`; templates begin with `dLibD2` |

Names other tools give it: `MacDraw drawing`, `MacDraw II drawing`, `MacDraw Pro drawing`. TrID uses the extensions `.drw` and `.mcdraw`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| MacDraw 0.9 and 1 | 1984 | First version | [Wikipedia](https://en.wikipedia.org/wiki/MacDraw), [libmwaw](https://github.com/deepin-community/libmwaw/blob/master/src/lib/MacDrawParser.cxx) |
| MacDraw II | 1988 | Complete rewrite, with colour | [Wikipedia](https://en.wikipedia.org/wiki/MacDraw) |
| MacDraw Pro | 1991 | Colours, patterns and gradients moved to the file's resource fork | [Wikipedia](https://en.wikipedia.org/wiki/MacDraw), [libmwaw](https://github.com/deepin-community/libmwaw/blob/master/src/lib/MacDrawProParser.cxx) |
| ClarisDraw | 1993 | See [its own page](../c/clarisdraw.md) | [Wikipedia](https://en.wikipedia.org/wiki/MacDraw) |

## What opens it

| Program | What it does |
|---|---|
| [libmwaw](https://github.com/deepin-community/libmwaw) (used by LibreOffice) | reads MacDraw 0 and 1, MacDraw II 1.0 and 1.1, and MacDraw Pro 1. MacDraw Pro files need their resource fork |
| EazyDraw Retro | opens files from all versions, also ClarisDraw |
| vibe2svg (AI-written decoder in dexvert) | decodes the picture |
| ImageMagick, XnView | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found for the file format. libmwaw's source is the best description.

- [MacDraw on Wikipedia](https://en.wikipedia.org/wiki/MacDraw): about the program
- [MacDraw and ClarisDraw FAQ](http://lowendmac.com/2014/macdraw-faq/)

## Samples

- [dexvert samples: macDraw](https://sembiance.com/fileFormatSamples/image/macDraw/)

## Original software

None recorded yet.

## Related formats

- [ClarisDraw](../c/clarisdraw.md): the later program
- [PICT](../p/pict.md): Apple's general picture format
- [MacDraft](../m/macdraft-drawing.md): another early drawing program for the Macintosh

## Technical specification

Not written yet.

## Open questions and notes

- ImageMagick is on the wiki's list, but it is not known to read MacDraw's own files; it does read PICT.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/MacDraw>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MacDraw), CC0
- [dexvert: `src/format/image/macDraw.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/macDraw.js)
- <https://raw.githubusercontent.com/deepin-community/libmwaw/master/inc/libmwaw/MWAWDocument.hxx>
- [libmwaw: `MacDrawParser.cxx`](https://github.com/deepin-community/libmwaw/blob/master/src/lib/MacDrawParser.cxx)
- [libmwaw: `MacDrawProParser.cxx`](https://github.com/deepin-community/libmwaw/blob/master/src/lib/MacDrawProParser.cxx)
- <https://en.wikipedia.org/wiki/MacDraw>
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)
