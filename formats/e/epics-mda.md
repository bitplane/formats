---
id: epics-mda
name: "EPICS MDA scan data"
also_known_as: ["MDA", "saveData", "sscan"]
kinds: ["scientific or geospatial"]
extensions: ["mda"]
mime_types: []
platforms: []
developers: []
first_released: "unknown"
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# EPICS MDA scan data

Results of scans made with the control system EPICS, written by its module sscan. A scan can have one or more dimensions, and with two of them the readings of each detector are a picture.

## How to recognise it

The file starts with the version as a floating-point number: `3F A6 66 66` for 1.3 or `3F B3 33 33` for 1.4.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [mda.py](https://github.com/epics-modules/sscan/blob/c13a2b58eedf9952ded4ba575997feb5350cc7f1/sscanApp/op/python/mda.py) (open source, Python) | reads and writes the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MDAFormat.md](https://github.com/epics-modules/sscan/blob/c13a2b58eedf9952ded4ba575997feb5350cc7f1/docs/MDAFormat.md), the description of the module that writes the files
- [mda.py](https://github.com/epics-modules/sscan/blob/c13a2b58eedf9952ded4ba575997feb5350cc7f1/sscanApp/op/python/mda.py), a reader from the same project

## Samples

- [sample1.mda](https://github.com/epics-modules/sscan/blob/c13a2b58eedf9952ded4ba575997feb5350cc7f1/docs/sample1.mda), with [its content as text](https://github.com/epics-modules/sscan/blob/c13a2b58eedf9952ded4ba575997feb5350cc7f1/docs/sample.mda.txt)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the project's description, checked against its Python reader. No independent reader was looked for. The numbers follow the rules of XDR: big-endian, and every number takes at least 4 bytes, also one with 16 bits.

| Content | Type |
|---|---|
| version, 1.3 or 1.4 | float |
| number of the scan | whole number |
| dimensions of the scan | whole number |
| planned number of points in each dimension, the outermost first | whole numbers |
| whether the grid is regular | whole number |
| position of the extra values, 0 if none | whole number |
| the outermost scan | see below |

A scan has:

| Content | Type |
|---|---|
| dimension of this scan | whole number |
| planned number of points (NPTS) | whole number |
| last point measured (CPT) | whole number |
| only if the dimension is above 1: positions in the file of the scans below it, NPTS of them | whole numbers |
| name of the scan, time of the start | texts |
| number of positioners, detectors and triggers | whole numbers |
| description of each positioner, detector and trigger | see below |
| readings of the positioners: NPTS for the first one, then the next | 8-byte floats |
| readings of the detectors, in the same way | 4-byte floats |

A text is its length, then, if that isn't 0, the length again and the letters, filled up to a multiple of 4 bytes.

A positioner is described by its number and seven texts: name, description, kind of steps, unit, and the name, description and unit of the value that is read back. A detector has its number and three texts: name, description, unit. A trigger has its number, name and the command value (float).

For a two-dimensional scan, each row of the picture is one scan of dimension 1. Only the first CPT points are valid when a scan was stopped early; the rest is still in the file.

## Open questions and notes

- The files also hold curves and scans with three or four dimensions.

## Sources

- Date: no source
- [MDAFormat.md](https://github.com/epics-modules/sscan/blob/c13a2b58eedf9952ded4ba575997feb5350cc7f1/docs/MDAFormat.md)
- [mda.py](https://github.com/epics-modules/sscan/blob/c13a2b58eedf9952ded4ba575997feb5350cc7f1/sscanApp/op/python/mda.py)
