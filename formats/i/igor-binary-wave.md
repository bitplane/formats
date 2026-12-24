---
id: igor-binary-wave
name: "Igor binary wave and packed experiment"
also_known_as: ["IBW", "PXP", "Asylum Research MFP-3D"]
kinds: ["scientific or geospatial"]
extensions: [".ibw", ".pxp"]
mime_types: []
platforms: []
developers: ["WaveMetrics"]
first_released: "<=2009"
date_basis: "sourced limit: Gwyddion's news list, which says when the reader was added"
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

# Igor binary wave and packed experiment

Tables of numbers from Igor Pro, a program for data analysis by WaveMetrics. Igor calls such a table a "wave"; it can have up to four dimensions. The atomic force microscopes of Asylum Research save their scans in this form. A packed experiment (`.pxp`) holds many waves and other parts of an Igor project in one file.

## How to recognise it

There is no fixed signature. The first two bytes are the version: 1, 2, 3 or 5. The byte order of this number is that of the whole file.

## Versions and variants

- Versions 1, 2 and 3 have a short header and one dimension
- Version 5 has up to four dimensions, with a step and a unit for each

## What opens it

| Program | What it does |
|---|---|
| Igor Pro | its own format |
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |
| [SurfaceTopography](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/IBW.py) | reads. Part of its code was written with an AI assistant |
| [AFMReader](https://github.com/AFM-SPM/AFMReader/blob/0bface03ce384b58550af3267ee84b320034a665/AFMReader/ibw.py) | reads scans, with the help of the Python package igor2 |
| [SciFiReaders](https://github.com/pycroscopy/SciFiReaders/blob/2905c58bc37092e55af435641fc07a1c5059e7c9/SciFiReaders/readers/microscopy/spm/afm/igor_ibw.py) | reads scans and force curves, with the help of a package for Igor files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [igorfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/igorfile.c), Gwyddion's reader, in a copy of its source on GitHub
- [IBW.py](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/IBW.py), the reader of SurfaceTopography

## Samples

None recorded yet.

## Original software

Igor Pro, by WaveMetrics.

## Related formats

- [Asylum Research ARDF](../a/asylum-research-ardf.md): a later format of Asylum Research

## Technical specification

From Gwyddion's source.

A file has a first header, a wave header and the values, then notes and other texts.

| Version | First header | Wave header |
|---|---|---|
| 1 | 8 bytes | 110 bytes |
| 2 | 16 bytes | 110 bytes |
| 3 | 20 bytes | 110 bytes |
| 5 | 64 bytes | 320 bytes |

The first header of version 5 is: version and checksum, 2 bytes each; then the sizes of the wave, the formula, the note, the data unit, four dimension units, four lists of labels, the text index and two options, 4 bytes each.

The wave header of version 5 has these fields, in this order:

1. a pointer, creation date, change date and number of points, 4 bytes each
2. kind of number and a lock flag, 2 bytes each
3. 6 bytes not used, and a 2-byte version
4. name, 32 bytes
5. two 4-byte fields for Igor's own use
6. sizes of the four dimensions, 4 bytes each
7. steps of the four dimensions, 64-bit floats
8. starts of the four dimensions, 64-bit floats
9. short names of the units, 4 bytes for the data and 4 for each dimension

| Kind of number | Meaning |
|---|---|
| 0 | text |
| 2 | 32-bit float |
| 4 | 64-bit float |
| 8, 16, 32 | whole number with 8, 16 or 32 bits |
| + 1 | complex numbers |
| + 64 | without sign |

The first dimension runs fastest. In scans of Asylum Research the third dimension is the channel, the names of the channels are in the labels, and the settings are lines of text in the note. Gwyddion turns the rows over: the first row is the bottom one.

**Packed experiments** are a chain of records. Each begins with 8 bytes: a 2-byte kind, a 2-byte version and a 4-byte length. The top bit of the kind marks a record that is out of date.

| Kind | Contents |
|---|---|
| 1 | variables |
| 2 | history |
| 3 | a wave, as in an `.ibw` file |
| 4 | recreation |
| 5 | procedure |
| 7 | packed file |
| 9, 10 | start and end of a folder |

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS)
- [igorfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/igorfile.c)
- [IBW.py](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/IBW.py)
