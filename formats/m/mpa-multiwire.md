---
id: mpa-multiwire
name: "MPA multi-wire detector data"
also_known_as: ["MPA"]
kinds: ["scientific or geospatial"]
extensions: ["mpa"]
mime_types: []
platforms: ["Windows"]
developers: ["FAST ComTec"]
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
needs: ["date", "samples"]
---

# MPA multi-wire detector data

Counts measured with the multiparameter analysers of FAST ComTec: spectra of the single channels and two-dimensional maps, with the settings in front. The readers below use it for multi-wire X-ray detectors.

## How to recognise it

A text file with sections in square brackets and a line `mpafmt=`.

## Versions and variants

The line `mpafmt=` in the header names the form of the numbers: `asc` for text, `dat` for binary numbers, `csv` for a table. The two readers below read only the text form. By the manual the program also writes `spe` (GANAAS) and `emsa` (EMSA).

## What opens it

| Program | What it does |
|---|---|
| [FabIO](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/mpaimage.py) | reads the text form |
| [dioptrin-io](https://github.com/CPrescher/dioptrin-io/blob/d1b5115686807631f63ae8ee094807a7545f2cfc/src/mpa.rs) | reads the text form; part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [mpaimage.py](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/mpaimage.py), FabIO's reader, by Jesse Hopkins
- [mpa.rs](https://github.com/CPrescher/dioptrin-io/blob/d1b5115686807631f63ae8ee094807a7545f2cfc/src/mpa.rs), the reader of dioptrin-io
- [Manual of the MPA4](https://www.fastcomtec.com/ftp/manuals/mpa4doc.pdf), FAST ComTec, version 1.32, November 2023: section 5.1.12, "File formats", describes `.mpa` and the header and list files (`.mp`, `.lst`)
- [Manual of the MCS6A](https://www.fastcomtec.com/ftp/manuals/mcs6adoc.pdf), version 1.20, November 2019, with the same section

## Samples

None recorded yet.

## Original software

- MPANT, Windows, by FAST ComTec: [its page](https://www.fastcomtec.com/software/) and the [list of versions](https://www.fastcomtec.com/support/upgrades/), among them 2.32 for the MPA4 (May 2023) and 2.15 for the MPA-3 (September 2022). A download needs an account of a customer

It was not opened for this page.

## Related formats

None known.

## Technical specification

From the two readers; the binary form is from the manual of the MPA4.

The header has lines of the form `key=value` below names of sections such as `[ADC1]`. The key `range` in the sections of the first two converters gives the size of the map.

| Section | Contents |
|---|---|
| `[DATAn,count ]` | one spectrum with `count` numbers |
| `[CDATn,count ]` | a map with `count` numbers, the product of the two ranges |

The numbers stand below the name of the section, one on each line. The range of the first converter gives the number of rows, that of the second the number of columns.

In the binary form every value has 4 bytes, the least significant first. In the form `csv` a line has the channel and its content with a tab between them.

## Open questions and notes

None recorded yet.

## Sources

- Maker, platform: [software page of FAST ComTec](https://www.fastcomtec.com/software/)
- Date: [Changelog.rst](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/doc/source/Changelog.rst)
- [mpaimage.py](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/mpaimage.py)
- [mpa.rs](https://github.com/CPrescher/dioptrin-io/blob/d1b5115686807631f63ae8ee094807a7545f2cfc/src/mpa.rs)
