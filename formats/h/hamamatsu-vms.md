---
id: hamamatsu-vms
name: "Hamamatsu VMS"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["vms"]
mime_types: []
platforms: []
developers: ["Hamamatsu"]
first_released: "~2003"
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

# Hamamatsu VMS

VMS is a format of Hamamatsu's slide scanners. The `.vms` file is a text file that lists the JPEG pictures of the slide.

## How to recognise it

Extension `.vms`, or `.vmu`. The text has a section `[Virtual Microscope Specimen]` or `[Uncompressed Virtual Microscope Specimen]`.

## Versions and variants

| Kind | Pictures | Source |
|---|---|---|
| VMS | JPEG | OpenSlide |
| VMU | NGR, a plain format | OpenSlide |

## What opens it

| Program | What it does |
|---|---|
| OpenSlide | reads both kinds |
| Bio-Formats (Java) | reads the JPEG kind |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenSlide: Hamamatsu format](https://openslide.org/formats/hamamatsu/)

## Samples

None recorded yet.

## Original software

None found yet.

## Related formats

- [Hamamatsu NDPI](../h/hamamatsu-ndpi.md): by the same makers

## Technical specification

From OpenSlide: the text file gives the number of rows and columns, and the names of the picture files. It also names a small map of the slide, a photo of the whole slide, and a file with places where decoding can start.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [OpenSlide: Hamamatsu format](https://openslide.org/formats/hamamatsu/)
- [Bio-Formats: HamamatsuVMSReader.java](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/HamamatsuVMSReader.java)
