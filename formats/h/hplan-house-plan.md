---
id: hplan-house-plan
name: "HPLAN house plan"
also_known_as: ["House Planning System"]
kinds: ["vector", "3D model or scene"]
extensions: ["pln", "ptn"]
mime_types: []
platforms: ["DOS", "NEC PC-98"]
developers: []
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "developer"]
---

# HPLAN house plan

Floor plans of houses from HPLAN, a Japanese shareware program for DOS and the PC-98. The plan has enough heights in it for the program to draw the house in perspective. `.PLN` is a plan. `.PTN` is a symbol, such as a bath or a flight of stairs.

## How to recognise it

It is plain text, and there is no signature. In a `.PLN` file the first line is five numbers with two decimals, and the second is eight whole numbers. Many other programs use the extension `.PLN`.

## Versions and variants

Only files from version 5.05 were seen.

## What opens it

HPLAN, which can also write DXF.

## Documentation

None found for the format. The manual, in Japanese, describes what the program can draw.

## Samples

- Nine plans, 24 symbols and three DXF files in [HPLAN 5.05b for DOS](https://discmaster.textfiles.com/search?q=hplan50v) on DiscMaster. `PLN1` and `PLN2` are there both as plans and as DXF.

## Original software

- [HPLAN 5.05b for DOS](https://discmaster.textfiles.com/search?q=hplan50v) and [for the PC-98](https://discmaster.textfiles.com/search?q=hplan50b) on DiscMaster

## Related formats

- [DXF](../d/dxf-drawing-interchange-format.md)

## Technical specification

No description was found. This was worked out from the samples. All nine plans were read to the last line, and the four that were drawn look right. In the two plans that also exist as DXF, all 95 arcs and circles are the same, and so are nearly all lines. The program was not run or taken apart.

The file is lines of text that end with CR and LF, in Shift JIS. Lengths are in millimetres, with y going **down** the sheet. The DXF files have y going up.

### Order

1. Width and depth of the site, distance between grid lines, thickness of outer walls, thickness of inner walls
2. Eight counts: outer walls, rooms, notes, fittings, roofs, dimensions, groups, loose shapes
3. Outer walls, rooms, notes, fittings, dimensions, groups, loose shapes, roofs. This is not the order of the counts

Every object begins with a number whose first digit is its kind. It counts up from 1001, 2001 and so on, and shapes go on from 9999 to 10000.

### Outer walls, 2001

- `2001`, thickness, height of the top, number of sides
- storey, height of the floor, x, y
- one line for each side: colour, line type, x1, y1, x2, y2

The sides form a closed outline, which is the outside of the wall. All storeys lie side by side on one sheet. The x and y in the second line are probably the point where they fit on top of each other: in the samples it is the same corner of the house in both storeys, also when a bay sticks out past it.

### Rooms, 3001

- `3001`, thickness, a number that is always 2000, number of sides, length of the name plus 1
- the sides, as for outer walls. They are the inside faces of the walls
- the name as a note, unless the length is 1

### Notes, 4001

A loose note has a line before it with the length of its text in bytes, plus 1. Then: number, colour, 1 for text that runs downwards, a number that is 0 or 1, size, x, y, text. The place is the middle of the text. In `PLN1`, sizes 6 and 7 are 270 and 315 mm in the DXF file, and size 1 is 450 mm.

### Fittings, 5001

- number, type, x1, y1, x2, y2, x3, y3, height above the floor, number of shapes
- storey, height of the fitting
- the shapes that draw it in the plan

The first two points are the ends in the wall, and the third says to which side it opens. The storey is 0 for fittings that are not on an outer wall. The first digit of the type is its kind:

| Type | Kind |
|---|---|
| 1xx | window |
| 2xx | door |
| 3xx | shutter or grille |
| 4xx | piece of wall or column, filled in |
| 6xx | bay window or balcony |

### Dimensions, 8001

Number, colour, 0 for a horizontal or 1 for an upright dimension, the two points, and a point on the dimension line. The measured length is not in the file.

### Groups, 1001

The number, the number of shapes, and the shapes. A placed symbol becomes a group. Its name is not kept.

### Shapes, 9001

One line with the number and the kind, and one with the values:

| Kind | Values |
|---|---|
| 10, line | colour, line type, x1, y1, x2, y2 |
| 20, circle | colour, line type, filled, x, y, radius |
| 30, arc | colour, line type, x, y, radius, start and end in degrees, counter-clockwise as seen on the sheet |
| 40, box | colour, line type, filled, x1, y1, x2, y2 |

### Roofs, 7001

- number, colour, storey, x, y, z, slope, direction, number of corners
- one line for each corner: x, y, z
- the normal of the plane: x, y, z and 1. Its length is not always 1

A roof is made of several flat pieces, each with its own number. The slope is the rise over a run of 10. The direction, 1 to 4, is the way in which it rises, but in 8 of the 36 pieces it isn't. In all 36, the slope agrees with the heights of the corners. In three pieces the normal is that of another slope, so work it out from the corners.

### Symbols

A `.PTN` file has one line with x, y, width, height and the number of shapes, and then the shapes. All 24 were read to the end.

## Open questions and notes

- The third value of a note, and the 2000 in a room
- The types of fittings below the first digit
- `.LON` files belong to a program for loans in the same package

## Sources

- Layout: worked out for this page from the samples on DiscMaster, December 2026
