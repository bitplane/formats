---
id: bcad-drawing
name: "bCAD drawing (version 1)"
also_known_as: ["BDF", "bCAD macro"]
kinds: ["vector"]
extensions: ["bdf", "mcr"]
mime_types: []
platforms: ["DOS"]
developers: ["ProPro Group"]
first_released: "1993"
date_basis: "sourced limit: date of the program file of version 1.00"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples"]
---

# bCAD drawing (version 1)

bCAD is a CAD program from Novosibirsk. Version 1.00 for DOS draws in 2D only. This page is about its drawings, `.bdf`, and its macros, `.mcr`.

**Two other things have the same name:**

- `.bdf` is much better known as the [bitmap font format](../g/glyph-bitmap-distribution-format.md) of Adobe and the X Window System, which is text and starts with `STARTFONT`.
- Later versions of bCAD write another layout under `.bdf`. See "Versions and variants".

## How to recognise it

There is no signature. The first three numbers, each 4 bytes with the lowest first, are 1, 100 and the number of layers. For a drawing with one layer that's `01 00 00 00 64 00 00 00 01 00 00 00`, and the name of the first layer follows, usually `default`. A macro has 0 as the third number. As there are no checks in the file, read it to the end: a good one ends exactly there.

## Versions and variants

| Version | First numbers | Layout |
|---|---|---|
| 1.00 (1993, DOS) | 1, 100, number of layers | described here |
| 2.0H (DOS) and 3 (Windows 95) | 1, 112, 0 | chunks with a tag, with names such as `LINEPATT`, `MATRPATT` and `FONTPATT` in them. Nobody seems to have worked it out |

The program went on to version 4.1 in 2019, and its own format was still called BDF then.

## What opens it

| Program | What it does |
|---|---|
| bCAD 1.00 (DOS, closed) | the original program. It also writes DXF and PCX, with the losses listed below |

No open reader was found.

## Documentation

None found.

## Samples

One drawing comes with version 1.00, in the archive below. Versions 2.0H and 3 come with drawings in the later layout.

## Original software

- bCAD 1.00, shareware edition: `bcad100.zip` in the folder `cad_gen` of the CD [ASME Mechanical Engineering Toolkit 1997 December](https://discmaster.textfiles.com/browse/5610)
- bCAD 2.0H, a preview: [`bcad20.zip`](https://discmaster.textfiles.com/browse/10846)
- bCAD 3 is on the disc of [PC Format 75](https://discmaster.textfiles.com/browse/16120)

## Related formats

None known.

## Technical specification

Checked on 89 drawings and two macros with known contents, against the DXF files that the program wrote for 81 of them and nine of its pictures. "Guess" marks what isn't checked.

### Basics

- `int` is a whole number of 32 bits and `float` a floating point number of 32 bits, both with the lowest byte first.
- A point is three floats: x, y, z. y goes up. z is 0, apart from leftovers in dimensions, and can be ignored.
- Lengths are millimetres at full size, also in a drawing made in inches. Nothing in the file says which unit was set.
- Angles are radians, anticlockwise.
- **Records have no length and no tag.** A reader can't skip one that it doesn't know. It has to stop there.

### File

| Type | Content |
|---|---|
| int | 1 |
| int | 100, the version |
| int | number of layers, at least 1 |
| | the layers |

Nothing follows the last layer. An empty drawing is 60 bytes.

A macro (`.mcr`) has 1, 100, 0, then the point 0,0,0, then the base point, then the eight lists of a single layer without a name. The objects are stored where they were drawn. The program moves them by the difference between the base point and the place that the user picks.

### Layer

| Type | Content |
|---|---|
| 16 bytes | name, ended by a zero byte. The bytes after it may be rubbish |
| list 1 | always empty |
| list 2 | circles |
| list 3 | arcs |
| list 4 | always empty |
| list 5 | polylines, which include lines, boxes and arrow heads |
| list 6 | texts |
| list 7 | always empty |
| list 8 | groups |

A list is an int with the number of records, then the records. The newest layer comes first and `default` last, in a drawing that was never reopened. Inside a list the oldest object is first. As circles, arcs, lines and texts are in separate lists, the order between them is lost.

The file doesn't say which layer was in use or which ones were hidden.

### Pieces

Every object holds its shape and also the straight steps that were drawn on the screen. They're called pieces here:

| Type | Content |
|---|---|
| int | number of pieces, 0 if the object is drawn as its points say |
| | each piece: an int with the number of points, then the points |

A whole circle is one piece of 37 points, in steps of 10 degrees. A dashed line or circle has a piece for each dash, and a text has the strokes of its letters. The dash settings aren't in the file.

**If there are pieces, they are right and the shape may be wrong.** Some tools change only the pieces:

| Tool | What the shape still says |
|---|---|
| enlarge | the old radius of a circle. One drawn with 22.5 still says 15 |
| stretch in one direction | the old circle, arc or size of letters. The pieces of the circle are an ellipse |
| turn or mirror a text | angle 0. Only the corner has moved |

To test a circle, compare its radius with the distances from the centre to the points of its pieces. If they all agree, the radius is right. If they agree with each other but not with the radius, use the distance. The ends of dashes can lie up to 0.4% inside, because they're on the 36 straight steps.

### Circle

| Type | Content |
|---|---|
| point | centre |
| float | radius |
| | pieces |
| int | line type |
| int | colour |

### Arc

| Type | Content |
|---|---|
| 3 points | start, a point on the way, end |
| | pieces |
| int | line type |
| int | colour |

The arc may run either way round.

### Polyline

| Type | Content |
|---|---|
| int | number of points |
| points | **the last one first** |
| | pieces |
| int | 0 straight, 1 a smooth curve through the points, 2 filled |
| int | line type |
| int | colour |

A closed shape repeats its first point. The filled ones are arrow heads and solid hatching. Two of the hatchings consist of lines with type 0, continuous, whose pieces are dashes. A smooth curve that was made straight again keeps a copy of its points as a piece.

### Text

| Type | Content |
|---|---|
| int | number of letters |
| bytes | the letters, without a zero at the end. Byte 4 is the diameter sign and byte 7 the degree sign |
| | pieces, the strokes |
| point | lower left corner |
| 2 floats | width and height of a letter |
| float | angle |
| float | slant. 10 degrees leans to the right, 345 degrees to the left |
| int | colour |

No font is named. Letters above 127 weren't tried. They're probably in code page 866 (guess).

### Group

The lists 1 to 7 of a layer, without a name. A group can't hold another group. Hatchings and dimensions are groups too, and nothing marks them as such. A length is two arrow heads, four lines and three texts: the number and the two tolerances, which are empty texts if none were given.

### Every saving turns the drawing around

When a drawing is opened and saved again, these are stored in the opposite order:

- the layers
- the points of polylines, the pieces and the points in them
- **the letters of every text**, so `Back plate` becomes `etalp kcaB`

The next opening and saving turns them back. The objects in a list keep their order. The outline of solid hatching keeps its direction, but starts one corner further on. The screen looks right in both states, because it shows the strokes.

To find out whether a text is backwards, look at its strokes. In a drawing that was never reopened they begin with the last letter. So if the first piece is nearer to the text's corner than the last piece, the letters are backwards. This was right for all 34 texts it could be tried on, two of them backwards. A text with a single stroke can't be tested.

### Line types and colours

| Number | Line type |
|---|---|
| 0 | continuous |
| 1 | dashed |
| 2 | centre line: dash, dot |
| 3 | phantom: dash, two dots |
| 4 | thick |

| Number | Colour | RGB in the program's pictures |
|---|---|---|
| 1 | red | 170, 0, 0 |
| 2 | yellow | 255, 255, 0 |
| 3 | green | 0, 170, 0 |
| 4 | cyan | 0, 170, 170 |
| 5 | blue | 0, 85, 170 |
| 6 | magenta | 170, 0, 170 |
| 7 | light grey, the usual one | 170, 170, 170 |
| 9 | orange | 255, 170, 0 |
| 10 | brown | 170, 85, 0 |
| 11 | olive | 85, 85, 0 |
| 12 | dark teal | 0, 85, 85 |
| 13 | dark purple | 85, 0, 85 |
| 14 | pink | 255, 170, 170 |
| 15 | white | 255, 255, 255 |

The program doesn't offer 8. In its pictures, marked objects are 85, 85, 85.

### What is lost in the program's DXF

- The words of texts, which become lines in a block, and smooth curves, which become straight lines through the points.
- An enlarged circle gets its old radius.
- Dashes and gaps are swapped.
- Several blocks can have the same name.
- A number just below a whole one is written wrongly: 192.99999 becomes `192.10000`. All other numbers have four places, so one with five that ends in `.10000` is meant to be 0.9 higher.

## Open questions and notes

- What lists 1, 4 and 7 are for. They were empty in every drawing.
- Whether the first number can be anything else than 1, and whether colour 8 occurs.
- Whether the program draws the layers in the order of the file. If it does, reopening and saving changes which layer is on top.
- The later layout with 1, 112, 0.

## Sources

- [bCAD in the Russian Wikipedia](https://ru.wikipedia.org/wiki/BCAD), for the later versions
- The programs above, and drawings made with version 1.00
