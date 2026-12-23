---
id: topometrix-afm
name: "Topometrix AFM"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["tfr", "ffr", "zfr", "zfp", "2fl"]
mime_types: []
platforms: []
developers: ["TopoMetrix"]
first_released: "~1992"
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

# Topometrix AFM

A height map from a TopoMetrix scanning probe microscope, saved by its SPMLab program. TopoMetrix later became ThermoMicroscopes and then part of Veeco.

## How to recognise it

No fixed signature known. The version number is text at 2.

## Versions and variants

Gwyddion reads SPMLab R4 to R7. Bio-Formats treats version 5 apart from the others. SPMLab also has a separate `.flt` format with floating-point numbers.

## What opens it

| Program | What it does |
|---|---|
| Gwyddion | reads R4 to R7; no writing |
| Bio-Formats | reads; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: Topometrix](https://bio-formats.readthedocs.io/en/stable/formats/topometrix.html)
- [Bio-Formats: `TopometrixReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/TopometrixReader.java)

Bio-Formats says that it has no official description. Its reader follows code from ImageSXM.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Low byte first. The start of the file is text: the version, the place where the pixels start, the date and a comment. Then come the width and the height, the real size and the scan settings. Each pixel has 16 bits.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Gwyddion: supported file formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [Bio-Formats: `TopometrixReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/TopometrixReader.java)
- <https://bio-formats.readthedocs.io/en/stable/formats/topometrix.html>
