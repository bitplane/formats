---
id: sirovision-sjt
name: "SiroVision 3D image (SJT)"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["sjt"]
mime_types: []
platforms: []
developers: ["CSIRO", "Datamine"]
first_released: "<=2008"
date_basis: "first date on the page that describes it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "second reader"]
---

# SiroVision 3D image (SJT)

File of the program SiroVision with 3D surfaces and the photographs that cover them. It is a [TIFF](../t/tiff.md) file with the photographs, and in private tags the points of a mesh for each of them.

## How to recognise it

- A normal TIFF header. CSIRO's private tags tell it from other TIFF files; their numbers aren't given in the source.

## Versions and variants

- Early versions of the program used the ending `.tif`.
- `.sjtx` is a later format. It isn't TIFF any more and its layout is unknown.

## What opens it

| Program | What it does |
|---|---|
| Any TIFF reader | Shows the photographs, if the file is renamed to `.tif` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SiroVision 3D image format](https://paulbourke.net/dataformats/sjt/), by Paul Bourke, who worked it out from files. He has a converter, `siro2mesh`

## Samples

None recorded yet.

## Original software

- SiroVision, by CSIRO and Datamine

## Related formats

- [TIFF](../t/tiff.md): the file format underneath

## Technical specification

Each TIFF directory holds one photograph and one mesh. The private tags give:

- the number of image pixels for each mesh point
- the rows and columns of the mesh
- the pixel in the photograph where the mesh starts
- the mesh points

The points are stored as three 32-bit counts, for x, y and z, and then all x, all y and all z as 64-bit floats. The three counts are normally the same: rows times columns. Points run down a column first: point number `column * rows + row`. The mesh covers the photograph evenly, with row 0 at its top.

## Open questions and notes

- The tag numbers would be needed to read the mesh. They stand in every file, but none was opened.

## Sources

- [SiroVision 3D image format](https://paulbourke.net/dataformats/sjt/)
