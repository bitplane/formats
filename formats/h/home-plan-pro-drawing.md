---
id: home-plan-pro-drawing
name: "Home Plan Pro drawing"
also_known_as: ["HomePro"]
kinds: ["vector"]
extensions: ["pln", "clp"]
mime_types: []
platforms: ["Windows"]
developers: ["Home Plan Software"]
first_released: "<=2000"
date_basis: "sourced limit: version 4.3"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["homePlanPro5Plan"]
opened_by: "closed program only"
status: researched
needs: ["date"]
---

# Home Plan Pro drawing

Flat house plans from Home Plan Pro, a drawing program for Windows. All objects have the same size in the file.

## How to recognise it

A drawing begins with `10 40 42 0F 00 80 84 1E 00`, a clip file with `10 80 84 1E 00 40 42 0F 00`. At offset 37 stands the length of a text, and then the text: `HomePro`, `HPP v4.5`, or `HP Clip` in a clip file. The extension is `.pln`, or `.clp` for a clip file.

## Versions and variants

- `HomePro`: older drawings. The examples that came with version 5 are of this kind
- `HPP v4.5`: written by version 5.2.19

Objects from the older program stay as they are when the newer one saves the drawing, so one drawing can have both. Byte 57 is 0 in the old objects and 1 in the new ones, except that texts always have 0. The differences are given below.

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| Home Plan Pro (Windows, closed) | the original program |

## Documentation

None found.

## Samples

- 141 files on [DiscMaster](https://discmaster.textfiles.com/search?format=homePlanPro5Plan), most of them copies of the same examples

## Original software

- [Home Plan Pro 4.3](https://archive.org/details/hppro43_zip) (2000) at the Internet Archive
- Home Plan Pro 5, on [several discs at DiscMaster](https://discmaster.textfiles.com/search?format=homePlanPro5Plan)

## Related formats

None recorded yet.

## Technical specification

This was worked out from two sets of drawings. One is seven older samples with 2,599 objects. The other is 21 drawings with 230 objects, made in version 5.2.19 with known contents, and compared with what was drawn. The program was run for them, but not taken apart.

Numbers are little-endian i32. A text is a byte with its length, then the letters, and the offsets here are those of the length. The file is a row of records of 323 bytes. The first is the header, and each of the others is an object. There is nothing at the end. An empty drawing is only the header.

### Header

| Offset | Meaning |
|---|---|
| 0 | byte 16, then 1000000 and 2000000. The other way round in a clip file |
| 9 | 1, or 2 in a clip file |
| 13 | day it was saved, counted from 30 December 1899 |
| 33 | 1 if the program was set to metric when it saved, otherwise 0 |
| 37 | text, see above |
| 58 | units to a pixel of the screen when it was saved. 0 in most older drawings |

### Units

A drawing made in inches has 32 units to the inch. A metric one has 1 to the millimetre. The mark at 33 is the only sign of which it is, and **it can be wrong**. The program doesn't look at it when it opens a drawing. A metric drawing opened in inch mode keeps its numbers, and is saved with 0 at 33. A reader should say that the unit is uncertain.

Y goes down.

### Object

| Offset | Type | Meaning |
|---|---|---|
| 0 | byte | kind |
| 1 | 4 numbers | x and y, then a second x and y |
| 17 | number | line width: 1, 3 or 5. Older objects have 0, 1, 2, 4 and 7 |
| 21 | byte | line style: 0 solid, 1 dashes, 2 dots, 3 dash and dot, 4 dash and two dots |
| 22 | byte | 4 in all |
| 25 | 4 bytes | line colour: red, green, blue, 0 |
| 29 | number | in a filled polygon, 244 hides the outline. In a scaled pattern, 1 is level and 2 upright |
| 33 | number | 1 in all |
| 37 | text | name of the layer, up to 10 letters |
| 49 | 4 bytes | fill colour: red, green, blue, 0. Not in texts |
| 53 | number | fill pattern, -1 for none |
| 57 | byte | 0 in old objects and in texts, 1 in the others |
| 58 | | depends on the kind |
| 322 | byte | number of points from 58 on |

In old objects the two colours are small numbers instead, nearly always 4 for the line and 15 for the fill. The lists were found by opening such objects in version 5.2.19, and lines and fills have different ones:

| Number | Line, at 25 | Fill, at 49 |
|---|---|---|
| 0 to 7 | black, maroon, green, olive, navy, purple, teal, grey | the same |
| 8 to 15 | silver, red, lime, yellow, blue, fuchsia, aqua, white | red, lime, yellow, blue, aqua, white, black, black |

Saving a copy does not change these numbers into colours.

A layer is only the name in its objects. Whether it is switched off is not saved.

All points from offset 58 on count from the first point of the object.

| Kind | Object | From offset 58 |
|---|---|---|
| 0 | line, between the two points | |
| 1 | dimension between the two points. No text is stored | at 186: 0 for arrows, 1 for slanted ends |
| 2 | ellipse around the first point | radius across, radius down, angle in degrees, clockwise |
| 3 | rectangle | 4 corners |
| 4 | rectangle with a scaled pattern | 4 corners. At 90 and 94 the sizes of the pattern in inches |
| 5 | text | see below |
| 6 | door with its swing | hinge, end of the closed door, end of the open door |
| 7 | arc | start, end, a point on the arc between them |
| 8 | polygon | up to 32 points |
| 9 | filled polygon | up to 32 points |
| 10 | wall | see below |
| 12 | white rectangle that hides what is under it | 4 corners |
| 13 | window | 4 corners of the pane. In new objects then 4 corners of a box 5 times as wide |
| 14 | ready-made figure | page, place on the page, scale in percent across and down, angle in degrees |
| 34 | picture | at 102 the path of the file. The first two points are its corners |
| 35 | Bezier curve | start, end, handle of the start, handle of the end |
| 36 | polygon with a scaled pattern | points. At 314 and 318 the sizes of the pattern |

The figures are in the program and the pictures in files of their own, not in the drawing.

### Fill patterns

| Number | Pattern |
|---|---|
| -1 | none |
| 0 | solid, in the fill colour |
| 1 | solid white |
| 15 to 92 | hatching: 15 + 13 x kind + colour. The kinds are falling, rising, squares, crossed at an angle, level, upright. The colours are black, maroon, green, olive, navy, purple, teal, grey, red, lime, yellow, blue, aqua |
| 93 to 131 | 39 small patterns, in the line colour on the fill colour |

Six of the 78 hatchings were checked. Kinds 4 and 36 have numbers of their own: 13 bricks, 14 blocks, 15 siding, 16 tiles, 17 shingles, 18 framing.

### Wall

The line from the first point to the second is one side of the wall. The wall lies to the right of it, seen on the way from the first to the second, or to the left if the thickness is negative.

| Offset | Meaning |
|---|---|
| 53 | 1 solid, 2 and 3 hatched to the right and left, 4 framing, 5 crossed, 6 cavity, 7 insulation, 8 its length as a dimension |
| 58 | 4 corners. The last two are wrong |
| 90, 94 | spacing and thickness of the framing, in inches |
| 98 | thickness in whole inches |
| 102 | thickness, in 1/32 inch |

Work out the last two corners from the thickness at 102. As stored, they are 32 times too far away, or lie on the first two. In the one metric wall they were 25 times too far, 102 had 192 and 98 had 7, so 102 is probably in millimetres there.

Older drawings have no walls of this kind, only plain lines.

### Text

The first point is where the text starts. The second is as far away as the text is wide and high.

| Offset | Meaning |
|---|---|
| 49 | height in pixels at 96 to the inch, negative. Not in `HomePro` drawings |
| 58 | text, name of the font |
| 82, 86 | colour, twice. `08 00 00 80` is the standard colour |
| 90 | size in points |
| 94 | angle in tenths of a degree, anticlockwise. Level text has 0 or 3600 |
| 98, 99, 100 | bold, slanted, underlined |
| 102 | text, the words |

Each line of a text is an object of its own. `PrintScale`, `CurrentDate` and `CurrentTime` stand in the file as they are. The program probably fills them in.

### DXF from the program

One unit in its DXF files is one pixel of the screen, at the zoom of the moment. It is not an inch or a millimetre, so the size of the plan is lost.

## Open questions and notes

- Kind 11 was in none of the drawings
- Which numbers the pages of figures have. 1 furniture, 2 kitchen, 4 bath, 8 utilities, 9 plumbing and 18 windows are known

## Sources

- [Home Plan Pro 4.3](https://archive.org/details/hppro43_zip), whose program is of 13 June 2000: date and maker. Whether this version already wrote the layout described here was not looked at
- <https://discmaster.textfiles.com/search?format=homePlanPro5Plan>
- [dexvert](https://github.com/Sembiance/dexvert), which names the format `homePlanPro5Plan`
- 21 drawings with known contents, made in Home Plan Pro 5.2.19 for this purpose, December 2026
