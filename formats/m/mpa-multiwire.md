---
id: mpa-multiwire
name: "MPA multi-wire detector data"
also_known_as: ["MPA"]
kinds: ["scientific or geospatial"]
extensions: [".mpa"]
mime_types: []
platforms: []
developers: []
first_released: "<=2017"
date_basis: "sourced limit: the change log of FabIO, whose version 0.5.0 added a reader"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "documentation", "developer"]
---

# MPA multi-wire detector data

Counts from multi-wire X-ray detectors: spectra of the single channels and two-dimensional maps, with the settings in front.

## How to recognise it

A text file with sections in square brackets and a line `mpafmt=`.

## Versions and variants

`mpafmt=asc` marks files with the numbers as text. A binary form exists, but neither reader below can read it.

## What opens it

| Program | What it does |
|---|---|
| [FabIO](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/mpaimage.py) | reads the text form |
| [dioptrin-io](https://github.com/CPrescher/dioptrin-io/blob/d1b5115686807631f63ae8ee094807a7545f2cfc/src/mpa.rs) | reads the text form; part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [mpaimage.py](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/mpaimage.py), FabIO's reader, by Jesse Hopkins
- [mpa.rs](https://github.com/CPrescher/dioptrin-io/blob/d1b5115686807631f63ae8ee094807a7545f2cfc/src/mpa.rs), the reader of dioptrin-io

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the two readers.

The header has lines of the form `key=value` below names of sections such as `[ADC1]`. The key `range` in the sections of the first two converters gives the size of the map.

| Section | Contents |
|---|---|
| `[DATAn,count ]` | one spectrum with `count` numbers |
| `[CDATn,count ]` | a map with `count` numbers, the product of the two ranges |

The numbers stand below the name of the section, one on each line. The range of the first converter gives the number of rows, that of the second the number of columns.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Changelog.rst](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/doc/source/Changelog.rst)
- [mpaimage.py](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/mpaimage.py)
- [mpa.rs](https://github.com/CPrescher/dioptrin-io/blob/d1b5115686807631f63ae8ee094807a7545f2cfc/src/mpa.rs)
