---
id: tvips
name: "TVIPS image stream"
also_known_as: ["EM-MENU stream"]
kinds: ["scientific or geospatial"]
extensions: [".tvips"]
mime_types: []
platforms: []
developers: ["TVIPS"]
first_released: "<=2022"
date_basis: "sourced limit: the release notes of HyperSpy, version 1.7.0, which added reading and writing"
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

# TVIPS image stream

A stream of frames from the electron microscope cameras of TVIPS. A long recording is cut into numbered files.

## How to recognise it

A name that ends in `_000.tvips`. The file starts with the number 256, then 1 or 2, both with 32 bits.

## Versions and variants

Version 1 has 12 bytes in front of each frame. In version 2 the header gives this size. Only the first file has a header; `_001`, `_002` and so on go on with the next frame.

## What opens it

| Program | What it does |
|---|---|
| [RosettaSciIO](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/tvips.rst) | reads and writes |
| [LiberTEM](https://github.com/LiberTEM/LiberTEM/blob/d6aa0fa8be9cd069ddbb419aa82dbbf2ac6684a3/src/libertem/io/dataset/tvips.py) | reads scans |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [tvips.rst](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/tvips.rst), the notes of RosettaSciIO
- [tvips.py](https://github.com/LiberTEM/LiberTEM/blob/d6aa0fa8be9cd069ddbb419aa82dbbf2ac6684a3/src/libertem/io/dataset/tvips.py), the reader of LiberTEM
- [_api.py](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/rsciio/tvips/_api.py), the reader and writer of RosettaSciIO

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

All numbers are little-endian, with 32 bits.

**Header of the first file, 256 bytes.**

| Offset | Contents |
|---|---|
| 0 | size of this header, 256 |
| 4 | version, 1 or 2 |
| 8 | width |
| 12 | height |
| 16 | bits per pixel, 8 or 16 |
| 20 | offset on the camera, x |
| 24 | offset, y |
| 28 | binning, x |
| 32 | binning, y |
| 36 | size of a pixel in nm |
| 40 | voltage; LiberTEM's list says in kV |
| 44 | magnification or camera length |
| 48 | bytes in front of each frame (version 2) |
| 52 | filled up to 256 |

**In front of each frame.** Version 1 has only the first three.

| Offset | Contents |
|---|---|
| 0 | number of the frame |
| 4 | time in seconds since 1970 |
| 8 | milliseconds to add |
| 12 | colour table, not known |
| 16 | current of the Faraday cup, float |
| 20 | magnification |
| 24 | 1 picture, 2 diffraction |
| 28 | position of the stage: x, y, z and two angles, 5 floats |
| 48 | number of the scan point |

The pixels follow, row after row, as whole numbers without a sign.

## Open questions and notes

After offset 52 of the frame header the two readers have different names for the fields. RosettaSciIO has a temperature and the objective lens; LiberTEM has a longer list with a heating holder, the objective lens, the beam position and electrical values.

## Sources

- Date: [release notes of HyperSpy](https://hyperspy.org/hyperspy-doc/current/changes.html)
- [tvips.rst](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/tvips.rst)
- [tvips.py](https://github.com/LiberTEM/LiberTEM/blob/d6aa0fa8be9cd069ddbb419aa82dbbf2ac6684a3/src/libertem/io/dataset/tvips.py)
- [_api.py](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/rsciio/tvips/_api.py)
