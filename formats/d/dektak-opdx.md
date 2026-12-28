---
id: dektak-opdx
name: "Dektak OPDx"
also_known_as: ["OPDx", "VCA DATA"]
kinds: ["scientific or geospatial"]
extensions: ["opdx", "xml"]
mime_types: []
platforms: []
developers: ["Bruker"]
first_released: "<=2016"
date_basis: "sourced limit: Gwyddion's news list, which says when the reader for the XML form was added"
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

# Dektak OPDx

Measurements of surfaces by Dektak profilometers. A file can hold a height map or a single line across the surface. All data are kept as a tree of named values, in a binary form (OPDx) or as XML.

## How to recognise it

OPDx files start with `VCA DATA`, followed by the bytes `01 00 00 55`. The XML form starts with an XML line and `<DataContainer typeid="125"`.

## Versions and variants

The XML form holds the same kind of tree. Gwyddion reads only curves from it.

## What opens it

| Program | What it does |
|---|---|
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | reads both forms |
| [SurfaceTopography](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/OPDx.py) | reads OPDx. Part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [dektakvca.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/dektakvca.c), Gwyddion's reader for OPDx, in a copy of its source on GitHub
- [dektakxml.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/dektakxml.c), its reader for the XML form
- [OPDx.py](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/OPDx.py), the reader of SurfaceTopography
- [Dektak XT Surface Profiler](https://archive.org/details/manualzilla-id-5828489): short instructions for the instrument. They show Vision64, the program of the Dektak XT, saving a measurement under a name that ends in `.OPDx`.

## Samples

None recorded yet.

## Original software

The program is Vision64 by Bruker. No copy was found. The Internet Archive was searched by title and maker, and a web search was made.

## Related formats

- [Wyko OPD](../w/wyko-opd.md): height maps with a similar name

## Technical specification

From Gwyddion's source. Numbers are little-endian. After the 12 bytes of the signature come items, one after the other. Each has a name (32-bit length, then the letters), a byte for the type, and its contents:

| Type | Contents |
|---|---|
| 0x01 | yes or no, one byte |
| 0x06, 0x07 | 32-bit whole number, signed and unsigned |
| 0x0A, 0x0B | 64-bit whole number, signed and unsigned |
| 0x0C, 0x0D | 32-bit and 64-bit floating point |
| 0x0E | code of a type |
| 0x12 | text |
| 0x13 | quantity: 64-bit floating point, name and symbol of the unit |
| 0x15 | time, 9 bytes |
| 0x18 | unit: name, symbol, a factor and 12 bytes |
| 0x40 | array of 64-bit floating point numbers |
| 0x42 | list of texts |
| 0x46, 0x47 | block of raw data |
| 0x7C | list of positions |
| 0x7D | container with more items |
| 0x7F | end of a container |
| 0x00, 0x45 | matrix |

The length of a container or block is stored as one byte with the value 1, 2 or 4, and then the length in as many bytes.

**Height maps** are in the container `2D_Data`, with one container for each channel. In it, `Matrix` holds the values. After its name and length come the height and the width (32 bits each) and then 32-bit floating point numbers. NaN marks a point without data. `Dimension1Extent` is the size in y, `Dimension2Extent` the size in x, and `DataScale` the factor for the values.

**Curves** are in `1D_Data/Raw/Array`. The number of points and the length are in `MetaData/MeasurementSettings`.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Gwyddion's news list](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/NEWS), version 2.46 (2016)
- [Gwyddion's list of formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [dektakvca.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/dektakvca.c)
- [dektakxml.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/dektakxml.c)
- [OPDx.py](https://github.com/ContactEngineering/SurfaceTopography/blob/893f322c7539f19dafd3c945a9ffc853fc05a83a/SurfaceTopography/IO/OPDx.py)
- Maker and program: [Dektak XT Surface Profiler](https://archive.org/details/manualzilla-id-5828489)
