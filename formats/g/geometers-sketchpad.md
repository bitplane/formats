---
id: geometers-sketchpad
name: "The Geometer's Sketchpad"
also_known_as: ["GSP", "Sketchpad document"]
kinds: ["vector"]
extensions: ["gsp"]
mime_types: []
platforms: ["Windows", "Classic Mac OS", "macOS"]
developers: ["Nicholas Jackiw", "KCP Technologies"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "second reader"]
---

# The Geometer's Sketchpad

Drawing of The Geometer's Sketchpad, a program for geometry lessons. The file does not hold a finished picture but the construction: a midpoint knows its segment, and a circle its centre and a point.

## How to recognise it

Begins with the letters `GSP4`. The next two numbers of 32 bits are 28 and 900.

## Versions and variants

The letters stay the same in version 5 of the program. The header of an object has 16 bytes in a file written by a version of 2006 and 28 in newer ones. Files of versions 1 to 3 were not looked at.

## What opens it

| Program | What it does |
|---|---|
| [HeyGeo](https://github.com/phucdhh/HeyGeo) | open source, made with AI help; a geometry program in the browser that reads `.gsp` |
| The Geometer's Sketchpad | the original program. It is no longer sold; the makers give it away as a "field test" edition |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FORMAT.md](https://github.com/phucdhh/HeyGeo/blob/adb8b2cee2ec38a14df93d8f4da3f23aaf743529/HeyGeoWeb/lib/gsp/FORMAT.md) and [gspBinary.ts](https://github.com/phucdhh/HeyGeo/blob/adb8b2cee2ec38a14df93d8f4da3f23aaf743529/HeyGeoWeb/lib/gsp/gspBinary.ts), notes and reader of HeyGeo, made with AI help. The notes say that they were checked with 23 drawings that also exist as an export for the web.

## Samples

None recorded yet.

## Original software

The Geometer's Sketchpad (KCP Technologies). The last version is 5.06 of April 2013.

## Related formats

None known.

## Technical specification

Numbers have the lowest byte first.

| Offset | Size | |
|---|---|---|
| 0 | 4 | `GSP4` |
| 4 | 4 | 28 |
| 8 | 4 | 900 |
| 0x1E | 2 | width of the window |
| 0x20 | 2 | height |

The file is a row of records:

| Size | |
|---|---|
| 4 | length of the data |
| 2 | type |
| 2 | 0 |
| length | data |

Records with settings come first, among them 10020 the palette, 10040 to 10044 styles of text and 9004 the version of the program. Then the objects follow. Nothing seems to say where the first one begins. The reader tries every place in the file for a record of type 2000 with 16 or 28 bytes, and takes the one from which the records run on to the end without a break. After the last object come some short records, one of them 9000 with the number of objects.

### Objects

An object begins with a record 2000 and ends with a record 2007. Its number is its place in the file, counted from 1. Record 2000 holds:

| Offset | Size | |
|---|---|---|
| 0 | 2 | how the object is constructed |
| 2 | 2 | flags; not 0 means hidden |
| 8 | 2 | class |
| 10 | 1 | pen: the low four bits stand for the width; 1 in the high four bits is a dashed line |
| 11 | 1 | 2 for points, 1 for lines, text and buttons, 0 in older files |
| 12 | 3 | red, green, blue |

Records inside an object:

| Type | |
|---|---|
| 2002 | parents: how many (4 bytes), then their numbers, 4 bytes each |
| 2003 | values of the construction, 8-byte floating point |
| 2005 | label: shift at 6 and 8, length of the text at 22, UTF-8 text from 24 on |
| 2200, 2211 | rectangle, four numbers of 2 bytes |
| 2201 | place of a free point, x and y as 8-byte floating point, in points of the screen |
| 2300 | text: 2300, a length and 4, with 4 bytes each; x, y and the number of bytes with 2 each; then UTF-8 with marks of its own for formulas |
| 2307 | place of a measurement. The value itself is not stored |
| 2309 | direction of an axis: 1 across, 0 upright |
| 2310 | button; the kind stands at 12: 0 hide, 1 show, 2 animate, 3 move, 7 present |
| 2311 | number or calculation, see below |
| 2216, 2316, 8004 | picture; not understood |
| 2306, 2314 | not understood |

### Classes

| Number | Object |
|---|---|
| 4 | free point; also a point that was moved, turned, scaled or mirrored |
| 10 | point on a path |
| 11 | midpoint |
| 12, 13, 14 | line, ray, segment |
| 44, 46, 47 | line that halves an angle, parallel, line at a right angle |
| 15, 52 to 55 | polygon |
| 16, 68, 69 | inside of a circle, sector, segment of a circle |
| 19, 59 | text |
| 23 | button |
| 28 | circle |
| 38, 39 | axis, coordinate system |
| 41 | origin |
| 45 | intersection |
| 42, 43 | locus |
| 48, 49, 51 | measurement |
| 56 | point plotted from its coordinates |
| 57, 58, 75 | function, its graph, its derivative |
| 64, 65 | repeated construction |
| 67 | arc |
| 78 | picture |
| 79 to 81 | parameter |

Only free points, the origin, texts, buttons and measurements have a place in the file. A reader calculates everything else from the parents, in the order of the file. A point on a segment stores its share of the way instead, as a floating point number at 4 in record 2003. A point on a circle stores the cosine and the sine of its angle, at 4 and 12.

### Calculations

In record 2311 the 2 bytes at 44 are the number of signs in the formula. The signs themselves are the last bytes of the record, two for each, value first and then its class:

| Class | Value |
|---|---|
| 0 | 0 to 9 a digit, 10 decimal point, 11 and 12 brackets, 13 pi |
| 1 | unit: 0 radians, 1 degrees |
| 2 | unit: 1 centimetres |
| 0x10 | 0 to 4: + - * / ^ |
| 0x20 | 0 to 12: sin, cos, tan, asin, acos, atan, abs, sqrt, ln, log, sgn, round, trunc |
| 0x60 | number of a parent whose value is used here |
| 0x70 | number of a parent that is a function |

## Open questions and notes

- The whole layout rests on one project. No second reader and no description by the makers was found
- Pictures inside a drawing are not explained
- The program grew out of the Visual Geometry Project of 1986 to 1991. When the first version was sold was not found in an opened source

## Sources

- Date: no source
- History: [The Geometer's Sketchpad](https://en.wikipedia.org/wiki/The_Geometer%27s_Sketchpad), Wikipedia.
- [FORMAT.md](https://github.com/phucdhh/HeyGeo/blob/adb8b2cee2ec38a14df93d8f4da3f23aaf743529/HeyGeoWeb/lib/gsp/FORMAT.md)
- [gspBinary.ts](https://github.com/phucdhh/HeyGeo/blob/adb8b2cee2ec38a14df93d8f4da3f23aaf743529/HeyGeoWeb/lib/gsp/gspBinary.ts)
