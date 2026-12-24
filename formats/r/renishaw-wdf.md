---
id: renishaw-wdf
name: "Renishaw WiRE data file (WDF)"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: [".wdf"]
mime_types: []
platforms: []
developers: ["Renishaw"]
first_released: "<=2014"
date_basis: "sourced limit: Gwyddion's news list, which says when the reader was added"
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

# Renishaw WiRE data file (WDF)

Raman spectra from the microscopes of Renishaw, saved by its WiRE program. A file can hold one spectrum or a spectrum for each point of an area. Often there is also a photo of the sample.

## How to recognise it

The first four bytes are `WDF1`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |
| [RosettaSciIO](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/rsciio/renishaw/_api.py) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [renishaw/_api.py](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/rsciio/renishaw/_api.py), the reader of RosettaSciIO
- [renishaw.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/renishaw.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

WiRE, by Renishaw.

## Related formats

- [WITec Project](../w/witec-project-wip.md): the format of another maker of Raman microscopes

## Technical specification

From the two readers above. Numbers are little-endian. The file is a chain of blocks. Each has a name (4 characters), a number (4 bytes) and its length (8 bytes), which counts these 16 bytes too.

The first block is the header, `WDF1`, with 512 bytes:

| Offset | Size | Contents |
|---|---|---|
| 16 | 8 | flags |
| 24 | 16 | identifier |
| 52 | 4 | number of tracks |
| 56 | 4 | error code |
| 60 | 4 | points per spectrum |
| 64 | 8 | number of spectra that was planned |
| 72 | 8 | number of spectra in the file |
| 80 | 4 | exposures added up for each spectrum |
| 84, 88 | 4 each | length of the lists in `YLST` and `XLST` |
| 92 | 4 | number of lists in `ORGN` |
| 96 | 24 | name of the program |
| 120 | 8 | version of the program, four numbers |
| 128 | 4 | how the sample was scanned |
| 132 | 4 | kind: 1 one spectrum, 2 series, 3 map |
| 136, 144 | 8 each | start and end, in units of 0.1 microseconds since 1601 |
| 152 | 4 | unit of the values |
| 156 | 4 | laser, 32-bit float |
| 208 | 32 | name of the user |
| 240 | 160 | title |

| Block | Contents |
|---|---|
| `DATA` | the spectra, 32-bit floats, one after another |
| `XLST` | position of each point of a spectrum, such as the Raman shift |
| `YLST` | the second axis |
| `ORGN` | for each spectrum: place, time and other values |
| `WMAP` | the grid of a map |
| `WHTL` | photo of the sample, a JPEG file |
| `TEXT` | comment |
| `WXDA`, `WXDM` and others | settings |

`WMAP` has flags and an unused field, 4 bytes each; then the start and the step in x, y and z as 32-bit floats, and the number of points in x, y and z. Among the flags: 1 for points in any place, 2 if columns come first, 4 if every second line runs backwards, 128 for a single line.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [renishaw/_api.py](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/rsciio/renishaw/_api.py)
- [renishaw.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/renishaw.c)
