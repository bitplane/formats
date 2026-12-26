---
id: minos-drawing
name: "MINOS drawing and cell library"
also_known_as: ["MINOS for Windows", "MINOS cell library"]
kinds: ["3D model or scene", "vector"]
extensions: ["ids", "clb"]
mime_types: []
platforms: ["Windows"]
developers: ["Régis Le Boité"]
first_released: "1997"
date_basis: "sourced limit: the maker's history page, which says when version 2.0 came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: []
---

# MINOS drawing and cell library

Solids, curved patches, lines and flat drawings from MINOS for Windows, a free solid modeller from France. A drawing is an `.ids` file. A `.clb` file is a library of parts, called cells. Both have the same layout: a drawing is a library with one cell that has no name.

Each solid is there twice, as the steps it was made in and as its finished flat faces. So a reader needs no solid modeller.

## How to recognise it

| Bytes at 0 | File |
|---|---|
| `02 01 44 13` | drawing |
| `02 01 94 12` | library |

Then follow a u32 number of slots, the u32 values 72 and 72 + 112 × slots, and at byte 28 the u32 112.

`.ids` and `.clb` are used by many other programs.

## Versions and variants

Files of version 2.2 of the program were read. They have `66` hex at byte 24, the version of the layout. A library of fonts that comes with the program has another number there and doesn't follow this layout.

The program had versions for DOS before 1995. Whether they wrote the same files isn't known.

## What opens it

| Program | What it does |
|---|---|
| MINOS for Windows (closed) | the original program. It exports IGES and VRML |

No open reader was found.

## Documentation

The maker's manual says nothing about the files.

## Samples

The maker's page had five small sets of samples and courses. The program comes with one library of cells.

## Original software

- MINOS for Windows 2.2, `mfw22.zip`, freeware: on [DiscMaster](https://discmaster.textfiles.com/browse/12772) inside `11000.zip`, or from the [Wayback Machine](https://web.archive.org/web/20051124045907/http://perso.wanadoo.fr:80/rleboite/binaries/mfw22.zip)

## Related formats

- [IGES](../i/iges.md) and [VRML](../v/vrml.md), which it writes

## Technical specification

Checked on 73 drawings and 2 libraries with known contents and on 15 drawings of the maker, all read to the last byte. The finished faces were compared with IGES and VRML from the program, and the volumes with sizes worked out by hand. "Seen" means that it's always so in these files but was not varied.

Low byte first.

### Header, 72 bytes

| At | Type | Meaning |
|---|---|---|
| 0 | 4 bytes | signature |
| 4 | u32 | slots in the directory: 1 in a drawing, 256 in a library, or as many as it has cells if it's locked |
| 8 | u32 | 72, start of the directory |
| 12 | u32 | start of the data, after the last slot |
| 16 | u32 | end of the room for data (seen) |
| 20 | u32 | last byte in use |
| 24 | u32 | `66` hex |
| 28 | u32 | 112, size of a slot |
| 32 | u32 | 1 if the library is locked |
| 36 | 36 bytes | 0 |

A drawing is filled up with zeros to a multiple of 128 bytes.

### Slot of the directory, 112 bytes

| At | Type | Meaning |
|---|---|---|
| 0 | 12 bytes | name of the cell, ends with a zero. Empty in a drawing |
| 12 | 8 bytes | leftovers |
| 20 | 3 × u32 | year less 1900, month and day of saving |
| 32 | u32 | start of the cell in the file |
| 36 | u32 | its length. 0 in an empty slot |
| 40 | 8 bytes | the last 8 bytes of an entry (see below), for the first object |
| 48 | f64 | unit of the drawing in mm: 1 for millimetres, 10 for centimetres |
| 56 | f64 | 10²⁰ (seen) |
| 64 | u32 | `66` hex |
| 68 | u32 | `18` hex in a used slot |
| 72 | 40 bytes | 0 |

### Entries

A cell is a tree of entries of 20 bytes. All places are counted in steps of 24 bytes from the start of the cell.

| At | Type | Meaning |
|---|---|---|
| 0 | 12 bytes | name, filled with spaces, if flag 8 is set. If not, leftovers |
| 12 | u16 | place of the parts or points |
| 14 | u16 | place of the look, times 4, if flag 16 is set |
| 16 | u8 | how many parts, points or bytes |
| 17 | u8 | kind |
| 18 | u8 | form. The upper half says what is at the place |
| 19 | u8 | flags: 128 always, 16 has a look, 8 has a name, 2 a list of like parts, 1 closed |

| Upper half of the form | At the place |
|---|---|
| 0 | points, three f64 each |
| 1 | entries |
| 2 | bytes: settings, a word, or f64 numbers in form `24` hex |
| 3 | flat points, two f32 each |

So a reader can skip a kind it doesn't know. As the number is one byte, long lists are split into lists of lists.

**Two entries can point at the same place.** This is how the file says that an object in the drawing is also a step of a solid.

**The look** has 24 bytes: a u8 colour, a byte with the width in the lower half and the style in the upper (0 solid, 1 dashed, 2 dash and dot), and zeros. The colours:

| Number | Colour | Number | Colour | Number | Colour |
|---|---|---|---|---|---|
| 0 | `808080` | 5 | `00FFFF` | 11 | `800080` |
| 1 | `0000FF` | 7 | `FF00FF` | 12 | `7C3C00` |
| 2 | `008000` | 8 | `000000` | 13 | `E4D88C` |
| 3 | `FE0000` | 9 | `FFFFFF` | 14 | `008080` |
| 4 | `FFFF00` | 10 | `FF8000` | | |

Without a look the program draws lines and solids black, circles, endless lines and texts blue, and curves, hatches and the edges of patches green.

**In the steps of a solid the place of the look is wrong**, often past the end of the cell. Ignore it there. If the same step is also an object of the drawing, that entry has the right one. A cut solid doesn't take on the colours of its steps.

### The first object

In a drawing it's a list, kind `21` hex. Its parts are the views and all objects, in the order in which they are drawn. In a library it's the stored object itself, or a list.

### Lines and flat faces

Kinds and forms are in hex.

| Kind | Form | Object |
|---|---|---|
| `01` | `01` | point |
| `01` | `02` | matrix, four points |
| `05` | `01` | vector, two points, the first 0, 0, 0 |
| `82` | `01` | polyline |
| `83` | `01` | row of points inside other objects |
| `84` | `01` | Bézier curve. Its degree is one less than its points |
| `87` | `01` | endless line: a point and a direction |
| `88` | `01` | circle or arc, four points |
| `8C` | `01` | closed outline. The first point isn't repeated |
| `8D` | `11` | lines, arcs and curves joined into one |
| `93` | `11` | flat face with holes: the outline, then the holes, which run the other way round |

The four points of a circle are the middle M, a point A, a point B, and the numbers start, sweep and 0 in degrees. The point at angle t is

M + (A - M) · cos t + (B - M) · sin t

A curve drawn through points is stored with the control points worked out from them.

### Solids and patches

| Kind | Object | Parts |
|---|---|---|
| `14` | body of flat faces | outlines, faces with holes, or more bodies |
| `0A` | Bézier patch | flat faces or nothing, two corners of the box around it, then the rows of control points |
| `0E` | surface | patches |
| `35` | outline pulled along a vector | outline, vector, result |
| `36` | outline turned round an axis | outline, axis, angle in degrees, result |
| `37` | pipe | path, outline, result |
| `38` | ruled between lines | list of the lines, result |
| `39` | outline swept with a wall | outline at the bottom, outline of the wall, result |
| `3C` | cut | the solid, the tool or a list of tools, result |
| `3D` | common part of two solids | first, second, result |
| `3E` | two solids joined | first, second, result |

The result is always the last part. It's a body of flat faces, or patches if the user asked for a surface. Read it and nothing has to be worked out. The other parts are the steps, which can have steps of their own.

- The corners of a face run counter-clockwise seen from outside
- A box is just a body with six faces
- Round faces are flat pieces, 32 to a full turn. The true radius is only in the steps
- A point of a patch is the sum over i and j of B(i, u) · B(j, v) · P[i][j], with the Bernstein polynomials B and row i of the control points. The degree can differ in the two directions. There are no weights, and a patch is never trimmed

### Solids that were used up

A solid that went into a cut stays an object of the drawing. The same holds for outlines that were pulled or turned. The program hides them when they are used, but the file doesn't say so, and after opening the file it shows them all. A bar that was cut out of a block then fills its own hole.

A reader can find them: the drawing's own list points at the same place as a step of another object. To see the drawing as it was meant, leave those out. Objects that the user hid by hand can't be found, as nothing marks them.

### Copies, libraries and links

Moving, turning, mirroring or scaling writes new points. A copy isn't marked as one. The last matrix used is left in the drawing as an object of its own and does nothing.

A matrix has four rows. For a point p, the new x is row 1 · p plus the x of row 4, and the same with row 2 for y and row 3 for z.

A **link** to a cell of a library is kind `15`, with four parts: matrix, short name of the library or nothing, name of the cell, nothing. The library has no name there if it was the program's current one. Its file name isn't stored.

- A mirrored link turns the faces inside out, so a reader has to reverse their corners. In a mirrored copy the program has already done that
- The program doesn't show links after opening a file, with or without the library, though they are in the file and right

A **set** is kind `0C`, a list of objects.

### Texts, hatching, flat drawings, lights and views

| Kind | Form | Object | Parts |
|---|---|---|---|
| `12` | `22` | a word, ends with a zero | |
| `20` | `22` | settings: u16 what for, u16 length, values | |
| `31` | `24` | f64 numbers | |
| `16` | `11` | text | settings, word, step to the next letter, height, lower left corner |
| `40` | `11` | hatch | outline or face, settings, nothing |
| `10` | `11` | flat drawing | frame, set of flat lines |
| `97` | `31` | flat line | |
| `06` | `11` | plane | numbers, the three points it was made from |
| `41` | `13` | light from all sides | strength, red, green and blue, from 0 to 1 |
| `42` | `13` | lamp | the same, then its place |
| `44` | `13` | direct light | the same, then a line |
| `11` | `13` | view | matrix, settings |
| `12` | `13` | set of views | views |

| Settings for | Values |
|---|---|
| 2, text | u8 font from 1 to 3, three zeros, two u8 for where the text sits on its point |
| 3, view | f64 width, height and distance of the eye, u16 which view |
| 4, hatch | f64 angle in degrees, f64 distance between lines, u16 pattern |

- The shapes of the letters and the lines of the hatch aren't in the file. The two hatch patterns look the same on the screen
- A flat drawing is made from a view of a solid, with the hidden lines left out. It lies in the plane z = 0 and has no link to the solid
- The rows of a view's matrix point right, up and to the eye. Views are 1 top, 2 front, 3 left, 11 bottom, 12 back, 13 right, 20 axonometric, 21 perspective and 30 flat
- In the one plane that was looked at, the first four numbers are a, b, c and d of a·x + b·y + c·z + d = 0. That is a guess

There are no layers and no dimensions.

### IGES from the program

**The IGES files always say millimetres**, with the numbers of the drawing unchanged. A drawing in centimetres arrives ten times too small. Take the unit from the `.ids`.

A solid that was pulled, turned or cut gives an IGES file with nothing in it, unless it's made into flat faces first.

## Open questions and notes

- Flag 4, seen only in a library of the maker
- Kind `13`, in two of the maker's drawings
- The layout of the library of fonts
- The third part of a hatch and the fourth part of a link, always nothing
- Colour 6, which the program doesn't offer

## Sources

- <https://discmaster.textfiles.com/browse/12772>
- [History of the program](https://web.archive.org/web/20041130035228/http://perso.wanadoo.fr/rleboite/history.htm), the maker's page in the Wayback Machine
- Experiments with the program
