---
id: nonius-kappaccd
name: "Nonius KappaCCD image"
also_known_as: ["KCD"]
kinds: ["scientific or geospatial"]
extensions: ["kcd", "kccd"]
mime_types: []
platforms: []
developers: ["Nonius"]
first_released: "<=2011"
date_basis: "sourced limit: the change log of FabIO, whose version 0.0.6 added a reader"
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

# Nonius KappaCCD image

X-ray diffraction pictures from the KappaCCD, a diffractometer that Nonius built in the 1990s.

## How to recognise it

The file starts with `No`, the beginning of a line of text. A line `Binned mode` or keys such as `Kappa-support angle` appear in the header.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FabIO](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/kcdimage.py) | reads |
| [dxtbx](https://github.com/cctbx/dxtbx/blob/4dcb1ba02900eabf953de85e5c41b044e544d29e/src/dxtbx/format/FormatNoniusKappaCCD.py) | reads; its code goes back to FabIO's |
| [dioptrin-io](https://github.com/CPrescher/dioptrin-io/blob/d1b5115686807631f63ae8ee094807a7545f2cfc/src/kcd.rs) | reads; part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [kcdimage.py](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/kcdimage.py), FabIO's reader
- [FormatNoniusKappaCCD.py](https://github.com/cctbx/dxtbx/blob/4dcb1ba02900eabf953de85e5c41b044e544d29e/src/dxtbx/format/FormatNoniusKappaCCD.py), the reader of dxtbx

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org gave nothing. The web archive's list of nonius.nl has three small programs, none of them for this camera by its name; the list of nonius.com could not be read.

## Related formats

None known.

## Technical specification

From FabIO's source. The other readers follow it.

The header is text with lines of the form `key = value`.

| Key | Meaning |
|---|---|
| `Data type` | `u16` |
| `X dimension` | width |
| `Y dimension` | height |
| `Number of readouts` | how often the picture was read out |
| `pixel X-size (um)` | size of a pixel |

The header doesn't state its own length. The pixels are the last part of the file: width x height x 2 bytes for each readout, as little-endian numbers of 16 bits without a sign. The readouts are added up to give the picture.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Changelog.rst](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/doc/source/Changelog.rst)
- [kcdimage.py](https://github.com/silx-kit/fabio/blob/7557d5b7250953fc6db628d814c8d2e1e91d911b/src/fabio/kcdimage.py)
- [FormatNoniusKappaCCD.py](https://github.com/cctbx/dxtbx/blob/4dcb1ba02900eabf953de85e5c41b044e544d29e/src/dxtbx/format/FormatNoniusKappaCCD.py)
