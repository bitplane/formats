---
id: vis5d-grid
name: "Vis5D grid file"
also_known_as: ["McIDAS 5D grid file (older form)", "v5d", "COMP5D file"]
kinds: ["scientific or geospatial"]
extensions: ["v5d"]
mime_types: []
platforms: []
developers: ["University of Wisconsin-Madison"]
first_released: "1988"
date_basis: "sourced: the manual dates version 1.0 of the program December 1988; the form with \"V5D\" at the start is later"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Vis5D grid file

Vis5D is a program from the University of Wisconsin-Madison for looking at the results of weather models. Its files hold grids with five dimensions: three of space, one of time, and one for the different quantities, such as temperature and wind.

## How to recognise it

Bytes 0 to 3 are `56 35 44 0A`, "V5D" and a newline; the next four bytes are zero. Older files begin with one of the values 80808080 to 80808083 (hexadecimal).

## Versions and variants

The manual of version 3.3 dates the program as follows:

| Version | Date |
|---|---|
| 1.0 | December 1988 |
| 2.0 | autumn 1991; the packed grid form changed a little |
| 2.1 | February 1992 |
| 2.2 | April 1992 |
| 3.0 | August 1992 |
| 3.1 | July 1993 |
| 3.2 | August 1993 |
| 3.3 | January 1994 |

The tagged form with "V5D" is the newer one. A comment in the program's code is dated 2 February 1995. Before the tagged form there were several "COMP" forms, which the same library still reads. The Encyclopedia of Graphics File Formats describes the still older McIDAS 5D grid file, with a header, one block of facts per grid and then the grids; there the time is written as the number HHMMSS and the date as YYDDD.

## What opens it

| Program | What it does |
|---|---|
| Vis5D | the program itself; its reading code is also in other programs |
| GRASS GIS | the module r3.in.v5d imports a grid |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Description of the older form in the Encyclopedia of Graphics File Formats](https://www.fileformat.info/format/vis5d/egff.htm)
- [VIS5D.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FVIS5D%2FVIS5D.TXT) and [SAMPLE.C](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FVIS5D%2FSAMPLE.C): the manual of version 3.3, and an example in C (not opened), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

In the repository of a viewer for the browser:

- [`hole.v5d`](https://github.com/bytecoder-code/vis5d-web/blob/7790d315d6129f99dc1bf3e0f7fb0c99adab7526/samples/hole.v5d) (143,310 bytes)
- [`SCHL.v5d`](https://github.com/bytecoder-code/vis5d-web/blob/7790d315d6129f99dc1bf3e0f7fb0c99adab7526/samples/SCHL.v5d) (3,448,298 bytes)
- [`111695.v5d`](https://github.com/bytecoder-code/vis5d-web/blob/7790d315d6129f99dc1bf3e0f7fb0c99adab7526/samples/111695.v5d) (15,034,598 bytes)

## Original software

- [Vis5D 1.3.1](https://github.com/VisualIdeation/vis5d--1.3.1/tree/9a1a192c5b8b9a926a749f42752f6abf2f5d6107), source
- [Vis5d+](https://vis5d.sourceforge.net/), which others carried on from Vis5D 5.2, source
- [Page of the maker](https://web.archive.org/web/20051230210643/http://www.ssec.wisc.edu:80/~billh/vis5d.html), December 2005 (archived copy). The files it points to were not saved

## Related formats

None known.

## Technical specification

All numbers have the most significant byte first. The floats are IEEE singles.

After the first eight bytes the file is a chain of tags. Each has a 32-bit tag number, a 32-bit length and the data. An unknown tag can be skipped by its length.

| Tag | Data |
|---|---|
| 1000 | version of the file, 10 characters |
| 1001 | number of times |
| 1002 | number of quantities |
| 1003 | number of a quantity, and its name in 10 characters |
| 1004, 1005, 1006 | number of rows, of columns, and of levels (the same for all quantities) |
| 1007 | number of a quantity, and its own number of levels |
| 1008 | number of a quantity, and its lowest level |
| 1010 | number of a time, and the time stamp |
| 1011 | number of a time, and the date stamp |
| 1012, 1013 | number of a quantity, and its smallest or largest value |
| 1014 | bytes per value in the grids: 1, 2 or 4 |
| 1015 | number of a quantity, and its unit in 20 characters |
| 2000 | kind of vertical system |
| 2100 | a count, and the values for the vertical system |
| 3000 | projection: 0 plain, 1 latitude and longitude, 2 Lambert or polar stereographic, 3 rotated |
| 3100 | a count, and the values for the projection |
| 9999 | end of the header |

Tags 2001 to 2003 and 3001 to 3013 are older forms of the last ones.

The grids follow the header: for each time, one grid for each quantity. A grid begins with two lists of floats, a scale `a` for each level and then an offset `b` for each level. After them come rows × columns × levels values of 1, 2 or 4 bytes, level after level. For 1 and 2 bytes the real value is stored value × a + b, with the scale and offset of the level. The largest stored value, 255 or 65535, means that there is no value. With 4 bytes the values are floats. Row 0 is at the north.

## Open questions and notes

Numbers of quantities and times count from 0 in the program. Whether columns or rows change fastest inside a level is not stated here, because it was not checked. GRASS uses the code of Vis5D 5.0, so it is not an independent reader.

## Sources

- [GRASS GIS, v5d.c, from Vis5D](https://github.com/OSGeo/grass/blob/e75509e8007f786deb76e6c08a172f6ad78b1414/raster3d/r3.in.v5d/v5d.c)
- [GRASS GIS, v5d.h, from Vis5D](https://github.com/OSGeo/grass/blob/e75509e8007f786deb76e6c08a172f6ad78b1414/raster3d/r3.in.v5d/v5d.h)
- [Description of the older form in the Encyclopedia of Graphics File Formats](https://www.fileformat.info/format/vis5d/egff.htm)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
- Date: [VIS5D.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FVIS5D%2FVIS5D.TXT)
