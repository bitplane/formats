---
id: quesant-afm
name: "Quesant AFM"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["afm"]
mime_types: []
platforms: []
developers: ["Quesant Instrument"]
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
needs: ["date", "versions", "documentation", "samples"]
---

# Quesant AFM

Measurements of very small surfaces from Quesant's atomic force microscopes.

## How to recognise it

No signature is given by the readers. The file begins with a list of four-letter names, such as `SDES`, `DATE` and `IMAG`. The extension is `.afm`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Gwyddion | reads |
| Bio-Formats (Java) | reads the pixels |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [RHK Technology SPM](../r/rhk-technology-spm.md): files from another maker's microscopes

## Technical specification

From Bio-Formats' source. Numbers are little-endian. Each name in the list is followed by a place in the file (4 bytes):

| Name | What is there |
|---|---|
| `SDES`, `DESC` | notes |
| `DATE` | the date |
| `HARD` | the size of the area and the settings |
| `IMAG` | the picture |

The picture begins with its width (2 bytes). It is always square. The heights follow, 2 bytes each.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Gwyddion: file formats](http://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [Bio-Formats: `QuesantReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/QuesantReader.java)
