---
id: merlin-mib
name: "Merlin MIB"
also_known_as: ["Quantum Detectors MIB", "Medipix image binary"]
kinds: ["scientific or geospatial"]
extensions: [".mib"]
mime_types: []
platforms: []
developers: ["Quantum Detectors"]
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

# Merlin MIB

Pictures from the Merlin detector by Quantum Detectors, which is built with one or more Medipix chips. One file can hold thousands of frames, for example a diffraction pattern for each point of a scan.

## How to recognise it

The file starts with `MQ1,`, the first field of the text header.

## Versions and variants

A frame may hold ready pixels of 8, 16 or 32 bits (`U08`, `U16`, `U32`) or the raw state of the chip (`R64`), with 1, 6, 12 or 24 bits per pixel. A text file with the extension `.hdr` may lie beside it.

## What opens it

| Program | What it does |
|---|---|
| [RosettaSciIO](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/quantumdetector.rst) | reads all but the raw frames |
| [LiberTEM](https://github.com/LiberTEM/LiberTEM/blob/d6aa0fa8be9cd069ddbb419aa82dbbf2ac6684a3/src/libertem/io/dataset/mib.py) | reads and writes, raw frames too |
| [py4DSTEM](https://github.com/py4dstem/py4DSTEM/blob/68746cd7a586e614685769c6b437997fd353b53e/py4DSTEM/io/filereaders/read_mib.py) | reads scans |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [quantumdetector.rst](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/quantumdetector.rst), the notes of RosettaSciIO
- [mib.py](https://github.com/LiberTEM/LiberTEM/blob/d6aa0fa8be9cd069ddbb419aa82dbbf2ac6684a3/src/libertem/io/dataset/mib.py), the reader of LiberTEM with the raw frames

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Each frame has a header of ASCII text and then its pixels. All frames of a file have the same size. The fields of the header are separated by commas:

| Field | Contents |
|---|---|
| 1 | `MQ1` |
| 2 | number of the frame |
| 3 | bytes in the header, 384 for one chip, 768 for four |
| 4 | number of chips |
| 5 | width |
| 6 | height |
| 7 | kind of pixels: `U08`, `U16`, `U32` or `R64` |
| 8 | arrangement of the chips, such as `1x1` or `2x2`, with a `G` when the gap between them is filled |
| fourth from the end | time |
| third from the end | exposure |
| last | bits counted by a pixel |

Pixels of the `U` kinds are big-endian, row after row.

Raw frames (`R64`) of a single chip come in groups of 8 bytes that have to be reversed:

| Bits | Stored as |
|---|---|
| 1 | 1 bit per pixel; bytes of a group reversed, then the lowest bit is the first pixel |
| 6 | 1 byte per pixel; the 8 pixels of a group are in reverse order |
| 12 | 2 bytes per pixel, big-endian; the 4 pixels of a group are in reverse order |
| 24 | two frames of the 12-bit kind, first the high part, then the low one |

## Open questions and notes

The raw layout comes from LiberTEM alone. With four chips it is different again: the parts of the picture are not in reading order. See its source.

## Sources

- Date: [release notes of RosettaSciIO](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/CHANGES.rst)
- [quantumdetector.rst](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/quantumdetector.rst)
- [mib.py](https://github.com/LiberTEM/LiberTEM/blob/d6aa0fa8be9cd069ddbb419aa82dbbf2ac6684a3/src/libertem/io/dataset/mib.py)
