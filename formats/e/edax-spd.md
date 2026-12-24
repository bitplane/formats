---
id: edax-spd
name: "EDAX SPD and SPC"
also_known_as: ["EDAX spectral map", "Genesis map"]
kinds: ["scientific or geospatial"]
extensions: [".spd", ".ipr", ".lsd", ".spc"]
mime_types: []
platforms: []
developers: ["EDAX"]
first_released: "<=2003"
date_basis: "sourced limit: the date of the maker's description"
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

# EDAX SPD and SPC

Maps of X-ray spectra from the microanalysis software of EDAX: one spectrum for each point of a picture. The size of the picture in micrometres and the electron picture itself lie in files beside it.

## How to recognise it

The file starts with `MAPSPECTRA_DATA`.

## Versions and variants

| Extension | Contents |
|---|---|
| `.spd` | map |
| `.lsd` | spectra along a line, with the same header |
| `.spc` | one spectrum, no picture |
| `.ipr` | properties of the electron picture; the picture itself is a [BMP](../b/bmp.md) file |

Later programs of EDAX save HDF5 files (`.h5`), a different form that SciFiReaders can read.

## What opens it

| Program | What it does |
|---|---|
| [RosettaSciIO](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/edax.rst) | reads maps and spectra |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SpcMap-spd.file.format.pdf](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/file_specification/edax/SpcMap-spd.file.format.pdf), the maker's description of the map, version 1.001 of April 2003
- [ImageIPR.pdf](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/file_specification/edax/ImageIPR.pdf), the maker's description of the picture properties
- [SPECTRUM-V70.pdf](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/file_specification/edax/SPECTRUM-V70.pdf), the maker's description of the single spectrum

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

All numbers are little-endian.

**Map (`.spd`).**

| Offset | Size | Contents |
|---|---|---|
| 0 | 16 | `MAPSPECTRA_DATA` |
| 16 | 4 | version, 1001 |
| 20 | 4 | number of spectra |
| 24 | 4 | points in a row |
| 28 | 4 | rows |
| 32 | 4 | channels in a spectrum |
| 36 | 4 | bytes for a count: 1, 2 or 4 |
| 40 | 4 | offset of the data, 1068 |
| 44 | 4 | number of frames |
| 48 | 120 | name of the file with the electron picture |
| 168 | 900 | unused |

The first point is the upper left one, the last the lower right one. All channels of a point come together. There is no calibration in this file: programs take it from a `.spc` file.

**Picture properties (`.ipr`), 264 bytes.**

| Offset | Size | Contents |
|---|---|---|
| 0 | 2 | version, 334 |
| 2 | 2 | kind: 0 empty, 1 electron picture, 2 X-ray map, 3 from disk, 4 overlay |
| 4 | 8 | label |
| 12 | 2 | smallest value |
| 14 | 2 | largest value |
| 52 | 2 | voltage |
| 58 | 4 | magnification |
| 62 | 2 | working distance in mm |
| 64 | 4 | width of a pixel in micrometres, 32-bit float |
| 68 | 4 | height of a pixel in micrometres, 32-bit float |

## Open questions and notes

None recorded yet.

## Sources

- HDF5 form: [edax_reader.py](https://github.com/pycroscopy/SciFiReaders/blob/2905c58bc37092e55af435641fc07a1c5059e7c9/SciFiReaders/readers/microscopy/em/sem/edax_reader.py), a reader of SciFiReaders
- [SpcMap-spd.file.format.pdf](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/file_specification/edax/SpcMap-spd.file.format.pdf)
- [ImageIPR.pdf](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/file_specification/edax/ImageIPR.pdf)
- [SPECTRUM-V70.pdf](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/file_specification/edax/SPECTRUM-V70.pdf)
