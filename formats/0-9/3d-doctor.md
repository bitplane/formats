---
id: 3d-doctor
name: "3D-DOCTOR files"
also_known_as: ["SUF", "BND", "VOL"]
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["suf", "vol", "prj", "bnd", "slc", "ctr", "lst", "tri", "xyz", "pnt"]
mime_types: []
platforms: ["Windows"]
developers: ["Able Software"]
first_released: "<=2012"
date_basis: "sourced limit: the handbook"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "specification"]
---

# 3D-DOCTOR files

Files of 3D-DOCTOR, a program that makes 3D models from the slices of medical scanners and microscopes. The user draws or finds the edges of an organ in each slice, and the program builds a surface from them. Its main files are binary and not described. The handbook describes the text files.

## How to recognise it

| Ending | Content | Form |
|---|---|---|
| `.prj` | project | binary, not described |
| `.vol` | volume | binary, not described |
| `.suf` | surface | binary, not described |
| `.bnd` | edges in each slice | text |
| `.ctr` | contours with directions | text |
| `.lst` | list of the pictures of a stack | text, first line `STACK LIST FILE` |
| `.tri` | triangles | text |
| `.xyz` | loose points with values | text |
| `.hdr` | how to read a picture without a known format: size, planes, bits, bytes to skip | its form is not described |
| `.slc`, `.pnt`, `.roi`, `.ibl` | slices, points, edges for other programs | named only |

`.prj`, `.vol`, `.xyz` and `.slc` are used by many other programs too.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| 3D-DOCTOR (Windows, closed) | the program itself. It saves surfaces as DXF, IGES, 3DS, VRML, STL, OBJ and TRI too |

## Documentation

- [3D-DOCTOR User's Manual](https://www.ablesw.com/3ddr-manual.pdf) (2012) at the maker's site: pages on boundaries, contours, points and lists of files. The [same manual](https://archive.org/details/manualzilla-id-5754141) is at the Internet Archive

## Samples

None of the program's own files were found. The text files can be written from the description.

## Original software

- [3D-DOCTOR](https://www.ablesw.com/3d-doctor.html) for Windows, the maker's page with a free trial. The program was not downloaded for this page. The page also has a pelvis saved by the program as STL, DXF, IGES, OBJ, VRML and 3DS

## Related formats

- [3D Studio scene (3DS, PRJ, MLI)](../0-9/3d-studio-3ds.md), [Wavefront OBJ model and MTL material](../w/wavefront-obj.md), [STL (stereolithography)](../s/stl-stereolithography.md): forms in which surfaces are saved

## Technical specification

The text files, as the handbook describes them.

**`.bnd`, one or more objects:**

```
OBJECT ObjectName ColorCode
S1
X0, Y0
X1, Y1
...
X0, Y0
END
S2
...
END
END
```

`S1`, `S2` and so on are numbers of slices, such as 0, 1 or 34. Each edge is closed, so its last point is the first one again. `END` closes each edge, and one more `END` closes the object.

**`.bnd`, short form:** the edge begins with a number for its height (Z) instead of `S1`, and there is no `OBJECT` line. One more `END` closes the file.

**`.ctr`:** for each contour the line `BEGIN`, then lines `X Y Z I J K` with a point and its direction, then `END`.

**`.lst`:** the first line is `STACK LIST FILE`. Each further line is the name of one picture.

**`.tri`:** the first line is the name of the object. Each further line is a triangle, with nine numbers for its three corners.

**`.xyz`:** lines `X Y Z VALUE` with one space between the numbers, no heading and no empty lines.

## Open questions and notes

- The binary files `.prj`, `.vol` and `.suf`
- One list of formats gives `.obj` to 3D-DOCTOR. In the handbook this is only the well-known [OBJ](../w/wavefront-obj.md) of Wavefront
- Still to find: layout of the binary files

## Sources

- Date: [3D-DOCTOR User's Manual](https://www.ablesw.com/3ddr-manual.pdf), which is dated 2012
- [3D-DOCTOR](https://www.ablesw.com/3d-doctor.html), the maker's page
- [Konvertor's 3D list](https://www.logipole.com/formats-3d-en.htm), on `.obj`
