---
id: datacad-drawing
name: "DataCAD drawing"
also_known_as: []
kinds: ["vector"]
extensions: ["dc5"]
mime_types: []
platforms: ["DOS and Windows"]
developers: ["Cadkey", "DATACAD LLC"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["dataCADDrawing"]
opened_by: "nothing found"
status: researched
needs: ["specification", "reverse engineering"]
---

# DataCAD drawing

DC5 is the drawing file of DataCAD, an architectural CAD program. The number comes from DataCAD 5 (1993). DataCAD was made by Microtecture, then Cadkey, and since 1996 by DATACAD LLC.

## How to recognise it

From TrID's definition, made from 13 files: four bytes `FF FF FF FF` at the start, then at offset 32 a byte `24` and the text `DataCAD drawing file. version `, with a `.` at offset 65.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| DC5 | October 1993 (DataCAD 5) | the format on this page; the version number is written as text in the header | [Wikipedia: DataCAD](https://en.wikipedia.org/wiki/DataCAD), TrID |

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| DataCAD 5 | the original program; its menu also reads and writes DXF ([manual](https://archive.org/details/data-cad-version-5)) |

## Documentation

- [DataCAD Version 5 manuals](https://archive.org/details/data-cad-version-5) (1993): Getting Started and Tutorial describe the program, not the file

## Samples

- 38 files on [DiscMaster](https://discmaster.textfiles.com/search?format=dataCADDrawing), dated 1996 to 1999
- TrID's definition was made from 13 files

## Original software

- DataCAD Professional 5.02 (1993); DOS; full program: [archive.org](https://archive.org/details/datacad-professional-v-5.02-cadkey-1993)
- [datacad.com](https://www.datacad.com/): the current program, for Windows

## Related formats

- [DataCAD AEC](../d/datacad-aec.md): another file of the program

## Technical specification

The layout is not known. The manual for version 5 says this about the drawings:

- Up to 1,000 layers in a file, and single layers can be saved and loaded on their own
- Objects are lines, circles, ellipses, arcs, B-splines, Bézier curves and lines of text, which can be linked into groups
- Symbols are files of their own, collected in templates
- Dimensions can follow what they measure. They have to be turned into plain objects before saving DXF, or they are lost

## Open questions and notes

DataCAD's present files are called AEC files and have no page here. When they replaced DC5 was not confirmed: the DataCAD 23 manual that covers it is no longer at its address or in the Wayback Machine, and the maker's forum is behind a bot check.

## Sources

- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (DataCAD Drawing)
- <https://archive.org/details/datacad-professional-v-5.02-cadkey-1993>
- Date: DataCAD 5, October 1993, [Wikipedia: DataCAD](https://en.wikipedia.org/wiki/DataCAD); DC5 means DataCAD 5 according to [FILExt](https://filext.com/file-extension/DC5)
