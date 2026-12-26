---
id: ordnance-survey-ostf
name: "Ordnance Survey Transfer Format"
also_known_as: ["OSTF", "DMC"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["ostf"]
mime_types: []
platforms: []
developers: ["Ordnance Survey"]
first_released: "<=1982"
date_basis: "sourced limit: date in the source of Laser-Scan's converter"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["second reader", "documentation", "platform"]
---

# Ordnance Survey Transfer Format

The format in which the Ordnance Survey, the map office of Great Britain, gave out its large-scale maps in digital form in the 1980s. A file holds one or more map sheets with lines, symbols and texts, each with a number that says what it shows. It was made for tapes and for programs written in Fortran.

## How to recognise it

Text without line ends in the original. Everything is made of pieces of 8 characters, and most are two whole numbers of 4 characters. A file starts with the list of its sheets, a piece that begins with ` -21`. Only the oldest form starts with a map, `  -1`.

## Versions and variants

| Name | Time | What is different |
|---|---|---|
| OSTF-0, DMC | the original form | text heights are given as a type size from 1 to 24; no records -14, -16 and -18 to -22 |
| OSTF-1 | 1983 | text heights in tenths of a millimetre; records -14, -16 and -18 to -21 |
| OSTF-2 | 1984 and 1985 | two more pieces in the second map header, 22 and not 20; record -22 |
| OSTF-3 | 1985 | job number and scale of drawing in the first header; 54 pieces in the second map header; record -44 for high serial numbers |
| OSTF-4 | November 1988 | the 54 pieces of the second map header arranged anew |
| OSTF+ | 1987 | only used inside the Ordnance Survey; records -23 to -25 and the way each point was measured |

The names with numbers are those of Laser-Scan's converter.

## What opens it

| Program | What it does |
|---|---|
| [OSTF2I](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/CONVERT/REFERENCE/OSTF_OSTF2I.RNO) (VAX/VMS, by Laser-Scan) | Turned a file into a [Laser-Scan IFF](../l/laser-scan-iff.md) map. I2OSTF went the other way. |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OSTF format description](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/CONVERT/REFERENCE/OSTF_FORMAT.RNO), Laser-Scan, with the differences between the versions
- [PROCFILE.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/I2OSTF/SRC/PROCFILE.SRC), [FORM.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/I2OSTF/SRC/FORM.SRC) and [OUTTXT.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/I2OSTF/SRC/OUTTXT.SRC), parts of the converter that writes the format

## Samples

None recorded yet.

## Original software

Made by the Ordnance Survey for its customers. The LAMPS system of Laser-Scan could read and write it.

## Related formats

- [Laser-Scan IFF](../l/laser-scan-iff.md) is the map format of the converter.

## Technical specification

ASCII or EBCDIC text in pieces of 8 characters, on tape in blocks, normally of 1800 characters. A piece with a negative first number starts something new. The second number then often is its value.

**Frame**

| First number | Meaning |
|---|---|
| -1 | start of a map. After it: easting and northing of the south-west corner, size of the basic square, scale of the map (from OSTF-3 on also job number and scale of drawing), each 8 characters |
| -20 | second map header with dates, edition, kind of survey, names of the districts and so on, in longer pieces |
| -21 | list of the sheets at the start of the file. The second number is the count. For each sheet follow easting and northing of the south-west corner and of the north-east corner, each 8 characters. Ends with -21 and 0 |
| -4 | start of a feature with its serial number. -44 is the same for numbers from 10,000 on, less 10,000 |
| -5 | end of a feature |
| -2 | end of the map |
| -3 | end of the data. The rest of the block is filled with -6 |

**Within a feature**

| First number | Meaning |
|---|---|
| -7 | code of a line |
| -8 | code of a text or symbol |
| -9 | the next piece names the square: two numbers from 0 to 9, counted from the south-west corner |
| -14 | the same for squares outside the map, which hold the texts in the margin |
| -10 | texts: kind. The next piece has style and height |
| -11 | texts: number of characters. Then the text, 8 characters in each piece, filled up with blanks |
| -12 | angle in tenths of a degree, anticlockwise. For a line it is the direction of its first piece |
| -13 | the line to the next point isn't drawn |
| -15 | size of a symbol. The converter writes thousandths of the square |
| -16 | process code |
| -17 | height of a contour in metres |
| -18 | the place where the text was digitised: a code from 0 to 8 for the corner or side of the text, then its square and its point. The normal point of a text is always its bottom left corner |
| -19 | text for the area on one side of a boundary, as -11. It comes in pairs, first the left side, then the right. Withdrawn between 1985 and 1987 |
| -22 | the lines that a text belongs to: their number, then one serial number in each piece. Withdrawn too |
| -23 | only OSTF+: kind of the last change, 0 to 6. The next piece has the dates of survey and change, each as YYMM |
| -24 | only OSTF+: how far the feature rises above the ground, in decimetres. The next piece has a sign for the way it was measured, a blank, and the height in centimetres with 6 digits. Blanks mean unknown. It holds for the points that follow |
| -25 | only OSTF+: the feature is "technically secure" |

**Points.** A piece with a positive number is a point. It has the form `cXXX YYY`: one character, three digits, a blank, three digits. XXX and YYY run from 0 to 999 and count thousandths of the square, to the east and to the north. So a coordinate is corner + (square + XXX / 1000) × size of the square. The square is named at the start of each feature and again each time the line enters another one. Points right on the east or north edge of the map can use square 10 with 0.

The first character `c` is normally blank. In OSTF-2 and OSTF-3 it can be 1 for the start and 2 for the end of a curve. The curve itself still is a row of short straight lines. In OSTF+ it says how the point was measured; there a blank means "as before".

## Open questions and notes

- Laser-Scan's description contradicts itself about some versions. Its list of the records of OSTF-1 and OSTF-2 leaves out -16 and -22, its table has them. For -44 the text says only OSTF-3, the table and the converter say from OSTF-3 on.
- The description doesn't say whether the size in -15 is in whole squares or in thousandths. The converter writes thousandths.
- Still to find: the papers of the Ordnance Survey themselves

## Sources

- [OSTF format description](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_DOC/CONVERT/REFERENCE/OSTF_FORMAT.RNO)
- [PROCFILE.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/I2OSTF/SRC/PROCFILE.SRC)
- [FORM.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/I2OSTF/SRC/FORM.SRC)
- [OUTTXT.SRC](https://github.com/1SpatialGroupLtd/VMSLAMPS/blob/d5584c9e082eac7c45e2629aea2cc191ea32c97a/LAMPS_SRC/CONVERT/I2OSTF/SRC/OUTTXT.SRC)
