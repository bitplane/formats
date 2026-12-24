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
needs: ["versions", "reverse engineering"]
---

# ProtoCAD 3D drawing

The drawing format of ProtoCAD 3D, a shareware technical drawing program for DOS. The copy on archive.org is version 1.1, from 1993.

## How to recognise it

Begins with the byte `0D`, the text `PC3D DRAWING` and `1A`.

## Versions and variants

TrID's definition, from 8 files, is for version 2.00.
Every sample opened was version 2.00, by the number in its first record.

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
- ProtoCAD 3D 1.1 and [1.1b](https://archive.org/details/PC3D11B_ZIP) are on archive.org
- [ProtoCAD 3D 2.0](https://discmaster.textfiles.com/view/236/CYBER.XPO.95%20(Arsenal%20Computer).ISO/techar2/cad_cam/proto3d2.zip) (1994); DOS; shareware with a 30-day trial, with sample drawings in `PC3D20.FLS`

## Related formats

- [DraftChoice](../d/draftchoice.md): the 2D program of the same maker

## Technical specification

Worked out from nine version 2.00 drawings, without the program or its code. **Checked:** all 33,300 coordinates of one drawing are the same in its owner's own [DXF copy](https://discmaster.textfiles.com/view/12525/PCMania%20CD65_1.iso/pcmania/render65/foro/eduardo/guerrero.dxf). In all nine, the records end on the last byte, the groups close exactly, and the limits stored in record 17 are those of the points found.

### Numbers

The low byte comes first. A **position** is three signed 32-bit integers, x, y and z, in ten-thousandths of a unit. y points up. A **real** has 6 bytes, as in Turbo Pascal; the [DraftChoice](../d/draftchoice.md) page explains it. Angles are in radians. Text is a length byte and that many bytes.

### File

| Bytes | Meaning |
|---|---|
| 14 | `0D`, `PC3D DRAWING`, `1A` |
| the rest | records: a u16 type, a u16 length, and that many bytes |

The first record has type 0 and holds the version as a u16: 200 for 2.00. Settings follow, then record 255, which is empty, then the objects up to the end of the file.

### Settings

| Type | Length | What it holds |
|---|---|---|
| 0 | 2 | version × 100 |
| 16 | 58 | not known; the first of the two groups that hold 10000 and 5000 |
| 17 | 70 | i32 values, in ten-thousandths: three of 10000, three of 5000, which look like grid and snap for each axis; the largest x, y and z; the smallest x, y and z; the rest is not known |
| 32 | 8 | switches, not known |
| 48 | 16 | 8 u16, not known. Missing in some drawings |
| 64 | 20 | not known |
| 80 | 12 | nine of these, numbered from 0: a u16 number, two i16 and a real. They look like views, with the real as the scale |
| 97 | 23 | a layer: u16 number, name (length byte 12, padded with spaces), then red, green and blue as u16 from 0 to 255, and two switches of one byte. They are probably "shown" and "protected", the two options the announcement names. There are 32 layers |
| 112 | 23 | the first byte is a layer number. The rest is not known |

### Objects

Except for groups, each starts with one byte for its layer. The colour comes from the layer.

| Type | After the layer | What it is |
|---|---|---|
| 1 | 2 positions | line |
| 2 | positions to the end of the record | line through several points |
| 14 | positions to the end | flat face. The first point is often repeated at the end, but not always |
| 24 | u16 a, u16 b, then a × b positions | mesh. The first number counts fastest: point (i, j) is number i + j × a. Six meshes in one drawing had sizes but no points at all, and its DXF copy has them empty too |
| 27 | position, two i32, three reals, text | text. The integers look like its height and width, in ten-thousandths, and the reals like three angles. Only one was seen |
| 29 | u16, 3 positions | triangle. The u16 was always 0 |

| Type | Contents | What it is |
|---|---|---|
| 23 | u16 count | group: the next *count* objects belong to it. A group inside it counts as one, whatever it holds, and groups were seen three deep |
| 25 | u16 count | the next *count* parts are one object. Mostly faces of type 14: an outline and its holes, in either order. Four held only lines |

Circles were only seen as faces and lines with many points.

## Open questions and notes

- begins with the text "PC3D DRAWING"
- a 3D drawing rather than a picture
- Version 1.1 drawings haven't been seen, and may differ
- The program's other settings, and any kind of object that the nine drawings don't use, are still to be found

## Sources

- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (ProtoCAD 3D drawing (v2.00))
- <https://archive.org/details/PROTO11_ZIP>
- Date: samples on [DiscMaster](https://discmaster.textfiles.com/search?format=protoCAD3DDrawing)
- [Announcement of version 2.0](https://discmaster.textfiles.com/view/10841/Simtel-MSDOS-May1995-CD2.iso/disc2/bakernws/news9405.zip/PROTOCAD.TXT)
- Layout: worked out for this page from samples on DiscMaster, December 2026
