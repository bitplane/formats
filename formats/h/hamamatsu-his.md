---
id: hamamatsu-his
name: "Hamamatsu HIS"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["his"]
mime_types: []
platforms: []
developers: ["Hamamatsu"]
first_released: "~1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Hamamatsu HIS

An image format of programs by Hamamatsu for scientific cameras. A file can hold a series of pictures.

## How to recognise it

Extension `.his`. Files begin with `IM` (Bio-Formats).

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats (Java) | reads the pixels |
| Image SXM (Macintosh) | reads, according to Bio-Formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: Hamamatsu HIS](https://bio-formats.readthedocs.io/en/stable/formats/hamamatsu-his.html): rates the available information as fair

## Samples

None recorded yet.

## Original software

None found yet.

## Related formats

None recorded yet.

## Technical specification

From Bio-Formats: little-endian. Each picture has a 64-byte header: `IM`, the length of a comment, width, height, and the type of the pixels. The number of pictures is at offset 14. The comment and the pixels follow.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Bio-Formats: HISReader.java](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/HISReader.java)
- [Bio-Formats: Hamamatsu HIS](https://bio-formats.readthedocs.io/en/stable/formats/hamamatsu-his.html)
