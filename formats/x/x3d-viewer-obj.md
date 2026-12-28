---
id: x3d-viewer-obj
name: "X3D viewer object (OBJ)"
also_known_as: ["Spychalla x3d file"]
kinds: ["3D model or scene"]
extensions: ["obj"]
mime_types: []
platforms: ["Unix"]
developers: ["Mark Spychalla"]
first_released: "<=1994"
date_basis: "sourced limit: NEMO's manual lists version 2.2 of the viewer with the date 28 June 1994, [snap3dv manual page](https://github.com/teuben/nemo/blob/ff3d3ef9b81cb51e97f32c014d780646b961bad9/man/man1/snap3dv.1)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# X3D viewer object (OBJ)

x3d is a small viewer of 3D objects for the X Window System, written by Mark Spychalla at the University of Wisconsin-Madison. It has nothing to do with [the Web3D format X3D](../x/x3d.md), and its `.obj` files are not [Wavefront OBJ](../w/wavefront-obj.md) files. The files hold points and the lines that join them.

## How to recognise it

- Text. In the simple form the first line has just two whole numbers, and there are no letters in the file.

## Versions and variants

- **Simple form:** points and lines. This is what NEMO writes.
- **Version 2.0 and later:** according to the readme the viewer has colours, and its tool `hull` makes objects from polygons. The file `Q_and_A` in the viewer's package describes that form. It could not be opened for this page.

## What opens it

| Program | What it does |
|---|---|
| x3d by Mark Spychalla | the viewer; readme and port for HP-UX in the documentation below |
| NEMO, `snap3dv` | open source; writes the simple form from a set of stars |
| 3D Object Converter | closed program; lists the format as "X3D" |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Manual page of snap3dv](https://github.com/teuben/nemo/blob/ff3d3ef9b81cb51e97f32c014d780646b961bad9/man/man1/snap3dv.1) in NEMO, a set of programs for star systems: short description of the simple form.
- [snap3dv.c](https://github.com/teuben/nemo/blob/ff3d3ef9b81cb51e97f32c014d780646b961bad9/src/nbody/io/snap3dv.c): the code that writes it.
- NEMO's [manual page of x3d](https://github.com/teuben/nemo/blob/ff3d3ef9b81cb51e97f32c014d780646b961bad9/man/manl/x3d.l).
- [Readme of version 2.2](http://hpux.connect.org.uk/hppd/hpux/X11/Viewers/x3d-2.2/readme.html) at the HP-UX Porting and Archive Centre.

## Samples

None listed one by one. The page of the [HP-UX Porting and Archive Centre](http://hpux.connect.org.uk/hppd/hpux/X11/Viewers/x3d-2.2/) says that the package has several example objects.

## Original software

- [x3d 2.2](http://hpux.connect.org.uk/hppd/hpux/X11/Viewers/x3d-2.2/) at the HP-UX Porting and Archive Centre, archived there in February 2001. The page has the source and the program for HP-UX 11.00

## Related formats

None known.

## Technical specification

**Simple form**

| Line | Meaning |
|---|---|
| 1 | number of points P, number of lines L |
| next P lines | one point each: x, y, z as decimal numbers |
| next L lines | one line each: the numbers of the two points that it joins |

NEMO counts the points from 0. To show single stars it writes lines that begin and end at the same point.

The viewer's package also has a tool `con`, which makes an `.obj` file from a text with six numbers in each line: x, y, z of the two ends of a line.

## Open questions and notes

- The colours, the polygons and any other parts of version 2 are not described here. NEMO's history says that its writer was changed for version 2.2 in January 1996, yet it still writes the simple form.
- That points count from 0 rests on NEMO's code alone; the manual page doesn't say it.

## Sources

- [Manual page of snap3dv](https://github.com/teuben/nemo/blob/ff3d3ef9b81cb51e97f32c014d780646b961bad9/man/man1/snap3dv.1)
- [snap3dv.c](https://github.com/teuben/nemo/blob/ff3d3ef9b81cb51e97f32c014d780646b961bad9/src/nbody/io/snap3dv.c)
- [manual page of x3d](https://github.com/teuben/nemo/blob/ff3d3ef9b81cb51e97f32c014d780646b961bad9/man/manl/x3d.l)
- [Readme of version 2.2](http://hpux.connect.org.uk/hppd/hpux/X11/Viewers/x3d-2.2/readme.html)
