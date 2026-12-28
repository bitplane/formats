---
id: nanotop-spm
name: "Nanotop SPM"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["spm"]
mime_types: []
platforms: ["Windows"]
developers: ["Microtestmachines"]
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
needs: ["date", "samples", "documentation"]
---

# Nanotop SPM

Scans from the Nanotop atomic force microscopes. Gwyddion's reader was written by a member of the Metal-Polymer Research Institute.

## How to recognise it

There is no signature. Gwyddion checks whether the sizes in the header fit the length of the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [nanotop.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/nanotop.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

- [The maker's page of programs](http://web.archive.org/web/20160927013806/http://microtm.com/download/downloadsw.htm), archive copy of 2016, for the microscope NT-206: the control program SurfaceScan and the viewers SurfaceView 1.0 and SurfaceXplorer 1.1.5, for Windows 98SE to XP. The site is gone, and no copy of the programs themselves was found; that they write this very format is not said there

## Related formats

None known.

## Technical specification

From Gwyddion's source. No second reader was found. Numbers are little-endian. The header has 512 bytes; its fields follow in this order:

1. 2 bytes, then the width; 2 bytes, then the height, each a 2-byte number
2. steps in x, y and z, as 32-bit floats: nanometres for one point or one unit of height
3. short texts with the units of z and of x and y
4. lowest and highest value and the time per line, 2 bytes each
5. date, time, a note and the version as text

Then come the heights as signed 16-bit numbers, row after row.

## Open questions and notes

None recorded yet.

## Sources

- Maker, platform: [the maker's page of programs](http://web.archive.org/web/20160927013806/http://microtm.com/download/downloadsw.htm), archive copy
- Date: [nanotop.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/nanotop.c)
