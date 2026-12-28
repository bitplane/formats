---
id: empad
name: "EMPAD"
also_known_as: ["Electron Microscope Pixel Array Detector file"]
kinds: ["scientific or geospatial"]
extensions: ["raw", "xml"]
mime_types: []
platforms: []
developers: ["Cornell University"]
first_released: "<=2020"
date_basis: "sourced limit: the release notes of HyperSpy, version 1.6.0, which added a reader"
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

# EMPAD

Diffraction patterns from the EMPAD, a detector for electron microscopes that was developed at Cornell University. The patterns are bare numbers in a `.raw` file, and an `.xml` file says how the scan was made.

## How to recognise it

A pair of files, `.xml` and `.raw`. The size of the `.raw` file is a multiple of 66560 bytes, the size of one pattern.

## Versions and variants

Older pairs have the scan size in the name of the raw file, as in `scan_x256_y256.raw`. Newer ones have it in the XML file only. A series of patterns without a scan has their number in `series_count`.

## What opens it

| Program | What it does |
|---|---|
| [RosettaSciIO](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/empad.rst) | reads through the XML file |
| [LiberTEM](https://github.com/LiberTEM/LiberTEM/blob/d6aa0fa8be9cd069ddbb419aa82dbbf2ac6684a3/src/libertem/io/dataset/empad.py) | reads scans |
| [py4DSTEM](https://github.com/py4dstem/py4DSTEM/blob/68746cd7a586e614685769c6b437997fd353b53e/py4DSTEM/io/filereaders/empad.py) | reads the raw file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [empad.rst](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/empad.rst), the notes of RosettaSciIO
- [empad.py](https://github.com/LiberTEM/LiberTEM/blob/d6aa0fa8be9cd069ddbb419aa82dbbf2ac6684a3/src/libertem/io/dataset/empad.py), the reader of LiberTEM
- [empad.py](https://github.com/py4dstem/py4DSTEM/blob/68746cd7a586e614685769c6b437997fd353b53e/py4DSTEM/io/filereaders/empad.py), the reader of py4DSTEM

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The three readers agree. A pattern has 130 rows of 128 numbers, each a 32-bit float, little-endian. The first 128 rows are the picture, the last two hold notes of the detector and are cut off by the readers. The patterns follow each other without a gap, in the order of the scan, row after row.

| Item in the XML file | Contents |
|---|---|
| `raw_file`, attribute `filename` | name of the raw file |
| `scan_parameters` with `mode` = `acquire` | settings of the scan |
| `scan_resolution_x`, `scan_resolution_y` | points in a row, rows |
| `pix_x`, `pix_y` | the same in another version |

## Open questions and notes

None recorded yet.

## Sources

- Date: [release notes of HyperSpy](https://hyperspy.org/hyperspy-doc/current/changes.html)
- [empad.rst](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/empad.rst)
- [empad.py](https://github.com/LiberTEM/LiberTEM/blob/d6aa0fa8be9cd069ddbb419aa82dbbf2ac6684a3/src/libertem/io/dataset/empad.py)
- [empad.py](https://github.com/py4dstem/py4DSTEM/blob/68746cd7a586e614685769c6b437997fd353b53e/py4DSTEM/io/filereaders/empad.py)
- [Cornell Chronicle](https://news.cornell.edu/node/287170): the maker of the detector
