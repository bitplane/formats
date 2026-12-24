---
id: edna-xsdataimage
name: "EDNA XSDataImage XML"
also_known_as: ["XSDataImage", "EDNA XML"]
kinds: ["scientific or geospatial"]
extensions: [".xml"]
mime_types: []
platforms: []
developers: []
first_released: "<=2011"
date_basis: "sourced limit: the change log of FabIO, whose version 0.0.7 added a reader"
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

# EDNA XSDataImage XML

A picture or table of numbers inside an XML file, used in EDNA, a program system for X-ray experiments.

## How to recognise it

An XML file with the root element `XSDataImage`, or `XSDataResultReadMatrix` or `XSDataResultMatrixInvert` with an element `outputMatrix` in it.

## Versions and variants

The numbers may be written in base64, base32 or base16.

## What opens it

| Program | What it does |
|---|---|
| [FabIO](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/xsdimage.py) | reads |
| [dioptrin-io](https://github.com/CPrescher/dioptrin-io/blob/d1b5115686807631f63ae8ee094807a7545f2cfc/src/xsd.rs) | reads; part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [xsdimage.py](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/xsdimage.py), FabIO's reader
- [xsd.rs](https://github.com/CPrescher/dioptrin-io/blob/d1b5115686807631f63ae8ee094807a7545f2cfc/src/xsd.rs), the reader of dioptrin-io

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the two readers.

| Element | Contents |
|---|---|
| `shape` | size in one direction; there is one element per direction, the fast one first |
| `size` | total size |
| `dtype` | type of the numbers with the name that NumPy uses, for example `uint16` |
| `coding`, with `value` in it | `base64`, `base32` or `base16` |
| `data` | the numbers in this coding |
| `md5sum`, with `value` in it | MD5 sum of the decoded bytes |

The numbers are little-endian.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Changelog.rst](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/doc/source/Changelog.rst)
- [xsdimage.py](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/xsdimage.py)
- [xsd.rs](https://github.com/CPrescher/dioptrin-io/blob/d1b5115686807631f63ae8ee094807a7545f2cfc/src/xsd.rs)
