---
id: 3d-editor-acorn-scene
name: "3D Editor scene (Acorn)"
also_known_as: ["3DEditor"]
kinds: ["3D model or scene"]
extensions: []
mime_types: []
platforms: ["Acorn Archimedes", "RISC OS"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "versions"]
---

# 3D Editor scene (Acorn)

Scenes from 3D Editor, a modeller for Acorn computers from 1993 and 1994. A scene has named objects made of flat faces, grids, meshes and lamps, and a table of colours.

## How to recognise it

The file begins with `3DEditor`. On RISC OS it has the file type 050 and no extension. Copies on other systems can have `,050` at the end of the name.

A file of Acorn Draw that the program made has `3DEditor` too, but at offset 12. It begins with `Draw`.

## Versions and variants

All files seen have format 2.04, from program 2.16.

## What opens it

| Program | What it does |
|---|---|
| 3D Editor (RISC OS, closed) | the original program. It writes Acorn Draw files and text for the ray tracers QRT and BAU |

## Documentation

None found.

## Samples

Eight example scenes come with the program.

## Original software

- 3D Editor 2.16, on the CD PD CD 5, on [DiscMaster](https://discmaster.textfiles.com/browse/6363/DATAFILE_PDCD5.iso/utilities/_/3deditor). It may be passed on whole

## Related formats

- [Acorn Draw](../a/acorn-draw.md): the program writes pictures in it, with a fault, see below

## Technical specification

No description was found. This was worked out from 45 scenes made for the purpose in version 2.16, where one thing was changed at a time, and tested on the examples of the program. All of them read to the last byte. For 36 of the scenes the positions of all corners were worked out again, and they are those in the program's own text for BAU, to within one unit.

Numbers are i32 with the low byte first, and there are no fractions. Positions are whole units without a name. Angles are whole degrees, and scales are times 1000. A name ends with a carriage return, and what follows it is left over from something else.

x goes right, y up, and z **away from the viewer**, so the axes are left-handed.

| Part | Bytes |
|---|---|
| header | 64 |
| number of objects | 4 |
| table of objects | 16 each |
| the objects | from the header |
| colours | 60 each |

### Header and objects

| Offset | Content |
|---|---|
| 0 | `3DEditor` |
| 8 | version of the format, 204 |
| 12 | version of the program, 216 |
| 16 | bytes of all objects |
| 20 | bytes of the colours |
| 28 | zoom of the view in percent, or -1 |
| 32, 36 | how far the viewer is turned sideways, and up or down |
| 40 | place of the viewer on their own z axis, such as -7000 |

An entry in the table has the place of the object among the objects, a u8 number of items, and 11 bytes of name. Object 0 is the scene itself, called `Root`. The others show only where an item places them.

An object starts with its size, counting these 4 bytes. It can be 2 more than the items need. The items follow each other:

| Offset | Content |
|---|---|
| 0 | u8 kind |
| 1 | u8 colour, from 0. 255 is none |
| 2 | 2 bytes that can be anything |
| 4 | place x, y, z |
| 16 | turned about x, y and z |
| 28 | scale in x, y and z. Negative is mirrored. In a lamp these are 1, 1, 1 |
| 40 | number of bytes that follow |

| Kind | What | What follows |
|---|---|---|
| 1 | plane | four corners. They needn't be flat, and two can be equal |
| 2 | grid | w and h, then (w + 1) × (h + 1) points, row by row |
| 3 | placed object | its number in the table |
| 4 | lamp | see below |
| 5 | mesh | number of points less 1, number of faces less 1, the points, then four numbers of points for each face, from 0. Two of the examples have 4 more bytes |
| 8 | turned shape | as a grid |
| 9 | extrusion | as a grid |
| 10 | turned shape with two outlines | as a grid |

Grids have w × h faces between neighbouring points. The others are finished points too: the kind only says which tool can change it, and the angle, depth or number of degrees isn't kept.

An item with colour 255 takes the colour of the object that it was placed with.

**Lamp:**

| Offset | Content |
|---|---|
| 0 | u8: 0 parallel light, 1 all round, 2 cone. 32 is added if it only lights things in the box at 24 |
| 1 | u8 red, green, blue in percent |
| 4 | distance at which it gets weaker |
| 8 | radius, for soft shadows |
| 12 | the point it shines at. This is a place in the scene |
| 24 | box: smallest x, y, z, then largest |
| 48 | angle of the cone, times 1000 |

### Working out positions

For a point of an item: multiply by the scale, then turn about x, then y, then z, then add the place.

- about x: y' = y cos + z sin, z' = z cos - y sin
- about y: x' = x cos + z sin, z' = z cos - x sin
- about z: x' = x cos - y sin, y' = x sin + y cos

**For things in placed objects the program doesn't do what others do.** It doesn't turn the object as a whole. It adds the places, adds the three angles and multiplies the scales on the way from the scene to the item, and does the above once with the sums. So something 100 to the right of the middle of its object is still 100 to the right when the object is turned by 90 degrees, and only turns about its own middle. Multiplying matrices gives another picture than the program's.

### Colours

| Offset | Content |
|---|---|
| 0 | name, 20 bytes |
| 20 | u8 red, green, blue in percent |
| 23 | the same for light that goes through |
| 26 | the same for shine |
| 29 | the same for mirroring |
| 32 | refraction, times 1000 |
| 36 | sharpness of the shine, times 1000 |
| 40 | 1 for smooth. Anything else, often a large number, is not smooth |

A deleted colour keeps its record, so that the numbers of the others stay. Only the first letter of its name is a carriage return then. Such a table also has one more record at the end, which is left over from an earlier scene. In the one file made for this, an item still had the number of the deleted colour.

### Its Acorn Draw files

These have a fault. The box around the drawing has its last number 4 bytes too far on, over the kind of the first object. So the number at 36 is 0, and the first path has a wrong kind and gets lost in other programs. To read them, take the first object for a path.

## Open questions and notes

- Older versions of the format
- The program names three more kinds of item, a tube, a Bézier surface and one more extrusion, but has no tool for them

## Sources

- <https://discmaster.textfiles.com/browse/6363/DATAFILE_PDCD5.iso/utilities/_/3deditor>
- Experiments with version 2.16
