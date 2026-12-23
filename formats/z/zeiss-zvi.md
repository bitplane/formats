---
id: zeiss-zvi
name: "Zeiss ZVI"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["zvi"]
mime_types: []
platforms: []
developers: ["Carl Zeiss Microscopy"]
first_released: "<=2001"
date_basis: "sourced limit: version 1.0 of the specification, January 2001"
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

# Zeiss ZVI

Zeiss Vision Image, the format of the microscope software AxioVision by Zeiss. ZEN and its [CZI](../z/zeiss-czi.md) format have replaced it.

## How to recognise it

A Microsoft Compound File with the extension `.zvi`. It starts with `D0 CF 11 E0`, as old Office files do.

## Versions and variants

| Specification | Date |
|---|---|
| 1.0 | January 2001 |
| 2.0.1 | April 2005 |
| 2.0.2 | August 2006 |
| 2.0.5 | August 2010 |

From [the Bio-Formats page](https://bio-formats.readthedocs.io/en/stable/formats/zeiss-axiovision-zvi.html).

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats | reads versions 1.0 and 2.0; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: Zeiss AxioVision ZVI](https://bio-formats.readthedocs.io/en/stable/formats/zeiss-axiovision-zvi.html)

Zeiss wrote a specification, but it was never made public.

## Samples

None recorded yet.

## Original software

AxioVision, by Zeiss. Support for it ended in May 2021. No copy was found.

## Related formats

- [Zeiss CZI](../z/zeiss-czi.md): the later format
- [Zeiss LSM](../l/lsm.md)

## Technical specification

The file holds small files in folders. Each picture is in a file with the name `CONTENTS`, in a folder for one colour, depth, time or place. The pixels are not packed, or are packed with JPEG or zlib. From [Bio-Formats: `ZeissZVIReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/ZeissZVIReader.java).

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://bio-formats.readthedocs.io/en/stable/formats/zeiss-axiovision-zvi.html>
- <https://bio-formats.readthedocs.io/en/stable/formats/zeiss-axiovision-zvi.html>
