---
id: winstm
name: "WinSTM"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: [".stm"]
mime_types: []
platforms: []
developers: []
first_released: "<=2014"
date_basis: "sourced limit: the copyright year in Gwyddion's reader"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "documentation", "developer"]
---

# WinSTM

Scans from a tunnelling microscope, made with a program called WinSTM. A file can hold several channels.

## How to recognise it

The file starts with `WinSTM`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads the pictures, but not the spectra |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [win_stm.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/win_stm.c), Gwyddion's reader, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

WinSTM.

## Related formats

None known.

## Technical specification

From Gwyddion's source. No second reader was found. Numbers are little-endian. The header has 1368 bytes:

| Offset | Size | Contents |
|---|---|---|
| 0 | 6 | `WinSTM` |
| 932 | 4 | number of channels |
| 936 | 2 | number of spectra |
| 1024, 1032 | 8 each | size of the scan in x and y in ångström, 64-bit floats |

Each channel has a header of 768 bytes and then its points:

- 2 bytes, then the title
- the factor for the values, a 64-bit float
- the unit, `Angstroms` or `pAmps`
- voltage and current, 64-bit floats
- width and height, 4 bytes each
- 48 bytes that are not known

The points are signed 32-bit numbers. Real value = number × factor.

## Open questions and notes

None recorded yet.

## Sources

- Date: [win_stm.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/win_stm.c)
