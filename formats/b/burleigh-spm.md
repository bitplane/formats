---
id: burleigh-spm
name: "Burleigh SPM"
also_known_as: ["Burleigh IMG"]
kinds: ["scientific or geospatial"]
extensions: ["img"]
mime_types: []
platforms: []
developers: ["Burleigh Instruments"]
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
needs: ["date", "samples", "original software"]
---

# Burleigh SPM

Height pictures from scanning probe microscopes by Burleigh, which feel a surface with a fine tip.

## How to recognise it

There is no signature. The first four bytes are the version as a decimal number. The extension is `.img`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1 | not found | Short header; the settings are in the last 40 bytes | [Bio-Formats](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/BurleighReader.java) |
| 2 (2.1) | not found | Header of 260 bytes with all settings | as above, [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) |

## What opens it

| Program | What it does |
|---|---|
| Gwyddion | decodes the picture: listed as Burleigh IMG v2.1 |
| Bio-Formats | decodes the picture: its source reads the pixels |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: `BurleighReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/BurleighReader.java)
- [Gwyddion: file formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None found yet.

## Technical specification

From the source of Bio-Formats. Numbers are little-endian. After the version come the width and the height, 2 bytes each. The pixels start at offset 8 in version 1 and at 260 in version 2, with 16 bits each and without packing. The settings tell the size of the area in three directions, the time per pixel, the voltage and the current.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Gwyddion: file formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
