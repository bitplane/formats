---
id: cycas-drawing
name: "CYCAS drawing"
also_known_as: ["CYCAS symbol"]
kinds: ["vector", "3D model or scene"]
extensions: []
mime_types: []
platforms: ["Linux", "Unix", "Amiga"]
developers: ["CYCAS"]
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
needs: ["date", "versions", "documentation"]
---

# CYCAS drawing

Drawings from CYCAS, a CAD program for architects. A drawing has flat plans with walls, doors, windows, rooms and dimensions, and the solids, cameras and lights for a picture in space.

## How to recognise it

The file begins with `CYCV`, then the bytes `00 04` and a 4-byte version number. A drawing has `PSNP` after that, and a symbol goes on with its first shape. There is no usual extension.

## Versions and variants

The version is a u32 of 100 times the number. Seen: 193 and 200 (symbols), and 208 (drawings, 2000).

There was also a version for the Amiga, 1.78. Its files were not looked at.

## What opens it

| Program | What it does |
|---|---|
| CYCAS 2 (Linux, closed) | the original program. It can write EPS and scenes for POV-Ray |

## Documentation

None found.

## Samples

16 drawings and 33 symbols come with the program.

## Original software

- CYCAS 2.08 for Linux (2000), the free public version, on [DiscMaster](https://discmaster.textfiles.com/browse/21649/Pce25cd1.iso/Utilitarios/Outras%20Plataformas/Linux/Cycas%202.08)

## Related formats

None recorded yet.

## Technical specification

No description was found. This was worked out from 146 drawings made for the purpose in version 2.08, where one thing was changed at a time, and tested on the maker's 16 drawings, 33 symbols and one file of settings. All of them read to the last byte. Lines, arcs, curves, the lines of walls and hatchings were also compared with the program's own EPS files for 91 of the drawings and agree in place, pen and line type.

### Structure

The file is a row of chunks: four letters, a u16 length, and that many bytes. The length doesn't count these six bytes, and nothing is filled up. Numbers have the high byte first, and coordinates are f64. Because of the u16 an element has at most 65,535 bytes.

- Places and sizes are metres at full size. x goes right, y up, z is the height
- Angles are radians, anticlockwise
- Sizes of texts, pens and gaps are millimetres on paper, so the scale of the drawing is needed to show them
- Colours are three f64 from 0 to 1
- Texts have a fixed length and end with a zero. What stands behind it is left over from an earlier text, which can come from another drawing

A drawing has these settings first, in this order:

| Chunk | Bytes | What |
|---|---|---|
| `CYCV` | 4 | version |
| `PSNP` | 40 | what the pointer snaps to |
| `PPEN` | 113 | eight of them: u8 number, 80 bytes of name, f64 width in mm, colour |
| `PLIN` | 138 | eight of them: u8 number, 80 bytes of name, f64 length of the pattern in mm, u8 number of pairs, three pairs of f64 line and gap. 0 pairs is a solid line |
| `PPO2` | 392 | the ray tracer |
| `PPR2` | 192 | printing: paper width and height in cm, scale, four margins and so on. The older `PPRI` has 188, without the u32 for colour at 60 |
| `PHPG` | 1068 | plotter |
| `PDXF` | 16 | reading DXF |
| `PFLT` | 12 | choosing by pen or line type |
| `PVIW` | 20 | five switches for the screen |
| `PROD` | 88 | units of rooms: u32 and 40 bytes of text for areas, and the same for volumes |
| `PMSC` | 32 | see below |
| `PCOL` | 72 | three colours of the screen |
| `LAYR` | 96 | one for each layer in use: u32 number, 80 bytes of name, u32 1 when it is only a background |

In `PMSC`, the f64 at 0 is the scale, 100 for 1:100. The u32 numbers after that are at 12 the view when it was saved, at 16 and 20 the units for typing angles (1 degrees) and lengths (0 m, 1 cm, 2 mm, 3 inches, 4 feet), at 24 whether dimensions follow, and at 28 whether figures that are too wide are moved. The units change nothing in the numbers of the file.

After these come the elements in the order of drawing, the last on top. Symbols have only `CYCV` and elements.

### Elements

All start with u16 layer, u16 group (0 for none), u8 pen and u8 line type. A pen of 99 is a guide line. Groups can't be in each other. A placed symbol is only a copy of its elements with a new group number.

| Chunk | From byte 6 |
|---|---|
| `LINE` | x and y of both ends |
| `LIN3` | x, y and z of both ends |
| `CIRC` | centre, the two radii, how far the arc goes round, where it starts, how far the ellipse is turned. The start is counted from the ellipse's first axis |
| `SPLI` | four points of a Bézier curve |
| `TEX2` | one line of text, see below |
| `WALL`, `OBJ3` | wall and other solid, see below |
| `ROO2` | room |
| `DIM3` | dimension |
| `PAT2`, `PATT` | hatching, dots or colour |
| `OCAM` | camera: eye, target, angle in degrees, u32 1 when it is in use |
| `LIGH` | light: place, target, u8 0 lamp or 1 spotlight, u8 shadow, colour, size, angle in degrees |

**`TEX2`**: x, y, 20 bytes with the name of the font, a zero byte, at 43 a u8 (0 left, 1 right, 2 centred, 3 set to a width), then f64 angle, height, width, space between letters, space between lines, width of the block. The letters are from 92 on, with a zero at the end.

### Walls

A wall is a finished block. The file has no middle line and no thickness.

| Offset | Content |
|---|---|
| 6 | four lower corners, then four upper ones, x, y, z each |
| 198 | u32 number of lines in the plan |
| 202 | u32 number of openings |
| 206 | 40 bytes, name of the material |
| 246 | u8 1 for a gable |
| 247 | the two ends of its ridge |
| 295 | the lines of the plan, x1, y1, x2, y2 each |
| after them | the openings, 227 bytes each |

The lines of the plan are stored apart from the corners. Where walls are joined, or have an opening, the lines there are taken out. So a plan is drawn from these lines, and a model from the corners.

An opening has eight corners like a wall, then a u8 (1 opening, 2 door, 3 window), a u8 for its sign from 0 to 6, a u8 for the side of a door's hinge (1) and the way it opens (2), and four f64: height of its lower edge, its own height, and width and depth of a stop. The corners count: after some changes the two heights are out of date.

The lines of the sign for a door or window aren't stored, and the program draws them from its number.

| Kind | Sign |
|---|---|
| opening | 0 nothing, 1 a line along the outer side, 3 along both sides, 5 the same in line type 1. 2, 4 and 6 are 1, 3 and 5 with a middle line |
| door | 1 one leaf with its quarter circle, 2 two leaves, 3 two half leaves that open opposite ways, 4 one leaf in a frame, drawn in line type 1, 5 two leaves in a frame, 6 a leaf between posts |
| window | 1, 3 and 5 a frame with one, two or three panes. 2, 4 and 6 the same with a line along the inner side |

Frames are 8 cm deep, their posts 8 cm wide, and a pane is a line in the middle of the depth. They start at the outer side, or behind the stop. The posts between three panes have their centres at a third and two thirds of the width. With frames and posts a door's leaf is 8 cm in from the outer side. These signs were drawn from this description and compared with the EPS files the program writes, and every line is there.

### Rooms

Place of the text (6), font (22), f64 angle, height, width and two spaces (43), 128 bytes of name (83), 40 bytes of number (211), f64 factor for the area, such as 0.97 for plaster (251), height of the floor and of the ceiling (259, 267), four u8 for what is shown: area, volume, name, number (275), u32 number of points (279), and the points (283). A point 999, 999 ends an outline. Parts that are taken away go round the other way.

The area isn't stored: it is that of the outlines times the factor. A room isn't tied to its walls.

### Dimensions

| Offset | Content |
|---|---|
| 6 | font, 20 bytes |
| 27 | u8 way of writing: 0 architects', 1 m, 2 cm, 3 mm, 4 inches, 5 feet, 6 to 11 feet and inches down to 1/2 to 1/64 |
| 28 | u8 ends: 0 line, 1 circle, 2 arrow |
| 29 | f64 angle |
| 37 | f64 height of the figures, width, space between them, gap to the line |
| 69 | u8 pen and u8 line type of the figures |
| 71 | f64 length of the upright lines, in heights of the figures |
| 79 | u32 number of points |
| 83 | u8: 0 chain, 1 radius, 2 diameter, 3 heights, 4 angle |
| 84 | the points, ten f64 each |

A point of a chain has its place on the line, the place that was measured, the length to the point before, a typed figure instead of that, a second figure below the line, a zero, and how far the figure was moved. The other kinds use only the first two numbers. Radius: centre, point on the circle, end of the line. Diameter: centre, two ends. Heights: point zero, then the others. Angle: centre, start, end.

The marks have fixed sizes on paper. With figures of 2.5 mm the slanted line is 2 mm long and the circle has a radius of 0.335 mm. A height is marked with a triangle standing on its tip. The arc of an angle goes through its end point, and the start only gives the direction. The EPS files agree with all of this, and the screen with the twelve ways of writing. The architects' way writes 3.527 as 3.52 and a small raised 7.

A dimension follows a wall when it is changed, but nothing in the file ties them together. The program finds it because the place measured is the same as a corner of the wall.

### Hatchings

Pen and line type of the second lines (6, 7), a point on the first lines (8), a point on the second (24), angle and spacing of the first (40, 48) and of the second (56, 64), u32 number of points (72), u8 kind (76): 0 lines, 1 crossed lines, 2 dots, 3 a colour, which is at 77. The points start at 101, with 999, 999 after each outline. The later outlines are holes. The older `PATT` has no kind and colour, and its points start at 76.

### Solids

Name of the material (6, 40 bytes), u32 number of points (46), u32 number of faces (50), u8 1 for a flat face (54), a u32 for each face with its number of corners, the points, and the corners of all faces as u32, counted from 0. Stairs, roofs and window frames become such solids, and how they were made isn't kept.

A material is only a name. How it looks is in the program's folder.

## Open questions and notes

- What the program does with an element that needs more than 65,535 bytes
- The u32 at 8 in `PMSC`, the last 8 bytes of `LAYR`, and most of `PDXF` and `PHPG`

## Sources

- <https://discmaster.textfiles.com/browse/21649>
- Experiments with version 2.08
