---
id: protocad-3d-drawing
name: "ProtoCAD 3D drawing"
also_known_as: []
kinds: ["vector"]
extensions: ["pcf"]
mime_types: []
platforms: ["DOS"]
developers: ["Trius"]
first_released: "1992"
date_basis: "sourced limit: samples from August 1992"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["protoCAD3DDrawing"]
opened_by: "nothing found"
status: researched
needs: ["specification", "reverse engineering"]
---

# ProtoCAD 3D drawing

The drawing format of ProtoCAD 3D, a shareware technical drawing program for DOS. The copy on archive.org is version 1.1, from 1993.

## How to recognise it

Begins with the byte `0D`, the text `PC3D DRAWING` and `1A`.

## Versions and variants

TrID's definition, from 8 files, is for version 2.00.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| ProtoCAD 3D 2.0 (DOS, shareware) | the original program. Reads HPGL, DXF, 3DV and Wavefront; writes HPGL, DXF, PCX, POV and TGA ([announcement](https://discmaster.textfiles.com/view/10841/Simtel-MSDOS-May1995-CD2.iso/disc2/bakernws/news9405.zip/PROTOCAD.TXT)) |

## Documentation

- [Announcement of version 2.0](https://discmaster.textfiles.com/view/10841/Simtel-MSDOS-May1995-CD2.iso/disc2/bakernws/news9405.zip/PROTOCAD.TXT) (1994), with a list of features and file formats

## Samples

- 22 files on [DiscMaster](https://discmaster.textfiles.com/search?format=protoCAD3DDrawing), dated 1992 to 1996

## Original software

- ProtoCAD 3D 1.1 (1993); DOS; shareware
- ProtoCAD 3D is on archive.org

## Related formats

- [DraftChoice](../d/draftchoice.md): the 2D program of the same maker

## Technical specification

Not known, apart from the text at the start. The announcement says that a drawing is in 3D and has 32 layers with names and a colour each.

## Open questions and notes

- begins with the text "PC3D DRAWING"
- a 3D drawing rather than a picture

## Sources

- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (ProtoCAD 3D drawing (v2.00))
- <https://archive.org/details/PROTO11_ZIP>
- Date: samples on [DiscMaster](https://discmaster.textfiles.com/search?format=protoCAD3DDrawing)
- [Announcement of version 2.0](https://discmaster.textfiles.com/view/10841/Simtel-MSDOS-May1995-CD2.iso/disc2/bakernws/news9405.zip/PROTOCAD.TXT)
