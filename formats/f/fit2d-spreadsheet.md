---
id: fit2d-spreadsheet
name: "Fit2D spreadsheet"
also_known_as: ["Fit2D .spr"]
kinds: ["scientific or geospatial"]
extensions: ["spr"]
mime_types: []
platforms: []
developers: ["European Synchrotron Radiation Facility (ESRF)"]
first_released: "<=2009"
date_basis: "sourced limit: the change log of FabIO, whose first listed version read \"many other formats\""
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

# Fit2D spreadsheet

A picture written as a table of numbers in plain text by Fit2D, a program of the ESRF for two-dimensional X-ray data.

## How to recognise it

Not known. The file is plain text without a fixed beginning.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FabIO](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/fit2dspreadsheetimage.py) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [fit2dspreadsheetimage.py](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/fit2dspreadsheetimage.py), FabIO's reader

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for "Fit2D". The site of the ESRF, which gives the program out, refuses automated readers and was not opened.

## Related formats

None known.

## Technical specification

From FabIO's source. No second reader was found.

1. Lines that start with `#` may come first.
2. The next line starts with the width and the height. Text after them is a title.
3. The pixels follow as numbers with spaces between them, one line for each row.

## Open questions and notes

None recorded yet.

## Sources

- [fit2dspreadsheetimage.py](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/fit2dspreadsheetimage.py)
