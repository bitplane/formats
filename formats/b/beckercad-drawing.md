---
id: beckercad-drawing
name: "BeckerCAD drawing"
also_known_as: ["BCAD"]
kinds: ["vector"]
extensions: ["cad", "sym"]
mime_types: []
platforms: ["Atari ST"]
developers: ["Jürgen Meyer", "Data Becker", "Abacus"]
first_released: "~1988"
date_basis: "estimate, with a sourced limit of <=1989"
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

# BeckerCAD drawing

A drawing from BeckerCAD for the Atari ST, a 2D program for technical drawings by Jürgen Meyer. Data Becker sold it in German and Abacus in English.

The later BeckerCAD for Windows isn't covered here, and no file from it was compared.

## How to recognise it

A drawing starts with the line `"BCAD V1.2"`, with the quotation marks, and then a carriage return and a line feed. Both 1.2 and US-1.29 write that.

A symbol has no signature. It starts with 7 lines that are only numbers. The last is how many bytes come after them, and is 36 × (the first + 1).

## Versions and variants

| Extension | What it holds | Start |
|---|---|---|
| `.cad` | a drawing | 16 lines of text, then 12 columns of numbers |
| `.sym` | one symbol, to be placed in a drawing | 7 lines of text, then 9 columns of numbers |

## What opens it

| Program | What it does |
|---|---|
| BeckerCAD 1.2 and US-1.29 (Atari ST) | the original program |
| [oldcad](https://github.com/bitplane/oldcad) (Python) | reads drawings and symbols, writes drawings, and turns them into other formats |

## Documentation

- [The manual of US-1.29](https://www.atarimania.com/st/files/beckercad_us_1_29_abacus_software_manual.pdf) (Abacus, 1989): all the commands, not the bytes of the file
- [Notes and a reader](https://github.com/bitplane/old-software-notes/tree/master/beckercad-st), worked out from files that were made in the program

## Samples

- Drawings made in US-1.29, one for each kind of thing, with pictures of the screen, are in the [test data of oldcad](https://github.com/bitplane/oldcad/tree/master/tests/data/beckercad-st)

## Original software

- BeckerCAD US-1.29 (Atari ST, Abacus, 1989) is at [Atarimania](https://www.atarimania.com/), where its manual is too. It asked for no key when it was run for this page

## Related formats

- `.fnt`, a font made of lines, `.lib`, a library of symbols, and `.mac`, a macro, are other files of the same program

## Technical specification

No description was found. This was worked out from about 90 drawings that were made for it in US-1.29. Files with one number changed were then opened in the program, and its screen was measured. The program was not taken apart.

### The lines of text

| Line | What it is |
|---|---|
| 1 | `"BCAD V1.2"` |
| 2, 3 | the files of the two fonts, such as `"CADFONTS\STANDARD.FNT"`, or `""` |
| 4 | the paper, [below](#paper) |
| 5 | 1 if the paper stands upright, or 0 |
| 6 | how many objects there are |
| 7, 8 | the layer to draw on, and how many layers there are |
| 9 | the precision of dimensions: 1, 10, 100 or 1000 |
| 10 | metres for each step: `1.0E-06` at 1:1, `2.0E-06` at 1:2 |
| 11 | the unit, with a space before it: `" mm"`, `" cm"`, `" dm"`, `" m"`, `" inches"`, `" feet"`, `" yard"` or `" fathom"` |
| 12 | how many of those there are in a metre: 1000, 100, 10, 1, 39.37, 3.2786, 1.094 or 0.54645. The last three are a little off |
| 13 | the ends of dimension lines: 0 for arrows, 1 for slashes, 2 for rings |
| 14 | 0 if dimensions have the unit after the number, or 1 |
| 15 | not known. It differs between two copies of one drawing |
| 16 | how many bytes come after: 48 × (objects + 1) |

### The numbers

They're signed 32-bit integers with the high byte first. All the first numbers of the objects come first, then all the second ones, and so on. Each column has one more than there are objects, and that last one is whatever was in memory.

Places are in thousandths of a millimetre on the paper, from its top left corner, going right and down. In a symbol all the numbers are 1000 times as big, and the last three columns aren't there.

| Column | Line, circle | Letter | Dimension |
|---|---|---|---|
| 0 | the kind | 50 | 3000 |
| 1, 2 | start, or centre | top left corner of its cell | first point |
| 3, 4 | end, or radii across and down | height, and the code of the letter | second point |
| 5, 6 | angles of an arc | look, and 180 + its angle | the kind of dimension, and x of a third point |
| 7 | pen | width in halves of the height, 1 to 5 | y of the third point |
| 8 | 0 | 0 for the first font, 1 for the second | radius |
| 9 | group | group | group |
| 10 | layer | layer | layer |
| 11 | 1 if it was marked | the same | the same |

Kinds: 0 is empty, 1000 a line, 2000 a circle, an ellipse or a part of one, 17 a bit of a freehand line, 18 a line of a hatch.

- **Arcs** have whole degrees, going clockwise. They're drawn from the smaller number to the bigger one, whichever is first. One that goes past 0 has an end over 360. Two equal numbers only make a dot.
- **Pens** are the number of a width plus 100 times that of a pattern. The widths are as thin as it gets, 0.25, 0.35, 0.5 and 0.7 mm. The patterns on the screen, in dots on and off, are: solid; 8 8; 4 4; 1 15; 12 4; 11 2 1 2; 10 2 2 2; 9 1 2 1 2 1.
- **Letters** have a record each. The look is 1 for bold, 2 for italic, 4 for underlined, 8 for mirrored and 16 for proportional. Fonts are on a grid of 14 steps for the height of a capital. It starts one step from the left of its cell and stands 15 steps below the top. The next letter is 14 steps on, or 3 steps after the last line of a proportional one. Codes are the Atari's, but 130 is `ø`, 131 a square with a slash and 133 `°`.
- **Dimensions** only have their points, and the program works out the rest. Column 5 is 0 for a line below or right of what's measured, 1 above or left, both 9 mm away, 3 for one between the points, 2 for a diameter, 5 for a radius, 10 for an angle with its corner as the third point, 11 for a radius and 12 for a length with a bent line to the text. All of them have letters 3.5 mm tall.
- **The numbers** of dimensions are rounded to the decimals of line 9. When line 12 is exactly what the program writes for inches, feet, yards or fathoms, the part after the point then becomes the nearest fraction with a power of 2 that's no bigger than the precision: 8ths, 64ths or 512ths. The user can choose decimals for these, and the file doesn't say so. Inches and feet both get `"`, whatever line 14 says.
- The unit is known by line 12 and not by its name. With any other number there, such as 39.3701, dimensions stay as they were in the last drawing that was opened, and a program that was just started has decimals and the name in line 11.

The program takes up to 32,500 objects. A file with that many opened.

### Paper

Width and height in millimetres, lying down. The program stops when the number is 24 or more.

| Number | Size | Number | Size | Number | Size |
|---|---|---|---|---|---|
| 0 | 1189 × 841 | 8 | 450 × 330 | 16 | 1118 × 864 |
| 1 | 841 × 594 | 9 | 625 × 450 | 17 | 305 × 229 |
| 2 | 594 × 420 | 10 | 880 × 625 | 18 | 457 × 305 |
| 3 | 420 × 297 | 11 | 1230 × 880 | 19 | 610 × 457 |
| 4 | 297 × 210 | 12 | 279 × 216 | 20 | 914 × 610 |
| 5 | 210 × 148 | 13 | 432 × 279 | 21 | 1219 × 914 |
| 6 | 1000 × 707 | 14 | 559 × 432 | 22 | 1016 × 711 |
| 7 | 330 × 240 | 15 | 864 × 559 | 23 | 1067 × 762 |

## Open questions and notes

- What line 15 of the text is for
- What the four numbers in lines 2 to 5 of a symbol measure; they look like the box round it
- When the program first came out. Its version 1.2 is the oldest that was seen
- Hidden layers aren't in the file: all of them show when it's opened

## Sources

- [The manual of US-1.29](https://www.atarimania.com/st/files/beckercad_us_1_29_abacus_software_manual.pdf), for the names and the date of the English version
- [Notes on the program and its files](https://github.com/bitplane/old-software-notes/tree/master/beckercad-st)
- The program itself: its screen with about 100 small files, and what it saved
