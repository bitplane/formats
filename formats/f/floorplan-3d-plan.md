---
id: floorplan-3d-plan
name: "FloorPlan 3D plan"
also_known_as: ["FloorPlan 3D design"]
kinds: ["vector", "3D model or scene"]
extensions: ["bmf"]
mime_types: []
platforms: ["Windows"]
developers: ["IMSI"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "specification", "versions"]
---

# FloorPlan 3D plan

House plans from FloorPlan 3D, a home design program for Windows sold by IMSI. Walls, rooms, doors, windows, roofs and furniture are objects that point to each other, and the program makes 3D views of them.

## How to recognise it

There is no text at the start. The file begins with a u32 of 3 or 5. The name of a storey, `Ground floor` as a rule, stands in all samples. The extension is `.bmf`.

## Versions and variants

The first number is 3 in 22 samples and 5 in 19. All come with version 6 of the program, and paths in them name version 5 as well. Rooms were found only in the files with 5.

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| FloorPlan 3D for Windows (closed) | the original program |

## Documentation

None found.

## Samples

- 41 plans in `Data.Cab` on the disc of [FloorPlan 3D Home Design 6.0](https://discmaster.textfiles.com/browse/12151/), from 2001

## Original software

- FloorPlan 3D Home Design 6.0 is on [archive.org](https://archive.org/details/Floor_Plan_3D_Home_Design_v6.0_Windows_2001)

## Related formats

- [FloorPlan Plus/3D drawing](floorplan-plus-3d-drawing.md): an older program with a similar name and another layout

## Technical specification

This is only a part of the layout: rooms, corner nodes and what ties them to walls. It was worked out from the 41 samples. The program was not run or taken apart.

Numbers are little-endian. Lengths are f64 in millimetres. A name is a u32 length and its letters.

### Views

In files with 5, a u32 count follows at offset 4, and then the saved views: u32 1, name, five u32 (0 for a plan or 1, 6, 64, 64, 8), u32 size, and a small picture of the view as a BMP. The cameras come later in the file. Their names, such as `Room-5`, are names of views and not of rooms.

### Objects

Most objects begin like this:

| Offset | Type | Meaning |
|---|---|---|
| 0 | u32 | number of the object |
| 4 | u16, u16 | kind |
| 8 | u32 | offset in the file where the next object begins |

So a reader can step over what it doesn't know. The chain is broken in places where other data stands between, and those weren't worked out.

| Kind | Object |
|---|---|
| 2, 1 | wall |
| 4, 1 | node, where walls meet |
| 1, 20 | room |

A pointer to an object is its number and its kind, 8 bytes. Walls are pointed to through a part inside them. It has a number of its own, mostly one more than the wall's, and the kind 3, 1.

### Node

After the 12 bytes come u32 1, u32 count, and for each wall that ends here 9 bytes: a pointer to the wall's part, and a byte that says which end, 0 or 1. All 3,395 ends at the 1,349 nodes point to a wall that names the same node.

### Room

| Offset | Type | Meaning |
|---|---|---|
| 0 | | number, kind and next object, as above |
| 12 | | 17 bytes, not worked out |
| 29 | f64 | area in square millimetres, or 0 |
| 37 | name | `Room(3)`, `Kitchen` or `[Outside]` |
| | 12 bytes | 0 |
| | u32, pointers | number of walls, and a pointer to the part of each |
| | u32, points | number of corners, and x, y, z of each |
| | u32 | 4 in rooms |
| | 2 points | two corners of the box around it, in most rooms |

More data follows, with surfaces for the room. A text object with the name and the area, such as `340.89 sq.ft`, can come after it.

Checks: there are 279 rooms in 19 files, and `[Outside]` as an object of its own in 12. In all 163 rooms that have an area it is that of the outline. The text says the same in 104 of 108 rooms; in the others it is smaller. The rooms name 1,698 wall parts, all exist, and in 1,696 cases the wall names the room too.

### Wall

A wall points to its two nodes and to the rooms beside it. It has a set of surfaces with names: `Interior`, `Exterior`, `Baseboard`, `Trim`, and in files with 5 also `Wainscot`, `Chair rail` and `Frieze`. Each seems to have its own colour or material. No list of layers inside a wall was found.

Neighbouring rooms lie 101.6 mm apart in most cases, sometimes 203.2, so an outline runs along the face of the wall and not along its middle. Where the wall keeps its thickness and its ends wasn't settled.

## Open questions and notes

- Doors, windows, roofs, stairs, furniture, texts and materials weren't worked out
- Whether files with 3 can hold rooms isn't known

## Sources

- Layout: worked out for this page from the samples on DiscMaster, December 2026
