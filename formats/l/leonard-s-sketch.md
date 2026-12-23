---
id: leonard-s-sketch
name: "LEONARD's Sketch"
also_known_as: []
kinds: ["vector"]
extensions: ["ogf"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "1991"
date_basis: "sourced"
registry_ids:
  just_solve: "LEONARD's Sketch"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["leonardsSketchDrawing"]
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "reverse engineering"]
---

# LEONARD's Sketch

LEONARD's Sketch is a vector graphics editor for Windows 3.x. It was developed by Gia-Loc Tran, in association with BOK Technologies & Consultants. It uses an .OGF file format.

## How to recognise it

OGF files are observed to start with bytes `0a 00`, followed by ASCII "`GraphSpace`".

Names other tools give it: `LEONARD'S Sketch drawing`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [LEONARD's Sketch v0.1](http://cd.textfiles.com/ccbwindows93/GRAPHICS/LEONARD.ZIP)

## Documentation

None found yet.

## Samples

- [dexvert samples: leonardsSketchDrawing](https://sembiance.com/fileFormatSamples/image/leonardsSketchDrawing/)
- 17 on DiscMaster, all shipped with the program

## Original software

- LEONARD 0.1; Windows 16-bit; shareware
- Where: v0.1, LEONARD.ZIP at textfiles.com
- Best starting point available: a program that writes it

## Related formats

- Compression: ObjectGraphics OGL

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Discussion

LEONARD's Sketch uses ObjectGraphics (see [ObjectGraphics OGL](../o/objectgraphics-ogl.md)). The OGF format presumably has something to do with ObjectGraphics. The extent to which LEONARD's Sketch's OGF format is unique to LEONARD's Sketch is undetermined.

## Open questions and notes

- Other work: PNGCrushCS open issue #933 (Legacy DOS/Windows/Amiga vector editors (KwikDraw, WinDraw, PWDraw, Professional Draw, Pro)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/LEONARD's_Sketch>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/LEONARD%27s_Sketch), CC0
- [dexvert: `src/format/image/leonardsSketchDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/leonardsSketchDrawing.js)
