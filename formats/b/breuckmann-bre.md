---
id: breuckmann-bre
name: "Breuckmann BRE scan"
also_known_as: ["BRE", "OptoCAT BRE"]
kinds: ["3D model or scene"]
extensions: ["bre"]
mime_types: []
platforms: ["Windows"]
developers: ["Breuckmann"]
first_released: "<=2006"
date_basis: "sourced limit: the maker's [page of OPTOCAT](https://web.archive.org/web/20060501042037/http://breuckmann.com:80/HTML/engl/optocat.html) names the format in 2006"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# Breuckmann BRE scan

A BRE file holds one view of a Breuckmann 3D scanner, a device with a projector and a camera. OptoCAT, the program of these scanners, writes it. The points keep the pixel of the camera that saw each of them, so a mesh can be made from the file without searching for neighbours.

## How to recognise it

The letters `BR` stand at offset 6. The 16-bit number at offset 2 is 0x0101 or 0x0201, and the length of the file less its header is a multiple of 20.

## Versions and variants

| Version at offset 2 | Name in the reader | What differs |
|---|---|---|
| 0x0101 | extended format | no data type is stored; the corners of the triangles go round the other way |
| 0x0201 | extended raster format | a data type stands at offset 620 |

OptoCAT has two sister formats: ABS, the raw scan, and CTR, a container. Like BRE, CTR keeps the last project settings that were applied to the scan. No layout of either was found.

## What opens it

| Program | What it does |
|---|---|
| MeshLab | Reads BRE and makes a mesh of it; it does not write the format. |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- MeshLab's reader, whose header file explains each field: [io_bre.h](https://github.com/cnr-isti-vclab/meshlab/blob/71e7b0b53cd98f520f84cb17b31bac6f1ef947cc/src/meshlabplugins/io_bre/io_bre.h) and [io_bre.cpp](https://github.com/cnr-isti-vclab/meshlab/blob/71e7b0b53cd98f520f84cb17b31bac6f1ef947cc/src/meshlabplugins/io_bre/io_bre.cpp).
- A guide of the Center for Advanced Spatial Technologies in Arkansas tells what OptoCAT exports: [Exporting your data](https://gmv.cast.uark.edu/wp-content/uploads/2012/08/uncategorized_file-formats-exporting-your-data_.pdf).
- [OPTOCAT, on the maker's site in 2006](https://web.archive.org/web/20060501042037/http://breuckmann.com:80/HTML/engl/optocat.html): the maker calls BRE the binary format in which the program gives out what it measured.

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the maker and OptoCAT, without a result. The maker's site breuckmann.com was looked at in the [web archive](https://web.archive.org/web/20060107025717/http://www.breuckmann.com/), as it was in 2006; its [page of OPTOCAT](https://web.archive.org/web/20060501042037/http://breuckmann.com:80/HTML/engl/optocat.html) offers a leaflet and additions, but not the program.

## Related formats

- [Leica Cyclone point clouds (PTS, PTX)](../l/leica-pts-ptx.md): scans of another maker that also keep the grid of the scanner.
- [PLY Polygon File Format](../p/ply-polygon-file-format.md): OptoCAT can export this as well.

## Technical specification

MeshLab copies the numbers straight from memory, so on the usual computers they are little-endian.

### Header

The header length stands in the header itself.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | not described |
| 2 | 2 | version |
| 4 | 2 | length of the header in bytes |
| 6 | 2 | the letters `BR` |
| 14 | 2 | width of the camera picture in pixels |
| 16 | 2 | height |
| 30 | 4 | distance between points in x, float |
| 34 | 4 | distance between points in y, float |
| 38 | 12 | position of the camera, 3 floats |
| 50 | 12 | position of the projector, 3 floats |
| 62 | 2 | not 0: the matrix has already been applied to the points |
| 128 | 64 | matrix, 16 floats, one row after another |
| 620 | 4 | only in version 0x0201: data type, signed |

The data type is 0 for a raster, 1 for a section and 2 for a cloud. MeshLab accepts only 0.

### Points

Records of 20 bytes follow the header until the end of the file.

| Size | Meaning |
|---|---|
| 12 | x, y, z as floats |
| 1 | quality |
| 1 | not used |
| 2 | column of the pixel |
| 2 | row of the pixel |
| 2 | colour, 5 bits for each part: red in bits 10 to 14, green in 5 to 9, blue in 0 to 4 |

### Triangles

The file stores no triangles. MeshLab puts the points into a grid by column and row. A square of four neighbours gives triangles only when the points at (c, r) and (c+1, r+1) both exist:

- (c, r), (c+1, r), (c+1, r+1), when the point at (c+1, r) exists;
- (c, r), (c+1, r+1), (c, r+1), when the point at (c, r+1) exists.

In version 0x0101 the last two corners of each triangle change places.

If the matrix has already been applied, MeshLab gives the mesh the inverse of it as its placement, which puts the mesh back in the scanner's own space.

## Open questions and notes

- Bytes that are missing from the header table are not explained in the reader.
- Whether columns and rows start at 0 is not said; MeshLab uses them as grid positions as they are.
- The unit of length is not stated.
- A search on the web found programs that list the format, but no second description of its layout.

## Sources

- [io_bre.h](https://github.com/cnr-isti-vclab/meshlab/blob/71e7b0b53cd98f520f84cb17b31bac6f1ef947cc/src/meshlabplugins/io_bre/io_bre.h)
- [io_bre.cpp](https://github.com/cnr-isti-vclab/meshlab/blob/71e7b0b53cd98f520f84cb17b31bac6f1ef947cc/src/meshlabplugins/io_bre/io_bre.cpp)
- [Exporting your data](https://gmv.cast.uark.edu/wp-content/uploads/2012/08/uncategorized_file-formats-exporting-your-data_.pdf)
