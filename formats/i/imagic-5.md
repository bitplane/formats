---
id: imagic-5
name: "IMAGIC-5"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["hed", "img"]
mime_types: []
platforms: []
developers: ["Image Science"]
first_released: "~1980"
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

# IMAGIC-5

IMAGIC is a program for making 3D shapes of tiny things from many electron microscope pictures. It is by Image Science. The pictures are in two files, `.hed` with the descriptions and `.img` with the pixels.

## How to recognise it

Extensions `.hed` and `.img`. There is no clear signature.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats (Java) | reads the pixels; refuses the types `COMP` and `RECO` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: IMAGIC](https://bio-formats.readthedocs.io/en/stable/formats/imagic.html): rates the available information as very good

## Samples

None recorded yet.

## Original software

- [IMAGIC](https://www.imagescience.de/), by Image Science

## Related formats

None recorded yet.

## Technical specification

From Bio-Formats: the `.hed` file has 1,024 bytes for each picture, with the date, height, width and a 4-letter type for the numbers. `PACK` is one byte per pixel, `INTG` a whole number and `REAL` a fraction. The `.img` file has the plain pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Bio-Formats: ImagicReader.java](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/ImagicReader.java)
- [Bio-Formats: IMAGIC](https://bio-formats.readthedocs.io/en/stable/formats/imagic.html)
