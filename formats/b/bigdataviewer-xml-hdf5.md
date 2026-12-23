---
id: bigdataviewer-xml-hdf5
name: "BigDataViewer XML + HDF5"
also_known_as: ["BDV"]
kinds: ["scientific or geospatial"]
extensions: ["xml", "h5"]
mime_types: []
platforms: []
developers: ["Tobias Pietzsch"]
first_released: "~2012"
date_basis: "estimate, with a sourced limit of >=2012"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# BigDataViewer XML + HDF5

Very large microscope pictures, often of living samples seen from several sides over time. It was made for BigDataViewer, a part of the free program Fiji, so that any place in the picture opens quickly.

## How to recognise it

There are two files: an XML file, and an HDF5 file that starts `89 48 44 46 0D 0A 1A 0A`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats | decodes the picture: pixels rated good |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [BigDataViewer](https://imagej.net/plugins/bdv/), with a description of the format and sample data
- [Bio-Formats: Big Data Viewer](https://bio-formats.readthedocs.io/en/stable/formats/big-data-viewer.html)

## Samples

- [BigDataViewer](https://imagej.net/plugins/bdv/): a fly embryo, linked from the page

## Original software

- [BigDataViewer](https://imagej.net/plugins/bdv/), in Fiji, free and open source; it writes the format

## Related formats

- [HDF5](../h/hdf5.md): the container for the pixels
- [Imaris IMS](../b/bitplane-imaris-ims.md): a similar format that BigDataViewer can also open

## Technical specification

From BigDataViewer's page. The XML file holds the details, such as the size of the pixels and how the views lie to each other. The HDF5 file holds the pixels in blocks, at several sizes.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://github.com/bigdataviewer/bigdataviewer-core>
- <https://bio-formats.readthedocs.io/en/latest/supported-formats.html>
- [BigDataViewer](https://imagej.net/plugins/bdv/)
- [Bio-Formats: Big Data Viewer](https://bio-formats.readthedocs.io/en/stable/formats/big-data-viewer.html)
