---
id: varicad-drawing
name: "VariCAD drawing"
also_known_as: []
kinds: ["vector"]
extensions: ["dwb", "bkb"]
mime_types: []
platforms: ["Windows", "Linux"]
developers: ["VariCAD"]
first_released: "~1988"
date_basis: "estimate, with a sourced limit of >=1988"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["variCADDrawing"]
opened_by: "closed program only"
status: researched
needs: ["date", "versions"]
---

# VariCAD drawing

Drawings from VariCAD, a CAD program for mechanical engineering made in the Czech Republic since 1988.

## How to recognise it

TrID knows the files by the bytes `87 01 00` after a first byte that changes with the version.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| | in files from 1995 on | Files start with `32` | the files |
| VariCAD 8 | in files from 1998 on | Files start with `33` | [TrID definitions](https://mark0.net/soft-trid-e.html), the files |
| VariCAD 9.0 to 2005 | in files from 2002 on | Files start with `34`. A scrambled block in some of them | the files |
| VariCAD 2012 | 2012 | Files start with `38` | as above |
| VariCAD 2020 | 2020 | Files start with `4C` | as above |

## What opens it

| Program | What it does |
|---|---|
| VariCAD Viewer (Windows, Linux; free, closed) | the maker's own viewer |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- 200 files on [DiscMaster](https://discmaster.textfiles.com/search?format=variCADDrawing), dated 1995 to 2005. Most are parts that came with the program

## Original software

- [VariCAD 7.0 for Linux](https://archive.org/details/varicad70linux) (2000)

## Related formats

None recorded yet.

## Technical specification

No description of the bytes was found. This was worked out from files that start with `32`, `33` or `34`:

- 573 different drawings and blocks that came with the program or are on DiscMaster. Their 43,000 or so flat objects can be read one after another to the end. Two drawings differ and fail: in one the layers start 74 bytes later than they should, in the other the first object 6 bytes later.
- 40 test drawings with known contents, made in version 9.0 and not public. In all 40 the flat objects and the solids can be read to the end of the file, except for the text that hangs on ready-made parts.

The program's own exports of the test drawings agree. All 387 lines and arcs that DXF has as such are in the same place, and so are the pieces of the hatchings and curves. In STEP, every corner of the solids that aren't cut, joined or rounded lies on the solid that the file describes, except for a spring, which wasn't compared.

Numbers have the low byte first. y points up, angles are in degrees, anticlockwise. Offsets are hexadecimal in the head and decimal elsewhere. Letters in Czech files are in code page 852 or one like it.

### Order of the file

1. `32`, `33` or `34`, then `87 01 00`.
2. In drawings (`.dwb`): the head, with the layers. Blocks (`.bkb`) don't have it. Their first object is at 4, or at 8 in files that start with `34`.
3. The flat objects. A type of 0 ends them, and 18 bytes of 0 stand there.
4. In drawings: a preview, the view and the solids.

### Head

In files that start with `34`, the u32 at 8 is the length of the first part of the head. It is hex 140 or 200. Called L here:

| Offset | Meaning |
|---|---|
| 10 | in files with L = 200: a name (a guess: the holder of the licence) |
| L + 10 | u16 current colour |
| L + 12 | u16 number of layers |
| L + 14 | u16 1 for millimetres, 0 for inches |
| L + 5A | two 4-byte floats: size of the sheet |
| L + DE | the layers |

In files that start with `32` or `33`, the number of layers is the u16 at A, and the layers start at 156.

Each layer has 26 bytes: a name of 20 bytes, then u16 colour, line type and number. The name ends at the first 0, and what follows it is left over from other names.

After the layers come settings such as the extents of the drawing, and then the first object. They take 304 bytes in files that start with `34` and 176 in the others. Two of the older drawings have 304 there too: if the place after 176 bytes holds 0, look after 304.

### Flat objects

| Offset | Meaning |
|---|---|
| 0 | u8 type, and `80` added in a few |
| 1 | u8 0, or `48` for a member of a group |
| 2 | u16 colour, 1 to 9 |
| 4 | u16 line type, 1 to 7 |
| 6 | u16 layer, from 0 |
| 8 | u16 0 |
| 10 | u16 number of short values |
| 12 | u16 number of letters |
| 14 | u16 number of floats |
| 16 | u16 0 |
| 18 | four u16 in files that start with `33` or `34`, see below |
| next | the short values (u16), the letters, then the numbers |

The numbers are 4-byte floats, but 8-byte floats in types 3 and 11, and in type 2 when its second short value is 0.

The four u16 at 18 are 0 in an object that was drawn by hand. In a view made from solids, the third is 1 and the fourth is the number of the view. The first is 1 for lines at the edge of a section.

| Type | Object | Data |
|---|---|---|
| 1 | point | x, y |
| 2 | line of one or more pieces | first short value: number of points. x, y of each |
| 3 | circle or arc | x, y, radius, start and end angle. A circle goes from 0 to 360 |
| 4 | not known, with several lists | |
| 5 | arrow or centre line | first short value: number of points. The points, then two sizes |
| 6 | hatching | points, two for each finished line |
| 7 | text | second short value: number of lines. x, y, height, angle, slant, width, line spacing as a multiple of the height, then x, y of each line. Each line of letters ends with a 0 |
| 8 | dimension | below |
| 11 | end of a group | a name, then points where it is joined to others, and a direction |
| 13 | attribute | its value, the value again, the name of the attribute, and a unit, each with a 0. Numbers as in type 7 |

Colours 1 to 7 are white, red, green, blue, cyan, magenta and yellow in the DXF export. 8 comes out as red and 9 as blue.

**Groups.** Objects with `48` at offset 1 belong to the next object of type 11. For a part from a library, that object has the name of the part. The name is `#S` for a smooth curve, and the object then has the points that were typed. It is `#X` for crossed hatching.

**Letters.** `F8` is the sign for a diameter, `B1` plus-minus and `B0` degree. The older files have `ED` for the diameter.

### Dimensions

The count at 14 is of numbers, and some of them have 8 bytes. The numbers take 4 bytes for each one counted, and 16 more for a length, 24 for a radius or diameter and 64 for an angle. That leaves unused bytes at the end, 12 for a radius or diameter and 48 for an angle. All the dimensions, about 1,800, fit this.

First come 7 floats and x, y of each line of text, as in type 7. A dimension with tolerances has three lines: size, lower and upper. The rest depends on the fifth short value (d is 8 bytes, f is 4):

| Fifth short value | Dimension | Numbers |
|---|---|---|
| 1 | length | first point (2 d), end of its witness line (2 f), second point (2 d), end of its witness line (2 f) |
| 10 | radius or diameter | centre and radius (3 d) |
| 11 | angle | the first line (4 d), the second line (4 f) |

Then come the finished lines and arrows. The short values from the seventh on (for a length) or the sixth on (for the others) name them one by one, up to the last short value:

| Value | Piece | Floats |
|---|---|---|
| 1 | line | 4: both ends |
| 3 | line with one arrow | 4 |
| 5 | line with two arrows | 4 |
| 6, 7, 9 | arc, with or without an arrow | 5: centre, radius, start and end angle |

The last short value, read with a sign, tells the kinds apart: -2 is level, -3 upright, -4 slanted, -5 a radius, -6 a diameter and -7 an angle.

In the drawings of standard parts, the text of a dimension is a name such as `d1`, `l` or `b` and not a number. The program has tables with the sizes of the parts under these names.

### Between the flat objects and the solids

This is for files that start with `34`. After the 18 bytes of 0:

1. **The scrambled block**, only in the test drawings. It starts with u32 820, and 820 more bytes follow. In all other files the preview starts here, with `20 00 20 00`. A reader can skip the block by its length. It was left alone, and nothing in it is needed.
2. **The preview.** 18 bytes, of which the last four are the length of the picture, then the picture.
3. **The view and the list of flat views.** 1,416 bytes, and 268 more for each flat view that was made from the solids. Drawings with linked copies have more here, and what it means wasn't worked out. So search for the first solid: a small u32, a u32 colour, and 128 bytes from its start a matrix whose rows have length 1.
4. **The solids.** 128 bytes of 0 end them.

### Solids

A solid has 32 numbers (u32), then 22 floats of 8 bytes.

| Number, from 0 | Meaning |
|---|---|
| 0 | shape, below |
| 1 | colour |
| 5 | lines and arcs of the outline |
| 10 | number of outlines |
| 13 | number of links to other solids |
| 14 | 1 if it is itself cut out of another or joined to it |
| 18 | how many sets of linked copies it is in |
| 23 | ready-made solid, below |
| 24 | how many typed sizes it has |
| 28 | flags, below |

| Shape | |
|---|---|
| 1 | outline turned all the way: cylinders, cones, pipes, holes |
| 2 | outline moved along z |
| 3 | outline turned part of the way |
| 4 | outline drawn towards a similar one: pyramids |
| 5 | rectangle to circle |
| 6 | spring |
| 64 | rounded edge |
| 65 | bevelled edge |

| Float, from 0 | Meaning |
|---|---|
| 0 to 8 | matrix. The first three numbers give x in the drawing from x, y, z of the solid, and so on |
| 9 to 11 | place |
| 12, 13 | the point of the outline that goes to 0, 0 of the solid |
| 14, 15 | a second point of the outline, which gives the direction of x. Turned solids turn about x |
| 16 | height, angle of a part turn, or radius of a rounded edge |
| 20 | angle of a spring. Its pitch and radius are 17 and 21, or the other way round |

After the floats:

1. u32 number of each set of linked copies (number 18)
2. the typed sizes (number 24), 8-byte floats. They are 0 in linked copies, so take the outline and not the sizes
3. u32 number of the solid, u32 number of its tree, u32 number of the solid at the foot of the tree. The last two are 0 for a solid without links
4. 12 bytes for each link: u32 flags, u32 number of the other solid, u32 1 for a rounded or bevelled edge
5. u32 number of outlines, and for each one: u32 1 if closed, u32 number of lines, u32 number of the first line, and a u32 for each line
6. the lines. A line has u32 2, u32 its number, u16 number of points, and x, y of each. An arc has u32 3, u32 its number, x, y, radius, start and end angle. All in 8-byte floats

**Links.** The flag 1 is for joined, and 0 in its place for cut. The flag 64 means that the other solid is the tool, and a link without it goes from the tool back to the solid that it changes. So the links make a tree. They are also right in nested trees: in the 785 solids of the `34` files that were read, each link has its answer. The flag 4 was seen in one ball bearing, for balls that are kept with a ring without being joined to it.

**Rounded and bevelled edges** have the end point of the edge after the links, and then a body with flat faces, with corners and normals, which does the cutting. Its length wasn't worked out, so search for the next solid.

**The finished faces aren't in the file.** All solids are there in full, also the ones that only cut.

**Ready-made solids:**

| Number 23 | Solid | Typed sizes |
|---|---|---|
| 0 | none, made from an outline | |
| 1 | box | z, x, y |
| 3 | pipe elbow | angle, two diameters, distance |
| 4 | pyramid | z, x, y, x and y at the other end, and where that end is |
| 5, 12, 16 | not known | |
| 6 | pipe | length, two diameters |
| 7 | conical pipe | length, three diameters |
| 10 | milled pocket | z, x, y |
| 11 | cone | height, two diameters |
| 13 | groove | depth, distance to the surface, length, width |
| 18 | cylinder | diameter, length, then bevels and roundings |
| 19 | hole | diameter, depth, distance to the surface, bevel, depth and diameter of the recess, and 0.1 for a plain hole, 1.1 with a bevel, 2.1 with a recess |
| 20 | solid elbow | angle, diameter, distance |

A hole or a groove starts outside the solid, by the distance to the surface.

**Parts from the program's lists are stored in up to three versions:** a plain one, one with details such as bevels, and one that is only the space that the part takes up. Only one should be drawn. Number 28 says which is which: 2 for a part of this kind, 4 plain, 8 with details, 16 with details and loose balls, 32 space taken up, and 1024 for the version that is shown. The version with 1024 is the one in the STEP files of a bolt and a bearing, the only two that could be compared. The meaning of 4, 8, 16 and 32 is from the shapes. In a section, 128 and 256 are on the solid that cuts and 512 on what is cut.

**Older files.** One 3D drawing that starts with `32` was studied, a small table with bolt holes. The 32 numbers and the floats are the same. The outlines are not with the solids there. The part starts with 24 bytes, u32 highest number of a line or arc, u32 next number for a solid, u32 8, and then the view. The lines and arcs come next, as in the flat part, with a u32 number after the first 18 bytes. After its floats a solid has its number, 16 bytes for each link, and the number of lines and of its first line.

## Open questions and notes

- Not worked out: type 4 (seen in symbol tables), links to other files (assemblies), the names and values that hang on ready-made parts, and most of the numbers in front of a solid that aren't in the table.
- In drawings, blocks are placed as groups of ordinary objects. Whether a block can also be placed by its name wasn't seen.
- The meaning of the solids' numbers rests on version 9.0. In the 3D drawings that came with the program, the shapes and links were read, but there was nothing to compare them with.
- The scrambled block was left alone.
- The date is a limit: work on the program began in 1988. When it first used this file format was not found.

## Sources

- Date: no source
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (VariCAD Drawing (generic))
- <https://archive.org/details/varicad70linux>
- [Wikipedia: VariCAD](https://en.wikipedia.org/wiki/VariCAD)
