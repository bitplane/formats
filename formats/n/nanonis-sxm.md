---
id: nanonis-sxm
name: "Nanonis SXM"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["sxm", "dat"]
mime_types: []
platforms: []
developers: ["Nanonis"]
first_released: "<=2006"
date_basis: "sourced limit: the copyright year in Gwyddion's reader"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "documentation"]
---

# Nanonis SXM

Scans from microscopes run by a Nanonis controller, mostly scanning tunnelling and atomic force microscopes. The file has a long text header and then every channel as floating-point numbers. A second kind, `.dat`, holds curves measured at one point and no picture.

## How to recognise it

The first line is `:NANONIS_VERSION:`. The bytes `1A 04` stand between the header and the values.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |
| [pySPM](https://github.com/scholi/pySPM/blob/20a05dbae154bc1e8c87f64f8c094f251d0da830/pySPM/SXM.py) | reads |
| [ProbeFlow](https://github.com/SPMQT-Lab/ProbeFlow/blob/756611eb50acb975768465d9a5f349ba487f8432/probeflow/io/sxm_io.py) | reads. Much of its code was written with an AI assistant |
| [SciFiReaders](https://github.com/pycroscopy/SciFiReaders/blob/2905c58bc37092e55af435641fc07a1c5059e7c9/SciFiReaders/readers/microscopy/spm/stm/nanonis_sxm.py) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [nanonis.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/nanonis.c), Gwyddion's reader, in a copy of its source on GitHub
- [SXM.py](https://github.com/scholi/pySPM/blob/20a05dbae154bc1e8c87f64f8c094f251d0da830/pySPM/SXM.py), the reader of pySPM

## Samples

None recorded yet.

## Original software

Not found. archive.org and the web archive's list of nanonis.com were searched. The [page of SPECS](https://www.specs-group.com/nanonis/), which sells the controllers today, was looked at too.

## Related formats

None known.

## Technical specification

From Gwyddion's and pySPM's source, which agree.

A name between colons, such as `:SCAN_PIXELS:`, starts a field. The lines after it are the value. The line `:SCANIT_END:` closes the header; a few empty lines and the bytes `1A 04` follow.

| Name | Value |
|---|---|
| `SCANIT_TYPE` | kind of number and byte order, normally `FLOAT` and `MSBFIRST` |
| `SCAN_PIXELS` | width and height |
| `SCAN_RANGE` | size in x and y, in metres |
| `SCAN_OFFSET` | centre of the scan, in metres |
| `SCAN_ANGLE` | angle of the scan |
| `SCAN_TIME` | time per line, forward and backward |
| `SCAN_DIR` | `up` or `down` |
| `DATA_INFO` | a table with one line per channel: number, name, unit, direction, calibration, offset |

The channels are stored in the order of the table, without gaps, as 32-bit floats with the high byte first. If the direction is `both`, a channel has two pictures: first forward, then backward. The backward picture is stored in the order of measuring, so it has to be mirrored.

With `SCAN_DIR` `up` the first row is the bottom one. Points that were not measured hold "not a number".

**Curves (`.dat`).** Text lines with a name, a tab and a value come first. After the line `[DATA]` there is a line with the names of the columns, then the values as text.

## Open questions and notes

None recorded yet.

## Sources

- Date: [nanonis.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/nanonis.c)
- [SXM.py](https://github.com/scholi/pySPM/blob/20a05dbae154bc1e8c87f64f8c094f251d0da830/pySPM/SXM.py)
