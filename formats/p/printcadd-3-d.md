---
id: printcadd-3-d
name: "PrintCADD 3-D drawing"
also_known_as: []
kinds: ["3D model or scene", "vector"]
extensions: ["gvf", "srf", "lyr", "fnt", "pfl"]
mime_types: []
platforms: ["DOS"]
developers: ["Birdseye Enterprises"]
first_released: "<=1991"
date_basis: "sourced limit: the first copyright year in the program's notes"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date"]
---

# PrintCADD 3-D drawing

Drawings from PrintCADD 3-D, a shareware program for drafting in three dimensions. Everything in them is a flat face or an open shape, made of rows of points. The maker's manual describes the file.

## How to recognise it

There is no signature. The header has 898 bytes, and the first code after it, at 898, is 30, 31, 32, 60, 61 or 62. In the samples bytes 16 to 19 are `01 00` and then `01 00` or `00 00`.

## Versions and variants

| Extension | What |
|---|---|
| `.gvf` | drawing |
| `.lyr` | the layers of the drawing of the same name |
| `.fnt` | font |
| `.srf` | part, laid out like a font |
| `.pfl` | print file: the picture of a drawing for a dot matrix printer |

The archive below has version 1.09 of the program from July 1992, and its notes speak of 1.05. The maker's samples and new drawings from 1.09 have the same layout. The program also writes [HP-GL](../h/hp-gl.md) plots, as `.hpg`.

## What opens it

No open reader was found. PrintCADD 3-D (closed) opens them.

## Documentation

- `PRCAD.MAN` in `HELP.EXE` of [`h110.zip`](https://discmaster.textfiles.com/browse/10594/LibrisBritannia.cdr/graphics/cad_draw/h110.zip): the manual, with the layout of drawings, fonts and parts near its end

## Samples

- 12 drawings and 9 parts in `SAMPLE.EXE`, and 9 drawings in `HELP.EXE`, both in the same [`h110.zip`](https://discmaster.textfiles.com/browse/10594/LibrisBritannia.cdr/graphics/cad_draw/h110.zip)

## Original software

- The shareware version, 1.09, is in the same archive. The notes name copyright years 1991 and 1992

## Related formats

- [HP-GL](../h/hp-gl.md), which the program writes

## Technical specification

From the manual, tested on all samples and on drawings made in version 1.09 with known contents, and corrected where they differ. Numbers are low byte first. Coordinates are 4-byte floating point, and always in inches: the units on the screen are only a setting, and 4 cm is saved as 1.5748. In the plan x goes to the right, y up, and z towards the viewer, so z is the height.

### Header

Four windows of 206 bytes come first. In each:

| Offset | Type | Meaning |
|---|---|---|
| 0 | 4 f32 | left, lower, right and upper edge of the view |
| 16 | u16 | 1 if the window is in use. The rest of an unused window can be leftovers |
| 18 | u16 | 1 for the current window |
| 20 | 2 u16 | kind of cursor, and the command that is running. 0 in all files seen |
| 24 | 4 u16 | the title bar, probably in letters |
| 32 | 4 u16 | the window on the screen in dots: left, top, right, bottom |
| 40 | 4 u16 | the drawing area inside it |
| 48 | 3 f32 | rotation around x, y and z in degrees |
| 60 | 6 f32 | sine and cosine of each |
| 84 | 3 f32 | the cursor, along the drawing's x, y and z from the origin of the user's axes |
| 96 | 3 f32 | the same, along the user's axes |
| 108 | u16 | 1 parallel, 2 perspective |
| 110 | 3 f32 | perspective: x and y of the vanishing point after the rotation, and the viewing distance |
| 122 | f32 | zoom |
| 126 | 12 f32 | the user's own axes: origin, then directions of x, y and z |
| 174 | f32 | aspect, 1 in all files seen |
| 178 | f32 | the zoom before |
| 182 | 2 f32 | perspective: the clipping distance, and the viewing distance less that |
| 190 | 3 f32 | "centre" in the manual, see the notes |
| 202 | f32 | "cursor override" in the manual, 0 in all files seen |

To get the view, turn the points around x, then y, both counter-clockwise, and then around z, **clockwise**:

```
y, z = y*cos(a) - z*sin(a), y*sin(a) + z*cos(a)
x, z = x*cos(b) + z*sin(b), z*cos(b) - x*sin(b)
x, y = x*cos(c) + y*sin(c), y*cos(c) - x*sin(c)
```

In perspective, x and y then move away from the vanishing point by the factor d / (d - z), where d is the viewing distance: x' = vx + (x - vx) * d / (d - z), and the same for y. By the manual, the clipping distance is measured from the eye forward, and what is nearer isn't shown.

General settings follow at 824:

| Offset | Type | Meaning |
|---|---|---|
| 824 | u16 | video mode, 12 for VGA |
| 826 | 2 × 3 letters | marks for the units, such as `'` and `"`, or `cm` |
| 832 | i32 | steps that a unit is divided into: 16 for 1/16, 1000 for .001 |
| 836 | 2 f32 | two more divisors. The first can be left from other units, so don't rely on it |
| 844 | u16 | the units, as a place in the program's list: 4 feet and 1/16 inch, 14 inches with three decimals, 27 centimetres with one |
| 846 | 4 f32 | limits of the drawing |
| 862 | 3 f32 | grid step in x, y and z |
| 874 | 2 f32 | scale of letters |
| 882 | 2 f32 | scale of arrows |
| 890 | u16 | current layer |
| 892 | 6 bytes | 0 |

### Objects

They start at 898. Each surface is a group:

| Offset | Type | Meaning |
|---|---|---|
| 0 | u16 | 30 closed, 31 open, 32 the one that is being drawn |
| 2 | u32 | where the next surface starts, counted from 1. Not reliable in a 32 |
| 6 | u16 | layer, from 1 |
| 8 | 3 f32 | centre, also the fill point: the place that the user pointed at. For triangles, rectangles and parallelograms it is the average of the corners |
| 20 | u16 | colour of the lines, 0 to 14 |
| 22 | u16 | line style, 16 bits for dots on and off. `FFFF` is solid |
| 24 | u16 | foreground colour of the filling, 0 to 14 |
| 26 | u16 | background colour |
| 28 | u16 | pattern: 0 to 14 are built in, 15 to 29 are the user's own |

The 15 line styles of the program are `FFFF`, `F0F0`, `FBFB`, `CCCC`, `EEEE`, `FF18`, `FF00`, `8080`, `BBBB`, `AAAA`, `DDDD`, `8000`, `F3CF`, `FFF0` and `5050`.

30 added to the code marks a deleted surface: 60 and 61 were seen. It keeps its points and its normal end code, 33 or 34, until the user purges the drawing. The user's own patterns are not in the drawing but in the program's `Prcad.def`.

Closed surfaces are filled and hide what is behind them. The program sorts them by the distance of their centres and draws the farthest first. The filling starts at the centre and spreads up to the lines, so with several outlines the centre says which part is filled. If the user gives no point, the centre is the first point of the outline, and the filling can go wrong.

A closed surface can have several rows of points, and they aren't always separate outlines. In 15 surfaces of the samples the rows are pieces of one outline, such as a line and an arc, so join the rows whose ends meet before filling. Two rows can start at the same end, and then one has to be turned round. That is so in 11 of the 15. Other rows are closed in themselves, and make a hole or a second part. A few have loose ends. Nothing makes sure that a face is flat: 117 closed surfaces in the samples aren't.

Open surfaces only have lines. A line of text is one open surface with a row of points for each stroke, and a dimension is three: arrows and line, the two side lines, and the text. The words, the font and the measured number aren't stored. Parts are copied in as open surfaces too, with no link to their file.

Then come its rows of points:

| Code | What | Before the points |
|---|---|---|
| 4 | line | u16 number of points |
| 10 | spline | u16 number of points, u16 number of points the user set |
| 11 | circle, arc or ellipse | u16 number of points, 3 f32 centre, f32 0 |

The points are x, y, z as f32. All curves are stored as finished points. The points that the user set are at even steps among those of a spline, in all but two of the samples. A circle starts on the +x side of its centre and goes counter-clockwise. Its centre is stored, and its radius isn't. After the points, the number of points and the code come once more, so that the file can be read backwards.

A closed surface ends with 33, an open one with 34, each followed by the surface's own start as u32, counted from 1, and the code again. The last surface is the 32. It has no end code, and it can hold rows of points that were drawn but not made into a surface yet. The program shows them, so keep them. Right after it the file ends with the code 0, or -1 according to the manual. What comes after that has no meaning: the file never gets shorter, so old surfaces can follow.

### Layers

`.lyr` has 16 bytes for each layer, in the order of their numbers: 15 letters of name, then `X` if it is shown or `-` if not. The drawing has no names of layers.

The program writes this file beside a new drawing, but looks for it in the program's own folder when it loads one. If the drawing is somewhere else, the names are lost and hidden layers show. A reader should look beside the drawing, and say so if the file is missing or too short.

### Parts and fonts

The same header. At 898 are the room for each letter in words of 2 bytes as u16, 200 in the parts, and the number of letters as u16. The letters follow at 902, each in its room, laid out as above. A part has two: the space, and the part itself. The starts and ends of surfaces count from the beginning of the file here too. In the maker's parts the shape is an unfinished surface, 32, so a reader that leaves those out finds nothing.

### Print files

A `.pfl` starts with a copy of the printer driver in 86 bytes: 8 letters of name, the printer's codes, and at 78 four u16 with the pins (8 or 24), the dots across, and the dots per inch across and down. After it come the bytes for the printer: its setup codes, then for each row carriage return, line feed, the graphics code `ESC L` (8 pins) or `ESC [ g` (24 pins), and a byte or three for each column with the highest bit on top.

## Open questions and notes

- All 21 drawings of the maker and 24 drawings made in version 1.09 were read to the end code. Every start and end in them is right, apart from the "next" of a 32 in four files. Shapes, colours, styles, patterns and layers of the new drawings were compared with what was drawn
- Lines with the dimensions 2'5" and 2'2" are 29 and 26 long, so the unit is an inch
- The manual says that open surfaces end with 33 and that curves have their number of points once more before the points. The samples differ, and are described above
- The rule for the view: in all 69 windows in use, the place of the cursor falls on the middle of the window once it is turned, and moved for the perspective, as above. In four of the maker's drawings the user's axes were set to the view, and turn into exactly x, y and z. A plot that the program made of a turned drawing fits within one step of 0.001 inch. Before this page was corrected it had the wrong turn around z, and `DOWNTOWN.GVF` lay on its side
- The manual has the two cursor places at 84 and 96 the other way round. The middle of the window shows which is which
- At 182 the manual has the vanishing point. The two numbers there add up to the viewing distance in every perspective window. That they are the clipping distance and the rest comes from a drawing made with a known one. In `TUTOR4.GVF` the first is 1188 of 1200
- The "centre" at 190 is the middle of the window and the origin of the user's axes in `TUTOR4.GVF`. In most files it is 0 or was left from another drawing
- The print files were checked with one for 8 pins. The 24-pin kind, the file lookup of the layers, and the order of the list of units were seen while running the program, and not worked out from files here
- In one part, `ARC16.SRF`, the second letter is empty
- `JAMAICA.GVF` uses a layer 2 that its `.lyr` doesn't have

## Sources

- `PRCAD.MAN` and `README.DOC` in the archive named above
- Tests and corrections: worked out for this page from the samples on DiscMaster, and from drawings, a plot and a print file made in version 1.09, December 2026
