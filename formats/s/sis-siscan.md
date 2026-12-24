---
id: sis-siscan
name: "Surface Imaging Systems (SIScan)"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: [".sis"]
mime_types: []
platforms: []
developers: ["Surface Imaging Systems"]
first_released: "<=2004"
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

# Surface Imaging Systems (SIScan)

Scans made with SIScan, the program for the scanning probe microscopes of Surface Imaging Systems. A file can have several channels, and each channel several stages of its processing.

## How to recognise it

The file starts with the text `SIS&STB  SIScan`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [sis.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/sis.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

SIScan, by Surface Imaging Systems.

## Related formats

None known.

## Technical specification

From Gwyddion's source, which says that some fields were guessed. No second reader was found. Numbers are little-endian.

The file begins with text, up to the byte `1A`. A chain of blocks follows. Each has a kind (2 bytes) and a length (4 bytes). The length of picture blocks cannot be trusted.

| Kind | Contents |
|---|---|
| 1 | the document: version, number of settings, number of channels, then the settings |
| 2 | small view |
| 3 | a channel: kind of data, source of the signal, direction (1 forward, 2 backward), number of stages |
| 42 | a picture |

A setting has a number and a length, 2 bytes each, and then its value: text, a 2-byte number or a 64-bit float.

| Number | Setting |
|---|---|
| 0, 1 | name of the sample, comment |
| 2, 3 | size of the scan in x and y, in nanometres |
| 4, 5 | range and offset in z, in nanometres |
| 7, 8 | points in x and y |
| 9 | speed in lines per second |
| 10 | name of the tip |
| 11 | bits per point |
| 16 | date |
| 18 | direction of the scan in degrees |

The kinds of data are 1 height, 2 field contrast, 3 error, 6 phase, 7 capacity, 8 amplitude, 9 frequency, 10 potential, 11 friction, 12 force modulation. 4, 5 and 13 also occur.

A picture block has the name of its processing stage (4 characters) and where it came from, the settings of that stage, width, height, bytes per point, a priority and a flag. The points follow as unsigned numbers. Height = value / (largest possible value) × range in z.

## Open questions and notes

None recorded yet.

## Sources

- Date: [sis.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/sis.c)
