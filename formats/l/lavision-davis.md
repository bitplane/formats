---
id: lavision-davis
name: "LaVision DaVis images and vector fields (IM7, VC7, IMX, IMG, VEC)"
also_known_as: ["DaVis IM7", "DaVis VC7", "DaVis IMX"]
kinds: ["scientific or geospatial", "raster", "vector"]
extensions: ["im7", "vc7", "imx", "img", "vec", "ims"]
mime_types: []
platforms: ["Windows"]
developers: ["LaVision"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "MIME type"]
---

# LaVision DaVis images and vector fields (IM7, VC7, IMX, IMG, VEC)

Files of DaVis, a program for laser measurements of flowing air and water. The camera pictures show small particles. From two pictures the program works out how the particles moved, and saves the result as arrows on a grid. A file can hold several frames, layers for 3D, and notes such as the scale and the time.

## How to recognise it

There is no signature. IM7 and VC7 files start with a header of 256 bytes. In the older files the first 16-bit number is 18 (IMG), 19 (IMX) or 20 (floating point).

## Versions and variants

| Extension | What it holds | From |
|---|---|---|
| `.img` | picture, not packed | DaVis 6 and before |
| `.imx` | picture, packed | DaVis 6 and before |
| `.vec` | arrows | DaVis 6 and before |
| `.im7` | picture | DaVis 7 |
| `.vc7` | arrows | DaVis 7 |
| `.ims` | many frames of a fast camera | not known; seen from DaVis 8 |

## What opens it

| Program | What it does |
|---|---|
| [lvpyio](https://www.lavision.de/en/downloads/software/python_add_ons.php) | LaVision's free library for Python; reads and writes the formats; the source is not open |
| [readim7](https://github.com/alexlib/readim7) | Python library around LaVision's own C++ source; reads and writes |
| [libIM7](https://launchpad.net/libim7) | older Python library around the same source |

## Documentation

- [`ReadIM7.h`](https://github.com/alexlib/readim7/blob/b8786941457a55d21e7441a8798b5f18f7eea524/readim7/src/ReadIM7.h), [`ReadIM7.cpp`](https://github.com/alexlib/readim7/blob/b8786941457a55d21e7441a8798b5f18f7eea524/readim7/src/ReadIM7.cpp) and [`ReadIMX.cpp`](https://github.com/alexlib/readim7/blob/b8786941457a55d21e7441a8798b5f18f7eea524/readim7/src/ReadIMX.cpp): LaVision's source, with all fields and the packing of IMX
- [`ims.py`](https://github.com/alexlib/readim7/blob/b8786941457a55d21e7441a8798b5f18f7eea524/readim7/ims.py): the layout of `.ims` files

## Samples

- [Two `.im7` and two `.VC7` files](https://github.com/alexlib/readim7/tree/b8786941457a55d21e7441a8798b5f18f7eea524/readim7/sample_files) in readim7

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From LaVision's source. Numbers have the low byte first.

**IM7 and VC7.** The header has 256 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | version of the file |
| 2 | 2 | packing: 0 none, 1 as in IMX, 2 zlib, 3 fixed 12 bits |
| 4 | 2 | kind of data, see below |
| 6 | 2 | 1 if only some places are filled |
| 8 | 4 | width |
| 12 | 4 | height |
| 16 | 4 | layers |
| 20 | 4 | frames |
| 24 | 2 | number of scalar fields |
| 26 | 2 | step of the grid, for arrows |
| 28 | 2 | flags: 1 means that a table of places stands at the end of the file |

| Kind | Meaning |
|---|---|
| -11 | colour picture, 32 bits for a pixel |
| -10 | picture of a colour camera, as a matrix of red, green and blue |
| -6 | floating-point picture with marks for the valid pixels |
| -5 | picture of 64-bit floating-point numbers |
| -4 | 16-bit picture |
| -3 | floating-point picture |
| -2 | 8-bit picture |
| 1 | arrows in 2D with a header and four choices, 9 values |
| 2 | arrows in 2D, 2 values |
| 3 | as 1, with the quality, 10 values |
| 4 | arrows in 3D, 3 values |
| 5 | arrows in 3D with a header and four choices, 14 values |

The pixels follow. Then come the notes. Each has a type (4 bytes), a length (4 bytes) and text, such as `name=value`. Type 0 ends the list.

**IMG, IMX and VEC** have another header of 256 bytes. Rows are at offset 10 and columns at 12, with 2 bytes each. The value -1 means that the real numbers are at offsets 228 and 232, with 4 bytes each. The number of frames is at 18. IMX stores the difference from the last pixel in 8 or 4 bits. A small preview picture stands before it.

**IMS** was worked out by the author of `ims.py`. One large file holds only the frames, with 12 bits for a pixel and no header. A small file beside it is the index: a header of 1024 bytes, then 40 bytes for each pair of frames.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [`ReadIM7.h`](https://github.com/alexlib/readim7/blob/b8786941457a55d21e7441a8798b5f18f7eea524/readim7/src/ReadIM7.h)
- [`ReadIM7.cpp`](https://github.com/alexlib/readim7/blob/b8786941457a55d21e7441a8798b5f18f7eea524/readim7/src/ReadIM7.cpp)
- [`ReadIMX.cpp`](https://github.com/alexlib/readim7/blob/b8786941457a55d21e7441a8798b5f18f7eea524/readim7/src/ReadIMX.cpp)
- [`ims.py`](https://github.com/alexlib/readim7/blob/b8786941457a55d21e7441a8798b5f18f7eea524/readim7/ims.py)
