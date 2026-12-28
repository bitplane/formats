---
id: pot-pwn
name: "PWN points with normals"
also_known_as: ["POT PWN"]
kinds: ["3D model or scene"]
extensions: ["pwn"]
mime_types: []
platforms: []
developers: ["Shengjun Liu", "Charlie C. L. Wang"]
first_released: "<=2011"
date_basis: "sourced limit: version 4.60 of 3D Object Converter, March 2011"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "date"]
---

# PWN points with normals

Clouds of 3D points, each with a direction, as plain text. They are the files of the Point Orientation Tool (POT) from the Chinese University of Hong Kong.

## How to recognise it

Plain text without a signature. The first line is one whole number, and the file has twice as many lines of three numbers after it.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Point Orientation Tool | reads and writes it; C++ source for academic use |
| 3D Object Converter (Windows, closed) | reads it, by its history |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Point Orientation Tool](https://mewangcl.github.io/Projects/projPOT.html), with the layout of the file
- [History of 3D Object Converter](http://3dconverter.synology.me/3doc/history-h.html)

## Samples

The source package on the [page of the tool](https://mewangcl.github.io/Projects/projPOT.html) holds test files. It was not opened for this page.

## Original software

- [Point Orientation Tool](https://mewangcl.github.io/Projects/projPOT.html), 4.4 MB, for academic use

It was not opened for this page.

## Related formats

- [PLY Polygon File Format](../p/ply-polygon-file-format.md), [Point Cloud Data (PCD)](../p/point-cloud-data-pcd.md): other formats for clouds of points

## Technical specification

| Lines | Content |
|---|---|
| 1 | N, the number of points |
| N | x y z of every point |
| N | x y z of every direction (normal) |

## Open questions and notes

None recorded yet.

## Sources

- [Point Orientation Tool](https://mewangcl.github.io/Projects/projPOT.html)
- [History of 3D Object Converter](http://3dconverter.synology.me/3doc/history-h.html)
