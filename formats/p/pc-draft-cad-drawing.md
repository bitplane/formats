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
date_basis: "estimate, with a sourced limit of <=1993"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pcDraftCAD"]
opened_by: "nothing found"
status: researched
needs: ["date", "versions", "specification", "samples", "reverse engineering"]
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

- Description: <https://github.com/Sembiance/dexvert/blob/master/SUPPORTED.md>
- [DRAFT3.HLP](https://discmaster.textfiles.com/view/9297/Cream%20of%20the%20Crop%201.iso/CAD/PCDCAD1.EXE/DRAFT3.HLP) on DiscMaster, from the ArchiveTeam wiki; not checked

## Samples

- 7 on DiscMaster

## Original software

- PC-Draft-CAD 3.06g (1993); DOS; shareware
- Where: PC-Draft-CAD 3.06g on archive.org
- Exports: GEM Draw and WordPerfect WPG, through GEM--DRV.EXE and WPG--DRV.EXE
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://archive.org/details/PCD306G1_ZIP>
- <https://discmaster.textfiles.com/file/761/HallofFameCDROM.cdr/graphic1/pcdcad30.doc>
- [dexvert: `src/format/image/pcDraftCAD.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pcDraftCAD.js)
- <https://archive.org/details/PCD306G1_ZIP>
- <https://discmaster.textfiles.com/view/9297/Cream> of the Crop 1.iso/CAD/PCDCAD1.EXE/DRAFT3.HLP
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (PC-Draft-CAD drawing v3.x)
