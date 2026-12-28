---
id: bcr-stm
name: "BCR-STM and BCRF"
also_known_as: ["Image Metrology BCR", "BCRF"]
kinds: ["scientific or geospatial"]
extensions: ["bcr", "bcrf"]
mime_types: ["application/x-bcr-spm", "application/x-bcrf-spm"]
platforms: []
developers: ["Image Metrology"]
first_released: "<=2001"
date_basis: "sourced limit: the copyright year of the SPIP 2.2 guide"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# BCR-STM and BCRF

Height pictures in a simple form for exchange between programs: a text header of fixed length and then the raw values. Gwyddion lists it under Image Metrology, the makers of the program SPIP. Many programs for scanning probe microscopes read and write it.

## How to recognise it

The text starts with `fileformat = bcrstm` or `fileformat = bcrf`, with or without `_unicode` after it. In the Unicode form, each character takes two bytes.

## Versions and variants

| `fileformat` | Header | Values |
|---|---|---|
| `bcrstm` | one byte per character | 16-bit whole numbers |
| `bcrf` | one byte per character | 32-bit floating point |
| `bcrstm_unicode` | UTF-16 | 16-bit whole numbers |
| `bcrf_unicode` | UTF-16 | 32-bit floating point |

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads |
| [SurfaceTopography](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/BCR.py) | reads. Part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [bcrfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/bcrfile.c), Gwyddion's reader, in a copy of its source on GitHub
- [BCR.py](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/BCR.py), the reader of SurfaceTopography
- [SPIP 2.2, User's and Reference Guide](https://archive.org/details/manualzilla-id-6923583) (Image Metrology, copyright 1998 to 2001), chapter "BCR-STM File Format": the header and its fields. It says that the partners of a project on scanning tunnelling microscopy, contract 3423/1/0/184/4/91-BCR-DK(30), developed the format to exchange files between instruments

## Samples

None recorded yet.

## Original software

- [MountainsSPIP](https://www.digitalsurf.com/spip-has-evolved-into-mountainsspip/), the successor of SPIP by Digital Surf, for Windows, with a [trial on request](https://www.digitalsurf.com/free-trial/). Whether it writes this format was not checked

SPIP itself was not found. In December 2026 archive.org was searched for the program and its maker.

## Related formats

- [SPIP ASCII](../s/spip-ascii.md): a text form from the same maker, with similar names in the header

## Technical specification

From the two readers above, which agree.

**Header**: 2048 characters, or as many as the line `headersize` says. In the Unicode form that is twice as many bytes. Each line is `name = value`. Lines that start with `#` or `%` are notes.

| Name | Contents |
|---|---|
| `xpixels`, `ypixels` | width and height in pixels |
| `xlength`, `ylength` | width and height in real units |
| `xunit`, `yunit`, `zunit` | units. Nanometres if missing |
| `intelmode` | 1 means little-endian, 0 big-endian. 1 if missing |
| `bit2nm` | height of one step, for the 16-bit files |
| `zmin` | height of the lowest point |
| `voidpixels` | number of points without a value |

**Values** follow the header, row by row, without packing. The 16-bit values are signed. A point without a value is 32767 in the 16-bit files, and larger than 1.7e38 in the floating point files.

## Open questions and notes

None recorded yet.

## Sources

- [bcrfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/bcrfile.c)
- [BCR.py](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/BCR.py)
- Date: [SPIP 2.2, User's and Reference Guide](https://archive.org/details/manualzilla-id-6923583)
