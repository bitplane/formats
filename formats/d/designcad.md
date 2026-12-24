---
id: designcad
name: "DesignCAD"
also_known_as: ["DC2", "DW2", "DC3", "DW3"]
kinds: ["vector"]
extensions: ["dc2", "dw2", "dc3", "dw3", "dc", "dcd"]
mime_types: []
platforms: ["DOS", "Windows", "Macintosh"]
developers: ["American Small Business Computers", "IMSI"]
first_released: "~1986"
date_basis: "estimate, with a sourced limit of <=1986"
registry_ids:
  just_solve: ""
  pronom: ["x-fmt/312", "x-fmt/313"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "versions"]
---

# DesignCAD

The drawing files of DesignCAD, a cheap line of 2D and 3D CAD programs by American Small Business Computers, later sold by [IMSI](https://fileinfo.com/software/imsi/designcad). The first ones are plain text.

## How to recognise it

| Kind | Extension | How it starts |
|---|---|---|
| Old 2D drawing | `.dc2` | text: five numbers on the first line, and `21 1 0 0 0` on the second, in the samples |
| Newer 2D drawing | `.dw2` | `E8 03`, then two 16-bit numbers |
| Drawing from the Windows version | `.dc` | an OLE2 file; its stream `Contents` starts `88 13 11 00` and `DesignCAD Drawing` |

Other programs use `.dc2` as well.

## Versions and variants

| Extension | Program | Source |
|---|---|---|
| `.dc2`, `.dc3` | DesignCAD 3.0, 2D and 3D; text | [Dave Williams's list of extensions](https://discmaster.textfiles.com/view/29624/ibm0060-0069/ibm0064.tar/ibm0064/TECHREF2.ZIP/APPENDIX.LZH/APPENDIX.013) (1990), samples |
| `.dw2` | DesignCAD 2D 6.0; binary | [notes for version 6.0](https://discmaster.textfiles.com/view/43130/GHOST-7.iso/cad/dc2d60a.zip/DC2D60A.TD0/ENHANCE.DOC) (1993), samples |
| `.dw3` | DesignCAD 3D 4.0, which has a program to convert from `.dc3` | [read-me of version 4.0](https://discmaster.textfiles.com/view/30012/wbiz0280-0289/wbiz0281.tar/wbiz0281/DC3VER4H.ZIP/DC3_READ.ME%21) (1992) |
| `.dc`, `.dcd` | DesignCAD for Windows and later | [TrID](https://mark0.net/soft-trid-e.html), [x-fmt/313](https://pronom.nationalarchives.gov.uk/x-fmt/313), samples of 1997 to 2003 |

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| DesignCAD (closed) | the original programs. A tool that comes with them, `DCFILES`, converts DXF ([notes](https://discmaster.textfiles.com/view/43130/GHOST-7.iso/cad/dc2d60a.zip/DC2D60A.TD0/ENHANCE.DOC)); the Macintosh version imports and exports DXF and IGES |

## Documentation

- [Notes for DesignCAD 2D 6.0](https://discmaster.textfiles.com/view/43130/GHOST-7.iso/cad/dc2d60a.zip/DC2D60A.TD0/ENHANCE.DOC) and [read-me of DesignCAD 3D 4.0](https://discmaster.textfiles.com/view/30012/wbiz0280-0289/wbiz0281.tar/wbiz0281/DC3VER4H.ZIP/DC3_READ.ME%21); neither describes the files
- [BasicCAD Reference Manual](https://archive.org/details/basiccadreferenc0000vari) (1992), the program's own language, archive.org; can be borrowed, not read here

## Samples

- [`.dc2` files](https://discmaster.textfiles.com/search?extension=.dc2) and [`.dw2` files](https://discmaster.textfiles.com/search?extension=.dw2) on DiscMaster, the oldest from May 1986. Most of the `.dc2` files are DesignCAD's. Few of the [`.dc` files](https://discmaster.textfiles.com/search?extension=.dc) are

## Original software

- [DesignCAD 3.0](https://archive.org/details/designcad3) (1987), archive.org
- [DesignCAD 2-D demo](https://archive.org/details/DesignCAD2DDemo1993) (1993), archive.org

## Related formats

- [DXF](../d/dxf-drawing-interchange-format.md) and [IGES](../i/iges.md)

## Technical specification

No description was found. This was worked out from samples: 28 of `.dc2`, 37 of `.dw2` and 10 of `.dc`. All of them read to the end, and the drawings look right. The 3D files `.dc3` and `.dw3` were not looked at.

The three kinds share their objects, and so do the numbers for them:

| Kind | Object | Points |
|---|---|---|
| 0 | a mark, not drawn; two points | 2 |
| 1 | line through all the points | any number |
| 2 | ellipse or part of one | centre, ends of the two axes, two corners of the box around it; then, for a part, start and end |
| 3 | text | 4 corners of the box it fills: bottom left, bottom right, top left, top right |
| 4 | curve through the points | any number |
| 5, 7 | arc of a circle | as 16, then two more points on the circle, not worked out |
| 15 | note, in `.dc` | 1, and a text |
| 16 | circle or arc | centre, start, end, and two corners of the box around it, which `.dc` can leave out; runs anticlockwise, and is a whole circle when start and end are the same |
| 17 | hatching, in `.dc` | the outline and one more point; the name of the pattern is its text |
| 31 | face in 3D, in `.dc` | its corners |
| 32 | seems to begin a solid, in `.dc` | none; faces and edges follow |
| 33 | edge in 3D, in `.dc` | any number |
| 75 | dimension, in `.dc` | 8 |
| 92 | seems to be an arrow, in `.dc` | 2 |

Text fills its box, so it can be stretched and turned by moving corners.

**`.dc2`** is text. The first line has the corner and the size of the drawing and one more number. Then come settings: `21` is one line of numbers, `40` has one more line after it, and `20` has many, up to a line with only `*`. Each object is a line of numbers, starting with its kind and its number of points, and a line for each point with x and y. The third number is a scale, probably for the line style. The text of an object of kind 3 is on a line of its own after the points.

**`.dw2`** is binary, with the low byte first. After `E8 03` come the u16 version, 4 or 6, and the u16 size of a coordinate, 4 or 8. The rest are settings and objects, in any order. A setting has a number of 1000 or more as u16, a u16 length and its contents. Setting 1200 holds the corner and size of the drawing.

An object has its kind as u16, then the u16 length of its head. With length 0 it has as many points as the object before it. Otherwise the head is a u16 number of points and up to 20 more bytes, not worked out. After the head come all the x values and then all the y values. Text follows with a u16 length.

**`.dc`** is an OLE2 file. The drawing is in the stream `Contents`; others hold small pictures and, in newer files, layers, materials, hatch patterns and lights. `Contents` is a list of tags. Each is a u16, and its thousands say what follows, much as in DXF:

| Tag | What follows |
|---|---|
| below 1000 | nothing |
| 1000 | f64 |
| 2000 | three f64 |
| 3000 | u16 number of points, then three f64 for each, or four from 3600 on: x, y, z and one more |
| 4000 | u8 |
| 5000 | u16 length, text |
| 6000 | u16 |
| 7000 | u32 |
| 8000 | 8 bytes |

| Tag | Meaning |
|---|---|
| 100, 101 | an object begins, ends |
| 102, 103 | its properties begin, end |
| 104, 105 | its points begin, end |
| 120, 121 | a material begins, ends |
| 999 | end of the drawing |
| 1003 | scale |
| 3600 | points |
| 5000 | `DesignCAD Drawing`, at the start |
| 5001 | text of the object |
| 5007 | name of the material, such as `Brass` |
| 6003 | layer |
| 6022 | number of points |
| 6023 | kind of the object |
| 6029 | material of a face or edge, counted from 0 |
| 7000 | colour in three bytes, and a fourth |

A material also has eight numbers of one byte (tags 4024 to 4031), and its colour in tag 7010. In the table of layers, 6024 is the number of the layer and 5003 its name; layers 2001 and 2003 are called `Paper Space` and `Animation`. In 3D files y points up.

## Open questions and notes

- The files `.dc3`, `.dw3` and `.dcd` are not described
- The maker's leaflet for the Macintosh gives 256 layers

## Sources

- Date limit: samples from May 1986 on [DiscMaster](https://discmaster.textfiles.com/search?extension=.dc2)
- [Notes for version 6.0](https://discmaster.textfiles.com/view/43130/GHOST-7.iso/cad/dc2d60a.zip/DC2D60A.TD0/ENHANCE.DOC), [read-me of 3D 4.0](https://discmaster.textfiles.com/view/30012/wbiz0280-0289/wbiz0281.tar/wbiz0281/DC3VER4H.ZIP/DC3_READ.ME%21)
- [DesignCAD 2D/3D Macintosh leaflet](https://archive.org/details/TNM_DesignCAD_2D-3D_Macintosh_version_20170830_0029), archive.org
- [x-fmt/312](https://pronom.nationalarchives.gov.uk/x-fmt/312), [x-fmt/313](https://pronom.nationalarchives.gov.uk/x-fmt/313)
