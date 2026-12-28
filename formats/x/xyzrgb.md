---
id: xyzrgb
name: "XYZRGB point cloud"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["xyzrgb"]
mime_types: []
platforms: ["any"]
developers: []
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
needs: ["date", "samples", "developer"]
---

# XYZRGB point cloud

A cloud of points in plain text, with a colour for each point.

## How to recognise it

There is no mark. Each line has six numbers.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Open3D](https://github.com/isl-org/Open3D/blob/d40a92d1f0631093bb624a79da2f56242b1be72b/cpp/open3d/io/file_format/FileXYZRGB.cpp) | reads and writes the files |

## Documentation

- [Open3D: `FileXYZRGB.cpp`](https://github.com/isl-org/Open3D/blob/d40a92d1f0631093bb624a79da2f56242b1be72b/cpp/open3d/io/file_format/FileXYZRGB.cpp): the reader and the writer

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

One line for each point: `x y z r g b`. Open3D writes the numbers with ten digits after the point. It leaves out lines without six numbers when it reads, and it writes a file only when the points have colours.

## Open questions and notes

- A list of file endings gives the ending to XYZ RGB Inc. No page of the maker was found that says so.

## Sources

- Date: no source
- [Open3D: `FileXYZRGB.cpp`](https://github.com/isl-org/Open3D/blob/d40a92d1f0631093bb624a79da2f56242b1be72b/cpp/open3d/io/file_format/FileXYZRGB.cpp)
