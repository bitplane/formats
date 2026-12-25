---
id: student-cad2-drawing
name: "STudent-CAD2 drawing"
also_known_as: ["STudent-CAD ZEI"]
kinds: ["vector"]
extensions: ["zei"]
mime_types: []
platforms: ["Atari ST"]
developers: ["Uwe Gohlke Software"]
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

# STudent-CAD2 drawing

Flat drawings from STudent-CAD2, a small CAD program for the Atari ST with German menus. The extension is short for "Zeichnung", drawing. Libraries of symbols are the same kind of file.

## How to recognise it

There is no signature. The file is a row of records of 110 bytes, so its size is a multiple of 110. An empty drawing has no bytes at all. In every record the u16 at 36 is 1 or 2, high byte first, and where it is 2, the u16 at 58 is below 18.

## Versions and variants

Only files from version 3.5d (1990) were looked at. Drawings from before version 3.0 have another layout, and the program comes with a converter for them.

## What opens it

| Program | What it does |
|---|---|
| STudent-CAD2 (Atari ST, closed) | the original program |

## Documentation

The disk of the program has the declaration of its types in Pascal, for people who write add-ons. It names the fields, but not what their numbers mean, and it lacks one.

## Samples

Seven libraries and samples come with the program.

## Original software

- STudent-CAD2 3.5d, on [DiscMaster](https://discmaster.textfiles.com/browse/10761), as `serie_p/p_2094/p_2094.zip`. It may be copied

## Related formats

None recorded yet.

## Technical specification

This was worked out from 23 drawings made for the purpose in version 3.5d, together with the declaration on the disk, and tested on the seven files of the maker. All records read, and every object that says it is in a symbol finds it.

Numbers are 16 or 32 bits with the high byte first. There are no fractions. In every pair **y comes before x**. y goes down, and 0, 0 is the upper left corner of the sheet. Angles are in tenths of a degree, anticlockwise from the right.

One unit is 0.01 mm when the program is set to centimetres at 1:1. But neither the unit nor the scale is in the file: the same drawing made in cm at 1:100 and in m at 1:10 gives the same bytes. Size of the sheet, zoom and grid aren't there either.

### Every record

| Offset | Content |
|---|---|
| 0 | i16 y, i16 x |
| 4 | u32 number: the address where the object was in memory. Copies of simple objects can have the same one |
| 8 | u32 number of the symbol that it is in, or 0 |
| 12, 16 | u32 numbers of the record before and after. They can be 0 or point to nothing, so leave them out |
| 20 | u16: bit 0 picked, bit 1 visible |
| 22 | name, 12 letters filled up with spaces, and a zero. Only symbols have one; others can have leftovers here |
| 36 | u16: 1 symbol, 2 simple object |

A **symbol** ("Makro") has the other corner of its box at 54, y and x. It is only a named group. Its objects have their own finished places, and symbols can be in symbols. A copy is a second full set of records, and turning or scaling changes the numbers of every object. If a symbol is loaded from another file, nothing says so afterwards.

The members of a symbol can come before or after it, so read all records first.

### Simple object

| Offset | Content |
|---|---|
| 42 | u16 line type: 0 or 1 solid, 2 long dashes, 3 dots, 4 dash and dot, 5 dashes, 6 dash and two dots |
| 44 | u16 line width in dots of the screen: 0 or 1, 3, 5, 7, 9 |
| 46, 48 | u16 end and start of the line: 1 arrow, 2 round, 0 or 3 flat |
| 50 | u16: 1 when a filled shape has an outline. This is the field that the declaration lacks |
| 52 | u16 number of the pattern |
| 54 | u16 colour, always 1 |
| 56 | u16 filling: 0 none, 2 patterns 1 to 24, 3 hatchings 1 to 12, 4 the program's own picture. These are the numbers of the Atari's graphics system. The program's screen shows a pattern of its own for each number, 8 is solid black |
| 58 | u16 kind |
| 60 | what the kind needs |

| Kind | Shape | From 60 |
|---|---|---|
| 0, 12 | rectangle, filled and not | the other corner: y, x |
| 1, 13 | rectangle with round corners, filled and not | the same |
| 2, 14 | circle, filled and not | radius |
| 3, 15 | ellipse, filled and not | radius in y, radius in x |
| 4 | piece of a circle, filled | end angle, start angle, radius |
| 5 | piece of an ellipse, filled | end angle, start angle, radius in y, radius in x |
| 6 | arc | as 4 |
| 7 | arc of an ellipse | as 5 |
| 8 | line | the other end: y, x |
| 11 | text | see below |

The place of circles, ellipses and arcs is their centre. Arcs run anticlockwise from start to end. The corners of a rectangle can be in any order. The declaration also has 9 and 10 for lines, and 16 and 17 for pieces without filling, but the program has no way to draw them.

**Text:** up to 39 letters and a zero from 60. Behind the zero there can be the end of an older text. The place is the left end of the foot line. At 100 the angle, only quarter turns; at 102 the style, added up: 1 bold, 2 light, 4 slanted, 8 underlined, 16 outline, 32 shadow (the program's screen shows this one as plain text); at 106 the height in points of the screen: 4, 9, 12, 18, 24 or 30.

### Sizes that belong to the screen

Widths of lines, heights of text, and the radius of round corners are in dots of the screen, and stay the same at every zoom. They have no size on the sheet. Round corners are always 10 dots, which isn't in the file. When the program shows a drawing at its factor 1.0, one dot is 10 units, so with that number a picture comes out like the program's.

## Open questions and notes

- The layout before version 3.0
- How patterns 3 and 20 and hatching 10 look. No drawing seen has them
- Two numbers of a text, at 104 and 108. The first is 3 in two samples and else 0, the second always 0

## Sources

- <https://discmaster.textfiles.com/browse/10761>
- Experiments with version 3.5d
