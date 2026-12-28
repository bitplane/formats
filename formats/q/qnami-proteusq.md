---
id: qnami-proteusq
name: "Qnami ProteusQ"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["dat"]
mime_types: []
platforms: ["Windows"]
developers: ["Qnami"]
first_released: ""
date_basis: "no source"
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

# Qnami ProteusQ

Scans from the ProteusQ, a microscope by Qnami that maps magnetic fields with a quantum sensor. The files are text, with one measured value per line.

## How to recognise it

The header lines start with `#`. A line with `#Data:` comes right before the values. The names of the files begin with date and time.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |
| [load_qnami_files.py](https://github.com/PyMoDAQ/notebooks/blob/f6295d149824f1c287a7f5f32c333a314e49f645/notebooks/s2qt_pymodaq_data_analysis/load_qnami_files.py) | reads; a small Python script from the PyMoDAQ project's notebooks |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [load_qnami_files.py](https://github.com/PyMoDAQ/notebooks/blob/f6295d149824f1c287a7f5f32c333a314e49f645/notebooks/s2qt_pymodaq_data_analysis/load_qnami_files.py), a loader in Python

## Samples

None recorded yet.

## Original software

The program is LabQ, which runs the microscope [ProteusQ](https://qnami.ch/portfolio/proteusq/). It is built on the open source program Qudi. The microscope also comes with a Windows program for the scanning head. There is a [brochure](https://qnami.ch/wp-content/uploads/2020/06/Brochure-ProteusQ_202012_min.pdf). The maker offers no download on this page.

## Related formats

None known.

## Technical specification

From the Python loader. No second reader was compared.

The header has lines `#name:value`. These are needed for a picture:

| Name | Meaning |
|---|---|
| `coord0_num (#)`, `coord1_num (#)` | points in x and y |
| `coord0_start (m)`, `coord0_stop (m)` | first and last x, in metres |
| `coord1_start (m)`, `coord1_stop (m)` | first and last y, in metres |
| `Measurement parameter list` | names of the channels |
| `Units of measured signal` | unit |

Below the header stands one point per line: x, y and the value. The x coordinate runs fastest. Each channel has a file of its own.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [load_qnami_files.py](https://github.com/PyMoDAQ/notebooks/blob/f6295d149824f1c287a7f5f32c333a314e49f645/notebooks/s2qt_pymodaq_data_analysis/load_qnami_files.py)
