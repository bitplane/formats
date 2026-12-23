---
id: lambert-instruments-flim
name: "Lambert Instruments FLIM"
also_known_as: ["LI-FLIM"]
kinds: ["scientific or geospatial"]
extensions: ["fli"]
mime_types: []
platforms: []
developers: ["Lambert Instruments"]
first_released: "<=2009"
date_basis: "sourced; Bio-Formats added a reader in October 2009"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Lambert Instruments FLIM

A microscope file by Lambert Instruments for fluorescence lifetime imaging (FLIM).

## How to recognise it

Begins with a text header that has sections such as `FLIMIMAGE: LAYOUT` and ends with `{END}`. Not related to the Autodesk animation files that also use `.fli`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.0 | 2009 or earlier | Can be packed with gzip | [Bio-Formats source](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/LiFlimReader.java) |
| 2.0 | not found | Different field names; Bio-Formats finds no channels, phases or frequencies in it | [Bio-Formats source](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/LiFlimReader.java) |

## What opens it

| Program | What it does |
|---|---|
| [Bio-Formats](https://bio-formats.readthedocs.io/en/stable/formats/lambert-instruments-flim.html) | reads versions 1.0 and 2.0 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats page](https://bio-formats.readthedocs.io/en/stable/formats/lambert-instruments-flim.html). It says the Bio-Formats team has a specification but may not share it.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From Bio-Formats: a text header of `name = value` lines gives the pixel type, how values are packed, and the number of pixels in x, y and z. Version 1 also gives channels, phases, frequencies and time steps. The pixels follow straight after `{END}`.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://raw.githubusercontent.com/ome/bio-formats-documentation/master/sphinx/about/whats-new.rst>
- [Bio-Formats format table](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)
- [Bio-Formats: `LiFlimReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/LiFlimReader.java)
