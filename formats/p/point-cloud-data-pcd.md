---
id: point-cloud-data-pcd
name: "Point Cloud Data (PCD)"
also_known_as: ["PCD", "PCL point cloud"]
kinds: ["3D model or scene"]
extensions: ["pcd"]
mime_types: []
platforms: []
developers: ["Point Cloud Library"]
first_released: ""
date_basis: ""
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

# Point Cloud Data (PCD)

A set of points in space, for example from a laser scanner or a depth camera. It is the format of the Point Cloud Library (PCL), which is much used in robotics. Each point can have any number of values.

## How to recognise it

Text at the start, often with the remark `# .PCD v.7 - Point Cloud Data file format`. The first entry is `VERSION`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Point Cloud Library | open library that reads and writes the format |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Point Cloud Library: the PCD file format](https://pointclouds.org/documentation/tutorials/pcd_file_format.html)

## Samples

- Point Cloud Library, test data: [`model.pcd`](https://github.com/PointCloudLibrary/data/blob/5c26bdd0591ba150b91858b5c9fe5e91cb39ae86/biwi_face_database/model.pcd), [`learn0.pcd`](https://github.com/PointCloudLibrary/data/blob/5c26bdd0591ba150b91858b5c9fe5e91cb39ae86/segmentation/mOSD/learn/learn0.pcd)

## Original software

- [Point Cloud Library, releases](https://github.com/PointCloudLibrary/pcl/releases): installers for Windows and the source
- [Point Cloud Library, downloads](https://pointcloudlibrary.github.io/downloads/): the project's own page

## Related formats

- [Photo CD](../p/photo-cd.md): pictures from Kodak, with the same ending
- [PLY Polygon File Format](../p/ply-polygon-file-format.md): another format used for point clouds

## Technical specification

The head is text, one entry on each line, always in this order:

| Entry | Meaning |
|---|---|
| `VERSION` | .7 |
| `FIELDS` | names of the values, for example `x y z rgb` |
| `SIZE` | bytes for each value: 1, 2, 4 or 8 |
| `TYPE` | `I` signed, `U` unsigned, `F` float |
| `COUNT` | how many numbers belong to each value, normally 1 |
| `WIDTH` | points in a row |
| `HEIGHT` | number of rows; 1 if the points have no order |
| `VIEWPOINT` | place and direction of the scanner: x, y, z and a quaternion w, x, y, z |
| `POINTS` | number of all points |
| `DATA` | `ascii`, `binary` or `binary_compressed` |

The points follow right after the line with `DATA`:

- `ascii`: one point on each line
- `binary`: the values as they lie in memory
- `binary_compressed`: two 32-bit numbers with the compressed and the full size, then data packed with the method LZF. Before packing, all values of the first kind are put together, then all of the second, and so on.

If the cloud has rows, points that the camera could not measure are stored as NaN.

## Open questions and notes

The page says nothing about the byte order of the binary forms.

In the example the colour is a single float; how red, green and blue are packed in it isn't told there.

Other readers were not opened.

## Sources

- [Point Cloud Library: the PCD file format](https://pointclouds.org/documentation/tutorials/pcd_file_format.html)
