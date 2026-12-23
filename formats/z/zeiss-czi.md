---
id: zeiss-czi
name: "Zeiss CZI"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["czi"]
mime_types: []
platforms: []
developers: ["Zeiss"]
first_released: "<=2012"
date_basis: "sourced limit: Bio-Formats 4.4.0 reads it, July 2012"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Zeiss CZI

The format in which ZEN, the microscope software by Zeiss, saves its pictures. One file can hold many pictures of the same object: at different places, depths, times and colours.

## How to recognise it

Files have the extension `.czi`. No signature was found in the sources below.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats | reads; no writing |
| libCZI (Zeiss) | reads and writes; the maker's own library, free software |
| pylibCZIrw (Zeiss) | reads and writes; for Python |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [libCZI documentation](https://zeiss.github.io/libczi/), which explains how a file is built
- [Zeiss: CZI](https://www.zeiss.com/microscopy/en/products/software/zeiss-zen/czi-image-file-format.html)
- [Bio-Formats: Zeiss CZI](https://bio-formats.readthedocs.io/en/stable/formats/zeiss-czi.html)

Zeiss gives the full specification on request. The makers of Bio-Formats have it but may not pass it on.

## Samples

- the [Bio-Formats page](https://bio-formats.readthedocs.io/en/stable/formats/zeiss-czi.html) has a link to public sample pictures

## Original software

- [ZEN](https://www.zeiss.com/microscopy/en/products/software/zeiss-zen/czi-image-file-format.html), by Zeiss

## Related formats

- [Zeiss ZVI](../z/zeiss-zvi.md): the older format by Zeiss
- [Zeiss LSM](../l/lsm.md): another microscope format by Zeiss
- [JPEG XR](../j/jpeg-xr.md): one of the ways the pictures are packed

## Technical specification

A file is a set of blocks. A header at the start gives the places of three of them: a description of the whole file in XML, a list of the pictures, and a list of attachments. Each picture is a flat piece with its place and a number for its colour, depth or time. Pictures can also be stored smaller, for a quick view of the whole. They can be packed with JPEG XR or Zstandard.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://bio-formats.readthedocs.io/en/stable/about/whats-new.html>
- [Bio-Formats format table](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)
- <https://zeiss.github.io/libczi/pages/mainpage.html>
- <https://bio-formats.readthedocs.io/en/stable/formats/zeiss-czi.html>
- <https://github.com/ZEISS/libczi>
- <https://www.zeiss.com/microscopy/en/products/software/zeiss-zen/czi-image-file-format.html>
