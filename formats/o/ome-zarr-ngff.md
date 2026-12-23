---
id: ome-zarr-ngff
name: "OME-Zarr / NGFF"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["zarr"]
mime_types: []
platforms: []
developers: ["Open Microscopy Environment"]
first_released: "~2020"
date_basis: "estimate, with a sourced limit of <=2020"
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

# OME-Zarr / NGFF

Large microscope pictures cut into many small pieces, so that a program can fetch only the part it needs over the internet. It is Zarr, a way to store big tables of numbers, with descriptions added by the Open Microscopy Environment (OME). NGFF stands for Next Generation File Format.

## How to recognise it

It is normally a folder, not one file. The folder's name often ends in `.zarr`. From version 0.5 it has a file `zarr.json` inside.

## Versions and variants

The website has specifications of these versions: 0.1, 0.2, 0.3, 0.4, 0.5 and 0.6, which it calls the latest release. Version 0.5 moved to version 3 of Zarr.

## What opens it

| Program | What it does |
|---|---|
| ome-zarr-py (Python) | the owner's own library |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OME-Zarr specifications](https://ngff.openmicroscopy.org/specifications/index.html), OME
- [OME-NGFF: a next-generation file format for expanding bioimaging data-access strategies](https://doi.org/10.1038/s41592-021-01326-w), Nature Methods, 2021

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [OME-TIFF](../o/ome-tiff.md), [OME-XML](../o/ome-xml.md): formats from the same group

## Technical specification

Every picture is a group with several arrays: the full size, and smaller copies. Each array is cut into pieces. The descriptions are JSON text, and give the axes, the scale and the list of smaller copies.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://github.com/ome/ngff>
- <https://github.com/ome/ome-zarr-py>
- <https://ngff.openmicroscopy.org/specifications/index.html>
- <https://ngff.openmicroscopy.org/0.5/index.html>
