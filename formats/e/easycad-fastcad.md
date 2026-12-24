---
id: easycad-fastcad
name: "EasyCAD / FastCAD"
also_known_as: ["EXF"]
kinds: ["vector"]
extensions: ["fcd", "fcw", "fct", "ec", "ecw", "fc7", "exf"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Mike Riddle", "Evolution Computing"]
first_released: "~1986"
date_basis: "estimate, with a sourced limit of <=1988"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fastCAD", "easyCADDrawing", "fastCADForWindowsDrawing"]
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# EasyCAD / FastCAD

The drawing files of EasyCAD and FastCAD, two CAD programs by Mike Riddle, who also wrote the program that AutoCAD came from. EasyCAD is the smaller, 2D-only one.

## How to recognise it

All of these start with readable text (TrID):

| Extension | Text at the start | Program |
|---|---|---|
| `.fcd` | `ECAD v` and a version number | EasyCAD |
| `.fcd` | `FCAD v` and a version number | FastCAD |
| `.ec`, `.ecw` | `ECWin ` and a version number | EasyCAD for Windows |
| `.fcw`, `.fc7` | `FCW (FastCAD for Windows)` | FastCAD for Windows |

Names other tools give it: `FastCAD drawing`.

## Versions and variants

| Program | Versions seen in files |
|---|---|
| EasyCAD | 2.50, 2.67, 2.72 |
| FastCAD | 1.32, 2.34 |
| EasyCAD for Windows | 4.02 |
| FastCAD for Windows | 5.06, 5.21, 6.03 |

These are from samples. TrID also knows version 7.0 of FastCAD for Windows. The oldest sample is from August 1988.

EXF is a text format by the same maker for exchanging drawings. Both DOS programs read and write it.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| EasyCAD, FastCAD | the original programs. The DOS versions also import and export DXF and EXF ([EasyCAD's help](https://discmaster.textfiles.com/view/35134/Phoenix%20CD%20Version%203.0.iso/ts/06a/easycad.zip/ECAD.HLP)) |
| fastCAD (run by dexvert, win7) | original program |

The original programs were not run for this page.

## Documentation

- [`ECAD.HLP`](https://discmaster.textfiles.com/view/35134/Phoenix%20CD%20Version%203.0.iso/ts/06a/easycad.zip/ECAD.HLP) and [`FCAD.HLP`](https://discmaster.textfiles.com/view/2019/The%20640%20Meg%20Shareware%20Studio%20CD-ROM%20Volume%20I%20%28Data%20Express%29%281992%29.ISO/cad/fcdemo.zip/FCAD.HLP), the help texts of the DOS programs; they describe the objects, not the file
- [Looking under the hood of the .FCW file format](https://rpgmaps.profantasy.com/looking-under-the-hood-of-the-fcw-file-format/) (2011), by a user of Campaign Cartographer; covers the header only
- [`2dtoexf.c`](https://discmaster.textfiles.com/view/10609/Infomagic%20-%20Games%20of%20Daze%20%28Summer%201995%29%20%28Disc%201%20of%202%29.iso/x2ftp/msdos/utils/3dkit1/2dtoexf.c) (1992), a small program that writes EXF
- [Wikipedia: FastCAD](https://en.wikipedia.org/wiki/FastCAD)

## Samples

- [dexvert samples: fastCAD](https://sembiance.com/fileFormatSamples/image/fastCAD/)
- DiscMaster: 24 files of EasyCAD for Windows and others under [easyCADDrawing](https://discmaster.textfiles.com/search?format=easyCADDrawing), at least 200 under [fastCAD](https://discmaster.textfiles.com/search?format=fastCAD) and [fastCADForWindowsDrawing](https://discmaster.textfiles.com/search?format=fastCADForWindowsDrawing)

## Original software

- FastCAD 32, Windows, from [fastcad2.com](https://fastcad2.com/), the site dexvert names. The site's security certificate could not be checked, so the page was not opened

## Related formats

- [DWG (AutoCAD Drawing)](../d/dwg-autocad-drawing.md): also goes back to a program by Mike Riddle

## Technical specification

### What a drawing can hold

From the help texts of the DOS programs, which list the same things:

- Points, lines, circles, arcs, ellipses, paths, polygons, smooth polygons, splines, wide lines, arrows, text, dimensions and parts. Paths and polygons can have up to 126 points, and so can splines
- Dimensions that follow the objects they measure: horizontal, vertical, parallel, angular, radius, diameter and ordinate
- 256 layers, which can be hidden or frozen
- 16 line styles and 24 fill patterns, plus none
- 8 saved views
- A part is a drawing in its own file, put into another one

### FCW

The header is from the article on FCW. The rest was worked out from five samples of versions 5.06 to 6.03, and the chain of blocks runs to the last byte in all of them.

| Offset | Size | Contents |
|---|---|---|
| 0 | 26 | name of the program |
| 26 | 4 | version |
| 30 | 14 | more of the version text |
| 44 | 3 | `0D 0A 1A` |
| 47 | 1 | version of the database |
| 48 | 1 | 1 if everything after the header is compressed |
| 127 | 1 | `FF` |

The compression is the "implode" method of PKWARE's Data Compression Library, in one piece.

After the header the file is a chain of blocks. Each starts with its length as a 32-bit number, counting those four bytes, and the byte after it is its kind. Settings come first, then lists such as line styles and fonts, then the drawing. Numbers have the low byte first, and coordinates are 4-byte floating-point numbers.

Kinds of block in the drawing, judged from their contents:

| Kind | Length | Object |
|---|---|---|
| 2 | 44 | line: two points at offset 28 |
| 3 | varies | path or polygon |
| 5 | varies | text |
| 6 | 40 | circle: centre and radius at offset 28 |
| 7 | 48 | arc: centre, radius and two angles at offset 28 |
| 9 | 56 | ellipse or part of one |
| 28 | 88 | something with a name and the corners of a box |
| 29 | 136 | a symbol put into the drawing, with its name |

A block of 5 bytes ends a list.

### FCD and EC

These are laid out differently. The text at the start is longer, with `0D 0A 1A` at offset 66 in `.fcd` files and 65 in `.ec` files. Coordinates in `.ec` files are 4-byte floating-point numbers too, and their first block after byte 128 has its length first. How the objects are stored was not worked out.

### EXF

Only what the small C program writes is known. The first line is a file name. Each object is its name on a line, such as `LINE`, then a line of numbers with commas between them and an empty line. For a line, the third to sixth numbers are the ends. The last line is `EOF`.

## Open questions and notes

- Campaign Cartographer, a map drawing program, is based on FastCAD and uses `.fcw` files. Two of the samples are its maps
- An archive.org search for either name found nothing
- The meaning of the first 28 bytes of each object in FCW, such as its colour and layer, was not worked out
- People [write add-ons for Campaign Cartographer in C++ or C#](https://forum.profantasy.com/discussion/comment/5095/); whether the documents for that describe the file was not checked

## Sources

- Date limit: a sample from 1988 on [DiscMaster](https://discmaster.textfiles.com/search?format=fastCAD)
- [dexvert: `src/format/image/fastCAD.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/fastCAD.js)
- <https://fastcad2.com/>
- [Wikipedia: FastCAD](https://en.wikipedia.org/wiki/FastCAD)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (FastCAD drawing (generic))
- [`ECAD.HLP`](https://discmaster.textfiles.com/view/35134/Phoenix%20CD%20Version%203.0.iso/ts/06a/easycad.zip/ECAD.HLP), [`FCAD.HLP`](https://discmaster.textfiles.com/view/2019/The%20640%20Meg%20Shareware%20Studio%20CD-ROM%20Volume%20I%20%28Data%20Express%29%281992%29.ISO/cad/fcdemo.zip/FCAD.HLP), [`2dtoexf.c`](https://discmaster.textfiles.com/view/10609/Infomagic%20-%20Games%20of%20Daze%20%28Summer%201995%29%20%28Disc%201%20of%202%29.iso/x2ftp/msdos/utils/3dkit1/2dtoexf.c)
- [Looking under the hood of the .FCW file format](https://rpgmaps.profantasy.com/looking-under-the-hood-of-the-fcw-file-format/)
