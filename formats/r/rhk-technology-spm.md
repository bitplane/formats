---
id: rhk-technology-spm
name: "RHK Technology SPM"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["sm2", "sm3", "sm4"]
mime_types: []
platforms: []
developers: ["RHK Technology"]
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
needs: ["date", "documentation", "samples"]
---

# RHK Technology SPM

Measurements of very small surfaces from RHK Technology's microscopes, which feel or scan a surface with a fine tip.

## How to recognise it

| Extension | Begins with |
|---|---|
| `.sm3` | `AA 00`, according to Bio-Formats, which calls it XPM |
| `.sm2` | text |

No signature for `.sm4` was found.

## Versions and variants

There are three: SM2, SM3 and SM4. Gwyddion has a separate reader for each.

## What opens it

| Program | What it does |
|---|---|
| Gwyddion | reads SM2, SM3 and SM4 |
| Bio-Formats (Java) | reads SM2 and SM3 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Quesant AFM](../q/quesant-afm.md): files from another maker's microscopes

## Technical specification

From Bio-Formats' source. Numbers are little-endian. The older kind has a header of text with fixed places: at byte 32 the kind of value, the width and the height, and then the scale. The pixels come after it. In the newer kind the width is at byte 64, the height at byte 68, and the place of the pixels at byte 88. A pixel is a floating point number or a whole number of 1, 2 or 4 bytes.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Gwyddion: file formats](http://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [Bio-Formats: `RHKReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/RHKReader.java)
