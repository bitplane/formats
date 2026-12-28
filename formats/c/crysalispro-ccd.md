---
id: crysalispro-ccd
name: "CrysAlisPro CCD characteristics"
also_known_as: ["CrysAlisPro mask"]
kinds: ["scientific or geospatial"]
extensions: ["ccd"]
mime_types: []
platforms: []
developers: ["Oxford Diffraction (later Rigaku Oxford Diffraction)"]
first_released: "<=2022"
date_basis: "sourced limit: the copyright years in FabIO's source file"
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

# CrysAlisPro CCD characteristics

A list of the bad spots of one X-ray detector, used by the CrysAlisPro software: bad points, rows, columns and polygons. FabIO turns it into a mask and back.

## How to recognise it

The first four bytes are a version number from `01 00 01 00` to `0C 00 01 00`, for 1.1 to 1.12.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FabIO](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/xcaliburimage.py) | reads and writes |
| [dioptrin-io](https://github.com/CPrescher/dioptrin-io/blob/d1b5115686807631f63ae8ee094807a7545f2cfc/src/xcalibur.rs) | reads; made after FabIO's code, and part of it was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [xcaliburimage.py](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/xcaliburimage.py), FabIO's reader and writer; the layout came from Mathias Meyer

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the name of the program, without a result. The [maker's page](https://www.rigaku.com/products/crystallography/crysalis) describes it, but no download was seen there, and its [page of downloads](https://rigaku.com/service-and-support/software-download) is for owners of older programs.

## Related formats

None known.

## Technical specification

From FabIO's source. No independent second reader was found. All numbers are little-endian; places are pairs of 16-bit numbers, x and y.

| Offset | Size | Contents |
|---|---|---|
| 0 | 4 | version |
| 4 | 8 | dark current, 64-bit float |
| 12 | 8 | read noise, 64-bit float |
| 20 | 7 x 256 | texts: name of the file, maker, type and serial number of the chip, maker, type and serial number of the taper |
| 1812 | 6 | a flag and the "FIP60" origin, x and y |
| 1818 | 18 | masks for the corners: a count, four x, four y |
| 1836 | 18 | masks for glowing corners, in the same form |
| 1854 | 2 | number of bad polygons; their records follow |

After the polygons come more lists, each with a 16-bit count in front: bad points; bad columns; bad columns for binning 1x1, 2x2 and 4x4; bad rows. Data about the scintillator follow, then bad rows for the three binnings.

| Record | Size | Contents |
|---|---|---|
| bad point | 14 | place, two places to take a replacement from, treatment |
| bad row | 18 | start, end, two replacements, treatment |
| bad column | 22 | the same, and a lower and an upper limit |
| polygon | 28 | type, number of corners, six x, six y |

A treatment of 0 means ignore, 1 replace, 2 average. The numbers 3 to 8 say in more detail which sides the replacement or the average comes from: left, right, both, top, bottom, both.

## Open questions and notes

- FabIO's code for the last list but two, bad rows for binning 1x1, uses the count of the columns. This looks like a slip.

## Sources

- [xcaliburimage.py](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/xcaliburimage.py)
