---
id: laserdrw-lyz
name: "LaserDRW"
also_known_as: ["LaserDraw", "Lihuiyu"]
kinds: ["vector", "raster image"]
extensions: ["lyz"]
mime_types: []
platforms: ["Windows"]
developers: ["Lihuiyu"]
first_released: "unknown"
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

# LaserDRW

Drawing file of LaserDRW, the program that comes with many cheap Chinese laser cutters with a control board by Lihuiyu. A file holds simple shapes, lines and PNG pictures, each with its place on the work area.

## How to recognise it

- The first four bytes are `.LYZ`.
- Soon after comes the text `Creater: LaserDraw.exe(Lihuiyu software Co., Ltd.)`, with this spelling.
- The last four bytes are `@EOF`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| LaserDRW | closed, free with the machine; the original program for Windows |
| [LaserDRW extension for Inkscape](https://www.scorchworks.com/LaserDRW_extension/laserdrw_extension.html) | open source; writes the format. Its library can also read files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [lyz_library.py](https://github.com/daniel-thompson/laserdrw-exporter-for-inkscape/blob/cd7786c0927778421a0ae8e5c1db53f555371e1a/lyz_library.py), a library by Scorch that reads and writes the format and names the fields that are understood.
- [lyz_export.py](https://github.com/daniel-thompson/laserdrw-exporter-for-inkscape/blob/cd7786c0927778421a0ae8e5c1db53f555371e1a/lyz_export.py), how the Inkscape extension uses it.

## Samples

None recorded yet.

## Original software

LaserDRW, also written LaserDraw, by Lihuiyu.

## Related formats

None recorded yet.

## Technical specification

Numbers are little-endian. `double` is an 8-byte floating point number. Sizes are millimetres. The layout comes from one library. Fields marked "?" were not understood.

**Header, 217 bytes**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `.LYZ` |
| 4 | 4 | length of the whole file, with `@EOF` (221 for an empty drawing) |
| 8 | 4 | number of objects |
| 12 | 4 | ? |
| 16 | 50 | text `Creater: LaserDraw.exe(...)` |
| 66 | 14 | ? |
| 80 | 37 | text `Description: LaserDraw Graphics File.` |
| 117 | 2 | ? |
| 119 | 8 | a time |
| 127 | 8 | a time |
| 135 | 26 | ? |
| 161 | 8 | offset (`double`) |
| 169 | 16 | width and height of the work area (two `double`) |
| 185 | 32 | four borders (four `double`), normally 1.0 |

**Object.** The objects follow directly.

| Size | Meaning |
|---|---|
| 4 | ? |
| 1 | type (see below) |
| 4 | the first byte is the density of the fine security lines. The others hold a colour |
| 1 | ?, 134 for a filled shape, 150 for a PNG picture |
| 1 | number of security lines. 2 for a line, 0 for a picture |
| 5 | ?. The second byte must be 12 for a picture, or it is not engraved |
| 4 | ? |
| 8 | zoom, normally 96 (`double`) |
| 32 | ? (four `double`) |
| 16 | x and y of the centre of the object, measured from the centre of the work area, right and down (two `double`) |
| 16 | width and height (two `double`) |
| 8 | pen width, normally 0.025 (`double`) |
| 8 | width of the security lines, normally 0.127 (`double`) |
| 8 | rotation in degrees (`double`) |
| 8 | corner radius (`double`) |
| 24 | ? (three `double`) |
| 20 | ? |
| 4 | length of the file name |
| 4 each | file name, one character in the first of every 4 bytes. Objects that aren't pictures have length 0 and still 4 bytes here |
| 4 | ? |
| 8 | two numbers for the pattern of the security lines |
| 8 | ? |
| 4 | length of the data. 2 for a line |

| Type | Object | Type | Object |
|---|---|---|---|
| 0 | circle | 5 | diamond |
| 1 | square | 8 | star |
| 2 | square with round corners | 10 | line |
| 3 | square with cut corners | 12 | PNG picture |
| 4 | triangle | 22 | text drawn with lines |

**After the object**

- Line: five 32-bit integers: x1, y1, x2, y2 in thousandths, and 0.
- Picture: a whole [PNG](../p/png.md) file of the given length, then 8 zero bytes.
- The other types have nothing more that the library knows of.

After the last object comes `@EOF`.

## Open questions and notes

- The Inkscape extension saves blue and red lines as lines and everything else as one PNG picture.
- The letters of the type "text" are not described.

## Sources

- Date: no source
- About the program: [K40 Whisperer](https://www.scorchworks.com/K40whisperer/k40whisperer.html), Scorch Works.
- [lyz_library.py](https://github.com/daniel-thompson/laserdrw-exporter-for-inkscape/blob/cd7786c0927778421a0ae8e5c1db53f555371e1a/lyz_library.py)
- [lyz_export.py](https://github.com/daniel-thompson/laserdrw-exporter-for-inkscape/blob/cd7786c0927778421a0ae8e5c1db53f555371e1a/lyz_export.py)
