---
id: floorplan-plus-3d-drawing
name: "FloorPlan Plus/3D drawing"
also_known_as: ["FloorPlan Plus 3D"]
kinds: ["vector", "3D model or scene"]
extensions: ["fp3"]
mime_types: []
platforms: ["Windows"]
developers: ["Computer Easy", "IMSI"]
first_released: "1993"
date_basis: "file dates of the samples, from October 1993"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["floorPlanPlus3DDrawing"]
opened_by: "original software"
status: researched
needs: ["date", "original software"]
---

# FloorPlan Plus/3D drawing

House plans from FloorPlan Plus 3D for Windows, first by Computer Easy and later sold by IMSI. A plan is made of walls, doors, windows, stairs and furniture with sizes in inches, on up to 20 levels, and the program makes a 3D view from it.

## How to recognise it

Begins with `FloorPlan Plus/3D Drawing File` and a zero. The extension is `.fp3`. The program's `BACKUP.TMP` is the same format.

## Versions and variants

All samples have 101 as the number at offset 50, probably the version. Disks of the program are marked 3.2.

## What opens it

No open reader was found, and nothing that says whether the program still runs on a current system.

| Program | What it does |
|---|---|
| FloorPlan Plus 3D for Windows (closed) | the original program |

## Documentation

None found.

## Samples

- 36 files on [DiscMaster](https://discmaster.textfiles.com/search?format=floorPlanPlus3DDrawing), most of them examples of the program

## Original software

- On [several discs at DiscMaster](https://discmaster.textfiles.com/search?format=floorPlanPlus3DDrawing), beside the samples
- The flat programs before it: [FloorPlan Plus for Windows](https://archive.org/details/floorplan-plus-for-windows-1992) (1992, Computer Easy) and [FloorPlan Plus 2](https://archive.org/details/FloorPlan-Plus2) (1995, IMSI). Their files end in `.fpw` and `.fp2`

## Related formats

- `.3d` files hold the 3D models that doors, windows and furniture point to. They weren't looked at

## Technical specification

No description was found. This was worked out from 16 samples. All of them read to the last byte, every one of the 250 doors and windows points to a wall of its level and lies within its length, and the pictures look right. The program was not run or taken apart.

Numbers are little-endian. Lengths are f32 in inches, and angles are f32 in radians. Names have 42 bytes and end with a zero; whatever comes after the zero is left over.

| Offset | Content |
|---|---|
| 0 | `FloorPlan Plus/3D Drawing File`, 0 |
| 50 | u16, 101 |
| 52 | 20 levels of 37 bytes: a byte, f32 height of the level (96 as a rule), name of 32 bytes such as `First Level` |
| 792 | tables of the ready-made kinds of wall, window, door, floor, railing and stairs, always the same size. Not worked out |
| 31599 | 20 lists of objects, one for each level. Each ends with a zero byte |
| end | `FF` |

An object is a byte for its kind and then its data. The offsets below count from that byte.

| Kind | Object | Size |
|---|---|---|
| `01` | wall | 213 |
| `02`, `03` | door, window | 623, then pieces |
| `04` | floor, slab or deck | 139, then an outline |
| `05` | furniture | 338, then pieces |
| `06` | railing | 151, then an outline |
| `07` | straight stairs | 313 |
| `08` | turning stairs | 333 |
| `0A` | covering, such as a carpet | 130, then an outline |
| `0B` | outline | see below |
| `0C` | text | 313 |
| `0D` | dimension | 30 |

### Outline

| Offset | Type | Meaning |
|---|---|---|
| 0 | byte | the kind: `0B`, or the kind of the object it belongs to |
| 1 | u32 | number of the object, 0 for a piece |
| 5 | 3 bytes | look; the first is probably the colour |
| 8 | byte | 1 when closed |
| 9 | u16 | number of points |
| 11 | 8 bytes | not known |
| 19 | | the points, f32 x and y |

### Wall

| Offset | Type | Meaning |
|---|---|---|
| 1 | u32 | number |
| 9 | f32 | thickness |
| 14 | f32 | height |
| 22, 64, 106 | names | kind of wall, code, group |
| 148 | 2 × u32 | numbers of the walls it joins at its start and end, 0 for none |
| 156 | 2 points | start and end |
| 172 | 4 points | start and end of one side, then of the other, with the mitres |
| 204 | f32 | length |
| 209 | f32 | angle |

### Door and window

They have no place of their own, only a wall and a distance along it.

| Offset | Type | Meaning |
|---|---|---|
| 1 | u32 | number |
| 5 | f32 | distance from the start of the wall |
| 9 | u32 | number of the wall |
| 14 | name | |
| 60, 64 | f32 | width and height |
| 68 | f32 | height above the floor, for windows |
| 121, 163 | names | code, group |
| 205 | text | file name of the 3D model |
| 290 | u32 | number of pieces |

Each piece is an outline or a text. Its points count from the place on the wall, with x along the wall.

### Furniture

| Offset | Type | Meaning |
|---|---|---|
| 1 | u32 | number |
| 5 | u16 | number of pieces |
| 7 | 3 points | one corner, the end of its width, the end of its depth |
| 35 | 3 × f32 | width, depth, height |
| 47 | f32 | height above the floor |
| 52, 94, 136 | names | name, code, group |
| 258 | text | file name of the 3D model |

The pieces have their points in the drawing, already turned. In a third of the cases the three corners don't agree with the width and depth, perhaps because the object was changed later.

### The others

- **Floor:** f32 thickness at 5 and height at 9, name at 13
- **Railing:** f32 height at 1, name at 25
- **Straight stairs:** name at 2, f32 width, height and length at 128
- **Turning stairs:** name at 2, f32 height at 136. The rest isn't sure
- **Text:** u32 number at 1, text at 5, f32 size at 296, x and y at 301, angle at 309
- **Dimension:** two points at 2, f32 distance of its line at 26

## Open questions and notes

- Where stairs stand, and how turning stairs turn
- The tables between 792 and 31599
- The order of the levels is taken from their position in the file

## Sources

- <https://discmaster.textfiles.com/search?format=floorPlanPlus3DDrawing>
- [dexvert](https://github.com/Sembiance/dexvert), which names the format `floorPlanPlus3DDrawing`
- Makers: [Home improvement](https://archive.org/details/homeimprovementt0000neib) (1995) names Computer Easy, and [a later book on building](https://archive.org/details/constructioncomp0000feld) names IMSI
- File lists of [FloorPlan Plus for Windows](https://archive.org/details/floorplan-plus-for-windows-1992) and [FloorPlan Plus 2](https://archive.org/details/FloorPlan-Plus2)
