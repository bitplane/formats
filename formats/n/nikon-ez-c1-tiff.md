---
id: nikon-ez-c1-tiff
name: "Nikon EZ-C1 TIFF"
also_known_as: []
kinds: ["raster", "scientific or geospatial"]
extensions: ["tif", "tiff"]
mime_types: []
platforms: []
developers: ["Nikon"]
first_released: ""
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "versions"]
---

# Nikon EZ-C1 TIFF

A [TIFF](../t/tiff.md) picture saved by EZ-C1, Nikon's program for its C1 confocal microscope.

## How to recognise it

A TIFF whose Software tag contains `EZ-C1`.

## Versions and variants

No versions were found.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats (open source) | reads the picture and the facts about it |
| any TIFF reader | should show the picture without the extra facts; not tested |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: Nikon EZ-C1 TIFF](https://bio-formats.readthedocs.io/en/stable/formats/nikon-ez-c1-tiff.html)
- [Bio-Formats: NikonTiffReader.java](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/NikonTiffReader.java)

## Samples

None found yet.

## Original software

None found yet.

## Related formats

- [TIFF](../t/tiff.md)
- [Nikon Elements TIFF](../n/nikon-elements-tiff.md)

## Technical specification

The TIFF picture description holds the facts as lines of text, with a tab between a name and its value. The names begin with one of these: `document`, `history Acquisition`, `history objective`, `history laser`, `history step`, `sensor s_params` or `view`.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- <https://bio-formats.readthedocs.io/en/stable/formats/nikon-ez-c1-tiff.html>
- [Bio-Formats: NikonTiffReader.java](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/NikonTiffReader.java)
