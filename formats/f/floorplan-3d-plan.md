---
id: floorplan-3d-plan
name: "FloorPlan 3D plan"
also_known_as: ["FloorPlan 3D design"]
kinds: ["vector", "3D model or scene"]
extensions: ["bmf"]
mime_types: []
platforms: ["Windows"]
developers: ["IMSI"]
first_released: "<=2001"
date_basis: "sourced limit: the disc of version 6"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification"]
---

# FloorPlan 3D plan

House plans from FloorPlan 3D, a home design program for Windows sold by IMSI. Walls, rooms, doors, windows, roofs and furniture are objects that point to each other, and the program makes 3D views of them.

## How to recognise it

The file begins with a u32 of 3, 5 or 8. With 8, a text follows at offset 4, such as `FloorPlan3D (cr: "7.0.289"; mod: "7.0.289")`. The older ones have no text at the start, but the name of a storey, `Ground floor` as a rule, stands in all samples. The extension is `.bmf`.

## Versions and variants

| First number | Seen in | What changed |
|---|---|---|
| 3 | 22 plans that come with version 6 | no saved views in the head |
| 5 | 19 plans that come with version 6 | saved views with a picture in the head; rooms have an area and a name |
| 8 | plans made in version 7.0.289 | the text with the versions; everything after the views is packed, unless that is switched off |

The objects are laid out in nearly the same way in all three, so one reader can open them. Paths in the files with 3 and 5 name version 5 of the program as well.

## What opens it

No open reader was found, and nothing that says whether the program still runs on a current system.

| Program | What it does |
|---|---|
| FloorPlan 3D for Windows (closed) | the original program |

## Documentation

None found.

## Samples

- 41 plans, with 3 and 5, in `Data.Cab` on the disc of [FloorPlan 3D Home Design 6.0](https://discmaster.textfiles.com/browse/12151/), from 2001

## Original software

- FloorPlan 3D Home Design 6.0 is on [archive.org](https://archive.org/details/Floor_Plan_3D_Home_Design_v6.0_Windows_2001)
- [FloorPlan 3D 11](https://archive.org/details/fp11_20260809) (2006), Windows. Not opened for this page

## Related formats

- [FloorPlan Plus/3D drawing](floorplan-plus-3d-drawing.md): an older program with a similar name and another layout

## Technical specification

This was worked out from the 41 samples and 74 plans that were made in version 7 for this page, many of them differing from another in one thing. The program was not taken apart. All 1,217 walls and all 183 meshes that were found in the 115 plans can be read from their first to their last byte. One more plan, with a slab on the second floor, was read later and isn't in the counts.

Numbers are little-endian. Lengths are f64 in millimetres, whatever unit the program shows. Walls and roofs have their angles in radians, everything else in degrees. A name is a u32 length and its letters. A pointer to an object is its number and its kind, 8 bytes; an empty one is a u32 of 0 and nothing else.

### Head

| Files | Part | Meaning |
|---|---|---|
| all | u32 | 3, 5 or 8 |
| 8 | name | the versions that made and last changed the plan |
| 8 | u32 | 1 if the body is packed, 0 if not |
| 5 and 8 | u32 | number of saved views |
| 5 and 8 | | the views: u32 1, name, five u32 (0 for a plan or 1, 6, 64, 64, 8), u32 size, and a small picture as a BMP |

The body follows at once. If it is packed, it is one zlib stream up to the end of the file. Places in the body are counted as if it weren't packed: a place is the length of the head plus the position in the unpacked body.

### Objects

Every object begins with a u32 number and its kind, two u16. How a reader finds the end depends on the file:

- With 3 and 5, and in files with 8 that aren't packed, a u32 after the kind has the place where the next object begins.
- In a packed body there is no such u32. The last four bytes of the object hold their own place instead. So a u32 that is equal to its own place is an end.

An object can hold others. The things on a storey stand inside the storey, and its end comes after theirs.

After this most objects have a u32 with a version for their own layout, then u32 1, 0, 0, and in files with 8 one more u32. For a wall that version is 6 in the older files and 7 in the new ones.

Where this page counts bytes back from the end of an object, the last four bytes of a packed one, with its own place, don't count.

| Kind | Object |
|---|---|
| 7, 0 | storey |
| 25, 0 | text |
| 6, 0 | furniture, put down |
| 65535, 73 and 19, 9 | types of furniture |
| 1, 1 | type of wall |
| 5, 1; 6, 1 and 7, 1 | type of slab, balcony and deck |
| 2, 1 and 3, 1 | wall, and a part of a wall. Also the edges of a slab, balcony or deck |
| 4, 1 | node, where walls meet |
| 1, 4 and 3, 4 | type of column, column |
| 1, 6; 2, 6 and 3, 6 | type of roof, roof, one face of it |
| 2, 8 and 1, 8 | type of straight stairs, stairs |
| 4, 8 and 3, 8 | the same for round stairs |
| 1, 10 and 3, 10 | type of cabinet, cabinet |
| 12, 0 | door or window in a wall |
| 9, 13 and 11, 13 | type of lamp, lamp |
| 1, 17 and 2, 17 | type of railing, railing |
| x, 18 | types of window; x is the sort |
| 1, 19 | type of door |
| 15, 83 | type of entry door |
| 1, 20 | room, or the outline of a slab |
| 2, 20 | floor or ceiling of a room |
| 4, 20; 6, 20 and 10, 20 | the inside of a slab, balcony and deck |
| 1, 32 and 2, 32 | type of fence, fence |

Types have their name at the start. Only the types used in a plan are in it, and a few that weren't.

### Storey

Number and kind, u32 1, 1, 0, a name, and four f64: the level of its floor and three heights, 2438.4, 2032 and 2438.4 as a rule. The three are, in this order, the **height of the walls**, the height for the tops of doors and windows, and the **height of the ceiling**. Each was changed alone in version 7. The order is the same with 5: in the one plan where the numbers differ, 2438.4, 304.8 and 304.8, the ceilings are 304.8 above the floor. With 3 all samples have equal heights for walls and ceiling.

The wall height is only for new walls. One that is already drawn keeps its own, so take a wall's height from the wall. The level is typed by the user and isn't worked out from the storey below. **The corners of walls and rooms have a z of 0 upstairs too**, in all plans that were read. Their height has to come from the storey, or from the bottom and top of the wall's parts, which are counted from the ground floor. `Site Location`, of kind 26, 0, holds what belongs to the lot.

### Wall

| Type | Meaning |
|---|---|
| | the start of an object, as above |
| 2 bytes | not known |
| u32, surfaces | number of surfaces, and the surfaces |
| 20 bytes | not known |
| pointer | type of the wall |
| 3 f64 | x, y, z of the start |
| f64 | angle in radians |
| f64 | 0 |
| u32 | not known |
| pointer | the first part |
| | the parts, one after the other |
| u32, pointers | number of doors and windows, and a pointer to each |
| | the doors and windows, whole |
| u32 | not known |

A type ends with two f64, the places of the two faces beside the line of the wall. They are -101.6 and 101.6 in `8" Wall`, and fit the name in all 141 types that have a size in it.

**The edges of slabs, balconies and decks are stored as walls too**, with a height of 2438.4 that means nothing. Only the kind of their type tells them apart, so check that it is 1, 1 before drawing a wall.

A wall is cut into parts where others meet it. A part has:

| Type | Meaning |
|---|---|
| u32 | 7, 9 or 10 in files with 3, 5 and 8 |
| 0, 40 or 48 bytes | not known |
| 4 f64 | sizes of the baseboard and the like |
| u32, surfaces | surfaces of its own |
| 2 pointers | the room on its left and the room on its right |
| u8 | 1 if a roof stands on it, and then the recipe, see below |
| 2 pointers | its wall, and the next part or an empty pointer |
| pointer | node at the start |
| pointer, u8 | twice: a neighbouring part, and which end of it |
| 4 f64 | where the part starts along the wall |
| pointer | node at the end |
| pointer, u8 | twice, as above |
| 4 f64 | where the part ends |
| 2 f64 | height of its bottom and its top |
| 24 bytes | not known |

Left and right are as seen from the start of the wall. The four numbers at the ends differ because the faces are cut at a corner. The first two at the start are for the left and the right face, and the first two at the end for the right and the left. Together with the thickness they give the corners of the room in 98 of 100 cases. The other two are often the same and weren't understood.

The top is the floor level plus the wall height of the storey, except where the user changed it. The bottom of a wall upstairs is often lower than its floor, so that it meets the wall below.

A surface has a u32 of 4, 5 or 6 for its layout, 9, 65 or 70 bytes with the texture that weren't worked out, a u32 number, a name in 17 bytes, red, green, blue and a zero byte, and two u32. The names are `Interior`, `Exterior`, `Baseboard`, `Trim`, and later also `Wainscot`, `Chair rail` and `Frieze`. So each side of a wall has a colour of its own.

### Door and window

It stands in the record of its wall, and it goes with the wall.

| Type | Meaning |
|---|---|
| | number, kind 12, 0 and the next place, as above |
| u32 | 5, or 6 in files with 8, where 2 more bytes follow |
| u32 | how far it stands open, in percent |
| 2 bytes | 1, 0 |
| pointer | its type |
| f64 | distance along the wall |
| f64 | distance across, from the line of the wall |
| f64 | height of its bottom, counted from the ground floor and not from its own storey |
| f64 | 0 or 180 degrees |
| pointer | the wall |

Then come surfaces, such as `Frame`, `Sash` and `Glass`.

The distance along the wall is that of one edge. At 0 degrees the opening goes on from there, and at 180 it goes back. **For a door it is the outer edge of the frame**, so the middle is the distance, the width of the frame and half the width of the door. For a window the frame is part of its width. An entry door has the distance of its middle.

The width of the frame is in the type and isn't always the same: 38.1 in 429 doors, and 40, 38 or 25.4 in 22. Eight of the plans made for this page have a door or window put at the same place. With the number from the type, the middle is 1493.77 in all of them, also in the one that was turned. In all plans, none of 576 pairs in the same wall overlap when they are read like this.

A door's type has these f64, counted back from its end:

| Bytes before the end | Meaning |
|---|---|
| 272 | width |
| 264 | height |
| 256 | depth of the frame |
| 248 | width of the frame |

The width and height of most windows begin 104 bytes before the end, with 116, 108 and 88 for the kinds 2, 8 and 9. The side of the hinge is in the type as well: the byte 296 before the end is 0 for a left swing and 1 for a right one, in all 82 types with a swing in their name.

### Room

| Files | Type | Meaning |
|---|---|---|
| all | | the start of an object |
| all | u8 | not known |
| 3 | u32 | 0 |
| 8 | u32, u32, u32s | a room that it belongs to, and a list of rooms; seen between `[Outside]` and the others |
| 5 and 8 | f64 | area in square millimetres, or 0 |
| 5 and 8 | name | `Room(3)`, `Kitchen` or `[Outside]` |
| 5 and 8 | 12 bytes | 0 |
| all | u32, pointers | number of walls, and a pointer to the part of each |
| all | u32, points | number of corners, and x, y, z of each |
| all | u32 | 4 in most rooms |
| all | 2 points | two corners of the box around it |
| all | pointer | its surfaces, for floor and ceiling |

The outline runs along the faces of the walls. The program makes rooms by itself when walls close. A text with the name and the area, such as `340.89 sq.ft`, can stand in it as an object of its own.

Checks: the area is that of the outline in all 180 rooms that have one. All 3,215 parts that the rooms name exist. Where a part names a room of this kind on its left, the room lies on that side in 1,072 of 1,084 cases, and on the right in 773 of 776.

### Floor, ceiling and slab

A room has two objects of kind 2, 20, one for its floor and one for its ceiling. Each has an f64 with its level, counted from the ground floor and not from its own storey, then u32 1 for a floor or 2 for a ceiling, u32 number of surfaces, and the surfaces. The f64 is 30 bytes after the start of the object with 3, 62 with 5 and 70 in a packed body with 8. All 480 floors are at the level of their storey, and all 480 ceilings at that level plus the ceiling height.

A slab consists of

- a type of kind 5, 1, with its thickness as an f64 193 bytes after the start of the object in a packed body
- one wall of that type for each edge
- a room without a name, with the outline
- in place of the floor, an object of kind 4, 20, see below

| Type | Meaning |
|---|---|
| | number and kind |
| 2 u32 | 2, 7 |
| f64 | level of the storey the slab stands on |
| name | the slab's type |
| 46 bytes | not known |
| f64 | **level of the slab's top**, counted from the ground floor |
| u32, u32, surfaces | 1, number of surfaces, and the surfaces |

A slab stands on its floor, so its top is the level of the storey plus the thickness. The same slab of 304.8 has 304.8 there on the ground floor, and 3048 on a storey at 2743.2. One of 250 on the ground floor has 250. The thickness itself is only in the type.

A balcony and a deck are built in the same way, with the kinds 6, 20 and 10, 20. A balcony has a u32 of 3 before the 2 and 7, and a deck has 6 and 3. The level of the top is in the same place, 46 bytes after the name: 304.8 for the balcony seen and 660.4 for the deck, both on the ground floor. The same numbers stand in their types, 727 and 1,953 bytes after the start. No balcony or deck upstairs was seen. Their railings and stairs follow in the same object and weren't worked out.

### Roof

**A roof is in the file twice, as a recipe and as finished faces.** The recipe is in the parts of the walls:

| Files | Fields |
|---|---|
| 3 and 5 | u32 1, f64 overhang, f64 slope |
| 8 | u32 4, u32 number of sections, and for each: u32 1, f64 slope, f64 overhang, f64 height at which it ends, or 0 |

The slope is in radians, 0.4636 for 6 in 12. A gable end has a slope of 90 degrees. Two sections make a roof with a break in it.

A face, of kind 3, 6, has a u32 number of corners and x, y, z of each. The corners begin 37 bytes after the start of the object in a packed body with 8, and 86 after it in files with 3 and 5. Pointers follow, to the roof and to the wall's part with 8, and to the type and the roof in the others. All 138 faces that were read are flat, and each has a slope that stands in one of the walls.

### Things put down

Columns, stairs, railings, fences, cabinets and lamps have the same start. After the version and its u32s come 10 bytes, or 14 with 8, then f64 angle in degrees, x, y, z, and a pointer to the type. This holds for all 578 that were found, and the type is there each time.

Stairs keep only their sizes: a run of f64 has the run, the rise, the depth of a step, its height, the depth again and the width. An L is two flights.

Furniture is put down in the same way, with a type of kind 65535, 73, or 19, 9 in version 7 for some of the maker's own. The x and y are the middle of the piece. In version 7 a box at 1000, 500 was drawn with its middle on that point of the grid. In the maker's plans, 55 of 80 pieces beside a wall have their back on its face when they are read like this.

### Mesh

The type of a piece of furniture has its shape, so a plan can be drawn without the program's library. The shape is a mesh that came from a `.3ds` file. A box with 8 points was made for this page, and all 183 meshes in the plans follow the same rule.

| Files | Type | Meaning |
|---|---|---|
| all | f32 | millimetres for each unit of the mesh: 25.4 in 179, 1 in the box and three others |
| all | 3 f32 | scale in x, y and z, already in millimetres for each unit |
| all | name | path of the `.3ds` file |
| all | u32 | number of materials |
| all | | the materials: name, 14 bytes, three colours of 3 bytes, 4 bytes |
| all | u32 | number of meshes, 1 in all |
| 8 | u32 | 2 |
| all | name | `Mesh3d` |
| all | u32, u16 | number of points, number of faces |
| all | 3 f32 each | the points |
| all | u32, u32 | number of texture points, and three times the number of faces; or 0, 0 |
| all | 2 bytes each | the texture points |
| all | u16 each | a texture point for each corner of each face |
| all | 5 u16 each | the faces: three points, a number that comes from the `.3ds`, and the material |
| all | 12 f32 | a matrix, 1 0 0, 0 1 0, 0 0 1, 0 0 0 in all |
| all | u32 | 0 |

Points and materials are counted from 0. The box has its points in the same order as its `.3ds` file, but moved, so that the middle is at 0 in x and y and the bottom at 0 in z. The maker's meshes are placed like that too. A stored path can hold names of folders from the user's computer.

By the notes from the program, a lamp has its watts, lumens and colour.

### Dimensions

Dimensions aren't objects. Switching them on in version 7 only adds 188 bytes to the part before the first object, and the sizes it shows aren't in the file. The program works them out from the walls.

### Cameras

A camera has nine f64 in a row: x, y, z of the eye, the direction in which it looks, and the direction that is up, both of length 1. Three f64 of degrees follow: the tilt, where 90 is level, 0, and the turn. The tilt and the turn give the direction in all 1,406 cameras, in files of all three kinds. 164 bytes after the start is an f64 that is 60 in most, and 39 to 79 in others, probably the angle of view. The name comes 8 bytes later. A plan keeps the last viewpoints too, so the same camera can be there many times.

No path for walking through the house was found.

## Open questions and notes

- Textures, terrain, the lot, driveways, the railings and stairs of balconies and decks, and the settings for dimensions
- Skylights and dormers, which have kinds in family 6 and 70
- The numbers marked as not known above
- The records have bytes that the program never filled in, so two plans with the same contents can differ in a thousand places

## Sources

- Layout: worked out for this page from the samples on DiscMaster and from plans made in FloorPlan 3D 7.0.289, December 2026
- [FloorPlan 3D 6.0](https://archive.org/details/Floor_Plan_3D_Home_Design_v6.0_Windows_2001), for the date
- [FloorPlan 3D 11](https://archive.org/details/fp11_20260809)
