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
needs: ["versions"]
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

Worked out from nine version 2.00 drawings, without the program's code. Then it was checked with 13 drawings made in version 2.0 for this purpose, where every typed number is known, and over 100 practice drawings from the same work. In all of them the records end on the last byte and the groups close exactly. Lines, outlines, meshes and texts have the typed positions, layers and sizes. In the first nine, the limits stored in record 17 are those of the points found, and all 33,300 coordinates of one drawing fit its owner's own [DXF copy](https://discmaster.textfiles.com/view/12525/PCMania%20CD65_1.iso/pcmania/render65/foro/eduardo/guerrero.dxf).

### Numbers

The low byte comes first. A **position** is three signed 32-bit integers, x, y and z, in thousandths of the number that the program shows. Heights and other lengths are the same. The unit chosen in the program changes nothing in them. x points right, y up, and z away from the viewer in the front view. A **real** has 6 bytes, as in Turbo Pascal; the [DraftChoice](../d/draftchoice.md) page explains it. Angles are in radians. Text is a length byte and that many bytes.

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
| 16 | 58 | the view and the units, see below |
| 17 | 70 | 15 i32 and more, see below |
| 32 | 8 | switches of one byte: 0 ortho, 1 snap, 3 grid, 5 attach. 4 and 7 were always 1, 2 and 6 always 0 |
| 48 | 16 | 8 u16, not known. Missing in most drawings |
| 64 | 20 | not known |
| 80 | 12 | nine of these, one for each view: u16 number of the view, two i16, probably the place of 0,0 on the screen, and a real, the zoom |
| 97 | 23 | a layer: u16 number, name (length byte 12, padded with spaces), then red, green and blue as u16 from 0 to 255, and two switches of one byte: shown, and protected. There are 32 layers |
| 112 | 23 | u8 current layer, `FF 00`, then for new texts: i32 height, i32 width, a real of 1.2, perhaps the spacing of letters, and a real with the angle |

Record 16:

| Offset | Meaning |
|---|---|
| 0 | three i16: up angle, yaw and tilt of the view, in tenths of a degree |
| 6 | u16, mostly 100, not known |
| 8 | u16 unit: 1 mm, 2 m, 3 inch, 4 feet |
| 10 | u16 number of decimals shown |
| 12 | three i16: x, y, z of the light |
| 18 | not known, 18 bytes. Some change by themselves |
| 36 | four i32: grid x and y, snap x and y |
| 52 | two i16, the same as in record 80 for the current view |
| 56 | u16 current view: 0 iso, 2 front, 5 perspective |

The units 2 and 4 and the views 0 and 5 come from the notes made with the program; the others are also in the test drawings.

Record 17 has i32 values for x, y and z each: the grid, the snap, the largest and the smallest position in the drawing, and probably the last place of the cursor. After those 60 bytes come a real, the angle of the lens in degrees, and an i32, the distance of the viewer in thousandths.

### Objects

Except for groups, each starts with one byte for its layer. The colour comes from the layer.

| Type | After the layer | What it is |
|---|---|---|
| 1 | 2 positions | line |
| 2 | positions to the end of the record | outline. Boxes and polyhedra are made of it. Filled when closed |
| 4 | 3 positions | Bézier curve with one control point: end, control point, end |
| 14 | positions to the end | outline, from joined lines, circles, arcs and polygons. Filled when closed |
| 17 | positions to the end | curve by control points. It touches only the first and the last |
| 24 | u16 a, u16 b, then a × b positions | mesh. The first number counts fastest: point (i, j) is number i + j × a. Round solids have their first row once more at the end. Six meshes in one drawing had sizes but no points at all, and its DXF copy has them empty too |
| 27 | position, i32 height, i32 width, three reals, text | text. The third real is the angle, counter-clockwise; the first two were always 0 |
| 29 | u16, 3 positions | triangle. The u16 was always 0 |

| Type | Contents | What it is |
|---|---|---|
| 23 | u16 count | group: the next *count* objects belong to it. A group inside it counts as one, whatever it holds, and groups were seen three deep. One has 290 objects |
| 25 | u16 count | the next *count* parts are one object. Mostly an outline and its holes, in any order, of type 2 or 14. Four held only lines |
| 26 | u16 count | patch: a surface between the next *count* objects, which are its edges. The surface itself isn't stored. The count is 4; one test drawing had 3, with a side missing |

**Types 2 and 14** differ only in the command that made them. An outline is closed if its first point comes again at the end. In the program's shaded pictures the closed ones are filled, and by the notes made with it the open ones don't show. Its POV files are no guide here: they fill open outlines too, and leave out two that are tilted. An outline doesn't have to be flat, and it can have a single point: pulling a shape to a cap with nothing in it leaves one of those.

**The curve of type 17** is a quadratic B-spline with even steps, with the first and the last point used twice. The program's own HPGL plots of two such curves are never further from it than a quarter of a unit in 160. The curve of type 4 fits a quadratic Bézier as well as the plot's rounding allows.

Circles and arcs are stored as outlines with many points; a full circle has 37.

### What the program writes to DXF

This matters to anyone who compares the two. The numbers in the DXF are a tenth of those the program shows. Texts and both kinds of curve are left out without a warning. Everything is on layer 0, and the number of the layer is given as the colour. Objects of type 25 become triangles without any colour. Hidden layers are written too.

## Open questions and notes

- begins with the text "PC3D DRAWING"
- a 3D drawing rather than a picture
- Version 1.1 drawings haven't been seen, and may differ
- Some settings aren't known, and there may be more kinds of object

## Sources

- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (ProtoCAD 3D drawing (v2.00))
- <https://archive.org/details/PROTO11_ZIP>
- Date: samples on [DiscMaster](https://discmaster.textfiles.com/search?format=protoCAD3DDrawing)
- [Announcement of version 2.0](https://discmaster.textfiles.com/view/10841/Simtel-MSDOS-May1995-CD2.iso/disc2/bakernws/news9405.zip/PROTOCAD.TXT)
- Layout: worked out for this page from samples on DiscMaster and from drawings made with the program, December 2026
