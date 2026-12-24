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
needs: ["date", "versions", "specification", "reverse engineering"]
---

# DesignCAD

The drawing files of DesignCAD, a cheap line of 2D and 3D CAD programs by American Small Business Computers, later sold by [IMSI](https://fileinfo.com/software/imsi/designcad). The first ones are plain text.

## How to recognise it

| Kind | Extension | How it starts |
|---|---|---|
| Old 2D drawing | `.dc2` | text: five numbers on the first line, and `21 1 0 0 0` on the second, in the samples |
| Newer 2D drawing | `.dw2` | `E8 03`, then two 16-bit numbers |

Other programs use `.dc2` as well.

## Versions and variants

| Extension | Program | Source |
|---|---|---|
| `.dc2`, `.dc3` | DesignCAD 3.0, 2D and 3D; text | [Dave Williams's list of extensions](https://discmaster.textfiles.com/view/29624/ibm0060-0069/ibm0064.tar/ibm0064/TECHREF2.ZIP/APPENDIX.LZH/APPENDIX.013) (1990), samples |
| `.dw2` | DesignCAD 2D 6.0; binary | [notes for version 6.0](https://discmaster.textfiles.com/view/43130/GHOST-7.iso/cad/dc2d60a.zip/DC2D60A.TD0/ENHANCE.DOC) (1993), samples |
| `.dw3` | DesignCAD 3D 4.0, which has a program to convert from `.dc3` | [read-me of version 4.0](https://discmaster.textfiles.com/view/30012/wbiz0280-0289/wbiz0281.tar/wbiz0281/DC3VER4H.ZIP/DC3_READ.ME%21) (1992) |
| `.dc`, `.dcd` | DesignCAD for Windows and later | [TrID](https://mark0.net/soft-trid-e.html), [x-fmt/313](https://pronom.nationalarchives.gov.uk/x-fmt/313) |

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| DesignCAD (closed) | the original programs. A tool that comes with them, `DCFILES`, converts DXF ([notes](https://discmaster.textfiles.com/view/43130/GHOST-7.iso/cad/dc2d60a.zip/DC2D60A.TD0/ENHANCE.DOC)); the Macintosh version imports and exports DXF and IGES |

## Documentation

- [Notes for DesignCAD 2D 6.0](https://discmaster.textfiles.com/view/43130/GHOST-7.iso/cad/dc2d60a.zip/DC2D60A.TD0/ENHANCE.DOC) and [read-me of DesignCAD 3D 4.0](https://discmaster.textfiles.com/view/30012/wbiz0280-0289/wbiz0281.tar/wbiz0281/DC3VER4H.ZIP/DC3_READ.ME%21); neither describes the files
- [BasicCAD Reference Manual](https://archive.org/details/basiccadreferenc0000vari) (1992), the program's own language, archive.org; can be borrowed, not read here

## Samples

- [`.dc2` files](https://discmaster.textfiles.com/search?extension=.dc2) and [`.dw2` files](https://discmaster.textfiles.com/search?extension=.dw2) on DiscMaster, the oldest from May 1986. Most of the `.dc2` files are DesignCAD's

## Original software

- [DesignCAD 3.0](https://archive.org/details/designcad3) (1987), archive.org
- [DesignCAD 2-D demo](https://archive.org/details/DesignCAD2DDemo1993) (1993), archive.org

## Related formats

- [DXF](../d/dxf-drawing-interchange-format.md) and [IGES](../i/iges.md)

## Technical specification

No description was found. This is from three samples of each kind.

**`.dc2`** is text. The first line has the corners of the drawing and one more number, and the second is `21 1 0 0 0`. Each object is then a line of five numbers, and a line for each of its points, with x and y:

| Number | Meaning |
|---|---|
| 1 | the kind of object |
| 2 | how many points follow |
| 3 to 5 | not confirmed; one of them must be the colour |

| Kind | Object |
|---|---|
| 1 | line through all the points |
| 2 | 5 points; round, but the way it works was not checked |
| 3 | text: 4 corners of the box it fills, then the text on a line of its own |
| 4 | curve through the points |
| 5 | seen in one sample, not worked out |

Text fills its box, so it can be stretched and turned by moving corners.

**`.dw2`** is binary, with the low byte first. After `E8 03` come two numbers, 4 and 4 or 6 and 8. The second is the size of a coordinate, so newer files have 8-byte floating-point numbers and older ones 4-byte. Settings follow, each with a 16-bit tag, a 16-bit length and its contents. The first has tag 1200 and holds the corners of the drawing.

## Open questions and notes

- The objects in `.dw2`, and all of the 3D and Windows files, are not described
- The maker's leaflet for the Macintosh gives 256 layers

## Sources

- Date limit: samples from May 1986 on [DiscMaster](https://discmaster.textfiles.com/search?extension=.dc2)
- [Notes for version 6.0](https://discmaster.textfiles.com/view/43130/GHOST-7.iso/cad/dc2d60a.zip/DC2D60A.TD0/ENHANCE.DOC), [read-me of 3D 4.0](https://discmaster.textfiles.com/view/30012/wbiz0280-0289/wbiz0281.tar/wbiz0281/DC3VER4H.ZIP/DC3_READ.ME%21)
- [DesignCAD 2D/3D Macintosh leaflet](https://archive.org/details/TNM_DesignCAD_2D-3D_Macintosh_version_20170830_0029), archive.org
- [x-fmt/312](https://pronom.nationalarchives.gov.uk/x-fmt/312), [x-fmt/313](https://pronom.nationalarchives.gov.uk/x-fmt/313)
