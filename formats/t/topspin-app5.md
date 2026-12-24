---
id: topspin-app5
name: "TopSpin APP5"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: [".app5"]
mime_types: []
platforms: []
developers: ["NanoMEGAS"]
first_released: "<=2025"
date_basis: "sourced limit: the release notes of RosettaSciIO, version 0.12, which added a reader"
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

# TopSpin APP5

Pictures and scans of diffraction patterns from the TopSpin program of NanoMEGAS, in the container [HDF5](../h/hdf5.md).

## How to recognise it

An HDF5 file with groups or data sets named by GUIDs (hexadecimal digits in parts of 8, 4, 4, 4 and 12, with dashes between them) and data sets `Metadata` that hold XML text.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [RosettaSciIO](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/topspin.rst) | reads pictures and scans |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [topspin.rst](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/topspin.rst), the notes of RosettaSciIO

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From RosettaSciIO's source. No second reader was found. The groups of the measurements may lie inside a further group for the session.

| Item | Contents |
|---|---|
| picture | one data set with height and width |
| scan | a group with numbered groups in it, one for each point, each with `Data` (the pattern) and `Metadata` |
| `Metadata` | XML text with the settings; `Calibration` has `X` and `Y`, each with `Scale` and `Offset` in metres |

## Open questions and notes

None recorded yet.

## Sources

- Date: [release notes of RosettaSciIO](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/CHANGES.rst)
- Layout: [_api.py](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/rsciio/topspin/_api.py), the reader
- [topspin.rst](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/topspin.rst)
