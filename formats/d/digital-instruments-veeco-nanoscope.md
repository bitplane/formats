---
id: digital-instruments-veeco-nanoscope
name: "Digital Instruments / Veeco NanoScope"
also_known_as: ["Veeco Dimension 3100D"]
kinds: ["scientific or geospatial"]
extensions: ["000", "spm"]
mime_types: []
platforms: []
developers: ["Digital Instruments", "Veeco", "Bruker"]
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification", "samples"]
---

# Digital Instruments / Veeco NanoScope

Scan files from the NanoScope controllers of atomic force and other scanning probe microscopes. They were made by Digital Instruments, then Veeco, now Bruker. A file holds height maps and other measured channels, not ordinary pictures.

## How to recognise it

Extension `.spm`, or a number such as `.000`, `.001`, `.002`. From TrID:

- NanoScope II: starts with `Data_File_Type 7`
- NanoScope III and later, binary: starts with `\*File list`
- NanoScope III, force curves: starts with `\*Force file list`
- NanoScope III, text: starts with `?*File list`

## Versions and variants

| Kind | Source |
|---|---|
| NanoScope II | Gwyddion has a separate module for it |
| NanoScope III, "version 3 or newer", binary or text | Gwyddion |
| software versions 5.12 to 10.00 | range covered by Bruker's own Python package |

The Dimension 3100D writes files of its own kind. Gwyddion has a separate module for them, which its author calls unfinished.

## What opens it

| Program | What it does |
|---|---|
| Gwyddion | reads NanoScope II, and NanoScope version 3 or newer: height maps and curves, limited support for volume data; read only |
| nanoscope (Python) | Bruker's own package, Apache licence; reads versions 5.12 to 10.00; Windows only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Gwyddion's list of formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [nanoscope on PyPI](https://pypi.org/project/nanoscope/)
- [dimensionfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/dimensionfile.c), Gwyddion's reader for the Dimension 3100D, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

NanoScope III files start with a text header, beginning with the line `\*File list`; there is a binary and a text kind. The layout was not studied further.

Files of the Dimension 3100D are different. They also have the extensions `.001`, `.002` and so on, but start with the bytes `5C 26 14 00`. From Gwyddion's source, with numbers in little-endian order:

| Offset (hex) | Size | Contents |
|---|---|---|
| 9DF | 4 | size of the scan, 32-bit float, then its unit as text |
| A90 | 2 | width |
| AA8 | 2 | height; perhaps these two are the other way round |
| A000 | 2 × width × height | the values, signed 16-bit numbers |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- <https://pypi.org/project/nanoscope/>
- [Gwyddion module list](http://gwyddion.net/module-list.en.php)
- [Gwyddion: file formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Veeco Nanoscope III SPM data)
- [dimensionfile.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/dimensionfile.c)
