---
id: jpk-afm
name: "JPK AFM"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["jpk", "jpk-qi-image", "jpk-force", "jpk-force-map", "jpk-qi-data"]
mime_types: []
platforms: []
developers: ["JPK Instruments"]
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

# JPK AFM

Measurement files from atomic force microscopes made by JPK Instruments. A picture file holds the measured height and other channels as [TIFF](../t/tiff.md) pages with JPK's own tags.

## How to recognise it

- Pictures (`.jpk`, `.jpk-qi-image`): an ordinary TIFF. It is only told apart by JPK's private tags.
- Force curves and maps (`.jpk-force`, `.jpk-force-map`, `.jpk-qi-data`): a ZIP file with entries named `header.properties` or `segments/0`.

## Versions and variants

Two kinds are known: TIFF pictures and ZIP files with curves. No version numbers were found.

## What opens it

| Program | What it does |
|---|---|
| Gwyddion | reads pictures, force curves and curve maps; does not write |
| Bio-Formats | reads the TIFF pictures (`.jpk` only) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- No document from JPK was found. [Gwyddion's reader](https://github.com/christian-sahlmann/gwyddion/blob/master/modules/file/jpkscan.c) shows the private tags.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [TIFF](../t/tiff.md): the picture file's structure

## Technical specification

The `.jpk` picture is a TIFF with several pages: the first is a preview and the rest are measured channels, as Bio-Formats treats them. Private tags give the scan size, the name of each channel, and how to turn stored numbers into real units.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Gwyddion's file format table](http://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [Gwyddion: `jpkscan.c`](https://github.com/christian-sahlmann/gwyddion/blob/master/modules/file/jpkscan.c) (a mirror)
- [Bio-Formats: `JPKReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/JPKReader.java)
