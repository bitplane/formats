---
id: myhouse-floor-plan
name: "myHouse floor plan"
also_known_as: ["My House project", "My House floor data"]
kinds: ["vector", "3D model or scene"]
extensions: ["0", "1", "2", "3", "prj", "myh"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["DesignWare", "DesignSoft"]
first_released: "<=1994"
date_basis: "sourced limit: the oldest sample files"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["poly/myHouseProject", "poly/myHouseFloorData"]
opened_by: "original software"
status: researched
needs: ["date", "specification"]
---

# myHouse floor plan

House plans from myHouse for Windows, a home design program by DesignWare from about 1994. Walls, doors, windows, stairs and furniture are objects with real sizes, and the program shows the plan in 3D.

## How to recognise it

A storey file begins with `E7 00 24 00`. The text `WALLS` or its translation follows at offset 53. The project file is text, and its first line is `MHW1`.

## Versions and variants

A project is a small text file, `NAME.PRJ`. After `MHW1` it has one line for each storey: `FLOOR-0`, `FLOOR-1` and so on. Each storey is a file of its own, `NAME.0`, `NAME.1`. In 1996 the storeys moved into one `.MYH` file, in folders called `FLOOR-0`, with the same data in a stream called `myHouse native`.

The u32 at offset 36 of a storey is a version number:

| Number | Samples | Difference |
|---|---|---|
| 17 | early 1994 | symbols have no colour table |
| 51, 68, 69 | 1994 and 1995 | |
| 80 | 1996, in `.MYH` | surfaces with textures, and labels on doors and windows |

There is a Hungarian edition too. Its layers have Hungarian names.

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| myHouse for Windows (closed) | the original program |

## Documentation

No description of the files was found.

- [Guide of myHouse 3.07](https://archive.org/details/manualzilla-id-6354710), DesignSoft (in French): how to use the program, which saves projects as `.myh`

## Samples

- 18 house plans on [this disc](https://discmaster.textfiles.com/browse/46959/), in `1996-058/MTY-MH.zip`
- The four sample houses of the program on [this disc](https://discmaster.textfiles.com/browse/34811/)
- `.MYH` files from 1996 on [this disc](https://discmaster.textfiles.com/browse/41898/), in `MYHOUSE/PROJECT`

## Original software

- [My House](https://archive.org/details/design-waremy-house_202204) (1992) for DOS. Whether it writes the same files is not known
- [myHouse Classic Edition](https://archive.org/details/designware-myhouse-classic-edition), version 1.5 for Windows, a CD of 1996

Neither was opened for this page.

## Related formats

- [3D Home Architect plan](../0-9/3d-home-architect-plan.md): also one file for each storey
- [FloorPlan 3D plan](../f/floorplan-3d-plan.md)

## Technical specification

This was worked out from 71 storey files. All of them can be read from the first byte to the last. The program was not run or taken apart.

Numbers are little-endian. Lengths are f32 in centimetres. Y points down. A point is two f32. A text is a u16 length and its letters.

### Start of the file

| Offset | Type | Meaning |
|---|---|---|
| 0 | u16, u16 | 0xE7, 36 |
| 4 | f32 | height of the storey, mostly 274.32 or 304.8 |
| 8 | 28 bytes | 0 |
| 36 | u32 | version |
| 40 | u8, u16 | 1, 0xEF |
| 43 | list | kind 0xEE, the 14 layers |

A layer is a u16 number, 31 bytes for the name, and a u8, 1 or in a few cases 0 (perhaps shown or hidden). The layers are walls, doors, windows, symbols, columns, stairs, dimensions, texts, areas, cameras, drawing elements, rails, slabs and roofs.

After 6 more bytes comes the wall graph, object 0xDC. Then u8 0, u8 1, u16 count, two u16 (100), and all other objects. Files with version 80 end with a u32 1.

### Lists and objects

A list is u16 kind (0x32 for objects), u16 count, two u16 (how it grows, not needed), and then the items.

An object begins like this:

| Type | Meaning |
|---|---|
| u16 | kind |
| u16 | number, unique in the file |
| u8 | not worked out |
| 4 bytes | flags |
| u16 | layer, or 0xFFFF in a part of another object |
| 4 f32 | box around it |

In the tables below, "object" stands for another object in full, with its own head.

| Kind | Object | Data after the head |
|---|---|---|
| 0xDC | wall graph | list of corners, u16 count, walls |
| 0xD7 | corner | see below |
| 0xD5 | handle | point |
| 0xD6 | wall end | point, u8, u16 wall number. If the u8 is 0 there is no number. Version 17 has no u8 |
| 0xD9 | wall | see below |
| 0xE9 | wall, another kind | as a wall. 130 of 465 are at an angle, against 29 of 1,223 of kind 0xD9 |
| 0xDD, 0xDE | door, window | see below |
| 0xD2 | outline | u8, list of handles |
| 0xFC | slab | outline object, u8, 6 f32 (size and thickness are among them), colour |
| 0xFD | column | outline object, u8, 9 f32 (size and height are among them), colour |
| 0xE0, 0x101 | symbol, roof part | see below |
| 0xF7, 0xF8 | stairs, landing | see below |
| 0xFB | rail | u8, list of 2 handles, u8, 2 u16, 2 f32: 0 and height |
| 0xF6 | camera | 2 u16, 12 points, 22 bytes, f32, always 60, so probably the angle of view |
| 0xE2 | text | see below |
| 0xFF | area | as a text. It holds only the letters, such as `264 ft²`, and no link to a room |
| 0xE5, 0xE6 | dimension | see below |
| 0xC9, 0xCA, 0xF9 | line | u8, list of handles |
| 0xCB | circle | f32 radius, and a point with a head that lacks the kind |
| 0xCD | arc | 3 such points, f32 radius |

### Walls and corners

A corner is a point, a list of handles, a list of wall ends, and a list of kind 0xD8 with the u16 numbers of the walls that meet there.

A wall:

| Type | Meaning |
|---|---|
| f32 | thickness |
| f32 | height |
| 4 bytes | colour |
| f32 | 0, or 91.44 or 274.32 in 23 walls. Probably the height above the floor |
| u16 | 0 |
| 6 u16 | numbers of its handles |
| 4 points | its line, start and end, twice |
| u8, u16 | flag, number of the corner at the start |
| u8, u16 | the same for the end |
| u8 | 1 if a list of doors and windows follows |

A door or window is part of its wall: 4 bytes, f32 width, f32 height, a 2 by 2 matrix of f32, u16, list of handles, and a handle object for the middle. A window then has an f32, its height above the floor.

Checks: all 3,204 links from a corner to a wall are named by the wall too. In a closer check of eight files with 215 walls, the line ran from corner to corner in 149. In the other 66 it was moved by up to half the thickness.

### Symbols

| Type | Meaning |
|---|---|
| point | place |
| 4 f32 | 2 by 2 matrix, turns and mirrors it |
| u16 | not worked out |
| 4 f32 | size: width, depth and height, and one more, perhaps the height above the floor |
| 3 texts | library, group and name, such as `MYHOUSE`, `Landscap`, `TREE1` |
| 16 bytes | colour table, not in versions 17 and 80 |

The shape itself is in a library file, not in the plan. Roof parts such as `ROOF1`, `DORM1C` and `CHIM3A` are placed in the same way.

The colour table says which colour to use in place of colours 0 to 15 of the symbol. As a rule it is 0 to 15 in order. 13 other tables were found: `CHIM4A` with 7 changed to 15, and `RAMP` with 2 changed to 4 and 10 to 12, for example. The program's notes describe this as "Change Color".

### Stairs and landings

Stairs begin with an outline object and five small arrows, which are objects of kind 0xC9. Then:

| Type | Meaning |
|---|---|
| 3 i16 | not worked out |
| 5 f32 | width, depth of a tread, height of a riser, number of risers, and one more |
| 4 bytes | colour |
| u8 | 1 |
| list | the steps, objects of kind 0xFA with a u8 and a list of 2 handles |
| u16 | probably the shape: 4, 5, 6, 7, 12 or 14 |
| 9 f32 | 3 by 3 matrix |
| u8, u16 | 1 and the number of a landing. If the u8 is 0 there is no number |

In all 28 stairs the number of risers is one more than the number of steps.

A landing has an outline object and five arrows too, then 3 i16, 3 f32 (width, depth, thickness), a colour, 3 u16, u8 1, and two u16 with the numbers of the stairs it joins. In four plans landing and stairs name each other. In others some of the numbers point to something else, so check the kind of the object before following them.

### Texts and dimensions

A text is the letters, a point, f32 height, 4 bytes colour, 2 f32, 32 bytes font name, f32, and an outline object.

A dimension has a list of measuring lines (0xE1) and a list of texts (0xD4). Kind 0xE6 also has a list of two handles. The text object is a text with a u16 and four f32 at the end, the two points that it measures.

A measuring line:

| Type | Meaning |
|---|---|
| point | the foot |
| u16 | 1 |
| u16 | 0xF5 free, 0xF1 at a corner, 0xF4 on a wall |
| 3 u16 | its own number, then the number of the corner or wall, twice |
| 2 points | the line |
| u8 | |
| | for 0xF1: u16 wall, u8 side, u16 wall, u8 side. If the last u8 is 0 or 1, a u16 follows |
| | for 0xF4: u8 |
| 4 bytes | not worked out |

Checked in eight files: all 126 dimension texts agree with the length between the two points to within half an inch, and all 134 feet tied to a wall lie on that wall.

### Added in version 80

A surface is 4 bytes for colour and a flag, a u8 length and 40 bytes for the name of a texture (`textur28`), and 3 f32. The first two are the size of the picture.

- A wall has two surfaces after the u16 that is 0.
- A slab has two and a column one, at the end.
- A symbol or roof part has a u8 count, and then two surfaces for each. This replaces the colour table.
- A door or window ends with three texts of 11 bytes: a mark such as `1`, `Door` or `Window`, and a third that is mostly empty (`214`).
- A rail ends with 31 bytes for a name, `Rail`.

## Open questions and notes

- The flags, and most of the numbers marked above as not worked out.
- Some stairs and landings with numbers that don't fit.
- The library files `.BT2` and `.BT3`, and the scene files `.SCM` and `.SCP`.
- The `.MYH` file was seen only unpacked. The names in it suggest an OLE compound file.
- PC Magazine of June 1996 reviews version 2.0 for Windows and says that it can neither read nor write DXF files

## Sources

- The samples above, read with a script written for this page
- `READ.ME` of the program, for "Change Color"
- [Guide of myHouse 3.07 (in French)](https://archive.org/details/manualzilla-id-6354710)
- [PC Magazine, 25 June 1996](https://archive.org/details/PC-Mag-1996-06-25)
- [Popular Electronics, August 1993: the DOS version](https://archive.org/details/PopularElectronics199308)
