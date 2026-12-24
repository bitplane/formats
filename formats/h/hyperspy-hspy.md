---
id: hyperspy-hspy
name: "HyperSpy HSPY and ZSPY"
also_known_as: ["HSpy", "ZSpy"]
kinds: ["scientific or geospatial"]
extensions: [".hspy", ".zspy", ".hdf5"]
mime_types: []
platforms: []
developers: ["HyperSpy developers"]
first_released: "<=2017"
date_basis: "sourced limit: the release notes of HyperSpy, version 1.2, which brought in the extension .hspy"
registry_ids:
  just_solve: "HSPY and ZSPY have the same tree of groups and differ only in the container."
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# HyperSpy HSPY and ZSPY

The own format of HyperSpy, a Python library for pictures and spectra with many dimensions, mostly from electron microscopes. HSPY files are [HDF5](../h/hdf5.md) files. ZSPY keeps the same tree in a Zarr store.

## How to recognise it

An HDF5 file, or a Zarr folder or ZIP file, with the attributes `file_format` (HyperSpy) and `file_format_version` at the root and a group `Experiments`.

## Versions and variants

Before version 1.2 of the program the files had the extension `.hdf5`. The version of the format is stored in the file and is 3.3 today. The oldest files have no version. ZSPY came with HyperSpy 1.7.0 in April 2022.

## What opens it

| Program | What it does |
|---|---|
| [HyperSpy](https://hyperspy.org/) | reads and writes |
| [RosettaSciIO](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/hspy.rst) | reads and writes, the part of HyperSpy that does this work |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [hspy.rst](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/hspy.rst), HSPY in the documentation of RosettaSciIO
- [zspy.rst](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/zspy.rst), ZSPY in the same place

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the program's own source.

| Item | Contents |
|---|---|
| `Experiments/<title>` | one measurement; without a title it is called `__unnamed__` |
| `data` | the numbers, with any count of dimensions |
| `axis-0`, `axis-1` ... | groups for the dimensions, in the order of `data`, with name, scale, offset, size, units and `navigate`, which is true for the axes of a scan |
| `metadata` | tree of notes in the program's own terms |
| `original_metadata` | tree of notes as they were in the maker's file |
| `learning_results` | results of a factor analysis |

A picture has two axes with `navigate` = false. A position on an axis is offset + index times scale.

## Open questions and notes

None recorded yet.

## Sources

- Dates: [release notes of HyperSpy](https://hyperspy.org/hyperspy-doc/current/changes.html)
- Layout: [_hierarchical.py](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/rsciio/_hierarchical.py), the shared reader and writer
- [hspy.rst](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/hspy.rst)
- [zspy.rst](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/zspy.rst)
