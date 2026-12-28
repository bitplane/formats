---
id: archicad-project
name: "ArchiCAD project"
also_known_as: []
kinds: ["vector", "3D model or scene"]
extensions: ["pln", "tpl", "pla"]
mime_types: []
platforms: ["Classic Mac OS", "macOS", "Windows"]
developers: ["Graphisoft"]
first_released: ""
date_basis: "unknown"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["archiCADLibraryObject"]
opened_by: "original software"
status: researched
needs: ["date"]
---

# ArchiCAD project

Buildings from ArchiCAD: walls, slabs, roofs, doors, windows and furniture on several storeys, with the plans, sections and texts drawn from them. Templates (`.tpl`) have the same layout as projects.

## How to recognise it

- Begins with `WW` (Windows, low byte first) or `MM` (Macintosh, high byte first), then the version as u16 and as u32.
- In the files read here, the version is 17 and the u32 is 5000.

## Versions and variants

| Version number in the file | What changed |
|---|---|
| 17 | ArchiCAD 5.0; described below |
| 96 | ArchiCAD 8.1; the name is at 16 as before, the rest was not worked out |

## What opens it

| Program | What it does |
|---|---|
| ArchiCAD | its own format |

## Documentation

None found.

## Samples

- Tutorial projects of ArchiCAD 5, for [the Macintosh](https://discmaster.textfiles.com/browse/22817) and [Windows](https://discmaster.textfiles.com/browse/29767). They are steps of the same building, which helps when comparing them.

## Original software

None recorded yet.

## Related formats

- [ArchiCAD library part](archicad-library-part.md): the doors, windows and furniture

## Technical specification

Worked out from 23 projects of version 17, 12 from the Macintosh and 11 from Windows. All records of all 23 files were read to the last byte, and the element tables divide evenly. The plan and four sections and elevations of two of them were drawn and look right. The names of fields are this page's own.

The head has 256 bytes: `WW` or `MM`, u16 version, u32 5000, the project's name at 16 and the file's name at 52. Lengths are in metres and angles in radians or degrees. After the head come records to the end of the file: u16 type, u32 length, contents.

### Tables for the project

Types 0x1B1 to 0x1BF start with u32 128 and a name and `Attribute block #128`. Names are backwards in Windows files.

| Type | Name | Contents |
|---|---|---|
| 0x1B1 | `LAY2` | layers |
| 0x1B2 | `LIN2` | line styles, with their pieces |
| 0x1B3 | `FIL2` | fills, with the lines of their pattern |
| 0x1B4 | `PEN2` | pens |
| 0x1B5 | `CWA2` | composite walls: a name and a list of layers with fill and thickness, such as `face brick+block` |
| 0x1B6 | `MAT2` | materials |
| 0x1B7 | `CIT2` | cities, probably for the sun |
| 0x1B8 | `LCO2` | named sets of layers, with an entry for each layer |
| 0x1B9 | `STN2` | styles for dimensions |
| 0x1BF | `RMC2` | kinds of room, with values such as `ROOM_AREA` and `ROOM_PERIM` |

Other types from 0x13C to 0x14B and from 0x1C3 to 0x1D0 hold the settings for new elements, such as `Door-001`. 0x148 lists the storeys, 48 bytes each: name at 8, number at 32 and height above the ground as f64 at 48, counted from the start of the entry. 0x9C and 0x1D1 are lists of the library parts in use.

### Elements

A window has a record 0x139, then one table for each kind of element that it has, and record 0x1BC with the shared data. The first window is the model with its plans. Each later one is a section, an elevation or a detail.

An element starts with 32 bytes, and most have a name such as `Wall-306` at 32:

| Offset | Meaning |
|---|---|
| 0 | flags |
| 8 | name of its kind |
| 12 | length in the low 16 bits, and u8 more |
| 16 | u32 number in this table |
| 20 | u16 layer |
| 28 | u32 number of the element, one series for the project |

| Type | Name | Length | Element |
|---|---|---|---|
| 0x190 | `NODE` | 56 | node where walls meet |
| 0x191 | `HOT_` | 64 | hot spot |
| 0x192 | `WALL` | 264 | wall: box at 48, bottom and height at 80 and 88, u32 numbers of its two nodes at 96 and 100, thickness at 152, 4 corners in the plan from 184, already mitred |
| 0x193 | `GABL` | 80 | probably a plane that cuts the top of a wall; the link to it is at 32, as for doors |
| 0x194, 0x195 | `WIND`, `DOOR` | 160 | window and door: name of its own at 40, links at 56 and 60, distance of its middle along the wall at 72, width at 80, height at 96 |
| 0x196 | `SYMB` | 192 | library part in its place: box at 48, height at 80, middle at 96, scale at 128 and 136 |
| 0x198 | `CEIL` | 176 | slab |
| 0x19A | `NROF` | 216 | roof: angle in degrees at 96 |
| 0x19B, 0x19D to 0x19F | `LDIM`, `EDIM`, `DIM_`, `DIME` | 128, 120, 104, 184 | dimensions |
| 0x1A1 | `HATC` | 168 | filled area |
| 0x1A4 | `WORD` | 120 | text |
| 0x1A5 | `LINE` | 96 | line: x1, y1, x2, y2 at 48 |
| 0x1A6 | `ARC_` | 184 | arc |
| 0x1AB | `CUTP` | 296 | line of a section, name at 224 |
| 0x1C1, 0x1C2 | `NOTE`, `LABL` | 144, 248 | text of a dimension, and a label |
| 0x1C9 | `CAME` | 216 | camera: name at 32, probably eye at 72, target at 96 and angle of view at 136 |
| 0x1AD | `CAMS` | 88 | named path of cameras |

Windows hang on their wall in a chain, and doors in another. The i32 at 56 is the number of the one before in the same table, or below 0 for the first: then it is the number of the wall with a minus sign. The i32 at 60 is the next one, or 0. All 211 windows and doors in the samples lead to a wall and fit in its length.

A line in a section has the number of the element it was made from at 84, if it was made from one. 8,881 of the 12,080 lines with such a number have one that is in the model of the same file. The others were not explained; the element may have been removed since the section was made.

### Shared data

Record 0x1BC has 20 bytes, then entries: u32 number, u32 length, u16, u16 checksum, name, contents. `POLY` holds the points of outlines, `ADDP` the parameters of placed parts in the same 24-byte form as in a library part, `TEXT` texts, `RSID` probably the sides of a roof. After them come 8 bytes and 4 bytes for each entry.

## Open questions and notes

- How outlines mark arcs and where each corner's data ends, so that some drew wrongly.
- Which entry of the shared data belongs to which element.
- The settings of dimensions, texts and styles, and the storey of an element.
- Version 96.

## Sources

- [DiscMaster](https://discmaster.textfiles.com/search?format=archiCADLibraryObject)
