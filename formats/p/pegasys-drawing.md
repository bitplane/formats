---
id: pegasys-drawing
name: "PEGASYS drawing"
also_known_as: []
kinds: ["vector"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["IGC Technology"]
first_released: "1987"
date_basis: "sourced: a magazine of 1988 says that the Macintosh version came out in the fall of 1987"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["samples", "versions"]
---

# PEGASYS drawing

Drawings from PEGASYS, a CAD program for the Macintosh. The one that was found is spread over three files: a list of the objects, their shapes, and the groups.

## How to recognise it

The three files are called `CtFile`, `GmFile` and `LkFile`. None of them has a signature. The length of `CtFile` is a multiple of 52.

## Versions and variants

PEGASYS I was flat only. PEGASYS Expert and PEGASYS II also had 3D. The sample lies next to PEGASYS I, whose file is dated December 1987. It is not known whether the program always kept drawings as these three files, or whether they are its working files.

## What opens it

Only the original program is known.

## Documentation

None found for the format. The [read-me of the PEGASYS II demo](https://discmaster.textfiles.com/browse/8166/Educorp2Compilation.sit/educorp2/Demos/PEGASYS%20II%20Demo) describes the products.
- [Verbum 2.3, 1988](https://archive.org/details/verbum203unse): PEGASYS stands for Professional Engineering Graphics Application System. It had run on Apollo workstations and Unix since 1983 and was written anew for the Macintosh. Flat and solid shapes are kept in the same file, and there were translators to IGES, IGDS and DXF
- [MacWEEK, volume 3, number 19, 1989](https://archive.org/details/mac-week-v-3-n-19), a review. It gives early 1988 for the Macintosh version
- [Program guide of the Macworld Expo in Boston, August 1988](https://archive.org/details/1988-08-macworld-boston-program-guide): the three versions compared

## Samples

- [Eagles Nest Mac Collection, disc 2](https://discmaster.textfiles.com/browse/21171/), in `CAD & Drafting/Pegasus`

## Original software

- PEGASYS I in the same folder
- PEGASYS II Demo on [Educorp 2](https://discmaster.textfiles.com/browse/8166/)

## Related formats

None known.

## Technical specification

No description was found. This was worked out from the one drawing, a steam locomotive seen from the side, with 632 objects, 96 of them deleted. The picture looks right. The program was not run or taken apart.

Numbers are big-endian, and reals are 4-byte IEEE floats. Coordinates are 32-bit whole numbers with y going up. The unit is not known.

### CtFile

One record of 52 bytes for each object:

| Offset | Type | Meaning |
|---|---|---|
| 0 | 3 i32 | x, y and z of its origin. z is 0 in the sample |
| 12 | 4 i32 | the box around it: left, bottom, right, top, before it is scaled and turned |
| 28 | i32 | where its shape is in `GmFile` |
| 32 | i32 | where its scale and turn is in `GmFile`, or 0 |
| 36 | 8 bytes | 0 |
| 44 | u32 | flags, with the kind in the low byte. 0xE6xx or 0xE7xx for objects in use, less than 0x100 for deleted ones |
| 48 | u16 | not worked out |
| 50 | u16 | 0x4044 |

### GmFile

A list of 32-bit words. Places in it are counted in words, from 1. Each entry begins with a word that holds the kind times 256 plus the number of words after it. If the number does not fit in 8 bits, the rest of it is not worked out. No object in use needs that here.

The first word after that belongs to the look of the object and is not worked out. Then, by kind:

| Kind | Object | Words |
|---|---|---|
| 1 | lines | groups of a word with flags and up to 16 points x, y |
| 2 | not sure | |
| 4 | rectangle | width, height and 0 |
| 5 | arc or circle | radius, sweep and start angle. A sweep of 0 is a full circle |
| 6 | probably an ellipse | two radii and three more |
| 7 | lines with rounded corners | x, y and radius for each corner, and x, y for the last point |
| 8 | probably a regular polygon | radius, number of corners and angle |
| 12 | scale and turn | scale in x, scale in y, sine and cosine |

Points are relative to the origin of the object, and the origin is the first point of kinds 1 and 7. In the flags of kind 1 the lowest bit is for the first point: 1 draws a line to it, 0 moves there without drawing.

Angles are in radians, anticlockwise from the right. The sweep has a sign. Scale comes before the turn, both about the origin. A scale of -1 mirrors.

With these rules the box of every object in use matches its shape, for all lines, arcs that are not full circles and rounded lines.

### LkFile

Groups, one after the other. Each has a header of 24 bytes, of which the second i32 is the number of members, and then 20 bytes for each member: where its shape is in `GmFile`, x and y relative to the origin, 0, and its flags. The members overlap the end of the header by 4 bytes, so a group takes 20 + 20 × members bytes. The first three groups were read this way. What follows them was not worked out.

## Open questions and notes

- Pens, layers and line styles
- Texts and dimensions, of which there are none in the sample
- 3D

## Sources

- Layout: worked out for this page from the sample on DiscMaster, December 2026
- Company and products: read-me of the PEGASYS II demo
- Date: [Verbum 2.3, 1988](https://archive.org/details/verbum203unse)
- [MacWEEK, volume 3, number 19, 1989](https://archive.org/details/mac-week-v-3-n-19)
- [Program guide of the Macworld Expo in Boston, August 1988](https://archive.org/details/1988-08-macworld-boston-program-guide)
