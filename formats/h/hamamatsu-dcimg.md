---
id: hamamatsu-dcimg
name: "Hamamatsu DCIMG"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["dcimg"]
mime_types: []
platforms: []
developers: ["Hamamatsu"]
first_released: "~2012"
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

# Hamamatsu DCIMG

A format for long series of pictures from scientific cameras by Hamamatsu.

## How to recognise it

Files begin with `DCIMG`.

## Versions and variants

The file has a version number at offset 8. Bio-Formats knows more than one version, and warns that its reading is certain only for some.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats (Java) | reads the pixels |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: Hamamatsu DCIMG](https://bio-formats.readthedocs.io/en/stable/formats/hamamatsu-dcimg.html)

## Samples

None recorded yet.

## Original software

None found yet.

## Related formats

None recorded yet.

## Technical specification

From Bio-Formats: a header with the version, the number of frames and the size of the file. The plain pixels follow, frame by frame. In some files four pixels of each frame are kept in another place.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Bio-Formats: DCIMGReader.java](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/DCIMGReader.java)
- [Bio-Formats: Hamamatsu DCIMG](https://bio-formats.readthedocs.io/en/stable/formats/hamamatsu-dcimg.html)
