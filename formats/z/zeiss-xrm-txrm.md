---
id: zeiss-xrm-txrm
name: "Zeiss XRM / TXRM"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["txm", "txrm"]
mime_types: []
platforms: []
developers: ["ZEISS X-Ray Microscopy"]
first_released: "~2005"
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

# Zeiss XRM / TXRM

X-ray pictures from the 3D X-ray microscopes made by Zeiss.

## How to recognise it

A Microsoft Compound File: it starts with `D0 CF 11 E0`. Office files start the same way.

## Versions and variants

There are two extensions, `.txrm` and `.txm`. Bio-Formats reads both in the same way. The file itself says if it holds the X-ray pictures ("Tomography") or the finished 3D picture ("Recon").

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats | reads, since version 8.3.0 (August 2025); no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: Zeiss XRM](https://bio-formats.readthedocs.io/en/stable/formats/zeiss-xrm.html)

## Samples

None recorded yet.

## Original software

- XRM Data Explorer, a free program by Zeiss. No link was found.

## Related formats

- [Zeiss CZI](../z/zeiss-czi.md) and [Zeiss ZVI](../z/zeiss-zvi.md): other microscope formats by Zeiss

## Technical specification

The file holds small files in folders. The folder `ImageInfo` has the width, the height, the kind of numbers, the pixel size and the settings of the X-ray source. The pictures are in folders with the names `ImageData1`, `ImageData2` and so on, one file each. From [Bio-Formats: `ZeissXRMReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/ZeissXRMReader.java).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- <https://bio-formats.readthedocs.io/en/stable/formats/zeiss-xrm.html>
- <https://bio-formats.readthedocs.io/en/stable/about/whats-new.html>
