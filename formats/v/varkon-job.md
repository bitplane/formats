---
id: varkon-job
name: "Varkon job"
also_known_as: ["MBS module", "Varkon result file"]
kinds: ["vector", "3D model or scene"]
extensions: ["res", "mbo", "job", "rit", "mbs"]
mime_types: []
platforms: ["Linux", "Unix"]
developers: ["Microform AB", "Örebro University"]
first_released: "<=1997"
date_basis: "sourced limit: version 1.15B for Linux"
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

# Varkon job

Drawings from Varkon, a CAD program from Örebro in Sweden for flat drawings and models in space. A drawing is a program in Varkon's own language, MBS, with parameters, loops and conditions. Drawing with the menus writes that program too. The shapes are what comes out when it runs, and both are kept.

A drawing is called a job and has several files with the same name:

| File | What it holds | Needed to draw it |
|---|---|---|
| `.RES` | the finished shapes | yes, and nearly always enough |
| `.MBO` | the program, compiled | no |
| `.JOB` | views, windows, hidden levels, the current pen and so on | only for the views and hidden levels |
| `.MBS` | the program as text. It is only there if someone kept it | no |
| `.RIT` | a drawing without a program, from the "drafting" mode. Laid out like `.RES` | yes |

A `.RES` file doesn't have the loops and formulas, the names and prompts of the parameters, or the names of the levels.

## How to recognise it

None of them begins with a fixed text.

- `.RES` and `.RIT`: an i32 at the start, low byte first, is 4 more than a multiple of 1024, and at that place are the i16 numbers 1000, 1, 15 and the letter `A` (in version 1.15)
- `.MBO`: the i32 at the start is the size of the file minus 4, and the next byte is 1. The i16 numbers 1000, 1, 15 are at 40
- `.JOB`: begins with the same three numbers. Its size is 7101 and 306 for each window

## Versions and variants

Only files of version 1.15B for Linux (1997) were looked at. Version 1.18A of 2004 is free software, and so is 1.19E of 2012. Records are laid out like the memory of a C program, so files from other kinds of computers may differ.

## What opens it

| Program | What it does |
|---|---|
| Varkon (Linux, Unix) | the original program, open source since a later version |

## Documentation

The manuals come with the free version and describe the language and the program. The files are only described by the source code.

## Samples

None were found.

## Original software

- Varkon 1.15B for Linux, on a CD of the magazine CHIP, on [DiscMaster](https://discmaster.textfiles.com/browse/12772/). It is a limited version for trying out
- [Source code and manuals of version 1.18A](https://sourceforge.net/projects/varkon/)
- [Varkon 1.19E](https://archive.org/details/varkon1.19e) (2012), source code and program, archive.org. It was not opened for this page

## Related formats

- [DXF](../d/dxf-drawing-interchange-format.md): Varkon writes flat drawings, and only the flat faces of those in space

## Technical specification

This was worked out from about 50 jobs made for the purpose in version 1.15B, where one thing was changed at a time, with names for the fields from the source code of version 1.18A. All 49 `.RES` files and one `.RIT` were read again with a second reader: every shape has the numbers that were typed in, and 14 jobs laid over the program's screen agree. What was not tried is marked.

Numbers have the low byte first. An f64 starts at a multiple of 4. Bytes between fields can be anything. Angles are in degrees, anticlockwise. Lengths have no unit; the manual thinks in millimetres. X goes right, y up and z towards the viewer.

### Block about the system

68 bytes. `.JOB` starts with it, `.MBO` has it at 40 and `.RES` after its pages.

| Offset | Content |
|---|---|
| 0 | i16 serial 1000, version 1, revision 15, then a letter |
| 8 | i16 year minus 1900, month, day, hour and minute when it was made |
| 18 | the same for the last change. `.RES` and `.JOB` have only the first, `.MBO` mostly only the second |
| 28 | name of the operating system, 9 bytes |
| 42 | i16: 12 for a job, 2 for the drafting mode, 0 in `.MBO` |
| 46, 55 | release and version of the operating system, 9 bytes each |
| 64 | 4 bytes, always the same here |

### `.RES`: pages and addresses

| Part | Bytes |
|---|---|
| i32: where the pages end | 4 |
| pages of 1024 bytes | |
| the block above | 68 |
| not needed. Only the i16 at 2 was set, to 256 | 36 |
| i16 last page of data, i16 first free byte in it, i16 last page of the table, i16 highest shape number, i32 | 12 |
| table of 256 pages: i32 and a byte, 3 unused | 2048 |

If the byte in the table is 1, the i32 is minus the place of the page in the file.

All pointers are addresses made of a page and a place: address a is byte a mod 1024 of page a div 1024. A record can go on in the page with the next number, which can be anywhere in the file.

At address 0 is a list of i32 addresses, one for each shape number from 0 to the highest. -1 is a number that was never used, and -2 a shape that was deleted.

The number of a shape is the number of the statement that made it. A statement in a loop makes many: the list points to the last one, and each points to the one before. So a shape is known by the statement and the pass of the loop, written `#7.2` in the language. After the list there can be bytes of an earlier run, so read only what the list points to.

### Shapes

Every shape starts with 40 bytes:

| Offset | Content |
|---|---|
| 0 | u16 kind |
| 8 | i32 the same statement's shape in the pass before, or 0 |
| 12 | i16 number of the statement |
| 14 | i16 pass, from 1 |
| 32 | 1 when hidden |
| 33 | 1 when it can be picked |
| 34 | i16 pen. 0 can't be seen |
| 36 | i16 level, 0 to 1999 |

All coordinates are in the system of the whole job, also those of shapes in parts. So nothing has to be moved.

| Kind | Shape | Fields: offset and content |
|---|---|---|
| 0 | transformation | 40 matrix, 16 f64 |
| 1 | point | 40 x, y, z |
| 2 | line | 40 i16 style, 44 f64 length of a dash, 52 and 76 the ends |
| 4 | arc | 40 and 44 as for a line, 52 centre x and y, 68 radius, 76 start and end angle, 92 length, 100 i16 number of segments, 104 first segment |
| 8 | curve | 40 and 44 as for a line, 52 length, 60 i16 number of segments, 64 first segment, 68 matrix of its plane, 76 and 80 a second set of segments for showing it |
| 16 | surface | see below |
| 32 | text | 40 start, 64 i16 font, 68 height, 76 width, 84 slant, 92 angle, 100 i16 number of letters, 104 the letters |
| 64 | hatching | 40 and 44 as for a line, 52 distance, 60 angle, 68 i16 number of lines, 72 the lines |
| 128 | dimension of a length | 40 and 64 the points measured, 88 place of the text, 112 i16 0 horizontal, 1 vertical, 2 along, 116 length of an arrow, 124 height of the text, 132 i16 decimals, 134 0 without the number |
| 256 | dimension of a diameter | as for a length |
| 512 | dimension of a radius | 40 tip of the arrow, 64 bend, 88 end, 112 radius, 120 arrow, 128 height, 136 decimals, 138 |
| 1024 | dimension of an angle | 40 centre, 64 radius, 72 first angle, 80 where its line starts, 88 and 96 the same for the second, 104 direction of the text, 112 arrow, 120 height, 128 decimals, 130 |
| 4096 | group | 40 name, 62 i16 number of members, 64 their addresses |
| 8192 | coordinate system | 40 name, 52 matrix |
| 16384 | part | 40 name, 68 how it was called, 72 its own list of shapes, 76 i16 length of that list |
| 32768 | flat face | 40 four corners. The third and second can be equal, for a triangle |

- A style is 0 solid, 1 dashed, 2 dash and dot. A gap is a quarter of a dash, and so is the dot. Measured on the program's screen
- If an arc has segments, it lies in a turned plane: use them and not the centre and angles
- The stored length of a curve can be about 0.1 % out
- A letter of a text has the space height × width / 60. The font is the number of a file that isn't in the job. The last letter was always a zero byte
- Hatching is stored as finished lines, cut at edges and holes. Which edges they were is only in the program
- The number of a dimension isn't stored but has to be measured. Its z values in flat drawings are rubbish
- A shape can be in several groups, and a group in others
- The matrix of a coordinate system goes from the whole job into the system, row by row
- The call of a part has the values of its parameters. Its shapes are numbered on their own, so `#2#3#5` is shape 5 of part 3 of part 2

**Segment**, 160 bytes: four sets of x, y, z, w in f64, c0 to c3. For t from 0 to 1, P = c0 + c1 t + c2 t² + c3 t³, and the point is x/w, y/w, z/w. Then an i32 address of the next one at 128. An f64 at 132 is not 0 for a curve beside another: move the point that far to the right, square to the curve. At 148 an i16 2 means a curve on a surface, with u and v for x and y, and the surface is at 152.

Lists of 1024 bytes and more, and all hatch lines, are in pages of their own. Each of them starts with the i32 address of the next page, or 0, and has 1020 bytes of data.

### Surfaces

A surface has i16 numbers of patches in u and v at 52 and 54, and at 60 the address of their list, v first. At 68 are six i16 numbers of segments, and at 80 six addresses: lines for showing it, its four edges and two in the middle. These are only near the surface, up to 0.11 away in the jobs checked. At 112 to 128 is a simpler B-spline for shading, which wasn't checked.

A patch has its kind as an i16 at 0 and the address of its data at 4. In what was seen, kind 1 is cubic, 3 is made from curves and 4 is a flat facet.

- **Cubic:** 16 f64 for x, then y, then z, then an f64 offset. x is the sum of a[4i + j] uⁱ vʲ
- **From curves:** in pages of their own, seven segments of 160 bytes: spine, first and second edge, two for tangents, one in the middle, one more. An i16 at 1120 says how: 1 and 2 sections of cones, 3 turned about the spine, 4 ruled between the edges, 5 the first edge swept along the spine. An f64 offset is at 1332

For a ruled one, points at the same share of the length of both edges belong together. An offset moves the point along the direction square to the surface. Ruled, turned and swept ones were worked out again and their edges match the lines for showing them. For cones only the write-up of the experiments was at hand.

A surface can be cut to a rectangle in u and v, which makes new patches. Cutting it with a curve isn't there.

### `.MBO`: the program

After the i32 come small records, and pointers count from byte 4 of the file. The program can be written out again as text from it, apart from comments. As a check this was done for 51 of 52 files, and the ones compared are what was typed.

The first record: at 4 its name, at 8 a byte 2 for a flat drawing or 3 for one in space, at 16 the parameters, at 20 the names, at 24 the statements, at 28 an i16 with the highest shape number.

A **list** is a byte 8, then at 4 its first item. An **item** is a byte 6, at 4 the value, at 8 the next item. A **parameter** is a byte 2, at 4 the variable, at 12 the text of the question that the program asks. A **variable** has its name at 0, and its default value at 32.

An **expression** is a byte 4 and a kind:

| Kind | Content |
|---|---|
| 1 | two operands at 4 and 8, byte at 12: 1 >, 2 >=, 3 =, 4 <>, 5 <, 6 <=, 8 AND, 9 OR, 10 +, 11 -, 12 /, 13 *, 14 ** |
| 2 | one operand, byte at 8: 7 NOT, 11 - |
| 3 | constant: byte 1 integer, 2 f64, 3 text, 4 three f64, 5 a shape |
| 4 | variable |
| 5 | part of a list |
| 6 | x, y or z of a point |
| 7 | function: number and list of values |

A **statement** is a byte 3 and a kind: 1 give a value, 2 condition, 3 loop, 4 jump, 5 routine without a shape, 6 part, 7 shape, 8 nothing, 9 mark to jump to. The functions and shapes have negative numbers, which are places in a table in the program. So other versions will have others. A deleted statement stays in the file, but the list goes round it.

### `.JOB`

| Offset | Content |
|---|---|
| 0 | block about the system |
| 208 | current pen, level, styles and sizes |
| 348 | a byte for each of 2000 levels, 1 when hidden |
| 2348 | 100 names of levels: i16 level, 12 bytes of name |
| 3748 | the view shown, then 20 stored ones, 156 bytes each |
| 7035 | grid: f64 x, y, and two distances; i32 1 when shown at 7067 |
| 7097 | i32 number of windows |
| 7101 | the windows, 306 bytes each |

A view has a name of 16 bytes, at 20 the direction from which one looks as three f64, at 116 a distance for perspective, and at 124 four f64 for the part shown: left, bottom, right, top. A window has i16 x, y, width and height, the name of its view, the part shown as left, right, bottom, top, and a bit for each level.

## Open questions and notes

- What the 4 bytes at the end of the block about the system are for
- Patches with weights, and kinds from 5 on, which the source code has but no job had
- Files from other versions

## Sources

- <https://sourceforge.net/projects/varkon/>
- Experiments with version 1.15B
- [Varkon 1.19E](https://archive.org/details/varkon1.19e)
