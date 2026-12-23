---
id: tillvision-vws
name: "TillVision VWS"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["vws", "pst", "inf"]
mime_types: []
platforms: []
developers: ["TILL Photonics"]
first_released: "~1998"
date_basis: "unsourced estimate"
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

# TillVision VWS

A file from TillVision, a program by TILL Photonics for taking pictures with a microscope.

## How to recognise it

A Microsoft compound file (OLE2) with the extension `.vws`. The picture data may be in a file of its own with the extension `.pst`.

## Versions and variants

Bio-Formats knows two kinds. In one the pictures are inside the `.vws` file. In the other they are in `.pst` files, each with an `.inf` text file.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats | reads both kinds; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: TillPhotonics TillVision](https://bio-formats.readthedocs.io/en/stable/formats/tillphotonics-tillvision.html)
- [Bio-Formats: `TillVisionReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-bsd/src/loci/formats/in/TillVisionReader.java) (dead link, no archived copy found)

Bio-Formats says that it has no official description.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Low byte first. The main part of the compound file is called `Contents`. When the pictures are inside it, each has a name and then five sizes: width, height, depth, channels and time points. The kind of pixel and the pixels follow, without packing.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Bio-Formats: `TillVisionReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-bsd/src/loci/formats/in/TillVisionReader.java) (dead link, no archived copy found)
- <https://bio-formats.readthedocs.io/en/stable/formats/tillphotonics-tillvision.html>
