---
id: printcadd-3-d
name: "PrintCADD 3-D drawing"
also_known_as: []
kinds: ["3D model or scene", "vector"]
extensions: ["gvf", "srf", "lyr", "fnt"]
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

The samples came with version 1.05.

## What opens it

No open reader was found. PrintCADD 3-D (closed) opens them.

## Documentation

- `PRCAD.MAN` in `HELP.EXE` of [`h110.zip`](https://discmaster.textfiles.com/browse/10594/LibrisBritannia.cdr/graphics/cad_draw/h110.zip): the manual, with the layout of drawings, fonts and parts near its end

## Samples

- 12 drawings and 9 parts in `SAMPLE.EXE`, and 9 drawings in `HELP.EXE`, both in the same [`h110.zip`](https://discmaster.textfiles.com/browse/10594/LibrisBritannia.cdr/graphics/cad_draw/h110.zip)

## Original software

- The shareware version is in the same archive. The notes name copyright years 1991 and 1992

## Related formats

- None known

## Technical specification

From the manual, tested on all samples and corrected in three places. Numbers are low byte first. Coordinates are 4-byte floating point, in inches; the units on the screen are a setting.

### Header

Four windows of 204 bytes come first. In each:

| Offset | Type | Meaning |
|---|---|---|
| 0 | 4 f32 | left, lower, right and upper edge of the view |
| 16 | u16 | 1 if the window is in use. The rest of an unused window can be leftovers |
| 48 | 3 f32 | rotation around x, y and z in degrees |
| 60 | 6 f32 | sine and cosine of each |
| 108 | u16 | 1 parallel, 2 perspective |
| 110 | 3 f32 | view point |
| 122 | f32 | zoom |
| 126 | 12 f32 | the user's own axes: origin, then directions of x, y and z |

To get the view, turn the points around x, then y, then z, counter-clockwise. In perspective, move x and y away from the x and y of the view point by the factor d / (d - z), where d is the view point's z.

General settings follow at 816. At 832 is the first measurement divisor as i32, at 844 the measuring system as u16, at 846 the drawing limits as 4 f32, and at 890 the current layer as u16.

### Objects

They start at 898. Each surface is a group:

| Offset | Type | Meaning |
|---|---|---|
| 0 | u16 | 30 closed, 31 open, 32 the one that is being drawn |
| 2 | u32 | where the next surface starts, counted from 1 |
| 6 | u16 | layer, from 1 |
| 8 | 3 f32 | centre, also the fill point. For most closed ones it is the average of the points |
| 20 | u16 | colour of the lines, 0 to 15 |
| 22 | u16 | line style, 16 bits for dots on and off. `FFFF` is solid |
| 24 | u16 | foreground colour of the filling |
| 26 | u16 | background colour |
| 28 | u16 | pattern: 0 to 14 are built in, 15 to 29 are the user's own |

30 added to the code marks a deleted surface: 60 and 61 were seen. The user's own patterns are not in the drawing but in the program's `Prcad.def`.

Closed surfaces are filled and hide what is behind them. The program sorts them by the distance of their centres and draws the farthest first. The filling starts at the centre and spreads up to the lines, so with several outlines the centre says which part is filled. 24 closed surfaces in the samples have more than one row of points. Open surfaces only have lines. Text and dimensions are open surfaces made of lines.

Then come its rows of points:

| Code | What | Before the points |
|---|---|---|
| 4 | line | u16 number of points |
| 10 | spline | u16 number of points, u16 number of points the user set |
| 11 | circle, arc or ellipse | u16 number of points, 3 f32 centre, f32 0 |

The points are x, y, z as f32. All curves are stored as finished points. After the points, the number of points and the code come once more, so that the file can be read backwards.

A closed surface ends with 33, an open one with 34, each followed by the surface's own start as u32, counted from 1, and the code again. The file ends with the code 0 or -1 in place of a surface or row. What comes after that has no meaning.

### Layers

`.lyr` has 16 bytes for each layer, in the order of their numbers: 15 letters of name, then `X` if it is shown or `-` if not.

### Parts and fonts

The same header. At 898 are the room for each letter in words of 2 bytes as u16, 200 in the parts, and the number of letters as u16. The letters follow at 902, each in its room, laid out as above. A part has two: the space, and the part itself.

## Open questions and notes

- All 21 drawings were read to the end code. Every start and end in them is right, and the pictures are easy to recognise
- Lines with the dimensions 2'5" and 2'2" are 29 and 26 long, so the unit is an inch
- The manual says that open surfaces end with 33 and that curves have their number of points once more before the points. The samples differ, and are described above
- The rule for the view was tested on the five drawings with a turned view. The house fits its window only with the perspective, and four of them look right. In the fifth, `DOWNTOWN.GVF`, the city lies on its side and doesn't fit the window, so something is missing there
- In one part, `ARC16.SRF`, the second letter is empty
- One drawing uses a layer 2 that its `.lyr` doesn't have

## Sources

- `PRCAD.MAN` and `README.DOC` in the archive named above
- Tests and corrections: worked out for this page from the samples on DiscMaster, December 2026
