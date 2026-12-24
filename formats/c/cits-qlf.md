---
id: cits-qlf
name: "CITS Data Transfer Format"
also_known_as: ["QLF"]
kinds: ["vector", "scientific or geospatial"]
extensions: ["qlf"]
mime_types: []
platforms: []
developers: []
first_released: "<=2008"
date_basis: "sourced limit: a message on a mailing list of February 2008 asks about it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "documentation", "samples", "second reader"]
---

# CITS Data Transfer Format

QLF is the text format in which the Centre for Topographic Information in Sherbrooke, a part of Natural Resources Canada, took in and gave out map data.

## How to recognise it

- Text, with the ending `.qlf`, or `.qlf.gz` when compressed with gzip. No signature is recorded.

## Versions and variants

- None are named.

## What opens it

| Program | What it does |
|---|---|
| [FME](https://safe.com/) | reads and writes it (commercial) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/qlf/qlf.htm), which calls it a published text format.
- [FME's list of the attributes](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/qlf/Feature_Representation.htm).
- [A message on the Ottawa users list](https://lists.osgeo.org/pipermail/ottawa_users/2008-February/000479.html) of February 2008, whose writer found no reader besides FME.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Digital Map Data Format](../d/dmdf.md) and [Spatial Archive and Interchange Format](../s/saif.md), other Canadian map formats.

## Technical specification

The layout of the text is not known. A file holds points, lines and polygons in two dimensions, and also objects without any shape. The areas of one polygon object may lie apart and may have holes. Every object has the same number of attributes, without names of their own: FME calls them F1, F2 and so on. Each is up to 20 characters long. A `.prj` file beside it can name the projection.

## Open questions and notes

- The published description itself was not found.

## Sources

- Date: [message on the Ottawa users list](https://lists.osgeo.org/pipermail/ottawa_users/2008-February/000479.html)
- [FME's page on the format](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/qlf/qlf.htm)
- [FME's list of the attributes](https://docs.safe.com/fme/html/FME-Form-Documentation/FME-ReadersWriters/qlf/Feature_Representation.htm)
