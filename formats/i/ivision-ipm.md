---
id: ivision-ipm
name: "IVision IPM"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["ipm"]
mime_types: []
platforms: ["macOS"]
developers: ["BioVision Technologies"]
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
needs: ["date", "samples"]
---

# IVision IPM

IPM is the format of iVision, a program for microscope pictures.

## How to recognise it

Extension `.ipm`. Files begin with a version number in text (Bio-Formats).

## Versions and variants

None were compared.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats (Java) | reads the pixels; refuses 16-bit colour and square-root files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: supported formats](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)

## Samples

None recorded yet.

## Original software

- [iVision-Mac 4.5](https://www.biovis.com/ivision.htm), Mac OS X 10.5 to 10.10, by BioVision Technologies: the maker gives out a demo on request. The page calls it the successor of BD IPLab 3.6

Manuals of the forerunner IPLab:

- [IPLab for Macintosh, Extensions Manual](https://archive.org/details/manualzilla-id-5685215)
- [IPLab 3.5 for Macintosh](https://archive.org/details/manualzilla-id-6718482), in Japanese

None of them was opened for this page.

## Related formats

None recorded yet.

## Technical specification

From Bio-Formats: a 4-letter version, the type of the numbers, the width and height (4 bytes each) and the number of pictures. The plain pixels follow. Notes in XML are at the end.

## Open questions and notes

None recorded yet.

## Sources

- Maker, platform: [the maker's page on iVision](https://www.biovis.com/ivision.htm)
- Date: no source
- [Bio-Formats: IvisionReader.java](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/IvisionReader.java)
