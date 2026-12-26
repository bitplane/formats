---
id: isoptikon-drawing
name: "Isoptikon drawing"
also_known_as: []
kinds: ["vector"]
extensions: ["iso"]
mime_types: []
platforms: ["Windows"]
developers: ["University of Crete"]
first_released: "1998"
date_basis: "sourced limit: the oldest dated version in the program's readme"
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

# Isoptikon drawing

**This `.iso` is not a CD image.** It's a drawing of plane geometry from Isoptikon, a free Windows program of the University of Crete for Euclidean geometry. It draws tangents, circles through three points and the like, and "isoptic" curves: all points from which two segments are seen at the same angle.

Shapes are stored finished. A file doesn't say that a line is a tangent or that a circle goes through three points. Only curves made from a formula, and the isoptic curves, keep how they were made.

## How to recognise it

After a u16 count, the file has the bytes `FF FF 01 00 05 00` and the text `CAxes`. So `CAxes` stands at byte 8. An ISO 9660 image is much larger and has `CD001` at byte 32,769.

## Versions and variants

Files of version 2.0 (August 1999) and older ones that come with it were read. The one difference known is the graph of a function. It was a class of version 1 before 2.0 and is version 2 since.

## What opens it

| Program | What it does |
|---|---|
| Isoptikon (Windows, closed) | the original program. It exports EMF and BMP |

No open reader was found.

## Documentation

The program has a help file, which doesn't describe the format.

## Samples

The package below has 14 samples and 21 tutorials.

## Original software

- `isoptik2.zip`, version 2.0, in the folder `disc4/cad` of [CICA 32 for Windows, October 1999, disc 4](https://discmaster.textfiles.com/browse/10270). Free for use that isn't commercial

## Related formats

- [3rd PlanIt layout](../0-9/3rd-planit-layout.md) is the same kind of object archive, from Microsoft's MFC library

## Technical specification

Checked on 33 files with known contents and on the 35 of the makers, all read to the last byte. "Seen" means that it's always so in these files but was not varied.

### Structure

Low byte first. Decimal numbers are f64. The file is an archive of the MFC class `CArchive`, without a header: a u16 number of objects, then the objects, and nothing after them.

Each object starts with a u16 tag:

| Tag | Meaning |
|---|---|
| `FFFF` | a class that's new in this file: u16 version, u16 length, name of the class |
| high bit set | a class that was named before. The other 15 bits are its number |

Numbers count from 1, one for each new class and one for each object, in the order they come. The `Compo` pieces inside curves count too.

`CAxes` is always first, and there is one. The others are in drawing order, so the last lies on top.

A string is a length byte and the characters. If the byte is 255, the length follows as u16. Texts are in the Windows code page of the machine, 1253 in the makers' files.

A colour is four bytes: red, green, blue, 0.

### Units

Places are in units of the drawing, with x to the right and y up from the origin of the axes. The program calls the unit cm, but it's only a number of screen dots. Line widths are in dots. Angles are in radians, counter-clockwise.

**x and y can have units of different size.** A circle is then still stored as a circle, with one radius, and the program shows it as an oval.

### Start of every object

| Size | Meaning |
|---|---|
| 4 × f64 | box: left, top, right, bottom. Top is the larger |
| u16 | 1 if it was selected when saved |

Texts and pictures are placed by the box. For other objects it isn't needed. The box of an arc is that of its whole circle.

### CAxes, the sheet

| Size | Meaning |
|---|---|
| f64 | 1.0 (seen) |
| 2 × i32 | origin, in dots from the left and top of the sheet |
| 2 × i32 | dots in a unit of x and of y |
| 2 × i32 | width and height of the sheet in dots |
| 2 × f64 | marks in a unit of x and of y |
| i32 | 0 no axes, 1 axes without numbers, 2 with numbers |
| 4 | colour of the axes |

A new sheet is 760 by 1000 dots with 50 dots to a unit.

### Look

Shapes and curves go on with:

| Size | Meaning |
|---|---|
| u16 | 1 if the outline is drawn |
| i32 | line style: 0 solid, 1 dashed, 2 dotted, 3 dash and dot, 4 dash and two dots |
| i32 | width in dots |
| i32 | 2 (seen) |
| 4 | colour |
| u16 | 1 if it's filled |
| i32 | 0, solid (seen) |
| 4 | fill colour |
| i32 | 0 (seen) |

The program shows line styles only at a width of 1. Arcs, angles and segments can be marked as filled, but it doesn't fill them.

### Shapes

After the look come an i32 number of points and the points, two f64 each. Then:

| Class | Points | After them |
|---|---|---|
| `CSegmentObj` | both ends | |
| `CLine` | where an endless line meets the edges of the sheet | |
| `CCircleObj` | centre, a point on it | f64 radius |
| `CArcObj` | centre, start, end, middle of the arc | f64 radius, f64 angle from start to end, negative if clockwise |
| `CPointObj` | centre, a point on the edge of its mark | f64 radius of the mark, i32 mark: 0 circle and cross, 1 cross, 2 circle |
| `CAngle` | end of one side, corner, end of the other | |
| `CTriangle` | three corners | |
| `CRectObj` | four corners | i32 kind: 10000 parallelogram, 10010 upright rectangle, 10030 turned rectangle, 10050 rhombus, 301 trapezium, 0 a frame made by the program |
| `CPolyObj` | the corners | its centre, two f64 |

Points can be infinite or not a number, and then their box is too. A script that divided by zero left 20 of them in a file. The program shows nothing for them and gives no message.

On the screen the program puts small crosses in the middle of circles, arcs and polygons. They aren't in the file.

### CTextObj

After the start of the object, without a look:

| Size | Meaning |
|---|---|
| u16 | 0 (seen) |
| i32 | size in points, at 96 dots an inch |
| i32 | 0 left, 1 centred, 2 right |
| 4 × u8 | bold, italic, underlined, struck out |
| 4 | colour |
| string | font |
| string | text, with CR LF between lines |

The text starts at the top of the box and is wrapped at its right side. Breaks that come from wrapping aren't stored. Text can't be turned.

### Curves from a formula

`CCurve` has a formula for x and y, `CGraphObj` one for y. After the look:

| Size | Meaning |
|---|---|
| i32 | 0 (seen) |
| u16 | number of pieces |
| varies | the pieces. Each is a `Compo` object: u16 0, i32 number of points, the points |
| i32 | 1 for a curve, 0 for a graph |
| i32 | which formula of the text, from 0 |
| i32 | number of steps |
| 2 × f64 | first and last value of t or x |
| f64 | angle it was turned by |
| f64 | scale |
| twice | a matrix: i32 3, i32 3, nine f64, row by row |
| i32 | number of named values |
| varies | each: string name, i32 1, f64 value |
| string | text of the formulas, such as `Real a = 3, b = 1.5; Point Oval(Real t) = (a*cos(t), b*sin(t));` |

**The pieces are the finished curve.** Join the points of each piece by straight lines. Nothing has to be worked out.

The formula is of use for a finer curve. With M1 and M2 the two matrices in this order:

place = M1 · (scale · (M2 · point of the formula))

M1 turns and moves, M2 mirrors. The points of 13 curves and graphs come out within 10⁻¹³ this way. Some care is needed:

- The last point can be missing. A curve with 12 steps had 12 points, not 13, and stays open
- A graph is cut into pieces where it jumps. How far it may jump isn't in the file
- Points outside the sheet are left out
- The named values count, not those in the text, which is what was first typed

In a version 1 `CGraphObj` one string follows the pieces: the formula, a line break and five numbers. The makers' files have three of these.

### Isoptic curves

`CIsopticOne`, `CIsopticTwo`, `CIsopticSingular` and `CIsopticConic`. After the look and the pieces, stored as above:

| Size | Meaning |
|---|---|
| 8 × f64 | ends A, B, C and D of the two segments. In the singular one the common corner is there twice |
| 6 × f64 | 0 (seen) |
| 4 × f64 | a turn, as two rows |
| 2 × f64 | centre |
| 7 × f64 | four numbers, then a, b and c |
| i32 | -1 (seen) |

The pieces are the finished curve here too. With (x, y) = turn · (place - centre) it is

(x² + y²)(x - a) + b·x + c·y = 0

and for `CIsopticConic` x² - y² = a. In the cubic ones, the four numbers before a are the x where the curve turns back, with 0 for places that aren't used. The ends of the segments lie on the curve. Of 4,539 stored points all but 44 lie on it exactly, and the worst is 0.03 off. The segments themselves are separate objects.

### Pictures

| Class | After the start of the object |
|---|---|
| `CMetaObj` | i32 size, then a whole EMF file |
| `CPict` | i32 size of the head, then a `BITMAPINFOHEADER` with its colours, then the dots as in a BMP |

Both are stretched to the box.

### Exported EMF

A user draws a frame for the export. Shapes outside it are hidden, but they are still in the EMF. The description of the EMF ends with a few characters of the program's memory, and so does that of an EMF inside a drawing.

## Open questions and notes

- What the first number of the axes, the six zeros and the last number of the isoptic curves are for
- The four numbers before a in `CIsopticConic`
- Other fills and pens. The program offers none, so they are probably never there

## Sources

- <https://discmaster.textfiles.com/browse/10270>
- Experiments with the program
