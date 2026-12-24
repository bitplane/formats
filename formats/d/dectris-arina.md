---
id: dectris-arina
name: "Dectris Arina HDF5"
also_known_as: ["Arina master file"]
kinds: ["scientific or geospatial"]
extensions: [".h5"]
mime_types: []
platforms: []
developers: ["Dectris"]
first_released: "<=2025"
date_basis: "sourced limit: the release notes of RosettaSciIO, version 0.9.0, which added a reader"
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

# Dectris Arina HDF5

Diffraction patterns taken with the Dectris Arina detector, one for each position of an electron beam that scans over the sample. The container is [HDF5](../h/hdf5.md).

## How to recognise it

An HDF5 file with a name that ends in `_master.h5`, a group `entry/data` in it, and data files with numbers beside it.

## Versions and variants

Newer versions write one more file with metadata. In older data the patterns are stored transposed, which py4DSTEM can put right with an option.

## What opens it

| Program | What it does |
|---|---|
| [RosettaSciIO](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/arina.rst) | reads the patterns |
| [py4DSTEM](https://github.com/py4dstem/py4DSTEM/blob/68746cd7a586e614685769c6b437997fd353b53e/py4DSTEM/io/filereaders/read_arina.py) | reads them as a scan of patterns |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [arina.rst](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/arina.rst), the notes of RosettaSciIO on the files
- [read_arina.py](https://github.com/py4dstem/py4DSTEM/blob/68746cd7a586e614685769c6b437997fd353b53e/py4DSTEM/io/filereaders/read_arina.py), the reader of py4DSTEM

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the two readers above, which agree.

| Item | Contents |
|---|---|
| `entry/data/*` in the master file | links to the data files, to be read in the order of their names |
| each data set | number of patterns, height, width; whole numbers without a sign |
| `STEM Metadata` | group in a further file with the plain name, `<name>.h5`; its attribute `Pixel Size` gives the step of the scan |

The numbers are packed with filters of HDF5 that need extra plugins. The rows and columns of the scan are not stored in the master file: the readers take a square scan when the user doesn't give them.

## Open questions and notes

None recorded yet.

## Sources

- Date: [release notes of RosettaSciIO](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/CHANGES.rst)
- [arina.rst](https://github.com/hyperspy/rosettasciio/blob/ca69d3588af72aaefbac4373204925fbc4239466/doc/supported_formats/arina.rst)
- [read_arina.py](https://github.com/py4dstem/py4DSTEM/blob/68746cd7a586e614685769c6b437997fd353b53e/py4DSTEM/io/filereaders/read_arina.py)
