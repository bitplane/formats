---
id: leonard-s-sketch
name: "LEONARD's Sketch"
also_known_as: []
kinds: ["vector"]
extensions: ["ogf"]
mime_types: []
platforms: ["Windows"]
developers: ["Gia-Loc Tran", "BOK Technologies & Consultants"]
first_released: "1991"
date_basis: "sourced"
registry_ids:
  just_solve: "LEONARD's Sketch"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["leonardsSketchDrawing"]
opened_by: "nothing found"
status: researched
needs: ["versions", "specification", "reverse engineering", "documentation"]
---

# LEONARD's Sketch

The drawing file of LEONARD's Sketch, a vector drawing program for Windows 3.x by Gia-Loc Tran with BOK Technologies & Consultants. It was built with [ObjectGraphics](../o/objectgraphics-ogl.md), and the file probably has something to do with that.

## How to recognise it

Files begin with `0A 00`, then `GraphSpace`, and `Symbol` at offset 14.

Names other tools give it: `LEONARD'S Sketch drawing`.

## Versions and variants

Only program version 0.1 is known.

## What opens it

No reader other than the program itself was found.

## Documentation

None found.

## Samples

- [dexvert samples: leonardsSketchDrawing](https://sembiance.com/fileFormatSamples/image/leonardsSketchDrawing/)
- 17 on DiscMaster, all shipped with the program

## Original software

- [LEONARD's Sketch 0.1](http://cd.textfiles.com/ccbwindows93/GRAPHICS/LEONARD.ZIP), shareware for Windows 3.x. It writes the format.

## Related formats

- [ObjectGraphics OGL](../o/objectgraphics-ogl.md): what the program was built with

## Technical specification

Not known. By PC Magazine, ObjectGraphics files have a head, then an object `TGraphSpace` and one called `TPicture`. The word `GraphSpace` near the start of these files suggests the same thing without the head `OGL_FILE`, but that is a guess.

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 933](https://github.com/Hawkynt/PNGCrushCS/issues/933)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/LEONARD's_Sketch>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/LEONARD%27s_Sketch), CC0
- [dexvert: `src/format/image/leonardsSketchDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/leonardsSketchDrawing.js)
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)
- [PC Magazine, 14 April 1992: files of ObjectGraphics](https://archive.org/details/PC-Mag-1992-04-14)
