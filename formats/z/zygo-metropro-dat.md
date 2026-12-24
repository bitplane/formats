---
id: zygo-metropro-dat
name: "Zygo MetroPro DAT"
also_known_as: ["MetroPro binary data"]
kinds: ["scientific or geospatial"]
extensions: [".dat"]
mime_types: []
platforms: []
developers: ["Zygo"]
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

# Zygo MetroPro DAT

Measurements from the interferometers of Zygo, saved by its MetroPro software. A file can hold brightness pictures and one height map.

## How to recognise it

The first four bytes are `88 1B 03 6F`, `88 1B 03 70` or `88 1B 03 71`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |
| [prysm](https://github.com/brandondube/prysm/blob/5008f47803af6ff69eed474fca049456076e4a7d/prysm/io.py) | reads and writes |
| [SurfaceTopography](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/MetroPro.py) | reads. Part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [metropro.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/metropro.c), Gwyddion's reader, in a copy of its source on GitHub
- [io.py](https://github.com/brandondube/prysm/blob/5008f47803af6ff69eed474fca049456076e4a7d/prysm/io.py), the reader of prysm, an optics package for Python

## Samples

None recorded yet.

## Original software

MetroPro, by Zygo.

## Related formats

None known.

## Technical specification

From Gwyddion's source, compared with prysm. Numbers in the part of the header shown here are big-endian. Some later fields are little-endian.

| Offset | Size | Contents |
|---|---|---|
| 0 | 4 | `88 1B 03` and `6F`, `70` or `71` |
| 4 | 2 | format of the header |
| 6 | 4 | length of the header: 834 bytes for the first two kinds, 4096 for the third |
| 10 | 2 | kind of software |
| 12 | 30 | date of the software |
| 48, 50 | 2 each | brightness: position in x and y |
| 52, 54 | 2 each | brightness: width and height |
| 56 | 2 | number of brightness pictures |
| 58 | 2 | range of the brightness values |
| 60 | 4 | bytes of all brightness pictures |
| 64, 66 | 2 each | heights: position in x and y |
| 68, 70 | 2 each | heights: width and height |
| 72 | 4 | bytes of the heights |
| 76 | 4 | time of the measurement |
| 80 | 82 | comment |
| 164 | 4 | scale factor S, 32-bit float |
| 168 | 4 | wavelength W in metres, 32-bit float |
| 176 | 4 | obliquity factor O, 32-bit float |
| 184 | 4 | size of a pixel in metres, 32-bit float |
| 218 | 2 | code for the phase resolution |
| 232 | 2 | sign |

The brightness pictures follow the header, 2 bytes per pixel. Values from 65412 up mark bad pixels. Then come the heights, signed, 4 bytes per pixel. Values from 2147483640 up mark bad pixels.

A height in metres is value × S × O × W / R. R is 4096, 32768 or 131072 for the resolution codes 0, 1 and 2. Gwyddion turns the sign over when the sign field is not 0.

## Open questions and notes

None recorded yet.

## Sources

- Date: [metropro.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/metropro.c)
- [io.py](https://github.com/brandondube/prysm/blob/5008f47803af6ff69eed474fca049456076e4a7d/prysm/io.py)
