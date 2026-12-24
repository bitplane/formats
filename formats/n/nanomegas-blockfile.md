---
id: nanomegas-blockfile
name: "NanoMEGAS blockfile"
also_known_as: ["BLO", "ASTAR block file"]
kinds: ["scientific or geospatial"]
extensions: [".blo"]
mime_types: []
platforms: []
developers: ["NanoMEGAS"]
first_released: "<=2016"
date_basis: "sourced limit: the release notes of HyperSpy, version 1.0.0, which added reading and writing"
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

# NanoMEGAS blockfile

Electron diffraction patterns from the ASTAR system of NanoMEGAS, one 8-bit picture for each point of a scan, together with a small picture of the scanned area.

## How to recognise it

The file starts with `IMGBLO`, then the bytes `02 01`.

## Versions and variants

LiberTEM also accepts `03 01` after the name; what is different in such files is not known.

## What opens it

| Program | What it does |
|---|---|
| [RosettaSciIO](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/blockfile.rst) | reads and writes |
| [LiberTEM](https://github.com/LiberTEM/LiberTEM/blob/d6aa0fa8be9cd069ddbb419aa82dbbf2ac6684a3/src/libertem/io/dataset/blo.py) | reads the patterns |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [blockfile.rst](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/blockfile.rst), the notes of RosettaSciIO
- [blo.py](https://github.com/LiberTEM/LiberTEM/blob/d6aa0fa8be9cd069ddbb419aa82dbbf2ac6684a3/src/libertem/io/dataset/blo.py), the reader of LiberTEM, whose list of header fields comes from HyperSpy

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

All numbers are little-endian. The header is packed, without gaps.

| Offset | Size | Contents |
|---|---|---|
| 0 | 6 | `IMGBLO` |
| 6 | 2 | 0x0102 |
| 8 | 4 | offset of the overview picture; 0x1000 in the files seen by the reader's authors |
| 12 | 4 | offset of the patterns |
| 16 | 4 | not known, usually 131141 |
| 20 | 2 | side of a pattern in pixels; patterns are square |
| 22 | 2 | rotation of the patterns |
| 24 | 2 | points in a row of the scan |
| 26 | 2 | rows of the scan |
| 28 | 2 | rotation of the scan in hundredths of a degree |
| 30 | 8 | step in x in nm, 64-bit float |
| 38 | 8 | step in y in nm, 64-bit float |
| 46 | 4 | voltage in V |
| 50 | 2 | pixels per cm of a pattern, times 100 |
| 52 | 4 | camera length in tenths of a mm |
| 56 | 8 | time as a count of days, 64-bit float |
| 64 | 64 | 8 numbers for the centre, 64-bit floats |
| 128 | 112 | 14 numbers for the distortion, 64-bit floats |
| 240 | | a note, up to the overview picture |

The overview picture has one byte for each point of the scan, row after row. Each pattern has 6 bytes in front, `AA 55` and its number from 0 as a 32-bit value, then one byte per pixel, row after row.

## Open questions and notes

The two readers share their knowledge of the header, so they don't confirm each other.

## Sources

- Date: [release notes of HyperSpy](https://hyperspy.org/hyperspy-doc/current/changes.html)
- Layout: [_api.py](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/rsciio/blockfile/_api.py), the reader and writer of RosettaSciIO
- [blockfile.rst](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/blockfile.rst)
- [blo.py](https://github.com/LiberTEM/LiberTEM/blob/d6aa0fa8be9cd069ddbb419aa82dbbf2ac6684a3/src/libertem/io/dataset/blo.py)
