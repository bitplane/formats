---
id: fit2d-binary
name: "Fit2D binary data"
also_known_as: ["Fit2D .f2d"]
kinds: ["scientific or geospatial"]
extensions: ["f2d"]
mime_types: []
platforms: []
developers: ["European Synchrotron Radiation Facility (ESRF)"]
first_released: "<=2016"
date_basis: "sourced limit: the change log of FabIO, whose version 0.4.0 added a reader"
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

# Fit2D binary data

The own data file of Fit2D, a program of the ESRF for looking at and working on two-dimensional X-ray data. It holds a picture with its mask and settings, each as a named record.

## How to recognise it

The file starts with `\$FFF_START:`, and the first record holds the text `FIT2D Data File`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FabIO](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/fit2dimage.py) | reads |
| [dioptrin-io](https://github.com/CPrescher/dioptrin-io/blob/d1b5115686807631f63ae8ee094807a7545f2cfc/src/fit2d.rs) | reads; part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [fit2dimage.py](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/fit2dimage.py), FabIO's reader
- [fit2d.rs](https://github.com/CPrescher/dioptrin-io/blob/d1b5115686807631f63ae8ee094807a7545f2cfc/src/fit2d.rs), the reader of dioptrin-io

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for "Fit2D". The site of the ESRF, which gives the program out, refuses automated readers and was not opened.

## Related formats

None known.

## Technical specification

From the two readers.

The file is a chain of records. A record has 512 bytes, or a small multiple of that, the same in the whole file. It starts with a backslash, a name and a colon. The offsets below count from after the colon.

| Offset | Size | Contents |
|---|---|---|
| 0 | 8 | number of data blocks that follow the record, as hexadecimal text |
| 8 | 1 | kind of value |

| Kind | What follows at offset 9 |
|---|---|
| `s` | length as 8 hexadecimal digits, then the text |
| `i` | a whole number as 8 hexadecimal digits |
| `r` | the bits of a 32-bit float as 8 hexadecimal digits |
| `a` | an array, see below |

| Offset in an array record | Size | Contents |
|---|---|---|
| 9 | 1 | type of the elements: `i` 32-bit whole numbers, `r` 32-bit floats, `l` a mask |
| 10 | 8 | bits per element: 32, or 1 for a mask |
| 18 | 8 | number of dimensions, 2 |
| 26 | 8 | width |
| 34 | 8 | height |

The elements stand in the data blocks after the record. Each block is as large as a record, but only its first 512 bytes are used. In a mask, each 32-bit word holds 31 elements, the lowest bit first.

The second record, `\$BIG_ENDIAN:`, says `TRUE` or `FALSE`; dioptrin-io takes the byte order from it, while FabIO doesn't look at it. The main picture has the name `data_array`. The last record is `\$FFF_END`.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Changelog.rst](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/doc/source/Changelog.rst)
- [fit2dimage.py](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/fit2dimage.py)
- [fit2d.rs](https://github.com/CPrescher/dioptrin-io/blob/d1b5115686807631f63ae8ee094807a7545f2cfc/src/fit2d.rs)
