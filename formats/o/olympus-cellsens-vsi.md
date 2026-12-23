---
id: olympus-cellsens-vsi
name: "Olympus cellSens VSI"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["vsi", "ets"]
mime_types: []
platforms: []
developers: ["Olympus (now Evident)"]
first_released: "~2010"
date_basis: "estimate, with a sourced limit of <=2014"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Olympus cellSens VSI

Microscope pictures from Olympus's program cellSens. A small `.vsi` file goes with a folder that has the pixels in `.ets` files.

## How to recognise it

The `.vsi` file is a TIFF file. Next to it is a folder with the same name between underscores, and in its subfolders are the `.ets` files.

## Versions and variants

Bio-Formats' authors have specifications of version 1.3 (5 February 2010) and 1.6 (27 November 2012), but may not pass them on.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats (Java) | reads; the owner's own program is cellSens |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: cellSens VSI](https://bio-formats.readthedocs.io/en/stable/formats/cellsens-vsi.html). No public specification was found

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [TIFF](../t/tiff.md): the `.vsi` file itself
- [Olympus OIR](../o/olympus-oir.md), [Olympus FluoView](../o/olympus-fluoview-image.md): formats of other Olympus microscopes

## Technical specification

From Bio-Formats' source. The `.ets` file is cut into tiles. Each tile is not packed, or is JPEG, JPEG 2000, lossless JPEG, PNG or BMP. The notes are a tree of numbered fields in the `.vsi` file.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://raw.githubusercontent.com/ome/bio-formats-documentation/master/sphinx/about/whats-new.rst>
- [Bio-Formats format table](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)
- <https://bio-formats.readthedocs.io/en/stable/formats/cellsens-vsi.html>
- [Bio-Formats: `CellSensReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/CellSensReader.java)
