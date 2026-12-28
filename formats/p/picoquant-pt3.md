---
id: picoquant-pt3
name: "PicoQuant PicoHarp T3 data (PT3)"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["pt3"]
mime_types: []
platforms: []
developers: ["PicoQuant"]
first_released: "<=2009"
date_basis: "sourced limit: the copyright year in Gwyddion's reader"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# PicoQuant PicoHarp T3 data (PT3)

A list of single photons with the time each one arrived, recorded with the PicoHarp 300 by PicoQuant. If a scanner was used, the list also has marks for the lines, so a program can count the photons into a picture.

## How to recognise it

The first bytes are the text `PicoHarp 300`. The version `2.0` follows at offset 16.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads files with a scan in version 2.0 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [pt3file.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/pt3file.c), Gwyddion's reader, in a copy of its source on GitHub
- [PicoHarp 300, manual](https://downloads.picoquant.com/manuals/discontinued/PicoHarp300_Manual.pdf) by PicoQuant

## Samples

None recorded yet.

## Original software

- [PicoHarp 300 software 3.0.0.3](https://downloads.picoquant.com/software/PicoHarp300/PicoHarp300_SW_and_DLL_v3_0_0_3.zip): the program of the instrument, for Windows
- [SymPhoTime 64 2.11](https://downloads.picoquant.com/software/SPT64/SymPhoTime64_v2_11.zip): the maker's program for evaluation
- [PicoQuant, downloads](https://www.picoquant.com/downloads/): the maker's page

## Related formats

None known.

## Technical specification

From Gwyddion's source. No second reader was compared. Numbers are little-endian.

The header starts with texts: name of the device, version, name and version of the program, date, and a comment. Settings of the measurement follow. For a picture the mode has to be 3 (T3), and the header for the scan has to be there. It has the number of dimensions, a number for the scanner, and the width and height. The scanner decides how the rest of it is laid out.

Each photon or mark is a number of 32 bits:

| Bits | Meaning |
|---|---|
| lowest 16 | number of the laser pulse |
| next 12 | time since that pulse |
| highest 4 | channel, 15 for marks |

The number of the pulse starts again after 65,536. A mark with the time 0 says that this happened. Other marks stand for places in the scan. Time 4 is the start or end of a line. The photons between two such marks are shared out over the points of the line by their time.

## Open questions and notes

None recorded yet.

## Sources

- Date: [pt3file.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/pt3file.c)
