---
id: trivista-tvf
name: "TriVista TVF"
also_known_as: ["VistaControl XML"]
kinds: ["scientific or geospatial"]
extensions: [".tvf"]
mime_types: []
platforms: []
developers: ["Teledyne Princeton Instruments"]
first_released: "<=2023"
date_basis: "sourced limit: the release notes of RosettaSciIO, version 0.2, which added a reader"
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

# TriVista TVF

Light spectra from the TriVista spectrometers, saved as XML by the program VistaControl. A map has one spectrum for each point of a picture.

## How to recognise it

XML text with the elements `Childs`, `Data`, `Frame` and `xDim`.

## Versions and variants

The binary form of the same program, `.tvb`, is not read by RosettaSciIO.

## What opens it

| Program | What it does |
|---|---|
| [RosettaSciIO](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/trivista.rst) | reads spectra, series and maps |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [trivista.rst](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/trivista.rst), the notes of RosettaSciIO

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From RosettaSciIO's source. No second reader was found.

| Item | Contents |
|---|---|
| `Childs`, attribute `Count` | number of measurements in the file |
| `Data` | the frames of one measurement |
| `Frame` | one spectrum: numbers as text with `;` between them; `TimeStamp` is a count of 100 ns since 1601 |
| `xDim`, attribute `ValueArray` | the wavelengths, with a bar between them |

In a map the frames follow each other row after row; the size of the map is in the settings of the stage.

## Open questions and notes

None recorded yet.

## Sources

- Date: [release notes of RosettaSciIO](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/CHANGES.rst)
- Layout: [_api.py](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/rsciio/trivista/_api.py), the reader
- [trivista.rst](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/trivista.rst)
