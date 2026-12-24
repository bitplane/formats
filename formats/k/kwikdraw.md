---
id: kwikdraw
name: "KwikDraw"
also_known_as: []
kinds: ["vector"]
extensions: ["kwk"]
mime_types: []
platforms: ["Windows"]
developers: ["Paul Schimpf"]
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "KwikDraw"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["kwikDrawDrawing"]
opened_by: "nothing found"
status: researched
needs: ["specification", "reverse engineering"]
---

# KwikDraw

The drawing file of KwikDraw, a small vector drawing program for Windows by Paul Schimpf. The file changed completely in version 3.0.

## How to recognise it

- Versions 1 and 2 start with text naming the program, for example `KwikDraw v1.4, (c)1991-93`.
- Version 3 starts `00 00`, with `CKwik` at offset 184.

Names other tools give it: `KwikDraw drawing`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.x | 1992 | Starts with a line of text; Windows 3.x | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/KwikDraw) |
| 2.x | not found | Still a line of text | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/KwikDraw) |
| 3.x | 1996 | New file layout after a rewrite | [archive.org](https://archive.org/details/KDRAW300_ZIP), [TrID](https://mark0.net/soft-trid-deflist.html) |

## What opens it

No reader other than KwikDraw was found.

## Documentation

### More links

- [KwikDraw website](https://sites.google.com/site/pschimpf99/home-page-for-paul-h-schimpf/software-projects/kwikdraw) (dead link, no archived copy found)
- [Archived copy of website](https://web.archive.org/web/20201026222917/https://sites.google.com/site/pschimpf99/home/software/kwikdraw)

## Samples

- [dexvert samples: kwikDrawDrawing](https://sembiance.com/fileFormatSamples/image/kwikDrawDrawing/)

## Original software

KwikDraw itself; it writes the format.

- [1.00](http://cd.textfiles.com/garbo/PC/WIN3/GRAPHICS/KWIKDRAW.ZIP), [1.10b](http://cd.textfiles.com/eagleeye/WIN_UT_2/KWIKDRAW.ZIP), [1.30f](http://cd.textfiles.com/eagleeye/WIN_UT_2/KWDRW130.ZIP), [1.40](http://cd.textfiles.com/cica/cica9404/WIN3/DESKTOP/KDRAW140.ZIP)
- [2.02](http://cd.textfiles.com/cica/cica9608/disk2/DISC2/GRAPHICS/KDRAW202.ZIP)
- [3.00](https://archive.org/details/KDRAW300_ZIP), [3.01](http://cd.textfiles.com/pslv5nv09/WORDS/WIN/DRAWING/KDRAW301.ZIP), and 3.02 on the [author's archived page](https://web.archive.org/web/20201026222917/https://sites.google.com/site/pschimpf99/home/software/kwikdraw)

## Related formats

- [Pulse PXF](../p/pulse-pxf-embroidery.md): an embroidery format that also has the ending `.kwk`; not related

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 933](https://github.com/Hawkynt/PNGCrushCS/issues/933)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/KwikDraw>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/KwikDraw), CC0
- [dexvert: `src/format/image/kwikDrawDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/kwikDrawDrawing.js)
- [dexvert: `src/program/image/kwikDraw.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/program/image/kwikDraw.js)
- <https://archive.org/details/KDRAW300_ZIP>
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)
- <https://web.archive.org/web/20201026222917/https://sites.google.com/site/pschimpf99/home/software/kwikdraw>
