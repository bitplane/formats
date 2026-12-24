---
id: berkeley-emd
name: "Electron Microscopy Dataset (EMD)"
also_known_as: ["Berkeley EMD", "NCEM EMD", "DE5"]
kinds: ["scientific or geospatial"]
extensions: [".emd", ".de5", ".h5"]
mime_types: []
platforms: []
developers: ["National Center for Electron Microscopy, Lawrence Berkeley National Laboratory"]
first_released: "2012"
date_basis: "the site of the format's authors, emdatasets.com"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Electron Microscopy Dataset (EMD)

An open layout for pictures and larger blocks of numbers from electron microscopes, inside the container [HDF5](../h/hdf5.md). Its authors wanted one form that any program can read without the maker's library.

## How to recognise it

An HDF5 file. Version 0.1 has the attributes `version_major` and `version_minor` at the root and groups with the attribute `emd_group_type` = 1. Version 1.0 has `emd_group_type` = `file` at the root.

## Versions and variants

- 0.1: plain data groups, each with one block of numbers and its axes.
- 1.0: a tree with several kinds of nodes, used by py4DSTEM through the package emdfile.
- DE5: files of the cameras of Direct Electron, which follow version 0.1.

The Velox program writes files with the same extension and a different layout: see [Velox EMD](../v/velox-emd.md).

## What opens it

| Program | What it does |
|---|---|
| [RosettaSciIO](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/emd.rst) | reads and writes version 0.1, reads DE5 |
| [openNCEM](https://github.com/ercius/openNCEM/blob/8f4827adb4c3f7965171ac4bb9f1c3881767cb38/ncempy/io/emd.py) | reads and writes version 0.1 |
| [emdfile](https://github.com/py4dstem/emdfile) | reads and writes version 1.0 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [EMD 0.1](https://emdatasets.com/emd-0-1/), the description by its authors
- [EMD 1.0](https://emdatasets.com/format/), the description of the later version
- [emd.py](https://github.com/ercius/openNCEM/blob/8f4827adb4c3f7965171ac4bb9f1c3881767cb38/ncempy/io/emd.py), the reader and writer of openNCEM

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

**Version 0.1.** A data group may have any name and lie anywhere. It has the attribute `emd_group_type` with the value 1 and these data sets:

| Data set | Contents |
|---|---|
| `data` | the numbers, with any count of dimensions |
| `dim1`, `dim2` ... | one for each dimension, with the positions along it and the attributes `name` and `units`. For even steps the first two positions are enough |

Units are text such as `[n_m]` for nanometres. The groups `microscope`, `sample`, `user` and `comments` are recommended for the notes. According to RosettaSciIO some newer files count the dimensions from `dim0`.

**Version 1.0.** The root of the file has the attributes `emd_group_type` = `file` and the version. Below it are trees, each starting with a node of the type `root`. The other types are `node`, `array`, `pointlist`, `pointlistarray` and `custom`. An `array` again has `data` and its `dim` sets; when several pictures are stacked with names, the last dimension is called `_labels_`. Notes lie in groups called `metadatabundle`.

## Open questions and notes

None recorded yet.

## Sources

- Date and authors: [emdatasets.com](https://emdatasets.com/)
- DE5: [de5.rst](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/de5.rst)
- [EMD 0.1](https://emdatasets.com/emd-0-1/)
- [EMD 1.0](https://emdatasets.com/format/)
- [emd.py](https://github.com/ercius/openNCEM/blob/8f4827adb4c3f7965171ac4bb9f1c3881767cb38/ncempy/io/emd.py)
