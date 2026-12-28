---
id: intematix-sdf
name: "Intematix SDF"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["sdf"]
mime_types: []
platforms: []
developers: ["Intematix"]
first_released: "<=2007"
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

# Intematix SDF

Height pictures from a scanning probe microscope by Intematix. The file is built like a [TIFF](../t/tiff.md) file, but it keeps the picture and all settings in tags of its own.

## How to recognise it

It starts like a TIFF file. The tag 65000 holds the number 00534446 (hexadecimal), which stands for the letters SDF. The extension is `.sdf`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [intematix.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/intematix.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for software by Intematix, and the list of old copies of the maker's site shows no program.

## Related formats

- [TIFF](../t/tiff.md): the frame of the file
- [Surface Data File (SDF)](../s/surfstand-sdf.md): another format with the same extension

## Technical specification

From Gwyddion's source. No second reader was found.

The first directory of the TIFF file has these tags of its own, among others:

| Tag | Contents |
|---|---|
| 65000 | mark of the format, 00534446 |
| from 65001 | file type, data type, notes about the file and the user, range of the data |
| 65006 | the measured values, as 32-bit signed whole numbers or 64-bit floating point numbers |
| from 65007 | number to divide the values by, and unit of the result |
| next | size in x, y and z in points, size in x, y and z in real units |
| next | place, number of layers (the reader takes only 1), notes on the sample |
| up to 65024 | speed, voltage and settings of the feedback |

The height is the value divided by the stored number.

## Open questions and notes

None recorded yet.

## Sources

- [intematix.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/intematix.c)
