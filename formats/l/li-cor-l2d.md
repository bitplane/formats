---
id: li-cor-l2d
name: "Li-Cor L2D"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["l2d", "scn", "tif"]
mime_types: []
platforms: []
developers: ["LI-COR Biosciences"]
first_released: "~2000"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples"]
---

# Li-Cor L2D

Scans of laboratory gels from LI-COR Biosciences imaging machines. The `.l2d` file is a list; the pictures are TIFF files in folders beside it.

## How to recognise it

Bio-Formats looks for the text `LI-COR LI2D` near the start.

## Versions and variants

No versions were found.

## What opens it

| Program | What it does |
|---|---|
| [Bio-Formats](https://bio-formats.readthedocs.io/en/stable/formats/li-cor-l2d.html) | reads the list and the TIFF pictures |

Any TIFF reader can open the pictures on their own.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats page](https://bio-formats.readthedocs.io/en/stable/formats/li-cor-l2d.html). The Bio-Formats team has no specification.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [TIFF](../t/tiff.md): holds the pixels

## Technical specification

From Bio-Formats: the `.l2d` file is text that names the scans (`ScanNames`). Each scan has a folder with a `.scn` text file and the TIFF pictures. The `.scn` file has lines for the experiment, the picture names, comments, scan date, scanner name and channels.

## Open questions and notes

- Bio-Formats could read it by 2009, so the format is at least that old.

## Sources

- Date: no source
- [Bio-Formats: `L2DReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/L2DReader.java)
