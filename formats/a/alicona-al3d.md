---
id: alicona-al3d
name: "Alicona AL3D"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["al3d"]
mime_types: []
platforms: []
developers: ["Alicona Imaging"]
first_released: "2003"
date_basis: "estimate, with a sourced limit of <=2003"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions", "samples"]
---

# Alicona AL3D

Surface measurements from the 3D microscopes of Alicona Imaging. A file holds a height map and can hold an ordinary picture of the same surface.

## How to recognise it

The file begins `AliconaImaging` followed by 0 and 0D (hexadecimal).

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.0 | 2003 | The version of the specification Bio-Formats has | [Bio-Formats](https://bio-formats.readthedocs.io/en/stable/formats/alicona-3d.html) |

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats (Java, GPL) | reads version 1.0, pixels and settings; its developers rate it "very good"; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: Alicona AL3D](https://bio-formats.readthedocs.io/en/stable/formats/alicona-3d.html). Its developers have the maker's specification, version 1.0 of 2003, but the page does not link to it
- [Bio-Formats: `AliconaReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/AliconaReader.java)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From Bio-Formats' source. After the 17 signature bytes comes a list of tags of 52 bytes each: a name (20 bytes), a value as text (30 bytes) and a line end. `TagCount` gives the number of tags, `Rows` and `Cols` the size, and `TextureImageOffset` and `DepthImageOffset` the places of the picture and the height map. Numbers in the data are little-endian.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Bio-Formats: Alicona AL3D](https://bio-formats.readthedocs.io/en/stable/formats/alicona-3d.html) (its developers hold a specification of version 1.0 from 2003)
- [Bio-Formats: `AliconaReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/AliconaReader.java)
- [Bio-Formats version history](https://bio-formats.readthedocs.io/en/stable/about/whats-new.html): support added on 27 October 2006
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Alicona 3D image`, from 3 files
