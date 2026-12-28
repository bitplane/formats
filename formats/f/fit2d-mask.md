---
id: fit2d-mask
name: "Fit2D mask"
also_known_as: ["Fit2D .msk"]
kinds: ["scientific or geospatial"]
extensions: ["msk"]
mime_types: []
platforms: []
developers: ["European Synchrotron Radiation Facility (ESRF)"]
first_released: "<=2015"
date_basis: "sourced limit: the change log of FabIO, whose version 0.2.0 could write it"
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

# Fit2D mask

A one-bit picture from Fit2D, a program of the ESRF for two-dimensional X-ray data. It marks the pixels of a detector that are masked.

## How to recognise it

The letters `M`, `A`, `S` and `K` stand at offsets 0, 4, 8 and 12, each followed by three zero bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FabIO](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/fit2dmaskimage.py) | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [fit2dmaskimage.py](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/fit2dmaskimage.py), FabIO's reader and writer

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for "Fit2D". The site of the ESRF, which gives the program out, refuses automated readers and was not opened.

## Related formats

None known.

## Technical specification

From FabIO's source. No second reader was found. All numbers are little-endian.

| Offset | Size | Contents |
|---|---|---|
| 0 | 16 | `M`, `A`, `S`, `K`, each as a 32-bit number |
| 16 | 4 | width |
| 20 | 4 | height |
| 24 | 4 | FabIO writes 1 |
| 1024 | | the bits |

Each row is filled up to a multiple of 32 bits. The lowest bit of a byte is the first pixel. FabIO gives a set bit the value 1.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Changelog.rst](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/doc/source/Changelog.rst)
- [fit2dmaskimage.py](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/fit2dmaskimage.py)
