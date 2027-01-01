---
id: 3d-home-architect-plan
name: "3D Home Architect plan"
also_known_as: []
kinds: ["vector", "3D model or scene"]
extensions: ["pl0", "pl1", "pl2", "pl3", "pl4", "pb1", "pb2", "pb3", "pb4"]
mime_types: []
platforms: ["Windows"]
developers: ["Broderbund", "Advanced Relational Technology"]
first_released: "<=1994"
date_basis: "sourced limit: the year of the first version at the Internet Archive"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "versions"]
---

# 3D Home Architect plan

House plans from 3D Home Architect for Windows, sold by Broderbund and developed together with Advanced Relational Technology. A plan has walls, doors, windows, cabinets, rooms, dimensions and electrical symbols, and the program makes the 3D view from them. Each storey is a file of its own.

## How to recognise it

There is no signature. These hold in all 31 samples:

- The u16 at 0 is the size of the head, 696 or 818
- The u16 at 2 is 30
- The u16 at 4 is the size of the file modulo 65,536 (wrong in one sample, see below)
- From the end of the head on, the file is a chain of records that begin with their own length

The number in the extension is the storey: `.pl0` for the foundation, `.pl1` for the first floor and so on. `.pb1` and its like are backup copies in the same format.

## Versions and variants

| | Older | Newer |
|---|---|---|
| Size of the head | 696 | 818 |
| u16 at 16 | 108 | 127 |
| Samples | 21 | 10 |

Which releases of the program these belong to isn't known.

## What opens it

No open reader was found, and nothing that says whether the program still runs on a current system.

| Program | What it does |
|---|---|
| 3D Home Architect for Windows (closed) | the original program |

## Documentation

None found.

## Samples

- Shared plans from 1995 and 1996 in `10000.zip`, folder `AOLDLs/3D Home Architect Trading Post`, on [DiscMaster](https://discmaster.textfiles.com/browse/12771)
- [3D Home Architect Deluxe 3.0](https://archive.org/details/3D-Home-Architect-Deluxe-30): 987 files, such as [A167DS.PL1](https://archive.org/download/3D-Home-Architect-Deluxe-30/3dhome_dlx.iso/SAMPLES%2FA167DS.PL1) (50,210 bytes). Most are `.pl1`, `.pl2` and `.pl3`; 16 are `.pl4`

## Original software

- 3D Home Architect [1](https://archive.org/details/3D_Home_Architect) (1994), [2](https://archive.org/details/3D_Home_Architect_2_win31) (1996), [Deluxe 3.0](https://archive.org/details/3D-Home-Architect-Deluxe-30) (1999) and [Professional 5.0](https://archive.org/details/3dha-pro-5.0) (2002)
- [Demo](https://archive.org/details/3DARCH_zip) (1994)
- [Furniture Library, volume 1](https://archive.org/details/3D_Home_Architect_Furniture_Library_Series_Volume_1) (1996)

All are for Windows.

## Related formats

- [FloorPlan Plus/3D drawing](../f/floorplan-plus-3d-drawing.md) keeps all storeys in one file

## Technical specification

No description was found. This was worked out from 31 samples, all different. All of them read to the last byte, and pictures of six plans look right. The program was not run or taken apart. Not every field is understood.

Numbers are little-endian. Lengths are in inches.

| Offset | Type | Meaning |
|---|---|---|
| 0 | u16 | size of the head |
| 2 | u16 | 30 |
| 4 | u16 | size of the file modulo 65,536 |
| 6 | u16 | number of walls |
| 10 | u16 | number of cabinets and other placed objects |
| 16 | u16 | 108 or 127, see above |

After the head come the records, then the symbol table, then the placed symbols, then a u16 of 0.

### Records

Each has a u16 length, which counts itself, and a u16 kind. A length of 0 ends the list. In the newer version the fields after the kind start 2 bytes later, and those after the first point 4 bytes later. The offsets below are for the older one.

| Kind | Meaning |
|---|---|
| 4 | corner point |
| 6 | wall |
| 9, 10 | door, window |
| 15 | cabinet, fixture or piece of furniture |
| 23 | room |
| 24 | dimension line |
| 25 | text, mostly the name of a room |
| 26 | text with a pointer |
| 212 | drawn faces of the wall (newer only) |

Some twenty other kinds, among them stairs and materials, were not worked out.

**Corner point:** f64 x and y at 6, u16 number at 22, counted from 0.

**Wall:**

| Offset | Type | Meaning |
|---|---|---|
| 6 | 2 × f64 | start |
| 24 | 2 × f64 | direction, a vector of length 1 |
| 40 | f64 | length |
| 50 | u16 | 64, 96 or 128, perhaps the thickness in sixteenths of an inch |
| near the end | u16 each | the corner points that lie on this wall, by their number plus 1, then 0 |

All 1,906 wall ends lie on a corner point. In 952 of 953 walls the list holds exactly the points that lie on the wall, so a wall knows every other wall that meets it, also in the middle.

**Door and window:** f64 distance of the middle from the start of the wall at 6, f64 width at 14, u16 height of the top at 30 and of the bottom at 32. They belong to the last wall before them. All 657 lie within it. Doors have 60 bytes and windows 54, or 90 for both in the newer version. Shorter records of the same two kinds hold defaults. A door of 60 bytes also has these u16: at 46 whether its hinge is at the end of the wall and not its start, at 48 whether it opens to the right of the way from start to end, and at 50 its sort. That's 0 for a doorway, 1 hinged, 2 with two leaves, 3 sliding, 4 sliding into the wall, 5 folding and 6 a garage door.

**Cabinet and other placed objects:** point, direction and width as for a wall, at 6, 24 and 40.

**Room:** a room is an object of its own, which the program finds from the walls.

| Older | Newer | Type | Meaning |
|---|---|---|---|
| 17 | 19 | f64, f32 | area up to the middle of the walls, in square inches |
| | 23 | f32 | a smaller area, probably the floor inside the walls |
| 27 | 31 | 2 × f64 | a point in the room |

The areas agree with the walls in 343 of 346 rooms. One record in most files has a negative area. It is the outside of the house, and its area is the sum of the rooms.

**Dimension line:** start, direction and length as for a wall. In the older version the u16 at 58 is the number of marks, and from 68 each mark has 14 bytes: f32 distance along the line at 0, and the number of the wall it measures at 10, counted from 1. 309 of 378 marks with a wall lie on it. The newer version gives the number of marks at 62 and doesn't keep the marks here.

**Text:** x and y at 6, u16 length at 26, f32 width and height at 32, text at 46, or at 60 in the newer version, and a zero.

### Symbol table

Four u16: 0, 6, 0 and the number of symbols. In the older version a symbol is a u16 size, 87 bytes and the shapes. In the newer one it has a u32 offset of its shapes, 93 bytes, a u32 size of the shapes and the shapes. Shapes end with a u16 of 0.

A symbol has its number in the library as text (`001`), a short name (`GFI_Out`), its own offset in the file, f32 sizes, a full name with `@` for a new line (`110V GFI@Dup. Outlet`) and the name of its library (`symblib`).

A shape has a u16 length, a u16 kind and a byte, then f32 numbers:

| Kind | Length | Numbers |
|---|---|---|
| 31 | 21 | line: two points |
| 32 | 33 | arc: two ends, middle, radius |
| 33 | 29 | not known |
| 35 | 17 | circle: middle, radius |

### Placed symbols

34 bytes each, or 38 in the newer version: u16 size, u16 21, then as below.

| Older | Newer | Type | Meaning |
|---|---|---|---|
| 6 | 8 | u16 | number of the symbol in the program's own order, not in the table of the file |
| 12 | 14 | 2 × f32 | place |
| 20 | 22 | u16 | 96 when free, otherwise probably the height above the floor: 12, 24, 42, 48 |
| 22 | 24 | u16 | number of the wall, counted from 1 |

With 96, the place is x and y. Otherwise the symbol hangs on a wall, and the first number is the distance along it. That fits the length of the wall in 502 of 511 cases.

### A file with wrong offsets

In one sample the size at 4 and the offsets of all symbols are too small by the same 1,034 bytes. A reader should follow the lengths and not these offsets.

## Open questions and notes

- Thickness and height of walls, stairs, roofs and materials
- Depth and height of cabinets
- The link between a room and its name
- Where the newer version keeps the marks of a dimension

## Sources

- <https://discmaster.textfiles.com/browse/12771>
- File list of [3D Home Architect Deluxe 3.0](https://archive.org/details/3D-Home-Architect-Deluxe-30)
- [3D Home Architect](https://archive.org/details/3D_Home_Architect) (1994)
- [Wikipedia: 3D Home Architect](https://en.wikipedia.org/wiki/3D_Home_Architect): Advanced Relational Technology
