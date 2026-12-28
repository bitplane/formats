---
id: truemap-tmd
name: "TrueMap TMD"
also_known_as: ["RMI TMD"]
kinds: ["scientific or geospatial"]
extensions: ["tmd"]
mime_types: []
platforms: ["Windows"]
developers: ["TrueGage"]
first_released: ""
date_basis: "no source"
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

# TrueMap TMD

Height maps for TrueMap, a program that shows measured surfaces. The file has a short header and floating-point heights.

## How to recognise it

The file starts with `Binary TrueMap Data File v2.0`, followed by the bytes `0D 0A 00`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |
| [surfalize](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/tmd.py) | reads and writes |
| [SurfaceTopography](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/TMD.py) | reads. Part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [tmd.py](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/tmd.py), the reader and writer of surfalize
- [TMD.py](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/TMD.py), the reader of SurfaceTopography

## Samples

None recorded yet.

## Original software

- [TrueMap 6](https://truegage.com/truemap-6/): 2022, the maker's page of the program, for Windows
- [TrueMap 6, installer](https://www.truegage.com/wp-content/downloads/tm6setup64.exe): 64 bits

The maker's pages don't name the ending `.tmd`.
It was not opened for this page.

## Related formats

- [Ambios AMB](../a/ambios-amb.md): height maps of a profiler, whose files can also have this extension

## Technical specification

From the two readers above. Numbers are little-endian.

| Offset | Size | Contents |
|---|---|---|
| 0 | 32 | signature |
| 32 | 24 | comment. The last three bytes are `0D 0A 00` |
| 56, 60 | 4 each | width and height in points |
| 64, 68 | 4 each | size in x and y, 32-bit floats |
| 72, 76 | 4 each | position in x and y, 32-bit floats |
| 80 | 4 × width × height | heights, 32-bit floats, row after row |

SurfaceTopography takes all lengths and heights as millimetres. surfalize does not convert them, and works in micrometres itself. A note in SurfaceTopography says that Gwyddion lets the comment have any length.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [tmd.py](https://github.com/fredericjs/surfalize/blob/565bf8e45766eacca8cba658b319af135cd3913b/surfalize/file/tmd.py)
- [TMD.py](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/TMD.py)
- Maker and year of version 6: [TrueGage, news of April 2022](https://truegage.com/truegage-releases-truemap-6/)
