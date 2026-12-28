---
id: architrion-library
name: "Architrion library"
also_known_as: ["Mac Architrion library", "BibA", "BACC", "BHUI"]
kinds: ["vector", "3D model or scene"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Gimeor"]
first_released: "<=1985"
date_basis: "sourced limit: a French magazine shows the program for the Apple II in November 1985; the date of the Macintosh version was not found"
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

# Architrion library

Furniture, flat symbols, doors and windows for Architrion, a Macintosh program for designing buildings in 3D. The items are kept as resources in a file. A door or window has three drawings: from the front, from above, and cut through from the side.

## How to recognise it

A Macintosh file without a data part. Its resource part holds resources of the type `BibA` (3D objects), `BACC` (flat symbols) or `BHUI` (doors and windows). The name of the resource is the name of the item, often with its size in feet and inches.

## Versions and variants

- **Apple II**: shown in a French magazine in November 1985
- **Mac Architrion**: the samples come from version 4.21E
- **Architrion II**: the successor, in colour, was shipping in May 1989

Files of the other versions were not seen.

## What opens it

Only the original program is known. The resources can be taken out with any tool that reads Macintosh resource files.

## Documentation

None found.

## Samples

- `3D Library`, `Accessories` and `Frames` on [Eagles Nest Mac Collection, disc 2](https://discmaster.textfiles.com/browse/21171/), in `CAD & Drafting/MacArchi421E`: 61, 127 and 63 items

## Original software

- Architrion 4.21E in the same folder
- A demo of version 4.0 on [another disc](https://discmaster.textfiles.com/browse/18067/)

## Related formats

- [ArchiCAD library part](archicad-library-part.md): furniture and doors as small programs

## Technical specification

No description was found. This was worked out from the 251 items. All were read to the last byte. The pictures of those looked at are right, and most sizes agree with the names. The program was not run or taken apart. No file with a whole building was found.

Numbers are big-endian i16. In plans x goes right and y up, and z is the height. As a rule 8 units are an inch. Some items are drawn at another scale, such as twice or half the size. For double doors (`dd`) the name gives the width of one door.

### 3D objects, `BibA`

A row of blocks of 42 bytes, up to the end. There are 1,543 in the samples.

| Offset | Meaning |
|---|---|
| 0 | four corners. Each has x, y, the height of its lower end, and the height of its upper end |
| 32 | 10 bytes, probably the material or colour. The last 4 have only 12 different values |

A block is a solid with four upright edges. Each edge has its own two heights, so tops and bottoms can slope, as in the pillows of a bed. That is so in 143 of them. Four blocks have two corners in the same places as the other two. One item is a model of a small building, with its walls made of such blocks.

### Drawing

`BACC` and `BHUI` use the same row of codes, each a u16 with its data:

| Code | Data | Meaning |
|---|---|---|
| 0 | x, y | go to |
| 1 | x, y | line to |
| 0x1000 | x, y, radius, start, end | arc, in degrees, anticlockwise from the right |
| 0x2000 | x, y, probably the angle, two sizes, 30 bytes | text, ending with a 0 byte |
| 0x6000 | 30 bytes | name of a pen or pattern, such as `Standard` or `Patterns` |
| 0x7000 | none | ends a part |
| 0x8001 | u16 number of points n, u16, u16, box, n points | filled polygon. The box is x, y, x, y, but the points are y, x |

The texts are followed by leftovers from memory.

### Flat symbols, `BACC`

| Offset | Meaning |
|---|---|
| 0 | width, height |
| 4 | 30 bytes: a name of its own in some, often in French, and leftovers |
| 34 | the drawing, to the end |

### Doors and windows, `BHUI`

| Offset | Meaning |
|---|---|
| 0 | 30 bytes: a name in some, and leftovers |
| 30 | view from the front: offset, length, width, height |
| 38 | view from above: offset, length, width, depth |
| 46 | cut from the side: offset, length, depth, height |
| 54 | the three drawings, in any order |

In all 63 items the three drawings fill the file exactly. The view from above has the swing of the door as an arc.

## Open questions and notes

- What the program stores for a building
- The last 10 bytes of a block
- The two numbers after the number of points in a polygon. The first is 80 in all six
- Where the scale of an item is kept, if it is

## Sources

- Layout: worked out for this page from the samples on DiscMaster, December 2026
- [Golden, November 1985](https://archive.org/details/golden-20)
- [MacWEEK, 16 May 1989: Architrion II](https://archive.org/details/mac-week-v-3-n-20)
