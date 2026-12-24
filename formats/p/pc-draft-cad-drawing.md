---
id: pc-draft-cad-drawing
name: "PC-Draft-CAD drawing"
also_known_as: []
kinds: ["vector"]
extensions: ["dwg"]
mime_types: []
platforms: ["DOS"]
developers: ["Natural Software"]
first_released: "~1988"
date_basis: "estimate, with a sourced limit of <=1988"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pcDraftCAD"]
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "specification", "reverse engineering"]
---

# PC-Draft-CAD drawing

The drawing file of PC-Draft-CAD, a shareware CAD program for DOS by Natural Software. It uses the extension `.dwg` but is not an AutoCAD drawing.

## How to recognise it

TrID's definition for version 3.x drawings, made from 9 files, looks for zeros at offsets 5 to 8, 10, 12 and 14 to 16, then `80 3D` at offset 17. There is no text signature.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PC-Draft-CAD (DOS shareware, closed) | the program the format belongs to; exports GEM Draw and WPG |

dexvert can identify the files but not open them.

## Documentation

- [`DRAFT3.HLP`](https://discmaster.textfiles.com/view/761/HallofFameCDROM.cdr/graphic1/pcdcad1.exe/DRAFT3.HLP), the program's help: the commands, not the file
- [Description of version 3.00](https://discmaster.textfiles.com/view/761/HallofFameCDROM.cdr/graphic1/pcdcad30.doc) (1990)

## Samples

- 7 files on [DiscMaster](https://discmaster.textfiles.com/search?format=pcDraftCAD), dated 1988 to 1991

## Original software

- PC-Draft-CAD 3.06g (1993); DOS; shareware
- PC-Draft-CAD 3.06g on archive.org
- Can export GEM Draw and WordPerfect WPG, through GEM--DRV.EXE and WPG--DRV.EXE

## Related formats

None recorded yet.

## Technical specification

The layout is not known. The maker's [description](https://discmaster.textfiles.com/view/761/HallofFameCDROM.cdr/graphic1/pcdcad30.doc) and [help](https://discmaster.textfiles.com/view/761/HallofFameCDROM.cdr/graphic1/pcdcad1.exe/DRAFT3.HLP) say:

- A drawing is made of layers with names, a layer of objects with names, and an object of elements
- Elements are lines, boxes, circles, ellipses, arcs, curves, text and filled rectangles. 2D only
- Objects can be turned, and text can be turned on its own as well
- Dimensions are drawn as lines and text
- Letters come from font files (`.FON`) and are drawn as strokes
- The program can work with drawings of up to 32 MB
- It exports GEM and WPG. DXF is not mentioned

So a drawing has two fixed levels of grouping, not nested symbols.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://archive.org/details/PCD306G1_ZIP>
- <https://discmaster.textfiles.com/file/761/HallofFameCDROM.cdr/graphic1/pcdcad30.doc>
- [dexvert: `src/format/image/pcDraftCAD.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pcDraftCAD.js)
- <https://archive.org/details/PCD306G1_ZIP>
- <https://discmaster.textfiles.com/view/9297/Cream> of the Crop 1.iso/CAD/PCDCAD1.EXE/DRAFT3.HLP
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (PC-Draft-CAD drawing v3.x)
