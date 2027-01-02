---
id: aegis-draw
name: "Aegis Draw (Amiga)"
also_known_as: ["Aegis Draw Plus", "Aegis Draw 2000"]
kinds: ["vector"]
extensions: ["draw1", "drawing", "part"]
mime_types: []
platforms: ["Amiga"]
developers: ["Aegis Development"]
first_released: "1985"
date_basis: "estimate, with a sourced limit of <=1986"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Aegis Draw (Amiga)

Drawings from Aegis Draw, an early computer-aided drawing program for the Amiga. The files are plain text, and the maker published the full layout in 1986.

## How to recognise it

The file starts with a number written as text, which tells what kind of file it is:

| Text | File | Source |
|---|---|---|
| `32086` | drawing of the first program | 1986 book |
| `40186` | part (a reusable piece) of the first program | 1986 book |
| `81086` | drawing of Draw Plus 2.01 and Draw 2000 1.00 | files saved by both |
| `81186` | part of the same two | files saved by both |
| `42586` | plotter definition | both |
| `111786` | program settings | TrID |
| `31091` | drawing, Aegis Draw 2000 version 2 | TrID |

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Aegis Draw | by 1986 | Numbers 32086 and 40186 | [Inside Aegis Draw](https://archive.org/details/Inside_Aegis_Draw_1986_Aegis_Development_first_edition) |
| Aegis Draw Plus 2.01 | 1985 on its screen | Numbers 81086 and 81186, and ellipses. It opens a drawing that starts with 32086 and saves it as 81086 | checked with the program |
| Aegis Draw 2000 1.00 | 1988 | The same layout, with other sizes for the elements | files saved by the program |
| Aegis Draw 2000, 2.x | not found | Number 31091 | [TrID](https://mark0.net/soft-trid-e.html) |

## What opens it

| Program | What it does |
|---|---|
| Aegis Draw (closed, Amiga) | the original program |
| [oldcad](https://github.com/bitplane/oldcad) (open source, Python) | reads drawings and parts of all but Draw 2000 version 2, writes drawings that Draw Plus 2.01 opens |

## Documentation

- [Inside Aegis Draw](https://archive.org/details/Inside_Aegis_Draw_1986_Aegis_Development_first_edition), 1986, Appendix C: the file format, element by element. The page scan and its text are on archive.org

## Samples

- [oldcad's test data](https://github.com/bitplane/oldcad/tree/master/tests/data): drawings from Draw Plus 2.01 and Draw 2000 1.00 with one thing in each, and the programs' plots and pictures of them

## Original software

- [Aegis Draw Plus 2.0](https://archive.org/details/Aegis_DRAW_Plus_v2.0_1985_Aegis) and [2.01](https://archive.org/details/Aegis_DRAW_Plus_v2.01_1985_Aegis) (Amiga, full program) at the Internet Archive, which gives the year 1985
- [Aegis Draw demo](https://m68k.aminet.net/gfx/misc/AegisDrawDemo.readme) on Aminet; saving is turned off

## Related formats

None recorded yet.

## Technical specification

From Appendix C of *Inside Aegis Draw*, and from files, screens and plots of Draw Plus 2.01 and Draw 2000 1.00. The file is ASCII text made of whole numbers, decimal numbers and quoted strings, separated by spaces or line ends. Inside a string, a backslash means the next character is taken as it is. The programs write 6 digits.

    81086 x y width height 0 scale "name"
    0 state "part name" left bottom right top   elements   -1
    -1
    elements
    -1

The first line has the part of the drawing that the program shows, and the scale, which is how many units go into an inch on paper. Any number of parts can follow, and -1 ends their list. A part's state is 65535 if it was taken apart. A part file is `81186`, the state, the name, the box and the elements of one part, and -1.

Every element starts with its type, its size in the program's memory, a bounding box (left, bottom, right, top), colour (0 to 15), layer, pattern, line weight (0 to 3, for 1 to 4 dots) and flags (1 filled, 2 smoothed, 8 freehand). Then:

| Type | Element | Data | Size in Draw Plus | in Draw 2000 |
|---|---|---|---|---|
| 1 | path | for each point, 1 and x, y; then 0. A closed one ends where it starts | 36 | 52 |
| 2 | circle | centre, radius | 44 | 72 |
| 3 | text | corner, letter width and height, angle, string | 56 | 92 |
| 4 | dimension | two points, letter width and height | 56 | 96 |
| 5 | part | name, position, scale across and up, angle, flags | 60 | 96 |
| 6 | arc | centre, radius, start and end angle | 52 | 88 |
| 7 | ellipse | centre, two radii, angle | 52 | 88 |

Angles are in radians, counter-clockwise from the right. Later elements are on top. The program keeps the boxes that it's given.

- **Layers** are 0 to 249, which the program calls A0 to Y0, then A1 to Y1 and so on up to Y9. Which ones are hidden isn't in the file. It shows the first 16 when it starts.
- **Colours** are numbers in a palette that isn't in the file. Number 1 is the paper: white in Draw Plus, grey in Draw 2000.
- **Patterns** are one of 9 types of line, or one of 8 fills if the element is filled. The first is solid in both. The others are see-through, and a filled shape has a thin edge in its own colour.
- **Texts** have letters in cells of the width and height that's given. The corner is the bottom left of the first cell, and the letters stand a quarter of the height above it. Capitals are 11/16 of the height. A negative size mirrors them.
- **Smoothed paths** are cubic Bézier curves through the points. The tangent at a point is the way from the point before it to the one after it. With the lengths as |dx| + |dy|, each tangent is as long as the piece of the path that it's for. The ends of an open path use their own piece, and a closed one goes round.
- **Dimensions** have no number in the file. The program writes the length, rounded to 4 places without noughts at the end, or in feet and inches if that's what's set. It always goes from left to right or upwards. The line is half a letter's height to the left of the points, arrows are twice as long as a letter is wide and half as high as one, and there's a gap of one letter on both sides of the number.
- **Copies of a part** that are stretched have plain paths stretched, but circles stay round, with the radius times the scale up. Arcs stay round through their moved start, and ellipses and letters don't slant. Dimensions get the new length, with letters of the old size.
- **Parts in parts** make Draw Plus 2.01 crash.

## Open questions and notes

- The layout that starts with 31091, from version 2 of Draw 2000, hasn't been looked at.
- `40186` was read from a machine-read scan, and should be checked against the page picture. Draw Plus opens `32086`.
- The extension `.draw1` comes from an older list without a source, `.drawing` from TrID. Most of TrID's samples have none.

## Sources

- Date: <https://archive.org/details/Aegis_DRAW_Plus_v2.0_1985_Aegis>
- [Inside Aegis Draw, 1986](https://archive.org/details/Inside_Aegis_Draw_1986_Aegis_Development_first_edition), read through its text copy
- [Aminet: AegisDrawDemo](https://m68k.aminet.net/gfx/misc/AegisDrawDemo.readme)
- [TrID definitions](https://mark0.net/soft-trid-e.html): the `Aegis Draw` entries
- [Aegis Draw Plus 2.0](https://archive.org/details/Aegis_DRAW_Plus_v2.0_1985_Aegis)
- [Aegis Draw Plus 2.01](https://archive.org/details/Aegis_DRAW_Plus_v2.01_1985_Aegis)
