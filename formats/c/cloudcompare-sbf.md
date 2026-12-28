---
id: cloudcompare-sbf
name: "CloudCompare simple binary file (SBF)"
also_known_as: []
kinds: ["3D model or scene", "scientific or geospatial"]
extensions: ["sbf", "sbf.data"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["CloudCompare"]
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
needs: ["date", "samples"]
---

# CloudCompare simple binary file (SBF)

A cloud of points with any number of measured values for each point. A small text file (`.sbf`) describes it and a second file (`.sbf.data`) holds the numbers.

## How to recognise it

The text file has the section `[SBF]`. The data file starts with the bytes `2A 2A` (`**`).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [CloudCompare](https://github.com/CloudCompare/CloudCompare/tree/95ba5450344495d02db2b381beba32f9d4791dd1) (open, GPL) | reads and writes both files; the data file can also be opened alone |

## Documentation

- [SimpleBinFilter.cpp](https://github.com/CloudCompare/CloudCompare/blob/95ba5450344495d02db2b381beba32f9d4791dd1/plugins/core/IO/qCoreIO/src/SimpleBinFilter.cpp): the reader and writer

## Samples

None recorded yet.

## Original software

- [CloudCompare 2.14.0](https://github.com/CloudCompare/CloudCompare/releases/tag/v2.14.0), a release on GitHub

## Related formats

- [Sabriel Bitmap Font (SBF)](../s/sabriel-bitmap-font.md): another `.sbf`

## Technical specification

The text file is written like an INI file. Its keys are `Points`, `GlobalShift` (three values), `GlobalScale`, `SFCount`, and `SF1`, `SF2` and so on for the measured values, with the name and optionally an offset (`s=`) and a precision (`p=`).

The data file is big-endian. Its header has 64 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `2A 2A` |
| 2 | 8 | number of points |
| 10 | 2 | number of measured values for each point |
| 12 | 24 | shift of the whole cloud, three 64-bit floating-point numbers |
| 36 | 28 | not used |

Then come for each point its place as three 32-bit floating-point numbers and one more such number for each measured value.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [SimpleBinFilter.cpp](https://github.com/CloudCompare/CloudCompare/blob/95ba5450344495d02db2b381beba32f9d4791dd1/plugins/core/IO/qCoreIO/src/SimpleBinFilter.cpp)
