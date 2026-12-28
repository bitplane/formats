---
id: pacific-nanotechnology-pni
name: "Pacific Nanotechnology PNI"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["pni"]
mime_types: []
platforms: []
developers: ["Pacific Nanotechnology"]
first_released: "<=2006"
date_basis: "sourced limit: the copyright year in Gwyddion's reader"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "documentation"]
---

# Pacific Nanotechnology PNI

Scans from the atomic force microscopes of Pacific Nanotechnology. A file has one picture, with a colour table and a small view in front of it.

## How to recognise it

The file starts with four bytes that are 0 or CD hex. The text `1.0` or `2.0` follows.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [pnifile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/pnifile.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org gave nothing. The web archive's lists for pacificnanotech.com and nanoparticles.org could not be read.

## Related formats

None known.

## Technical specification

From Gwyddion's source. No second reader was found. Numbers are little-endian. Offsets are hexadecimal.

| Offset | Size | Contents |
|---|---|---|
| 0 | 4 | 0 or CD CD CD CD |
| 4 | 3 | version, `1.0` or `2.0` |
| 90, 94 | 4 each | width and height |
| A8, B0 | 4 each | size of the scan in x and y in micrometres, 32-bit floats |
| BC | 4 | factor for the values, 32-bit float |
| CA | 768 | colour table with 256 colours |
| 3CA | 4096 | small view, 64 × 64 points |
| 13CA | | second header: kind of picture, direction, unit of the values |
| 1C90 | 2 × width × height | the values, signed 16-bit numbers |

In the second header the kind of value is 1 for nanometres and 4 for millivolts. It stands 46 (hex) bytes after the start of this header in version 1.0 and 1B2 bytes after it in version 2.0.

## Open questions and notes

None recorded yet.

## Sources

- Date: [pnifile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/pnifile.c)
